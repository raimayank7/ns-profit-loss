/* store.js */
try{(function(){"use strict";var P=["biz","party","item","doc","meta","bin","log","ver"],A={biz:1,party:1,item:1,doc:1},J=30,$={log:1,ver:1},Q=window.NS_CFG||{},G=Q.vault||"https://my.niveshsahayak.in/vault.html",L=new URL(G,location.href).origin,p,Sn=0,_={},N=null,D,z;function En(){return z||(z=new Promise(function(n,t){var e=indexedDB.open("ns-local",3);e.onupgradeneeded=function(){P.forEach(function(i){e.result.objectStoreNames.contains(i)||e.result.createObjectStore(i,{keyPath:"id"})})},e.onblocked=M;var r=setTimeout(M,4e3);e.onsuccess=function(){clearTimeout(r);var i=e.result;i.onversionchange=function(){i.close(),z=null},X(),n(i)},e.onerror=function(){clearTimeout(r),t(e.error)}}),z)}function k(n,t,e){return En().then(function(r){return new Promise(function(i,u){var o=r.transaction(n,t),c=e(o.objectStore(n));o.oncomplete=function(){i(c&&"result"in c?c.result:c)},o.onerror=function(){u(o.error)}})})}var S={list:function(n){return k(n.store,"readonly",function(t){return t.getAll()})},get:function(n){return k(n.store,"readonly",function(t){return t.get(n.id)})},put:function(n){var t=Array.isArray(n.value)?n.value:[n.value];return k(n.store,"readwrite",function(e){t.forEach(function(r){e.put(r)})})},del:function(n){return k(n.store,"readwrite",function(t){t.delete(n.id)})},clear:function(n){return k(n.store,"readwrite",function(t){t.clear()})},exportAll:function(){var n={};return Promise.all(P.map(function(t){return S.list({store:t}).then(function(e){n[t]=e})})).then(function(){return n})},importAll:function(n){var t=n.data||{},e=0;return Promise.all(P.map(function(r){var i=(t[r]||[]).filter(function(u){return u&&u.id});return(n.replace&&!$[r]?S.clear({store:r}):Promise.resolve()).then(function(){return S.list({store:r})}).then(function(u){var o={};u.forEach(function(l){o[l.id]=l});var c=i.filter(function(l){return!o[l.id]||!$[r]&&(l.updated||0)>(o[l.id].updated||0)});return e+=c.length,c.length?S.put({store:r,value:c}):0})})).then(function(){return e})},logAdd:function(n){return S.importAll({data:{log:[].concat(n.value)}})},logCheck:function(){return Promise.resolve(null)},persist:function(){return navigator.storage&&navigator.storage.persist?navigator.storage.persist():Promise.resolve(!1)},estimate:function(){return navigator.storage&&navigator.storage.estimate?navigator.storage.estimate():Promise.resolve(null)}};function M(){if(!(document.getElementById("ns-blocked")||!document.body)){var n=window.NS&&NS.t?NS.t("db.blocked"):"Close the other Nivesh Sahayak tabs, or reload them. This page then continues by itself.",t=document.createElement("div");t.id="ns-blocked",t.className="remind",t.setAttribute("role","alert"),t.innerHTML='<div class="wrap"><span></span> <button type="button" class="btn sm"></button></div>',t.firstChild.firstChild.textContent=n;var e=t.querySelector("button");e.textContent=window.NS&&NS.t?NS.t("blk.reload"):"Reload the page",e.onclick=function(){location.reload()},document.body.insertBefore(t,document.body.firstChild)}}function X(){var n=document.getElementById("ns-blocked");n&&n.remove()}window.addEventListener("message",function(n){n.origin!==L||!n.data||n.data.ns!=="vault"||(n.data.blocked?M():"ready"in n.data&&X(),n.data.af&&document.dispatchEvent(new CustomEvent("ns-autosave",{detail:n.data.af})))});var d=null;try{Q.inApp&&window.parent!==window&&window.parent.NSStore&&window.parent.NSStore._call&&(d=window.parent.NSStore)}catch{d=null}if(d)try{window.parent.document.addEventListener("ns-data",function(){document.dispatchEvent(new CustomEvent("ns-data"))})}catch{}var Nn={snapshot:1,restoreFiles:1,deskBackup:1,importAll:1},bn={put:1,del:1,clear:1,importAll:1},An={list:1,get:1};function m(n,t){var e=Z(n,t);return An[n]?e.catch(function(r){return r&&/did not answer/.test(r.message)?Z(n,t):Promise.reject(r)}):e}function Z(n,t){return d?d._send(n,t):new Promise(function(e,r){var i=++Sn;_[i]={res:e,rej:r,t:setTimeout(function(){delete _[i],r(new Error("The data home did not answer"))},Nn[n]?6e5:bn[n]?6e4:15e3)},p.contentWindow.postMessage({ns:"vault",id:i,op:n,args:t||{}},L)})}var j={put:1,del:1,clear:1,importAll:1},Pn={lastBackup:1,autosave:1};function Dn(n,t){if(!j[n])return!1;if(t&&t.store==="meta"){var e=[].concat(t.value||{id:t.id});if(e.every(function(r){return r&&Pn[r.id]}))return!1}return!0}var F=0,E=null;document.addEventListener("ns-data",function(){F++});function a(n,t){return j[n]&&F++,d?d._call(n,t):y().then(function(){return N==="local"?S[n](t||{}):m(n,t)}).then(function(e){return Dn(n,t)&&document.dispatchEvent(new CustomEvent("ns-saved")),e})}window.addEventListener("message",function(n){if(!(n.origin!==L||!n.data||n.data.ns!=="vault"||!n.data.id)){var t=_[n.data.id];t&&(clearTimeout(t.t),delete _[n.data.id],n.data.ok?t.res(n.data.result):t.rej(new Error(n.data.result)),!n.data.ok&&/^NSAUTH: (login|this browser)/.test(String(n.data.result||""))&&document.dispatchEvent(new CustomEvent("ns-login",{detail:String(n.data.result)})))}});function y(){return D||(d?D=d.ready().then(function(n){return N=n,n}):(D=new Promise(function(n){var t=!1;function e(o){t||(t=!0,N=o,n(o))}if(!("indexedDB"in window))return e("local");var r=window.__nsVF;if(r&&r.src===G){if(p=r,window.__nsVR){var i=window.__nsVR;return window.__nsVR=null,e(i.ready?"vault":"local")}}else r=null;r||(p=document.createElement("iframe"),p.src=G),p.title="Nivesh Sahayak data home",p.setAttribute("aria-hidden","true"),p.tabIndex=-1,p.style.cssText="position:fixed;width:1px;height:1px;border:0;left:0;top:0;opacity:0;pointer-events:none;clip-path:inset(50%)";function u(o){if(!(o.origin!==L||!o.data||o.data.ns!=="vault"||!("ready"in o.data))){if(window.removeEventListener("message",u),!t)return e(o.data.ready?"vault":"local");if(o.data.ready&&N==="local"){N="vault";var c=function(){document.dispatchEvent(new CustomEvent("ns-data"))};nn().then(c,c)}}}window.addEventListener("message",u),setTimeout(function(){e("local")},6e3),r||(document.body||document.documentElement).appendChild(p)}).then(function(n){return n==="vault"?nn().then(function(){return n},function(){return n}):n}),D))}function nn(){return S.exportAll().then(function(n){var t=P.reduce(function(e,r){return e+(n[r]||[]).length},0);if(t)return m("importAll",{data:n}).then(function(){return Promise.all(P.map(function(e){return S.clear({store:e})}))})})}function v(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}var I=null;function g(){return I!=null?Promise.resolve(I):a("get",{store:"meta",id:"who"}).then(function(n){return I=n&&n.v||"",I},function(){return""})}function V(n,t,e){return e=e||{},n==null||typeof n!="object"?(e[t]=n,e):(Object.keys(n).forEach(function(r){if(!(!t&&(r==="id"||r==="created"||r==="updated"))){var i=n[r],u=t?t+"."+r:r;i&&typeof i=="object"?V(i,u,e):e[u]=i}}),e)}function tn(n){return n==null||n===""?"":(n=String(n),/^data:/.test(n)?"[picture]":n.length>120?n.slice(0,117)+"...":n)}function R(n,t){var e=V(n||{},""),r=V(t||{},""),i=[];return Object.keys(Object.assign({},e,r)).forEach(function(u){var o=tn(e[u]),c=tn(r[u]);o!==c&&i.push([u,o,c])}),i}function b(n){return a("logAdd",{value:n}).catch(function(t){if(/Unknown operation/.test(t&&t.message))return a("put",{store:"log",value:n});throw t})}function H(n,t,e,r,i){return!A[n]&&n!=="meta"||e&&e.sample?Promise.resolve():g().then(function(u){var o=Object.assign({id:v(),at:Date.now(),who:u,site:location.hostname,store:n,rid:e&&e.id,act:t,no:e&&(e.no||e.billNo)||"",type:e&&e.type||"",name:e&&(e.name||e.desc||e.buyer&&e.buyer.name)||"",ch:(r||[]).slice(0,60)},i||{});return e&&e.date&&n==="doc"&&(o.date=e.date),Object.keys(o).forEach(function(c){o[c]===void 0&&delete o[c]}),b(o)}).catch(function(){})}function en(n,t,e){return!t||t.sample?Promise.resolve(""):g().then(function(r){var i={id:v(),rid:t.id,store:n,at:Date.now(),who:r,act:e,rec:t};return a("put",{store:"ver",value:i}).then(function(){return i.id})}).catch(function(){return""})}var w=null,rn=0;function U(){return w&&Date.now()-rn<3e3?Promise.resolve(w):a("list",{store:"biz"}).then(function(n){return w=n||[],rn=Date.now(),w},function(){return[]})}function s(n){return String(n||"").trim().toLowerCase().replace(/\s+/g," ")}function x(n,t){var e=s(n&&n.name);if(!e)return"";var r=t.filter(function(u){return u&&u.id&&s(u.name)===e});if(r.length)return r.length===1?r[0].id:"";var i=t.filter(function(u){return u&&u.id&&(u.oldNames||[]).some(function(o){return s(o)===e})});return i.length===1?i[0].id:""}function zn(n,t){var e=n&&n.bizId&&t[n.bizId];return e&&n.seller&&s(n.seller.name)!==s(e.name)&&(n.seller.name=e.name),n}function K(n){return!n||!(Array.isArray(n)?n:[n]).some(function(t){return t&&t.bizId})?Promise.resolve(n):U().then(function(t){var e={};return t.forEach(function(r){e[r.id]=r}),(Array.isArray(n)?n:[n]).forEach(function(r){zn(r,e)}),n})}function un(){var n=function(){return a("list",{store:"doc"})};return N==="vault"&&!d?m("noBiz",{}).then(function(t){return Array.isArray(t)?t:n()},n):n()}function on(){return w=null,Promise.all([U(),un()]).then(function(n){var t=n[0],e=[];return(n[1]||[]).forEach(function(r){if(r&&!r.bizId&&r.seller){var i=x(r.seller,t);i&&(r.bizId=i,e.push(r))}}),e.length?a("put",{store:"doc",value:e}).then(function(){var r={};return e.forEach(function(i){r[i.bizId]=(r[i.bizId]||0)+1}),g().then(function(i){return b({id:v(),at:Date.now(),who:i,site:location.hostname,store:"doc",act:"link",n:e.length,ch:Object.keys(r).map(function(u){var o=t.filter(function(c){return c.id===u})[0];return["bizId",o?o.name:u,String(r[u])]})})}).catch(function(){})}).then(function(){return e.length}):0}).catch(function(){return 0})}function kn(n,t,e){return w=null,Promise.all([U(),un()]).then(function(r){var i=r[0].filter(function(o){return o&&o.id===t})[0];if(!i)throw new Error("No such business");var u=(r[1]||[]).filter(function(o){return o&&!o.bizId&&o.seller&&(n==null||s(o.seller.name)===s(n))});return u.length?(u.forEach(function(o){o.bizId=t}),a("put",{store:"doc",value:u}).then(function(){return g().then(function(o){return b({id:v(),at:Date.now(),who:o,site:location.hostname,store:"doc",act:"link",n:u.length,why:e||"",ch:[["bizId",n==null?"":String(n),i.name+" ("+u.length+")"]]})}).catch(function(){})}).then(function(){return u.length})):0})}function In(n){var t={};return(n||[]).forEach(function(e){if(e&&!e.bizId&&e.seller&&!e.sample){var r=String(e.seller.name||"").trim(),i=s(r);t[i]=t[i]||{name:r,n:0},t[i].n++}}),Object.keys(t).map(function(e){return t[e]}).sort(function(e,r){return r.n-e.n})}var Tn={status:1,paidBy:1,invNo:1,nextNo:1,nextType:1,chq:1,rec:1,bizId:1};function q(n){return a("get",{store:"meta",id:"settings"}).then(function(t){var e=t&&t.v||{};return!e.byBiz||!NS.cfgFor||!n||!n.seller?e.lockBefore||"":a("list",{store:"biz"}).then(function(r){return NS.cfgFor(e,n.seller,r||[]).lockBefore||""},function(){return e.lockBefore||""})},function(){return""})}function an(n){var t=new Error(NS.t?NS.t("b1.locked",{d:NS.fmtDate?NS.fmtDate(n):n}):"Locked: documents dated before "+n+" cannot be changed");return t.locked=!0,t}function W(n,t,e){return n!=="doc"?Promise.resolve():q(e||t).then(function(r){if(r){var i=t&&t.date&&t.date<r,u=e&&e.date&&e.date<r;if(!(!i&&!u)&&!(t&&e&&i&&u&&R(t,e).every(function(o){return Tn[o[0].split(".")[0]]})))throw an(r)}})}var cn=!1;function On(){return a("list",{store:"bin"}).then(function(n){var t=(n||[]).filter(function(e){return Date.now()-(e.at||0)>J*864e5});return Promise.all(t.map(function(e){return a("del",{store:"bin",id:e.id})}))}).catch(function(){})}var Cn={settings:1,pin:1,groups:1,heads:1,sf:1,sfcfg:1};function T(n,t,e){try{if(sessionStorage.getItem("ns-sf-role")!=="staff")return!1}catch{return!1}return n==="del"||t==="meta"&&!!Cn[e]}function O(){var n=new Error(window.NS&&NS.t?NS.t("sfd.denied"):"An employee cannot do this. Ask the owner.");return n.denied=!0,Promise.reject(n)}var ln="This opening balance is carried from a closed year. Reopen that year (Year end) to change it.";function fn(n,t,e){if(T("put",n,t&&t.id))return O();if(n==="log"||n==="ver")return a("put",{store:n,value:t});if(n==="doc"&&t&&t.cyc)return Promise.reject(new Error(ln));t.id||(t.id=v());var r,i="";return e=e||{},(A[n]?a("get",{store:n,id:t.id}):Promise.resolve()).then(function(u){return r=u,W(n,r,t)}).then(function(){if(n==="doc"&&t.seller)return U().then(function(u){var o=x(t.seller,u);o?t.bizId=o:!t.bizId&&r&&r.bizId&&(t.bizId=r.bizId)});if(n==="biz"&&r&&s(r.name)&&s(r.name)!==s(t.name))return t.oldNames=(t.oldNames||r.oldNames||[]).filter(function(u){return s(u)!==s(t.name)}),t.oldNames.map(s).indexOf(s(r.name))<0&&t.oldNames.push(r.name),on()}).then(function(){if(r&&!r.sample&&A[n]&&R(r,t).length)return en(n,r,e.act||"edit").then(function(u){i=u})}).then(function(){return t.created||(t.created=Date.now()),t.updated=Date.now(),a("put",{store:n,value:t})}).then(function(){if(n==="biz"&&(w=null),A[n]){var u=R(r,t);(!r||u.length)&&H(n,e.act||(r?"edit":"add"),t,r?u:[],{ver:i||void 0,why:e.why||void 0})}return t})}var Bn={invoice:1,cashmemo:1,note:1,receipt:1,voucher:1,self:1,expinv:1,pbill:1,pharma:1,jewel:1,garment:1,resto:1,lr:1,fee:1};function sn(n){var t=new Date(n);return t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0")}function dn(n){var t=+String(n).slice(0,4),e=+String(n).slice(5,7);return e<4&&t--,t}function hn(n){return s(String(n||"").replace(/\d+\s*$/,""))}function mn(n){var t=String(n||"").match(/(\d+)\s*$/);return t?+t[1]:NaN}function vn(n,t,e,r){if(!n||n.sample||!Bn[n.type||"invoice"]||!String(n.no||"").trim()||!(n.seller&&String(n.seller.gstin||"").trim())||e&&e.allowDel||n.created&&sn(n.created)===sn(r||Date.now()))return"";if((n.type||"invoice")==="pbill")return"cancel";var i=mn(n.no),u=hn(n.no),o=dn(n.date),c=n.bizId||s(n.seller.name);if(!isFinite(i))return"cancel";var l=(t||[]).some(function(f){return f&&f.id!==n.id&&(f.type||"invoice")===(n.type||"invoice")&&(f.kind||"")===(n.kind||"")&&dn(f.date)===o&&hn(f.no)===u&&(f.bizId||s(f.seller&&f.seller.name))===c&&mn(f.no)>i});return l?"cancel":""}function Ln(){var n=new Error(window.NS&&NS.t?NS.t("au.mustcancel"):"This voucher has a number in a GST series. Cancel it instead of deleting it.");return n.mustCancel=!0,n}function gn(n,t,e){return a("get",{store:"doc",id:n}).then(function(r){if(!r)throw new Error("gone");return!e&&r.cancelled||e&&!r.cancelled?r:g().then(function(i){var u=JSON.parse(JSON.stringify(r)),o=String(t||"").trim();return e?delete u.cancelled:u.cancelled={at:Date.now(),who:i,why:o},fn("doc",u,{act:e?"uncancel":"cancel",why:o})})})}function _n(n,t,e){if(T("del",n,t))return O();if(n==="log"||n==="ver")return Promise.reject(new Error("The edit history cannot be changed or removed"));if(n==="doc"&&/^cy-/.test(String(t)))return Promise.reject(new Error(ln));if(!A[n])return a("del",{store:n,id:t});var r=!1,i,u="";return m("can",{store:n,id:t,act:"del"}).catch(function(){return!0}).then(function(o){if(o===!1)throw new Error("NSAUTH: no right to delete this");return a("get",{store:n,id:t})}).then(function(o){if(i=o,!!i){r=!!(e&&e.hard&&i.sample);var c=!!(e&&e.batch&&i.src&&i.src.batch===e.batch);return W(n,i,null).then(function(){if(!(n!=="doc"||i.sample||c))return Promise.all([a("list",{store:"doc"}),a("get",{store:"meta",id:"settings"})]).then(function(l){var f=l[1]&&l[1].v||{},h=i.bizId&&f.byBiz&&f.byBiz[i.bizId];if(vn(i,l[0],h&&"allowDel"in h?h:f))throw e&&e.quiet||Rn(i),Ln()})}).then(function(){if(!(r||i.sample||c))return en(n,i,"del").then(function(l){return u=l,g()}).then(function(l){return a("put",{store:"bin",value:{id:n+":"+t,store:n,rec:i,at:Date.now(),who:l}})}).catch(function(){})})}}).then(function(){if(i)return a("del",{store:n,id:t})}).then(function(){if(n==="biz"&&(w=null),i&&!r)return H(n,"del",i,[],{ver:u||void 0})})}function Fn(n,t,e){if(t=(t||[]).filter(function(i){return i&&i.rec&&i.rec.src&&i.rec.src.batch===n&&!/^cy-/.test(String(i.rec.id))&&!(i.store==="log"||i.store==="ver")}),!t.length)return Promise.resolve(0);if(T("del",t[0].store,t[0].rec.id))return O();var r={};return t.forEach(function(i){i.store in r||(r[i.store]=i.rec.id)}),Promise.all(Object.keys(r).map(function(i){return m("can",{store:i,id:r[i],act:"del"}).catch(function(){return!0}).then(function(u){if(u===!1)throw new Error("NSAUTH: no right to delete this")})})).then(function(){var i=t.filter(function(u){return u.store==="doc"});return i.length?q(i[0].rec):""}).then(function(i){var u=i&&t.filter(function(o){return o.store==="doc"&&o.rec.date&&o.rec.date<i})[0];if(u)throw an(i);return g()}).then(function(i){var u=0;function o(){var c=t.slice(u,u+50);return c.length?(u+=c.length,Promise.all(c.map(function(l){return a("del",{store:l.store,id:l.rec.id})})).then(function(){var l=c.filter(function(f){return A[f.store]}).map(function(f){var h=f.rec,B={id:v(),at:Date.now(),who:i,site:location.hostname,store:f.store,rid:h.id,act:"del",no:h.no||h.billNo||"",type:h.type||"",name:h.name||h.desc||h.buyer&&h.buyer.name||"",ch:[],imp:n};return h.date&&f.store==="doc"&&(B.date=h.date),Object.keys(B).forEach(function(yn){B[yn]===void 0&&delete B[yn]}),B});return l.length?b(l).catch(function(){}):null}).then(function(){return e&&e(u,t.length),new Promise(function(l){setTimeout(l,0)})}).then(o)):Promise.resolve(t.length)}return o()}).then(function(i){return w=null,i})}function Rn(n){setTimeout(function(){window.NS&&NS.cancelDoc&&NS.cancelDoc(n,{fromDelete:!0})},0)}function Hn(n){return a("get",{store:"bin",id:n}).then(function(t){if(!t||!t.rec)throw new Error("gone");var e=t.rec;return W(t.store,null,e).then(function(){return e.updated=Date.now(),a("put",{store:t.store,value:e})}).then(function(){return H(t.store,"restore",e,[]),a("del",{store:"bin",id:n})}).then(function(){return t})})}var Un={settings:1,heads:1,groups:1,pin:1},Gn=/(^|\.)(lockBefore|allowDel|prefix|digits)$|(^|\.)closed\./;function Mn(n,t,e){if(n==="pin")return!t==!e?t&&e&&t.hash!==e.hash?[["pin","on","changed"]]:[]:[["pin",t?"on":"off",e?"on":"off"]];var r=R(t&&typeof t=="object"?t:{v:t},e&&typeof e=="object"?e:{v:e});return n==="settings"?r.filter(function(i){return Gn.test(i[0])}):r}function Vn(n,t,e){var r={id:n,v:t,updated:Date.now()};if(!Un[n])return a("put",{store:"meta",value:r});var i;return a("get",{store:"meta",id:n}).then(function(u){i=u?u.v:void 0},function(){}).then(function(){return a("put",{store:"meta",value:r})}).then(function(u){var o=Mn(n,i,t);return o.length&&H("meta",o.some(function(c){return/lockBefore|closed/.test(c[0])})?"lock":"meta",{id:n,name:n},o.slice(0,60),{why:e&&e.why||void 0}),u})}function xn(n){try{return crypto.subtle.digest("SHA-256",new TextEncoder().encode(n)).then(function(t){return Array.prototype.map.call(new Uint8Array(t),function(e){return("0"+e.toString(16)).slice(-2)}).join("")},function(){return""})}catch{return Promise.resolve("")}}window.NSStore={ready:function(){return y().then(function(n){return cn||(cn=!0,On()),n})},mode:function(){return d?d.mode():N},_call:a,_send:m,auth:function(n,t){return y().then(function(e){return e==="vault"?m(n,t||{}):n==="authStatus"?{on:!1,local:!0}:Promise.reject(new Error("The data home is not reachable"))})},list:function(n){if(n==="doc"){if(E&&E.gen===F&&Date.now()-E.t<2500)return E.p.then(function(r){return r.slice()});var t=F,e=NSStore.list0("doc");return E={p:e,t:Date.now(),gen:t},e.catch(function(){E&&E.p===e&&(E=null)}),e.then(function(r){return r.slice()})}return NSStore.list0(n)},list0:function(n){return a("list",{store:n}).then(function(t){return t=t||[],n==="doc"?K(t):t},function(t){if(n==="bin"||n==="log"||n==="ver")return[];throw t})},get:function(n,t){return a("get",{store:n,id:t}).then(function(e){return n==="doc"&&e?K(e):e})},delImport:Fn,docStat:function(n){return y().then(function(t){return t==="vault"?m("docStat",{}).then(null,function(){return null}):null}).then(function(t){return t&&typeof t.n=="number"?t:n?null:a("list",{store:"doc"}).then(function(e){return e=e||[],{n:e.length,oldest:e.length?Math.min.apply(null,e.map(function(r){return r.created||Date.now()})):0}})})},docsFrom:function(n){return y().then(function(t){var e=t==="vault"?m("docsFrom",{closed:n||{}}).then(null,function(r){if(/NSAUTH/.test(r&&r.message))throw r;return null}):Promise.resolve(null);return e.then(function(r){return r&&Array.isArray(r.docs)?r:a("list",{store:"doc"}).then(function(i){return{docs:i||[],cut:{}}})})}).then(function(t){return K(t.docs).then(function(e){return t.docs=e||[],t})})},put:fn,del:_n,restore:Hn,binDays:J,lockDate:q,exportAll:function(){return a("exportAll")},snapshot:function(n,t){return y().then(function(e){return e==="vault"?m("snapshot",{have:n||{},auto:!!t}).then(null,function(r){if(/NSAUTH|office network/.test(r&&r.message))throw r;return null}):null})},restoreFiles:function(n,t){return y().then(function(e){if(e!=="vault")throw new Error("The data home is not reachable");return m("restoreFiles",{files:n,note:t||""})}).then(function(e){return g().then(function(r){return b({id:v(),at:Date.now(),who:r,site:location.hostname,act:"restore-files",n:n.length,file:t||"",ch:[]})}).catch(function(){}).then(function(){return e})})},deskBackup:function(n,t){return y().then(function(e){return e==="vault"?m("deskBackup",Object.assign({op:n},t||{})):null})},importAll:function(n,t,e){e=e||{};var r={};return Object.keys(n||{}).forEach(function(i){Array.isArray(n[i])&&(r[i]=n[i].length)}),Promise.all([a("importAll",{data:n,replace:!!t}),xn(JSON.stringify(n||{}))]).then(function(i){var u=i[0],o=e.wipe?"wipe":e.file||t?"restore-file":"import";return(u||o!=="import")&&g().then(function(c){return b({id:v(),at:Date.now(),who:c,site:location.hostname,act:o,n:u||0,file:e.file||"",replace:!!t,counts:r,fileHash:i[1],ch:[]})}).catch(function(){}),u})},cancel:function(n,t){return gn(n,t,!1)},uncancel:function(n,t){return gn(n,t,!0)},mustCancel:vn,linkBiz:on,linkTo:kn,unlinked:In,bizIdFor:x,logCheck:function(){return a("logCheck")},wipe:function(n){if(T("del","doc"))return O();var t={};return Promise.all(["biz","party","item","doc","bin"].map(function(e){return a("list",{store:e}).then(function(r){return t[e]=(r||[]).filter(function(i){return!i.sample}).length,a("clear",{store:e})})})).then(function(){return w=null,window.NSStore.note("wipe",{counts:t,why:n||void 0})})},note:function(n,t){return g().then(function(e){return b(Object.assign({id:v(),at:Date.now(),who:e,site:location.hostname,act:n,ch:[]},t||{}))}).catch(function(){})},persist:function(){return a("persist")},estimate:function(){return a("estimate")},autosave:function(n,t){return y().then(function(e){return e==="vault"?m(n,t):null})},meta:function(n,t){return arguments.length<2?a("get",{store:"meta",id:n}).then(function(e){return e?e.v:void 0}):T("put","meta",n)?O():(n==="who"&&(I=t||""),Vn(n,t,arguments[2]))},sfTag:function(){return Promise.all([a("get",{store:"meta",id:"sf"}),a("get",{store:"meta",id:"sf-tag"})]).then(function(n){return n[0]&&n[0].v&&n[0].v.on&&n[1]&&n[1].v||""},function(){return""})},sfClaim:function(n){return Y().then(function(t){return t?(n.owner=C,pn(t),t.claim(n).then(function(e){return e||null},function(){return null})):null})},sfRelease:function(){return Y().then(function(n){return n?n.release(C):null})},sfEditing:function(n,t){return Y().then(function(e){return e?(pn(e),e.setEditing(C,n||null,t||"").then(function(){return n?e.editorOf(n):null},function(){return null})):null})},uid:v};var C="o"+Math.random().toString(36).slice(2,10),wn=!1;function Y(){try{var n=d?window.parent:window;return n.NS&&n.NS.sf&&n.NS.sf.ready?n.NS.sf.ready().then(Kn):Promise.resolve(null)}catch{return Promise.resolve(null)}}function Kn(){try{var n=d?window.parent:window;return n.NS&&n.NS.sf&&n.NS.sf.engine&&n.NS.sf.engine()?n.NS.sf:null}catch{return null}}function pn(n){wn||(wn=!0,window.addEventListener("pagehide",function(){try{n.release(C),n.setEditing(C,null)}catch{}}))}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* core.js */
try{(function(){"use strict";var r=window.NS=window.NS||{};r.startQuery=location.search,r.$=function(e,t){return(t||document).querySelector(e)},r.$$=function(e,t){return Array.prototype.slice.call((t||document).querySelectorAll(e))},r.esc=function(e){return String(e??"").replace(/[&<>"']/g,function(t){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]})},r.el=function(e,t,n){var a=document.createElement(e);return t&&Object.keys(t).forEach(function(o){t[o]!=null&&a.setAttribute(o,t[o])}),n!=null&&(a.innerHTML=n),a},r.STATES=[["01","Jammu and Kashmir"],["02","Himachal Pradesh"],["03","Punjab"],["04","Chandigarh"],["05","Uttarakhand"],["06","Haryana"],["07","Delhi"],["08","Rajasthan"],["09","Uttar Pradesh"],["10","Bihar"],["11","Sikkim"],["12","Arunachal Pradesh"],["13","Nagaland"],["14","Manipur"],["15","Mizoram"],["16","Tripura"],["17","Meghalaya"],["18","Assam"],["19","West Bengal"],["20","Jharkhand"],["21","Odisha"],["22","Chhattisgarh"],["23","Madhya Pradesh"],["24","Gujarat"],["26","Dadra and Nagar Haveli and Daman and Diu"],["27","Maharashtra"],["29","Karnataka"],["30","Goa"],["31","Lakshadweep"],["32","Kerala"],["33","Tamil Nadu"],["34","Puducherry"],["35","Andaman and Nicobar Islands"],["36","Telangana"],["37","Andhra Pradesh"],["38","Ladakh"],["97","Other Territory"],["96","Outside India (export)"]],r.stateName=function(e){var t=r.STATES.filter(function(n){return n[0]===e})[0];return t?t[1]:""},r.stateLoc=function(e){var t="st."+e,n=r.t?r.t(t):t;return n&&n!==t?n:r.stateName(e)},r.gstinCheck=function(e){if(e=String(e||"").toUpperCase().replace(/\s/g,""),!e)return{ok:!0,empty:!0};if(!/^[0-9]{2}[A-Z0-9]{10}[0-9A-Z]Z[0-9A-Z]$/.test(e)&&!/^[0-9]{2}[A-Z0-9]{13}$/.test(e))return{ok:!1,msg:r.t("gst.len")};for(var t="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",n=0,a=0;a<14;a++){var o=t.indexOf(e[a])*(a%2?2:1);n+=Math.floor(o/36)+o%36}var i=t[(36-n%36)%36];if(i!==e[14])return{ok:!1,msg:r.t("gst.chk")};var u=e.slice(0,2);return{ok:!0,state:r.stateName(u)?u:"",pan:e.slice(2,12)}},r.gstinAsk=function(e,t,n){if(!e)return;if(!t||!t.id||String(t.gstin||"").trim()){e.hidden=!0,e.innerHTML="";return}if(e.getAttribute("data-for")===t.id&&!e.hidden)return;e.setAttribute("data-for",t.id),e.hidden=!1,e.className="gst-ask",e.innerHTML="<p><b>"+r.esc(r.t("gs.ng_h",{b:t.name||""}))+"</b> "+r.esc(r.t("gs.ng_p"))+'</p><div class="row"><label class="sr" for="gst-ask-in">GSTIN</label><input id="gst-ask-in" maxlength="15" autocomplete="off" spellcheck="false" placeholder="03ABCDE1234F1Z5"><button type="button" class="btn primary" data-gst-ask>'+r.esc(r.t("gs.ng_save"))+'</button></div><p class="gst-ask-msg" role="alert"></p>';var a=e.querySelector("input"),o=e.querySelector(".gst-ask-msg");function i(){var u=String(a.value||"").toUpperCase().replace(/\s/g,""),c=r.gstinCheck(u);if(!u||!c.ok){o.textContent=u&&c.msg||r.t("gs.ng_bad"),a.focus();return}var s=Object.assign({},t,{gstin:u});!s.state&&c.state&&(s.state=c.state),NSStore.put("biz",s).then(function(){e.hidden=!0,r.toast(r.t("gs.ng_ok",{b:t.name||""})),n&&n()},function(l){o.textContent=String(l&&l.message||l)})}e.querySelector("[data-gst-ask]").addEventListener("click",i),a.addEventListener("keydown",function(u){u.key==="Enter"&&(u.preventDefault(),i())})},r.num=function(e){var t=parseFloat(String(e??"").replace(/,/g,""));return isFinite(t)?t:0},r.r2=function(e){return typeof e!="number"&&(e=r.num(e)),Math.round((+e+Number.EPSILON)*100)/100},r.money=function(e,t){var n=r.r2(e);return(n<0?"-":"")+(t===!1?"":"₹")+Math.abs(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})},r.qty=function(e){return r.r2(e).toLocaleString("en-IN",{maximumFractionDigits:3})};var D=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],J=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function O(e){return e<20?D[e]:J[Math.floor(e/10)]+(e%10?" "+D[e%10]:"")}function ye(e){return(e>=100?D[Math.floor(e/100)]+" Hundred"+(e%100?" ":""):"")+(e%100?O(e%100):"")}function it(e){if(e===0)return"Zero";var t=[],n=Math.floor(e/1e7);e%=1e7,n&&t.push((n>999?it(n):ye(n))+" Crore");var a=Math.floor(e/1e5);e%=1e5,a&&t.push(O(a)+" Lakh");var o=Math.floor(e/1e3);return e%=1e3,o&&t.push(O(o)+" Thousand"),e&&t.push(ye(e)),t.join(" ")}r.inWords=function(e){e=r.r2(Math.abs(e));var t=Math.floor(e),n=Math.round((e-t)*100);return"Rupees "+it(t)+(n?" and "+O(n)+" Paise":"")+" Only"},r.today=function(){var e=new Date;return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,10)},r.fmtDate=function(e){if(!e)return"";var t=e.split("-");return t.length!==3?e:t[2]+"-"+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+t[1]-1]+"-"+t[0]},r.fy=function(e){var t=e?new Date(e+"T00:00:00"):new Date,n=t.getFullYear(),a=t.getMonth()>=3?n:n-1;return a+"-"+String(a+1).slice(2)},r.periodPresets=function(e){e=e||r.today();var t=+e.slice(0,4),n=+e.slice(5,7),a=r.fy(e).slice(0,4)+"-04-01",o=+a.slice(0,4),i=function(f,p){return f+"-"+String(p).padStart(2,"0")+"-"+String(new Date(f,p,0).getDate()).padStart(2,"0")},u=n===1?t-1:t,c=n===1?12:n-1,s=n>=10?10:n>=7?7:n>=4?4:1,l=s===1?t-1:t,d=s===1?10:s-3;return{today:[e,e],month:[e.slice(0,8)+"01",e],lmonth:[u+"-"+String(c).padStart(2,"0")+"-01",i(u,c)],quarter:[t+"-"+String(s).padStart(2,"0")+"-01",e],lquarter:[l+"-"+String(d).padStart(2,"0")+"-01",i(l,d+2)],fy:[a,e],lfy:[o-1+"-04-01",o+"-03-31"]}},r.period=function(){var e=null;try{e=JSON.parse(localStorage.getItem("ns-period")||"null")}catch{}var t=e&&/^\d{4}-\d{2}-\d{2}$/.test(e.to||"")?e.to:r.today(),n=e&&/^\d{4}-\d{2}-\d{2}$/.test(e.from||"")?e.from:r.fy(t).slice(0,4)+"-04-01";if(e&&e.pre&&e.pre!=="custom"){var a=r.periodPresets()[e.pre];a&&(n=a[0],t=a[1])}return{from:n,to:t,pre:e&&e.pre||""}},r.periodSet=function(e,t,n){var a=r.period();if(e=e||a.from,t=t||a.to,e>t){var o=e;e=t,t=o}if(n===void 0){var i=r.periodPresets();n=Object.keys(i).filter(function(u){return i[u][0]===e&&i[u][1]===t})[0]||"custom"}try{localStorage.setItem("ns-period",JSON.stringify({from:e,to:t,pre:n}))}catch{}try{window.dispatchEvent(new CustomEvent("ns-period",{detail:{from:e,to:t}}))}catch{}return[e,t]},r.periodPre=function(e,t){var n=r.periodPresets();return Object.keys(n).filter(function(a){return n[a][0]===e&&n[a][1]===t})[0]||"custom"},r.toast=function(e,t){var n=r.$("#ns-toast");n||(n=r.el("div",{id:"ns-toast",role:"status","aria-live":"polite"}),document.body.appendChild(n));var a=!!document.querySelector("dialog[open]")&&!!n.showPopover;try{a?(n.setAttribute("popover","manual"),n.matches(":popover-open")||n.showPopover()):n.hasAttribute("popover")&&n.removeAttribute("popover")}catch{}n.textContent=e,n.className="show"+(t?" "+t:""),clearTimeout(n._h),n._h=setTimeout(function(){n.className="",setTimeout(function(){try{!n.className&&n.matches(":popover-open")&&n.hidePopover()}catch{}},300)},3200)};function Be(e){var t=document.documentElement;e==="light"||e==="dark"?t.setAttribute("data-theme",e):t.removeAttribute("data-theme"),r.$$("[data-theme-btn]").forEach(function(n){n.setAttribute("aria-label",r.t?r.t("theme"):"Colour theme"),n.title=r.t?r.t("theme"):"Colour theme"})}r.initTheme=function(){var e;try{e=localStorage.getItem("ns-theme")}catch{}Be(e),document.addEventListener("ns-lang",function(){var t;try{t=localStorage.getItem("ns-theme")}catch{}Be(t)}),r.$$("[data-theme-btn]").forEach(function(t){t.addEventListener("click",function(){var n;try{n=localStorage.getItem("ns-theme")}catch{}var a=n?n==="dark":matchMedia("(prefers-color-scheme: dark)").matches,o=a?"light":"dark";try{localStorage.setItem("ns-theme",o)}catch{}Be(o)})})};var pn=0;r.suggest=function(e,t,n,a){var o=r.el("datalist",{id:"ns-dl-"+ ++pn});e.setAttribute("list",o.id),e.setAttribute("autocomplete","off"),e.parentNode.appendChild(o);var i=[];function u(){return Promise.resolve(t()).then(function(l){i=l||[],o.innerHTML=i.map(function(d){return'<option value="'+r.esc(n(d))+'"></option>'}).join("")})}e.addEventListener("focus",u),e.addEventListener("input",function(){var l=e.value.trim().toLowerCase();if(l){var d=i.filter(function(f){return n(f).toLowerCase()===l})[0];d&&e._picked!==d.id&&(e._picked=d.id,a(d))}});var c=String(t),s=/["']item["']/.test(c)?"item":/["']party["']/.test(c)&&e.id!=="s-name"?"party":"";return s&&(e._qa={kind:s,known:function(l){return l=String(l||"").trim().toLowerCase(),!l||i.some(function(d){return n(d).toLowerCase()===l})},done:function(l){u().then(function(){e.value=n(l),e._picked=l.id,a(l),e.dispatchEvent(new Event("change",{bubbles:!0}))})}}),u(),{refresh:u}};var hn={"dl-party":"party","dl-item":"item"};function oe(e){if(!e||e.tagName!=="INPUT")return null;if(e._qa)return e._qa;var t=hn[e.getAttribute("list")||""]||e.getAttribute("data-qa");return t?{kind:t,known:function(n){n=String(n||"").trim().toLowerCase();var a=document.getElementById(e.getAttribute("list")||"");return!n||!a||[].some.call(a.options,function(o){return o.value.toLowerCase()===n})},done:function(n){var a=document.getElementById(e.getAttribute("list")||"");a&&a.appendChild(r.el("option",{value:t==="item"?n.desc:n.name})),document.dispatchEvent(new CustomEvent("ns-qa",{detail:{kind:t,rec:n,inp:e}})),e.value=t==="item"?n.desc:n.name,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))}}:null}function st(e,t){var n=e._qaChip,a=e.value.trim();if(!a||t.known(a)){n&&(n.hidden=!0);return}n||(n=e._qaChip=r.el("div",{class:"qa-new"}),e.insertAdjacentElement("afterend",n),n.addEventListener("mousedown",function(o){o.preventDefault()}),n.addEventListener("click",function(o){o.target.closest("button")&&r.quickAdd(e)})),n.innerHTML="<span>"+r.esc(r.t(t.kind==="item"?"qa.newitem":"qa.newparty",{n:a}))+'</span> <button type="button" class="btn sm">'+r.esc(r.t(t.kind==="item"?"qa.additem":"qa.addparty"))+"</button> <kbd>F2</kbd>",n.hidden=!1}document.addEventListener("focusout",function(e){var t=oe(e.target);t&&setTimeout(function(){st(e.target,t)},150)},!0),document.addEventListener("input",function(e){var t=oe(e.target);t&&e.target._qaChip&&!e.target._qaChip.hidden&&st(e.target,t)},!0),document.addEventListener("keydown",function(e){if(!(e.key!=="F2"||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)){var t=oe(document.activeElement);t&&(e.preventDefault(),e.stopPropagation(),r.quickAdd(document.activeElement))}},!0);function mn(){var e=(document.querySelector("dialog[open][data-kind]")||{getAttribute:function(){return""}}).getAttribute("data-kind");return e?/^(mout|pbill|pret|exp|po)$/.test(e)?"supplier":"customer":/^(purchase|purchase-order|voucher|debit-note|self-invoice)\./i.test(location.host)?"supplier":"customer"}r.quickAddNew=function(e){var t=e==="item",n=r.el("input",{"data-qa":t?"item":"party"});return NSStore.list(t?"item":"party").then(function(a){var o={};(a||[]).forEach(function(i){o[String((t?i.desc:i.name)||"").trim().toLowerCase()]=1}),n._qa={kind:t?"item":"party",known:function(i){return!!o[String(i||"").trim().toLowerCase()]},done:function(){window.NSApp&&NSApp.show&&NSApp.show()}},r.quickAdd(n)})},r.quickAdd=function(e){var t=oe(e);if(t){var n=function(){return window.NSPM.quick(e,t,mn())};if(window.NSPM)return n();var a=window.NS_CFG&&NS_CFG.lazy||{};return r.loadJs(a["pmforms.js"]||"/assets/pmforms.js").then(n,function(){r.toast("Could not open the form. Check the internet connection and try again.","bad")})}},r.docNav=function(e,t){if(!(!e||!window.NSStore)){var n=function(){return NSStore.list("doc").then(function(i){return i.filter(function(u){return u&&u.id&&t.mine(u)}).sort(function(u,c){return String(u.date||"").localeCompare(String(c.date||""))||String(u.no||"").localeCompare(String(c.no||""),void 0,{numeric:!0})||(u.created||0)-(c.created||0)})})},a=e.querySelector("#dn-nav");if(!a){a=document.createElement("div"),a.id="dn-nav",a.className="dn-nav",a.setAttribute("role","group"),a.setAttribute("aria-label","Saved documents");var o=e.querySelector(".tool-top");o&&o.parentNode?o.parentNode.insertBefore(a,o.nextSibling):e.insertBefore(a,e.firstChild),a.addEventListener("click",function(i){var u=i.target.closest("[data-dnav]");if(!(!u||u.disabled)){var c=u.getAttribute("data-dnav");if(c==="list"){a._o.list();return}n().then(function(s){var l=s.map(function(f){return f.id}).indexOf(a._o.current());l<0&&(l=s.length);var d=c==="first"?0:c==="last"?s.length-1:c==="back"?l-1:l+1;d>=0&&d<s.length&&a._o.open(s[d])})}}),a.addEventListener("keydown",function(i){if(!(i.key!=="Enter"||!i.target.classList.contains("vt-find"))){i.preventDefault();var u=String(i.target.value||"").trim().toLowerCase();u&&n().then(function(c){var s=c.filter(function(l){return String(l.no||"").toLowerCase()===u})[0]||c.filter(function(l){return String(l.no||"").toLowerCase().indexOf(u)>=0}).slice(-1)[0];s?(i.target.value="",a._o.open(s)):r.toast("Nothing saved with number "+i.target.value,"bad")})}})}a._o=t,r.mkNav=t,n().then(function(i){var u=i.map(function(y){return y.id}).indexOf(t.current()),c=i.length,s=u>=0;a.hidden=!c,document.dispatchEvent(new CustomEvent("ns-mknav",{detail:{n:c,at:u}}));var l=function(y,S,m,g){return'<button type="button" class="btn sm" data-dnav="'+y+'" title="'+r.esc(m)+'" aria-label="'+r.esc(m)+'"'+(g?" disabled":"")+">"+S+"</button>"},d=a.querySelector(".vt-find"),f=d?d.value:"",p=d&&document.activeElement===d,v=function(y,S){return r.t("dnv."+y,S)};a.innerHTML=l("first","|◀",v("first"),!c||u===0)+l("back","◀",v("back"),!c||u===0)+'<span class="vt-pos soft">'+(s?v("pos",{a:u+1,n:c}):v("new",{n:c}))+"</span>"+l("next","▶",v("next"),!s||u>=c-1)+l("last","▶|",v("last"),!c||u===c-1)+'<input class="vt-find" type="search" placeholder="'+r.esc(v("find"))+'" aria-label="'+r.esc(v("findh"))+'" autocomplete="off">'+l("list",r.esc(v("list")),v("listh"));var b=a.querySelector(".vt-find");f&&(b.value=f),p&&b.focus()},function(){})}};var vn="/assets/vendor/zxing-reader-3.1.6.js",bn="/assets/vendor/zxing_reader-3.1.6.wasm",gn=["code_128","ean_13","ean_8","upc_a","upc_e","qr_code","code_39","itf","data_matrix"];r.codeReader=function(){if("BarcodeDetector"in window)return window.BarcodeDetector.getSupportedFormats().then(function(t){var n=t.filter(function(o){return gn.indexOf(o)>=0});if(!n.length)throw new Error("none");var a=new window.BarcodeDetector({formats:n});return{read:function(o){return a.detect(o).then(function(i){return i&&i[0]?i[0].rawValue:""},function(){return""})}}}).catch(function(){return e()});return e();function e(){return r.loadJs(vn).then(function(){var t=window.ZXingWASM;if(!t)throw new Error("load");t.prepareZXingModule({overrides:{locateFile:function(o,i){return/\.wasm$/.test(o)?bn:i+o}},fireImmediately:!0});var n=document.createElement("canvas"),a=n.getContext("2d",{willReadFrequently:!0});return{read:function(o){if(!o.videoWidth)return Promise.resolve("");var i=Math.min(o.videoWidth,1280),u=Math.round(o.videoHeight*i/o.videoWidth);return n.width=i,n.height=u,a.drawImage(o,0,0,i,u),t.readBarcodes(a.getImageData(0,0,i,u),{tryHarder:!0,maxNumberOfSymbols:1}).then(function(c){return c&&c[0]&&c[0].isValid?c[0].text:""},function(){return""})}}})}},r.scanCode=function(e){return new Promise(function(t){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){r.toast("This browser cannot use the camera. A USB barcode scanner works: it types into the box.","bad"),t("");return}var n=document.createElement("dialog");n.className="b2-dlg ns-scan",n.innerHTML="<h3>"+r.esc(e||"Scan a barcode or QR code")+'</h3><div class="ns-scan-v"><video playsinline muted></video><span class="ns-scan-line"></span></div><p class="soft ns-scan-msg">Starting the camera…</p><div class="row" style="display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn" data-x>Close</button></div>',document.body.appendChild(n),n.showModal();var a=n.querySelector("video"),o=n.querySelector(".ns-scan-msg"),i=null,u=!1,c=0,s=function(l){if(!u){u=!0,clearTimeout(c);try{i&&i.getTracks().forEach(function(d){d.stop()})}catch{}n.open&&n.close(),n.remove(),t(l||"")}};n.querySelector("[data-x]").addEventListener("click",function(){s("")}),n.addEventListener("cancel",function(l){l.preventDefault(),s("")}),navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280}},audio:!1}).then(function(l){return i=l,a.srcObject=l,a.play()}).then(function(){return o.textContent="Hold the code inside the box.",r.codeReader()}).then(function(l){var d=function(){u||l.read(a).then(function(f){f?(navigator.vibrate&&navigator.vibrate(60),s(f)):c=setTimeout(d,180)})};d()}).catch(function(l){o.textContent=l&&l.name==="NotAllowedError"?"Camera permission was refused. Allow the camera for this site and try again.":"The camera could not be started on this device."})})};var Oe=null;function ut(){var e=window.NS_CFG&&NS_CFG.lazy||{};return r.loadJs(e["rpcore.js"]||"/assets/rpcore.js").then(function(){return Promise.all(NSRp.LIB.map(function(t){return r.loadJs(t)}))}).then(function(){return window.NSRp})}function yn(){try{return JSON.parse(localStorage.getItem("ns-rp")||"null")||{}}catch{return{}}}r.rpCan=function(){return"usb"in navigator||"serial"in navigator||!!r.helperUp},r.rpReady=function(){var e=yn();return r.rpCan()&&!!e.dev&&e.direct!==!1},r.rpSetup=function(e){return ut().then(function(t){return t.setup(e)})},r.rpForget=function(){if(window.NSRp)NSRp.forget();else try{localStorage.removeItem("ns-rp")}catch{}},r.rpPrint=function(e,t){if(t=t||function(){},!r.rpCan())return r.toast(r.t("tpr.nobrowser"),"bad"),t(),Promise.resolve(!1);if(e&&e.nodeType){var n=document.createElement("div");n.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none;z-index:-1;width:"+(e.offsetWidth||320)+"px",n.setAttribute("aria-hidden","true"),n.innerHTML=e.innerHTML,document.body.appendChild(n),e=n}var a=e;return ut().then(function(o){var i=a&&a.nodeType?o.fromSheets(a):null;a&&a.nodeType&&a.remove();var u=function(){return i?o.printPlans(i):o.printWith(a)};return o.has()?u().then(function(){return!0}):o.setup({thenClose:!0}).then(function(c){return c?u().then(function(){return!0}):!1})}).then(function(o){return o&&r.toast(r.t("tpr.sent")),o},function(){return a&&a.nodeType&&a.parentNode&&a.remove(),r.toast(r.t("tpr.noans2"),"bad"),t(),!1})},r.rpButtons=function(e,t){Oe=t,r.$$('[data-do="print"]').forEach(function(n){var a=n.parentNode.querySelector('[data-do="rprint"]'),o=n.parentNode.querySelector('[data-do="rpset"]');a||(a=document.createElement("button"),a.type="button",a.className=n.className.replace(/\bprimary\b/,""),a.setAttribute("data-do","rprint"),a.setAttribute("data-ic","print"),a.setAttribute("data-i18n","tpr.btn"),a.textContent=r.t("tpr.btn"),a.addEventListener("click",function(){Oe&&Oe()}),o=document.createElement("button"),o.type="button",o.className=a.className,o.setAttribute("data-do","rpset"),o.setAttribute("data-i18n","tpr.set"),o.textContent=r.t("tpr.set"),o.addEventListener("click",function(){r.rpSetup()}),n.insertAdjacentElement("afterend",a),a.insertAdjacentElement("afterend",o),o.setAttribute("data-ic","gear"),window.matchMedia&&matchMedia("(max-width:600px)").matches&&n.closest(".actions")&&(o.removeAttribute("data-i18n"),o.setAttribute("data-i18n-label","tpr.set"),o.setAttribute("data-i18n-title","tpr.set"),o.setAttribute("aria-label",r.t("tpr.set")),o.title=r.t("tpr.set"),o.textContent="",o.classList.add("rp-gear"))),a.hidden=!e,o&&(o.hidden=!e)})};var wn="/assets/vendor/signature_pad-5.1.4.min.js";function Sn(e){for(var t=e.width,n=e.height,a=e.getContext("2d").getImageData(0,0,t,n).data,o=t,i=n,u=-1,c=-1,s=0;s<n;s++)for(var l=0;l<t;l++)a[(s*t+l)*4+3]>8&&(l<o&&(o=l),l>u&&(u=l),s<i&&(i=s),s>c&&(c=s));if(u<0)return"";var d=6,f=document.createElement("canvas");return o=Math.max(0,o-d),i=Math.max(0,i-d),u=Math.min(t-1,u+d),c=Math.min(n-1,c+d),f.width=u-o+1,f.height=c-i+1,f.getContext("2d").drawImage(e,o,i,f.width,f.height,0,0,f.width,f.height),f.toDataURL("image/png")}r.drawSign=function(e){return r.loadJs(wn).then(function(){return new Promise(function(t){var n=document.createElement("dialog");n.className="b2-dlg ns-sign",n.innerHTML="<h3>"+r.esc(e||"Draw your signature")+'</h3><p class="soft">Sign inside the box with your finger, a pen or the mouse.</p><div class="ns-sign-box"><canvas></canvas><span class="ns-sign-ln"></span></div><div class="row" style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn" data-k="undo">Undo</button><button type="button" class="btn" data-k="clear">Clear</button><button type="button" class="btn" data-k="x">Cancel</button><button type="button" class="btn primary" data-k="ok">Use this signature</button></div>',document.body.appendChild(n),n.showModal();var a=n.querySelector("canvas"),o=Math.max(window.devicePixelRatio||1,1),i=n.querySelector(".ns-sign-box");a.width=i.clientWidth*o,a.height=i.clientHeight*o,a.getContext("2d").scale(o,o);var u=new window.SignaturePad(a,{penColor:"#0b2a6f",minWidth:.8,maxWidth:2.6}),c=function(s){try{u.off()}catch{}n.open&&n.close(),n.remove(),t(s||"")};n.addEventListener("cancel",function(s){s.preventDefault(),c("")}),n.addEventListener("click",function(s){var l=s.target.closest("button[data-k]");if(l){var d=l.getAttribute("data-k");if(d==="x")c("");else if(d==="clear")u.clear();else if(d==="undo"){var f=u.toData();f.length&&(f.pop(),u.fromData(f))}else if(d==="ok"){if(u.isEmpty()){r.toast("Draw the signature first","bad");return}c(Sn(a))}}})})},function(){return r.toast("The signature box could not load. Upload a picture of the signature instead.","bad"),""})};function ct(){var e=document.documentElement;if(!(!e.classList.contains("embed")||e.classList.contains("appdoc"))){var t=document.querySelector("#tool.tool")||document.querySelector("section.tool")||document.querySelector(".tool"),n=t||document.querySelector(".gt")||document.querySelector('[id$="-tool"]')||document.querySelector(".hub"),a=document.querySelector("main");if(n&&a){for(var o=n;o.parentNode&&o.parentNode!==a;)o=o.parentNode;o.parentNode===a&&(o.classList.add("appdoc-keep"),e.classList.add("appdoc-cut"))}if(e.classList.add("appdoc"),!n&&a&&!a.querySelector(".hero")&&a.querySelector(":scope>article.prose, :scope>.prose")){e.classList.add("appdoc-page");return}if(!t){if(!n)return;var i=function(){var g=n.querySelector("[data-prl-sheet]");g&&(u.disconnect(),kn(n,g))},u=new MutationObserver(i);u.observe(n,{childList:!0,subtree:!0}),i(),setTimeout(function(){u.disconnect()},15e3);return}var c=t.querySelector(".grid2"),s=t.querySelector(".dc-grid");if(!(!c&&!s)){e.classList.add("appdoc-pv");var l=t.querySelector(".actions");l||(l=document.createElement("div"),l.className="actions appdoc-bar",t.appendChild(l));var d=document.createElement("button");d.type="button",d.className="btn appdoc-pvb",d.setAttribute("data-ic","eye");var f=l.querySelector('[data-do="save"]');if(f?f.parentNode.insertBefore(d,f.nextSibling):l.insertBefore(d,l.firstChild),s){var p=t.querySelector('[data-dc="print"]');if(p){var v=document.createElement("button");v.type="button",v.className="btn primary",v.setAttribute("data-ic","print"),v.textContent=p.textContent,v.addEventListener("click",function(){p.click()}),l.insertBefore(v,d.nextSibling)}var b=document.createElement("button");b.type="button",b.className="btn",b.setAttribute("data-ic","share"),b.textContent=r.t("b.share"),b.addEventListener("click",function(){var g=t.querySelector('[data-dc="share"]');g&&g.click()}),document.addEventListener("ns-lang",function(){b.textContent=r.t("b.share")}),l.appendChild(b)}var y=function(){return s?s.classList.contains("pv-on"):t.getAttribute("data-tab")==="preview"},S=function(){d.textContent=r.t(y()?"tab.edit":"tab.preview"),d.setAttribute("data-ic",y()?"edit":"eye"),d.setAttribute("aria-pressed",String(y()))},m=function(g){if(s)s.classList.toggle("pv-on",g);else{var k=t.querySelector('[data-tab-btn="'+(g?"preview":"edit")+'"]');k?k.click():t.setAttribute("data-tab",g?"preview":"edit")}S(),window.scrollTo(0,0)};!s&&t.getAttribute("data-tab")!=="edit"&&m(!1),d.addEventListener("click",function(){m(!y())}),document.addEventListener("keydown",function(g){g.key==="Escape"&&y()&&!document.querySelector("dialog[open]")&&(g.preventDefault(),g.stopImmediatePropagation(),m(!1))},!0),document.addEventListener("ns-lang",S),S()}}}function kn(e,t){var n=document.documentElement;n.classList.add("appdoc-pv");var a=document.createElement("div");a.className="actions appdoc-bar appdoc-keep",e.parentNode.insertBefore(a,e.nextSibling);var o=document.createElement("button");o.type="button",o.className="btn appdoc-pvb",a.appendChild(o);var i=document.createElement("button");i.type="button",i.className="btn primary",i.setAttribute("data-ic","print"),i.textContent=r.t("b.print"),i.addEventListener("click",function(){var l=e.querySelector("[data-prl-print]");l&&l.click()}),a.appendChild(i);var u=function(){return e.classList.contains("pv-sheet")},c=function(){o.textContent=r.t(u()?"tab.edit":"tab.preview"),o.setAttribute("data-ic",u()?"edit":"eye"),o.setAttribute("aria-pressed",String(u()))},s=function(l){e.classList.toggle("pv-sheet",l),c(),window.scrollTo(0,0)};o.addEventListener("click",function(){s(!u())}),document.addEventListener("keydown",function(l){l.key==="Escape"&&u()&&!document.querySelector("dialog[open]")&&(l.preventDefault(),l.stopImmediatePropagation(),s(!1))},!0),document.addEventListener("ns-lang",c),c()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){setTimeout(ct,0)}):setTimeout(ct,0),r.typingIn=function(e){return!!e&&(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="INPUT"&&!/^(checkbox|radio|button|submit|reset|range|file|color|image)$/i.test(e.type))},window.addEventListener("keydown",function(e){if(!(e.key!=="Escape"||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||window.parent===window||document.querySelector("dialog[open]"))){var t=!1;try{t=!!window.parent.document}catch{}if(!t){var n=e.target;if(r.typingIn(n)){n.list&&n.value||n.blur();return}e.preventDefault();try{window.parent.postMessage({nsEsc:1},"*")}catch{}}}});var ie="nivesh-sahayak-backup";r.backupData=function(){return NSStore.exportAll().then(function(e){return{app:"Nivesh Sahayak",kind:"backup",version:1,saved:new Date().toISOString(),data:e}})},r.downloadBackup=function(){return r.backupData().then(function(e){var t=e.data&&e.data.biz||[],n=(t.length===1?r.bizShort(t[0],t):"NSBiz")+" backup "+r.today()+".nsbiz",a=new Blob([JSON.stringify(e,null,1)],{type:"application/json"}),o=r.el("a",{href:URL.createObjectURL(a),download:n});return document.body.appendChild(o),o.click(),o.remove(),setTimeout(function(){URL.revokeObjectURL(o.href)},4e3),NSStore.meta("lastBackup",Date.now())}).then(function(){r.toast(r.t("bk.saved")),qe()})},r.restoreFromFile=function(e){return e.text().then(function(t){var n=JSON.parse(t);if(!n||n.app!=="Nivesh Sahayak"||!n.data)throw new Error(r.t("bk.notours"));return n.part==="company"?r.importCompany(n.data,{file:e.name||""}):NSStore.importAll(n.data,!1,{file:e.name||""})}).then(function(t){return r.toast(t?r.t("bk.restored",{n:t}):r.t("bk.nothing")),t},function(t){throw r.toast(t instanceof SyntaxError?r.t("bk.unread"):t.message||r.t("bk.unread"),"bad"),t})};function qe(){var e=r.$("#ns-remind");e&&(e.hidden=!0)}r.checkReminder=function(){var e=NSStore.docStat?NSStore.docStat():NSStore.list("doc").then(function(t){return{n:t.length,oldest:t.length?Math.min.apply(null,t.map(function(n){return n.created||Date.now()})):0}});return Promise.all([NSStore.meta("lastBackup"),e,NSStore.meta("settings")]).then(function(t){var n=t[0]||0,a=t[1].n,o=t[2]&&t[2].remindDays!=null?+t[2].remindDays:7;if(!(!a||!o)){var i=t[1].oldest||Date.now();if(!(!n&&a<3&&Date.now()-i<864e5)){var u=(Date.now()-n)/864e5;if(!(u<o)){var c=r.$("#ns-remind");c&&(r.$("[data-remind-text]",c).textContent=n?r.t("rm.ago",{n:Math.floor(u)}):r.t("rm.none",{n:a}),c.hidden=!1)}}}}).catch(function(){})};var En="ns-folder";function lt(){return new Promise(function(e,t){var n=indexedDB.open(En,1);n.onupgradeneeded=function(){n.result.createObjectStore("h")},n.onsuccess=function(){e(n.result)},n.onerror=function(){t(n.error)}})}function we(e){return lt().then(function(t){return new Promise(function(n){var a=t.transaction("h").objectStore("h").get(e);a.onsuccess=function(){n(a.result)},a.onerror=function(){n(null)}})})}function se(e,t){return lt().then(function(n){return new Promise(function(a){var o=n.transaction("h","readwrite");t==null?o.objectStore("h").delete(e):o.objectStore("h").put(t,e),o.oncomplete=a,o.onerror=a})})}function j(){return we("dir")}function _e(e){return se("dir",e)}var Se=new URL("/",(window.NS_CFG||{}).vault||"https://my.niveshsahayak.in/vault.html",location.href),Mn=(function(){var e=(window.NS_CFG||{}).tools||[];return/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?null:"https://app.niveshsahayak.in/"})();function dt(){try{return window.top.NS_CFG&&!!window.top.NS_CFG.inapp&&window.top.location.origin===location.origin}catch{return!1}}r.folderHere=function(){return dt()||location.origin===Se.origin&&window.top===window},r.folderSupported=function(){return"showDirectoryPicker"in window&&!/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent)&&!(window.matchMedia&&matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches)};var ft=/[?&]autosave=1/.test(location.search);r.folderHome=function(){var e=Mn;if(!e){var t=document.querySelector("#ns-side a[data-ic=app]");e=t?t.href:"https://app.niveshsahayak.in/"}window.open(e+(e.indexOf("?")<0?"?":"&")+"autosave=1","_blank","noopener")};var ue="NSBiz",pt=30;function F(e,t){var n=e.name===ue?Promise.resolve(e):e.getDirectoryHandle(ue,{create:!0});return(t||[]).reduce(function(a,o){return a.then(function(i){return i.getDirectoryHandle(String(o).replace(/[\\\/:*?"<>|]+/g,"-"),{create:!0})})},n)}function ce(e){return e.name===ue?ue:e.name+" › "+ue}function Z(e,t,n){return e.getFileHandle(t,{create:!0}).then(function(a){return a.createWritable()}).then(function(a){return a.write(n).then(function(){return a.close()})})}function ht(e){var t=e.entries(),n=[],a=function(){return t.next().then(function(o){return o.done?n:(o.value[1].kind==="file"&&n.push(o.value[0]),a())})};return a()}function Yn(e,t){return F(e,["Backups"]).then(function(n){return Z(n,ie+"-"+r.today()+".json",t).then(function(){return ht(n)}).then(function(a){var o=a.filter(function(i){return i.indexOf(ie+"-")===0&&/\.json$/.test(i)}).sort().reverse().slice(pt);return Promise.all(o.map(function(i){return n.removeEntry(i).catch(function(){})}))})}).catch(function(){})}r.nsFolder={dir:F,place:ce};var An=/^(and|&|of|the|m\/s|ms)$/i;r.bizShort=function(e,t){var n=function(i){i=i||{};var u=String(i.short||i.src&&i.src.co||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);if(u)return u;var c=String(i.name||"").replace(/[^A-Za-z0-9 ]+/g," ").split(/\s+/).filter(function(s){return s&&!An.test(s)});return u=c.length>1?c.map(function(s){return s.charAt(0)}).join(""):(c[0]||"NSBIZ").slice(0,4),u.toUpperCase().slice(0,8)||"NSBIZ"},a=n(e),o=1;return(t||[]).some(function(i){return!i||i.id===(e&&e.id)?!0:(n(i)===a&&o++,!1)}),o>1?a+o:a};function Ln(e){var t=0,n=0;return e.forEach(function(a){t++,n=(n+(+a.updated||+a.created||+a.at||0)%1000000007+String(a.id||"").length*7)%2147483647}),t+":"+n}function T(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")}function mt(e,t,n){return t[e.biz]||n[T(e.seller&&e.seller.name)]||null}r.bizSet=function(e,t,n){var a=e.biz||[],o=a.filter(function(m){return m.id===t})[0];if(!o)return null;var i={},u={};a.forEach(function(m){i[m.id]=m,u[T(m.name)]=m});var c=n&&n.length?n.reduce(function(m,g){return m[g]=1,m},{}):null,s=(e.doc||[]).filter(function(m){var g=mt(m,i,u);return!g||g.id!==t?!1:!c||c[/^\d{4}-\d{2}-\d{2}/.test(m.date||"")?r.fy(m.date.slice(0,10)):"No date"]}),l=(e.doc||[]).filter(function(m){var g=mt(m,i,u);return g&&g.id===t}),d={},f={},p={},v={};l.forEach(function(m){[m.buyer,m.party,m.supplier].forEach(function(g){g&&g.name&&(d[T(g.name)]=1)}),m.name&&(d[T(m.name)]=1),(m.items||m.lines||[]).forEach(function(g){g&&(g.desc||g.item)&&(f[T(g.desc||g.item)]=1)}),[m.disp,m.tr,m.einv].forEach(function(g){g&&g.tname&&(p[T(g.tname)]=1),g&&g.veh&&(v[String(g.veh).toUpperCase().replace(/[\s.\-]/g,"")]=1)})});var b=(e.party||[]).filter(function(m){return m.biz?m.biz===t:!!d[T(m.name)]}),y=(e.item||[]).filter(function(m){return m.biz?m.biz===t:!!f[T(m.desc)]}),S=[];return(e.meta||[]).forEach(function(m){if(!(!m||!m.v)){var g=m.v,k=null;if(m.id==="settings")k={},Object.keys(g).forEach(function(M){M!=="byBiz"&&M!=="defBiz"&&(k[M]=g[M])}),g.byBiz&&g.byBiz[t]&&(k.byBiz={},k.byBiz[t]=g.byBiz[t]),k.defBiz=t;else if(m.id==="banks")g[t]&&(k={},k[t]=g[t]);else if(m.id==="groups"){var P={};b.concat(y).forEach(function(M){M.group&&(P[M.group]=1),M.cat&&(P[T(M.cat)]=1)}),k={},["party","item"].forEach(function(M){var C=Array.isArray(g[M])?g[M]:[],w={},N=!0;for(C.forEach(function(L){(P[L.id]||P[T(L.name)])&&(w[L.id]=1)});N;)N=!1,C.forEach(function(L){w[L.id]&&L.under&&!w[L.under]&&C.some(function(x){return x.id===L.under})&&(w[L.under]=1,N=!0)});k[M]=C.filter(function(L){return w[L.id]})})}else m.id==="dispatch"?k={tr:(g.tr||[]).filter(function(M){return p[T(M.name)]}),veh:(g.veh||[]).filter(function(M){return v[String(M.no||"").toUpperCase().replace(/[\s.\-]/g,"")]})}:m.id==="heads"&&(k=g);k&&S.push({id:m.id,v:k,updated:m.updated||Date.now()})}}),{biz:[o],party:b,item:y,doc:s,meta:S}},r.bizYears=function(e,t){var n=r.bizSet(e,t);if(!n)return[];var a={};return n.doc.forEach(function(o){a[/^\d{4}-\d{2}-\d{2}/.test(o.date||"")?r.fy(o.date.slice(0,10)):"No date"]=1}),Object.keys(a).sort()},r.shareBusiness=function(e,t){return NSStore.exportAll().then(function(n){var a=r.bizSet(n,e,t);if(!a)throw new Error("This business was not found.");var o=a.biz[0],i=r.bizShort(o,n.biz||[]),u=t&&t.length?t.slice().sort():r.bizYears(n,e).filter(function(f){return f!=="No date"}),c=i+(u.length?" "+u[0]+(u.length>1?" to "+u[u.length-1]:""):"")+".nsbiz",s=JSON.stringify({app:"Nivesh Sahayak",kind:"backup",part:"company",version:1,saved:new Date().toISOString(),business:{id:o.id,name:o.name,short:i},years:t&&t.length?u:"all",data:a}),l=new Blob([s],{type:"application/json"}),d=r.el("a",{href:URL.createObjectURL(l),download:c});return document.body.appendChild(d),d.click(),d.remove(),setTimeout(function(){URL.revokeObjectURL(d.href)},4e3),{name:c,docs:a.doc.length,parties:a.party.length,items:a.item.length}})},r.importCompany=function(e,t){var n=e.meta||[],a={};return Object.keys(e).forEach(function(o){o!=="meta"&&(a[o]=e[o])}),NSStore.importAll(a,!1,t).then(function(o){var i=e.biz&&e.biz[0]&&e.biz[0].id||"";return n.reduce(function(u,c){return u.then(function(){return NSStore.meta(c.id).then(function(s){var l=c.v||{},d=s&&typeof s=="object"?JSON.parse(JSON.stringify(s)):null;if(c.id==="settings")d=d||{},Object.keys(l).forEach(function(f){f!=="byBiz"&&f!=="defBiz"&&d[f]==null&&(d[f]=l[f])}),l.byBiz&&l.byBiz[i]&&(d.byBiz=d.byBiz||{},d.byBiz[i]||(d.byBiz[i]=l.byBiz[i])),d.defBiz||(d.defBiz=i);else if(c.id==="banks")d=d||{},Object.keys(l).forEach(function(f){var p=d[f]=Array.isArray(d[f])?d[f]:[];(l[f]||[]).forEach(function(v){p.some(function(b){return T(b.name)===T(v.name)})||p.push(v)})});else if(c.id==="groups")d=d||{},["party","item"].forEach(function(f){var p=d[f]=Array.isArray(d[f])?d[f]:[];(l[f]||[]).forEach(function(v){p.some(function(b){return b.id===v.id})||p.push(v)})});else if(c.id==="dispatch")d=d||{tr:[],veh:[]},d.tr=d.tr||[],d.veh=d.veh||[],(l.tr||[]).forEach(function(f){d.tr.some(function(p){return T(p.name)===T(f.name)})||d.tr.push(f)}),(l.veh||[]).forEach(function(f){d.veh.some(function(p){return String(p.no)===String(f.no)})||d.veh.push(f)});else if(c.id==="heads"){if(d)return;d=l}else return;return NSStore.meta(c.id,d)})})},Promise.resolve()).then(function(){return o})})};function vt(e){var t=e.biz||[],n={},a={},o={},i=function(s){return String(s||"").trim().toLowerCase().replace(/\s+/g," ")};t.forEach(function(s){n[s.id]=s,a[i(s.name)]=s}),(e.doc||[]).forEach(function(s){var l=n[s.biz]||a[i(s.seller&&s.seller.name)],d=l?r.bizShort(l,t):"Other",f=/^\d{4}-\d{2}-\d{2}/.test(s.date||"")?r.fy(s.date.slice(0,10)):"No date",p=d+"|"+f,v=o[p]||(o[p]={dir:[d],name:d+" "+f+".nsbiz",biz:l?{id:l.id,name:l.name,short:d}:null,fy:f,data:{doc:[]}});v.data.doc.push(s)});var u=Object.keys(o).map(function(s){return o[s]});t.forEach(function(s){var l=r.bizSet({biz:t,party:e.party,item:e.item,meta:e.meta,doc:e.doc},s.id);if(l){var d=r.bizShort(s,t);u.push({dir:[d],name:d+" Masters.nsbiz",biz:{id:s.id,name:s.name,short:d},cm:1,data:{biz:l.biz,party:l.party,item:l.item,meta:l.meta}})}}),u.push({dir:[],name:"NSBiz Masters.nsbiz",data:{biz:t,party:e.party||[],item:e.item||[],meta:e.meta||[],bin:e.bin||[]}}),u.push({dir:[],name:"NSBiz History.nsbiz",data:{log:e.log||[],ver:e.ver||[]}});var c={lastBackup:1,autosave:1};return u.forEach(function(s){s.path=s.dir.concat(s.name).join("/"),s.sig=Object.keys(s.data).map(function(l){var d=l==="meta"?s.data[l].filter(function(f){return!(f&&c[f.id])}):s.data[l];return l+"="+Ln(d)}).join(",")}),u}function bt(e,t){return JSON.stringify({app:"Nivesh Sahayak",kind:"backup",part:e.fy?"year":e.cm?"company":e.name.indexOf("History")>=0?"history":"masters",version:1,saved:new Date().toISOString(),business:e.biz||void 0,fy:e.fy||void 0,data:e.data},null,t?0:1)}function Nn(e,t,n){var a=vt(t);return Promise.all([we("parts"),we("partsDay")]).then(function(o){var i=o[0]||{},u={},c=r.today();a.forEach(function(d){u[d.path]=d.sig});var s=Promise.resolve(),l=0;return a.forEach(function(d){i[d.path]!==d.sig&&(s=s.then(function(){return F(e,["Data"].concat(d.dir)).then(function(f){return Z(f,d.name,bt(d,n))}).then(function(){l++})}))}),s.then(function(){return se("parts",u)}).then(function(){if(o[0]||F(e,["Data"]).then(function(f){return f.removeEntry(ie+".json")}).catch(function(){}),o[1]!==c){var d=Promise.resolve();return a.forEach(function(f){d=d.then(function(){return F(e,["Backups",c].concat(f.dir)).then(function(p){return Z(p,f.name,bt(f,!0))})})}),d.then(function(){return se("partsDay",c)}).then(function(){return F(e,["Backups"]).then(function(f){var p=f.entries(),v=[],b=function(){return p.next().then(function(y){return y.done?v:(y.value[1].kind==="directory"&&/^\d{4}-\d{2}-\d{2}$/.test(y.value[0])&&v.push(y.value[0]),b())})};return b().then(function(y){return Promise.all(y.sort().reverse().slice(pt).map(function(S){return f.removeEntry(S,{recursive:!0}).catch(function(){})}))})})})}}).then(function(){return l})})}r.backupParts=vt;var He=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],le="backup-info.json",R={last:0,t:0,run:null},xn=12e4,gt="NSBIZBK1";function Cn(e){return Array.prototype.map.call(new Uint8Array(e),function(t){return("0"+t.toString(16)).slice(-2)}).join("")}function Ie(e){return crypto.subtle.digest("SHA-256",e).then(Cn)}function je(e,t){return e.getFileHandle(t).then(function(n){return n.getFile()}).then(function(n){return n.text()}).then(JSON.parse).catch(function(){return null})}function Fe(e){return String(e).split("/").filter(Boolean)}function Re(e,t,n){return t.reduce(function(a,o){return a.then(function(i){return i.getDirectoryHandle(o,{create:!!n})})},Promise.resolve(e))}function Tn(e,t,n){var a=Fe(t);return Re(e,a.slice(0,-1),!0).then(function(o){return Z(o,a[a.length-1],n)})}function Pn(e,t){var n=Fe(t);return Re(e,n.slice(0,-1)).then(function(a){return a.getFileHandle(n[n.length-1])}).then(function(a){return a.getFile()}).then(function(a){return a.arrayBuffer()}).then(function(a){return new Uint8Array(a)})}function yt(e,t){var n=e.entries(),a=[],o=function(){return n.next().then(function(i){if(i.done)return a;var u=i.value[0],c=i.value[1];return c.kind==="file"?(a.push((t||"")+"/"+u),o()):yt(c,(t||"")+"/"+u).then(function(s){return a=a.concat(s),o()})})};return o()}function Dn(e,t){var n=Fe(t);return Re(e,n.slice(0,-1)).then(function(a){return a.removeEntry(n[n.length-1])}).catch(function(){})}function wt(e,t,n){return F(e,["Backup",t]).then(function(a){return je(a,le).then(function(o){var i=r.today(),u={},c={};return o&&!n&&o.date===i&&(o.files||[]).forEach(function(s){u[s.name]=s.stamp,c[s.name]=s}),NSStore.snapshot(u,!0).then(function(s){if(!s||s.desk||!s.files)return s&&s.desk?"desk":"none";var l=[];return s.files.reduce(function(d,f){return d.then(function(){if(f.same&&c[f.name]){l.push(c[f.name]);return}return Ie(f.bytes).then(function(p){return Tn(a,f.name,f.bytes).then(function(){l.push({name:f.name,stamp:f.stamp||"",size:f.bytes.length,sha256:p})})})})},Promise.resolve()).then(function(){var d={};return l.forEach(function(f){d[f.name]=1}),d["/"+le]=1,yt(a).then(function(f){return Promise.all(f.filter(function(p){return!d[p]}).map(function(p){return Dn(a,p)}))})}).then(function(){var d={app:"NSBiz",kind:"nsbiz-files",version:1,saved:new Date(s.at).toISOString(),at:s.at,date:i,folder:t,logins:!!s.logins,cipher:!!s.cipher,files:l};return Z(a,le,JSON.stringify(d,null,1)).then(function(){return"ok"})})})})})}function $e(e,t){if(!window.NSStore||!NSStore.snapshot)return Promise.resolve("none");var n=xn-(Date.now()-R.last);return!t&&n>0?(clearTimeout(R.t),R.t=setTimeout(function(){$e(e,!0).catch(function(){})},n),Promise.resolve("wait")):(R.run||(R.run=wt(e,He[new Date().getDay()],!1).then(function(a){return R.last=Date.now(),R.run=null,a},function(a){throw R.run=null,a})),R.run)}function St(e,t){return!e||e.kind!=="nsbiz-files"||!Array.isArray(e.files)?Promise.reject(new Error(r.t("fb.e_notns"))):t.reduce(function(n,a,o){return n.then(function(){var i=e.files[o];if(!a.bytes||a.bytes.length!==i.size)throw new Error(r.t("fb.e_damaged",{f:i.name}));return Ie(a.bytes).then(function(u){if(u!==i.sha256)throw new Error(r.t("fb.e_mismatch",{f:i.name}))})})},Promise.resolve()).then(function(){return{head:e,files:t}})}r.fileBackup={days:He,copy:function(e){return j().then(function(t){return t?t.queryPermission({mode:"readwrite"}).then(function(n){return n!=="granted"?"ask":e?wt(t,e,!0):$e(t,!0)}):"off"})},list:function(){return j().then(function(e){return e?e.queryPermission({mode:"readwrite"}).then(function(t){return t!=="granted"?null:Promise.all(He.concat(["Before restore"]).map(function(n){return F(e,["Backup"]).then(function(a){return a.getDirectoryHandle(n)}).then(function(a){return je(a,le)}).then(function(a){return a&&a.kind==="nsbiz-files"?{folder:n,date:a.date,at:a.at,logins:a.logins,n:a.files.length,size:a.files.reduce(function(o,i){return o+(i.size||0)},0)}:null}).catch(function(){return null})}))}):null}).then(function(e){return e&&e.filter(Boolean).sort(function(t,n){return n.at-t.at})})},readFolder:function(e,t){var n=t?Promise.resolve(t):j().then(function(a){return F(a,["Backup",e])});return n.then(function(a){return je(a,le).then(function(o){if(!o||o.kind!=="nsbiz-files")throw new Error(r.t("fb.e_nofolder"));return Promise.all(o.files.map(function(i){return Pn(a,i.name).then(function(u){return{name:i.name,bytes:u}},function(){return{name:i.name,bytes:null}})})).then(function(i){return St(o,i)})})})},pack:function(){return NSStore.snapshot({},!1).then(function(e){if(!e||!e.files)throw new Error(r.t("fb.e_notdata"));return Promise.all(e.files.map(function(t){return Ie(t.bytes)})).then(function(t){var n={app:"NSBiz",kind:"nsbiz-files",version:1,saved:new Date(e.at).toISOString(),at:e.at,date:r.today(),logins:!!e.logins,cipher:!!e.cipher,files:e.files.map(function(i,u){return{name:i.name,stamp:i.stamp||"",size:i.bytes.length,sha256:t[u]}})},a=new TextEncoder().encode(JSON.stringify(n)),o=new Uint8Array(4);return new DataView(o.buffer).setUint32(0,a.length,!0),new Blob([gt,o,a].concat(e.files.map(function(i){return i.bytes})),{type:"application/octet-stream"})})})},unpack:function(e){return e.arrayBuffer().then(function(t){var n=new Uint8Array(t);if(n.length<12||new TextDecoder().decode(n.subarray(0,8))!==gt)throw new Error(r.t("fb.e_notfile"));var a=new DataView(t,8,4).getUint32(0,!0),o;try{o=JSON.parse(new TextDecoder().decode(n.subarray(12,12+a)))}catch{throw new Error(r.t("fb.e_filedamaged"))}var i=12+a,u=(o.files||[]).map(function(c){var s=n.subarray(i,i+c.size);return i+=c.size,{name:c.name,bytes:s.length===c.size?s.slice():null}});return St(o,u)})},restore:function(e,t){var n=NSStore.deskBackup?NSStore.deskBackup("bkDays").catch(function(){return null}):Promise.resolve(null),a=n.then(function(o){return o?"desk":r.fileBackup.copy("Before restore")}).then(function(o){return o==="ok"||o==="desk"?o:r.addon.here()?r.fileBackup.pack().then(function(i){return i.arrayBuffer()}).then(function(i){return q("before",{pack:i},[i])}).then(function(){return"addon"}):r.fileBackup.pack().then(function(i){var u=r.el("a",{href:URL.createObjectURL(i),download:"NSBiz-before-restore-"+r.today()+".nsbiz"});return document.body.appendChild(u),u.click(),u.remove(),setTimeout(function(){URL.revokeObjectURL(u.href)},4e3),"download"})});return a.then(function(o){return NSStore.restoreFiles(e.files,t).then(function(i){return i.saved=o,i})})}};var E={ver:document.documentElement.getAttribute("data-nsbiz-addon")||"",origin:"",frame:null,wait:{},n:0,ready:null,last:0,day:0,dated:0,db:0,t:0};function zn(){return E.ready||(E.ready=new Promise(function(e,t){var n=setTimeout(function(){window.removeEventListener("message",a),E.ready=null,t(new Error("addon"))},8e3);function a(o){o.source!==window||!o.data||o.data.nsbizAddon!=="ready"||!/^(chrome|moz|ms-browser)-extension:\/\//.test(o.data.origin||"")||(window.removeEventListener("message",a),clearTimeout(n),E.origin=o.data.origin,E.frame=document.getElementById("nsbiz-addon-bridge"),E.frame?e():t(new Error("addon")))}window.addEventListener("message",a),window.postMessage({nsbizAddon:"bridge"},location.origin)})),E.ready}window.addEventListener("message",function(e){var t=e.data;if(!(!E.origin||e.origin!==E.origin||!t||!t.nsbizRes||!E.wait[t.nsbizRes])){var n=E.wait[t.nsbizRes];delete E.wait[t.nsbizRes],clearTimeout(n.t),t.err?n.rej(new Error(t.err)):n.res(t.res)}});function q(e,t,n){return zn().then(function(){return new Promise(function(a,o){var i="x"+ ++E.n+"-"+Date.now();E.wait[i]={res:a,rej:o,t:setTimeout(function(){delete E.wait[i],o(new Error("addon"))},10*6e4)},E.frame.contentWindow.postMessage({nsbizReq:i,op:e,arg:t||{}},E.origin,n||[])})})}function Bn(){return NSStore.exportAll().then(function(e){var t=window.NSBooks,n=e.doc||[],a={data:e,ledger:[],totals:{}};return t&&((e.biz||[]).forEach(function(o){var i=[];try{i=t.inBooks(n,o.name)}catch{i=[]}i.forEach(function(u){var c=[];try{c=t.postings(u)}catch{}var s=t.partyName?t.partyName(u):"";c.forEach(function(l){a.ledger.push({biz:o.name,date:u.date||"",id:u.id||"",type:u.virt||u.type||"",no:u.no||"",party:s,a:l.a,dr:l.dr||0,cr:l.cr||0})})})}),n.forEach(function(o){if(o.items&&t.itemTotals)try{a.totals[o.id]=t.itemTotals(o)}catch{}})),a})}function kt(e){var t=null;if(e)t={locked:!0};else if(window.NSHomeUI&&NSHomeUI.digest)try{t=NSHomeUI.digest()}catch{t=null}return!t||!t.locked&&!t.biz?Promise.resolve():(t.app=location.origin+location.pathname,q("digest",t).catch(function(){}))}var Et=/^ns-(gstin-recent|pl-draft-)/;function Mt(e,t){return!e||!e.prefs||!e.prefs.sync?Promise.resolve():NSStore.meta("prefs").then(function(n){if(n=n||{},t)return q("syncGet").then(function(o){var i=0;return Object.keys(o||{}).forEach(function(u){var c=o[u];Et.test(u)||!c||(!n[u]||(n[u].t||0)<(c.t||0))&&(n[u]=c,i++)}),i?NSStore.meta("prefs",n).then(function(){r.prefPull&&r.prefPull()}):null});var a={};return Object.keys(n).forEach(function(o){Et.test(o)||(a[o]=n[o])}),q("syncPut",{prefs:a})}).catch(function(){})}r.helperUp=!1,r.helper=function(e,t){var n=r.addonAny&&r.addonAny();return n?n.call("helper",Object.assign({op:e},t||{})):Promise.reject(new Error("The NSBiz Helper add-on is not in this browser"))},r.helperCheck=function(){var e=r.addonAny&&r.addonAny();return e?e.status().then(function(t){return t&&t.helper?r.helper("hello"):null}).then(function(t){var n=!!(t&&t.ok);return n!==r.helperUp&&(r.helperUp=n,r.helperInfo=t||null,document.dispatchEvent(new CustomEvent("ns-helper"))),n},function(){return!1}):Promise.resolve(!1)};var On="https://github.com/raimayank7/ns-desktop-releases/releases/download/helper-v1.0.0/NSBiz-Helper-Setup.exe";function qn(e,t){e=String(e||"0").split("."),t=String(t).split(".");for(var n=0;n<3;n++){var a=+e[n]||0,o=+t[n]||0;if(a!==o)return a>o}return!0}r.helperState=function(){var e=r.addonAny&&r.addonAny();if(!e)return Promise.resolve({addon:!1});var t={addon:!0,ver:e.version||""};return e.status().then(function(n){return t.sw=!!(n&&n.helper),t.sw?r.helper("hello").then(function(a){return t.prog=!!(a&&a.ok),t.info=a||null,t},function(a){return t.prog=!1,t.err=String(a&&a.message||a),t}):t},function(n){return t.err=String(n&&n.message||n),t}).then(function(n){var a=!!n.prog;return a!==r.helperUp&&(r.helperUp=a,r.helperInfo=n.info||null,document.dispatchEvent(new CustomEvent("ns-helper"))),n})};function At(e){var t=r.t,n=r.esc,a='<i class="md-dot on"></i>',o='<i class="md-dot"></i>',i='<i class="md-dot warn"></i>',u=r.browserName?r.browserName():"",c=r.addonStores&&r.addonStores[u],s='<p class="soft">'+n(t("hx.intro"))+"</p>";if(s+=r.mdRow("1. "+t("hx.add"),e.addon?a+n(t("hx.add_on")):o+n(t("hx.add_off")),t("hx.add_tip"),e.addon?"":c?'<a class="btn sm primary" href="'+n(c)+'" target="_blank" rel="noopener">'+n(t("hx.add_get",{b:u}))+" ↗</a>":""),!e.addon&&!c&&(s+='<p class="note">'+n(t(r.onComputer&&r.onComputer()?"hx.add_soon":"hx.add_pc",{b:u||t("oa.thisbr")}))+"</p>"),e.addon){var l=qn(e.ver,"1.0.2");s+=r.mdRow("2. "+t("hx.sw"),e.sw?a+n(t("hx.sw_on")):i+n(t("hx.sw_off")),t("hx.sw_how"),e.sw?"":l?'<button type="button" class="btn sm primary" data-hx="open">'+n(t("hx.sw_open"))+"</button>":""),e.sw||(s+='<p class="note">'+n(t("hx.sw_how"))+"</p>")}if(e.addon&&e.sw){var d=e.info||{};s+=r.mdRow("3. "+t("hx.prog"),e.prog?a+n(t("hx.prog_on"))+n(t(d.excel?"hx.prog_xl":"hx.prog_noxl"))+(d.folder?"<br>"+n(t("hx.prog_dir",{f:d.folder})):""):i+n(t("hx.prog_off")),t("hx.prog_tip"),e.prog?"":'<a class="btn sm primary" href="'+On+'" rel="nofollow" download>'+n(t("hx.prog_get"))+"</a>"),!e.prog&&e.err&&(s+='<p class="soft">'+n(t("hx.err",{e:e.err}))+"</p>"),e.prog||(s+='<p class="note">'+n(t("hx.prog_after"))+"</p>")}else e.addon&&(s+=r.mdRow("3. "+t("hx.prog"),o+n(t("hx.prog_wait")),t("hx.prog_tip"),""));var f=[];return e.addon&&f.push("hx.c1","hx.c2","hx.c3","hx.c4"),e.prog&&f.push("hx.c5","hx.c6","hx.c7","hx.c8"),s+="<h3>"+n(t("hx.can"))+"</h3>"+(f.length?'<ul class="hx-list">'+f.map(function(p){return"<li>"+n(t(p))+"</li>"}).join("")+"</ul>":'<p class="soft">'+n(t("hx.none"))+"</p>"),e.addon&&!e.prog&&(s+='<p class="soft">'+n(t("hx.later"))+"</p>"),s+='<div class="md-bar"><button type="button" class="btn sm" data-hx="again" data-ic="refresh">'+n(t("hx.again"))+"</button></div>",s}function ke(e){e&&(e.innerHTML='<p class="soft">'+r.esc(r.t("hx.checking"))+"</p>",r.helperState().then(function(t){e.innerHTML=At(t)},function(){e.innerHTML=At({addon:!1})}))}r.mdExt=(r.mdExt||[]).concat([function(e){Promise.resolve().then(function(){var t=r.$(".md-nav",e),n=r.$(".md-panes",e);if(!(!t||!n||r.$("#md-t-hx",e))){var a=r._mdTab==="hx",o=r.el("button",{type:"button",role:"tab",id:"md-t-hx","aria-controls":"md-p-hx","aria-selected":String(a),tabindex:a?"0":"-1","data-md-tab":"hx","data-ic":"tool"});o.textContent=r.t("hx.tab"),t.appendChild(o);var i=r.el("section",{class:"md-pane",role:"tabpanel",id:"md-p-hx","aria-labelledby":"md-t-hx","data-md-pane":"hx"});a||(i.hidden=!0),n.appendChild(i),a&&(r.$$("[data-md-tab]",e).forEach(function(u){u!==o&&(u.setAttribute("aria-selected","false"),u.tabIndex=-1)}),r.$$(".md-pane",e).forEach(function(u){u!==i&&(u.hidden=!0)}),ke(i)),o.addEventListener("click",function(){ke(i)})}})}]),r.openHelperStatus=function(){r._mdTab="hx";var e=window.top!==window&&window.top.NS&&window.top.NS.openHelperStatus;try{if(e&&window.top.location.origin===location.origin)return e()}catch{}r.openMyData()},document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-hx], [data-hx-status]");if(t){if(t.hasAttribute("data-hx-status")){e.preventDefault(),r.openHelperStatus();return}var n=t.getAttribute("data-hx"),a=t.closest('[data-md-pane="hx"]');if(n==="again")ke(a);else if(n==="open"){var o=r.addonAny&&r.addonAny();o&&o.call("openWindow",{part:"hlp"}).then(function(){r.toast(r.t("hx.opened"))},function(){r.toast(r.t("hx.sw_how"),"bad")})}}}),window.addEventListener("focus",function(){var e=r.$("#md-p-hx");e&&!e.hidden&&e.closest("dialog[open]")&&ke(e)});function Lt(e){for(var t="",n=0;n<e.length;n+=32768)t+=String.fromCharCode.apply(null,e.subarray(n,n+32768));return btoa(t)}function Nt(e){for(var t=atob(e),n=new Uint8Array(t.length),a=0;a<t.length;a++)n[a]=t.charCodeAt(a);return n}r.u8b64=Lt,r.b64u8=Nt,r.helperXL={fill:function(e,t,n){return r.helper("xlFill",{b64:Lt(e instanceof Uint8Array?e:new Uint8Array(e)),ext:t,spec:n}).then(function(a){return{ok:!0,written:a.written,errors:a.errors||[],bytes:Nt(a.b64||"")}},function(a){var o=String(a&&a.message||a);return{ok:!1,noexcel:/Excel is not installed/i.test(o),errors:[o]}})}},r.addonStart=function(){return setTimeout(function(){r.helperCheck()},2e3),q("hello").then(function(e){return NSStore.auth("authStatus").then(function(t){return!!(t&&t.on)},function(){return!1}).then(function(t){return Promise.all([kt(t),t?null:Mt(e,!0)])})}).catch(function(){})};function xt(e,t){var n=Date.now();return!t&&n-E.last<3e4?(clearTimeout(E.t),E.t=setTimeout(function(){de()},3e4-(n-E.last)),Promise.resolve("wait")):(E.last=n,q("hello").then(function(a){return NSStore.auth("authStatus").then(function(o){return!!(o&&o.on)},function(){return!1}).then(function(o){kt(o),o||Mt(a,!1);var i=t||n-E.day>6e5,u=t||n-E.dated>36e5,c=e||o?Promise.resolve(null):r.backupData().then(function(l){return JSON.stringify(l,null,1)}),s=i&&NSStore.snapshot?r.fileBackup.pack().then(function(l){return l.arrayBuffer()},function(){return null}):Promise.resolve(null);return Promise.all([c,s]).then(function(l){return!l[0]&&!l[1]?"none":q("backup",{json:l[0],pack:l[1],dated:u,day:i&&!e},l[1]?[l[1]]:[]).then(function(){return l[1]&&(E.day=n),l[0]&&u&&(E.dated=n),a&&a.prefs&&a.prefs.dbcopy&&!o&&(t||n-E.db>12e4)?(E.db=n,Bn().then(function(d){return q("dbcopy",{payload:d})}).catch(function(){}).then(function(){return"ok"})):"ok"})})})}).catch(function(){return"fail"}))}r.addonAny=function(){if(r.addon&&r.addon.on)return r.addon;try{var e=window.top!==window&&window.top.location.origin===location.origin&&window.top.NS&&window.top.NS.addon;return e&&e.on?e:null}catch{return null}},r.addon={on:!!E.ver,version:E.ver,call:q,here:function(){return!!E.ver&&r.folderHere()},kept:function(){return q("keptData")},status:function(){return q("status")},show:function(){return q("show")},now:function(){return de(!0)},error:function(){return H.err?String(H.err&&H.err.stack||H.err):""}},r.addonRestore=function(){return q("keptData").then(function(e){if(!e||!e.bytes)throw new Error(r.t("ax.none"));return r.fileBackup.unpack(new Blob([e.bytes])).then(function(t){var n=new Date(e.at).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});return(r.ask?r.ask(r.t("ax.ask",{when:n}),{ok:r.t("ax.restore"),danger:!0}):Promise.resolve(window.confirm(r.t("ax.ask",{when:n})))).then(function(a){return a?r.fileBackup.restore(t,"add-on copy "+n).then(function(o){return r.toast(r.t("ax.back")),document.dispatchEvent(new CustomEvent("ns-data")),o}):null})})}).catch(function(e){throw r.toast(e&&e.message&&e.message!=="addon"?e.message:r.t("ax.fail"),"bad"),e})};var H={t:0,st:"",note:null};function Ee(e){return window.NSStore?NSStore.meta("autosave",e).catch(function(){}):Promise.resolve()}function de(e){e=e===!0;var t=function(){return j().then(function(n){return!n||!r.folderSupported()?r.addon.here()?xt(!1,e).then(function(a){if(a!=="ok")return a;var o=Date.now();return NSStore.meta("lastBackup",o).then(function(){return Ee({name:r.t("ax.name"),last:o,host:location.hostname,addon:!0})}).then(function(){return"ok"})}):"off":(r.addon.here()&&xt(!0,e).catch(function(){}),n.queryPermission({mode:"readwrite"}).then(function(a){return a!=="granted"?"ask":NSStore.auth("authStatus").then(function(o){return!!(o&&o.on)},function(){return!1}).then(function(o){return o?null:(NSStore.docStat?NSStore.docStat().catch(function(){return null}):Promise.resolve(null)).then(function(i){var u=i&&i.n>5e3,c=Date.now();return!e&&u&&H.jsonAt&&c-H.jsonAt<12e4?null:(H.jsonAt=c,NSStore.exportAll().then(function(s){return Nn(n,s,u)}))})}).then(function(){return $e(n).catch(function(){})}).then(function(){var o=Date.now();return se("last",o).then(function(){return NSStore.meta("lastBackup",o)}).then(function(){return Ee({name:ce(n)+" › Data",last:o,host:location.hostname})}).then(function(){return"ok"})})}))}).catch(function(n){return H.err=n,"fail"})};return(navigator.locks&&navigator.locks.request?navigator.locks.request("ns-af-top",t):t()).then(function(n){return H.st=n,K(n==="ask"?"oa.paused":null),n==="ok"&&qe(),n==="ask"&&_n(),n==="ask"&&window.NSStore&&NSStore.meta("autosave").then(function(a){a&&a.name&&!a.paused&&Ee(Object.assign({},a,{paused:!0}))}).catch(function(){}),n})}var Ct=!1;function _n(){if(!(Ct||!r.folderHere())){Ct=!0;var e=function(t){t.target&&t.target.closest&&t.target.closest('[data-act^="folder"],[data-act="af-later"]')||(document.removeEventListener("pointerdown",e,!0),document.removeEventListener("keydown",e,!0),K.later||r.folderAllow())};document.addEventListener("pointerdown",e,!0),document.addEventListener("keydown",e,!0)}}r.browserName=function(){var e=navigator.userAgent;return/Edg(e|A|iOS)?\//.test(e)?"Edge":/OPR\/|Opera/.test(e)?"Opera":navigator.brave?"Brave":/Vivaldi\//.test(e)?"Vivaldi":/SamsungBrowser\//.test(e)?"Samsung Internet":/Firefox\/|FxiOS\//.test(e)?"Firefox":/Chrome\/|CriOS\//.test(e)?"Chrome":/Safari\//.test(e)?"Safari":""},r.onComputer=function(){return!/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent)},r.addonStores={Chrome:"https://chromewebstore.google.com/detail/cgfkgeplflfadejffmomnnhcopjkknpm",Firefox:"https://addons.mozilla.org/en-US/firefox/addon/nsbiz-helper/"},r.isInstalled=function(){return!!(window.matchMedia&&matchMedia("(display-mode: standalone), (display-mode: window-controls-overlay)").matches)||navigator.standalone===!0};function Y(e){!r.folderHere()||!(r.folderSupported()||r.addon.on)||(clearTimeout(H.t),H.t=setTimeout(function(){if(Date.now()-Tt<2e3)return Y(2500);de()},e??1500))}var Tt=0;document.addEventListener("keydown",function(){Tt=Date.now()},!0);function Pt(e){r.toast(r.t("oa.done",{name:e})),qe(),K(null)}r.folderPick=function(){return r.folderHere()?window.showDirectoryPicker({id:"ns-backup",mode:"readwrite",startIn:"documents"}).then(function(e){return _e(e).then(de).then(function(t){if(t==="ok")return Pt(ce(e)+" › Data"),e.name;throw r.toast(r.t("oa.fail"),"bad"),new Error(t)})}):(r.folderHome(),Promise.reject(new Error("elsewhere")))},r.folderAllow=function(){return r.folderHere()?j().then(function(e){return e?e.requestPermission({mode:"readwrite"}).then(function(t){return t!=="granted"?!1:de().then(function(n){return n==="ok"&&Pt(ce(e)+" › Data"),n==="ok"})}):!1}).catch(function(){return!1}):(r.folderHome(),Promise.resolve(!1))},r.folderOff=function(){return _e(null).then(function(){return se("last",null)}).then(function(){return Ee(null)}).then(function(){return window.NSStore?NSStore.autosave("afOff").catch(function(){}):null}).then(function(){r.toast(r.t("oa.offt")),K(null)})},r.folderStatus=function(){if(r.addon.here()&&window.NSStore){var e=function(){return NSStore.meta("lastBackup").then(function(t){return{supported:!0,on:!0,here:!0,addon:!0,allowed:!0,name:r.t("ax.name"),file:ie+".json",last:t||0,canFolder:r.folderSupported()}})};return r.folderSupported()?j().then(function(t){return t?null:e()}).catch(function(){return null}).then(function(t){return t||Dt()}):e().catch(function(){return{supported:!0,on:!1,here:!0}})}return Dt()};function Dt(){return r.folderSupported()?window.NSStore?r.folderHere()?Promise.all([j(),we("last")]).then(function(e){var t=e[0];return t?t.queryPermission({mode:"readwrite"}).then(function(n){return{supported:!0,on:!0,here:!0,name:ce(t)+" › Data",file:"NSBiz Masters.nsbiz",allowed:n==="granted",last:e[1]||0}}):NSStore.meta("autosave").then(function(n){return{supported:!0,on:!1,here:!0,other:n&&n.host!==location.hostname?n:null}})}).catch(function(){return{supported:!0,on:!1,here:!0}}):NSStore.meta("autosave").then(function(e){return e&&e.name?{supported:!0,on:!0,elsewhere:!0,allowed:!e.paused,name:e.name,file:"NSBiz Masters.nsbiz",last:e.last||0,host:e.host||""}:{supported:!0,on:!1}},function(){return{supported:!0,on:!1,home:!1}}):Promise.resolve({supported:!0,on:!1,home:!1}):window.NSStore?NSStore.meta("autodl").then(function(e){return{supported:!1,autodl:!!e}},function(){return{supported:!1}}):Promise.resolve({supported:!1})}function zt(e,t,n,a){return r.folderSupported()?j().then(function(o){return o?o.queryPermission({mode:"readwrite"}).then(function(i){return i!=="granted"?e==="put"?!1:null:F(o,t).then(function(u){if(e==="put")return Z(u,n,a).then(function(){return!0});var c=new RegExp(a,"i");return ht(u).then(function(s){var l=s.filter(function(d){return c.test(d)}).sort().pop();return l?u.getFileHandle(l).then(function(d){return d.getFile()}).then(function(d){return{name:l,blob:d}}):null})})}):e==="put"?!1:null}).catch(function(){return e==="put"?!1:null}):Promise.resolve(e==="put"?!1:null)}var X={n:0,wait:{}};r.folderFile=function(e,t,n,a){return r.folderHere()?zt(e,t,n,a):window.top===window?Promise.resolve(e==="put"?!1:null):new Promise(function(o){var i="f"+ ++X.n+"-"+Date.now(),u=setTimeout(function(){delete X.wait[i],o(e==="put"?!1:null)},6e3);X.wait[i]=function(c){clearTimeout(u),o(c)};try{window.top.postMessage({nsf:e,id:i,path:t,name:n,data:a},"*")}catch{clearTimeout(u),o(e==="put"?!1:null)}})},window.addEventListener("message",function(e){var t=e.data;if(!(!t||typeof t!="object")){if(t.nsfr&&X.wait[t.nsfr]){var n=X.wait[t.nsfr];delete X.wait[t.nsfr],n(t.res);return}if(!(!t.nsf||!t.id||!r.folderHere()||!e.source)){var a="";try{a=new URL(e.origin).hostname}catch{return}!/(^|\.)niveshsahayak\.in$|^localhost$|^127\.0\.0\.1$/.test(a)||!/^(put|find)$/.test(t.nsf)||!Array.isArray(t.path)||zt(t.nsf,t.path.slice(0,4),String(t.name||""),t.data).then(function(o){e.source.postMessage({nsfr:t.id,res:o},e.origin)})}}}),r.folderWrite=function(){return Y(),Promise.resolve(!0)};function K(e){var t=r.$("#ns-afbar");if(!e){t&&t.remove();return}if(!(t||!document.body||K.later||window.top!==window)){t=r.el("div",{id:"ns-afbar",class:"remind",role:"status"}),t.innerHTML='<div class="wrap"><span></span><button type="button" class="btn" data-act="folder-allow"></button><button type="button" class="btn" data-act="af-later"></button></div>',r.$("span",t).textContent=r.t(e),r.$('[data-act="folder-allow"]',t).textContent=r.t("oa.resume"),r.$('[data-act="af-later"]',t).textContent=r.t("later");var n=r.$("#main")||document.body;n.insertBefore(t,n.firstChild)}}document.addEventListener("ns-saved",function(){Y()}),document.addEventListener("ns-autosave",function(e){e.detail==="chg"&&Y()});function Bt(){if(!(window.top!==window||!window.NSStore)){if(r.addon.here()&&NSStore.ready().then(function(){r.addonStart(),Y(800)}).catch(function(){}),!r.folderSupported()){ft&&r.folderHere()&&r.openMyData&&(r._mdTab="af",r.openMyData());return}if(!r.folderHere()){location.origin!==Se.origin&&j().then(function(e){e&&_e(null)}).catch(function(){});return}NSStore.ready().then(function(){return j().then(function(e){e&&Y(200)})}).then(function(){ft&&r.openMyData&&(r._mdTab="af",r.openMyData())}).catch(function(){})}}document.readyState==="complete"?setTimeout(Bt,1500):window.addEventListener("load",function(){setTimeout(Bt,1500)});function Qe(e){r.folderSupported()||!r.folderHere()||!window.NSStore||r.addon.on||Promise.all([NSStore.meta("autodl"),NSStore.meta("lastBackup"),NSStore.list("doc"),NSStore.list("party")]).then(function(t){if(!(!t[0]||!t[2].length&&!t[3].length)&&!(!e&&Date.now()-(t[1]||0)<20*36e5))return r.downloadBackup()}).catch(function(){})}window.top===window&&(setTimeout(function(){Qe()},6e3),setInterval(function(){Qe()},36e5)),r.splitStore=function(){var e=navigator.userAgent;return/AppleWebKit/.test(e)&&!/Chrome\/|Chromium\/|Edg\//.test(e)};function Ot(){if(!(!r.splitStore()||window.top!==window||dt()||!window.NSStore||r.$("#ns-wknote"))){try{if(localStorage.getItem("ns-wk-note"))return}catch{return}var e=r.$("#ns-side a[data-ic=app]"),t=e?e.href:"https://app.niveshsahayak.in/",n=location.hostname.split(".")[0],a=location.origin===Se.origin||!/niveshsahayak\.in$/.test(location.hostname)?t:t.replace(/\/?$/,"/")+"#do/"+n+"/",o=r.el("div",{id:"ns-wknote",class:"remind",role:"note"});o.innerHTML='<div class="wrap"><span></span><a class="btn primary" data-ic="app"></a><button type="button" class="btn" data-wk-ok data-ic="check"></button></div>',r.$("span",o).textContent=r.t("wk.note");var i=r.$("a",o);i.href=a,i.textContent=r.t("wk.open"),r.$("[data-wk-ok]",o).textContent=r.t("wk.ok"),r.$("[data-wk-ok]",o).onclick=function(){try{localStorage.setItem("ns-wk-note","1")}catch{}o.remove()};var u=r.$("#main")||document.body;u.insertBefore(o,u.firstChild)}}document.readyState==="complete"?setTimeout(Ot,1200):window.addEventListener("load",function(){setTimeout(Ot,1200)});var Me=/^ns-(aato|tally-led|prl|bc-set|gstcal|gstcal-told|gstcal-note|pl-draft-.+|hsn-band|stock-(sv|lv|mv)|gstin-recent|c8|g1|g3|td|dash|qe|period|ageing|tb-style|lg-view|rep-col|rep-smby|pack|dens|tsize)$/,Ue=Storage.prototype.setItem,qt=Storage.prototype.removeItem,ee={},_t=0;function Ae(e){if(e){try{Ue.call(localStorage,"ns-prefs-t",JSON.stringify(e))}catch{}return e}try{return JSON.parse(localStorage.getItem("ns-prefs-t")||"{}")||{}}catch{return{}}}function Ht(){var e=ee;ee={},!(!Object.keys(e).length||!window.NSStore)&&NSStore.ready().then(function(t){if(t!=="vault"){Object.assign(ee,e);return}return NSStore.meta("prefs").then(function(n){return n=n||{},Object.keys(e).forEach(function(a){(!n[a]||(n[a].t||0)<=e[a].t)&&(n[a]=e[a])}),NSStore.meta("prefs",n)})}).catch(function(){})}function It(e,t){var n=Date.now(),a=Ae();a[e]=n,Ae(a),ee[e]={v:t,t:n},clearTimeout(_t),_t=setTimeout(Ht,800)}try{Storage.prototype.setItem=function(e,t){Ue.call(this,e,t),this===window.localStorage&&Me.test(e)&&It(e,String(t))},Storage.prototype.removeItem=function(e){qt.call(this,e),this===window.localStorage&&Me.test(e)&&It(e,null)}}catch{}function Ve(){window.NSStore&&NSStore.ready().then(function(e){if(e==="vault")return NSStore.meta("prefs").then(function(t){t=t||{};for(var n=Ae(),a={},o=0,i=0;i<localStorage.length;i++){var u=localStorage.key(i);Me.test(u)&&(a[u]=1)}Object.keys(t).forEach(function(c){var s=t[c];if(!(!Me.test(c)||!s||(n[c]||0)>=(s.t||0))){try{s.v==null?qt.call(localStorage,c):Ue.call(localStorage,c,s.v)}catch{return}n[c]=s.t,o++}}),Object.keys(a).forEach(function(c){t[c]&&(t[c].t||0)>=(n[c]||0)||(ee[c]={v:localStorage.getItem(c),t:n[c]||Date.now()})}),Ae(n),Object.keys(ee).length&&Ht(),o&&document.dispatchEvent(new CustomEvent("ns-prefs",{detail:o}))})}).catch(function(){})}r.prefPull=Ve,document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ve):setTimeout(Ve,0);var Hn=0;r.mdRow=function(e,t,n,a){var o=r.esc,i=n?"md-tip-"+ ++Hn:"";return'<div class="md-row"><div class="md-rl"><b>'+o(e)+"</b>"+(n?'<button type="button" class="hp-q" data-md-tip aria-expanded="false" aria-controls="'+i+'" aria-label="'+o(r.t("hp.btn",{what:e}))+'" title="'+o(r.t("hp.btn",{what:e}))+'">?</button>':"")+(t?'<span class="md-st">'+t+"</span>":"")+(n?'<p class="hp-tip" id="'+i+'" hidden>'+o(n)+"</p>":"")+"</div>"+(a?'<div class="md-rb">'+a+"</div>":"")+"</div>"},r.openMyData=function(){var e=r.$("#ns-mydata");if(e){var t=r.$("[data-mydata-body]",e);e.classList.add("md-dlg"),e.open||(t.innerHTML='<p class="soft">'+r.esc(r.t("md.loading"))+"</p>",clearTimeout(r._mdSlow),r._mdSlow=setTimeout(function(){if(!(!e.open||!/md-loading|^<p class="soft">/.test(t.innerHTML)||r.$(".md-wrap",t))){t.innerHTML='<p class="note">'+r.esc(r.t("md.slow"))+'</p><div class="md-bar"><button type="button" class="btn sm primary" data-md-reload>'+r.esc(r.t("md.reload"))+"</button></div>";var n=r.$("[data-md-reload]",t);n&&n.addEventListener("click",function(){location.reload()})}},8e3),e.showModal?e.showModal():e.setAttribute("open","")),Promise.all(["biz","party","item","doc"].map(function(n){return NSStore.list(n)})).then(function(n){return Promise.all([r.folderStatus(),NSStore.meta("lastBackup")]).then(function(a){return[n,a[0],a[1]]})}).then(function(n){var a=n[0],o=n[1],i=n[2],u=NSStore.mode()==="vault",c=r.t,s=r.esc,l=function(A,V,ge){return'<button type="button" class="btn sm'+(ge?" primary":"")+'" data-act="'+A+'">'+s(c(V))+"</button>"},d=i?new Date(i).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"}):c("md.never"),f='<i class="md-dot on"></i>',p='<i class="md-dot"></i>',v='<i class="md-dot warn"></i>',b=o.supported?o.home===!1?v+s(c("oa.nohome")):o.on?(o.allowed?f+s(c("md2.on")):v+s(c("md2.ask")))+' · <bdi class="mono">'+s(o.name)+"</bdi>"+(o.elsewhere&&o.host?" · "+s(c("oa.by",{host:o.host})):""):p+s(c("md2.off")):"",y=r.folderHere(),S=y?"":" ↗",m=function(A,V,ge){return'<button type="button" class="btn sm'+(ge?" primary":"")+'" data-act="'+A+'">'+s(c(V))+S+"</button>"},g='<label class="md-chk"><input type="checkbox" data-autodl'+(o.autodl?" checked":"")+"> <b>"+s(c("oa.dl"))+'</b></label><p class="soft">'+s(c("oa.dlp"))+"</p>",k=o.supported&&o.on&&y&&!r.isInstalled()?'<p class="note">'+s(c("oa.inst2",{b:r.browserName()||c("oa.thisbr")}))+' <button type="button" class="btn sm" data-desk-install>'+s(c("desk.install"))+"</button></p>":"",P=function(A){return new Date(A).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})},M=o.addon?r.mdRow(c("ax.t"),f+s(c("md2.on"))+' · <bdi class="mono">'+s(o.name)+"</bdi>"+(o.last?"<br>"+s(c("md.last"))+" "+s(P(o.last)):""),c("ax.tip"),l("addon-show","ax.open",1)+l("addon-now","ax.now")+l("addon-restore","ax.restore"))+(o.canFolder?'<p class="soft">'+s(c("ax.folder"))+'</p><div class="md-bar">'+m("folder-pick","md.choose")+"</div>":""):"",C=!o.addon&&r.onComputer()&&r.addonStores[r.browserName()],w=C?'<p class="note">'+s(c("ax.get",{b:r.browserName()}))+' <a class="btn sm" href="'+C+'" target="_blank" rel="noopener">'+s(c("ax.getbtn",{b:r.browserName()}))+" ↗</a></p>":"",N=o.addon?M:o.supported?k+r.mdRow(c("oa.t"),b+(o.on&&o.last?"<br>"+s(c("md.last"))+" "+s(new Date(o.last).toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})):""),o.on?c("oa.on",{file:o.file||ie+".json",name:o.name})+(o.allowed?"":" "+c("oa.ask")):c("oa.off"),o.home===!1?"":o.elsewhere?m("folder-pick","oa.open",1):o.on?(o.allowed?"":m("folder-allow","md.allow",1))+l("folder-off","md.turnoff"):m("folder-pick","md.choose",1))+(o.other?'<p class="note">'+s(c("oa.other",{host:o.other.host||""}))+"</p>":"")+'<p class="soft">'+s(c("oa.all"))+" "+s(c(y?"oa.here":"oa.away2"))+"</p>":"<p>"+p+s(c("ux.af.pc"))+'</p><div class="md-bar">'+l("backup","md.save",1)+"</div>"+g;N=w+N;var L='<label class="btn sm">'+s(c("md.restore"))+'<input type="file" accept=".nsbiz,.json,application/json" data-act="restore" multiple hidden></label>',x=!!(window.NSApp&&NSApp.openUrl),B=location.origin===Se.origin?"":'<a class="btn sm" href="'+(x?'#do/my/" data-close-box':'https://my.niveshsahayak.in/" target="_blank" rel="noopener"')+">"+s(c("md2.open"))+(x?"":" ↗")+"</a>",ze=[["ov","md2.ov"],["bk","md2.bk"],["af","md2.folder"],["ac","b3.ac.t"]],Q=r._mdTab&&ze.some(function(A){return A[0]===r._mdTab})?r._mdTab:"ov",W=function(A,V){return'<section class="md-pane" role="tabpanel" id="md-p-'+A+'" aria-labelledby="md-t-'+A+'" data-md-pane="'+A+'"'+(A===Q?"":" hidden")+">"+V+"</section>"};t.innerHTML='<div class="md-wrap"><div class="md-nav" role="tablist" aria-orientation="vertical">'+ze.map(function(A){return'<button type="button" role="tab" id="md-t-'+A[0]+'" aria-controls="md-p-'+A[0]+'" aria-selected="'+(A[0]===Q)+'" tabindex="'+(A[0]===Q?0:-1)+'" data-md-tab="'+A[0]+'" data-ic="'+{ov:"home",bk:"data",af:"save",ac:"send"}[A[0]]+'">'+s(c(A[1]))+"</button>"}).join("")+'</div><div class="md-panes">'+W("ov",'<table class="md-counts"><tr>'+[[a[0],"md.biz"],[a[1],"md.party"],[a[2],"md.item"],[a[3],"md.doc"]].map(function(A){return"<td><b>"+A[0].length+"</b><span>"+s(c(A[1]))+"</span></td>"}).join("")+'</tr></table><dl class="md-stat"><div><dt>'+s(c("md2.where"))+"</dt><dd>"+(u?f:v)+s(c(u?"desk.shared":"desk.local"))+'<button type="button" class="hp-q" data-md-tip aria-expanded="false" aria-controls="md-tip-w" aria-label="'+s(c("hp.btn",{what:c("md2.where")}))+'">?</button></dd></div><div><dt>'+s(c("md.last").replace(/[:：]\s*$/,""))+"</dt><dd>"+(i?f:v)+s(d)+"</dd></div>"+(o.supported?"<div><dt>"+s(c("md2.folder"))+"</dt><dd>"+b+"</dd></div>":"")+'</dl><p class="hp-tip" id="md-tip-w" hidden>'+s(c(u?"md.shared":"md.local"))+'</p><div class="md-bar">'+l("backup","md.save",1)+L+B+"</div>")+W("bk",r.mdRow(c("md2.file"),(i?f:v)+s(c("md.last"))+" "+s(d),c("md.move"),l("backup","md.save",1)+L))+W("af",N)+W("ac","")+"</div></div>",(r.mdExt||[]).forEach(function(A){try{A(t)}catch{}})}).catch(function(){t.innerHTML='<p class="note bad">'+r.esc(r.t("md.err"))+"</p>"})}};function jt(e,t){var n=e.closest(".md-wrap"),a=e.getAttribute("data-md-tab");r._mdTab=a,r.$$("[data-md-tab]",n).forEach(function(o){var i=o===e;o.setAttribute("aria-selected",i),o.tabIndex=i?0:-1}),r.$$(".md-pane",n).forEach(function(o){o.hidden=o.getAttribute("data-md-pane")!==a}),t&&e.focus()}document.addEventListener("keydown",function(e){var t=e.target.closest&&e.target.closest("[data-md-tab]");if(!(!t||!/^(Arrow(Up|Down|Left|Right)|Home|End)$/.test(e.key))){var n=r.$$("[data-md-tab]",t.parentNode),a=n.indexOf(t),o=n.length,i=e.key==="ArrowUp"||e.key===(document.documentElement.dir==="rtl"?"ArrowRight":"ArrowLeft");a=e.key==="Home"?0:e.key==="End"?o-1:i?(a-1+o)%o:(a+1)%o,e.preventDefault(),jt(n[a],!0)}}),document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-act]"),n=e.target.closest&&e.target.closest("[data-md-tab],[data-md-tip]");if(n&&n.hasAttribute("data-md-tab"))jt(n);else if(n){var a=document.getElementById(n.getAttribute("aria-controls")),o=a.hidden;a.hidden=!o,n.setAttribute("aria-expanded",o)}if(t){var i=t.getAttribute("data-act");if(i==="backup")r.downloadBackup().then(function(){document.getElementById("my-app")?document.dispatchEvent(new CustomEvent("ns-data")):r.openMyData()});else if(i==="folder-pick")r.folderPick().then(fe,function(){});else if(i==="folder-allow")r.folderAllow().then(fe);else if(i==="folder-off")r.folderOff().then(fe);else if(i==="af-later")K.later=!0,K(null);else if(i==="addon-show")r.addon.show().catch(function(){r.toast(r.t("ax.fail"),"bad")});else if(i==="addon-now")t.disabled=!0,r.addon.now().then(function(c){r.toast(r.t(c==="ok"?"ax.saved":"ax.fail"),c==="ok"?"":"bad"),fe()});else if(i==="addon-restore")r.addonRestore().then(fe,function(){});else if(i==="my-data")r._mdTab=t.getAttribute("data-tab")||"ov",r.openMyData();else if(i==="remind-later"){var u=r.$("#ns-remind");u&&(u.hidden=!0),NSStore.meta("lastBackup",Date.now()-4*864e5)}}});function fe(){r.$("#ns-mydata[open]")&&r.openMyData()}document.addEventListener("change",function(e){if(!(!e.target.matches||!e.target.matches("[data-autodl]"))){var t=e.target.checked;NSStore.meta("autodl",t?!0:null).then(function(){r.toast(r.t(t?"oa.dlon":"oa.dloff")),t&&Qe(!0)})}}),document.addEventListener("change",function(e){var t=e.target;if(t.getAttribute&&t.getAttribute("data-act")==="restore"&&t.files&&t.files[0]){var n=[].slice.call(t.files);n.slice(1).reduce(function(a,o){return a.then(function(){return r.restoreFromFile(o)})},r.restoreFromFile(n[0])).then(function(){r.onRestore&&r.onRestore(),document.getElementById("my-app")||r.openMyData()},function(){}),t.value=""}}),(function(){function e(){var o=document.querySelector("header.hd"),i=o&&o.getClientRects().length&&/sticky|fixed/.test(getComputedStyle(o).position)?o.offsetHeight:0;document.documentElement.style.setProperty("--hd-h",i+"px")}function t(){var o=document.querySelector(".tool-top");if(o){var i=parseFloat(getComputedStyle(o).top)||0,u=getComputedStyle(o).position==="sticky";u&&document.documentElement.style.setProperty("--bar-h",o.offsetHeight+"px"),o.classList.toggle("stuck",u&&window.scrollY>0&&o.getBoundingClientRect().top<=i+16)}}function n(){var o=document.querySelector("#tool .actions"),i=document.querySelector("#tool .tool-top");!o||!i||o.querySelector(".act-x")||["history","new"].forEach(function(u){var c=i.querySelector('[data-do="'+u+'"]');if(c){var s=document.createElement("button");s.type="button",s.className="btn act-x",s.setAttribute("data-noic","");var l=function(){s.innerHTML=c.innerHTML};l(),new MutationObserver(l).observe(c,{childList:!0,subtree:!0,characterData:!0}),s.addEventListener("click",function(){c.click()}),o.insertBefore(s,o.firstChild)}})}function a(){e(),t(),n()}window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",a),window.ResizeObserver&&document.addEventListener("DOMContentLoaded",function(){var o=document.querySelector("header.hd");o&&new ResizeObserver(a).observe(o)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",a):a()})(),r.defaultBiz=function(e){var t=new URLSearchParams(location.search).get("biz")||((window.NS_CFG||{}).inApp?r.curBiz():""),n=t?NSStore.get("biz",t).catch(function(){}):Promise.resolve();return n.then(function(a){return a||(e&&e.defBiz?NSStore.get("biz",e.defBiz).catch(function(){}):NSStore.list("biz").then(function(o){return o&&o.length===1?o[0]:void 0},function(){}))})},r.curBiz=function(){var e="";try{e=sessionStorage.getItem("ns-app-biz")||""}catch{}if(!e)try{e=localStorage.getItem("ns-app-biz")||"",e&&sessionStorage.setItem("ns-app-biz",e)}catch{}return e},r.setCurBiz=function(e){try{e?(sessionStorage.setItem("ns-app-biz",e),localStorage.setItem("ns-app-biz",e)):(sessionStorage.removeItem("ns-app-biz"),localStorage.removeItem("ns-app-biz"))}catch{}},r.liveDraft=function(e){return!e||!e.id?Promise.resolve(e):NSStore.get("doc",e.id).then(function(t){return t?e:null},function(){return e})};var Le={defBiz:1,remindDays:1,features:1,byBiz:1,bizSplit:1,pin:1,closed:1,prefs:1};r.CFG_GLOBAL=Le,r.bizCache=[];function pe(e){return e==null?e:JSON.parse(JSON.stringify(e))}r.bizIdOf=function(e,t){if(!e)return"";if(t=t||r.bizCache||[],typeof e=="string")return e;if(e.id&&t.some(function(o){return o.id===e.id}))return e.id;var n=String(e.name||"").trim().toLowerCase(),a=n&&t.filter(function(o){return String(o.name||"").trim().toLowerCase()===n})[0];return a?a.id:""},r.cfgFor=function(e,t,n){e=e||{};var a=r.bizIdOf(t,n),o=a&&e.byBiz&&e.byBiz[a]||{},i=pe(e)||{};return Object.keys(o).forEach(function(u){Le[u]||(i[u]=pe(o[u]))}),delete i.byBiz,delete i.bizSplit,Object.defineProperty(i,"_biz",{value:a,enumerable:!1}),i},r.cfgSave=function(e,t,n){return Object.keys(n||{}).forEach(function(a){a==="byBiz"||a==="bizSplit"||a.charAt(0)==="_"||(Le[a]||!t?e[a]=pe(n[a]):(e.byBiz=e.byBiz||{},(e.byBiz[t]=e.byBiz[t]||{})[a]=pe(n[a])))}),e},r.cfgSplit=function(e,t){return!e||e.bizSplit||!t||!t.length?!1:(e.byBiz=e.byBiz||{},t.forEach(function(n){if(!(!n||!n.id)){var a=e.byBiz[n.id]=e.byBiz[n.id]||{};Object.keys(e).forEach(function(o){!Le[o]&&o.charAt(0)!=="_"&&!(o in a)&&(a[o]=pe(e[o]))})}}),e.bizSplit=1,!0)},r.loadCfg=function(){return Promise.all([NSStore.meta("settings"),NSStore.list("biz")]).then(function(e){var t=e[0]||{};return r.bizCache=e[1]||[],r.cfgSplit(t,r.bizCache)?NSStore.meta("settings",t).then(function(){return t},function(){return t}):t})},r.creditAsk=function(e,t,n,a,o){var i=window.NSBooks;return!i||!i.creditCheck||!String(t||"").trim()||!window.NSStore?Promise.resolve():Promise.all([NSStore.list("party"),NSStore.list("doc")]).then(function(u){var c=u[0].filter(function(d){return i.key(d.name)===i.key(t)})[0];if(!(!c||!(+c.climit>0||+c.cdays>0||c.cpolicy))){var s=i.creditCheck(u[1],e,c,n,a||r.today(),o);if(s.any){var l=[s.over?r.t("bw.cr_over",{name:c.name,limit:r.money(s.limit),now:r.money(Math.max(0,s.bal)),after:r.money(s.after)}):"",s.late?r.t("bw.cr_late",{name:c.name,no:s.oldest.no||"",d:s.overdueDays,a:r.money(s.oldest.left)}):""].filter(Boolean).join(" ");if(s.block)throw r.toast(l+" "+r.t("bw.cr_block",{name:c.name}),"bad"),new Error("cancel");return(r.ask?r.ask(l+" "+r.t("bw.cr_ask")):Promise.resolve(window.confirm(l))).then(function(d){if(!d)throw new Error("cancel")})}}})},r.creditAskDoc=function(e,t){var n=window.NSBooks,a=e&&e.buyer&&String(e.buyer.name||"").trim();if(!n||!a)return Promise.resolve();var o="p:"+n.key(a),i=0;try{n.postings(e).forEach(function(u){u.a===o&&(i+=u.dr-u.cr)})}catch{return Promise.resolve()}return i>.004?r.creditAsk(e.seller&&e.seller.name,a,Math.round(i*100)/100,e.date,t):Promise.resolve()},r.cfgEdit=function(e,t,n){return r.loadCfg().then(function(a){var o=r.bizIdOf(e),i=r.cfgFor(a,o);return t(i),r.cfgSave(a,o,i),NSStore.meta("settings",a,n).then(function(){return a})})},r.active=function(e){return(e||[]).filter(function(t){return!t||!t.inactive})},r.forBiz=function(e,t){var n=r.bizIdOf(t);return(e||[]).filter(function(a){return!a||!a.biz||!n||a.biz===n})},r.liveSeller=function(e,t,n){var a=String(e&&e.name||"").trim().toLowerCase();function o(i){return String(i.name||"").trim().toLowerCase()===a}return NSStore.list("biz").then(function(i){if(!i||!i.length)return null;var u=n&&(new URLSearchParams(location.search).get("biz")||((window.NS_CFG||{}).inApp?r.curBiz():"")),c=u&&i.filter(function(s){return s.id===u})[0];return c?o(c)?null:c:a&&i.some(o)?null:r.defaultBiz(t).then(function(s){return s||null})},function(){return null})};var Ke={debtors:["grp.debtors","Sundry Debtors"],creditors:["grp.creditors","Sundry Creditors"]};function Ft(e){var t=r.t?r.t(Ke[e][0]):"";return t&&t!==Ke[e][0]?t:Ke[e][1]}r.groupsOf=function(e,t){var n=(e&&e[t]||[]).filter(function(a){return a&&a.id&&String(a.name||"").trim()});return t!=="party"?n.slice():[{id:"debtors",name:Ft("debtors"),under:"",builtin:!0},{id:"creditors",name:Ft("creditors"),under:"",builtin:!0}].concat(n)};function Ne(e,t){return e.filter(function(n){return n.id===t})[0]}function Rt(e,t,n){var a=t.under?Ne(e,t.under):null,o=n?t.builtin?t.id:a&&a.builtin?a.id:a&&a.under||"debtors":a?a.id:t.id;return{id:t.id,name:t.name,top:o,under:t.under||""}}r.partyGroup=function(e,t){var n=r.groupsOf(t,"party"),a=e&&e.group&&Ne(n,e.group);return a||(a=Ne(n,e&&e.role==="supplier"?"creditors":"debtors")),Rt(n,a,!0)},r.itemGroup=function(e,t){var n=r.groupsOf(t,"item"),a=e&&e.group&&Ne(n,e.group),o=String(e&&e.cat||"").trim().toLowerCase();return!a&&o&&(a=n.filter(function(i){return String(i.name).trim().toLowerCase()===o})[0]),a?Rt(n,a,!1):{id:"",name:"",top:"",under:""}};var te=null,In=null;r.dispatch=function(e){return te&&!e?Promise.resolve(te):window.NSStore?In=NSStore.meta("dispatch").then(function(t){return te={tr:t&&t.tr||[],veh:t&&t.veh||[]},te},function(){return te||{tr:[],veh:[]}}):Promise.resolve({tr:[],veh:[]})},r.dispatchSave=function(e){return r.dispatch(!0).then(function(t){return e(t),NSStore.meta("dispatch",{tr:t.tr,veh:t.veh}).then(function(){return te=t,t})})},r.EWB_TT=[["","Auto (Regular, or Bill To - Ship To)"],["1","Regular"],["2","Bill To - Ship To"],["3","Bill From - Dispatch From"],["4","Combination of 2 and 3"]],r.ewbDay=function(e){e=String(e||"").trim();var t=e.match(/^(\d{4})-(\d{2})-(\d{2})/);return t?t[0]:(t=e.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/),t?t[3]+"-"+("0"+t[2]).slice(-2)+"-"+("0"+t[1]).slice(-2):"")},r.gstRatesFor=function(e){var t=[["2026-02-01",[0,.1,.25,1.5,3,5,12,18,40]],["2025-09-22",[0,.1,.25,1.5,3,5,12,18,28,40]],["",[0,.1,.25,3,5,12,18,28]]];return t.filter(function(n){return String(e||"")>=n[0]})[0][1]},r.noPick=function(e){var t=String(e||"").trim();if(!t)return function(){return!0};var n=[],a=[],o=!0;return t.split(/[,;]+/).forEach(function(i){if(i=i.trim(),!!i){var u=/^(\d+)\s*(?:-|to)\s*(\d+)$/i.exec(i),c=/^\d+$/.test(i);if(u){var s=+u[1],l=+u[2];if(s>l){var d=s;s=l,l=d}n.push([s,l])}else c?n.push([+i,+i]):/[A-Za-z/\\]/.test(i)?a.push(i.replace(/\s+/g,"").toUpperCase()):o=!1}}),!o||!n.length&&!a.length?null:function(i){var u=String(i||"").replace(/\s+/g,"").toUpperCase();if(a.indexOf(u)>=0)return!0;var c=/(\d+)\D*$/.exec(u);if(!c)return!1;var s=+c[1];return n.some(function(l){return s>=l[0]&&s<=l[1]})}},r.vehNo=function(e){return String(e||"").toUpperCase().replace(/[\s.\-]/g,"")};var We=[["veh",/(^|-)(veh|dpveh)$/],["tname",/(^|-)(tname|dptname)$/],["tid",/(^|-)tid$/],["driver",/(^|-)driver$/],["dphone",/(^|-)dphone$/]];function xe(e){for(var t=e&&e.id||"",n=0;n<We.length;n++)if(We[n][1].test(t))return We[n][0];return""}function jn(e){return e.closest("fieldset,details,.fg,form,dialog")||document}function U(e,t){for(var n=e.querySelectorAll("input"),a=0;a<n.length;a++)if(xe(n[a])===t)return n[a];return null}function Ce(e,t){!e||!t||String(e.value||"").trim()||(e.value=t,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))}function $t(e,t){var n="ns-dl-"+e,a=document.getElementById(n);a||(a=document.createElement("datalist"),a.id=n,document.body.appendChild(a));var o=e==="veh"?t.veh.map(function(i){return[i.no,[i.type,i.driver].filter(Boolean).join(" · ")]}):e==="tname"?t.tr.map(function(i){return[i.name,i.tid||""]}):e==="tid"?t.tr.filter(function(i){return i.tid}).map(function(i){return[i.tid,i.name]}):e==="driver"?t.veh.filter(function(i){return i.driver}).map(function(i){return[i.driver,i.no]}):[];return a.innerHTML=o.map(function(i){return'<option value="'+r.esc(i[0])+'"'+(i[1]?' label="'+r.esc(i[1])+'"':"")+">"}).join(""),n}document.addEventListener("focusin",function(e){var t=e.target,n=t&&t.tagName==="INPUT"&&xe(t);!n||n==="dphone"||r.dispatch().then(function(a){var o=$t(n,a);t.getAttribute("list")||t.setAttribute("list",o)})}),document.addEventListener("change",function(e){var t=e.target,n=t&&t.tagName==="INPUT"&&xe(t),a=String(t&&t.value||"").trim();if(!(!n||!a||!window.NSStore)){var o=jn(t);r.dispatch().then(function(i){if(n==="veh"){var u=r.vehNo(a),c=i.veh.filter(function(S){return r.vehNo(S.no)===u})[0];if(t.value!==u&&/^[A-Z]{2}\d/.test(u)&&(t.value=u,t.dispatchEvent(new Event("input",{bubbles:!0}))),c){Ce(U(o,"driver"),c.driver),Ce(U(o,"dphone"),c.dphone);return}if(!/^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{3,4}$|^(TR|BH)/.test(u))return;var s=U(o,"tname"),l=s&&i.tr.filter(function(S){return r.key0(S.name)===r.key0(s.value)})[0],d=U(o,"driver"),f=U(o,"dphone");return r.dispatchSave(function(S){S.veh.some(function(m){return r.vehNo(m.no)===u})||S.veh.push({id:"v"+Date.now().toString(36),no:u,tr:"",driver:d?d.value.trim():"",dphone:f?f.value.trim():""})})}if(n==="tname"||n==="tid"){var p=n==="tname"?i.tr.filter(function(S){return r.key0(S.name)===r.key0(a)})[0]:i.tr.filter(function(S){return String(S.tid||"").toUpperCase()===a.toUpperCase()})[0];if(p){Ce(U(o,"tname"),p.name),Ce(U(o,"tid"),p.tid);return}if(n!=="tname")return;var v=U(o,"tid"),b=U(o,"veh"),y=b?r.vehNo(b.value):"";return r.dispatchSave(function(S){var m=S.tr.filter(function(g){return r.key0(g.name)===r.key0(a)})[0];m||(m={id:"t"+Date.now().toString(36),name:a,tid:v?v.value.trim().toUpperCase():""},S.tr.push(m))})}})}}),r.key0=function(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")};var Fn=/invoice|billing|bill\s?book|accounting|gst\s?software|vyapar|khatabook|zoho|tally|busy|marg|quickbooks|refrens|swipe/i;r.sponsor=function(){var e=r.$("[data-sponsor]");if(!(!e||r._sp)){r._sp=!0;var t=/Calcutta|Kolkata/.test((Intl.DateTimeFormat().resolvedOptions()||{}).timeZone||""),n=function(){return'<p class="sp-promo"><a href="https://promo.niveshsahayak.in/" target="_blank" rel="noopener">'+r.esc(r.t("sp.promo"))+" →</a></p>"},a=function(i){var u=i.imgs&&i.imgs.length?i.imgs[Math.floor(Math.random()*i.imgs.length)]:i.img_icon||"";return'<a class="sponsor" href="'+r.esc(i.href)+'" target="_blank" rel="'+(i.own?"noopener":"sponsored noopener")+'">'+(u?'<img src="'+r.esc(u)+'" alt="" loading="lazy" width="96" height="96">':"")+"<span><small>"+r.esc(i.tag||r.t("sp.label"))+"</small><b>"+r.esc(i.title||"")+"</b>"+(i.line?"<span>"+r.esc(i.line)+"</span>":"")+(i.cta?"<em>"+r.esc(i.cta)+" →</em>":"")+"</span></a>"},o=function(i){var u=0,c=function(){e.innerHTML=(i.length?a(i[u%i.length]):"")+n()};c(),e.hidden=!1,document.addEventListener("ns-lang",c),!(e.getAttribute("data-sponsor")!=="rotate"||i.length<2)&&setInterval(function(){document.hidden||e.matches(":hover,:focus-within")||(e.classList.add("sp-out"),setTimeout(function(){u++,c(),e.classList.remove("sp-out")},250))},3e4)};fetch("https://share.groupchaton.com/promos.json",{mode:"cors"}).then(function(i){return i.json()}).then(function(i){for(var u=(i.promos||[]).filter(function(d){return!d||!d.href||(d.own||d.family)&&d.family!=="designs"||d.india&&!t?!1:!Fn.test([d.title,d.line,d.href].join(" "))}),c=u.length-1;c>0;c--){var s=Math.floor(Math.random()*(c+1)),l=u[c];u[c]=u[s],u[s]=l}o(u)}).catch(function(){o([])})}};var Ge={},Rn=[["https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js","sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H"],["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk"]];r.loadJs=function(e,t){return Ge[e]||(Ge[e]=new Promise(function(n,a){var o=document.createElement("script");o.src=e,t&&(o.integrity=t,o.crossOrigin="anonymous"),o.referrerPolicy="no-referrer",o.onload=n,o.onerror=function(){delete Ge[e],a(new Error("load"))},document.head.appendChild(o)}))},r.dropHints=function(e){Array.prototype.forEach.call(e.querySelectorAll(".ph"),function(t){t.tagName==="P"?t.remove():t.style.visibility="hidden"})};var Qt={a4:[210,297],a5:[148,210],a3:[297,420],a6:[105,148],letter:[215.9,279.4],legal:[215.9,355.6],th80:[80,0],th58:[58,0]},Je={a4:["A4 (normal page)","size:A4;margin:0"],a5:["A5 (half page)","size:A5;margin:0"],a3:["A3 (large sheet)","size:297mm 420mm;margin:0"],a6:["A6 (quarter page)","size:105mm 148mm;margin:0"],letter:["Letter (US, 8.5 × 11 in)","size:215.9mm 279.4mm;margin:0"],legal:["Legal (US, 8.5 × 14 in)","size:215.9mm 355.6mm;margin:0"],th80:["Thermal roll 80 mm","size:80mm 297mm;margin:0"],th58:["Thermal roll 58 mm","size:58mm 297mm;margin:0"]};r.longTasks=[];try{new PerformanceObserver(function(e){e.getEntries().forEach(function(t){if(!(t.duration<200)){r.longTasks.push([Math.round(t.startTime),Math.round(t.duration),location.hash||"/"]),r.longTasks.length>100&&r.longTasks.shift();try{localStorage.getItem("ns-perf")==="1"&&console.warn("Slow: "+Math.round(t.duration)+" ms on "+(location.hash||"/"))}catch{}}})}).observe({type:"longtask",buffered:!0})}catch{}r.eachSeq=function(e,t,n){n=n||{},e=e||[];var a=e.length,o=null,i=!1,u=0,c=0,s=Date.now(),l=n.label||r.t("prog.work");function d(){o&&(o.querySelector(".ns-prog-t").textContent=r.t("prog.of",{l,a:u,n:a}),o.querySelector("i").style.width=(a?Math.round(u/a*100):100)+"%")}function f(){o&&(o.remove(),o=null)}return a>40&&(o=document.createElement("div"),o.className="ns-prog",o.setAttribute("role","status"),o.innerHTML='<span class="ns-prog-t"></span><span class="ns-prog-b"><i></i></span><button type="button" class="btn sm">'+r.esc(r.t("prog.cancel"))+"</button>",o.querySelector("button").addEventListener("click",function(){i=!0,this.disabled=!0}),document.body.appendChild(o),d()),new Promise(function(p,v){function b(){if(i||c>=a)return f(),i&&u<a&&r.toast(r.t("prog.stopped",{a:u,n:a})),p({done:u,cancelled:i&&u<a});var y=e[c],S=c;c++,Promise.resolve().then(function(){return t(y,S)}).then(function(){u++,Date.now()-s>40?(s=Date.now(),d(),setTimeout(b,0)):b()},function(m){f(),v(m)})}b()})},r.SHEETS=["a4","a5","a3","a6","letter","legal"],r.ROLLS=["th80","th58"],r.PAPER_ALL=r.SHEETS.concat(r.ROLLS),r.ppName=function(e){return/^(a4|a5|th80|th58)$/.test(e)?r.t("pp."+e):(Je[e]||[e])[0]},r.paperCss=function(e){return(Je[e]||Je.a4)[1]},r.paperClass=function(e){return(e==="a5"?" a5":"")+(/^(a3|a6|letter|legal)$/.test(e)?" pz-"+e:"")},r.paperRx=/^(a4|a5|a3|a6|letter|legal|th80|th58)$/,r.PAGE_H={legal:1340},r.paginate=function(e,t){t=t||{};var n=null,a=0;return Array.prototype.slice.call(e.querySelectorAll(".sh:not(.th):not(.pg):not(.rent):not(.vch)")).forEach(function(o){var i=o.cloneNode(!0);try{let k=function(){if(p=o.cloneNode(!1),p.classList.add("pg"),p.style.height=u+"px",n.appendChild(p),f.length&&t.head){var w=document.createElement("p");w.className="pg-cont",w.textContent=t.head,p.appendChild(w)}f.push(p)},P=function(w){return w.getBoundingClientRect().bottom-p.getBoundingClientRect().top},M=function(w){return P(w)<=u-v},C=function(){return!Array.prototype.some.call(p.children,function(w){return!w.classList.contains("pg-cont")})};n||(n=document.createElement("div"),n.className="pg-box",n.style.cssText="position:absolute;left:-12000px;top:0;width:900px;visibility:hidden",document.body.appendChild(n));var u=o.classList.contains("pz-legal")?r.PAGE_H.legal:1120,c=Array.prototype.slice.call(o.children),s=[],l=[];c.forEach(function(w){(w.matches(".made,.stamp")?s:l).push(w)});var d=s.filter(function(w){return w.matches(".made")})[0],f=[],p=null,v=44;k(),l.forEach(function(w){p.appendChild(w)});var b=l[l.length-1],y=!b||M(b);if(!y&&t.fit!==!1&&(["fit1","fit2"].some(function(w){return p.classList.remove("fit1","fit2"),p.classList.add(w),y=M(b),y}),y||p.classList.remove("fit1","fit2")),!y){p.textContent="";var S=l.map(function(w){return w.matches(".foot")}).indexOf(!0),m=S>0?l.slice(S):[],g=!1;l.forEach(function(w){if(!g){if(m[0]===w){if(m.forEach(function(_){p.appendChild(_)}),M(b)||(m.forEach(function(_){_.remove()}),C()||k(),m.forEach(function(_){p.appendChild(_)})),M(b)){g=!0;return}m.forEach(function(_){_.remove()})}if(p.appendChild(w),!M(w)){if(w.matches("table.lines")&&w.tBodies[0]&&w.tBodies[0].rows.length>1){for(var N=w,L=0;L<400;L++){for(var x=Array.prototype.slice.call(N.tBodies[0].rows),B=0,ze=p.getBoundingClientRect().top+u-v;B<x.length&&x[B].getBoundingClientRect().bottom<=ze;)B++;if(B===x.length&&M(N))break;if(!B){if(C())throw new Error("row");if(p.removeChild(N),k(),p.appendChild(N),N.tBodies[0].rows[0].getBoundingClientRect().bottom>p.getBoundingClientRect().top+u-v)throw new Error("row");continue}if(B===x.length&&B--,!B)throw new Error("row");var Q=N.cloneNode(!1),W=N.tBodies[0].cloneNode(!1);N.tHead&&Q.appendChild(N.tHead.cloneNode(!0)),Q.appendChild(W),x.slice(B).forEach(function(_){W.appendChild(_)}),N.tFoot&&Q.appendChild(N.tFoot),k(),Q.classList.add("pg-more"),p.appendChild(Q),N=Q}return}p.removeChild(w),C()||k(),p.appendChild(w);for(var A=w,V=0;!M(A)&&V<40;V++){var ge=A.matches(".nt")?Array.prototype.slice.call(A.querySelectorAll("p")):[],ot=A.cloneNode(!1),dn=0;if(ge.forEach(function(_){for(var fn=document.createElement("div"),G=document.createElement("p"),Zn=p.getBoundingClientRect().top+u-v-4;_.childNodes.length>1&&_.getBoundingClientRect().bottom>Zn;)G.insertBefore(_.lastChild,G.firstChild),dn++;for(;G.firstChild&&G.firstChild.nodeName==="BR";)G.removeChild(G.firstChild);fn.appendChild(G),ot.appendChild(fn)}),!dn||!M(A))throw new Error("tall");k(),p.appendChild(ot),A=ot}}}})}f.forEach(function(w,N){if(s.forEach(function(x){(x.matches(".made")||!N||x.matches(".cx-stamp"))&&w.appendChild(N?x.cloneNode(!0):x)}),f.length>1){var L=document.createElement("p");L.className="pgn",L.textContent="Page "+(N+1)+" of "+f.length,w.appendChild(L)}}),d&&r.freshIds(f),f.forEach(function(w){o.parentNode.insertBefore(w,o)}),o.remove(),a+=f.length}catch{n&&(n.textContent=""),o.parentNode&&o.parentNode.replaceChild(i,o)}}),n&&n.remove(),a};var Ut=0;r.freshIds=function(e){return Array.prototype.forEach.call(e,function(t){Array.prototype.forEach.call(t.querySelectorAll("svg"),function(n){var a=Array.prototype.slice.call(n.querySelectorAll("[id]"));if(a.length){var o={};Ut++,a.forEach(function(i){o[i.id]=i.id.replace(/_f\d+$/,"")+"_f"+Ut,i.id=o[i.id]}),Array.prototype.forEach.call(n.querySelectorAll("*"),function(i){["fill","stroke","filter","clip-path","mask","href"].forEach(function(u){var c=i.getAttribute(u),s=c&&(/^url\(["']?#([^"')]+)["']?\)$/.exec(c)||u==="href"&&/^#(.+)$/.exec(c));s&&o[s[1]]&&i.setAttribute(u,u==="href"?"#"+o[s[1]]:"url(#"+o[s[1]]+")")})})}})}),e},r.settled=function(e){var t=Array.prototype.filter.call(e?e.querySelectorAll("img"):[],function(a){return!a.complete}),n=[document.fonts&&document.fonts.ready].concat(t.map(function(a){return new Promise(function(o){a.addEventListener("load",o),a.addEventListener("error",o)})}));return Promise.race([Promise.all(n),new Promise(function(a){setTimeout(a,3e3)})])},r.rollTables=function(e){Array.prototype.forEach.call(e.querySelectorAll(".sh.roll table.lines"),function(t){var n=t.querySelectorAll("thead tr"),a=0,o=[];if(Array.prototype.forEach.call(n,function(s,l){var d=0;Array.prototype.forEach.call(s.querySelectorAll("th,td"),function(f){for(;o[d]&&o[d].rs>l;)d++;for(var p=+f.getAttribute("colspan")||1,v=+f.getAttribute("rowspan")||1,b=(f.textContent||"").replace(/\s+/g," ").trim(),y=0;y<p;y++){var S=o[d+y]=o[d+y]||{t:[],rs:0};b&&S.t.indexOf(b)<0&&S.t.push(b),S.rs=Math.max(S.rs,l+v)}d+=p}),a=Math.max(a,d)}),a<6||!n.length)return;var i=document.createElement("div");i.className="rl";function u(s){var l=document.createElement("div");return l.innerHTML=s.innerHTML.replace(/<\/?(br|small|span|b|i|em|p)(\s[^>]*)?>/gi," "),(l.textContent||"").replace(/\s+/g," ").trim()}function c(s,l){var d=0,f=[],p="";Array.prototype.forEach.call(s.querySelectorAll("td,th"),function(b){var y=+b.getAttribute("colspan")||1,S=u(b),m=((o[d]||{t:[]}).t.join(" ")||"").trim();S&&!/^(0|0\.00|−|-|—)$/.test(S)&&(!p&&!l&&!b.classList.contains("n")&&!/^\d+$/.test(S)?p=S:m!=="#"&&f.push([y>1||!m?"":m,S])),d+=y});var v=document.createElement("div");v.className="rl-row"+(l?" rl-foot":""),v.innerHTML=(p?'<b class="rl-h">'+r.esc(p)+"</b>":"")+f.map(function(b){return'<span class="rl-p"><i>'+r.esc(b[0])+"</i><em>"+r.esc(b[1])+"</em></span>"}).join(""),v.innerHTML&&i.appendChild(v)}Array.prototype.forEach.call(t.querySelectorAll("tbody tr"),function(s){c(s,!1)}),Array.prototype.forEach.call(t.querySelectorAll("tfoot tr"),function(s){c(s,!0)}),t.parentNode.replaceChild(i,t)})};function Vt(e){Array.prototype.forEach.call(e.querySelectorAll("*"),function(t){var n=getComputedStyle(t);if(!(n.webkitBackgroundClip!=="text"&&n.backgroundClip!=="text")){var a=/nsb-n/.test(t.className)?"#0C5F57":n.color&&n.color!=="rgba(0, 0, 0, 0)"?n.color:"#0C5F57";t.style.setProperty("background-image","none","important"),t.style.setProperty("-webkit-background-clip","border-box","important"),t.style.setProperty("background-clip","border-box","important"),t.style.setProperty("color",a,"important"),t.style.setProperty("-webkit-text-fill-color",a,"important"),t.style.setProperty("filter","none","important")}})}r.pdfPlain=Vt,r.makePdf=function(e,t,n){return Promise.all(Rn.map(function(a){return r.loadJs(a[0],a[1])})).then(function(){var a=document.createElement("div");a.style.cssText="position:fixed;left:-12000px;top:0;background:#fff",document.body.appendChild(a);var o=Qt[t]||Qt.a4,i=null,u=Array.prototype.map.call(e,function(c){var s=c.cloneNode(!0);return s.classList.remove("a5"),s.className=s.className.replace(/\bpz-\w+\b/g,"").trim(),r.dropHints(s),r.freshIds([s]),a.appendChild(s),Vt(s),s});return u.reduce(function(c,s,l){return c.then(function(){return n&&n.step?n.step(l,u.length):0}).then(function(){return window.html2canvas(s,{scale:2,backgroundColor:"#ffffff",logging:!1})}).then(function(d){var f=o[0],p=[d];if(o[1]){var v=Math.floor(d.width*o[1]/o[0]);if(d.height>v+4){p=[];for(var b=0;b<d.height;b+=v){var y=document.createElement("canvas");y.width=d.width,y.height=Math.min(v,d.height-b);var S=y.getContext("2d");S.fillStyle="#fff",S.fillRect(0,0,y.width,y.height),S.drawImage(d,0,b,d.width,y.height,0,0,d.width,y.height),p.push(y)}}}p.forEach(function(m,g){var k=[f,o[1]||m.height*f/m.width];if(i?i.addPage(k,"portrait"):i=new window.jspdf.jsPDF(Object.assign({unit:"mm",format:k,orientation:"portrait",compress:!0},n&&n.password?{encryption:{userPassword:String(n.password),ownerPassword:String(n.password)+"-"+Math.random().toString(36).slice(2),userPermissions:["print"]}}:{})),i.addImage(m.toDataURL("image/jpeg",.92),"JPEG",0,0,f,m.height*f/m.width),!g)try{var P=String(s.innerText||"").replace(/[^\x20-\x7E\n₹]/g," ").replace(/₹/g,"Rs ").replace(/[ \t]+/g," ").trim();i.setFontSize(6),i.text(i.splitTextToSize(P,f-10).slice(0,400),5,5,{renderingMode:"invisible"})}catch{}})})},Promise.resolve()).then(function(){return a.remove(),i.output("blob")},function(c){throw a.remove(),c})})};function Te(e,t){var n=document.createElement("a"),a=URL.createObjectURL(e);n.href=a,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(function(){URL.revokeObjectURL(a)},4e3)}r.waBar=function(e,t,n){var a=document.querySelector(".pdf-wa");a&&a.remove();var o=String(n||"").replace(/\D/g,"").slice(-10),i="https://wa.me/"+(o.length===10?"91"+o:"")+"?text="+encodeURIComponent(String(t||"")+`
`+r.t("pdf.attached",{file:e})),u=r.el("div",{class:"pdf-wa",role:"status"},"<span>"+r.esc(r.t("pdf.wamsg",{file:e}))+'</span> <a class="btn sm primary" target="_blank" rel="noopener" href="'+r.esc(i)+'">'+r.esc(r.t("pdf.waopen"))+'</a> <button type="button" class="btn sm" data-x>'+r.esc(r.t("pdf.waclose"))+"</button>");u.addEventListener("click",function(c){var s=c.target.closest("a,button");s&&setTimeout(function(){u.remove()},200)}),document.body.appendChild(u),setTimeout(function(){u.remove()},6e4)};var ne=null,Kt=0;r.addonSend=function(){var e=r.addonAny&&r.addonAny();return e?ne!==null&&Date.now()-Kt<6e4?Promise.resolve(ne):e.status().then(function(t){return ne=!!(t&&t.send),Kt=Date.now(),ne},function(){return!1}):Promise.resolve(!1)};function $n(e){return new Promise(function(t,n){var a=new FileReader;a.onload=function(){t(String(a.result).split(",")[1]||"")},a.onerror=n,a.readAsDataURL(e)})}r.addonSendTo=function(e,t,n,a){var o=r.addonAny();return o?(n?$n(n):Promise.resolve("")).then(function(i){return o.call("send",{via:e,phone:t.phone||"",email:t.email||"",subject:t.subject||"",text:t.text||"",file:i?{name:a,b64:i,type:"application/pdf"}:null})}):Promise.reject(new Error("addon"))},r.sendBar=function(e,t,n,a,o){o=o||{};var i=document.querySelector(".pdf-wa");i&&i.remove();var u=String(o.phone||"").replace(/\D/g,""),c=function(l,d){return r.esc(r.t(l,d))},s=r.el("div",{class:"pdf-wa",role:"status"},"<span>"+c("ax.sv_ready",{file:t})+"</span> "+(u.length>=10?'<button type="button" class="btn sm primary" data-sv="wa">'+c("ax.sv_wa")+"</button> ":"")+'<button type="button" class="btn sm'+(u.length>=10?"":" primary")+'" data-sv="mail">'+c("ax.sv_mail")+'</button> <button type="button" class="btn sm" data-sv="save">'+c("ax.sv_save")+'</button> <button type="button" class="btn sm" data-x>'+c("pdf.waclose")+"</button>");s.addEventListener("click",function(l){var d=l.target.closest("button");if(d){var f=d.getAttribute("data-sv");if(s.remove(),f==="save"){Te(e,t),r.toast(r.t("pdf.saved",{file:t}));return}f&&r.addonSendTo(f,{phone:o.phone,email:o.email,subject:n,text:a},e,t).then(function(){r.toast(r.t(f==="wa"?"ax.sv_waok":"ax.sv_mailok"))},function(){r.toast(r.t("ax.sv_fail"),"bad"),Te(e,t)})}}),document.body.appendChild(s),setTimeout(function(){s.remove()},12e4)};function Qn(e){try{var t=new URL(e);return t.hostname!=="wa.me"?null:{phone:t.pathname.replace(/\D/g,""),text:t.searchParams.get("text")||""}}catch{return null}}function Wt(e){var t=Qn(e);return t?(r.addonSendTo("wa",t).catch(function(){window.__nsOpen&&window.__nsOpen.call(window,e,"_blank","noopener")}),!0):!1}window.__nsOpen||(window.__nsOpen=window.open,window.open=function(e){return ne===!0&&typeof e=="string"&&/^https:\/\/wa\.me\//.test(e)&&Wt(e)?null:window.__nsOpen.apply(window,arguments)},document.addEventListener("click",function(e){if(!(ne!==!0||e.defaultPrevented||e.button)){var t=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');t&&Wt(t.href)&&e.preventDefault()}},!0),setTimeout(function(){r.addonSend()},1500),document.addEventListener("visibilitychange",function(){document.hidden||r.addonSend()})),r.sharePdf=function(e,t,n,a,o,i){var u=String(t).replace(/[\\\/:*?"<>|]+/g,"-").replace(/\s+/g," ").trim().slice(0,90)+".pdf";return r.toast(r.t("pdf.making")),r.makePdf(e,n,i).then(function(l){return r.addonSend().then(function(d){return d?r.sendBar(l,u,a,o,i):c(l)})}).catch(s);function c(l){var d=new File([l],u,{type:"application/pdf"}),f=navigator.canShare&&navigator.canShare({files:[d]});if(!f){Te(l,u),r.toast(r.t("pdf.saved",{file:u})),r.waBar(u,o,i&&i.phone);return}var p=function(){return navigator.share({files:[d],title:a,text:o})};return p().catch(function(v){if(!(v&&v.name==="AbortError")){var b=r.el("button",{type:"button",class:"btn primary pdf-again"},r.esc(r.t("pdf.tap")));b.addEventListener("click",function(){b.remove(),p().catch(function(){Te(l,u)})}),document.body.appendChild(b),setTimeout(function(){b.remove()},2e4)}})}function s(l){try{console.warn("PDF could not be made",l)}catch{}if(!(window.matchMedia&&matchMedia("(pointer:coarse)").matches)){r.toast(r.t("pdf.failp"),"bad"),setTimeout(function(){window.print()},400);return}r.toast(r.t("pdf.fail"),"bad"),navigator.share?navigator.share({title:a,text:o}).catch(function(){}):window.open("https://wa.me/?text="+encodeURIComponent(o),"_blank","noopener")}},r.motion=function(){if(!window.MutationObserver||!Element.prototype.animate||!document.body)return;var e=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)"),t=0,n=0,a=[],o=!1,i=function(d){(!d||d.isTrusted!==!1)&&(t=Date.now())};document.addEventListener("pointerdown",i,!0),document.addEventListener("click",i,!0),window.addEventListener("hashchange",i),document.addEventListener("input",function(){n=Date.now()},!0),document.addEventListener("keydown",function(d){d.key!=="Enter"&&d.key!==" "&&(n=Date.now())},!0);var u="option,datalist,script,style,svg,canvas,img,#ns-toast,.boot,dialog";function c(d){if(!d||d.nodeType!==1||d.matches(u)||d.closest("[data-still],.boot"))return!1;var f=d.offsetHeight;return f>24}function s(){o=!1;var d=a;a=[],d.forEach(function(f){d.some(function(p){return p!==f&&p.contains(f)})||f._nsMoved&&Date.now()-f._nsMoved<400||(f._nsMoved=Date.now(),f.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.2,.7,.3,1)"}))})}function l(d){a.indexOf(d)<0&&a.push(d),o||(o=!0,requestAnimationFrame(s))}new MutationObserver(function(d){if(!(e&&e.matches)&&!document.documentElement.classList.contains("ns-soft")){var f=Date.now(),p=f-t<1500&&f-n>700;d.forEach(function(v){if(v.type==="attributes"){p&&v.oldValue!==null&&!v.target.hidden&&c(v.target)&&l(v.target);return}if(!(!p||!v.addedNodes.length)){var b=v.target;if(b===document.body||b.id==="main"){Array.prototype.forEach.call(v.addedNodes,function(y){c(y)&&l(y)});return}c(b)&&l(b)}})}}).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["hidden"],attributeOldValue:!0})};var Ze={save:"M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",print:"M7 9V4h10v5M7 17H5v-7h14v7h-2M7 14h10v6H7z",share:"M12 15V3M8 7l4-4 4 4M5 12v8h14v-8",down:"M12 4v11M7 10l5 5 5-5M5 20h14",up:"M12 16V5M7 10l5-5 5 5M5 20h14",trash:"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",plus:"M12 5v14M5 12h14",edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",copy:"M9 9h11v11H9zM5 15H4V4h11v1",x:"M6 6l12 12M18 6L6 18",back:"M19 12H5M11 6l-6 6 6 6",go:"M5 12h14M13 6l6 6-6 6",search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4",list:"M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1",gear:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1",lock:"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",send:"M4 12l16-8-6 16-3-7z",flag:"M5 21V4M5 4h11l-2 4 2 4H5",reset:"M4 12a8 8 0 1 0 3-6.2M4 4v5h5",check:"M5 12l5 5 9-10",data:"M5 6c0-1.7 3-3 7-3s7 1.3 7 3-3 3-7 3-7-1.3-7-3M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3",ext:"M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",wa:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",money:"M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v4M18 10v4",clock:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2",home:"M3 11l9-7 9 7v9h-6v-6H9v6H3z",people:"M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 7",box:"M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",shop:"M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6",book:"M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",bank:"M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18",filter:"M3 5h18l-7 8v6l-4 2v-8z",chart:"M4 4v16h16M8 16v-5M12 16V8M16 16v-3",keyboard:"M3 6h18v12H3zM7 10h1M11 10h1M15 10h1M7 14h10",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",camera:"M4 7h4l2-3h4l2 3h4v13H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7",calc:"M6 3h12v18H6zM9 7h6M9 11h1M12 11h1M15 11h1M9 15h1M12 15h1M15 15h1",calendar:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",cart:"M4 5h2l2 10h10l2-7H7M9 19h.01M17 19h.01",folder:"M3 6h6l2 2h10v11H3z",repeat:"M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",layers:"M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",coins:"M12 4c4 0 7 1.1 7 2.5S16 9 12 9 5 7.9 5 6.5 8 4 12 4zM5 6.5v5C5 12.9 8 14 12 14s7-1.1 7-2.5v-5M5 11.5v5C5 17.9 8 19 12 19s7-1.1 7-2.5v-5",scale:"M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z",shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",writeoff:"M6 3h9l4 4v14H6zM14 3v5h5M8 16l8-6",cap:"M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6",star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",bed:"M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3M7 10.5a1.5 1.5 0 1 0 0 .01",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z",more:"M12 5.5h.01M12 12h.01M12 18.5h.01",sort:"M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4",phone:"M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-3",mail:"M3 6h18v12H3zM3 7l9 7 9-7",chev:"M6 9l6 6 6-6",pulse:"M3 12h4l3-7 4 14 3-7h4",bell:"M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",file:"M6 3h9l4 4v14H6zM14 3v5h5",link:"M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"},Ye=[[/whats\s?app|\bwa\b/,"wa"],[/print/,"print"],[/stop repeat/,"x"],[/see and make|repeating|renewals?\b/,"repeat"],[/write.?off/,"writeoff"],[/comments file|choose the file/,"up"],[/make the link/,"link"],[/s-backup/,"data"],[/desk\.keys|keyboard|shortcut/,"keyboard"],[/preview/,"eye"],[/scan|camera/,"camera"],[/\bpf\b|work out|calculat/,"calc"],[/filt|\bcf\b|post-dated|bounce|below zero/,"filter"],[/get name|gst portal/,"search"],[/restore|import|upload/,"up"],[/backup|download|export|excel|csv|install/,"down"],[/\bpdf\b|share/,"share"],[/delete|remove|\brm\b|bin|trash|clear|-off\b/,"trash"],[/report|tell|mistake/,"flag"],[/later/,"clock"],[/\bsend\b|reminder|remind/,"send"],[/lock|\bpin\b/,"lock"],[/reset|again|undo|refresh|reload/,"reset"],[/\bnext\b|continue/,"go"],[/setting|configur/,"gear"],[/\bsave\b|submit|\bok\b|use these|apply|done/,"save"],[/\bnew\b|\badd\b|create/,"plus"],[/edit|change|rename|series/,"edit"],[/copy|duplicate/,"copy"],[/close|cancel|dismiss/,"x"],[/\bback\b|fback/,"back"],[/search|find|lookup|fetch|check gstin/,"search"],[/history|saved|list|register/,"list"],[/setting|configur/,"gear"],[/my.?data|vault/,"data"],[/new tab|external|portal/,"ext"],[/all tools by job|group summary|rent board/,"layers"],[/feedback|loyalty/,"star"],[/staff view/,"people"],[/room diary/,"calendar"],[/\brooms?\b/,"bed"],[/\bunits\b/,"home"],[/products and variants/,"box"],[/service visits?/,"wrench"],[/all contracts|\bcontracts?\b/,"file"],[/attendance/,"calendar"],[/\besi\b/,"shield"],[/staff advance|\bsalary\b/,"money"],[/\bloans?\b|\bemi\b/,"coins"],[/trial balance|balance sheet/,"scale"],[/profit and loss/,"chart"],[/students?\b/,"cap"],[/fee set.?up/,"gear"],[/month end/,"calendar"],[/business health|health \d/,"pulse"],[/\breminders\b/,"bell"],[/paid|payment|money|receiv|cash|\bpay\b/,"money"],[/later|ageing|due/,"clock"],[/open|convert|toinv|make invoice|next|go\b/,"go"],[/doc|bill|invoice|statement|receipt|stmt/,"file"],[/\bbk\b|book/,"book"],[/b2pv|by item|by party|month|\bday\b|today|sale/,"chart"],[/financial year|\bfy\b|year/,"calendar"],[/salesm|customer|supplier|part(y|ies)|tenant|employee/,"people"],[/count|stock|godown|item/,"box"],[/bank/,"bank"],[/\bdef\b|default/,"check"],[/purchase|order/,"cart"],[/folder/,"folder"]];function Un(e){if(e.getAttribute("data-ic"))return e.getAttribute("data-ic");var t=(e.textContent||"").trim();if(!t||!/^[\p{L}\p{N}]/u.test(t))return"";var n=[].map.call(e.attributes,function(o){return/^data-/.test(o.name)?o.name.slice(5)+" "+o.value:o.name==="type"&&o.value==="submit"?"submit":""}).join(" ");n+=" "+(e.getAttribute("data-i18n")||"")+" "+(r.meaning?r.meaning(t):"")+" "+t,n=n.toLowerCase();for(var a=0;a<Ye.length;a++)if(Ye[a][0].test(n))return Ye[a][1];return""}var Xe=".btn,button.link,.sbar .linkish,[data-tab-btn]";function Gt(e){if(!(!e.matches||!e.matches(Xe)||e.classList.contains("icon-btn")||e.classList.contains("hp-q")||e.querySelector("svg,img")||e.closest("[data-noic]"))){var t=e.firstChild&&e.firstChild.nodeType===3?e.firstChild:null;t&&/^\s*\+\s*(?=[\p{L}\p{N}])/u.test(t.nodeValue)&&(t.nodeValue=t.nodeValue.replace(/^\s*\+\s*/,""),e.setAttribute("data-ic","plus"));var n=Un(e);!n||!Ze[n]||e.insertAdjacentHTML("afterbegin",Zt(n))}}var Jt=/[?&]print=1\b/.test(location.search);r.autoPrint=function(){var e=Jt;return Jt=!1,e};var he=0;r.creditLine=function(e){return he++,'<p class="ns-cl'+(e?" "+e:"")+'"><b class="nsb nsb-in nsb-wm" aria-label="NSBiz"><svg class="nsb-wm-s" viewBox="-230 0 3434 1120" width="3.434em" height="1.12em" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="nsbA'+he+'" gradientUnits="userSpaceOnUse" x1="657" y1="978" x2="895" y2="-374"><stop offset="0" stop-color="#127F74"/><stop offset="1" stop-color="#063F39"/></linearGradient><linearGradient id="nsbB'+he+'" gradientUnits="userSpaceOnUse" x1="2308" y1="2.5" x2="2504" y2="1117.5"><stop offset="0" stop-color="#E9BC52"/><stop offset="1" stop-color="#B47F23"/></linearGradient></defs><g transform="translate(0 862) scale(1 -1)" fill="url(#nsbA'+he+')"><path transform="translate(0 0)" d="M1142 -135Q1081 -173 1010 -173Q948 -173 881 -136Q812 -99 746 -31L307 423V71Q307 45 325.0 27.5Q343 10 368 10H387V0H21V10H40Q65 10 83.0 27.5Q101 45 101 71V637Q-53 801 -169 801Q-198 801 -225 791L-230 800Q-174 840 -109 840Q-66 840 -21.5 823.5Q23 807 56 786Q118 745 166 696L577 271V629Q576 655 558.0 672.5Q540 690 515 690H496V700H862V690H844Q819 690 801.0 672.5Q783 655 782 630V59L800 40Q800 40 823.5 15.0Q847 -10 855.5 -18.0Q864 -26 890.0 -49.5Q916 -73 932.0 -82.5Q948 -92 976.0 -107.5Q1004 -123 1027 -127Q1053 -133 1082.0 -133.0Q1111 -133 1138 -125Z"/><path transform="translate(881 0)" d="M647 170Q647 127 628.0 78.5Q609 30 567.0 -11.0Q525 -52 459.0 -78.0Q393 -104 315.0 -104.0Q237 -104 175 -79Q59 -33 24 82Q15 113 15 140Q15 227 68 303L77 296Q44 237 44 182Q44 114 78.0 62.0Q112 10 169.0 -19.0Q226 -48 285.5 -48.0Q345 -48 386.0 -29.0Q427 -10 446.0 22.0Q465 54 465.0 89.0Q465 124 440.0 160.5Q415 197 366 224L203 320Q79 393 79 508Q79 611 151 667Q211 714 314 714Q380 714 482 704H560L539 541H529Q529 596 486.0 630.0Q443 664 376.0 664.0Q309 664 273.0 641.0Q237 618 234 580Q231 554 248 536Q263 520 278.0 511.5Q293 503 305.0 496.0Q317 489 322 487L509 380Q572 345 607 293Q647 234 647 170Z"/></g><rect x="1608" y="126" width="1596" height="868" rx="434" fill="url(#nsbB'+he+')"/><g fill="#fff"><path transform="translate(1762.0 757) scale(0.70 -0.70)" d="M402 -16Q-9 -16 -9 321Q-9 350 -6 380L4 381Q4 195 127 103V628Q126 655 107.0 672.5Q88 690 63 690H50V700H358Q528 700 608 623Q651 581 651 522Q651 457 608 413Q589 392 565 383Q570 383 575 383Q643 383 700.0 336.0Q757 289 757.0 209.0Q757 129 700 76Q603 -16 402 -16ZM436 486V516Q433 581 410.0 613.0Q387 645 332 649V38Q422 39 472.0 86.5Q522 134 522 211Q522 296 475.0 334.0Q428 372 366 372V381Q387 381 401.5 392.5Q416 404 423 421Q436 458 436 486Z"/><path transform="translate(2290.5 757) scale(0.70 -0.70)" d="M43 10Q69 10 87.5 28.5Q106 47 107 73V628Q106 654 87.5 672.0Q69 690 43 690H30V700H389V690H376Q350 690 331.5 672.0Q313 654 312 628V73Q312 47 331.0 28.5Q350 10 376 10H389V0H30V10Z"/><path transform="translate(2583.1 757) scale(0.70 -0.70)" d="M49 719Q64 713 101.5 707.0Q139 701 154.5 701.0Q170 701 170 701H515Q557 701 586.0 706.0Q615 711 621 714V705L285 50H426Q499 50 555.0 98.5Q611 147 634 232H644L606 0H35V9L367 651H187Q127 650 93.0 615.5Q59 581 59 521V513H49Z"/></g></svg></b><span class="cl-by">by</span><img src="/icons/mark-light-48.webp" alt="" width="20" height="14"><span class="cl-ns">Nivesh Sahayak</span></p>'},r.creditCss=".ns-cl{display:flex;align-items:center;justify-content:center;gap:4px;font:11px Arial,Helvetica,sans-serif;color:#374151;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ns-cl img{height:1.6em;width:auto}.ns-cl b{display:inline-flex;align-items:center;font-size:1.45em;line-height:1;direction:ltr}.ns-cl .nsb-wm-s{display:block;width:3.434em;height:1.12em;margin-left:-.23em;overflow:visible}.ns-cl .cl-by,.ns-cl .cl-ns{font-weight:700;color:#374151}.ns-cl .cl-by{margin-inline-start:2px}@media print{.ns-fx{position:fixed;left:0;right:0;bottom:5mm;margin:0}}",r.creditDoc=function(){return r.creditLine("ns-fx")},r.creditText="NSBiz by Nivesh Sahayak",r.pageBoxes=function(e){return'@page{@top-left{content:""}@top-center{content:""}@top-right{content:""}@bottom-left{content:""}@bottom-right{content:""}@bottom-center{content:"'+(e?r.creditText:"")+'";font:8pt Arial,sans-serif;color:#555}}'},(function(){var e=null;function t(){for(var n=document.querySelectorAll(".ns-cl, .made"),a=0;a<n.length;a++)if(!n[a].closest("header, footer, nav, #ns-side, .hd, .ft, [hidden], dialog:not([open])"))return!0;return!1}window.addEventListener("beforeprint",function(){e||t()||(e=document.createElement("div"),e.setAttribute("data-ns-pcredit",""),e.className="ns-pcredit",e.innerHTML=r.creditDoc()+"<style>@media print{"+r.pageBoxes(!1)+"}</style>",document.body.appendChild(e))}),window.addEventListener("afterprint",function(){e&&(e.remove(),e=null)})})(),(function(){var e=".stsheet, [data-sheet]";function t(o){!o.isConnected||!/^(DIV|SECTION|ARTICLE)$/.test(o.tagName)||o.querySelector(".ns-cl")||o.parentNode&&o.parentNode.closest&&o.parentNode.closest(e)||o.classList.contains("no-credit")||o.insertAdjacentHTML("beforeend",r.creditLine("st-ft"))}function n(o){!o||o.nodeType!==1||(o.matches&&o.matches(e)&&t(o),o.querySelectorAll&&Array.prototype.forEach.call(o.querySelectorAll(e),t))}function a(){n(document.body),new MutationObserver(function(o){o.forEach(function(i){Array.prototype.forEach.call(i.addedNodes,n);var u=i.target;if(u&&u.nodeType===1&&u.closest){var c=u.closest(e);c&&t(c)}})}).observe(document.body,{childList:!0,subtree:!0})}document.body?a():document.addEventListener("DOMContentLoaded",a)})();function Zt(e){return'<svg class="bi'+(e==="wa"?" bi-fill":"")+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+Ze[e]+'"/></svg>'}r.icSvg=function(e){return Ze[e]?Zt(e):""};var Yt="script,style,textarea,input,select,option,title,noscript,code,pre,svg,[contenteditable],.brand,.nsb,#sheet,.sh,.stsheet,[data-sheet],#vch-print,.no-nsb";function Vn(e){if(!(!e||e.nodeType!==1||e.closest&&e.closest(Yt))){for(var t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:function(o){return o.nodeValue.indexOf("NSBiz")>=0&&!(o.parentNode&&o.parentNode.closest&&o.parentNode.closest(Yt))?1:2}}),n=[],a;a=t.nextNode();)n.push(a);n.forEach(function(o){var i=o.nodeValue.split("NSBiz"),u=document.createDocumentFragment();i.forEach(function(c,s){if(c&&u.appendChild(document.createTextNode(c)),s<i.length-1){var l=document.createElement("b");l.className="nsb nsb-in",l.setAttribute("aria-label","NSBiz"),l.innerHTML='<span class="nsb-n" aria-hidden="true">NS</span><span class="nsb-b" aria-hidden="true">Biz</span>',u.appendChild(l)}}),o.parentNode.replaceChild(u,o)})}}r.nsbMarks=function(){if(!document.body)return;var e=new Set,t=!1;function n(){t=!1,e.forEach(function(o){o.isConnected&&Vn(o.nodeType===3?o.parentNode:o)}),e.clear()}function a(o){o&&(e.add(o),t||(t=!0,setTimeout(n,20)))}a(document.body),new MutationObserver(function(o){o.forEach(function(i){i.type==="characterData"?a(i.target):[].forEach.call(i.addedNodes,function(u){a(u.nodeType===3?u.parentNode:u)})})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0})},r.dragSort=function(e,t,n){if(!(!e||e._dragSort)){e._dragSort=1;var a=function(){return[].slice.call(e.children).filter(function(c){return c.tagName==="LI"})},o=-1,i=function(){a().forEach(function(c,s){var l=!n||n(s);c.draggable=l,c.classList.toggle("ds-row",l)})};i(),new MutationObserver(i).observe(e,{childList:!0});var u=function(){a().forEach(function(c){c.classList.remove("ds-drag","ds-a","ds-b")})};e.addEventListener("dragstart",function(c){var s=c.target.closest&&c.target.closest("li");if(!(!s||s.parentNode!==e)){o=a().indexOf(s),s.classList.add("ds-drag");try{c.dataTransfer.effectAllowed="move",c.dataTransfer.setData("text/plain",String(o))}catch{}}}),e.addEventListener("dragover",function(c){if(!(o<0)){var s=c.target.closest&&c.target.closest("li");if(!(!s||s.parentNode!==e)){var l=a().indexOf(s);if(!(n&&!n(l))&&(c.preventDefault(),u(),a()[o].classList.add("ds-drag"),l!==o)){var d=s.getBoundingClientRect();s.classList.add(c.clientY<d.top+d.height/2?"ds-a":"ds-b")}}}}),e.addEventListener("drop",function(c){var s=c.target.closest&&c.target.closest("li");if(!(o<0||!s)){c.preventDefault();var l=s.getBoundingClientRect(),d=a().indexOf(s)+(c.clientY<l.top+l.height/2?0:1);o<d&&d--;var f=o;o=-1,u(),d!==f&&(!n||n(d))&&t(f,d)}}),e.addEventListener("dragend",function(){o=-1,u()})}},r.btnIcons=function(){if(!document.body)return;var e=new Set,t=!1;function n(){t=!1,e.forEach(function(o){o.isConnected&&(Gt(o),o.querySelectorAll&&[].forEach.call(o.querySelectorAll(Xe),Gt))}),e.clear()}function a(o){o.nodeType===1&&(e.add(o),t||(t=!0,setTimeout(n,16)))}a(document.body),new MutationObserver(function(o){o.forEach(function(i){i.target.nodeType===1&&i.target.matches(Xe)&&a(i.target),[].forEach.call(i.addedNodes,a)}),t&&n()}).observe(document.body,{subtree:!0,childList:!0})};var I;function $(e){return typeof e=="function"?e():e}r.focusSel=function(e){if(e){e.focus();try{e.select&&/^(text|search|number|tel|email|url|)$/.test(e.type||"")&&e.tagName==="INPUT"&&e.select()}catch{}}},r.enterNext=function(e){!e||e._enterNext||(e._enterNext=1,e.addEventListener("keydown",function(t){var n=t.target;if(!(t.defaultPrevented||t.key!=="Enter"||t.shiftKey||t.ctrlKey||t.metaKey||t.altKey||!n||!/^(INPUT|SELECT)$/.test(n.tagName)||/^(checkbox|radio|file|submit|button|color|range)$/.test(n.type))){var a=Array.prototype.slice.call(e.querySelectorAll("input,select,textarea")).filter(function(i){return!i.disabled&&!i.readOnly&&i.type!=="hidden"&&i.type!=="file"&&i.type!=="checkbox"&&i.type!=="radio"&&i.offsetParent!==null&&!i.closest("details:not([open])")&&!i.closest("[hidden]")}),o=a.indexOf(n);o<0||o>=a.length-1||(t.preventDefault(),r.focusSel(a[o+1]))}}))},r.seriesLink=function(e,t){if(!(!e||!window.NSStore)){var n=e.closest(".f")||e.parentNode;if(!(!n||n.querySelector("[data-series]"))){var a=r.el("button",{type:"button",class:"link series-link","data-series":""},r.esc(r.t("sr.btn")));n.appendChild(a),a.addEventListener("click",function(){r.loadCfg().then(function(o){var i=$(t.biz),u=r.cfgFor(o,i),c=$(t.type),s=$(t.kind)||"",l=u[c]||{},d=u.invoice||{},f=s?(l.prefixes||{})[s]:l.prefix;c==="invoice"&&f==null&&(f=d.prefix),f==null&&(f=$(t.def)||"");var p=t.digits||+d.digits||3,v=t.fy!=null?t.fy:d.fy!==!1,b=r.fy(r.today()),y=b.slice(2,4)+"-"+b.slice(5);I||(I=r.el("dialog",{id:"ns-series","aria-labelledby":"ns-series-h"}),document.body.appendChild(I)),I.innerHTML='<div class="dlg-h"><h2 id="ns-series-h">'+r.esc(r.t("sr.title",{doc:$(t.name)}))+'</h2><form method="dialog"><button class="btn sm">'+r.esc(r.t("close"))+'</button></form></div><form class="dlg-b" data-ser novalidate><p class="soft">'+r.esc(r.t("sr.p"))+'</p><div class="f"><label for="ser-pre">'+r.esc(r.t("hub.pfx"))+'</label><input id="ser-pre" dir="ltr" maxlength="8" autocapitalize="characters" value="'+r.esc(f)+'"></div><p>'+r.esc(r.t("hub.nextno"))+' <b class="mono" data-ser-pv></b></p><p class="soft">'+r.esc(r.t("sr.more"))+' <a href="'+(/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"http://localhost:8862/":"https://my.niveshsahayak.in/")+'#settings" target="_blank" rel="noopener">'+r.esc(r.t("mydata"))+' ›</a></p><div class="btns"><button type="submit" class="btn primary">'+r.esc(r.t("sr.save"))+"</button></div></form>";var S=r.$("[data-ser]",I),m=r.$("#ser-pre",I);function g(){return m.value.trim().toUpperCase().replace(/[^A-Z0-9\/\-]/g,"")}var k=1;function P(){var C=g();r.$("[data-ser-pv]",I).textContent=(C?C+"/":"")+(v?y+"/":"")+String(k).padStart(p,"0")}m.addEventListener("input",P),P();var M=/(\d+)\s*$/.exec(e.value||"");M&&!$(t.saved)?(k=+M[1],P()):NSStore.list("doc").then(function(C){var w=String(i&&i.name||"").trim().toLowerCase(),N=r.fy(r.today()),L=0;C.forEach(function(x){if(!(x.type!==c||r.fy(x.date)!==N||String(x.seller&&x.seller.name||"").trim().toLowerCase()!==w)){var B=/(\d+)\s*$/.exec(x.no||"");B&&(L=Math.max(L,+B[1]))}}),k=L+1,P()}).catch(function(){}),S.addEventListener("submit",function(C){C.preventDefault(),r.cfgEdit(i,function(w){var N=g(),L=w[c]=w[c]||{};s?(L.prefixes=L.prefixes||{},L.prefixes[s]=N):L.prefix=N}).then(function(w){I.close(),r.toast(r.t("sr.saved")),t.apply&&t.apply(w)}).catch(function(){r.toast(r.t("sr.fail"),"bad")})}),I.showModal?I.showModal():I.setAttribute("open",""),m.focus(),m.select()})})}}};var Kn={exp:"expinv"};r.VTYPES=[["invoice","","INV","Doc.invoice"],["cashmemo","","CM","Doc.cashmemo"],["quote","quote","QT","k.quote"],["quote","estimate","EST","k.estimate"],["proforma","","PI","Doc.proforma"],["so","","SO","Doc.so"],["challan","","DC","Doc.challan"],["po","","PO","Doc.po"],["note","credit","CN","k.credit"],["note","debit","DN","k.debit"],["note","creditp","PCN","k.creditp"],["note","debitp","PDN","k.debitp"],["self","","SI","Doc.self"],["exp","","EXP","Doc.exp"],["receipt","","RCT","Doc.receipt"],["voucher","","PV","Doc.voucher"],["rent","","RR","Doc.rent"],["salary","","SAL","Doc.salary"],["petty","","PCB","Doc.petty"],["contra","","CV","desk.v_contra"],["jv","","JV","app.d_jv"]],r.nxDocType=function(e){return Kn[e]||e},r.nxKind=function(e){return e?e.type==="note"?(e.kind||"credit")+(e.side==="purchase"?"p":""):e.type==="quote"?e.kind||"quote":"":""},r.nxOutward=function(e){if(!e)return!1;var t=e.type||"invoice";return t==="invoice"||t==="cashmemo"||t==="expinv"||t==="exp"||t==="self"?!e.counter||t==="invoice":t==="note"?e.side!=="purchase":t==="receipt"?!!(e.gstAdv||e.kind==="ref"):!1},r.nxSubs=function(e,t){return(e&&e.vsub||[]).filter(function(n){return n&&n.base===t&&!n.off})},r.nxSub=function(e,t){return t&&(e&&e.vsub||[]).filter(function(n){return n&&n.id===t})[0]||null};function Pe(e){return String(e??"").trim().replace(/[^A-Za-z0-9\/\-]/g,"")}r.seriesOf=function(e,t,n,a,o){e=e||{},o=o||{};var i=e[t]||{},u=e.invoice||{},c=(e.series||{})[n?t+"."+n:t]||{},s=typeof a=="object"?a:r.nxSub(e,a),l=n?(i.prefixes||{})[n]:i.prefix;t==="invoice"&&l==null&&(l=u.prefix),(l==null||n&&l==="")&&(l=o.def!=null?o.def:"");var d={key:s?"sub:"+s.id:n?t+"."+n:t,method:c.method||"auto",prefix:Pe(l),suffix:Pe(c.suffix),fy:c.fy!=null?c.fy!==!1:o.fy!=null?!!o.fy:(i.fy!=null?i.fy:u.fy)!==!1,width:Math.min(6,Math.max(1,+c.width||+i.digits||+o.width||+u.digits||3)),start:Math.max(1,Math.floor(+c.start||1)),restart:c.restart||"year",dup:c.dup||"block",sub:s?s.id:""};return s&&["method","fy","width","start","restart","dup"].forEach(function(f){s[f]!=null&&s[f]!==""&&(d[f]=f==="fy"?s.fy!==!1:f==="width"?Math.min(6,Math.max(1,+s.width||3)):f==="start"?Math.max(1,Math.floor(+s.start||1)):s[f])}),s&&(d.prefix=Pe(s.prefix!=null&&s.prefix!==""?s.prefix:d.prefix),d.suffix=Pe(s.suffix||""),d.start=Math.max(1,Math.floor(+s.start||1))),d};function re(e){return String(e||"").trim().toLowerCase()}function Xt(e,t){return t==="never"?"":t==="month"?String(e||"").slice(0,7):r.fy(e)}r.nxHead=function(e,t,n){var a=r.fy(t||r.today()),o=a.slice(2,4)+"-"+a.slice(5);return(e.prefix?e.prefix+"/":"")+(e.fy?o+"/":"")+(e.restart==="month"?String(t||"").slice(5,7)+"/":"")+(n||"")},r.nxNum=function(e,t){var n=String(e||"").trim();t&&n.slice(-t.length).toUpperCase()===t.toUpperCase()&&(n=n.slice(0,-t.length));var a=/(\d+)\s*$/.exec(n);return a?+a[1]:0},r.nxIn=function(e,t,n){return!e||(e.type||"invoice")!==r.nxDocType(t.type)||!!e.counter!=!!t.counter||t.skip&&e.id===t.skip||t.kind&&r.nxKind(e)!==t.kind||(e.vt||"")!==(n.sub||"")||t.seller!=null&&re(e.seller&&e.seller.name)!==re(typeof t.seller=="object"?t.seller.name:t.seller)||t.match&&!t.match(e)?!1:Xt(e.date,n.restart)===Xt(t.date,n.restart)},r.nextNo=function(e,t){t=t||{};var n=t.series||r.seriesOf(t.cfg,t.type,t.kind,t.sub,t),a=0,o=[];(e||[]).forEach(function(c){if(r.nxIn(c,t,n)){var s=r.nxNum(c.no,n.suffix);s&&(a=Math.max(a,s),o.push(c.no))}});var i=Math.max(a,n.start-1)+1,u=r.nxHead(n,t.date,t.tag);return{no:n.method==="manual"?"":u+String(i).padStart(n.width,"0")+n.suffix,head:u,width:n.width,suffix:n.suffix,nos:o,n:i,series:n,manual:n.method==="manual"}},r.noProblem=function(e,t,n){n=n||{};var a=String(t&&t.no||"").trim(),o=n.series||r.seriesOf(n.cfg,n.type||t.type,n.kind!=null?n.kind:r.nxKind(t),t.vt||"",n);if(!a)return{code:"empty",block:!0,msg:r.t("nx.empty")};var i=r.nxOutward(t);if(i&&a.length>16)return{code:"len",block:!0,msg:r.t("nx.len",{no:a})};var u=t.type||"invoice",c=re(t.seller&&t.seller.name),s=r.fy(t.date),l=(e||[]).filter(function(d){return d.id!==t.id&&(n.skip==null||d.id!==n.skip)&&(d.type||"invoice")===u&&!d.counter==!t.counter&&re(d.no)===re(a)&&r.fy(d.date)===s&&re(d.seller&&d.seller.name)===c})[0];return l?{code:"dup",other:l,block:i||o.dup!=="warn",msg:r.t(u==="invoice"?"app.qe_dup":"nx.dup",{no:a})}:""},r.noBox=function(e,t){!e||!t||(e.readOnly=t.method==="fixed",t.method==="manual"?e.setAttribute("placeholder",r.t("nx.typeno")):e.removeAttribute("placeholder"))},r.subPick=function(e,t){if(e){var n=e.closest(".f")||e.parentNode,a=r.nxSubs($(t.cfg),$(t.type)),o=n.querySelector("[data-subpick]");if(!a.length){o&&o.remove();return}o||(o=r.el("label",{class:"subpick","data-subpick":""}),n.appendChild(o));var i=$(t.get)||"";o.innerHTML="<span>"+r.esc(r.t("nx.series"))+"</span> <select>"+['<option value="">'+r.esc(r.t("nx.main"))+"</option>"].concat(a.map(function(c){return'<option value="'+r.esc(c.id)+'"'+(c.id===i?" selected":"")+">"+r.esc(c.name||c.id)+"</option>"})).join("")+"</select>";var u=o.querySelector("select");u.disabled=!!$(t.saved),u.addEventListener("change",function(){t.set(u.value)})}},r.VT_FIELDS=["copies","design","paper","notes","terms","printAfter","shareAfter","afterSave","showBank","showSign","show"],r.SHOWS=[["Your business",[["slogo","Logo",1],["sph","Phone",1],["sem","Email",1],["span","PAN",0]]],["Party",[["bph","Mobile number",1],["bem","Email",0],["bcon","Contact person",0],["bpan","PAN",0],["bal","Total balance on the day of printing",0],["prev","Balance before and after this bill",0]]],["Items",[["descr","Item descriptions",1],["dcol","Discount column when no line has a discount",1]]],["Below the items",[["words","Amount in words",1],["hsum","HSN summary",1],["bank","Bank details",1],["qr","UPI QR code",1],["notes","Notes",1],["terms","Terms",1],["simg","Picture of the signature",1]]],["Pages",[["fit","Set a slightly long bill tighter, to keep it on one page",1]]]],r.showAll=function(e){var t={};return r.SHOWS.forEach(function(n){n[1].forEach(function(a){t[a[0]]=e&&e[a[0]]!=null?+e[a[0]]?1:0:a[2]})}),t},r.showBoxes=function(e){var t=r.showAll(e);return'<div class="pshow" data-pshow>'+r.SHOWS.map(function(n){return'<div class="pshow-g" role="group" aria-label="'+r.esc(n[0])+'"><b>'+r.esc(n[0])+"</b>"+n[1].map(function(a){return'<label class="chk"><input type="checkbox" data-sh="'+a[0]+'"'+(t[a[0]]?" checked":"")+"> <span>"+r.esc(a[1])+"</span></label>"}).join("")+"</div>"}).join("")+'<p class="hint">Contact person, PAN, email and balances come from your party list and your accounts, and only print where you have saved them there. Names, addresses, GSTINs, place of supply, HSN, tax and totals always print.</p></div>'},r.showRead=function(e){var t={};return Array.prototype.forEach.call(e.querySelectorAll("[data-sh]"),function(n){t[n.getAttribute("data-sh")]=n.checked?1:0}),t},r.showPack=function(e){var t=r.showAll(e);return Object.keys(t).filter(function(n){return t[n]}).join(".")||"0"},r.showUnpack=function(e){if(!e)return null;var t=String(e).split("."),n=r.showAll();return Object.keys(n).forEach(function(a){n[a]=t.indexOf(a)>=0?1:0}),n},r.idAddr=function(e,t){var n=String(e.addr||""),a=n.toLowerCase(),o=String(e.city||"").trim(),i=String(e.pin||"").trim(),u=[o&&a.indexOf(o.toLowerCase())<0?o:"",i&&a.indexOf(i)<0?i:""].filter(Boolean).join(" - "),c=[r.esc(n).replace(/\n/g,"<br>"),r.esc(u)].filter(Boolean).join("<br>");return c?'<p class="ad">'+c+"</p>":t?'<p class="ph">'+t+"</p>":""},r.idFields=function(e){return e=e.filter(function(t){return t&&t[1]}),e.length?'<div class="fl">'+e.map(function(t){return'<p><span class="k">'+t[0]+'</span><span class="v">'+t[1]+"</span></p>"}).join("")+"</div>":""},r.mono=function(e){return e?'<b class="mono">'+r.esc(e)+"</b>":""},r.stateTxt=function(e){return e?r.esc(r.stateName(e))+" ("+r.esc(e)+")":""},r.vtCfg=function(e,t,n,a){e=e||{};var o=e.vt||{},i={};return[o[t],n&&/p$/.test(n)?o[t+"."+n.slice(0,-1)]:null,n?o[t+"."+n]:null,(r.nxSub(e,typeof a=="object"&&a?a.id:a)||{}).def].forEach(function(u){u&&r.VT_FIELDS.forEach(function(c){u[c]!=null&&u[c]!==""&&(i[c]=u[c])})}),i},r.vtApply=function(e,t,n){return!e||!t||["copies","design","paper","notes","terms"].forEach(function(a){if(!(t[a]==null||t[a]===""||n&&n.indexOf(a)<0))if(a==="copies")e.copies=Math.min(3,Math.max(1,+t.copies||1));else{if(a==="paper"&&n&&e.papers&&e.papers.indexOf(t.paper)<0)return;e[a]=t[a]}}),e},r.vtAfterSave=function(e,t,n){e&&(e.printAfter&&t?setTimeout(t,150):e.shareAfter&&n&&setTimeout(n,150))},r.bizModeOf=function(e,t){return r.bizMode(Object.assign({},e||{},{id:r.bizIdOf(e)}),t)},r.bizMode=function(e,t){e=e||{},t=t||{};var n=(t.features||{})[e.id],a=function(c){return!(n&&n.sw&&c in n.sw&&!n.sw[c])},o=a("inv"),i=e.reg||"",u=!/^(comp|unreg)$/.test(i)&&!!String(e.gstin||"").trim();return{inv:o,gst:u,comp:i==="comp",godown:o&&a("godown"),batch:o&&a("batch"),billwise:a("billwise")}},r.DESIGNS=["classic","modern","compact","band","elegant","grid","minimal","ribbon","letter","typewriter"],r.designField=function(e,t){return'<div class="f wide dpick-f"><span class="lbl" id="'+e+'-lbl">'+r.esc(r.t("l.design"))+'</span><select id="'+e+'"'+(t||"")+' hidden tabindex="-1" aria-hidden="true">'+r.DESIGNS.map(function(n){return'<option value="'+n+'">'+r.esc(r.t("ds."+n))+"</option>"}).join("")+'</select><div class="dpick" role="radiogroup" aria-labelledby="'+e+'-lbl" data-for="'+e+'">'+r.DESIGNS.map(function(n){return'<button type="button" role="radio" class="dp" data-dp="'+n+'" aria-checked="false" tabindex="-1"><i class="dp-mini dp-'+n+'" aria-hidden="true"></i><span>'+r.esc(r.t("ds."+n))+"</span></button>"}).join("")+'</div><small class="hint">'+r.esc(r.t("h.design3"))+"</small></div>"},r.designSync=function(e,t,n){r.$$(".dpick",e).forEach(function(a){var o=r.DESIGNS.indexOf(t)<0?"classic":t;n&&a.style.setProperty("--c",n),r.$$(".dp",a).forEach(function(i){var u=i.getAttribute("data-dp")===o;i.setAttribute("aria-checked",String(u)),i.tabIndex=u?0:-1})})},(function(){function e(t){var n=t.closest(".dpick"),a=n&&document.getElementById(n.getAttribute("data-for"));a&&(r.designSync(n.parentNode,t.getAttribute("data-dp")),a.value!==t.getAttribute("data-dp")&&(a.value=t.getAttribute("data-dp"),a.dispatchEvent(new Event("change",{bubbles:!0}))))}document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest(".dpick .dp");n&&e(n)}),document.addEventListener("keydown",function(t){var n=t.target.closest&&t.target.closest(".dpick .dp"),a={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[t.key];if(!(!n||!a)){var o=r.$$(".dp",n.parentNode),i=getComputedStyle(n).direction==="rtl"&&/Left|Right/.test(t.key),u=o[(o.indexOf(n)+(i?-a:a)+o.length)%o.length];t.preventDefault(),u.focus(),e(u)}})})();var en="input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=submit]):not([type=button]):not([type=range]):not([type=color]):not([type=password]):not([data-ac]),textarea:not([data-ac]),select:not([data-ac])",Wn=/name|addr|city|town|district|pin|zip|postal|state|country|phone|mobile|tel|email|mail|upi|gst|pan|party|cust|supp|payee|buyer|seller|ship|consign|landlord|tenant|guest|patient|bank|ifsc|acc/i;function et(e){if(!(!e||e.nodeType!==1)){var t=e.matches&&e.matches(en)?[e]:[];e.querySelectorAll&&(t=t.concat([].slice.call(e.querySelectorAll(en)))),t.forEach(function(n){if(!(n.type==="search"||n.getAttribute("data-ac-done"))){n.setAttribute("data-ac-done","1");var a=n.getAttribute("autocomplete");if(!(a&&a!=="on"&&a!=="off")){var o=n.closest("label")||n.id&&document.querySelector('label[for="'+n.id+'"]'),i=(n.id||"")+" "+(n.name||"")+" "+(n.getAttribute("list")||"")+" "+(n.type||"")+" "+(n.placeholder||"")+" "+(o?(r.meaning?r.meaning(o.textContent.trim())+" ":"")+o.textContent:"");n.setAttribute("autocomplete",Wn.test(i)?"transaction-currency":"off")}}}),e.tagName==="FORM"&&!e.getAttribute("autocomplete")&&e.setAttribute("autocomplete","off"),e.querySelectorAll&&[].forEach.call(e.querySelectorAll("form:not([autocomplete])"),function(n){n.setAttribute("autocomplete","off")})}}r.noAutofill=function(){document.body&&(et(document.body),window.MutationObserver&&new MutationObserver(function(e){e.forEach(function(t){[].forEach.call(t.addedNodes,et)})}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("focusin",function(e){et(e.target)},!0))};var h={box:null,inp:null,at:0};function tn(e){var t=[e.getAttribute("list")||""].concat(e._pkLists||[]),n={},a=[];return t.forEach(function(o){var i=document.getElementById(o);i&&[].forEach.call(i.options,function(u){var c=String(u.value||"").trim();!c||n[c.toLowerCase()]||(n[c.toLowerCase()]=1,a.push({v:c,l:u.label&&u.label!==c?u.label:""}))})}),a}function Gn(e){var t=oe(e);return t?t.kind==="item"?r.t("pk.newi"):r.t("pk.newp"):""}function nn(){return!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches)}function z(e){if(h.box){var t=h.inp;if(h.box.remove(),h.box=null,h.inp=null,h.bg&&(h.bg.remove(),h.bg=null),h.cw){var n=h.cw;h.cw=null,n.onclose=null;try{n.destroy()}catch{}}h.dlg&&(h.dlg.removeEventListener("cancel",an,!0),h.dlg=null),document.removeEventListener("mousedown",ln,!0),window.removeEventListener("resize",ae),window.removeEventListener("scroll",cn,!0),window.removeEventListener("hashchange",rn),sn().forEach(function(a){a.removeEventListener("resize",ae),a.removeEventListener("scroll",ae)}),e&&t&&document.contains(t)&&(t._pkSkip=Date.now(),t.focus())}}function rn(){z(!1)}function an(e){e.target===h.dlg&&(e.preventDefault(),e.stopImmediatePropagation(),z(!0))}function ae(){h.box&&(!document.contains(h.inp)||!h.inp.getClientRects().length?z(!1):me())}function on(){try{return window.parent!==window&&window.frameElement&&window.parent.visualViewport?window.parent:null}catch{return null}}function sn(){var e=[],t=on();return window.visualViewport&&e.push(window.visualViewport),t&&e.push(t.visualViewport),e}function un(){var e=window.visualViewport,t=e?e.offsetTop:0,n=e?e.offsetTop+e.height:window.innerHeight,a=on();if(a){var o=window.frameElement.getBoundingClientRect(),i=a.visualViewport;t=Math.max(t,i.offsetTop-o.top),n=Math.min(n,i.offsetTop+i.height-o.top)}return{top:t,bottom:Math.max(n,t+160),wide:window.innerWidth}}r.seen=un,r.pkBack=function(){return h.box?(z(!0),!0):!1};function cn(e){h.box&&!h.box.contains(e.target)&&me()}function ln(e){h.box&&!h.box.contains(e.target)&&e.target!==h.inp&&e.target!==h.bg&&z(!1)}function Jn(){var e=h.box,t=e.querySelector(".pk-ul"),n=un(),a=n.bottom-n.top,o=t.scrollTop;h.wide!==n.wide&&(h.wide=n.wide,h.h=0,h.full=0),h.full=Math.max(h.full,a),e.style.height="auto",e.style.maxHeight="none",h.h=Math.max(h.h,200,Math.min(e.offsetHeight,Math.round(h.full*.8)));var i=Math.min(h.h,a-8),u=n.bottom-i;e.style.height=i+"px",e.style.top=u+"px",t.scrollTop=o;var c=e.getBoundingClientRect().top-u;Math.abs(c)>1&&(e.style.top=u-c+"px")}function me(){if(h.touch){Jn();return}var e=h.box,t=h.inp.getBoundingClientRect(),n=Math.max(t.width,300),a=window.innerHeight,o=window.innerWidth;e.style.width=Math.min(n,o-16)+"px",e.style.left=Math.max(8,Math.min(t.left,o-Math.min(n,o-16)-8))+"px";var i=a-t.bottom-8,u=Math.min(360,Math.max(i,t.top-8));e.style.maxHeight=u+"px",i>=220||i>=t.top?(e.style.top=t.bottom+2+"px",e.style.bottom=""):(e.style.top="",e.style.bottom=a-t.top+2+"px")}function tt(e){var t=h.inp;if(t){z(!1),t.value=e,t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}));var n=t.form||t.closest("form, dialog, .card, section")||document.body,a=[].filter.call(n.querySelectorAll("input,select,textarea"),function(i){return!i.disabled&&i.type!=="hidden"&&i.type!=="checkbox"&&i.offsetParent!==null&&!i.closest("details:not([open])")}),o=a.indexOf(t);if(t._pkSkip=Date.now(),h.touch){document.contains(t)&&t.focus({preventScroll:!0});return}o>=0&&a[o+1]?a[o+1].focus():t.focus()}}function nt(){var e=h.box.querySelector(".pk-q"),t=h.box.querySelector(".pk-ul"),n=e.value.trim().toLowerCase(),a=h.inp.value.trim(),o=h.all,i=h.opts.filter(function(f){return o||!n||(f.v+" "+f.l).toLowerCase().indexOf(n)>=0});o||i.sort(function(f,p){var v=f.v.toLowerCase().indexOf(n)===0?0:1,b=p.v.toLowerCase().indexOf(n)===0?0:1;return v-b}),i=i.slice(0,200);var u=Gn(h.inp),c=i.some(function(f){return f.v.toLowerCase()===n}),s=i.map(function(f,p){return'<li role="option" class="pk-o" data-v="'+r.esc(f.v)+'" id="pk-o'+p+'"><b>'+r.esc(f.v)+"</b>"+(f.l?"<small>"+r.esc(f.l)+"</small>":"")+"</li>"});if(n&&!c&&s.push('<li role="option" class="pk-o pk-typed" data-v="'+r.esc(e.value.trim())+'">'+r.esc(r.t("pk.use",{v:e.value.trim()}))+"</li>"),a&&(o||!n)&&s.push('<li role="option" class="pk-o pk-typed" data-clear="1">✕ '+r.esc(r.t("it.rm"))+": "+r.esc(a)+"</li>"),u&&s.push('<li role="option" class="pk-o pk-new" data-new="1">+ '+r.esc(u)+(n&&!c?": "+r.esc(e.value.trim()):"")+"</li>"),t.innerHTML=s.join("")||'<li class="pk-none">'+r.esc(r.t("pk.none"))+"</li>",h.at=0,o){var l=a.toLowerCase(),d=-1;[].forEach.call(t.querySelectorAll(".pk-o"),function(f,p){d<0&&l&&(f.getAttribute("data-v")||"").toLowerCase()===l&&(d=p)}),h.at=d>=0?d:h.touch?-1:0}ve()}function ve(){var e=h.box.querySelectorAll(".pk-o");!e.length||h.at===-1||(h.at=Math.max(0,Math.min(h.at,e.length-1)),[].forEach.call(e,function(t,n){t.classList.toggle("on",n===h.at),t.setAttribute("aria-selected",n===h.at?"true":"false")}),e[h.at].scrollIntoView({block:"nearest"}))}function rt(e){if(e){if(e.getAttribute("data-clear")){tt("");return}if(e.getAttribute("data-new")){var t=h.inp,n=h.box.querySelector(".pk-q").value.trim();z(!1),t.value=n,t._pkSkip=Date.now(),t.focus(),r.quickAdd(t);return}tt(e.getAttribute("data-v"))}}function De(e,t){h.box&&z(!1);var n=h.touch=nn(),a=e.closest("dialog[open]")||document.body,o=((e.labels&&e.labels[0]?e.labels[0].textContent:"")||e.getAttribute("aria-label")||"").replace(/[*?]+\s*$/,"").trim()||r.t("pk.pick");h.h=h.full=h.wide=0,h.all=t==null,n&&(h.bg=r.el("div",{class:"pk-bg","data-still":""}),a.appendChild(h.bg),h.bg.addEventListener("click",function(s){s.stopPropagation(),z(!0)}));var i=h.box=r.el("div",{class:"pk-box"+(n?" pk-sheet":""),tabindex:"-1","data-still":"",role:"dialog","aria-label":o});i.innerHTML=(n?'<div class="pk-top"><b>'+r.esc(o)+'</b><button type="button" class="pk-x" data-noic aria-label="'+r.esc(r.t("blk.close"))+'">✕</button></div>':"")+'<input class="pk-q" type="search" role="combobox" aria-expanded="true" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="'+r.esc(r.t("pk.find"))+'"><ul class="pk-ul" role="listbox"></ul><p class="pk-hint">'+r.esc(r.t("pk.hint"))+"</p>",a.appendChild(i),h.inp=e,h.opts=tn(e);var u=i.querySelector(".pk-q");if(u.value=t??(n?"":e.value),n||me(),nt(),n&&(me(),ve()),n&&t==null?i.focus({preventScroll:!0}):(u.focus(),t==null&&u.select()),u.addEventListener("input",function(){h.all=!1,nt()}),n&&(i.querySelector(".pk-x").addEventListener("click",function(){z(!0)}),a!==document.body&&!a.classList.contains("vs")?(h.dlg=a,a.addEventListener("cancel",an,!0)):a===document.body&&typeof CloseWatcher=="function"&&setTimeout(function(){if(h.box===i)try{h.cw=new CloseWatcher,h.cw.onclose=function(){h.cw=null,h.box===i&&z(!0)}}catch{h.cw=null}},0)),window.MutationObserver){var c=new MutationObserver(function(){if(h.inp!==e){c.disconnect();return}var s=h.at;h.opts=tn(e),nt(),h.touch&&me(),h.all||(h.at=s,ve())});[e.getAttribute("list")||""].concat(e._pkLists||[]).forEach(function(s){var l=document.getElementById(s);l&&c.observe(l,{childList:!0})})}i.addEventListener("keydown",function(s){if(!(s.target.tagName==="BUTTON"&&s.key!=="Escape")){if(s.target!==u&&s.key.length===1&&!s.ctrlKey&&!s.metaKey&&!s.altKey){u.focus();return}if(s.key==="ArrowDown")s.preventDefault(),h.at++,ve();else if(s.key==="ArrowUp")s.preventDefault(),h.at--,ve();else if(s.key==="Enter"){s.preventDefault(),s.stopPropagation();var l=i.querySelector(".pk-o.on");l?rt(l):u.value.trim()?tt(u.value.trim()):z(!0)}else if(s.key==="Escape")s.preventDefault(),s.stopPropagation(),z(!0);else if(s.key==="Tab"){var d=i.querySelector(".pk-o.on:not(.pk-new)");d&&u.value.trim()?(s.preventDefault(),rt(d)):z(!1)}}}),i.addEventListener("mousedown",function(s){s.target!==u&&s.preventDefault()}),i.addEventListener("click",function(s){var l=s.target.closest(".pk-o");l&&rt(l)}),document.addEventListener("mousedown",ln,!0),window.addEventListener("resize",ae),window.addEventListener("scroll",cn,!0),window.addEventListener("hashchange",rn),sn().forEach(function(s){s.addEventListener("resize",ae),s.addEventListener("scroll",ae)})}function at(e){return e&&e.tagName==="INPUT"&&e.getAttribute("list")&&e.type!=="search"&&!e.hasAttribute("data-nopick")&&!e.closest("[data-nopick], .pk-box")}function be(e){e&&e.querySelectorAll&&[].forEach.call(e.querySelectorAll("input:not([list])"),function(n){var a=xe(n);a&&a!=="dphone"&&(n.setAttribute("list","ns-dl-"+a),r.dispatch().then(function(o){$t(a,o)}))});var t=e&&e.querySelectorAll?[].slice.call(e.querySelectorAll("input[list]")):[];at(e)&&t.push(e),t.forEach(function(n){!at(n)||n.hasAttribute("data-pk")||(n.setAttribute("data-pk",""),n.readOnly||(n.readOnly=!0,n.setAttribute("data-pkro","")))})}r.pickSet=be,r.isTouch=nn,r.pickers=function(){if(!(!document.body||r._pk)){r._pk=1,be(document.body),document.addEventListener("focus",function(a){var o=a.target;o&&o.tagName==="INPUT"&&!o.hasAttribute("data-pk")&&at(o)&&be(o)},!0),window.MutationObserver&&new MutationObserver(function(a){a.forEach(function(o){[].forEach.call(o.addedNodes,function(i){i.nodeType===1&&be(i)}),o.type==="attributes"&&(o.oldValue&&o.oldValue!==o.target.getAttribute("list")&&(o.target._pkLists=o.target._pkLists||[]).push(o.oldValue),be(o.target))})}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["list"]});var e=function(a){return a&&a.hasAttribute&&a.hasAttribute("data-pkro")&&!a.disabled},t=function(a){return r.mkFresh&&document.documentElement.hasAttribute("data-maker")&&e(a)&&!a.closest("dialog")},n=function(a){var o=a.target;t(o)&&(o.readOnly=!1,o.removeAttribute("data-pkro"),o.setAttribute("data-pkfree",""))};document.addEventListener("pointerdown",n,!0),document.addEventListener("focusin",n,!0),document.addEventListener("click",function(a){var o=a.target;e(o)&&!h.box&&De(o)},!0),document.addEventListener("keydown",function(a){var o=a.target;if(e(o)){var i=a.key;i.length===1&&!a.ctrlKey&&!a.metaKey&&!a.altKey?(a.preventDefault(),De(o,i)):(i==="ArrowDown"||i==="F4"||i==="Enter"&&!o.value.trim()||i==="Backspace"||i==="Delete")&&(a.preventDefault(),a.stopPropagation(),De(o,i==="Backspace"?o.value.slice(0,-1):i==="Delete"?"":null))}},!0),document.addEventListener("submit",function(a){var o=a.target,i=o&&o.querySelector&&[].filter.call(o.querySelectorAll("input[data-pkro][required]"),function(u){return!u.disabled&&u.offsetParent!==null&&!u.value.trim()})[0];i&&(a.preventDefault(),a.stopImmediatePropagation(),r.toast(r.t("pk.need"),"bad"),i.focus(),De(i))},!0)}},r.updates=function(){if(!("serviceWorker"in navigator)||location.protocol!=="https:")return;var e=!0;try{e=window.top===window}catch{e=!1}if(!e)return;var t=!!navigator.serviceWorker.controller,n=!1;function a(){var i=function(){location.reload()},u=[];window.caches&&u.push(caches.keys().then(function(c){return Promise.all(c.filter(function(s){return/^ns-/.test(s)}).map(function(s){return caches.delete(s)}))})),u.push(navigator.serviceWorker.getRegistration().then(function(c){return c&&c.update()})),Promise.all(u).then(i,i),setTimeout(i,4e3)}function o(){if(!(n||!document.body)){n=!0;var i=r.el("div",{id:"ns-upd",class:"ns-upd",role:"status","aria-live":"polite"});i.innerHTML='<span class="ns-upd-m"></span><span class="ns-upd-b"><button type="button" class="btn primary" data-upd-go></button><button type="button" class="btn" data-upd-later></button></span>';var u=function(){i.querySelector(".ns-upd-m").textContent=r.t("upd.msg"),i.querySelector("[data-upd-go]").textContent=r.t("upd.go"),i.querySelector("[data-upd-later]").textContent=r.t("upd.later")};u(),document.addEventListener("ns-lang",u),i.querySelector("[data-upd-later]").onclick=function(){i.remove(),n=!1,setTimeout(function(){document.getElementById("ns-upd")||o()},3600*1e3)},i.querySelector("[data-upd-go]").onclick=function(){document.querySelector("dialog[data-dirty]")&&r.ask?r.ask(r.t("upd.unsaved"),{ok:r.t("upd.go"),danger:!0}).then(function(c){c&&a()}):a()},document.body.appendChild(i)}}navigator.serviceWorker.addEventListener("controllerchange",function(){t&&o(),t=!0}),navigator.serviceWorker.getRegistration().then(function(i){if(i){i.waiting&&t&&o();var u=function(){navigator.onLine!==!1&&i.update().catch(function(){})};setInterval(u,1800*1e3),document.addEventListener("visibilitychange",function(){document.visibilityState==="visible"&&u()})}}).catch(function(){})},r.start=function(){var e=r.initLang?r.initLang():null;r.initTheme(),r.motion(),r.noAutofill(),r.pickers(),r.btnIcons(),r.nsbMarks();var t=r.$("[data-year]");t&&(t.textContent=new Date().getFullYear()),r.sponsor(),"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("/sw.js").catch(function(){}),r.updates();var n=function(){var a=function(){r.leaving||document.documentElement.classList.add("ready")},o=r.$("#app:not([data-secs])")&&!document.documentElement.classList.contains("embed"),i=o?function(){if(window.__nsAppData)return a();var s=function(){clearTimeout(l),document.removeEventListener("ns-app-data",s),a()},l=setTimeout(s,Math.max(0,5e3-performance.now()));document.addEventListener("ns-app-data",s)}:a,u=r.$(".boot");if(!window.NS_BOOT_T||!u)return i();if(!u.getAnimations)return setTimeout(i,Math.max(0,NS_BOOT_T-performance.now()));var c=u.getAnimations({subtree:!0}).filter(function(s){return s.effect&&s.effect.getComputedTiming().iterations!==1/0}).map(function(s){return s.finished});Promise.race([Promise.all(c),new Promise(function(s){setTimeout(s,3e3)})]).then(i,i)};e&&e.then?Promise.race([e,new Promise(function(a){setTimeout(a,1200)})]).then(n,n):n()},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r.start):r.start()})(),(function(){"use strict";if(window.self!==window.top){try{if(window.parent.location.origin===location.origin)return}catch{}var r=/(^|\.)niveshsahayak\.in$/;document.addEventListener("click",function(D){var J=D.target.closest&&D.target.closest("a[href]");if(!(!J||D.defaultPrevented||D.button||D.ctrlKey||D.metaKey||D.shiftKey||D.altKey||J.hasAttribute("download")||J.target==="_blank")){var O;try{O=new URL(J.href)}catch{return}if(/^https?:$/.test(O.protocol)&&!(O.origin===location.origin&&O.pathname===location.pathname&&O.search===location.search)){if(D.preventDefault(),r.test(O.hostname))try{window.parent.postMessage({nsOpen:O.href},"*");return}catch{}window.open(O.href,"_blank","noopener")}}},!0)}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* login.js */
try{(function(){"use strict";if(!window.NSStore||!NSStore.auth)return;var a=function(e){return String(e??"").replace(/[&<>"']/g,function(n){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[n]})},t=function(e,n){return window.NS&&NS.t?NS.t("lgn."+e,n):e},l=null,i=null,o=null,S=0,d=15;try{d=+(localStorage.getItem("nsbiz-idle")||15)||15}catch{}function f(){return NSStore.auth("authStatus").then(function(e){return i=e||{},l=i.me||null,i},function(){return{}})}var g=[[/^login$/,"e_login"],[/^no right/,"e_noright"],[/^back date: entries older than (\d+)/,"e_back"],[/^only the owner can bring back/,"e_restore"],[/^only the owner can use the recovery code/,"e_rconly"],[/^only the owner$/,"e_owner"],[/^logins are already on/,"e_already"],[/^name and a password/,"e_namepw"],[/^wrong name or password/,"e_wrong"],[/^wrong recovery code/,"e_rcwrong"],[/^a password of 6/,"e_pw6"],[/^give a new name/,"e_newname"],[/^there is one owner/,"e_oneowner"],[/^no such user/,"e_nouser"],[/^the owner stays the owner/,"e_staysowner"],[/^the old password is wrong/,"e_oldwrong"],[/^the owner role is fixed/,"e_ownerfixed"],[/^this browser cannot open data protected by logins/,"e_browser"]];function h(e){for(var n=String(e&&e.message||e||"").replace(/^NSAUTH: /,""),c=0;c<g.length;c++){var r=g[c][0].exec(n);if(r)return t(g[c][1],{n:r[1]||""})}return n.replace(/^./,function(s){return s.toUpperCase()})}function p(e){if(o){var n=o.querySelector("[data-lmsg]");n&&e&&(n.textContent=e);return}var c=i&&i.users||[];o=document.createElement("dialog"),o.className="b2-dlg ns-login",o.setAttribute("aria-labelledby","nsl-h"),o.innerHTML='<form method="dialog" data-lf><h2 id="nsl-h">'+a(t("title"))+'</h2><p class="soft" data-lmsg>'+a(e||t("intro"))+"</p><label>"+a(t("user"))+' <select name="u" required>'+c.map(function(u){return"<option>"+a(u.name)+"</option>"}).join("")+"</select></label><label>"+a(t("pw"))+' <input name="p" type="password" autocomplete="current-password" required minlength="1"></label><div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn primary" type="submit">'+a(t("go"))+'</button><button class="btn" type="button" data-lrec>'+a(t("forgot"))+'</button></div><div data-lrecbox hidden style="margin-top:12px"><p class="soft">'+a(t("rcp"))+"</p><label>"+a(t("rc"))+' <input name="rc" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" dir="ltr"></label><label>'+a(t("newpw"))+' <input name="np" type="password" autocomplete="new-password" minlength="6"></label><button class="btn" type="button" data-lrecgo>'+a(t("userc"))+"</button></div></form>",document.body.appendChild(o),o.addEventListener("cancel",function(u){u.preventDefault()});var r=o.querySelector("[data-lf]"),s=function(u){o.querySelector("[data-lmsg]").textContent=u};r.addEventListener("submit",function(u){u.preventDefault(),s(t("checking")),NSStore.auth("login",{name:r.u.value,pw:r.p.value}).then(function(){location.reload()},function(v){r.p.value="",r.p.focus(),s(h(v)||t("e_wrong"))})}),o.querySelector("[data-lrec]").addEventListener("click",function(){o.querySelector("[data-lrecbox]").hidden=!1}),o.querySelector("[data-lrecgo]").addEventListener("click",function(){s(t("checkrc")),NSStore.auth("recover",{name:r.u.value,code:r.rc.value,pw:r.np.value}).then(function(){location.reload()},function(u){s(h(u))})}),o.showModal(),setTimeout(function(){r.p.focus()},50)}function w(){clearTimeout(S),l&&(S=setTimeout(b,d*6e4))}function b(){NSStore.auth("logout").then(function(){return l=null,f()}).then(function(){p(t("locked",{n:d}))})}["keydown","pointerdown","wheel"].forEach(function(e){document.addEventListener(e,w,{passive:!0,capture:!0})}),document.addEventListener("ns-login",function(e){var n=String(e.detail||"");f().then(function(){/this browser/.test(n)?p(h(n)):i.on&&!l&&p()})}),NS.login={me:function(){return l},status:f,word:h,can:function(e,n){return!i||!i.on?!0:!!(l&&l.rights&&l.rights[e]&&l.rights[e][n])},logout:function(){return NSStore.auth("logout").then(function(){location.reload()})},switchUser:function(){return NSStore.auth("logout").then(function(){return l=null,f()}).then(function(){p(t("choose"))})},setIdle:function(e){d=Math.max(1,+e||15);try{localStorage.setItem("nsbiz-idle",String(d))}catch{}w()}};var m=function(){f().then(function(e){e.on&&!e.me&&p(),e.on&&e.me&&(w(),document.documentElement.classList.add("ns-logged"))})};NSStore.ready?NSStore.ready().then(m,m):m()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* safe.js */
try{(function(C){"use strict";var I=/^(gd|lastBackup$|pin|lock|logHead$)/i,z={log:1,ver:1};function w(t){return t&&t.updated||0}function A(t,n,e){var r={},i={local:{put:{},del:{}},remote:{},seen:{},clashes:[],changed:0};return[t,n].forEach(function(s){Object.keys(s||{}).forEach(function(d){r[d]=1})}),Object.keys(r).forEach(function(s){var d={},u={},f={},g=(e||{})[s]||{},k=[],N={};((t||{})[s]||[]).forEach(function(p){p&&p.id&&!(s==="meta"&&I.test(p.id))&&(d[p.id]=p,f[p.id]=1)}),((n||{})[s]||[]).forEach(function(p){p&&p.id&&!(s==="meta"&&I.test(p.id))&&(u[p.id]=p,f[p.id]=1)}),i.local.put[s]=[],i.local.del[s]=[],Object.keys(f).forEach(function(p){var h=d[p],b=u[p],y=g[p],v=null;if(h&&b)if(w(h)===w(b))v=h;else if(y!=null&&w(h)===y)v=b,i.local.put[s].push(b);else if(y!=null&&w(b)===y)v=h;else{v=w(h)>=w(b)?h:b;var X=v===h?b:h;JSON.stringify(O(h))!==JSON.stringify(O(b))&&i.clashes.push({store:s,id:p,rec:X,from:v===h?"drive":"here",at:Date.now()}),v===b&&i.local.put[s].push(b)}else if(h){if(y!=null&&w(h)<=y&&!z[s]){i.local.del[s].push(p);return}v=h}else{if(y!=null&&w(b)<=y)return;v=b,i.local.put[s].push(b)}k.push(v),N[p]=w(v)}),i.remote[s]=k,i.seen[s]=N,i.changed+=i.local.put[s].length+i.local.del[s].length}),i}function O(t){var n={};return Object.keys(t||{}).sort().forEach(function(e){e!=="updated"&&(n[e]=t[e])}),n}if(C.NSSyncMerge=A,typeof module<"u"&&module.exports){module.exports={merge:A};return}var a=C.NS=C.NS||{},T=C.NS_CFG||{};function o(t,n){return a.t?a.t(t,n):t}function c(t){return a.esc(t)}function j(t){for(var n="",e=new Uint8Array(t),r=0;r<e.length;r+=32768)n+=String.fromCharCode.apply(null,e.subarray(r,r+32768));return btoa(n)}function L(t){for(var n=atob(t),e=new Uint8Array(n.length),r=0;r<n.length;r++)e[r]=n.charCodeAt(r);return e}var P=6e5;function x(t,n,e){return crypto.subtle.importKey("raw",new TextEncoder().encode(t),"PBKDF2",!1,["deriveKey"]).then(function(r){return crypto.subtle.deriveKey({name:"PBKDF2",salt:n,iterations:e,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])})}a.lockData=function(t,n){var e=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12));return x(n,e,P).then(function(i){return crypto.subtle.encrypt({name:"AES-GCM",iv:r},i,new TextEncoder().encode(JSON.stringify(t)))}).then(function(i){return{app:"Nivesh Sahayak",kind:"backup",version:2,saved:new Date().toISOString(),locked:{alg:"AES-GCM-256",kdf:"PBKDF2-SHA-256",iter:P,salt:j(e),iv:j(r)},box:j(i)}})},a.unlockData=function(t,n){var e=t.locked||{};return x(n,L(e.salt),+e.iter||P).then(function(r){return crypto.subtle.decrypt({name:"AES-GCM",iv:L(e.iv)},r,L(t.box))}).then(function(r){return JSON.parse(new TextDecoder().decode(r))},function(){throw new Error("pw")})},a.askPassword=function(t,n){return new Promise(function(e){var r=document.createElement("dialog");r.className="pw-dlg",r.setAttribute("aria-labelledby","pw-h"),r.innerHTML='<form method="dialog" class="pw-f"><h2 id="pw-h">'+c(o(t==="set"?"b3.pw.set":"b3.pw.open"))+"</h2>"+(n?'<p class="note bad" role="alert">'+c(n)+"</p>":"")+'<p class="soft">'+c(o(t==="set"?"b3.pw.why":"b3.pw.ask"))+'</p><label for="pw-1">'+c(o("b3.pw.pw"))+'</label><input id="pw-1" type="password" autocomplete="'+(t==="set"?"new-password":"current-password")+'" minlength="'+(t==="set"?8:1)+'" required dir="ltr">'+(t==="set"?'<label for="pw-2">'+c(o("b3.pw.again"))+'</label><input id="pw-2" type="password" autocomplete="new-password" required dir="ltr">':"")+'<label class="chk"><input type="checkbox" data-pw-show> '+c(o("b3.pw.show"))+"</label>"+(t==="set"?'<p class="note">'+c(o("b3.pw.warn"))+"</p>":"")+'<p class="note bad" data-pw-err hidden></p><div class="btns"><button class="btn primary" value="ok">'+c(o(t==="set"?"b3.pw.lock":"b3.pw.unlock"))+'</button><button class="btn" value="no" formnovalidate>'+c(o("b3.cancel"))+"</button></div></form>",document.body.appendChild(r);var i=r.querySelector("#pw-1"),s=r.querySelector("#pw-2"),d=r.querySelector("[data-pw-err]");r.querySelector("[data-pw-show]").addEventListener("change",function(u){[i,s].forEach(function(f){f&&(f.type=u.target.checked?"text":"password")})}),r.querySelector("form").addEventListener("submit",function(u){if(!(u.submitter&&u.submitter.value==="no")){if(t==="set"&&i.value.length<8){u.preventDefault(),d.textContent=o("b3.pw.short"),d.hidden=!1;return}if(t==="set"&&i.value!==s.value){u.preventDefault(),d.textContent=o("b3.pw.diff"),d.hidden=!1;return}}}),r.addEventListener("close",function(){var u=r.returnValue==="ok"?i.value:null;r.remove(),e(u)}),r.showModal?r.showModal():r.setAttribute("open",""),i.focus()})};function R(t,n){var e=a.el("a",{href:URL.createObjectURL(t),download:n});document.body.appendChild(e),e.click(),e.remove(),setTimeout(function(){URL.revokeObjectURL(e.href)},4e3)}a.saveFile=R,a.downloadLockedBackup=function(){return a.askPassword("set").then(function(t){return t?(a.toast(o("b3.pw.making")),a.backupData().then(function(n){return a.lockData(n,t)}).then(function(n){return R(new Blob([JSON.stringify(n)],{type:"application/json"}),"NSBiz backup locked "+a.today()+".nsbiz"),NSStore.meta("lastBackup",Date.now())}).then(function(){var n=a.$("#ns-remind");return n&&(n.hidden=!0),a.toast(o("b3.pw.saved")),!0})):!1})};var J=a.restoreFromFile;a.restoreFromFile=function(t){return t.text().then(function(n){var e;try{e=JSON.parse(n)}catch{e=null}if(!e||e.app!=="Nivesh Sahayak"||!e.box||!e.locked)return J(t);function r(i,s){return a.askPassword("open",s).then(function(d){if(d==null){var u=new Error(o("b3.pw.stopped"));throw u.quiet=!0,u}return a.unlockData(e,d).catch(function(){if(i>=3)throw new Error(o("b3.pw.wrong3"));return r(i+1,o("b3.pw.wrong"))})})}return r(1).then(function(i){if(!i||i.app!=="Nivesh Sahayak"||!i.data)throw new Error(o("bk.notours"));return NSStore.importAll(i.data,!1,{file:e&&e.name||""})}).then(function(i){return a.toast(i?o("bk.restored",{n:i}):o("bk.nothing")),i},function(i){throw a.toast(i.message||o("bk.unread"),i.quiet?"":"bad"),i})})};var M="nivesh-sahayak-sync.json",B="https://www.googleapis.com/auth/drive.file",_="https://www.googleapis.com",G=/^(my|app)\.niveshsahayak\.in$|^(localhost|127\.0\.0\.1)$/,m=null,F=0,q=null,S=null,D=null,l=a.gdrive={enabled:function(){return!!T.gdriveClient},here:function(){return l.enabled()&&G.test(location.hostname)},state:function(){return NSStore.meta("gdSync").then(function(t){return t||{}})},signedIn:function(){return!!m&&Date.now()<F}};function K(){return window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():a.loadJs("https://accounts.google.com/gsi/client")}l.signIn=function(){return K().then(function(){return new Promise(function(t,n){q=google.accounts.oauth2.initTokenClient({client_id:T.gdriveClient,scope:B,callback:function(e){e&&e.access_token&&google.accounts.oauth2.hasGrantedAllScopes(e,B)?(m=e.access_token,F=Date.now()+((+e.expires_in||3600)-120)*1e3,t(!0)):n(new Error(o("b3.gd.denied")))},error_callback:function(e){n(new Error(e&&e.type==="popup_closed"?o("b3.gd.closed"):o("b3.gd.nosign")))}}),q.requestAccessToken({prompt:""})})},function(){throw new Error(o("b3.gd.noload"))})};function E(t,n){return n=n||{},n.headers=Object.assign({Authorization:"Bearer "+m},n.headers||{}),fetch(_+t,n).then(function(e){if(e.status===401)throw m=null,new Error(o("b3.gd.again"));return e.ok?e:e.text().then(function(r){var i=new Error(o("b3.gd.fail",{code:e.status}));throw i.code=e.status,i.body=r,i})})}function V(t){var n=t.fileId?E("/drive/v3/files/"+t.fileId+"?fields=id,trashed").then(function(e){return e.json()}).then(function(e){return e.trashed?null:e.id},function(e){if(e.code===404)return null;throw e}):Promise.resolve(null);return n.then(function(e){if(e)return e;var r=encodeURIComponent("name='"+M+"' and trashed=false");return E("/drive/v3/files?q="+r+"&spaces=drive&orderBy=createdTime&pageSize=5&fields=files(id)").then(function(i){return i.json()}).then(function(i){return i.files&&i.files[0]?i.files[0].id:null})})}function Y(t,n){if(t)return E("/upload/drive/v3/files/"+t+"?uploadType=media&fields=id",{method:"PATCH",headers:{"Content-Type":"application/json"},body:n}).then(function(){return t});var e="ns"+Math.random().toString(36).slice(2),r={name:M,mimeType:"application/json",description:"Nivesh Sahayak data, kept in step by my.niveshsahayak.in. Please do not edit or rename."},i="--"+e+`\r
Content-Type: application/json; charset=UTF-8\r
\r
`+JSON.stringify(r)+`\r
--`+e+`\r
Content-Type: application/json\r
\r
`+n+`\r
--`+e+"--";return E("/upload/drive/v3/files?uploadType=multipart&fields=id",{method:"POST",headers:{"Content-Type":"multipart/related; boundary="+e},body:i}).then(function(s){return s.json()}).then(function(s){return s.id})}l.sync=function(){return S||(l.signedIn()?(S=Promise.all([l.state(),NSStore.exportAll()]).then(function(t){var n=t[0],e=t[1];return V(n).then(function(r){var i=r?E("/drive/v3/files/"+r+"?alt=media").then(function(s){return s.json()}):Promise.resolve(null);return i.then(function(s){if(s&&(s.app!=="Nivesh Sahayak"||s.kind!=="sync"))throw new Error(o("b3.gd.badfile"));var d=A(e,s?s.data:{},r&&r===n.fileId?n.seen:{});return Q(d).then(function(){var u=JSON.stringify({app:"Nivesh Sahayak",kind:"sync",version:1,saved:new Date().toISOString(),data:d.remote});return Y(r,u)}).then(function(u){return NSStore.meta("gdClash").then(function(f){var g=(d.clashes||[]).concat(f||[]).slice(0,50);return NSStore.meta("gdClash",g)}).then(function(){return NSStore.meta("gdSync",{on:!0,fileId:u,last:Date.now(),seen:d.seen})}).then(function(){return d})})})})}).then(function(t){return S=null,t.changed&&a.onRestore&&a.onRestore(),t},function(t){throw S=null,t}),S):Promise.reject(new Error(o("b3.gd.again"))))};function Q(t){var n=[];return Object.keys(t.local.del).forEach(function(e){t.local.del[e].forEach(function(r){n.push(function(){return NSStore.del(e,r)})})}),Object.keys(t.local.put).forEach(function(e){t.local.put[e].length&&(n.push(function(){return Promise.all(t.local.put[e].map(function(r){return NSStore.del(e,r.id)}))}),n.push(function(){var r={};return r[e]=t.local.put[e],NSStore.importAll(r,!1)}))}),n.reduce(function(e,r){return e.then(r)},Promise.resolve())}l.connect=function(){return l.signIn().then(l.sync).then(function(t){return H(),a.toast(o("b3.gd.done",{n:t.changed})),t})},l.syncNow=function(){return(l.signedIn()?Promise.resolve():l.signIn()).then(l.sync).then(function(t){return H(),a.toast(o("b3.gd.done",{n:t.changed})),t})},l.disconnect=function(){if(m&&window.google&&google.accounts)try{google.accounts.oauth2.revoke(m,function(){})}catch{}return m=null,clearInterval(D),l.state().then(function(t){return t.on=!1,NSStore.meta("gdSync",t)})};function H(){clearInterval(D),D=setInterval(function(){l.signedIn()&&l.sync().catch(function(){})},5*6e4)}document.addEventListener("visibilitychange",function(){document.visibilityState==="hidden"&&l.signedIn()&&l.sync().catch(function(){})});function U(t){return t?new Date(t).toLocaleString("en-IN"):o("md.never")}a.gdriveCard=function(t){if(l.enabled()){var n=a.el("div",{class:"card gd-card","data-gd":""});if(t.appendChild(n),!l.here()){n.innerHTML="<h3>"+c(o("b3.gd.t"))+'</h3><p class="note">'+o("b3.gd.there",{link:'<a href="https://my.niveshsahayak.in/#backup" target="_blank" rel="noopener">my.niveshsahayak.in</a>'})+"</p>";return}Promise.all([l.state(),NSStore.meta("gdClash")]).then(function(e){var r=e[0],i=e[1]||[];n.innerHTML="<h3>"+c(o("b3.gd.t"))+'</h3><p class="note">'+c(o("b3.gd.p"))+"</p>"+(r.on?"<p>"+c(o("b3.gd.last"))+" <b>"+c(U(r.last))+'</b></p><div class="btns"><button type="button" class="btn primary" data-gd-act="sync">'+c(o("b3.gd.now"))+'</button><button type="button" class="btn" data-gd-act="off">'+c(o("b3.gd.off"))+"</button></div>":'<div class="btns"><button type="button" class="btn primary" data-gd-act="on">'+c(o("b3.gd.on"))+"</button></div>")+'<p class="soft" data-gd-msg aria-live="polite"></p>'+(i.length?'<details class="gd-cl"><summary>'+c(o("b3.gd.clash",{n:i.length}))+'</summary><p class="soft">'+c(o("b3.gd.clashp"))+"</p><ul>"+i.map(function(u,f){var g=u.rec||{},k=g.no||g.name||g.desc||g.id;return"<li><span>"+c(o("b3.gd.st."+u.store)||u.store)+": <b>"+c(k)+"</b> <small>"+c(U(g.updated))+'</small></span><button type="button" class="btn sm" data-gd-use="'+f+'">'+c(o("b3.gd.use"))+'</button><button type="button" class="btn sm" data-gd-drop="'+f+'">'+c(o("b3.gd.drop"))+"</button></li>"}).join("")+"</ul></details>":"");var s=a.$("[data-gd-msg]",n);function d(u){return s.textContent=o("b3.gd.busy"),u.then(function(){a.gdriveRefresh(n)},function(f){s.textContent=f.message||String(f)})}n.addEventListener("click",function(u){var f=u.target.closest("[data-gd-act],[data-gd-use],[data-gd-drop]");if(f){var g=f.getAttribute("data-gd-act");if(g==="on")d(l.connect());else if(g==="sync")d(l.syncNow());else if(g==="off"&&a.okSync(o("b3.gd.offc")))d(l.disconnect());else if(f.hasAttribute("data-gd-use")||f.hasAttribute("data-gd-drop")){var k=+(f.getAttribute("data-gd-use")||f.getAttribute("data-gd-drop")),N=i[k],p=f.hasAttribute("data-gd-use")?NSStore.put(N.store,Object.assign({},N.rec)):Promise.resolve();d(p.then(function(){return i.splice(k,1),NSStore.meta("gdClash",i)}).then(function(){f.hasAttribute("data-gd-use")&&a.onRestore&&a.onRestore()}))}}})})}},a.gdriveRefresh=function(t){var n=t.parentNode;t.remove(),a.gdriveCard(n)},a.loadLazy=function(t){var n=T.lazy||{};return t.reduce(function(e,r){return e.then(function(){if(!n[r])throw new Error("missing "+r);return a.loadJs(n[r])})},Promise.resolve())},a.openAccountant=function(){var t=[];return window.NSBooks||t.push("books.js"),a.xlsx||t.push("xlsx.js"),a.tally||t.push("tally.js"),a.acct||t.push("acct.js"),a.loadLazy(t).then(function(){a.acct.open()},function(){a.toast(o("b3.ac.noload"),"bad")})},a.openCAShareLazy=function(){var t=[];return window.NSBooks||t.push("books.js"),window.NSCAshare||t.push("cashare.js"),window.NSCAUI||t.push("caui.js"),a.loadLazy(t).then(function(){a.openCAShare()},function(){a.toast(o("b3.ac.noload"),"bad")})};function $(t,n){var e=a.el("div",{class:"b3-extra"});e.innerHTML="<h3>"+c(o("b3.pw.t"))+'</h3><p class="note">'+c(o("b3.pw.p"))+'</p><div class="btns"><button type="button" class="btn" data-act="backup-lock">'+c(o("b3.pw.b"))+"</button></div><h3>"+c(o("b3.ac.t"))+'</h3><p class="note">'+c(o("b3.ac.p"))+'</p><div class="btns"><button type="button" class="btn" data-act="acct">'+c(o("b3.ac.b"))+'</button> <button type="button" class="btn" data-act="cashare">'+c(o("ca.mk"))+"</button></div>",n&&(e.className+=" card"),t.appendChild(e),a.gdriveCard(t)}function W(t){var n=a.$('[data-md-pane="bk"]',t),e=a.$('[data-md-pane="ac"]',t);if(!n||!e||!a.mdRow){$(t,!1);return}n.insertAdjacentHTML("beforeend",a.mdRow(o("b3.pw.t"),"",o("b3.pw.p"),'<button type="button" class="btn sm" data-act="backup-lock">'+c(o("b3.pw.b"))+"</button>")),e.insertAdjacentHTML("beforeend",a.mdRow(o("b3.ac.t"),"",o("b3.ac.p"),'<button type="button" class="btn sm primary" data-act="acct">'+c(o("b3.ac.b"))+'</button> <button type="button" class="btn sm" data-act="cashare">'+c(o("ca.mk"))+"</button>")),a.gdriveCard(a.$('[data-md-pane="af"]',t)||n)}a.mdExt=(a.mdExt||[]).concat([W]),a.hubBackupExt=(a.hubBackupExt||[]).concat([function(t){var n=a.$("[data-backup-ext]",t)||t;$(n,!0)}]),document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("[data-act]");if(n){var e=n.getAttribute("data-act");e==="backup-lock"?a.downloadLockedBackup().then(function(r){r&&a.$("#ns-mydata[open]")&&a.openMyData()}).catch(function(){a.toast(o("b3.pw.fail"),"bad")}):e==="acct"?a.openAccountant():e==="cashare"&&a.openCAShareLazy()}})})(typeof window<"u"?window:globalThis);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* help.js */
try{(function(){"use strict";var a=window.NS;if(!a)return;var o={"lg.biz":"hp.biz","lg.details":"hp.details","lg.billto":"hp.billto","lg.qto":"hp.billto","lg.custto":"hp.billto","lg.issuedto":"hp.billto","lg.vendor":"hp.vendor","lg.supplier":"hp.supplier","lg.consignee":"hp.consignee","lg.items":"hp.items","lg.notes":"hp.notes","lg.einv":"hp.einv","lg.exp":"hp.exp","s.lg.from":"hp.s.from","s.lg.pay":"hp.s.pay","s.lg.to":"hp.s.to","s.lg.lines":"hp.s.lines","s.lg.tdsrcm":"hp.s.tdsrcm","s.lg.sign":"hp.s.sign","s.lg.tenant":"hp.s.tenant","s.lg.landlord":"hp.s.landlord","s.lg.rent":"hp.s.rent","s.lg.emp":"hp.s.emp","s.lg.employer":"hp.s.employer","s.lg.att":"hp.s.att","s.lg.earn":"hp.s.earn","s.lg.ded":"hp.s.ded","s.lg.entries":"hp.s.entries","app.home":"hp.a.home","app.sales":"hp.a.sales","app.buy":"hp.a.buy","app.money":"hp.a.money","app.dues":"hp.a.dues","app.parties":"hp.a.parties","app.cash":"hp.a.cash","app.khata":"hp.a.khata","app.preg":"hp.a.preg","app.ebook":"hp.a.ebook","app.chq":"hp.a.chq","app.books":"hp.a.books","my.t.biz":"hp.m.biz","my.t.party":"hp.m.party","my.t.item":"hp.m.item","my.t.doc":"hp.m.doc","my.t.settings":"hp.m.settings","hub.backup":"hp.m.backup","b3.pw.t":"hp.lock","b3.ac.t":"hp.acct","b3.gd.t":"hp.gdrive"},b="main legend, main h2, main h3, dialog h2, dialog h3",p=null,f=0;function v(t){return t.replace(/[.*+?^$()|[\]\\]/g,"\\$&").replace(/\\?\{\w+\\?\}|\{\w+\}/g,".+")}function y(){p=Object.keys(o).map(function(t){var e=a.t(t);return e&&e!==t?[new RegExp("^"+v(e)+"$","i"),o[t]]:null}).filter(Boolean)}function x(t){var e=t.firstChild,n=e&&e.nodeType===3&&e.textContent.trim()?e.textContent:t.textContent;return n.replace(/\s+/g," ").trim()}function h(){p||y(),a.$$(b).forEach(function(t){if(!(t.hasAttribute("data-hp")||t.closest(".hp-tip,.prose,.ft,.hd,.sheet,.paper"))){for(var e=x(t),n=null,r=0;r<p.length&&!n;r++)p[r][0].test(e)&&(n=p[r][1]);if(t.setAttribute("data-hp",n||""),!!n){var g="hp-"+ ++f,i=a.el("button",{type:"button",class:"hp-q","aria-expanded":"false","aria-controls":g,"aria-label":a.t("hp.btn",{what:e}),title:a.t("hp.btn",{what:e})},"?"),s=a.el("p",{id:g,class:"hp-tip",hidden:""});s.textContent=a.t(n),t.appendChild(i),t.tagName,t.parentNode.insertBefore(s,t.nextSibling),i.addEventListener("click",function(c){c.preventDefault(),c.stopPropagation();var m=s.hidden;s.hidden=!m,i.setAttribute("aria-expanded",m?"true":"false")})}}})}var l;function d(){clearTimeout(l),l=setTimeout(h,120)}function u(){h(),new MutationObserver(function(t){for(var e=0;e<t.length;e++)if(t[e].addedNodes.length){d();return}}).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("ns-lang",function(){p=null,a.$$("[data-hp]").forEach(function(t){t.removeAttribute("data-hp");var e=a.$(".hp-q",t);if(e){var n=document.getElementById(e.getAttribute("aria-controls"));n&&n.remove(),e.remove()}}),d()})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",u):u()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* gstcore.js */
try{(function(h){"use strict";function f(t){var n=parseFloat(String(t??"").replace(/,/g,""));return isFinite(n)?n:0}function c(t){return Math.round((+t+Number.EPSILON)*100)/100}function m(t){return/^\d{4}-\d{2}-\d{2}$/.test(String(t||""))}function y(t,n){var a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+(+n||0)),a.toISOString().slice(0,10)}var O=["taxable","nil","exempt","nongst"],x=["ok","blocked","ineligible"],p={from:"2025-09-22",old:[12,28],note:"Notification 9/2025-CT(Rate): 5/18/40 from 22 Sep 2025"};function g(t){var n=t&&t.tax,a=n&&Array.isArray(n.hist)?n.hist.filter(function(r){return r&&r.rate!==""&&r.rate!=null&&isFinite(+r.rate)}):[];return a=a.map(function(r){return{from:m(r.from)?r.from:"",rate:+r.rate}}),!a.length&&t&&t.gst!==""&&t.gst!=null&&isFinite(+t.gst)&&(a=[{from:"",rate:+t.gst}]),a.sort(function(r,e){return r.from.localeCompare(e.from)})}function S(t){var n=t&&t.tax&&t.tax.kind;return O.indexOf(n)>=0?n:"taxable"}function A(t){var n=t&&t.tax&&t.tax.itc;return x.indexOf(n)>=0?n:"ok"}function d(t,n){var a=g(t),r=String(n||""),e=null;a.forEach(function(o){(!o.from||o.from<=r)&&(e=o)}),!e&&a.length&&(e=a[0]);var i=S(t),u=e?e.rate:null;return i!=="taxable"&&(u=0),{rate:u,tk:i,itc:A(t),rcm:!!(t&&t.tax&&t.tax.rcm),from:e?e.from:""}}function Z(t,n,a,r){var e=JSON.parse(JSON.stringify(t||{})),i=g(e).filter(function(o){return o.from!==(n||"")});i.push({from:m(n)?n:"",rate:+a}),e.tax=Object.assign({},e.tax||{},{hist:i.sort(function(o,l){return o.from.localeCompare(l.from)})});var u=d(e,r||"9999-12-31");return u.rate!=null&&(e.gst=u.rate),e}function z(t,n){var a=n||p.from;return(t||[]).filter(function(r){if(!r||r.inactive||S(r)!=="taxable")return!1;var e=d(r,a).rate;return p.old.indexOf(+e)>=0&&!g(r).some(function(i){return i.from&&i.from>=p.from})}).map(function(r){return{item:r,rate:d(r,a).rate,hsn:r.hsn||""}})}function D(t,n,a){var r={},e=0;return(n||[]).forEach(function(i){i&&i.desc&&(r[String(i.desc).trim().toLowerCase()]=i)}),(t||[]).forEach(function(i){var u=i&&r[String(i.desc||"").trim().toLowerCase()];if(!(!u||!g(u).some(function(l){return l.from}))){var o=d(u,a);o.rate==null||+i.gst===o.rate&&(i.tk||"taxable")===o.tk||(i.gst=o.rate,o.tk!=="taxable"?i.tk=o.tk:delete i.tk,e++)}}),e}function M(t,n,a,r){var e=d(n,a);return e.rate!=null&&(t.gst=e.rate),e.tk!=="taxable"?t.tk=e.tk:delete t.tk,r&&e.itc!=="ok"?t.itc=e.itc:r&&delete t.itc,e}function q(t,n){var a={nil:0,exempt:0,nongst:0};return(t&&t.items||[]).forEach(function(r){var e=r.qty===""||r.qty==null?1:f(r.qty),i=f(r.rate);if(!(!r.desc&&!i)){var u=c(e*i-e*i*f(r.disc)/100),o=O.indexOf(r.tk)>0?r.tk:f(r.gst)?"":n||"nil";o&&a[o]!=null&&(a[o]=c(a[o]+u))}}),a}function P(t,n){var a=t&&t.itc||n&&typeof n.itc=="string"&&n.itc||"ok";return x.indexOf(a)>=0?a:"ok"}function U(t){if(!m(t))return"";var n=+t.slice(0,4),a=+t.slice(5,7);return(a>=4?n+1:n)+"-11-30"}function $(t,n,a){if(t&&/^\d{4}-\d{2}$/.test(t.itcPeriod||""))return t.itcPeriod;var r="";return Object.keys(n||{}).forEach(function(e){var i=e.lastIndexOf("|");if(!(i<0||e.slice(0,i)!==a)){var u=e.slice(i+1),o=n[e];o&&Array.isArray(o.ok)&&o.ok.indexOf(t.id)>=0&&(!r||u<r)&&(r=u)}}),r}function B(t,n,a){return(a||[]).every(function(r){return!!(t&&t[n+"|"+r])})}function G(t,n){for(var a=[],r=t.slice(0,7);r<=n.slice(0,7)&&a.length<24;){a.push(r);var e=+r.slice(0,4),i=+r.slice(5,7)+1;i>12&&(i=1,e++),r=e+"-"+(i<10?"0":"")+i}return a}function R(t,n){return c((t.by||[]).reduce(function(a,r){return a+((r.date||"")<=n?f(r.amt):0)},0))}function J(t,n,a){var r={rev:{igst:0,cgst:0,sgst:0},back:{igst:0,cgst:0,sgst:0},rows:[]};return(t||[]).forEach(function(e){if(!(e.side!=="pay"||!m(e.date)||!(e.total>0))){var i=n(e.id);if(!(!i||!(f(i.igst)+f(i.cgst)+f(i.sgst)>0))){var u=y(e.date,181),o=y(e.date,180);if(!(u>a.to)){var l=c(e.total-R(e,o));if(l>.004){var F=Math.min(1,l/e.total),L=["igst","cgst","sgst"];if(u>=a.from){var k={};L.forEach(function(s){k[s]=c(f(i[s])*F),r.rev[s]=c(r.rev[s]+k[s])}),r.rows.push({id:e.id,no:e.no,party:e.party,date:e.date,day181:u,unpaid:l,total:e.total,rev:k})}var v=c((e.by||[]).reduce(function(s,I){var w=I.date||"";return s+(w>=u&&w>=a.from&&w<=a.to?f(I.amt):0)},0));if(v=Math.min(v,l),v>.004){var C={};L.forEach(function(s){C[s]=c(f(i[s])*v/e.total),r.back[s]=c(r.back[s]+C[s])}),r.rows.push({id:e.id,no:e.no,party:e.party,date:e.date,day181:u,unpaid:l,total:e.total,paid:v,back:C})}}}}}}),r}function b(t,n,a){var r={igst:0,cgst:0,sgst:0,share:0};return n=f(n),a=f(a),!(n>0)||!(a>0)||(r.share=Math.min(1,n/a),["igst","cgst","sgst"].forEach(function(e){r[e]=c(Math.max(0,f(t&&t[e]))*r.share)})),r}var T=["regular","comp","unreg","sez","uin","overseas","eco"];function N(t){if(!t)return"unreg";if(T.indexOf(t.reg)>=0)return t.reg;var n=String(t.gst&&t.gst.type||"").toLowerCase(),a=String(t.gstin||"").toUpperCase();return/composition/.test(n)?"comp":/sez/.test(n)?"sez":/un body|embassy|uin|united nations/.test(n)?"uin":/non.?resident|oidar/.test(n)?"overseas":/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/.test(a)?"regular":"unreg"}function j(t){var n=String(t||"").toUpperCase().charAt(3);return n==="P"?"ind":n==="H"?"huf":n==="C"?"co":n==="F"?"firm":/^[ABTGLJ]$/.test(n)?"other":""}var E={num:f,r2:c,TK:O,ITC:x,REG:T,GST2:p,hist:g,kindOf:S,itcOf:A,itemRate:d,addRate:Z,gst2List:z,relines:D,fillLine:M,zeroSplit:q,lineItc:P,deadline164:U,claimPeriod:$,has2b:B,monthsOf:G,rule37:J,rule42:b,paidBy:R,partyReg:N,deducteeOf:j,addDays:y};typeof module<"u"&&module.exports?module.exports=E:(h.NSGst=E,h.NS&&(h.NS.itemRate=d,h.NS.partyReg=N))})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* sbkit.js */
try{/* NSB: small shared kit of the stock and books sites (stock., barcode., bank-reco., profit-loss.).
   Loads the data home once per screen, picks the business (same choice as NSBiz), names saved
   documents, draws the period bar, opens a form dialog, prints or shares one sheet. Screen words: NS.t('sb.*'). */
(function () {
  'use strict';
  var $ = NS.$, $$ = NS.$$, esc = NS.esc, key = function (s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); };
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var TOOLS = (window.NS_CFG && NS_CFG.tools) || [];
  var C = { biz: [], party: [], item: [], doc: [] }, CFG = {}, BIZ = null, BANKS = {};

  function t(k, v) { return NS.t(k, v); }
  function load() {
    return Promise.all(['biz', 'party', 'item', 'doc'].map(function (s) { return NSStore.list(s); }).concat([NSStore.meta('settings'), NSStore.meta('banks')])).then(function (r) {
      C = { biz: r[0], party: r[1], item: r[2], doc: r[3] }; CFG = r[4] || {}; BANKS = r[5] || {};
      NS.bizCache = C.biz;
      if (NS.cfgSplit(CFG, C.biz)) NSStore.meta('settings', CFG).catch(function () {});   /* settings per business: one-time copy */
      var RAW = CFG;
      var want = NS.curBiz();
      BIZ = C.biz.filter(function (b) { return b.id === want; })[0] || C.biz.filter(function (b) { return b.id === CFG.defBiz; })[0] || C.biz[0] || null;
      if (!BIZ) {   /* no business master yet: the seller of the newest document */
        var d = C.doc.slice().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); }).filter(function (d) { return d.seller && d.seller.name; })[0];
        if (d) BIZ = Object.assign({ id: '', name: d.seller.name }, d.seller);
      }
      CFG = NS.cfgFor(RAW, BIZ, C.biz);   /* the settings of the business this page works in */
      if (window.NSStock && NSStock.valuation) NSStock.valuation(CFG.stockValue);   /* FIFO or weighted average, My data › Settings */
      if (window.NSBooks && NSBooks.setBanks) NSBooks.setBanks(banks());   /* several banks: their names in reports */
      return C;
    });
  }
  function bizName() { return BIZ ? BIZ.name : ''; }
  /* the business's bank accounts (default bank first; meta 'banks', ERP masters step 3) */
  function banks() { return window.NSBooks && NSBooks.bankList ? NSBooks.bankList(BIZ, BANKS, t('app.bankdef')) : []; }
  function mine() { var b = key(bizName()); return C.doc.filter(function (d) { return key(d.seller && d.seller.name) === b; }); }
  function sellerCopy() { var s = JSON.parse(JSON.stringify(BIZ || {})); delete s.id; delete s.created; delete s.updated; return s; }
  function bizBar() {
    if (C.biz.length < 2) return '';
    return '<div class="bizbar"><label for="sb-biz">' + esc(t('sb.biz')) + '</label><select id="sb-biz" data-sb-biz>' + C.biz.map(function (b) {
      return '<option value="' + esc(b.id) + '"' + (BIZ && b.id === BIZ.id ? ' selected' : '') + '>' + esc(b.name) + '</option>'; }).join('') + '</select></div>';
  }
  function wireBiz(root, again) {
    var s = $('[data-sb-biz]', root);
    if (s) s.addEventListener('change', function () { NS.setCurBiz(s.value); again(); });
  }
  function toolUrl(site) { var x = TOOLS.filter(function (x) { return x[0] === site; })[0]; if (!x) return 'https://' + site + '.niveshsahayak.in/'; return LOCAL ? 'http://localhost:' + x[4] + '/' : 'https://' + x[1] + '/'; }
  function myUrl(h) { return (LOCAL ? 'http://localhost:8862/' : 'https://my.niveshsahayak.in/') + (h || ''); }
  function noBiz() {
    return '<div class="card"><h2>' + esc(t('sb.nobiz')) + '</h2><p>' + esc(t('sb.nobizp')) + '</p><p><a class="btn primary" href="' + myUrl('#biz/new') + '">' + esc(t('sb.addbiz')) + '</a></p></div>';
  }

  /* the name of any saved record, in the screen language */
  var NAMES = { invoice: 'sb.d.inv', cashmemo: 'sb.d.cm', self: 'sb.d.self', receipt: 'sb.d.rcpt', exp: 'sb.d.exp', ob: 'sb.d.ob' };
  function docName(d) {
    var ty = d.type || 'invoice';
    if (ty === 'note') return t(d.kind === 'debit' ? 'sb.d.dn' : 'sb.d.cn');
    if (ty === 'pbill') return t(d.kind === 'return' ? 'sb.d.pret' : 'sb.d.pbill');
    if (ty === 'voucher') return t('sb.d.vch');
    if (ty === 'stk') return t(d.kind === 'open' ? 'sb.d.open' : d.kind === 'phys' ? 'sb.d.phys' : d.kind === 'rejin' ? 'sb.d.rejin' : 'sb.d.adj');   /* ERP round 1: physical stock, goods back on a challan */
    return NAMES[ty] ? t(NAMES[ty]) : ty;
  }
  /* the same in English, for printed sheets */
  var EN_NAMES = { invoice: 'Invoice', cashmemo: 'Cash memo', self: 'Self invoice', receipt: 'Receipt', exp: 'Expense', ob: 'Opening balance', voucher: 'Payment' };
  function enName(d) {
    var ty = d.type || 'invoice';
    if (ty === 'note') return d.kind === 'debit' ? 'Debit note' : 'Credit note';
    if (ty === 'pbill') return d.kind === 'return' ? 'Purchase return' : 'Purchase bill';
    if (ty === 'stk') return d.kind === 'open' ? 'Opening stock' : 'Stock adjustment';
    return EN_NAMES[ty] || ty;
  }

  /* period: this financial year to today by default; kept per site in this browser */
  function fyStart(iso) { return NS.fy(iso).slice(0, 4) + '-04-01'; }
  /* the stock and profit-loss screens use the one working period of every report (core.js NS.period, ERP review R-3) */
  function shared(site) { return (site === 'stock' || site === 'profit-loss') && NS.period; }
  var onPer = null;
  window.addEventListener('storage', function (e) { if (e.key === 'ns-period' && onPer) onPer(); });   /* the App changed it: a stock screen kept open follows */
  function period(site) {
    if (shared(site)) { var q = NS.period(); return { from: q.from, to: q.to }; }
    var p = {}; try { p = JSON.parse(localStorage.getItem('ns-' + site + '-period') || '{}'); } catch (e) {}
    return { from: p.from || fyStart(NS.today()), to: p.to || NS.today() };
  }
  function periodBar(site, extra) {
    var p = period(site);
    return '<div class="sb-period"><div class="f"><label for="sb-from">' + esc(t('sb.from')) + '</label><input type="date" id="sb-from" value="' + esc(p.from) + '"></div>' +
      '<div class="f"><label for="sb-to">' + esc(t('sb.to')) + '</label><input type="date" id="sb-to" value="' + esc(p.to) + '"></div>' +
      '<button type="button" class="btn sm" data-sb-fy>' + esc(t('sb.thisfy')) + '</button>' + (extra || '') + '</div>';
  }
  function wirePeriod(root, site, again) {
    if (shared(site)) onPer = again;
    function set(f, to) { if (shared(site)) NS.periodSet(f, to); else try { localStorage.setItem('ns-' + site + '-period', JSON.stringify({ from: f, to: to })); } catch (e) {} again(); }
    var f = $('#sb-from', root), to = $('#sb-to', root), fy = $('[data-sb-fy]', root);
    if (f) f.addEventListener('change', function () { set(f.value, to.value); });
    if (to) to.addEventListener('change', function () { set(f.value, to.value); });
    if (fy) fy.addEventListener('click', function () { set(fyStart(NS.today()), NS.today()); });
  }

  /* one form dialog for the whole site: <dialog id="sb-form"> with a title and a <form> */
  function dialog(title, html) {
    var dlg = $('#sb-form');
    $('[data-form-title]', dlg).textContent = title;
    var form = $('form', dlg);
    form.innerHTML = html;
    if (!dlg.open) dlg.showModal();
    NS.applyLang(form);
    var first = $('input:not([type=hidden]),select', form); if (first) first.focus();
    return form;
  }
  function closeDialog() { var dlg = $('#sb-form'); if (dlg.open) dlg.close(); }

  /* print one sheet (the page's print CSS shows only .stsheet), or share it as a PDF */
  function printSheet() { window.print(); }
  function shareSheet(node, name, text) { return NS.sharePdf([node], name, 'a4', name, text || name); }
  function csv(name, rows) {
    var cell = function (v) { v = v == null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var blob = new Blob(['﻿' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }
  function modeLine() { var m = $('[data-mode]'); if (m) m.textContent = t(NSStore.mode() === 'vault' ? 'sb.vault' : 'sb.local'); }
  function focusH2(pane) { var h2 = $('h2', pane); if (h2) { h2.tabIndex = -1; h2.focus({ preventScroll: true }); } }
  function navMark(cur) { $$('[data-sec]').forEach(function (b) { b.setAttribute('aria-current', b.getAttribute('data-sec') === cur ? 'page' : 'false'); }); }

  window.NSB = { t: t, key: key, load: load, banks: banks, data: function () { return C; }, cfg: function () { return CFG; }, biz: function () { return BIZ; }, bizName: bizName, mine: mine, sellerCopy: sellerCopy,
    bizBar: bizBar, wireBiz: wireBiz, noBiz: noBiz, toolUrl: toolUrl, myUrl: myUrl, docName: docName, enName: enName, fyStart: fyStart, period: period, periodBar: periodBar,
    wirePeriod: wirePeriod, dialog: dialog, closeDialog: closeDialog, printSheet: printSheet, shareSheet: shareSheet, csv: csv, modeLine: modeLine, focusH2: focusH2, navMark: navMark, LOCAL: LOCAL };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* books.js */
try{(function(Ee){"use strict";function f(t){var e=parseFloat(String(t??"").replace(/,/g,""));return isFinite(e)?e:0}function c(t){return Math.round((+t+Number.EPSILON)*100)/100}function x(t){return String(t||"").trim().toLowerCase().replace(/\s+/g," ")}var gt={"04":1,26:1,31:1,35:1,38:1},xe={upi:1,cheque:1,bank:1,card:1,dd:1,other:1};function N(t){return t==="bank"||String(t||"").indexOf("bank:")===0}function tt(t){var e=x(t);return e?"bank:"+e:"bank"}function Z(t){return t&&N(t.bacct)?t.bacct:"bank"}function C(t,e){return xe[t]?N(e)?e:"bank":"cash"}var H={};function Se(t){H={},(t||[]).forEach(function(e){e&&N(e.k)&&String(e.name||"").trim()&&(H[e.k]=String(e.name).trim())})}function je(t){return H[t]&&(t!=="bank"||Object.keys(H).length>1)?H[t]:t==="bank"?"Bank":"Bank: "+String(t).slice(5).replace(/(^|\s)\S/g,function(e){return e.toUpperCase()})}function we(t,e,n){if(!t)return[];var i=[{k:"bank",def:1,name:String(t.bankName||"").trim()||n||"Bank",acc:t.bankAcc||"",ifsc:t.bankIfsc||"",branch:t.bankBranch||""}];return(t.id&&e&&e[t.id]||[]).forEach(function(r){r&&String(r.name||"").trim()&&tt(r.name)!=="bank"&&!i.some(function(a){return a.k===tt(r.name)})&&i.push(Object.assign({},r,{k:tt(r.name)}))}),i}function V(t,e,n){return e==="cash"?"cash":N(e)?e==="bank"?Z(t):e:n==="cash"?"cash":Z(t)}function Oe(t){var e=V(t,t.from,"cash"),n=V(t,t.to,"bank");return e==="cash"?"dep":n==="cash"?"wd":"xfer"}function et(t){return!!(t.chq&&t.chq.st==="bounce"&&t.mode==="cheque")}function L(t,e){return t.mode==="cheque"&&t.chq&&t.chq.st&&t.chq.st!=="ok"?e?"chq-out":"chq-in":C(t.mode,t.bacct)}function rt(t){return!!t&&(t.type==="expinv"||t.type==="exp"&&Array.isArray(t.items)&&!!t.seller&&!t.app)}var Ae={expwp:"EXPWP",expwop:"EXPWOP",sezwp:"SEZWP",sezwop:"SEZWOP"};function Me(t){if(!rt(t))return t;var e=Object.assign({},t,{type:"invoice",kind:"tax",expKind:t.kind});return e.einv=Object.assign({},t.einv||{},{sup:t.einv&&t.einv.sup&&t.einv.sup!=="B2B"?t.einv.sup:Ae[t.kind]||"EXPWOP"}),/^exp/.test(t.kind||"exp")&&!e.pos&&(e.pos="96"),e}function vt(t,e){return!t.type||/^(invoice|cashmemo|note)$/.test(t.type)||t.status==="paid"||t.paidBy?0:t.paid==="paid"||t.status2==="paid"?c(e):c(Math.min(f(t.adv),e))}function T(t){var e=t.kind==="supply"||t.kind==="plain"||t.withGst===!1||t.type==="pbill"&&t.noGst,n=t.type==="pbill",i=n?t.buyer&&t.buyer.state:t.seller&&t.seller.state,r=n?t.seller&&t.seller.state:t.pos||t.buyer&&t.buyer.state||i;i=i||r;var a=(!i||!r||i===r||t.type==="hotel")&&!rt(t),s={taxable:0,cgst:0,sgst:0,igst:0};(t.items||[]).forEach(function(l){var g=l.qty===""||l.qty==null?1:f(l.qty),v=f(l.rate);if(!(!l.desc&&!v)){var m=c(g*v-g*v*f(l.disc)/100),k=e?0:c(m*f(l.gst)/100);a&&(k=c(c(k/2)*2)),s.taxable+=m,a?(s.cgst+=k/2,s.sgst+=k/2):s.igst+=k}});var o=Wt(t);(t.charges||[]).forEach(function(l){var g=c(f(l.amt));if(g){var v=e?0:c(g*(l.gst===""||l.gst==null||l.gst==="main"?o:f(l.gst))/100);a&&(v=c(c(v/2)*2)),s.taxable+=g,a?(s.cgst+=v/2,s.sgst+=v/2):s.igst+=v}}),s.taxable=c(s.taxable),s.cgst=c(s.cgst),s.sgst=c(s.sgst),s.igst=c(s.igst),s.tcs=t.tcs&&t.tcs.on?c((t.tcs.base==="taxable"?s.taxable:s.taxable+s.cgst+s.sgst+s.igst)*Nt(t)/100):0;var p=c(s.taxable+s.cgst+s.sgst+s.igst+s.tcs);return s.total=t.total!=null&&t.total!==""?f(t.total):p,s.round=c(s.total-p),s.ut=!n&&gt[i]&&a,s}function mt(t){return/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(String(t||"").toUpperCase())}function Rt(t){var e=t.tcs||{},n=String(t.buyer&&t.buyer.gstin||"").toUpperCase();return mt(e.pan)?String(e.pan).toUpperCase():mt(n.slice(2,12))?n.slice(2,12):""}function Nt(t){var e=t.tcs||{},n=f(e.rate);return!e.on||!n?0:Rt(t)||e.nopanOk?n:Math.min(20,Math.max(2*n,5))}function Wt(t){var e=-1,n=0;return(t.items||[]).forEach(function(i){var r=i.qty===""||i.qty==null?1:f(i.qty),a=r*f(i.rate)*(1-f(i.disc)/100);(i.desc||f(i.rate))&&a>e&&(e=a,n=f(i.gst))}),n}function Be(t){var e=-1,n=null;return(t.items||[]).forEach(function(i){var r=i.qty===""||i.qty==null?1:f(i.qty),a=r*f(i.rate)*(1-f(i.disc)/100);(i.desc||f(i.rate))&&a>e&&(e=a,n=i)}),(t.charges||[]).filter(function(i){return f(i.amt)}).map(function(i){var r=!(i.gst===""||i.gst==null||i.gst==="main");return{desc:i.name||"Charges",hsn:r?i.hsn||"":n&&n.hsn||"",qty:1,unit:n&&n.unit||"",rate:f(i.amt),disc:"",gst:r?f(i.gst):n?f(n.gst):0,charge:1}})}function M(t){return String(t.buyer&&t.buyer.name||"").trim()}function qe(t){return x(t.seller&&t.seller.name)}function D(t){if(et(t)||t.cancelled)return"";switch(t.type||"invoice"){case"invoice":case"cashmemo":case"pharma":case"jewel":case"garment":return"sale";case"resto":return t.status==="open"?"":"sale";case"lr":return"sale";case"visit":case"svc":return f(t.total)?"sale":"";case"fee":return"sale";case"rentb":return t.print==="bill"?"sale":"";case"hotel":return t.print==="bill"&&t.stay!=="cancel"?"sale":"";case"tsh":return"sale";case"gjob":return t.print==="bill"?"sale":"";case"job":return t.print==="bill"?"sale":"";case"rabill":return"sale";case"note":return t.side==="purchase"?t.kind==="debit"?"pret":"buy":t.kind==="debit"?"sdeb":"sret";case"receipt":return t.kind==="ref"?"refund":"in";case"voucher":return t.forBill?"out":"outexp";case"self":return"buy";case"pbill":return t.kind==="return"?"pret":"buy";case"expinv":return"sale";case"exp":return rt(t)?"sale":"exp";case"ob":return"ob";case"contra":return"contra";case"jv":return"jv";case"fa":return t.kind==="sale"?"fasale":"fabuy";case"don":return"oinc";case"oinc":return"oinc";case"taxpay":return"taxpay";case"gstset":return"gstset";case"wo":return"wo";case"pdd":return"pdd";case"advadj":return"advadj";case"salary":return t.acct?"sal":"";case"salpay":return"salpay";case"rent":return t.acct?"rentin":"";case"pettyl":return"pettyl";case"sadv":return"sadv";case"loan":return t.recv?"loan":"";case"emi":return"emi";case"stk":return t.kind==="adj"&&t.val?"stkadj":""}return""}var Ut={invoice:1,cashmemo:1,pharma:1,jewel:1,garment:1,expinv:1,exp:1,resto:1,gjob:1,job:1};function Te(t){if(!t)return"";var e=t.type||"invoice";if(e==="challan")return t.kind==="sale"||t.kind==="approval"||!t.kind?"dn":t.kind==="transfer"?String(t.toGd||"").trim()?"dnmove":"":t.kind==="job"?"dnjob":"";var n=D(t);return n==="sale"?Ut[e]?"sale":"":e==="pbill"?t.kind==="return"?"pret":"buy":e==="self"?"buy":e==="note"&&t.reason==="ret"?n==="pret"?"pret":n==="sret"?"sret":"":""}var ht={damage:"exp:loss by damage",expired:"exp:loss by damage",lost:"exp:loss by theft",short:"exp:stock shortage",own:"drw:drawings",sample:"exp:free samples",gift:"exp:gifts and free goods"};function Gt(t){var e=[];return(t&&t.lines||[]).forEach(function(n){var i=ht[n.reason];if(i){var r=c(f(n.value));r>0&&e.push([i,r,"purchases"]);var a=n.itcRev||{};["igst","cgst","sgst"].forEach(function(s){var o=c(f(a[s]));o>0&&e.push([i,o,"gst-in-"+s])})}}),e}function De(t){var e={igst:0,cgst:0,sgst:0};return D(t)==="stkadj"&&(t.lines||[]).forEach(function(n){ht[n.reason]&&["igst","cgst","sgst"].forEach(function(i){e[i]=c(e[i]+f(n.itcRev&&n.itcRev[i]))})}),e}function G(t){var e=D(t),n="p:"+x(M(t)),i=[];function r(j,q){q=c(q),q&&i.push({a:j,dr:q,cr:0})}function a(j,q){q=c(q),q&&i.push({a:j,dr:0,cr:q})}var s,o;if(t.gen&&(e==="in"||e==="out"||e==="outexp"))return or(t,r,a),i;if(e==="sale"||e==="sret"||e==="sdeb"){s=T(t);var p=e==="sret"?a:r,l=e==="sret"?r:a,g=e==="sret"?"sales-return":"sales";p(M(t)?n:"p:cash-customer",s.total),Lt(t,s.taxable,"sl",g).forEach(function(j){l(j[0],j[1])}),l("gst-out-cgst",s.cgst),l(s.ut?"gst-out-utgst":"gst-out-sgst",s.sgst),l("gst-out-igst",s.igst),l("tcs-payable",s.tcs),s.round&&(s.round>0?l:p)("round-off",Math.abs(s.round));var v=e==="sale"?Math.min(f(t.exch),s.total):0;if(v>0&&(r("purchases",v),a(M(t)?n:"p:cash-customer",v)),e==="sale"&&t.status==="paid"&&!t.paidBy&&(r(C(t.payMode||"cash",t.bacct),c(s.total-v)),a(M(t)?n:"p:cash-customer",c(s.total-v))),e==="sale"){var m=vt(t,s.total);m>0&&(r(C(t.payMode||"cash",t.bacct),m),a(M(t)?n:"p:cash-customer",m))}}else if(e==="in"){o=f(t.amount);var k=f(t.tds),S=f(t.disc);r(L(t),o),r("tds-receivable",k),r(Yt,S),a(n,o+k+S);var w=bt(t);w&&(r(yt,w.tax),a("gst-out-cgst",w.cgst),a(w.ut?"gst-out-utgst":"gst-out-sgst",w.sgst),a("gst-out-igst",w.igst))}else if(e==="advadj")r("gst-out-cgst",t.cgst),r(t.ut?"gst-out-utgst":"gst-out-sgst",t.sgst),r("gst-out-igst",t.igst),a(yt,c(f(t.cgst)+f(t.sgst)+f(t.igst)));else if(e==="oinc"){o=f(t.amount);var u=f(t.tds);r(L(t),o),r("tds-receivable",u),a("inc:"+x(t.head||"Miscellaneous income"),o+u)}else if(e==="taxpay"){var y=re(t),b=t.kind==="gstref"||t.kind==="itref";y.lines.forEach(function(j){(b?a:r)(j[0],j[1])}),b?r(L(t),y.total):a(L(t,!0),y.total)}else if(e==="gstset")ne(t).forEach(function(j){r(j[0],j[1]),a(j[2],j[1])});else if(e==="wo")o=f(t.amount),t.side==="pay"?(r(n,o),a(t.reason==="small"?$e:Qt,o)):(r(t.reason==="bad"?Ge:Yt,o),a(n,o));else if(e==="pdd")o=f(t.change),o>0?(r(zt,o),a("pdd",o)):o<0&&(r("pdd",-o),a(zt,-o));else if(e==="refund")o=f(t.amount),r(n,o),a(L(t,!0),o);else if(e==="out"||e==="outexp"){var h=(t.lines||[]).reduce(function(j,q){return j+f(q.amt)},0),d=c(h*f(t.tdsRate)/100);e==="out"?(r(n,h+f(t.disc)),a(Qt,f(t.disc))):(t.lines||[]).forEach(function(j){r(it(j.head),f(j.amt))}),a(L(t,!0),h-d),a("tds-payable",d);var E=$t(t);E&&(E.itc==="ok"?(r("gst-in-igst",E.igst),r("gst-in-cgst",E.cgst),r("gst-in-sgst",E.sgst)):r(e==="out"?"purchases":it((t.lines||[])[0]&&t.lines[0].head),E.tax),a("gst-rcm-payable",E.tax))}else if(e==="buy"||e==="pret"){s=T(t);var A=e==="pret"?a:r,I=e==="pret"?r:a,Q=e==="pret"?"purchase-return":"purchases";t.type==="self"&&(t.items||[]).length&&t.items.every(function(j){return!String(j.desc||"").trim()||/^99/.test(String(j.hsn||""))})&&(Q="exp:prof");var R=Ft(t);if(Q==="purchases"||Q==="purchase-return"){var Ct=Lt(t,s.taxable,"pl",Q);Ct[0][1]=c(Ct[0][1]+R.tax),Ct.forEach(function(j){A(j[0],j[1])})}else A(Q,c(s.taxable+R.tax));if(s=Object.assign({},s,{cgst:c(s.cgst-R.cgst),sgst:c(s.sgst-R.sgst),igst:c(s.igst-R.igst)}),t.type==="self")A("gst-in-cgst",s.cgst),A("gst-in-sgst",s.sgst),A("gst-in-igst",s.igst),s=Object.assign({},s,{cgst:c(s.cgst+R.cgst),sgst:c(s.sgst+R.sgst),igst:c(s.igst+R.igst)}),I("gst-rcm-payable",s.cgst+s.sgst+s.igst),I(n,s.taxable),t.status==="sipaid"&&(r(n,s.taxable),a(C(t.payMode||"cash",t.bacct),s.taxable));else if(A("gst-in-cgst",s.cgst),A("gst-in-sgst",s.sgst),A("gst-in-igst",s.igst),A("tcs-receivable",s.tcs),s.round&&(s.round>0?A:I)("round-off",Math.abs(s.round)),I(n,s.total),e==="buy"&&P(t)&&(r(n,P(t)),a("tds-payable",P(t))),e==="buy"){var lt=dt(t);r(n,lt.amt),a("gsttds-igst",lt.igst),a("gsttds-cgst",lt.cgst),a("gsttds-sgst",lt.sgst)}}else if(e==="exp"){o=f(t.amount);var Pt=f(t.gst),F=t.itc&&Pt?c(o*Pt/(100+Pt)):0;r("exp:"+x(t.cat||"Miscellaneous"),o-F),F&&(t.inter?r("gst-in-igst",F):(r("gst-in-cgst",c(F/2)),r("gst-in-sgst",F-c(F/2)))),t.mode==="credit"?a(M(t)?n:"p:unknown",o-P(t)):a(C(t.mode,t.bacct),o-P(t)),a("tds-payable",P(t))}else if(e==="contra")o=f(t.amount),r(V(t,t.to,"bank"),o),a(V(t,t.from,"cash"),o);else if(e==="jv")(t.lines||[]).forEach(function(j){var q=wt(j);q&&(r(q,f(j.dr)),a(q,f(j.cr)))});else if(e==="fabuy"){o=f(t.amount);var z=t.itc?f(t.gstAmt):0,he="fa:"+x(t.name||"Fixed asset");if(t.mode==="own")return r(he,o),a("opening",o),i;r(he,o+(t.itc?0:f(t.gstAmt))),z&&(t.inter?r("gst-in-igst",z):(r("gst-in-cgst",c(z/2)),r("gst-in-sgst",z-c(z/2)))),t.mode==="credit"?a(M(t)?n:"p:unknown",o+f(t.gstAmt)):a(C(t.mode,t.bacct),o+f(t.gstAmt))}else if(e==="fasale"){o=f(t.amount);var pt=f(t.bv),gr="fa:"+x(t.name||"Fixed asset"),U=f(t.gstAmt);t.mode==="credit"?r(M(t)?n:"p:unknown",o+U):r(C(t.mode,t.bacct),o+U),U&&(t.inter?a("gst-out-igst",U):(a("gst-out-cgst",c(U/2)),a("gst-out-sgst",U-c(U/2)))),a(gr,pt),o>pt?a("inc:profit on sale of assets",o-pt):r("exp:loss on sale of assets",pt-o)}else if(e==="sal"){var B=Et(t),ye=c(f(t.prov&&t.prov.grat)),be=c(f(t.prov&&t.prov.bonus));r(Ie,c(B.gross-ye-be)),r("ocl:provision for gratuity",ye),r("ocl:bonus payable",be),r(Le,B.erPf+B.erEsi),a("inc:notice pay recovered",B.notice),a("pf-payable",B.pf+B.erPf),a("esi-payable",B.esi+B.erEsi),a("pt-payable",B.pt),a("tds-payable",B.tds),(B.lwf||B.erLwf)&&(r(Re,B.erLwf),a("lwf-payable",B.lwf+B.erLwf)),B.adv&&a(at+x(M(t)||"staff"),B.adv),a(Ce,B.other),a(Ht,B.net)}else if(e==="salpay")r(Ht,f(t.amount)),a(L(t,!0),f(t.amount));else if(e==="rentin")o=_t(t),r(C(t.mode,t.bacct),o),a("inc:rent received",o);else if(e==="pettyl")t.kind==="frombank"?(r("cash",f(t.amount)),a(Z(t),f(t.amount))):(r(it(t.head),f(t.amount)),a("cash",f(t.amount)));else if(e==="sadv"){o=f(t.amount);var de=at+x(t.emp||M(t)||"staff");t.kind==="back"?(r(L(t),o),a(de,o)):(r(de,o),a(L(t,!0),o))}else if(e==="loan")r(L(t),f(t.amount)),a(kt(t),f(t.amount));else if(e==="emi")r(kt(t),f(t.principal)),r(Pe,f(t.interest)),a(L(t,!0),c(f(t.principal)+f(t.interest)));else if(e==="stkadj")Gt(t).forEach(function(j){r(j[0],j[1]),a(j[2],j[1])});else if(e==="ob")if(o=f(t.amount),t.side==="cash"||t.side==="bank"){var ke=t.side==="bank"?Z(t):"cash";o<0?(r("opening",-o),a(ke,-o)):(r(ke,o),a("opening",o))}else t.side==="pay"?(r("opening",o),a(n,o)):(r(n,o),a("opening",o));return i}function $t(t){if(!t||!t.rcm||(t.type||"")!=="voucher"||et(t))return null;var e=c((t.lines||[]).reduce(function(l,g){return l+f(g.amt)},0)),n=f(t.rcmRate),i=c(e*n/100);if(!(i>0))return null;var r=t.seller&&t.seller.state||"",a=String(t.buyer&&t.buyer.gstin||"").toUpperCase(),s=t.rcmState||t.buyer&&t.buyer.state||(/^\d{2}[A-Z]/.test(a)?a.slice(0,2):""),o=t.rcmInter===!0||t.rcmInter!==!1&&!!(s&&r&&s!==r),p={base:e,rate:n,tax:i,inter:o,igst:0,cgst:0,sgst:0,ut:!o&&!!gt[r],itc:/^(blocked|ineligible)$/.test(t.rcmItc||"")?t.rcmItc:"ok"};return o?p.igst=i:(p.cgst=c(i/2),p.sgst=c(i-p.cgst)),p}function Xt(t,e){var n=t&&t.itc||typeof e.itc=="string"&&e.itc||"ok";return/^(blocked|ineligible)$/.test(n)?n:"ok"}function Ft(t){var e={cgst:0,sgst:0,igst:0,tax:0,blk:{cgst:0,sgst:0,igst:0},inel:{cgst:0,sgst:0,igst:0}};return!t||!/^(pbill|self|note)$/.test(t.type||"")||(["blocked","ineligible"].forEach(function(n){var i=(t.items||[]).filter(function(o){return Xt(o,t)===n}),r=typeof t.itc=="string"&&t.itc===n?t.charges:[];if(!(!i.length&&!(r&&r.length))){var a=T(Object.assign({},t,{items:i,charges:r||[],tcs:null,total:null})),s=n==="blocked"?e.blk:e.inel;["cgst","sgst","igst"].forEach(function(o){s[o]=a[o],e[o]=c(e[o]+a[o])})}}),e.tax=c(e.cgst+e.sgst+e.igst)),e}var yt="gst-adv";function bt(t){if(!t||t.type!=="receipt"||t.kind!=="adv"||!t.gstAdv||et(t)||t.cancelled)return null;var e=f(t.rate),n=c(f(t.amount));if(!e||!n)return null;var i=t.pos||(/^\d{2}[A-Z]/.test(String(t.buyer&&t.buyer.gstin||"").toUpperCase())?String(t.buyer.gstin).slice(0,2):""),r=t.seller&&t.seller.state,a=i||r,s=!i||!r||i===r,o=c(n*e/(100+e)),p={rate:e,total:n,tax:o,taxable:c(n-o),pos:a,intra:s,cgst:0,sgst:0,igst:0};return s?(p.cgst=c(o/2),p.sgst=c(o-p.cgst)):p.igst=o,p.ut=!!(s&&gt[r||a]),p}var nt={docs:null,biz:null,out:null};function Zt(t,e){if(nt.docs===t&&nt.biz===e)return nt.out;var n={},i=!1,r=[];if(st(t,e).forEach(function(p){var l=bt(p);l&&l.tax&&(n[p.id]={d:p,a:l,used:0,tx:{cgst:0,sgst:0,igst:0}},i=!0)}),i){var a={},s=[],o={};(t||[]).forEach(function(p){p&&p.id&&(o[p.id]=p)}),$(t,e).every.forEach(function(p){(p.by||[]).forEach(function(l){var g=n[l.id];if(!(!g||!(f(l.amt)>0))){var v=o[p.id],m=v&&v.items||[];if(!(p.type!=="receipt"&&m.some(function(w){return String(w.hsn||"").trim()})&&!m.some(function(w){return/^99/.test(String(w.hsn||"").trim())}))){var k=l.id+">"+p.id,S=a[k];S||(S=a[k]={c:g,b:p,amt:0,date:(p.date||"")>(g.d.date||"")?p.date:g.d.date},s.push(S)),S.amt=c(S.amt+f(l.amt))}}})}),s.sort(function(p,l){return(p.date||"").localeCompare(l.date||"")||String(p.b.id).localeCompare(String(l.b.id))}),s.forEach(function(p){var l=p.c,g=l.a,v=Math.min(p.amt,c(g.total-l.used));if(v>0){l.used=c(l.used+v);var m=l.used>=g.total-.004,k=function(h){var d=c(m?g[h]-l.tx[h]:g[h]*v/g.total);return l.tx[h]=c(l.tx[h]+d),d},S=k("cgst"),w=k("sgst"),u=k("igst"),y=c(S+w+u),b=p.b.type==="receipt";r.push({type:"advadj",id:"advadj:"+l.d.id+">"+p.b.id,date:p.date,no:"",rv:l.d.no||"",rvId:l.d.id,rvDate:l.d.date,bill:p.b.no||"",billId:p.b.id,billType:p.b.type,refund:b,pname:M(l.d),pos:g.pos,rate:g.rate,gross:v,taxable:c(v-y),cgst:S,sgst:w,igst:u,ut:g.ut,seller:l.d.seller,created:0,narr:"GST on advance "+(l.d.no||"")+" adjusted "+(b?"on refund ":"against bill ")+(p.b.no||"")})}})}return nt={docs:t,biz:e,out:r},r}var Ie="exp:salary",Le="exp:employer contribution to pf and esi",Ht="sal-payable",Ce="ocl:other deductions from salary",at="sadv:",Pe="exp:interest on loan",Re="exp:employer contribution to labour welfare fund";function P(t){return t&&t.tds&&(t.type==="pbill"||t.type==="exp")?c(f(t.tds.amt)):0}function dt(t){var e=t&&t.type==="pbill"&&t.kind!=="return"&&t.gstTds||{},n={igst:c(f(e.igst)),cgst:c(f(e.cgst)),sgst:c(f(e.sgst))};return n.amt=c(n.igst+n.cgst+n.sgst),n}function Vt(t){return c(P(t)+dt(t).amt)}function it(t){var e=x(t||"Miscellaneous");return/^(advance to staff|staff advance|advance to employee|employee advance)s?$/.test(e)?at+"staff":"exp:"+e}function kt(t){return(t.lt==="od"?"od:":"loan:")+x(t.lender||M(t)||"loan")}function Kt(t){var e=String(t||"");return/provident|\bE?PF\b/i.test(e)?"pf":/\bESIC?\b/i.test(e)?"esi":/professional|\bPT\b/i.test(e)?"pt":/\bTDS\b|income.?tax/i.test(e)?"tds":/labour welfare|\bLWF\b/i.test(e)?"lwf":/notice pay/i.test(e)?"notice":/advance|loan/i.test(e)?"adv":"other"}function Et(t){var e={gross:0,pf:0,esi:0,pt:0,tds:0,lwf:0,notice:0,adv:0,other:0,ded:0,erPf:c(f(t.erPf)),erEsi:c(f(t.erEsi)),erLwf:c(f(t.erLwf))};return(t.earn||[]).forEach(function(n){e.gross+=f(n.amt)}),(t.ded||[]).forEach(function(n){var i=f(n.amt);i&&(e[Kt(n.desc)]+=i,e.ded+=i)}),["gross","pf","esi","pt","tds","lwf","notice","adv","other","ded"].forEach(function(n){e[n]=c(e[n])}),e.net=c(e.gross-e.ded),e.cost=c(e.gross+e.erPf+e.erEsi+e.erLwf),e}function _t(t){var e=String(t.from||""),n=String(t.to||"")>=e?String(t.to):e,i=0;if(/^\d{4}-\d{2}$/.test(e))for(var r=e;r<=n&&i<24;){i++;var a=+r.slice(0,4),s=+r.slice(5,7)+1;s>12&&(s=1,a++),r=a+"-"+String(s).padStart(2,"0")}return c(f(t.rent)*(i||1))}function Ne(t){if((t.type==="mandi"||t.type==="pump"||t.type==="mpay")&&t.books&&t.books.length)return t.books.map(function(r,a){return Object.assign({no:t.no},r,{id:t.id+"#bk"+a,src:t.id,date:r.date||t.date,seller:t.seller,created:t.created||0})});if(t.type==="dairy"&&t.books&&t.books.length)return t.books.map(function(r,a){return Object.assign({no:t.no},r,{id:t.id+"#bk"+a,src:t.id,date:r.date||t.date,seller:t.seller,created:t.created||0})});if(t.type==="petty"){if(!t.acct)return[];var e=[];return(t.lines||[]).forEach(function(r,a){f(r.paid)>0&&e.push({type:"pettyl",id:t.id+"#"+a,src:t.id,no:t.no||"",vno:r.vno||"",date:r.date||t.date,head:r.head||"",desc:r.desc||"",amount:c(f(r.paid)),seller:t.seller,created:t.created||0}),f(r.recd)>0&&/bank|atm|withdr|cheque|chq/i.test((r.desc||"")+" "+(r.head||""))&&e.push({type:"pettyl",kind:"frombank",id:t.id+"#r"+a,src:t.id,no:t.no||"",vno:r.vno||"",date:r.date||t.date,head:"",desc:r.desc||"",amount:c(f(r.recd)),seller:t.seller,created:t.created||0})}),e}var n=t.pay||(t.payDate?{date:t.payDate,mode:t.payMode}:null);if(t.type==="salary"&&t.acct&&n&&n.date){var i={type:"salpay",id:t.id+"#pay",src:t.id,no:t.no||"",date:n.date,mode:n.mode||"bank",bacct:n.bacct||t.payBacct||"",chq:n.chq,amount:Et(t).net,seller:t.seller,buyer:t.buyer,created:t.created||0};return i.amount>0?[t,i]:[t]}return[t]}function xt(t,e){var n=+t.slice(0,4),i=+t.slice(5,7)-1+e,r=+t.slice(8,10);n+=Math.floor(i/12),i=(i%12+12)%12;var a=new Date(Date.UTC(n,i+1,0)).getUTCDate();return n+"-"+String(i+1).padStart(2,"0")+"-"+String(Math.min(r,a)).padStart(2,"0")}function Jt(t,e,n){var i=f(e)/1200;return t=f(t),n=Math.round(f(n)),!(t>0)||!(n>0)?0:c(i?t*i*Math.pow(1+i,n)/(Math.pow(1+i,n)-1):t/n)}function We(t,e){var n=f(t.amount),i=Math.round(f(t.months)),r=f(t.rate)/1200,a=f(t.emi)||Jt(n,t.rate,i),s=[],o=n,p=/^\d{4}-\d{2}-\d{2}$/.test(String(t.first||""))?t.first:t.date?xt(t.date,1):"",l={};(e||[]).forEach(function(S){S&&S.type==="emi"&&S.loanId===t.id&&(l[f(S.n)]=S)});for(var g=1;g<=Math.min(i,600)&&o>.004;g++){var v=l[g],m=c(v?f(v.interest):o*r),k=c(v?f(v.principal):g===i?o:Math.min(o,a-m));o=c(o-k),s.push({n:g,date:v?v.date:p?xt(p,g-1):"",emi:c(m+k),interest:m,principal:k,bal:o,paid:v||null})}return s}function Ue(t,e){var n=f(t.amount);return(e||[]).forEach(function(i){i&&i.type==="emi"&&i.loanId===t.id&&(n-=f(i.principal))}),c(n)}var Yt="exp:discount allowed",Qt="inc:discount received",Ge="exp:bad debts",$e="inc:balances written back",zt="exp:provision for doubtful debts";function Xe(t,e,n,i){var r=0;return W(t,e).forEach(function(a){D(a)==="pdd"&&a.id!==i&&(!n||a.date<=n)&&(r=c(r+f(a.change)))}),r}var te=["igst","cgst","sgst","cess"],Fe=["tax","int","pen","fee","oth"],St="exp:interest on late payment of tax",jt="exp:late fee and penalty",Ze="exp:gst input credit reversed",ee="gst-itc-held";function re(t){var e=[];function n(i,r){r=c(f(r)),r&&e.push([i,r])}return t.kind==="gst"||t.kind==="gstref"?te.forEach(function(i){var r=t.gst&&t.gst[i]||{};n("gstcash-"+i,Fe.reduce(function(a,s){return a+f(r[s])},0))}):t.kind==="gtds"?te.forEach(function(i){var r=t.gst&&t.gst[i]||{};i!=="cess"&&(n("gsttds-"+i,r.tax),n(St,r.int),n(jt,r.fee))}):/^(tds|tcs|pf|esi|pt|lwf)$/.test(t.kind)?(n(t.kind+"-payable",t.tax),n(St,t.int),n(jt,t.fee)):n(t.to==="oca"?"oca:advance income tax":"drw:drawings",t.amount),{lines:e,total:c(e.reduce(function(i,r){return i+r[1]},0))}}function ne(t){var e=[],n=!!t.ut;function i(a){return"gst-out-"+(a==="sgst"&&n?"utgst":a)}function r(a,s,o){s=c(f(s)),s>0&&e.push([a,s,o])}return["igst","cgst","sgst"].forEach(function(a){var s=t.use&&t.use[a]||{};Object.keys(s).forEach(function(p){p!=="cess"&&r(i(a),s[p],"gst-in-"+p)}),r(i(a),t.cash&&t.cash[a],"gstcash-"+a),r("gst-rcm-payable",t.rcm&&t.rcm[a],"gstcash-"+a),r(St,t.int&&t.int[a],"gstcash-"+a),r(jt,t.fee&&t.fee[a],"gstcash-"+a),r(Ze,t.rev&&t.rev[a],"gst-in-"+a);var o=c(f(t.r37&&t.r37[a]));o>0?r(ee,o,"gst-in-"+a):o<0&&r("gst-in-"+a,-o,ee)}),e}function wt(t){return t?t.a==="party"?t.party?"p:"+x(t.party):"":String(t.a||"").trim():""}function K(t){var e={};return D(t)==="jv"||t.gen&&D(t)?(t.lines||[]).forEach(function(n){n.a==="party"&&String(n.party||"").trim()&&(e[x(n.party)]=String(n.party).trim())}):M(t)&&(e[x(M(t))]=M(t)),e}var ae={ob:0,sale:1,sdeb:1,buy:1,exp:1,fabuy:1,sret:2,pret:2,in:3,out:3,outexp:3,refund:3,fasale:3,oinc:3,taxpay:3,sal:1,rentin:3,salpay:3,pettyl:3,sadv:3,loan:3,emi:3,advadj:4,wo:4,contra:4,jv:5,gstset:6,pdd:7,stkadj:3};function ie(t,e){return(t.date||"").localeCompare(e.date||"")||ae[D(t)]-ae[D(e)]||(t.created||0)-(e.created||0)}function st(t,e){var n=x(e),i=[];return(t||[]).forEach(function(r){!r||r.type==="advadj"||r.type==="salpay"||r.type==="pettyl"||n&&qe(r)!==n||Ne(r).forEach(function(a){D(a)&&i.push(a)})}),i.sort(ie)}function W(t,e){var n=st(t,e),i=Zt(t,e);return i.length?n.concat(i).sort(ie):n}function Ot(t,e){var n={};return W(t,e).forEach(function(i){var r=K(i),a=G(i);Object.keys(r).forEach(function(s){var o=r[s],p=a.filter(function(g){return g.a==="p:"+s});if(p.length){var l=n[s]||(n[s]={key:s,name:o,bal:0,n:0,last:""});p.forEach(function(g){l.bal=c(l.bal+g.dr-g.cr)}),l.n++,l.last=i.date||l.last,i.buyer&&i.buyer.phone&&(l.phone=i.buyer.phone)}})}),n}function He(t,e,n){var i={};return W(t,e).forEach(function(r){n&&r.date>n||G(r).forEach(function(a){i[a.a]=c((i[a.a]||0)+a.dr-a.cr)})}),i}function $(t,e,n){var i=st(t,e).filter(function(u){return!n||K(u)[n]}),r={},a={},s=[],o=le(e);function p(u){return x(M(u))}var l={};i.forEach(function(u){D(u)==="refund"&&u.rv&&(l[p(u)+"|"+x(u.rv)]=u.id)});function g(u,y,b){if(!(b<=0)){var h={id:u.id,no:u.no||u.billNo||"",date:u.date,due:u.due||"",side:y,total:c(b),left:c(b),type:u.type,kind:u.kind,party:M(u),by:[]};(r[p(u)]=r[p(u)]||[]).push(h),a[u.id]=h}}i.forEach(function(u){var y=D(u),b;if(y==="jv"||u.gen){(u.lines||[]).forEach(function(h,d){if(!(h.a!=="party"||!String(h.party||"").trim())){var E=x(h.party),A=h.side==="pay",I={id:u.id+"#"+d,no:u.no,date:u.date,due:h.due||"",type:u.gen?u.type:"jv",kind:u.gen?"gen":"",buyer:{name:String(h.party).trim()}};n&&E!==n||(f(h.dr)&&(A?s.push({side:"pay",amt:f(h.dr),d:I,alloc:h.alloc}):g(I,"recv",f(h.dr))),f(h.cr)&&(A?g(I,"pay",f(h.cr)):s.push({side:"recv",amt:f(h.cr),d:I,alloc:h.alloc})))}});return}if(M(u)){if(y==="fabuy"){u.mode==="credit"&&g(u,"pay",f(u.amount)+f(u.gstAmt));return}if(y==="fasale"){u.mode==="credit"&&g(u,"recv",f(u.amount)+f(u.gstAmt));return}y==="sale"?(b=T(u).total,g(u,"recv",b),u.status==="paid"&&!u.paidBy?s.push({side:"recv",amt:b,to:u.id,date:u.date}):vt(u,b)>0?s.push({side:"recv",amt:vt(u,b),to:u.id,date:u.date}):f(u.exch)>0&&s.push({side:"recv",amt:Math.min(f(u.exch),b),to:u.id,date:u.date})):y==="sdeb"?g(u,"recv",T(u).total):y==="buy"?(b=T(u),g(u,"pay",u.type==="self"?b.taxable:c(b.total-Vt(u))),u.type==="self"&&u.status==="sipaid"&&s.push({side:"pay",amt:b.taxable,to:u.id,date:u.date})):y==="exp"&&u.mode==="credit"?g(u,"pay",c(f(u.amount)-P(u))):y==="ob"&&u.side!=="cash"&&u.side!=="bank"?pe(u).forEach(function(h){g(h[0],u.side==="pay"?"pay":"recv",h[1])}):y==="in"?s.push({side:"recv",amt:f(u.amount)+f(u.tds)+f(u.disc),alloc:u.alloc,d:u,first:l[p(u)+"|"+x(u.no)]}):y==="wo"?s.push({side:u.side==="pay"?"pay":"recv",amt:f(u.amount),alloc:u.alloc,d:u}):y==="refund"?g(u,"recv",f(u.amount)):y==="sret"?s.push({side:"recv",amt:T(u).total,origNo:u.orig&&u.orig.no,d:u,alloc:u.alloc}):y==="out"?s.push({side:"pay",amt:(u.lines||[]).reduce(function(h,d){return h+f(d.amt)},0)+f(u.disc),alloc:u.alloc,d:u}):y==="pret"&&s.push({side:"pay",amt:T(u).total,origNo:u.orig&&u.orig.no,d:u,alloc:u.alloc})}});var v={},m={};s.forEach(function(u){var y=c(u.amt),b=u.d?p(u.d):null,h=u.d?{id:u.d.id,no:u.d.no||"",date:u.d.date,type:u.d.type,kind:u.d.kind,pname:M(u.d)}:{id:u.to,no:"",date:u.date,type:"paid"};function d(E,A){var I=c(Math.min(E.left,A??y,y));I>0&&(E.left=c(E.left-I),y=c(y-I),E.by.push(Object.assign({amt:I},h)))}if(u.to&&a[u.to]){d(a[u.to]);return}u.first&&a[u.first]&&d(a[u.first]),(u.alloc||[]).forEach(function(E){var A=a[E.id];A&&A.side===u.side&&d(A,f(E.amt))}),u.origNo&&(r[b]||[]).forEach(function(E){E.side===u.side&&x(E.no)===x(u.origNo)&&d(E)}),o||(r[b]||[]).forEach(function(E){y>0&&E.side===u.side&&d(E)}),y>0&&b&&(v[b]=v[b]||{recv:0,pay:0},v[b][u.side]=c(v[b][u.side]+y),(m[b]=m[b]||{recv:[],pay:[]})[u.side].push(Object.assign({left:y},h)))}),o||Object.keys(v).forEach(function(u){["recv","pay"].forEach(function(y){(r[u]||[]).forEach(function(b){if(v[u][y]>0&&b.side===y&&b.left>0){var h=Math.min(b.left,v[u][y]);b.left=c(b.left-h),v[u][y]=c(v[u][y]-h),(m[u]&&m[u][y]||[]).forEach(function(d){var E=c(Math.min(d.left,h));E>0&&(d.left=c(d.left-E),h=c(h-E),b.by.push({id:d.id,no:d.no,date:d.date,type:d.type,kind:d.kind,amt:E,adv:1}))})}})})});var k=[],S=[];Object.keys(r).forEach(function(u){r[u].forEach(function(y){S.push(y),y.left>.004&&k.push(y)})});var w=[];return Object.keys(m).forEach(function(u){["recv","pay"].forEach(function(y){m[u][y].forEach(function(b){b.left>.004&&w.push(Object.assign({party:b.pname||u,pkey:u,side:y},b,{left:c(b.left)}))})})}),{bills:k,advances:v,every:S,onacc:w,strict:o}}function ot(t,e){return Math.round((new Date(e+"T00:00:00")-new Date(t+"T00:00:00"))/864e5)}function At(t,e,n){var i=[0,0,0,0];return t.forEach(function(r){var a=ot(n&&r.due?r.due:r.date,e),s=a<=30?0:a<=60?1:a<=90?2:3;i[s]=c(i[s]+r.left)}),i}function Ve(t,e,n){return c(t.reduce(function(i,r){var a=r.due||(n?X(r.date,n):"");return a&&a<e?i+r.left:i},0))}function X(t,e){var n=new Date(t+"T00:00:00");return n.setDate(n.getDate()+(+e||0)),n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")}function se(t,e,n,i,r){var a="p:"+n,s=0,o=[],p;return W(t,e).forEach(function(l){if(K(l)[n]){var g=0,v=0;if(G(l).forEach(function(m){m.a===a&&(g+=m.dr,v+=m.cr)}),g=c(g),v=c(v),!(!g&&!v)){if(i&&l.date<i){s=c(s+g-v);return}r&&l.date>r||o.push({d:l,date:l.date,dr:g,cr:v})}}}),p=s,o.forEach(function(l){p=c(p+l.dr-l.cr),l.bal=p}),{open:s,rows:o,close:p,dr:c(o.reduce(function(l,g){return l+g.dr},0)),cr:c(o.reduce(function(l,g){return l+g.cr},0))}}var ct=typeof WeakMap<"u"?new WeakMap:null;function Ke(t,e,n){var i=t&&typeof t=="object",r=ct&&i?ct.get(t):null,a=e+"|"+n;if(r&&r[a]&&r[a].n===t.length)return r[a].v;var s=[];return W(t,e).map(function(o){return{d:o,date:N(n)&&o.mode==="cheque"&&o.chq&&o.chq.st==="ok"&&o.chq.on?o.chq.on:o.date}}).sort(function(o,p){return(o.date||"").localeCompare(p.date||"")}).forEach(function(o){var p=0,l=0;G(o.d).forEach(function(g){g.a===n&&(p+=g.dr,l+=g.cr)}),(p||l)&&s.push({d:o.d,date:o.date,dr:p,cr:l})}),ct&&i&&(r=r||{},r[a]={n:t.length,v:s},ct.set(t,r)),s}function _e(t,e,n,i,r){var a=0,s=[];Ke(t,e,n).forEach(function(p){if(i&&p.date<i){a=c(a+p.dr-p.cr);return}r&&p.date>r||s.push({d:p.d,date:p.date,dr:c(p.dr),cr:c(p.cr)})});var o=a;return s.forEach(function(p){o=c(o+p.dr-p.cr),p.bal=o}),{open:a,rows:s,close:o}}function oe(t){var e=D(t);return{sale:"sales",fasale:"sales",sret:"notes",sdeb:"notes",in:"receipts",refund:"payments",out:"payments",outexp:"payments",buy:"purchases",pret:"purchases",exp:"purchases",fabuy:"purchases",jv:"journal",ob:"opening",contra:"journal",oinc:"receipts",taxpay:"payments",gstset:"journal",wo:"journal",pdd:"journal",advadj:"journal"}[e]||"other"}function Je(t,e,n,i,r,a){var s=se(t,e,n,i,r),o=a&&a.length?a:null;return s.rows.forEach(function(p){p.vt=oe(p.d)}),o&&(s.rows=s.rows.filter(function(p){return o.indexOf(p.vt)>=0})),s.dr=c(s.rows.reduce(function(p,l){return p+l.dr},0)),s.cr=c(s.rows.reduce(function(p,l){return p+l.cr},0)),s}function Ye(t,e,n,i){var r=i?t.filter(function(o){return!o.date||o.date<=i}):t,a=$(r,e,n),s=a.every.filter(function(o){return x(o.party)===n}).sort(function(o,p){return(o.date||"").localeCompare(p.date||"")});return{bills:s,advances:a.advances[n]||{recv:0,pay:0},due:{recv:c(s.reduce(function(o,p){return p.side==="recv"?o+p.left:o},0)),pay:c(s.reduce(function(o,p){return p.side==="pay"?o+p.left:o},0))}}}var _={debtors:"Sundry Debtors",creditors:"Sundry Creditors"};function Mt(t,e){var n=t&&t[e||"party"];return Array.isArray(n)?n:[]}function ce(t,e){return Mt(t,"party").filter(function(n){return n.id===e})[0]}function Bt(t,e){for(var n=[],i={};t&&!_[t]&&!i[t];){i[t]=1;var r=ce(e,t);if(!r)return n.length?n.concat(["debtors"]):[];n.push(t),t=r.under}return _[t]?n.concat([t]):n.concat(["debtors"])}function Qe(t,e){t=t||{};var n=t.group,i=n?Bt(n,e):[];i.length||(n=t.role==="supplier"?"creditors":"debtors",i=[n]);var r=ce(e,n);return{id:n,name:r?r.name:_[n],top:i[i.length-1]}}function qt(t,e,n){return!e||t===e||Bt(t,n).indexOf(e)>=0}function Tt(t){var e=Mt(t,"party"),n=[];function i(r,a){e.filter(function(s){return s.under===r}).sort(function(s,o){return String(s.name).localeCompare(String(o.name))}).forEach(function(s){n.push({id:s.id,name:s.name,under:s.under,depth:a}),a<3&&i(s.id,a+1)})}return["debtors","creditors"].forEach(function(r){n.push({id:r,name:_[r],under:"",depth:0,builtin:1}),i(r,1)}),e.forEach(function(r){n.some(function(a){return a.id===r.id})||n.push({id:r.id,name:r.name,under:"debtors",depth:1})}),n}function ze(t,e,n,i){var r={};return W(t,e).forEach(function(a){if(!(i&&a.date>i)){var s=K(a),o=G(a),p=D(a),l=n&&a.date<n;Object.keys(s).forEach(function(g){var v=o.filter(function(k){return k.a==="p:"+g});if(v.length){var m=r[g]||(r[g]={key:g,name:s[g],open:0,dr:0,cr:0,close:0,sales:0,buys:0});v.forEach(function(k){l?m.open=c(m.open+k.dr-k.cr):(m.dr=c(m.dr+k.dr),m.cr=c(m.cr+k.cr))}),!l&&(p==="sale"||p==="sdeb"?m.sales=c(m.sales+T(a).total):p==="sret"?m.sales=c(m.sales-T(a).total):p==="buy"?m.buys=c(m.buys+(a.type==="self"?T(a).taxable:T(a).total)):p==="pret"?m.buys=c(m.buys-T(a).total):p==="exp"&&a.mode==="credit"&&(m.buys=c(m.buys+f(a.amount))))}})}}),Object.keys(r).forEach(function(a){var s=r[a];s.close=c(s.open+s.dr-s.cr)}),r}function ue(t,e){return e.some(function(n){return n.id===t})?t:"debtors"}function tr(t,e,n){var i=Tt(n),r={};return Object.keys(t).forEach(function(a){var s=ue(e(a)||"debtors",i);(r[s]=r[s]||[]).push(t[a])}),i.map(function(a){var s=(r[a.id]||[]).slice().sort(function(p,l){return p.name.localeCompare(l.name)}),o={open:0,dr:0,cr:0,close:0,n:0};return Object.keys(r).forEach(function(p){qt(p,a.id,n)&&r[p].forEach(function(l){o.open=c(o.open+l.open),o.dr=c(o.dr+l.dr),o.cr=c(o.cr+l.cr),o.close=c(o.close+l.close),o.n++})}),Object.assign({},a,{rows:s,sum:o})})}function er(t,e,n,i,r){var a=Tt(n),s={};return t.forEach(function(o){var p=ue(e(x(o.party))||"debtors",a);(s[p]=s[p]||[]).push(o)}),a.map(function(o){var p=[],l=[];Object.keys(s).forEach(function(m){qt(m,o.id,n)&&s[m].forEach(function(k){(k.side==="pay"?l:p).push(k)})});var g=At(p,i,r),v=At(l,i,r);return Object.assign({},o,{recv:g,pay:v,rt:c(g[0]+g[1]+g[2]+g[3]),pt:c(v[0]+v[1]+v[2]+v[3])})})}function rr(t,e,n,i){var r=function(a){return e==="recv"?a.close:e==="pay"?-a.close:a[e]||0};return Object.keys(t).map(function(a){return t[a]}).filter(function(a){return r(a)>.004&&(!i||i(a.key))}).sort(function(a,s){return r(s)-r(a)}).slice(0,n||10).map(function(a){return Object.assign({value:c(r(a))},a)})}var fe={};function nr(t,e){fe[x(t)]=e==="strict"}function le(t){return!!fe[x(t)]}function pe(t){var e=[],n=0;(Array.isArray(t.bills)?t.bills:[]).forEach(function(r,a){var s=c(f(r&&r.amt));s>0&&(n=c(n+s),e.push([{id:t.id+"#ob"+a,no:String(r.no||"").trim()||"Opening",date:r.date||t.date,due:r.due||"",type:"ob",kind:t.side,buyer:t.buyer,ob:t.id},s]))});var i=c(f(t.amount)-n);return(i>.004||!e.length)&&e.push([t,e.length?i:f(t.amount)]),e}var J={};function ar(t){J={},Object.keys(t||{}).forEach(function(e){J[x(e)]=t[e]||{}})}var Dt={};function It(t,e){var n=x(t);if(!n)return e;var i=(/^purchase/.test(e)?"purchases:":"sales:")+n;return Dt[i]||(Dt[i]=String(t).trim()),i}function ir(t){return Dt[t]||""}function Lt(t,e,n,i){var r={},a=[],s=0;function o(v,m){v in r||(r[v]=0,a.push(v)),r[v]=c(r[v]+m),s=c(s+m)}var p=t[n]||"";if(!p&&!(t.items||[]).some(function(v){return v&&(v[n]||J[x(v.desc)]&&J[x(v.desc)][n])}))return[[i,c(e)]];(t.items||[]).forEach(function(v){var m=v.qty===""||v.qty==null?1:f(v.qty),k=f(v.rate);if(!(!v.desc&&!k)){var S=J[x(v.desc)]||{};o(It(v[n]||S[n]||p,i),c(m*k-m*k*f(v.disc)/100))}});var l=c(e-s);l&&o(It(p,i),l);var g=a.map(function(v){return[v,r[v]]}).filter(function(v){return v[1]}).sort(function(v,m){return Math.abs(m[1])-Math.abs(v[1])});return g.length?g:[[i,c(e)]]}function sr(t){return t=String(t||""),t.indexOf("sales:")===0?"sales":t.indexOf("purchases:")===0?"purchases":t}function ge(t,e){return t.mode==="cheque"&&t.chq&&t.chq.st&&t.chq.st!=="ok"?e>=0?"chq-in":"chq-out":N(t.acct)?t.acct:t.acct==="cash"?"cash":C(t.mode,t.bacct)}function or(t,e,n){var i=0;(t.lines||[]).forEach(function(a){var s=wt(a);s&&(e(s,f(a.dr)),n(s,f(a.cr)),i=c(i+f(a.cr)-f(a.dr)))});var r=ge(t,i);i>0?e(r,i):i<0&&n(r,-i)}function cr(t){return c(Math.abs((t.lines||[]).reduce(function(e,n){return e+f(n.cr)-f(n.dr)},0)))}var ut=typeof WeakMap<"u"?new WeakMap:null;function ve(t,e){if(!e||!t||typeof t!="object")return t;var n=ut&&ut.get(t);if(n&&n.n===t.length&&n.v[e])return n.v[e];var i=t.some(function(r){return r&&r.date&&r.date>e})?t.filter(function(r){return r&&(!r.date||r.date<=e)}):t;return ut&&((!n||n.n!==t.length)&&(n={n:t.length,v:{}},ut.set(t,n)),n.v[e]=i),i}var ft=typeof WeakMap<"u"?new WeakMap:null;function ur(t,e){var n=ft&&t&&typeof t=="object"?ft.get(t):null;if(n&&n.n===t.length&&n.biz===e)return n;var i=$(t,e),r={};i.every.forEach(function(s){var o=x(s.party);(r[o]||(r[o]=[])).push(s)});var a={n:t&&t.length,biz:e,R:i,idx:r};return ft&&t&&typeof t=="object"&&ft.set(t,a),a}function fr(t,e,n,i,r){r=r||{},i=i||"";var a=f(r.rate),s=i?ve(t||[],i):t||[],o=ur(s,e),p=[],l=0;return(n?o.idx[n]||[]:o.R.every).forEach(function(g){if(n&&x(g.party)!==n||r.side&&g.side!==r.side||g.type==="receipt"||g.type==="voucher")return;var v=g.due||(f(r.cdays)>0?X(g.date,f(r.cdays)):""),m=X(r.from==="date"?g.date:v||g.date,f(r.grace)),k=(g.by||[]).map(function(d){return{date:d.date&&d.date>g.date?d.date:g.date,amt:f(d.amt)}}).sort(function(d,E){return d.date.localeCompare(E.date)}),S=g.total,w=m,u=[],y=0,b=0;function h(d){var E=ot(w,d);if(!(!(E>0)||!(S>.004))){var A=c(S*a/100*E/365);u.push({from:w,to:d,days:E,bal:c(S),amt:A}),y=c(y+A),b+=E}}k.forEach(function(d){d.date>w&&(h(d.date),w=d.date),S=c(S-d.amt)}),i&&i>w&&h(i),!(!u.length&&!(g.left>.004))&&(l=c(l+y),p.push({id:g.id,no:g.no,date:g.date,due:v,start:m,party:g.party,side:g.side,total:g.total,left:g.left,days:b,interest:y,slices:u,type:g.type}))}),{bills:p,total:l,rate:a}}function lr(t,e,n,i,r,a){n=n||{},r=r||"";var s=x(n.name),o=(t||[]).filter(function(h){return h&&h.id!==a}),p=Ot(o,e)[s]||{bal:0},l=f(n.climit),g=c(p.bal),v=c(g+f(i)),m=f(n.cdays),k=f(n.cgrace),S=null,w=0;s&&r&&$(o,e,s).bills.forEach(function(h){if(h.side==="recv"){var d=h.due||(m>0?X(h.date,m):"");if(d){var E=ot(X(d,k),r);E>w&&(w=E,S={id:h.id,no:h.no,date:h.date,due:d,left:h.left})}}});var u=l>0&&v>l+.004,y=w>0&&(m>0||!!(S&&S.due)),b=n.cpolicy==="block"?"block":"warn";return{limit:l,bal:g,after:v,over:u,oldest:S,overdueDays:w,late:y,policy:b,block:b==="block"&&(u||y),any:u||y}}function pr(t,e,n){var i=n?(t||[]).filter(function(l){return l&&(!l.date||l.date<=n)}):t||[],r=$(i,e),a=Ot(i,e),s=[],o={};function p(l,g){return o[l]||(o[l]={name:g,recv:[],pay:[],net:0})}return r.bills.forEach(function(l){var g=p(x(l.party),l.party);g[l.side].push({no:l.no||"",date:l.date,due:l.due||"",amt:c(l.left)}),g.net=c(g.net+(l.side==="recv"?l.left:-l.left))}),r.onacc.forEach(function(l){var g=p(l.pkey,l.party);g.onacc=c((g.onacc||0)+(l.side==="recv"?-l.left:l.left)),g.net=c(g.net+(l.side==="recv"?-l.left:l.left))}),Object.keys(a).forEach(function(l){var g=p(l,a[l].name);g.bal=c(a[l].bal)}),Object.keys(o).forEach(function(l){var g=o[l],v=function(k){return c(k.reduce(function(S,w){return S+w.amt},0))};g.recv.length&&s.push({side:"recv",name:g.name,amount:v(g.recv),bills:g.recv}),g.pay.length&&s.push({side:"pay",name:g.name,amount:v(g.pay),bills:g.pay});var m=c((g.bal||0)-(g.net-(g.onacc||0)));Math.abs(m)>.004&&s.push({side:m>0?"recv":"pay",name:g.name,amount:Math.abs(m),bills:[]})}),s}var O={num:f,r2:c,key:x,role:D,itemTotals:T,postings:G,inBooks:W,parties:Ot,accounts:He,taxPay:re,gstSet:ne,rcmTax:$t,itcBlk:Ft,lineItc:Xt,provision:Xe,salSplit:Et,dedKind:Kt,tdsBk:P,gstTds:dt,cutBk:Vt,rentTotal:_t,expAcct:it,loanAcct:kt,schedule:We,emiOf:Jt,loanLeft:Ue,addMonths:xt,SADV:at,advTax:bt,advAdjust:Zt,inBooks0:st,GADV:yt,bills:$,ageing:At,overdue:Ve,chargeLines:Be,tcsRate:Nt,tcsPan:Rt,panOk:mt,addDays:X,mainRate:Wt,statement:se,book:_e,isExpInv:rt,asInvoice:Me,daysBetween:ot,moneyAcct:C,payAcct:L,isBank:N,bankKey:tt,bankOf:Z,setBanks:Se,bankName:je,bankList:we,contraKind:Oe,contraSide:V,bounced:et,partyName:M,partiesOf:K,jvAcct:wt,vtype:oe,ledger:Je,billwise:Ye,groupsOf:Mt,groupChain:Bt,partyGroup:Qe,inGroup:qt,groupTree:Tt,partyMoves:ze,groupSummary:tr,groupDues:er,topParties:rr,BUILTIN:_};O.setBillwise=nr,O.isStrict=le,O.obBills=pe,O.ledSplit=Lt,O.setItemLedgers=ar,O.ledAcct=It,O.ledName=ir,O.baseAcct=sr,O.genTotal=cr,O.genAcct=ge,O.interest=fr,O.creditCheck=lr,O.openBillsAt=pr,O.stockRole=Te,O.STK_SALE=Ut,O.stkAdj=Gt,O.adjItc=De,O.ADJH=ht;var Y=null;function me(t,e){return function(n){if(!Y||!n||typeof n!="object")return e.apply(this,arguments);var i=Y.get(n);i||(i={},Y.set(n,i));for(var r=[].slice.call(arguments,1),a=t,s=0;s<r.length;s++){var o=r[s];if(o&&typeof o=="object"){var p=i.$ids||(i.$ids=[]),l=p.indexOf(o);l<0&&(p.push(o),l=p.length-1),a+="|#"+l}else a+="|"+(o===void 0?"~":String(o))}return Object.prototype.hasOwnProperty.call(i,a)?i[a]:i[a]=e.apply(this,arguments)}}O.memo=function(t){Y=t?new WeakMap:null},O.memoOn=function(){return!!Y},O.memoize=me,O.upto=ve,["inBooks","parties","accounts","bills"].forEach(function(t){O[t]=me(t,O[t])}),typeof module<"u"&&module.exports?module.exports=O:Ee.NSBooks=O})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* heads.js */
try{(function(o){"use strict";function r(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")}var b=[["wages","Wages","dexp","emp","none","","factory wages|labour charges|majdoori|mazdoori|labour"],["freight_in","Freight and cartage inward","dexp","oth","rcm","194C","freight inward|carriage inward|cartage|freight in|cartage inward"],["transport","Transport and freight","dexp","oth","rcm","194C","freight|transport|transport charges"],["fuel","Fuel","dexp","oth","none","","diesel|petrol|fuel"],["power_f","Power and fuel (factory)","dexp","oth","ok","","factory power|factory electricity|power and fuel"],["jobwork","Job work charges","dexp","oth","ok","194C","job work|job charges|processing charges"],["loading","Loading and unloading","dexp","oth","ok","194C","hammali|loading|unloading"],["packing","Packing material","dexp","oth","ok","","packing|packaging"],["consum","Consumable stores","dexp","oth","ok","","consumables|stores and spares"],["customs","Customs duty on imports","dexp","oth","none","","customs|import duty|custom duty|basic customs duty"],["rent","Rent","iexp","oth","ok","194I","rent|shop rent|office rent|godown rent"],["power","Electricity","iexp","oth","ok","","electricity|electricity bill|light bill|bijli"],["salary","Salary and wages","iexp","emp","none","192","salary|salaries|staff salary"],["bonus","Bonus","iexp","emp","none","192","bonus|incentive to staff"],["pfesi","Employer's PF and ESI","iexp","emp","none","","pf|esi|provident fund|employer pf|employer esi|epf"],["welfare","Employee welfare","iexp","emp","blocked","","employee welfare|staff welfare|tea|refreshment|staff food"],["phone","Phone and internet","iexp","oth","ok","","telephone|mobile|internet|phone"],["repair","Repairs and maintenance","iexp","oth","ok","194C","repair|repairs|maintenance",1],["office","Office expenses","iexp","oth","ok","","office|general expenses"],["print","Printing and stationery","iexp","oth","ok","","stationery|printing"],["postage","Postage and courier","iexp","oth","ok","","courier|postage|post"],["travel","Travelling and conveyance","iexp","oth","ok","","travel|travelling|conveyance|local conveyance"],["vehicle","Vehicle running and repairs","iexp","oth","blocked","","car expenses|vehicle expenses|vehicle maintenance|car repair"],["bank","Bank charges","iexp","oth","ok","","bank charges|bank fees|bank commission"],["interest","Interest on loans","iexp","fin","none","194A","interest|interest paid|loan interest|od interest|cc interest"],["int_tax","Interest on late payment of tax","iexp","fin","none","","interest on gst|interest on tds|interest on tax"],["penalty","Late fee and penalty","iexp","oth","none","","late fee|penalty|gst late fee|tds late fee"],["prof","Professional fees","iexp","oth","ok","194J","professional charges|consultancy|ca fees|accountant fees"],["legal","Legal fees (advocate)","iexp","oth","rcm","194J","legal fees|advocate fees|lawyer fees"],["audit","Audit fees","iexp","oth","ok","194J","audit|audit fees"],["ads","Advertising","iexp","oth","ok","194C","advertisement|advertising|marketing|publicity"],["comm","Commission and brokerage paid","iexp","oth","ok","194H","commission|brokerage|commission paid"],["disc_all","Discount allowed","iexp","oth","none","","discount allowed|cash discount|discount given"],["bad_debt","Bad debts","iexp","oth","none","","bad debts|bad debt|bad debts written off"],["pdd_x","Provision for doubtful debts","iexp","oth","none","","provision for bad debts|provision for bad and doubtful debts"],["insure","Insurance","iexp","oth","ok","","insurance|insurance premium"],["rates","Rates, taxes and licence fees","iexp","oth","none","","rates and taxes|licence fees|municipal tax|property tax|trade licence"],["software","Software and subscriptions","iexp","oth","ok","","software|subscription|subscriptions"],["gifts","Gifts to customers","iexp","oth","blocked","","gifts|diwali gifts|gift"],["donation","Donations","iexp","oth","none","","donation|charity"],["dep","Depreciation","iexp","dep","none","","depreciation"],["loss_fa","Loss on sale of assets","iexp","oth","none","","loss on sale of assets|loss on sale of fixed assets"],["misc","Miscellaneous","iexp","oth","ok","","miscellaneous|misc|sundry expenses|other expenses"],["int_recd","Interest received","oinc","oinc","none","194A","interest received|interest income|fd interest|bank interest|savings interest"],["rent_recd","Rent received","oinc","oinc","inv","194I","rent received|rental income"],["comm_recd","Commission received","oinc","oinc","inv","194H","commission received|commission income|brokerage received"],["div","Dividend received","oinc","oinc","none","194","dividend|dividend income"],["disc_recd","Discount received","oinc","oinc","none","","discount received|cash discount received"],["scrap","Sale of scrap","oinc","oinc","inv","","scrap|scrap sale|kabaad"],["claim","Insurance claim received","oinc","oinc","none","","insurance claim|claim received"],["bd_recd","Bad debts recovered","oinc","oinc","none","","bad debts recovered|bad debt recovered"],["wback","Balances written back","oinc","oinc","none","","sundry balances written back|written back"],["grant","Subsidy and grants","oinc","oinc","none","","subsidy|grant|government subsidy"],["job_inc","Job work income","dinc","oinc","inv","194C","job work income|job work received|processing income"],["profit_fa","Profit on sale of assets","oinc","oinc","none","","profit on sale of assets|profit on sale of fixed assets"],["misc_inc","Miscellaneous income","oinc","oinc","none","","other income|miscellaneous income|misc income|sundry income"]],a=b.map(function(e){return{id:e[0],en:e[1],t:e[2],s3:e[3],gst:e[4],tds:e[5],alias:e[6]?e[6].split("|"):[],fa:!!e[7]}}),l={};a.forEach(function(e){l[e.id]=e});var s={rent:1,power:1,salary:1,transport:1,phone:1,repair:1,office:1,fuel:1,bank:1,prof:1,ads:1,misc:1},p=["dexp","iexp","oinc","dinc"],f={dexp:"Direct Expenses",iexp:"Indirect Expenses",dinc:"Direct Incomes",oinc:"Indirect Incomes"},c=[],t=null;function d(e){var n=o.NS;if(!n||!n.t)return"";var i=n.t(e);return i&&i!==e?i:""}function u(e){return e?e.custom?e.name:(s[e.id]?d("app.ex_"+e.id):d("hd."+e.id))||e.en:""}function x(){t={};function e(n,i){n=r(n),n&&!t[n]&&(t[n]=i)}c.forEach(function(n){e(n.name,n)}),a.forEach(function(n){e(n.en,n),e(n.id,n)}),a.forEach(function(n){e(u(n),n),s[n.id]&&e(d("app.ex_"+n.id),n),n.alias.forEach(function(i){e(i,n)})}),o.NS&&o.NS.EN&&a.forEach(function(n){var i=o.NS.EN[(s[n.id]?"app.ex_":"hd.")+n.id];i&&e(i,n)})}o.document&&o.document.addEventListener("ns-lang",function(){t=null});function m(e){c=(e||[]).filter(function(n){return n&&String(n.name||"").trim()&&p.indexOf(n.t)>=0}).map(function(n){var i=n.t;return{custom:!0,id:"c:"+r(n.name),name:String(n.name).trim(),en:String(n.name).trim(),t:i,s3:i==="oinc"||i==="dinc"?"oinc":n.s3||"oth",gst:n.gst||"ok",tds:n.tds||"",alias:[]}}),t=null}function v(e){t||x();var n=r(e).replace(/^(exp|inc):/,"");return n&&t[n]||null}function h(e){var n=a.concat(c);return e?n.filter(function(i){return e.indexOf(i.t)>=0}):n}function y(e){return!!e&&(e.t==="oinc"||e.t==="dinc")}function k(e){return e?f[e.t]:""}function w(e){return e?"393 (old "+e+")":""}var g={HEADS:a,TYPES:p,TALLY:f,APPCODE:s,byId:function(e){return l[e]||null},key:r,label:u,find:v,list:h,setCustom:m,custom:function(){return c.slice()},isIncome:y,tallyGroup:k,tdsLabel:w};typeof module<"u"&&module.exports&&(module.exports=g),o.NSHeads=g,o.NSStore&&o.NSStore.ready&&o.NSStore.ready().then(function(){return o.NSStore.meta("heads")}).then(function(e){e&&e.custom&&m(e.custom)}).catch(function(){})})(typeof window<"u"?window:globalThis);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* reuse.js */
try{(function(E){"use strict";function o(t){return String(t??"").trim().toLowerCase().replace(/\s+/g," ")}function f(t){var e=parseFloat(String(t??"").replace(/,/g,""));return isFinite(e)?e:0}function p(t){return Math.round((+t+Number.EPSILON)*100)/100}var g={invoice:1,cashmemo:1,pharma:1,resto:1};function h(t){return t&&(t.type==="pbill",t.buyer&&t.buyer.name)||""}function v(t,e){return!e||o(t.seller&&t.seller.name)===o(e)}function C(t,e,a,n){var i=o(a),u=null;return(t||[]).forEach(function(r){var c=r.type||"invoice";!v(r,e)||o(h(r))!==i||!r.items||!r.items.length||(n==="buy"?!(c==="pbill"&&r.kind!=="return"):!g[c])||(!u||String(r.date)>String(u.date)||r.date===u.date&&String(r.created||"")>String(u.created||""))&&(u=r)}),u}function R(t){return{desc:t.desc||"",hsn:t.hsn||"",qty:f(t.qty)||1,unit:t.unit||"",rate:t.rate===""||t.rate==null?"":f(t.rate),gst:t.gst===""||t.gst==null?18:f(t.gst),disc:f(t.disc)||0}}function T(t){return!t||!t.items?null:{buyer:{name:h(t),gstin:t.buyer&&t.buyer.gstin||"",state:t.buyer&&t.buyer.state||""},items:t.items.filter(function(e){return String(e.desc||"").trim()}).map(function(e){var a=R(e);return{desc:a.desc,hsn:a.hsn,qty:a.qty,rate:a.rate,gst:a.gst}}),round:t.round!==!1,noGst:!!t.noGst}}function M(t,e,a,n){var i=o(a),u={};return(t||[]).forEach(function(r){var c=r.type||"invoice";!v(r,e)||o(h(r))!==i||!r.items||(n==="buy"?!(c==="pbill"&&r.kind!=="return"):!g[c])||r.items.forEach(function(l){var s=o(l.desc),m=f(l.rate);if(!(!s||!m)){var y=p(m-m*(f(l.disc)||0)/100);(!u[s]||String(r.date)>u[s].date)&&(u[s]={item:String(l.desc).trim(),rate:y,date:r.date})}})}),Object.keys(u).map(function(r){return u[r]}).sort(function(r,c){return r.item.localeCompare(c.item)})}function b(t,e,a,n,i,u){var r=o(a),c=o(n),l=[];return c?((t||[]).forEach(function(s){var m=s.type||"invoice";s.cancelled||!v(s,e)||r&&o(h(s))!==r||!s.items||(i==="buy"?!(m==="pbill"&&s.kind!=="return"||m==="self"):!(g[m]||m==="expinv"))||s.items.forEach(function(y){o(y.desc)!==c||!f(y.rate)||l.push({rate:p(f(y.rate)-f(y.rate)*(f(y.disc)||0)/100),date:s.date||"",no:s.no||"",type:m,party:h(s)})})}),l.sort(function(s,m){return String(m.date).localeCompare(String(s.date))}),l.slice(0,u||5)):l}function O(t,e,a){return b(t,e,"",a,"buy",1)[0]||null}function P(t,e){var a=o(e),n=t&&t.prices;if(!a||!n||!n.length)return null;for(var i=0;i<n.length;i++)if(o(n[i].item)===a&&f(n[i].rate)>0)return f(n[i].rate);return null}function q(t){var e=[],a={};return String(t||"").split(/\r?\n/).forEach(function(n){if(n=n.trim(),!!n){var i=/^(.*?)\s*(?:=|:|\||\t|-{1,2}>?)\s*(?:rs\.?|₹)?\s*([\d,]+(?:\.\d+)?)\s*$/i.exec(n)||/^(.*\D)\s+([\d,]+(?:\.\d+)?)\s*$/.exec(n);if(!(!i||!i[1].trim()||!(f(i[2])>0))){var u={item:i[1].trim(),rate:p(f(i[2]))},r=o(u.item);a[r]!=null?e[a[r]]=u:(a[r]=e.length,e.push(u))}}}),e}function w(t){return(t||[]).map(function(e){return e.item+" = "+e.rate}).join(`
`)}var d={week:{days:7},fortnight:{days:14},month:{months:1},quarter:{months:3},half:{months:6},year:{months:12}};function S(t,e){var a=t.split("-"),n=+a[0],i=+a[1]-1+e,u=+a[2];n+=Math.floor(i/12),i=(i%12+12)%12;var r=new Date(Date.UTC(n,i+1,0)).getUTCDate();return n+"-"+String(i+1).padStart(2,"0")+"-"+String(Math.min(u,r)).padStart(2,"0")}function k(t,e){var a=new Date(t+"T00:00:00Z");return a.setUTCDate(a.getUTCDate()+e),a.toISOString().slice(0,10)}function D(t,e,a){var n=d[e];if(!n)return null;var i=n.days?k(t,n.days*a):S(t,n.months*a);return{date:i,period:n.days?i:i.slice(0,7)}}function A(t,e,a){var n=t&&t.rec;if(!n||!d[n.every]||n.stop||!t.date)return[];for(var i=[],u=Object.keys(e||{}).length,r=f(n.max),c=1;c<400;c++){var l=D(t.date,n.every,c);if(l.date>a||n.until&&l.date>n.until||r>0&&c>r)break;(!e||!e[l.period])&&i.push(l)}return r>0&&(i=i.slice(0,Math.max(0,r-u))),i.slice(-3)}var x={key:o,lastBill:C,orderAgain:T,lastRates:M,rateHistory:b,lastPurchase:O,partyRate:P,parsePrices:q,pricesText:w,dueDates:A,nth:D,FREQ:d,addMonths:S,addDays:k};typeof module<"u"&&module.exports?module.exports=x:E.NSReuse=x})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* extras.js */
try{(function(){"use strict";var a=window.NS,h=a.$,et=a.$$,c=a.esc;function m(t,n){return a.t("b1."+t,n)}function v(t){return a.num(t)}function k(t){return a.r2(t)}function D(t){return String(t||"").trim().toLowerCase().replace(/\s+/g," ")}function w(t){var n=new Date(t);return a.fmtDate(n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"))+" "+String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0")}a.when=w;function M(t,n){var e=document.getElementById(t);return e||(e=a.el("dialog",{id:t,class:"b1-dlg","aria-labelledby":t+"-h"}),e.innerHTML='<div class="dlg-h"><h2 id="'+t+'-h"></h2><form method="dialog"><button class="btn sm">'+c(a.t("close"))+'</button></form></div><div class="dlg-b"></div>',document.body.appendChild(e)),h("h2",e).textContent=n,e.open||(e.showModal?e.showModal():e.setAttribute("open","")),h(".dlg-b",e)}a.b1box=M;var K={add:"a_add",edit:"a_edit",del:"a_del",restore:"a_restore",import:"a_import"},O={cancel:"a_cancel",uncancel:"a_uncancel","restore-file":"a_restorefile","restore-files":"a_restorefile",wipe:"a_wipe",lock:"a_lock",meta:"a_meta",link:"a_link",binempty:"a_binempty"};function H(t){return O[t]?a.t("au."+O[t]):m(K[t]||"a_edit")}function X(t){var n=[];return t.why&&n.push('<span class="au-why">'+c(a.t("au.why"))+": "+c(t.why)+"</span>"),t.file&&n.push("<span>"+c(a.t("au.file"))+": "+c(t.file)+"</span>"),t.counts&&n.push("<span>"+c(Object.keys(t.counts).filter(function(e){return t.counts[e]}).map(function(e){return e+" "+t.counts[e]}).join(", ")||"0")+"</span>"),t.fileHash&&n.push('<span class="mono soft" title="SHA-256">'+c(t.fileHash.slice(0,16))+"…</span>"),t.ver&&n.push('<button type="button" class="link" data-au-ver="'+c(t.ver)+'">'+c(a.t("au.seever"))+"</button>"),n.length?'<div class="au-x">'+n.join(" · ")+"</div>":""}function q(t){return String(t).replace(/^items\.(\d+)\./,function(n,e){return m("itemn",{n:+e+1})+" · "}).replace(/^charges\.(\d+)\./,function(n,e){return m("chargen",{n:+e+1})+" · "})}a.logHtml=function(t,n){return t.length?'<ul class="b1-log">'+t.map(function(e){return'<li><div class="b1-lh"><b>'+c(H(e.act))+"</b>"+(n&&(e.no||e.name)?" · "+c([e.no,e.name].filter(Boolean).join(" · ")):"")+(e.act==="import"||e.act==="restore-file"||e.act==="link"?" · "+c(m("nrec",{n:e.n||0})):"")+'<span class="soft">'+c(w(e.at))+" · "+c(e.who||m("thisdev"))+" · "+c(e.site||"")+"</span></div>"+(e.ch&&e.ch.length?'<ul class="b1-ch">'+e.ch.slice(0,30).map(function(r){return"<li><span>"+c(q(r[0]))+"</span> <s>"+c(r[1]||"—")+"</s> → <b>"+c(r[2]||"—")+"</b></li>"}).join("")+(e.ch.length>30?"<li>…</li>":"")+"</ul>":"")+X(e)+"</li>"}).join("")+"</ul>":'<p class="soft">'+c(m("nolog"))+"</p>"},a.showLog=function(t,n){var e=M("ns-log",n||m("hist"));return e.innerHTML='<p class="soft">'+c(a.t("md.loading"))+"</p>",Promise.all([NSStore.list("log"),t?null:NSStore.lockDate({}).catch(function(){return""})]).then(function(r){var u=r[0].filter(function(o){return!t||o.rid===t}).sort(function(o,i){return i.at-o.at});e.innerHTML='<p class="soft">'+c(m("logp"))+"</p><div></div>",a.logView(e.lastChild,u,r[1]||"",!t)})},a.logView=function(t,n,e,r){function u(s){var d=n.filter(function(l){return!s||(s==="lock"?l.date&&e&&l.date<e&&l.act!=="add":s==="back"?a.backDated(l):s==="set"?l.store==="meta"||/^(lock|meta|wipe|binempty|restore-files?|link)$/.test(l.act):s==="cx"?/cancel/.test(l.act):!0)});h(".au-list",t).innerHTML=a.logHtml(d.slice(0,300),r)+(d.length>300?'<p class="soft">'+c(m("logmore",{n:d.length}))+"</p>":"")}t.innerHTML=(r?'<div class="au-tools"><label>'+c(a.t("au.show"))+' <select data-au-f><option value="">'+c(a.t("au.f_all"))+"</option>"+(e?'<option value="lock">'+c(a.t("au.f_lock",{d:a.fmtDate(e)}))+"</option>":"")+'<option value="back">'+c(a.t("au.f_back"))+'</option><option value="cx">'+c(a.t("au.f_cx"))+'</option><option value="set">'+c(a.t("au.f_set"))+'</option></select></label> <button type="button" class="btn sm" data-au-check>'+c(a.t("au.check"))+'</button><p class="au-res" role="status"></p></div>':"")+'<div class="au-list"></div>',u("");var o=h("[data-au-f]",t);o&&o.addEventListener("change",function(){u(o.value)});var i=h("[data-au-check]",t);i&&i.addEventListener("click",function(){a.checkLog(h(".au-res",t))})},a.backDated=function(t){if(!t||!t.date||t.act!=="add")return!1;var n=Date.parse(t.date+"T00:00:00");return isFinite(n)&&t.at-n>8*864e5},a.checkLog=function(t){return t.textContent=a.t("md.loading"),t.className="au-res",NSStore.logCheck().then(function(n){return n?n.ok?(t.textContent=a.t("au.ck_ok",{n:n.sealed})+(n.unsealed?" "+a.t("au.ck_old",{n:n.unsealed}):""),t.className="au-res ok",n):(t.className="au-res bad",t.innerHTML=c(a.t("au.ck_bad",{n:n.bad.length}))+"<ul>"+n.bad.slice(0,20).map(function(e){return"<li>"+c(e.kind==="changed"?a.t("au.ck_changed",{d:w(e.at)}):e.kind==="tail"?a.t("au.ck_tail",{d:w(e.at)}):a.t("au.ck_missing",{a:e.after?w(e.after):"—",b:w(e.at)}))+"</li>"}).join("")+"</ul>",n):(t.textContent=a.t("au.ck_local"),n)},function(){t.textContent=a.t("au.ck_local")})},a.showVersion=function(t){var n=M("ns-ver",a.t("au.vert"));return n.innerHTML='<p class="soft">'+c(a.t("md.loading"))+"</p>",NSStore.get("ver",t).then(function(e){if(!e||!e.rec){n.innerHTML='<p class="soft">'+c(a.t("au.vergone"))+"</p>";return}var r=e.rec,u=Array.isArray(r.items)?r.items:Array.isArray(r.lines)?r.lines:[],o=[];(function i(s,d){Object.keys(s||{}).forEach(function(l){if(!(!d&&/^(id|created|updated|items|lines)$/.test(l))){var f=s[l],p=d?d+"."+l:l;f&&typeof f=="object"?i(f,p):f!==""&&f!=null&&o.push([p,/^data:/.test(String(f))?"[picture]":String(f)])}})})(r,""),n.innerHTML='<p class="soft">'+c(a.t("au.verp",{d:w(e.at),w:e.who||m("thisdev"),a:H(e.act)}))+"</p>"+(u.length?'<div class="tbl-wrap"><table class="tbl au-vt"><thead><tr><th>#</th><th>'+c(a.t("au.v_desc"))+'</th><th class="n">'+c(a.t("au.v_qty"))+'</th><th class="n">'+c(a.t("au.v_rate"))+'</th><th class="n">GST %</th><th class="n">'+c(a.t("au.v_amt"))+"</th></tr></thead><tbody>"+u.map(function(i,s){return"<tr><td>"+(s+1)+"</td><td>"+c(i.desc||i.nm||i.a||i.head||"")+'</td><td class="n">'+c(i.qty==null?"":i.qty)+'</td><td class="n">'+c(i.rate==null?"":i.rate)+'</td><td class="n">'+c(i.gst==null?"":i.gst)+'</td><td class="n">'+c(i.amt!=null?i.amt:i.amount!=null?i.amount:i.qty!=null&&i.rate!=null?a.r2(v(i.qty)*v(i.rate)*(1-v(i.disc)/100)):"")+"</td></tr>"}).join("")+"</tbody></table></div>":"")+'<dl class="au-vd">'+o.slice(0,120).map(function(i){return"<dt>"+c(q(i[0]))+"</dt><dd>"+c(i[1].length>200?i[1].slice(0,197)+"...":i[1])+"</dd>"}).join("")+"</dl>"})},document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("[data-au-ver]");n&&(t.preventDefault(),a.showVersion(n.getAttribute("data-au-ver")))}),a.guard=function(t){return t=t||{},NSStore.meta("pin").catch(function(){return null}).then(function(n){return t.nopin&&(n=null),!n&&!t.why?{why:""}:new Promise(function(e,r){var u=a.el("dialog",{class:"b1-dlg au-g","aria-labelledby":"au-g-h"});u.innerHTML='<form method="dialog" novalidate><div class="dlg-h"><h2 id="au-g-h"></h2></div><div class="dlg-b">'+(t.msg?'<p class="au-msg"></p>':"")+(n?'<div class="f"><label for="au-g-pin">'+c(m("pin"))+'</label><input id="au-g-pin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" dir="ltr"></div>':"")+(t.why?'<div class="f"><label for="au-g-why">'+c(a.t(t.why==="need"?"au.whyneed":"au.whyask"))+'</label><textarea id="au-g-why" rows="2" maxlength="300"></textarea></div>':"")+'<p class="au-err bad" aria-live="assertive"></p><div class="quick"><button type="submit" class="btn '+(t.danger?"danger":"primary")+'" value="ok"></button> <button type="button" class="btn" data-no></button></div></div></form>',h("h2",u).textContent=t.title||a.t("au.confirm"),t.msg&&(h(".au-msg",u).textContent=t.msg),h("[type=submit]",u).textContent=t.ok||a.t("au.ok"),h("[data-no]",u).textContent=a.t("au.no"),document.body.appendChild(u);var o=!1;function i(s,d){if(!o)if(o=!0,u.close(),u.remove(),d){var l=new Error("closed");l.quiet=!0,r(l)}else e(s)}h("[data-no]",u).addEventListener("click",function(){i(null,!0)}),u.addEventListener("cancel",function(){i(null,!0)}),h("form",u).addEventListener("submit",function(s){s.preventDefault();var d=h("#au-g-why",u),l=d?d.value.trim():"",f=h(".au-err",u);if(t.why==="need"&&!l){f.textContent=a.t("au.whyreq"),d.focus();return}(n?a.pin.check(h("#au-g-pin",u).value):Promise.resolve(!0)).then(function(p){if(!p){f.textContent=m("pin_wrong"),h("#au-g-pin",u).value="",h("#au-g-pin",u).focus();return}i({why:l})})}),u.showModal?u.showModal():u.setAttribute("open",""),setTimeout(function(){var s=h("input,textarea",u);s&&s.focus()},30)})})},a.cancelDoc=function(t,n){if(n=n||{},!t||!t.id)return Promise.resolve(null);var e=[t.no,t.buyer&&t.buyer.name].filter(Boolean).join(" · ");return t.cancelled?a.uncancelDoc(t):a.guard({title:a.t("au.cxt",{n:e}),msg:a.t(n.fromDelete?"au.cxdel":"au.cxp"),why:"need",ok:a.t("au.cxok"),danger:1,nopin:1}).then(function(r){return NSStore.cancel(t.id,r.why)}).then(function(r){return a.toast(a.t("au.cxdone",{n:t.no||""})),document.dispatchEvent(new CustomEvent("ns-data")),r},function(r){return r.quiet||a.toast(r.message,"bad"),null})},a.uncancelDoc=function(t){return a.guard({title:a.t("au.uncxt",{n:t.no||""}),msg:a.t("au.uncxp"),why:"need",ok:a.t("au.uncxok")}).then(function(n){return NSStore.uncancel(t.id,n.why)}).then(function(n){return a.toast(a.t("au.uncxdone",{n:t.no||""})),document.dispatchEvent(new CustomEvent("ns-data")),n},function(n){return n.quiet||a.toast(n.message,"bad"),null})},a.cxPill=function(t){return t&&t.cancelled?' <span class="pill cx" title="'+c(t.cancelled.why||"")+'">'+c(a.t("au.cxpill"))+"</span>":""},a.cxBtn=function(t,n){if(!t||!t.id)return"";var e=a.t(t.cancelled?"au.uncxb":"au.cxb"),r=/(^|\s)ib(\s|$)/.test(n||"")&&a.icSvg;return'<button type="button" class="'+(n||"btn sm")+'" data-au-cx="'+c(t.id)+'" title="'+c(e)+'" aria-label="'+c(e)+'">'+(r?a.icSvg(t.cancelled?"reset":"x"):c(e))+"</button>"},document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("[data-au-cx]");if(n){t.preventDefault(),t.stopPropagation();var e=n.hasAttribute("data-close-box")&&n.closest("dialog");e&&e.close(),NSStore.get("doc",n.getAttribute("data-au-cx")).then(function(r){r&&a.cancelDoc(r)})}},!0);function Y(){var t=document.querySelector("dialog#app-form[open]"),n=window.NSApp,e=t&&n&&n.vh&&n.vh().cur(),r=e&&e.rec,u=t&&t.querySelector(".dlg-foot");if(!(!u||u.querySelector("[data-au-cxf]")||!r||!r.id||!r.no)&&!(!r.cancelled&&!(window.NSBooks&&NSBooks.role(r))&&!/^(challan|note|cashmemo|self|expinv)$/.test(r.type||""))){var o=a.el("button",{type:"button",class:"btn"+(r.cancelled?"":" danger"),"data-au-cxf":r.id},c(a.t(r.cancelled?"au.uncxb":"au.cxb")));if(u.insertBefore(o,u.querySelector("[data-close]")),r.cancelled){Array.prototype.forEach.call(u.querySelectorAll("[type=submit]"),function(d){d.disabled=!0});var i=a.el("p",{class:"au-cxnote",role:"note"},'<span class="pill cx">'+c(a.t("au.cxpill"))+"</span> "+c(r.cancelled.why||"")),s=u.parentNode;s.insertBefore(i,s.firstChild)}o.addEventListener("click",function(){NSStore.get("doc",r.id).then(function(d){return d&&a.cancelDoc(d)}).then(function(d){d&&(t.removeAttribute("data-dirty"),a.vsLeave?a.vsLeave(null,t):t.close())})})}}var B=0;new MutationObserver(function(){B||(B=setTimeout(function(){B=0,Y()},30))}).observe(document.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]});function $(t){return btoa(String.fromCharCode.apply(null,new Uint8Array(t)))}function W(t){return Uint8Array.from(atob(t),function(n){return n.charCodeAt(0)})}function R(t,n){return crypto.subtle.importKey("raw",new TextEncoder().encode(String(t)),"PBKDF2",!1,["deriveBits"]).then(function(e){return crypto.subtle.deriveBits({name:"PBKDF2",salt:n,iterations:15e4,hash:"SHA-256"},e,256)}).then($)}var y="ns-unlocked",x="ns-pin-on";function S(t,n){try{if(n===void 0)return sessionStorage.getItem(t);n===null?sessionStorage.removeItem(t):sessionStorage.setItem(t,n)}catch{return null}}function N(t,n){try{if(n===void 0)return localStorage.getItem(t);n===null?localStorage.removeItem(t):localStorage.setItem(t,n)}catch{return null}}a.pin={get:function(){return NSStore.meta("pin")},set:function(t,n){var e=crypto.getRandomValues(new Uint8Array(16));return R(t,e).then(function(r){return N(x,"1"),S(y,String(Date.now())),NSStore.meta("pin",{salt:$(e),hash:r,mins:+n||15,on:Date.now()})})},mins:function(t){return NSStore.meta("pin").then(function(n){if(n)return n.mins=+t||15,NSStore.meta("pin",n)})},check:function(t){return NSStore.meta("pin").then(function(n){return n?R(t,W(n.salt)).then(function(e){return e===n.hash}):!0})},remove:function(){return N(x,null),NSStore.meta("pin",null)},lock:function(){return S(y,null),_()}};var P=15,E=Date.now(),C=0,j=0;function Z(){var t=h("#ns-lock");if(t)return t;t=a.el("div",{id:"ns-lock",role:"dialog","aria-modal":"true","aria-labelledby":"ns-lock-h"}),t.innerHTML='<form class="lk" novalidate><h2 id="ns-lock-h">'+c(m("pin_enter"))+'</h2><p class="soft">'+c(m("pin_why"))+'</p><label for="ns-lock-in" class="sr">'+c(m("pin"))+'</label><input id="ns-lock-in" type="password" inputmode="numeric" autocomplete="off" maxlength="8" dir="ltr"><p class="lk-msg" aria-live="assertive"></p><button type="submit" class="btn primary">'+c(m("unlock"))+'</button><button type="button" class="link" data-forgot>'+c(m("forgot"))+'</button><div class="lk-forgot" hidden><p>'+c(m("forgotp"))+'</p><button type="button" class="btn danger" data-erase>'+c(m("erase"))+'</button><label class="btn" data-rest hidden>'+c(a.t("md.restore"))+'<input type="file" accept=".nsbiz,.json,application/json" hidden></label></div></form>',document.body.appendChild(t);var n=h("form",t),e=h("input",t),r=h(".lk-msg",t);return n.addEventListener("submit",function(u){if(u.preventDefault(),Date.now()<j){r.textContent=m("pin_wait",{n:Math.ceil((j-Date.now())/1e3)});return}a.pin.check(e.value).then(function(o){if(o){C=0,S(y,String(Date.now())),E=Date.now(),t.remove(),document.documentElement.classList.remove("pin-wait");return}C++,e.value="",r.textContent=m("pin_wrong"),C>=5&&(j=Date.now()+3e4,C=0,r.textContent=m("pin_wait",{n:30}))})}),h("[data-forgot]",t).addEventListener("click",function(){h(".lk-forgot",t).hidden=!1}),h("[data-erase]",t).addEventListener("click",function(){a.okSync(m("erase_c1"))&&prompt(a.t("my.wipe.c2"))==="DELETE"&&NSStore.importAll({},!0,{wipe:!0}).then(function(){N(x,null),S(y,String(Date.now())),h("[data-erase]",t).hidden=!0,h("[data-rest]",t).hidden=!1,r.textContent=m("erased")})}),h("[data-rest] input",t).addEventListener("change",function(u){var o=u.target.files[0];o&&a.restoreFromFile(o).then(function(){return a.pin.remove()}).then(function(){location.reload()},function(){})}),setTimeout(function(){e.focus()},30),t}function _(){return NSStore.meta("pin").then(function(t){var n=document.documentElement;if(!t)return N(x,null),n.classList.remove("pin-wait"),!1;N(x,"1"),P=+t.mins||15;var e=+S(y)||0;return e&&Date.now()-Math.max(e,E)<P*6e4?(n.classList.remove("pin-wait"),!1):(S(y,null),Z(),n.classList.remove("pin-wait"),!0)}).catch(function(){document.documentElement.classList.remove("pin-wait")})}function Q(){E=Date.now(),S(y)&&S(y,String(E))}function F(){return(document.getElementById("my-app")||document.getElementById("app"))&&!document.documentElement.classList.contains("embed")}F()&&N(x)==="1"&&!S(y)&&document.documentElement.classList.add("pin-wait");function G(){if(!F()){document.documentElement.classList.remove("pin-wait");return}NSStore.ready().then(_),["pointerdown","keydown"].forEach(function(t){document.addEventListener(t,Q,{passive:!0})}),setInterval(function(){S(y)&&Date.now()-E>P*6e4&&_()},3e4),document.addEventListener("visibilitychange",function(){document.visibilityState==="visible"&&!h("#ns-lock")&&_()})}a.sample={has:function(t){return["biz","party","item","doc"].some(function(n){return(t[n]||[]).some(function(e){return e.sample||/ \(sample\)$/.test(e.name||e.desc||"")})})},remove:function(){var t=0,n={};return NSStore.list("biz").then(function(e){return e.forEach(function(r){(r.sample||/ \(sample\)$/.test(r.name||""))&&(n[D(r.name)]=1)}),NSStore.list("doc")}).then(function(e){return Promise.all(e.filter(function(r){return!r.sample&&n[D(r.seller&&r.seller.name)]}).map(function(r){return t++,NSStore.del("doc",r.id).catch(function(){})}))}).then(function(){return Promise.all(["doc","party","item","biz"].map(function(e){return NSStore.list(e).then(function(r){return Promise.all(r.filter(function(u){return u.sample||/ \(sample\)$/.test(u.name||u.desc||"")}).map(function(u){return t++,NSStore.del(e,u.id,{hard:!0})}))})}))}).then(function(){return Promise.all([NSStore.list("party"),NSStore.list("item"),NSStore.meta("groups")]).then(function(e){var r=e[2];if(!(!r||typeof r!="object")){var u=e[0].concat(e[1]).map(function(i){return i.group}),o=!1;if(["party","item"].forEach(function(i){var s=Array.isArray(r[i])?r[i]:[];r[i]=s.filter(function(d){var l=d.sample&&u.indexOf(d.id)<0&&!s.some(function(f){return f.under===d.id&&!f.sample});return l&&(o=!0),!l})}),o)return NSStore.meta("groups",r)}})}).then(function(){return NSStore.list("biz")}).then(function(e){return NSStore.meta("settings").then(function(r){if(r&&r.defBiz&&!e.some(function(u){return u.id===r.defBiz}))return r.defBiz=e[0]?e[0].id:"",NSStore.meta("settings",r)})}).then(function(){return t})},note:function(){return'<div class="b1-sample" role="note"><span>'+c(m("samp_on"))+'</span><button type="button" class="btn sm" data-sample-rm>'+c(m("samp_rm"))+"</button></div>"}},document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("[data-sample-rm]");!n||!a.okSync(m("samp_rmc"))||a.sample.remove().then(function(e){a.toast(m("samp_gone",{n:e})),document.dispatchEvent(new CustomEvent("ns-data"))})}),a.nextInvNo=function(t,n,e,r,u){return a.nextNo(t,{type:"invoice",seller:n||"",date:e,cfg:r||{},def:"INV",sub:u||""}).no};function z(t,n){var e=t.split("-"),r=+e[0],u=+e[1]-1+n,o=+e[2];r+=Math.floor(u/12),u=(u%12+12)%12;var i=new Date(r,u+1,0).getDate();return r+"-"+String(u+1).padStart(2,"0")+"-"+String(Math.min(o,i)).padStart(2,"0")}a.addMonths=z,a.recurringMade=function(t){var n={};return(t||[]).forEach(function(e){e&&e.recOf&&((n[e.recOf]||(n[e.recOf]={}))[e.recFor]=1)}),n},a.recurringDue=function(t,n){var e=[],r=(t||[]).filter(function(o){var i=o&&o.rec;return i&&i.every&&!i.stop&&o.date});if(!r.length)return e;var u=a.recurringMade(t);return r.forEach(function(o){var i=o.rec,s=u[o.id]||{},d=[];if(window.NSReuse)d=NSReuse.dueDates(o,s,n);else{for(var l=i.every==="quarter"?3:1,f=1;f<200;f++){var p=z(o.date,f*l);if(p>n||i.until&&p>i.until)break;var g=p.slice(0,7);s[g]||d.push({date:p,period:g})}d=d.slice(-3)}d.forEach(function(b){e.push({tpl:o,date:b.date,period:b.period})})}),e.sort(function(o,i){return o.date.localeCompare(i.date)})},a.repLabel=function(t){return a.t(t==="month"?"b1.rep_m":t==="quarter"?"b1.rep_q":"cap.rep_"+t)},a.recurringMake=function(t,n,e){var r=t.tpl,u=JSON.parse(JSON.stringify(r)),o=r.due?NSBooks.daysBetween(r.date,r.due):0;return["id","created","updated","rec","irn","einv","paidBy","invNo","nextNo","nextType","fromId"].forEach(function(i){delete u[i]}),u.date=t.date,u.due=r.due?NSBooks.addDays(t.date,o):"",u.status="unpaid",u.recOf=r.id,u.recFor=t.period,u.no=a.nextInvNo(n,r.seller&&r.seller.name,t.date,e),(a.creditAskDoc?a.creditAskDoc(u):Promise.resolve()).then(function(){return NSStore.put("doc",u)})};var U=["/assets/vendor/xlsx-0.20.3.full.min.js",""];function tt(t,n){for(var e=String(t).replace(/[\[\]:*?\/\\]/g," ").trim().slice(0,28)||"Sheet",r=e,u=2;n[e.toLowerCase()];)e=r.slice(0,25)+" "+u++;return n[e.toLowerCase()]=1,e}a.xlsx=function(t,n){return a.toast(m("xl_making")),a.loadJs(U[0],U[1]).then(function(){var e=window.XLSX,r=e.utils.book_new(),u={};n.forEach(function(o){var i=e.utils.aoa_to_sheet(o.rows.length?o.rows:[[m("xl_none")]]),s={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};Object.keys(i).forEach(function(d){if(!(d.charAt(0)==="!"||/^[A-Z]+1$/.test(d))){var l=i[d],f=typeof l.v=="string"&&/^(\d{2})-([A-Z][a-z]{2})-(\d{4})$/.exec(l.v);f&&s[f[2]]!=null?(l.t="n",l.v=Math.round((Date.UTC(+f[3],s[f[2]],+f[1])-Date.UTC(1899,11,30))/864e5),l.z="dd-mmm-yyyy"):l.t==="n"&&Math.round(l.v*100)!==Math.round(l.v)*100?l.z="#,##0.00":l.t==="n"&&Math.abs(l.v)>=1e3&&(l.z="#,##0")}}),i["!cols"]=(o.rows[0]||[]).map(function(d,l){return{wch:Math.min(48,Math.max(8,o.rows.reduce(function(f,p){return Math.max(f,String(p[l]==null?"":p[l]).length)},0)+2))}}),e.utils.book_append_sheet(r,i,tt(o.name,u))}),r.Props={Title:t.replace(/\.xlsx$/,""),Author:"Nivesh Sahayak",Company:"Nivesh Sahayak"},e.writeFile(r,t),a.toast(m("xl_saved",{file:t}))}).catch(function(){a.toast(m("xl_fail"),"bad")})};var L={invoice:"Invoice",cashmemo:"Cash memo",credit:"Credit note",debit:"Debit note",receipt:"Receipt",adv:"Advance received",ref:"Refund paid",voucher:"Payment",pbill:"Purchase bill",pret:"Purchase return",exp:"Expense",ob:"Opening balance",self:"Self invoice",pharma:"Pharmacy bill",resto:"Restaurant bill",lr:"Lorry receipt",fee:"Fee receipt",job:"Service bill",rabill:"RA bill",contra:"Contra"};L.jewel="Jewellery bill",L.garment="Garment bill",L.gjob="Service bill";function I(t){var n=t.type||"invoice";return L[n==="note"||n==="receipt"&&t.kind!=="pay"?t.kind:n==="pbill"&&t.kind==="return"?"pret":n]||n}function J(t,n,e){return(!n||t.date>=n)&&(!e||t.date<=e)}function T(t,n,e){if(t.length<2)return t;var r=t[0].map(function(u,o){var i=t.slice(1).filter(function(s){return typeof s[o]=="number"});return o<n||!i.length?"":i.reduce(function(s,d){return k(s+d[o])},0)});return r[0]=e||"Total",t.concat([r])}var nt=a.reports={sales:function(t,n,e){var r=NSBooks,u=[["Date","Document","Number","Party","GSTIN","State","Taxable value","CGST","SGST/UTGST","IGST","TCS","Round off","Total","Due date","Status"]];return t.filter(function(o){return/^(sale|sret|sdeb)$/.test(r.role(o))&&J(o,n,e)}).sort(function(o,i){return(o.date||"").localeCompare(i.date||"")}).forEach(function(o){var i=r.itemTotals(o),s=r.role(o)==="sret"?-1:1;u.push([a.fmtDate(o.date),I(o),o.no||"",r.partyName(o),o.buyer&&o.buyer.gstin||"",a.stateName(o.pos||o.buyer&&o.buyer.state||"")||"",s*i.taxable,s*i.cgst,s*i.sgst,s*i.igst,s*(i.tcs||0),s*i.round,s*i.total,a.fmtDate(o.due||""),o.status==="paid"?"Paid":r.role(o)==="sale"?"Not paid":""])}),{name:"Sales register",rows:T(u,6)}},purchases:function(t,n,e){var r=NSBooks,u=[["Date","Document","Bill number","Supplier / payee","GSTIN","Taxable value","CGST","SGST","IGST","TCS","Total","Paid"]];return t.filter(function(o){return/^(buy|pret|exp)$/.test(r.role(o))&&J(o,n,e)}).sort(function(o,i){return(o.date||"").localeCompare(i.date||"")}).forEach(function(o){if(o.type==="exp"){var i=v(o.amount),s=v(o.gst),d=o.itc&&s?k(i*s/(100+s)):0,l=o.inter?d:0,f=o.inter?0:k(d/2);u.push([a.fmtDate(o.date),"Expense: "+(o.cat||""),o.no||o.billNo||"",r.partyName(o),o.gstin||"",k(i-d),f,o.inter?0:k(d-f),l,0,i,o.mode==="credit"?"No":"Yes"]);return}var p=r.itemTotals(o),g=r.role(o)==="pret"?-1:1;u.push([a.fmtDate(o.date),I(o),o.no||"",r.partyName(o),o.buyer&&o.buyer.gstin||"",g*p.taxable,g*p.cgst,g*p.sgst,g*p.igst,g*(p.tcs||0),g*p.total,""])}),{name:"Purchase register",rows:T(u,5)}},dues:function(t,n,e,r,u){var o=NSBooks,i=o.bills(t,n),s={},d={};(e||[]).forEach(function(f){d[D(f.name)]=f}),i.bills.filter(function(f){return f.side===u}).forEach(function(f){var p=D(f.party);(s[p]=s[p]||{name:f.party,list:[]}).list.push(f)});var l=[[u==="recv"?"Customer":"Supplier","Phone","Credit limit","Credit days","0-30 days","31-60 days","61-90 days","Over 90 days","Total due","Past due date","Over credit limit"]];return Object.keys(s).sort(function(f,p){return s[f].name.localeCompare(s[p].name)}).forEach(function(f){var p=d[f]||{},g=s[f].list.map(function(A){return A.due||!p.cdays?A:Object.assign({},A,{due:o.addDays(A.date,p.cdays)})}),b=o.ageing(g,r,!0),V=k(b[0]+b[1]+b[2]+b[3]);l.push([s[f].name,p.phone||"",v(p.climit)||"",v(p.cdays)||"",b[0],b[1],b[2],b[3],V,o.overdue(g,r),v(p.climit)&&V>v(p.climit)?"Yes":""])}),{name:u==="recv"?"Dues to receive":"Dues to pay",rows:T(l,4)}},stock:function(t,n,e,r,u){var o=[["Item","Category","Unit","Opening","In","Out","Adjusted","Closing","Average cost","Value"]];if(!window.NSStock)return{name:"Stock summary",rows:o};var i={};return(n||[]).forEach(function(s){i[D(s.desc)]=s.cat||""}),NSStock.summary(t,n||[],e,r,u).items.forEach(function(s){o.push([s.name,i[s.k]||"",s.unit||"",s.open,s.inq,s.outq,s.adj,s.close,s.cost,s.value])}),{name:"Stock summary",rows:T(o,9)}},statement:function(t,n,e,r,u,o){var i=NSBooks.statement(t,n,e,u,o),s=function(l){return l},d=[["Date","Document","Number","Debit","Credit","Balance (+ they owe you)"]];return d.push([a.fmtDate(u),"Opening balance","","","",s(i.open)]),i.rows.forEach(function(l){d.push([a.fmtDate(l.date),I(l.d),l.d.no||"",l.dr||"",l.cr||"",l.bal])}),d.push(["","Closing balance","",i.dr,i.cr,i.close]),{name:r,rows:d}},items:function(t){var n=[["Item","Category","Item code","HSN/SAC","Unit","MRP","Retail rate","Wholesale rate","Purchase price","GST %"]];return(t||[]).slice().sort(function(e,r){return String(e.cat||"").localeCompare(String(r.cat||""))||String(e.desc).localeCompare(String(r.desc))}).forEach(function(e){n.push([e.desc,e.cat||"",e.code||"",e.hsn||"",e.unit||"",v(e.mrp)||"",v(e.rate)||"",v(e.wrate)||"",v(e.prate)||"",e.gst===""||e.gst==null?"":v(e.gst)])}),{name:"Items and prices",rows:n}},log:function(t){var n=[["When","Who","Site","Action","Record","Number","Name","Changes"]];return t.slice().sort(function(e,r){return e.at-r.at}).forEach(function(e){n.push([w(e.at),e.who||"This device",e.site||"",{add:"Added",edit:"Changed",del:"Deleted",restore:"Restored",import:"Backup restored"}[e.act]||e.act,e.type||e.store||"",e.no||"",e.name||"",(e.ch||[]).map(function(r){return r[0]+": "+(r[1]||"-")+" -> "+(r[2]||"-")}).join("; ")||(e.act==="import"?e.n+" records":"")])}),{name:"Edit history",rows:n}}};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",G):G()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* mfgcore.js */
try{(function(tt){"use strict";function c(n){var e=parseFloat(String(n??"").replace(/,/g,""));return isFinite(e)?e:0}function O(n){return Math.round((+n+Number.EPSILON)*100)/100}function k(n){return Math.round((+n+Number.EPSILON)*1e3)/1e3}function p(n){return String(n||"").trim().toLowerCase().replace(/\s+/g," ")}function z(n){var e={};return(n||[]).forEach(function(r){r&&r.desc&&(e[p(r.desc)]=r)}),e}function G(n){return JSON.parse(JSON.stringify(n))}var x="JW ";function F(n){return x+String(n&&n.name||n||"").trim()}function nt(n){return String(n||"").indexOf(x)===0}var rt={no:"nos",number:"nos",numbers:"nos",pc:"pcs",piece:"pcs",pieces:"pcs",kgs:"kg",kilogram:"kg",g:"gm",gms:"gm",gram:"gm",grams:"gm",l:"ltr",ltrs:"ltr",litre:"ltr",liter:"ltr",litres:"ltr",m:"mtr",mtrs:"mtr",metre:"mtr",meter:"mtr",boxes:"box",bags:"bag",strips:"strip",bottles:"bottle",btl:"bottle",pkt:"pack",packet:"pack",packs:"pack",dozens:"dozen",doz:"dozen",dz:"dozen",tonne:"ton",tons:"ton",mt:"ton",quintal:"qtl",ctn:"carton",cartons:"carton",sets:"set",pairs:"pair",rolls:"roll",cms:"cm",mls:"ml","sq. ft":"sq ft",sqft:"sq ft","sq.ft":"sq ft"};function g(n){var e=p(n).replace(/\.$/,"");return rt[e]||e}var J=[["kg",1e3,"gm"],["ltr",1e3,"ml"],["ton",1e3,"kg"],["qtl",100,"kg"],["dozen",12,"nos"],["dozen",12,"pcs"],["mtr",100,"cm"],["km",1e3,"mtr"]],C=J.slice(),N=[];function et(n){return N=(n||[]).filter(function(e){return e&&e.sym}),C=J.slice(),N.forEach(function(e){var r=e.compound;r&&r.second&&c(r.per)>0&&g(r.second)!==g(e.sym)&&C.push([g(e.sym),c(r.per),g(r.second)])}),N}function it(){return N}function R(n){if(!n)return[];var e={},r=[],i=g(n.unit);return[].concat(n.alt?[n.alt]:[],n.alts||[]).forEach(function(o){var t=o&&g(o.unit);!t||t===i||e[t]||!(c(o.per)>0)||(e[t]=1,r.push({unit:String(o.unit).trim(),per:c(o.per)}))}),r}function _(n){var e=R(n);return e.length?e[0]:null}function Y(n,e){for(var r=0;r<C.length;r++){var i=C[r];if(i[0]===n&&i[2]===e)return i[1];if(i[2]===n&&i[0]===e)return 1/i[1]}return 0}function Z(n,e){if(!n||!e)return 1;var r=g(e),i=g(n.unit);if(!i||r===i)return 1;var o=R(n).filter(function(t){return g(t.unit)===r})[0];return o?o.per:Y(r,i)||1}function ut(n,e){if(!n||!String(e||"").trim()||!String(n.unit||"").trim())return!0;var r=g(e),i=g(n.unit);return r===i||R(n).some(function(o){return g(o.unit)===r})||!!Y(r,i)}function ot(n){if(!n||!n.unit)return[];var e=g(n.unit),r=[n.unit],i={};return i[e]=1,R(n).forEach(function(o){var t=g(o.unit);i[t]||(i[t]=1,r.push(o.unit))}),C.forEach(function(o){var t=o[0]===e?o[2]:o[2]===e?o[0]:"";if(t&&!i[t]){i[t]=1;var s=N.filter(function(a){return g(a.sym)===t})[0];r.push(s?s.sym:t.charAt(0).toUpperCase()+t.slice(1))}}),r}function Q(n,e,r){var i=[].concat(r||"qty"),o=Z(n,e&&e.unit);if(o===1)return e;var t=Object.assign({},e);return t.unit=n.unit||"",i.forEach(function(s){t[s]!==""&&t[s]!=null?t[s]=k(c(t[s])*o):s==="qty"&&(t.qty=o)}),t.rate!==""&&t.rate!=null&&(t.rate=Math.round(c(t.rate)/o*1e4)/1e4),t}function K(n,e){var r=_(n);if(!r||!e)return null;var i=e<0?-1:1,o=Math.abs(e),t=Math.floor(k(o/r.per)+1e-9),s=k(o-t*r.per);return{a:i*t,b:i*s,unit:r.unit,base:n.unit||"",per:r.per}}function st(n,e){var r=K(n,e);return!r||!r.a?"":r.a+" "+r.unit+(r.b?" + "+r.b+" "+r.base:"")}function D(n){return n?n.boms&&n.boms.length?n.boms.slice().sort(function(e,r){return String(e.from||"").localeCompare(String(r.from||""))||String(e.name||"").localeCompare(String(r.name||""))}):n.bom&&(n.bom.lines||[]).length?[Object.assign({name:"",from:""},n.bom)]:[]:[]}function P(n,e,r){var i=D(n);if(!i.length)return null;if(r!=null&&r!==""){var o=i.filter(function(s){return p(s.name)===p(r)})[0];if(o)return o}var t=i.filter(function(s){return!s.from||!e||s.from<=e});return t.length?t[t.length-1]:i[0]}function at(n,e,r,i){var o=G(n||{}),t=D(o).map(G),s=r??e.name,a=-1;t.forEach(function(f,b){p(f.name)===p(s)&&(a=b)});var l={name:String(e.name||"").trim(),from:e.from||"",per:c(e.per)||1,lines:e.lines||[],by:(e.by||[]).filter(function(f){return f.desc})};a>=0?t[a]=l:t.push(l),o.boms=t;var u=P(o,i||"");return o.bom={per:u.per,lines:u.lines},u.by&&u.by.length&&(o.bom.by=u.by),o}function ct(n,e,r){var i=G(n||{}),o=D(i).filter(function(s){return p(s.name)!==p(e)});if(!o.length)return delete i.boms,delete i.bom,i;i.boms=o;var t=P(i,r||"");return i.bom={per:t.per,lines:t.lines},i}function ft(n,e,r,i,o){o=o||{};var t=z(n),s=o.use||{},a=o.ver||{},l={},u=[],f=[],b=null,m=t[p(e)],h=P(m,i,a[p(e)]);if(!h)return{ok:!1,err:"nobom",raw:[],subs:[],tree:null};function S(j,M,T,w,L){var d=p(j),B=t[d],v={desc:B?B.desc:j,qty:k(M),unit:B&&B.unit||"",level:w,kids:[]};if(b)return v;if(T.indexOf(d)>=0)return b=T.concat([d]).map(function(y){return t[y]?t[y].desc:y}),v;if(w>12)return b=T.map(function(y){return t[y]?t[y].desc:y}),v;if(L=L||(w>0&&!s[d]?P(B,i,a[d]):null),!L)return l[d]||(l[d]={desc:v.desc,qty:0,unit:v.unit},u.push(d)),l[d].qty=k(l[d].qty+M),v.raw=!0,v;v.ver=L.name||"",w>0&&f.push({desc:v.desc,qty:k(M),unit:v.unit,level:w,ver:v.ver});var yt=c(L.per)||1;return(L.lines||[]).forEach(function(y){var dt=t[p(y.desc)],H=c(y.qty)*Z(dt,y.unit)*M/yt;H&&v.kids.push(S(y.desc,H,T.concat([d]),w+1))}),v}var I=S(e,c(r),[],0,h);return b?{ok:!1,err:"loop",loop:b,raw:[],subs:[],tree:I}:{ok:!0,ver:h.name||"",raw:u.map(function(j){return l[j]}),subs:f,tree:I}}function lt(n,e,r){var i=z(n),o={};function t(l,u){if(l===p(e))return u;if(o[l])return null;o[l]=1;var f=null;return D(i[l]).forEach(function(b){(b.lines||[]).forEach(function(m){f||(f=t(p(m.desc),u.concat([m.desc])))})}),f}for(var s=0;s<(r||[]).length;s++){var a=t(p(r[s].desc),[e,r[s].desc]);if(a)return a}return null}function X(n){return O((n||[]).reduce(function(e,r){return e+c(r.qty)*c(r.rate)},0))}function mt(n,e,r,i){var o=X(r),t=O(c(n)+c(e)),s=O(t-o),a=c(i);return{raw:O(c(n)),extra:O(c(e)),by:o,gross:t,total:s,per:a?O(s/a):0,tooBig:o>t}}function U(n,e,r){return(e||[]).map(function(i){return Q(n[p(i&&i.desc)],i,r)})}function pt(n,e){var r=z(e),i=[],o=!0;return(n||[]).forEach(function(t){if(t){if(o&&t.type!=="stk"&&t.items&&(t=Object.assign({},t,{items:U(r,t.items)})),t.type!=="stk"){i.push(t);return}if(o&&(t=Object.assign({},t),t.lines&&(t.lines=U(r,t.lines,t.kind==="jobin"?["back","lost"]:"qty")),t.out&&t.out.desc&&(t.out=Q(r[p(t.out.desc)],t.out)),t.by&&(t.by=U(r,t.by)),t.items&&/^(grn|rejin|rejout)$/.test(t.kind||"")&&(t.items=U(r,t.items))),t.kind==="make"&&(t.by||[]).length){i.push(t),t.by.forEach(function(u){u.desc&&c(u.qty)&&i.push(Object.assign({},t,{by:null,lines:[],out:{desc:u.desc,unit:u.unit,qty:c(u.qty),rate:c(u.rate),batch:""},_by:1}))});return}if(t.kind==="jobout"){i.push(Object.assign({},t,{kind:"move",from:t.gd||"",to:F(t.worker),lines:(t.lines||[]).map(function(u){return{desc:u.desc,unit:u.unit,qty:c(u.qty),batch:u.batch||""}}),_job:"out"}));return}if(t.kind==="jobin"){var s=F(t.worker),a=(t.lines||[]).filter(function(u){return c(u.back)}),l=(t.lines||[]).filter(function(u){return c(u.lost)});t.out&&t.out.desc&&c(t.out.qty)?(i.push(Object.assign({},t,{kind:"make",gd:s,by:null,lines:a.map(function(u){return{desc:u.desc,unit:u.unit,qty:c(u.back)}}),out:t.out,_job:"in"})),i.push(Object.assign({},t,{kind:"move",from:s,to:t.gd||"",lines:[{desc:t.out.desc,unit:t.out.unit,qty:c(t.out.qty),batch:t.out.batch||""}],_job:"in"}))):a.length&&i.push(Object.assign({},t,{kind:"move",from:s,to:t.gd||"",lines:a.map(function(u){return{desc:u.desc,unit:u.unit,qty:c(u.back)}}),_job:"in"})),l.length&&i.push(Object.assign({},t,{kind:"adj",gd:s,lines:l.map(function(u){return{desc:u.desc,unit:u.unit,qty:-c(u.lost),reason:"jwloss"}}),_job:"lost"}));return}i.push(t)}}),i}function V(n,e){return Math.floor((Date.parse(e+"T00:00:00Z")-Date.parse(n+"T00:00:00Z"))/864e5)}function bt(n,e){return new Date(Date.parse(n+"T00:00:00Z")+e*864e5).toISOString().slice(0,10)}function $(n,e){var r=new Date(Date.parse(n+"T00:00:00Z"));return r.setUTCFullYear(r.getUTCFullYear()+e),r.toISOString().slice(0,10)}function W(n,e){var r=p(e);return(n||[]).filter(function(i){return i&&(!r||p(i.seller&&i.seller.name)===r)})}function gt(n,e,r,i){var o=W(n,e),t={};o.forEach(function(a){a.type==="stk"&&a.kind==="jobin"&&a.ref&&(!r||a.date<=r)&&(t[a.ref]=t[a.ref]||[]).push(a)});var s=[];return o.filter(function(a){return a.type==="stk"&&a.kind==="jobout"&&(!r||a.date<=r)}).forEach(function(a){(a.lines||[]).forEach(function(l){var u=p(l.desc),f=0,b=0;(t[a.id]||[]).forEach(function(M){(M.lines||[]).forEach(function(T){p(T.desc)===u&&(f+=c(T.back),b+=c(T.lost))})});var m=c(l.qty),h=k(m-f-b),S=bt($(a.date,l.cap?3:1),-1),I=r?V(a.date,r):0,j={d:a,desc:l.desc,unit:l.unit||"",sent:k(m),back:k(f),lost:k(b),left:h,days:I,cap:!!l.cap,due:S,over:h>5e-4&&r>S,soon:h>5e-4&&r<=S&&V(r,S)<=30,ins:t[a.id]||[]};(i||h>5e-4)&&s.push(j)})}),s.sort(function(a,l){return a.d.date.localeCompare(l.d.date)})}var kt={nos:"NOS",no:"NOS",number:"NOS",numbers:"NOS",pcs:"PCS",pc:"PCS",piece:"PCS",pieces:"PCS",kg:"KGS",kgs:"KGS",kilogram:"KGS",g:"GMS",gm:"GMS",gms:"GMS",gram:"GMS",box:"BOX",boxes:"BOX",mtr:"MTR",m:"MTR",metre:"MTR",meter:"MTR",ltr:"LTR",l:"LTR",litre:"LTR",liter:"LTR",ml:"MLT",bag:"BAG",bags:"BAG",set:"SET",sets:"SET",doz:"DOZ",dozen:"DOZ",ton:"TON",tonne:"TON",mt:"MTS",qtl:"QTL",quintal:"QTL",sqm:"SQM",sqft:"SQF","sq ft":"SQF",roll:"ROL",rolls:"ROL",pack:"PAC",pkt:"PAC",packet:"PAC",btl:"BTL",bottle:"BTL",ctn:"CTN",carton:"CTN",gross:"GRS",strip:"STR",strips:"STR",pair:"PRS",pairs:"PRS",bundle:"BDL",bdl:"BDL",can:"CAN",drum:"DRM",tube:"TUB",unit:"UNT",units:"UNT",cm:"CMS",km:"KME"};function A(n){var e=p(n).replace(/\.$/,"");return kt[e]||(/^[A-Z]{3}$/.test(String(n||"").trim())?String(n).trim():"OTH")}function E(n){var e=String(n&&n.gstin||"").trim();return/^\d{2}/.test(e)?e.slice(0,2):String(n&&n.state||"").trim()}function vt(n,e){var r=+String(n).slice(0,4),i=r+"-04-01",o=r+"-09-30",t=r+"-10-01",s=r+1+"-03-31";return e?[{id:"h1",from:i,to:o,due:r+"-10-25"},{id:"h2",from:t,to:s,due:r+1+"-04-25"}]:[{id:"fy",from:i,to:s,due:r+1+"-04-25"}]}function ht(n,e,r,i){var o=W(n,e),t={};o.forEach(function(u){u.id&&(t[u.id]=u)});function s(u){return u.date>=r&&u.date<=i}var a=[],l=[];return o.filter(function(u){return u.type==="stk"&&u.kind==="jobout"&&s(u)}).sort(function(u,f){return u.date.localeCompare(f.date)}).forEach(function(u){var f=u.worker||{},b=E(u.seller)&&E(f)&&E(u.seller)!==E(f);(u.lines||[]).forEach(function(m){var h=c(m.gst),S=c(m.qty);a.push({gstin:f.gstin||"",state:E(f),name:f.name||"",dc:u.dc||u.no||"",date:u.date,type:m.cap?"Capital goods":"Inputs",desc:m.desc,uqc:A(m.unit),qty:k(S),value:O(S*c(m.rate)),igst:b?h:"",cgst:b?"":h/2,sgst:b?"":h/2,cess:""})})}),o.filter(function(u){return u.type==="stk"&&u.kind==="jobin"&&s(u)}).sort(function(u,f){return u.date.localeCompare(f.date)}).forEach(function(u){var f=t[u.ref]||{},b=u.worker||f.worker||{};(u.lines||[]).forEach(function(m){!c(m.back)&&!c(m.lost)||l.push({gstin:b.gstin||"",state:E(b),name:b.name||"",wdc:u.wdc||"",date:u.date,desc:m.desc,uqc:A(m.unit),qty:k(c(m.back)),odc:f.dc||f.no||"",odate:f.date||"",nature:u.nature||"",lossUqc:c(m.lost)?A(m.unit):"",loss:c(m.lost)?k(c(m.lost)):""})})}),{sent:a,back:l}}var q={num:c,r2:O,r3:k,key:p,JW:x,jwPlace:F,isJw:nt,altOf:_,factor:Z,toBase:Q,split:K,altText:st,bomList:D,pickBom:P,saveVersion:at,dropVersion:ct,explode:ft,bomLoop:lt,byValue:X,makeTotals:mt,expand:pt,pending:gt,periods:vt,itc04:ht,uqc:A,stateOf:E,addYears:$,days:V};q.setUnits=et,q.unitMaster=it,q.altsOf=R,q.unitOk=ut,q.unitsOf=ot,q.ukey=g,q.FIXED=J,typeof module<"u"&&module.exports?module.exports=q:tt.NSMfg=q})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* stockcore.js */
try{(function(U){"use strict";function O(o){var s=parseFloat(String(o??"").replace(/,/g,""));return isFinite(s)?s:0}function w(o){return Math.round((+o+Number.EPSILON)*100)/100}function q(o){return Math.round((+o+Number.EPSILON)*1e3)/1e3}function b(o){return String(o||"").trim().toLowerCase().replace(/\s+/g," ")}var Y={damage:1,own:1,sample:1,gift:1,lost:1,expired:1,short:1,jwloss:1},fe={found:1,extra:1};function Q(o){return b(o.seller&&o.seller.name)}function I(o){return o.qty===""||o.qty==null?1:O(o.qty)}function X(o){var s=O(o.rate);return w(s-s*O(o.disc)/100)}function B(o,s){return o&&o.kind==="service"||/^99/.test(String(s&&s.hsn||o&&o.hsn||"").replace(/\D/g,""))}function se(o){return String(o&&o.serial||"").split(/[,;\n]+/).map(function(s){return s.trim()}).filter(Boolean)}function V(o,s,h,l,c,u,i,f,e,r){return{k:o,name:s,unit:h,date:l.date||"",qty:q(c),rate:u,src:i,reason:f||"",d:l,g:String(e||"").trim(),batch:String(r&&r.batch||"").trim(),exp:String(r&&r.exp||"").trim(),sn:se(r)}}var D="main";function Z(o,s){return s==null||s===""?o.src!=="move":b(o.g||D)===b(s)}function F(){return U.NSMfg||(typeof require=="function"?require("./mfgcore.js"):null)}function _(o,s,h){var l=b(h),c={},u=[],i=F();i&&(o=i.expand(o,s)),(s||[]).forEach(function(e){e&&e.desc&&(c[b(e.desc)]=e)}),o=(o||[]).filter(function(e){return e&&(!l||Q(e)===l)}),Te(o,c),ve(o,c),(o||[]).forEach(function(e){if(!(l&&Q(e)!==l)&&!e.cancelled){var r=e.type||"invoice",n="",t=0;if(r==="stk"&&e.kind==="move"){(e.lines||[]).forEach(function(v){var S=String(v.desc||"").trim(),j=O(v.qty);if(!(!S||!j)){var T=b(S),M=c[T];[[e.from,-j],[e.to,j]].forEach(function(N){u.push(V(T,M?M.desc:S,v.unit||M&&M.unit||"",e,N[1],null,"move","",N[0],v))})}});return}if(r==="stk"&&e.kind==="make"){var a=e.out||{},p=String(a.desc||"").trim(),g=O(a.qty);if((e.lines||[]).forEach(function(v){var S=String(v.desc||"").trim(),j=O(v.qty);if(!(!S||!j)){var T=b(S),M=c[T];B(M,v)||u.push(V(T,M?M.desc:S,v.unit||M&&M.unit||"",e,-j,null,"use","",e.gd,v))}}),p&&g){var E=b(p),y=c[E];u.push(V(E,y?y.desc:p,a.unit||y&&y.unit||"",e,g,O(a.rate),"make","",e.gd,a))}return}if(!(r==="stk"&&e.kind==="lcost")){if(r==="stk"&&e.kind==="grn")n="grn";else if(r==="stk"&&e.kind==="rejout")n="rejo";else if(r==="stk"&&e.kind==="rejin")n="rej";else if(r==="stk"&&e.kind==="phys")n="phys";else if(r==="stk")n=e.kind==="open"?"open":"adj";else{var d=W(e);if(d==="sale")n="sale",t=-1;else if(d==="buy")n="buy",t=1;else if(d==="pret")n="pret",t=-1;else if(d==="sret")n="sret",t=1;else if(d==="dn")n="dn",t=-1;else if(d==="dnmove"||d==="dnjob"){if(d==="dnjob"&&ne[e.id])return;var k=d==="dnmove"?e.toGd:i?i.jwPlace(e.buyer):"JW "+String(e.buyer&&e.buyer.name||"").trim();(e.items||[]).forEach(function(v){var S=String(v.desc||"").trim(),j=I(v);if(!(!S||!j)){var T=b(S),M=c[T];B(M,v)||[[e.gd,-j],[k,j]].forEach(function(N){var R=V(T,M?M.desc:S,v.unit||M&&M.unit||"",e,N[1],null,"move","",N[0],v);R.dc=1,u.push(R)})}});return}}if(r==="jewel"&&(e.oldGold||[]).forEach(function(v){var S=String(v.stk||"").trim(),j=O(v.net);!S||!(j>0)||u.push(V(b(S),S,"g",e,j,w(O(v.value)/j),"buy","",e.gd,v))}),!!n){var m=te[e.id||""]||null;(n==="open"||n==="adj"||n==="rej"||n==="phys"||n==="grn"||n==="rejo"?e.lines&&e.lines.length?e.lines:e.items||[]:e.items||[]).forEach(function(v,S){var j=String(v.stk||v.desc||"").trim();if(j){var T=b(j),M=c[T];if(!B(M,v)){var N,R=null;if(n==="open")N=O(v.qty),R=O(v.rate);else if(n==="adj")N=O(v.qty),Y[v.reason]&&N>0&&(N=-N),fe[v.reason]&&N<0&&(N=-N);else if(n==="rej")N=Math.abs(O(v.qty));else if(n==="grn")N=Math.abs(O(v.qty)),R=z[e.id+"|"+S]!=null?z[e.id+"|"+S]:X(v);else if(n==="rejo")N=-Math.abs(O(v.qty));else if(n==="phys"){var J=V(T,M?M.desc:j,v.unit||M&&M.unit||"",e,0,null,"phys","",e.gd,v);J.counted=q(O(v.qty)),J.hasBatch=!!String(v.batch||"").trim(),u.push(J);return}else N=t*I(v),n==="buy"&&(R=w(X(v)+(P[e.id+"|"+S]||0))),m&&m[S]&&(N=q(N+m[S])),K[e.id+"|"+S]&&(N=q(N-t*K[e.id+"|"+S]));if(N){var G=V(T,M?M.desc:j,v.unit||M&&M.unit||"",e,N,R,n,v.reason||"",v.gd!=null&&v.gd!==""?v.gd:e.gd,v);M&&i&&i.unitOk&&!i.unitOk(M,v.unit)&&(G.badUnit=1),u.push(G)}}}}),n==="dn"&&e.status==="dret"&&!re[e.id]&&(e.items||[]).forEach(function(v){var S=String(v.desc||"").trim(),j=I(v);if(!(!S||!j)){var T=b(S),M=c[T];if(!B(M,v)){var N=V(T,M?M.desc:S,v.unit||M&&M.unit||"",e,j,null,"rej","",e.gd,v);N.date=e.retOn||e.date,u.push(N)}}})}}}});var f={open:0,buy:1,sret:1,rej:1,grn:1,make:1,move:2,use:2,adj:2,pret:3,rejo:3,sale:3,dn:3,phys:5};return u.sort(function(e,r){return e.date.localeCompare(r.date)||f[e.src]-f[r.src]||(e.d.created||0)-(r.d.created||0)}),_e(u)}var K={},z={},P={},x={},le=/freight|cartage|carriage|transport|loading|unloading|packing|forwarding|insurance|octroi|hamali|handling|courier|delivery charge/i;function Ee(o,s){return o&&o.lid?String(o.lid):"#"+s}function je(o){return[o.fromId].concat([].concat(o.grnRef||[]),o.dnRef||[]).map(function(s){return s&&(s.id||s)}).filter(Boolean)}function ve(o,s){K={},z={},P={},x={};var h={},l={},c=[],u={},i=[];(o||[]).forEach(function(n){if(!(!n||n.cancelled)){if(n.type==="stk"&&n.kind==="grn"&&n.id)h[n.id]=n;else if(n.type==="stk"&&n.kind==="lcost"&&n.ref)(l[n.ref]=l[n.ref]||[]).push(n);else if(n.type==="stk"&&(n.kind==="rejout"||n.kind==="rejin")&&n.id)u[n.id]=n;else if(n.type!=="stk"){var t=W(n);t==="buy"?c.push(n):(t==="sret"||t==="pret")&&n.fromId&&i.push(n)}}}),c.forEach(function(n){if(n.lcBy!=="none"){var t=[],a=0;(n.items||[]).forEach(function(d,k){var m=String(d.desc||"").trim(),v=s[b(m)],S=I(d),j=w(S*X(d));if(!(!m&&!O(d.rate))){if(B(v,d)){(d.lc===!0||d.lc!==!1&&le.test(m))&&(a+=j);return}if(d.lc===!0&&!v){a+=j;return}S>0&&t.push({li:k,q:S,v:j})}}),(n.charges||[]).forEach(function(d){d&&d.lc!==!1&&(a+=O(d.amt))});var p=n.lcBy==="qty",g=[{amt:a,byQ:p}];(l[n.id]||[]).forEach(function(d){g.push({amt:O(d.amt),byQ:d.basis==="qty"})});var E=t.reduce(function(d,k){return d+k.v},0),y=t.reduce(function(d,k){return d+k.q},0);g.forEach(function(d){!(d.amt>0)||!t.length||(x[n.id]=w((x[n.id]||0)+d.amt),t.forEach(function(k){var m=d.byQ||!(E>0)?y>0?k.q/y:0:k.v/E,v=d.amt*m/k.q;P[n.id+"|"+k.li]=(P[n.id+"|"+k.li]||0)+v}))}),t.forEach(function(d){P[n.id+"|"+d.li]&&(P[n.id+"|"+d.li]=w(P[n.id+"|"+d.li]))})}});var f={},e={},r={};Object.keys(h).forEach(function(n){(h[n].items||h[n].lines||[]).forEach(function(t,a){f[n+"|"+Ee(t,a)]={q:q(Math.abs(O(t.qty))),k:b(t.desc),i:a,g:n}})}),Object.keys(u).forEach(function(n){var t=u[n];t.kind==="rejout"&&(t.items||t.lines||[]).forEach(function(a){var p=a.src&&h[a.src.id]?f[a.src.id+"|"+a.src.lid]:null;!p&&t.ref&&h[t.ref]&&(p=Object.keys(f).filter(function(g){return g.indexOf(t.ref+"|")===0&&f[g].k===b(a.desc)&&f[g].q>0}).map(function(g){return f[g]})[0]),p&&(p.q=q(Math.max(0,p.q-Math.abs(O(a.qty)))),r[p.g+"|"+p.i]=q((r[p.g+"|"+p.i]||0)+Math.abs(O(a.qty))))})}),c.slice().sort(function(n,t){return String(n.date||"").localeCompare(String(t.date||""))||(n.created||0)-(t.created||0)}).forEach(function(n){var t=je(n).filter(function(a){return h[a]});(n.items||[]).forEach(function(a,p){var g=I(a),E=0,y=b(a.desc);if(!(!(g>0)||!y)){var d=a.src&&h[a.src.id]?[a.src.id+"|"+a.src.lid]:a.src?[]:[].concat.apply([],t.map(function(k){return Object.keys(f).filter(function(m){return m.indexOf(k+"|")===0&&f[m].k===y})}));d.forEach(function(k){var m=f[k];if(!(!m||!(g>0)||!(m.q>0))){var v=Math.min(g,m.q);m.q=q(m.q-v),g=q(g-v),E=q(E+v);var S=k.split("|")[0],j=e[S+"|"+m.i]=e[S+"|"+m.i]||[0,0];j[0]=q(j[0]+v),j[1]=w(j[1]+v*w(X(a)+(P[n.id+"|"+p]||0)))}}),E>0&&(K[n.id+"|"+p]=E)}})}),Object.keys(h).forEach(function(n){(h[n].items||h[n].lines||[]).forEach(function(t,a){var p=e[n+"|"+a],g=Math.abs(O(t.qty));if(!(!p||!(g>0))){var E=Math.max(0,g-p[0]-(r[n+"|"+a]||0));z[n+"|"+a]=w((p[1]+E*X(t))/(p[0]+E))}})}),i.forEach(function(n){var t=u[n.fromId];if(t){var a={};(t.items||t.lines||[]).forEach(function(p){var g=b(p.desc);a[g]=q((a[g]||0)+Math.abs(O(p.qty)))}),(n.items||[]).forEach(function(p,g){var E=b(p.desc),y=Math.min(I(p),a[E]||0);y>0&&(a[E]=q(a[E]-y),K[n.id+"|"+g]=y)})}})}function Se(o,s,h,l){var c=U.NSOrders||(typeof require=="function"?(function(){try{return require("./ordercore.js")}catch{return null}})():null),u={};if(!c)return u;var i=F(),f={};return(s||[]).forEach(function(e){e&&e.desc&&(f[b(e.desc)]=e)}),c.track(o,h,{}).list.forEach(function(e){e.d.type!=="so"||l&&e.d.date>l||e.lines.forEach(function(r){r.pending>0&&(u[r.k]=q((u[r.k]||0)+r.pending*(i?i.factor(f[r.k],r.unit):1)))})}),u}function Oe(o,s,h){var l=b(h),c={};(s||[]).forEach(function(i){i&&i.desc&&(c[b(i.desc)]=i)});var u=(o||[]).filter(function(i){return i&&(!l||Q(i)===l)});return ve(u,c),Object.assign({},x)}var Me={damage:1,own:1,sample:1,gift:1,lost:1,expired:1,short:1};function we(o,s,h,l){var c=l.date||"",u={},i=b(h||l.seller&&l.seller.name);A((o||[]).filter(function(r){return!(l.id&&r.id===l.id)}),s,i,"",c).items.forEach(function(r){u[r.k]=r});var f={};(o||[]).filter(function(r){return r&&!r.cancelled&&Q(r)===i&&r.date<=c&&W(r)==="buy"&&r.type==="pbill"&&!r.noGst&&String(r.buyer&&r.buyer.gstin||"").trim()}).sort(function(r,n){return String(r.date).localeCompare(String(n.date))}).forEach(function(r){var n=!!(r.buyer&&r.buyer.state&&r.seller&&r.seller.state&&r.buyer.state!==r.seller.state);(r.items||[]).forEach(function(t){O(t.gst)>0&&t.itc!=="blocked"&&t.itc!=="ineligible"&&(f[b(t.desc)]={gst:O(t.gst),inter:n})})});var e={lines:[],value:0,itc:{igst:0,cgst:0,sgst:0}};return(l.lines||[]).forEach(function(r,n){var t=b(r.desc),a=Math.abs(O(r.qty));if(!(!t||!(a>0)||!Y[r.reason]||r.reason==="jwloss")&&!(O(r.qty)>0&&!Y[r.reason])){var p=u[t]?O(u[t].cost):0,g=w(a*p),E=f[t],y={igst:0,cgst:0,sgst:0};if(E&&Me[r.reason]&&g>0){var d=w(g*E.gst/100);E.inter?y.igst=d:(y.cgst=w(d/2),y.sgst=w(d-y.cgst))}e.lines.push({i:n,k:t,cost:p,value:g,rate:E?E.gst:0,itc:y}),e.value=w(e.value+g),["igst","cgst","sgst"].forEach(function(k){e.itc[k]=w(e.itc[k]+y[k])})}}),e}function Ce(){return U.NSBooks||(typeof require=="function"?(function(){try{return require("./books.js")}catch{return null}})():null)}var Ne={invoice:1,cashmemo:1,pharma:1,jewel:1,garment:1,expinv:1};function W(o){var s=Ce();if(s&&s.stockRole)return s.stockRole(o);var h=o.type||"invoice";return h==="challan"?o.kind==="sale"||o.kind==="approval"||!o.kind?"dn":o.kind==="transfer"?String(o.toGd||"").trim()?"dnmove":"":o.kind==="job"?"dnjob":"":Ne[h]||h==="resto"&&o.status!=="open"||(h==="gjob"||h==="job")&&o.print==="bill"?"sale":h==="pbill"?o.kind==="return"?"pret":"buy":h==="self"?"buy":h==="note"&&o.reason==="ret"?o.side==="purchase"?o.kind==="debit"?"pret":"":o.kind!=="debit"?"sret":"":""}var ne={},re={},te={};function Te(o,s){ne={},re={},te={};var h={},l=[];if((o||[]).forEach(function(u){u&&(u.type==="stk"&&(u.kind==="jobout"||u._job==="out")&&u.dcid&&(ne[u.dcid]=1),u.type==="challan"&&u.id&&W(u)==="dn"&&(h[u.id]=u))}),(o||[]).forEach(function(u){if(u){var i=u.type==="stk"&&u.kind==="rejin"?u.ref&&h[u.ref]?u.ref:(u.items||[]).map(function(e){return e.src&&h[e.src.id]?e.src.id:""}).filter(Boolean)[0]||"":"";if(i){re[i]=1,u._rj=i,l.push(u);return}if(!(u.type==="stk"||u.type==="challan"||W(u)!=="sale")){var f=(u.dnRef||[]).map(function(e){return e&&e.id}).filter(function(e){return h[e]});!f.length&&u.fromId&&h[u.fromId]&&(f=[u.fromId]),(u.items||[]).forEach(function(e){e&&e.src&&h[e.src.id]&&f.indexOf(e.src.id)<0&&f.push(e.src.id)}),f.length&&(u._dn=f,l.push(u))}}}),!!l.length){var c={};Object.keys(h).forEach(function(u){var i=c[u]={};(h[u].items||[]).forEach(function(f){var e=b(f.desc);e&&(i[e]=q((i[e]||0)+I(f)))})}),l.sort(function(u,i){return String(u.date||"").localeCompare(String(i.date||""))||(u.created||0)-(i.created||0)}).forEach(function(u){if(u.type==="stk"){var i=c[u._rj];delete u._rj,(u.lines&&u.lines.length?u.lines:u.items||[]).forEach(function(e){var r=b(e.desc);i[r]&&(i[r]=q(Math.max(0,i[r]-Math.abs(O(e.qty)))))});return}var f={};(u.items||[]).forEach(function(e,r){var n=b(e.stk||e.desc),t=I(e);!n||!(t>0)||(e.src&&h[e.src.id]?[e.src.id]:e.src?[]:u._dn).forEach(function(a){var p=c[a],g=Math.min(t,p[n]||0);g>0&&(p[n]=q(p[n]-g),t=q(t-g),f[r]=q((f[r]||0)+g))})}),te[u.id]=f,delete u._dn})}}function _e(o){if(!o.some(function(i){return i.src==="phys"}))return o;var s={},h={},l=[];function c(i){return h[i]=h[i]||{by:{},order:[]}}function u(i){var f=i.k+"|"+b(i.g||D),e=c(f),r=b(i.batch);if(s[f]=q((s[f]||0)+i.qty),i.qty>0){e.by[r]||(e.by[r]={qty:0,exp:i.exp},e.order.push(r)),e.by[r].qty=q(e.by[r].qty+i.qty);return}var n=-i.qty;if(r&&e.by[r]&&e.by[r].qty>0){var t=Math.min(n,e.by[r].qty);e.by[r].qty=q(e.by[r].qty-t),n=q(n-t)}e.order.filter(function(a){return e.by[a].qty>0}).sort(function(a,p){return(e.by[a].exp||"9999").localeCompare(e.by[p].exp||"9999")}).forEach(function(a){if(!(n<=0)){var p=Math.min(n,e.by[a].qty);e.by[a].qty=q(e.by[a].qty-p),n=q(n-p)}}),n>5e-4&&(e.by[r]||(e.by[r]={qty:0,exp:i.exp},e.order.push(r)),e.by[r].qty=q(e.by[r].qty-n))}return o.forEach(function(i){if(i.src!=="phys"){u(i),l.push(i);return}var f=i.k+"|"+b(i.g||D),e=i.hasBatch?(h[f]&&h[f].by[b(i.batch)]||{}).qty||0:s[f]||0,r=q(i.counted-e);r&&(i.qty=r,i.book=q(e),i.reason=r<0?"short":"extra",u(i),l.push(i))}),l}function H(o,s){var h={};(s||[]).forEach(function(c){c&&c.desc&&c.kind==="goods"&&!B(c)&&(h[b(c.desc)]={k:b(c.desc),name:c.desc,unit:c.unit||"",min:O(c.min),m:c})});var l={};return(s||[]).forEach(function(c){c&&c.desc&&(l[b(c.desc)]=c)}),o.forEach(function(c){c.src==="sale"||c.src==="sret"||c.src==="dn"||c.src==="rej"||c.dc||(h[c.k]||(h[c.k]={k:c.k,name:c.name,unit:c.unit,min:O(l[c.k]&&l[c.k].min),m:l[c.k]||null}),!h[c.k].unit&&c.unit&&(h[c.k].unit=c.unit))}),h}function A(o,s,h,l,c,u,i){var f=C.moves(o,s,h),e=H(f,s),r={},n={},t=f.filter(function(m){return Z(m,u)});f.forEach(function(m){if(!(c&&m.date>c||m.rate==null||m.qty<=0)){var v=n[m.k]=n[m.k]||[0,0];v[0]+=m.qty,v[1]+=m.qty*m.rate}}),Object.keys(e).forEach(function(m){r[m]={k:m,name:e[m].name,unit:e[m].unit,min:e[m].min,m:e[m].m,open:0,inq:0,outq:0,adj:0,close:0,n:0}}),t.forEach(function(m){var v=r[m.k];v&&(c&&m.date>c||(!l||m.date<l||m.src==="open"?v.open+=m.qty:m.src==="adj"||m.src==="phys"?v.adj+=m.qty:m.qty>0?v.inq+=m.qty:v.outq-=m.qty,v.n++,m.badUnit&&(v.bad=(v.bad||0)+1)))});var a=0,p=0,g=0,E=0,y=(i||ae)==="fifo",d={};y&&f.forEach(function(m){c&&m.date>c||m.src==="move"||(d[m.k]=(d[m.k]||0)+m.qty)});var k=Object.keys(r).map(function(m){var v=r[m];v.open=q(v.open),v.inq=q(v.inq),v.outq=q(v.outq),v.adj=q(v.adj),v.close=q(v.open+v.inq-v.outq+v.adj);var S=n[m];if(v.cost=S&&S[0]>0?w(S[1]/S[0]):0,y){var j=q(d[m]||0),T=j>0?he(f,m,c,j,v.cost):0;j>0&&(v.cost=w(T/j)),v.value=v.close>0?v.close===j?T:w(v.close*v.cost):0}else v.value=v.close>0?w(v.close*v.cost):0;return v.low=v.min>0&&v.close<=v.min,a=w(a+v.value),v.low&&p++,v.close<0&&g++,v.bad&&E++,v}).sort(function(m,v){return m.name.localeCompare(v.name)});return{items:k,value:a,low:p,neg:g,bad:E}}var ae="avg";function De(o){return o!==void 0&&(ae=o==="fifo"?"fifo":"avg"),ae}function he(o,s,h,l,c){var u=[];o.forEach(function(n){if(!(n.k!==s||h&&n.date>h)){if(n.rate!=null&&n.qty>0)u.push([n.qty,n.rate]);else if(n.src==="pret")for(var t=-n.qty,a=u.length-1;a>=0&&t>0;a--){var p=Math.min(t,u[a][0]);u[a][0]-=p,t-=p}}});for(var i=l,f=0,e=u.length-1;e>=0&&i>5e-4;e--){var r=Math.min(i,u[e][0]);f+=r*u[e][1],i-=r}return i>5e-4&&(f+=i*(c||0)),w(f)}function Re(o,s,h,l){var c=_(o,s,h).filter(function(r){return r.src!=="move"&&(!l||r.date<=l)}).sort(function(r,n){return r.date<n.date?-1:r.date>n.date?1:0}),u={},i={},f={},e=[];return c.forEach(function(r){u[r.k]=q((u[r.k]||0)+r.qty),f[r.k]=f[r.k]||{name:r.name,unit:r.unit};var n=i[r.k]||(i[r.k]=[]);if(r.rate!=null&&r.qty>0)n.push({q:r.qty,rate:r.rate,src:r.src,d:r.d});else if(r.src==="pret")for(var t=-r.qty,a=n.length-1;a>=0&&t>0;a--){var p=Math.min(t,n[a].q);n[a].q-=p,t-=p}}),Object.keys(u).forEach(function(r){var n=u[r];if(!(n<=5e-4)){var t=i[r]||[],a=0,p=0;t.forEach(function(d){a+=d.q,p+=d.q*d.rate});for(var g=t.length-1;g>=0&&n>5e-4;g--){var E=Math.min(n,t[g].q);E<=0||(e.push({k:r,name:f[r].name,unit:f[r].unit,qty:q(E),rate:t[g].rate,value:w(E*t[g].rate),src:t[g].src,d:t[g].d}),n=q(n-E))}if(n>5e-4){var y=a?p/a:0;e.push({k:r,name:f[r].name,unit:f[r].unit,qty:n,rate:w(y),value:w(n*y),src:"none",d:null})}}}),e}function pe(o,s,h,l,c,u,i){var f=0,e=[],r;return _(o,s,h).forEach(function(n){if(!(n.k!==l||u&&n.date>u||!Z(n,i))){if(c&&n.date<c){f=q(f+n.qty);return}e.push(n)}}),r=f,e.forEach(function(n){r=q(r+n.qty),n.bal=r}),{open:f,rows:e,close:r,inq:q(e.reduce(function(n,t){return n+(t.qty>0?t.qty:0)},0)),outq:q(e.reduce(function(n,t){return n+(t.qty<0?-t.qty:0)},0))}}function Ie(o,s,h,l,c){var u={};return A(o,s,h,"",l,c).items.forEach(function(i){u[i.k]=i.close}),u}function me(o,s,h,l,c){var u={},i=[];return[""].concat(c||[]).concat(_(o,s,h).map(function(f){return f.g})).forEach(function(f){var e=b(f||D);if(!u[e]){u[e]=1;var r=A(o,s,h,"",l,f||D);i.push({g:f||"",value:r.value,n:r.items.filter(function(n){return n.close}).length,neg:r.neg,items:r.items})}}),i}function $(o){if(!/^\d{4}-\d{2}$/.test(o||""))return"";var s=new Date(Date.UTC(+o.slice(0,4),+o.slice(5,7),0));return s.toISOString().slice(0,10)}function ee(o,s,h,l,c,u){var i={},f=[];return _(o,s,h).forEach(function(e){if(!(l&&e.k!==l||c&&e.date>c||!Z(e,u))){var r=e.k+"|"+b(e.batch);if(e.qty>0){i[r]||(i[r]={k:e.k,name:e.name,batch:e.batch,exp:e.exp,qty:0},f.push(r)),e.exp&&!i[r].exp&&(i[r].exp=e.exp),i[r].qty=q(i[r].qty+e.qty);return}var n=-e.qty;if(e.batch&&i[r]){var t=Math.min(n,i[r].qty);i[r].qty=q(i[r].qty-t),n=q(n-t)}f.filter(function(a){return i[a].k===e.k&&i[a].qty>0}).sort(function(a,p){return(i[a].exp||"9999").localeCompare(i[p].exp||"9999")}).forEach(function(a){if(!(n<=0)){var p=Math.min(n,i[a].qty);i[a].qty=q(i[a].qty-p),n=q(n-p)}})}}),f.map(function(e){return i[e]}).filter(function(e){return e.qty>5e-4})}function Ve(o,s,h,l,c){var u=new Date(Date.parse(l+"T00:00:00Z")+(c||0)*864e5).toISOString().slice(0,10);return ee(o,s,h,"",l).filter(function(i){var f=$(i.exp);return f&&f<=u}).map(function(i){return i.end=$(i.exp),i.gone=i.end<l,i}).sort(function(i,f){return i.end.localeCompare(f.end)})}function de(o,s,h,l){var c={},u={};return _(o,s,h).forEach(function(i){l&&i.k!==l||i.src==="move"||i.sn.forEach(function(f){var e=b(f);i.qty>0?(c[e]={sn:f,k:i.k,name:i.name,d:i.d},delete u[e]):(delete c[e],u[e]={sn:f,k:i.k,name:i.name,d:i.d})})}),{inHand:Object.keys(c).map(function(i){return c[i]}),out:Object.keys(u).map(function(i){return u[i]})}}function Pe(o,s,h,l,c){var u={};A(o,s,h,"",c).items.forEach(function(e){u[e.k]=e});var i=0,f=(l||[]).map(function(e){var r=b(e.desc),n=u[r]?u[r].cost:0,t=w(O(e.qty)*n);return i+=t,{k:r,qty:O(e.qty),cost:n,value:t,have:u[r]?u[r].close:0}});return{lines:f,total:w(i)}}function Ae(o,s){var h=s||[],l=o&&o.group?h.filter(function(c){return c.id===o.group})[0]:null;return!l&&o&&o.cat&&(l=h.filter(function(c){return b(c.name)===b(o.cat)})[0]||{id:"cat:"+b(o.cat),name:String(o.cat).trim(),under:""}),l?{id:l.id,name:l.name,top:l.under||""}:{id:"",name:"",top:""}}function Qe(o,s,h,l){var c=h||[],u={},i=[];function f(n){var t=c.filter(function(a){return a.id===n})[0];return t?t.name:""}function e(n,t){return u[n]||(u[n]={id:n,name:t,list:[],subs:[],S:{},tot:{}},i.push(n)),u[n]}function r(n,t){(l||[]).forEach(function(a){n[a]=q((n[a]||0)+O(t[a]))}),n.n=(n.n||0)+1}return(o||[]).forEach(function(n){var t=s(n.m||null)||{},a=t.top?e(t.top,t.topName||f(t.top)||t.top):e(t.id||"",t.name||"");if(t.top){var p=a.S[t.id];p||(p=a.S[t.id]={id:t.id,name:t.name,list:[],tot:{}},a.subs.push(p)),p.list.push(n),r(p.tot,n)}else a.list.push(n);r(a.tot,n)}),i.map(function(n){var t=u[n];return delete t.S,t.subs.sort(function(a,p){return a.name.localeCompare(p.name)}),t}).sort(function(n,t){return!n.id-!t.id||n.name.localeCompare(t.name)})}var ie={open:"open",buy:"buy",sret:"sret",sale:"sale",pret:"pret",adj:"adj",move:"move",make:"make",use:"make",dn:"dn",rej:"rej",phys:"phys"};function ye(o){var s=o.d||{};return o.src==="move"?(s.from||"Main")+" → "+(s.to||"Main"):s.buyer&&s.buyer.name||""}function Be(o,s,h,l){l=l||{};var c=_(o,s,h),u=H(c,s),i=l.keys?{}:null,f={};return i&&l.keys.forEach(function(e){i[e]=1}),c.forEach(function(e){u[e.k]&&(!i||i[e.k])&&(f[e.k]=f[e.k]||[]).push(e)}),Object.keys(u).filter(function(e){return!i||i[e]}).map(function(e){var r=u[e],n=0,t=0,a=[],p=0,g=0,E=0,y=[0,0],d=0;function k(){return y[0]>0?w(y[1]/y[0]):0}return(f[e]||[]).forEach(function(m){if(!(l.to&&m.date>l.to)&&(l.from&&m.date>=l.from&&!d&&(d=k()||-1),m.rate!=null&&m.qty>0&&(y[0]+=m.qty,y[1]+=m.qty*m.rate),!!Z(m,l.gd))){if(t=q(t+m.qty),l.from&&m.date<l.from){n=t;return}var v=m.d&&m.d._job?"job":ie[m.src]||m.src,S=k(),j={date:m.date,vt:v,src:m.src,reason:m.reason,no:m.d.no||m.d.billNo||"",party:ye(m),inq:m.qty>0?m.qty:0,outq:m.qty<0?-m.qty:0,bal:t,cost:S,value:t>0?w(t*S):0,neg:t<0,batch:m.batch,x:m};j.neg&&E++,!(l.types&&!l.types[v])&&(p=q(p+j.inq),g=q(g+j.outq),a.push(j))}}),d||(d=k()),{k:e,name:r.name,unit:r.unit,m:r.m,min:r.min,open:n,openValue:n>0&&d>0?w(n*d):0,rows:a,inq:p,outq:g,close:t,cost:k(),value:t>0?w(t*k()):0,neg:E}}).sort(function(e,r){return e.name.localeCompare(r.name)})}function Ge(o){var s={open:0,inq:0,outq:0,close:0,openValue:0,value:0,neg:0};return(o||[]).forEach(function(h){["open","inq","outq","close"].forEach(function(l){s[l]=q(s[l]+h[l])}),s.openValue=w(s.openValue+h.openValue),s.value=w(s.value+h.value),s.neg+=h.neg?1:0}),s}function Le(o,s,h,l,c){var u=me(o,s,h,l,c),i={},f={};u.forEach(function(n){var t=b(n.g||D);n.items.forEach(function(a){var p=i[a.k]=i[a.k]||{k:a.k,name:a.name,unit:a.unit,m:a.m,q:{},total:0,value:0};p.q[t]=a.close,p.total=q(p.total+a.close),f[t]=q((f[t]||0)+a.close)})});var e={};A(o,s,h,"",l).items.forEach(function(n){e[n.k]=n});var r=Object.keys(i).map(function(n){var t=i[n];return t.value=e[n]?e[n].value:0,t}).filter(function(n){return Object.keys(n.q).some(function(t){return n.q[t]})}).sort(function(n,t){return n.name.localeCompare(t.name)});return{gds:u.map(function(n){return n.g}),keys:u.map(function(n){return b(n.g||D)}),rows:r,tot:f}}function Ue(o,s,h,l,c,u,i){var f={},e=[];function r(t,a){var p=b(t);return f[p]||(f[p]={batch:t||"",exp:a||"",bal:0,open:0,rows:[],inq:0,outq:0},e.push(p)),a&&!f[p].exp&&(f[p].exp=a),f[p]}function n(t,a,p){if(t.bal=q(t.bal+p),c&&a.date<c){t.open=t.bal;return}var g={date:a.date,vt:a.d&&a.d._job?"job":ie[a.src]||a.src,src:a.src,reason:a.reason,no:a.d.no||a.d.billNo||"",party:ye(a),inq:p>0?p:0,outq:p<0?-p:0,bal:t.bal,neg:t.bal<0,x:a};t.inq=q(t.inq+g.inq),t.outq=q(t.outq+g.outq),t.rows.push(g)}return _(o,s,h).forEach(function(t){if(!(t.k!==l||u&&t.date>u||!Z(t,i))){if(t.qty>0){n(r(t.batch,t.exp),t,t.qty);return}var a=q(-t.qty),p=t.batch&&f[b(t.batch)];if(p&&p.bal>0){var g=Math.min(a,p.bal);n(p,t,-g),a=q(a-g)}e.map(function(E){return f[E]}).filter(function(E){return E.bal>0}).sort(function(E,y){return(E.exp||"9999").localeCompare(y.exp||"9999")}).forEach(function(E){if(!(a<=0)){var y=Math.min(a,E.bal);n(E,t,-y),a=q(a-y)}}),a>5e-4&&n(r(t.batch,t.exp),t,-a)}}),e.map(function(t){var a=f[t];return a.close=a.bal,a.end=$(a.exp),delete a.bal,a}).filter(function(t){return t.rows.length||t.open}).sort(function(t,a){return(t.exp||"9999").localeCompare(a.exp||"9999")||t.batch.localeCompare(a.batch)})}function We(o,s,h,l,c,u){u=u==null||u===""?90:O(u);var i=_(o,s,h),f=H(i,s),e={},r={};A(o,s,h,l,c).items.forEach(function(y){e[y.k]=y}),Object.keys(f).forEach(function(y){r[y]={k:y,name:f[y].name,unit:f[y].unit,m:f[y].m,sold:0,lastSale:"",lastMove:"",first:""}}),i.forEach(function(y){var d=r[y.k];!d||c&&y.date>c||y.src==="move"||(d.first||(d.first=y.date),y.src!=="open"&&(d.lastMove=y.date),(y.src==="sale"||y.src==="dn")&&(d.lastSale=y.date),(y.src==="sale"||y.src==="sret"||y.src==="use"||y.src==="dn"||y.src==="rej")&&(!l||y.date>=l)&&(d.sold=q(d.sold-y.qty)),y.src==="use"&&(!d.lastSale||y.date>d.lastSale)&&(d.lastSale=y.date))});var n=l&&c?Math.max(1,Math.round((Date.parse(c)-Date.parse(l))/864e5)+1):0,t=c?new Date(Date.parse(c+"T00:00:00Z")-u*864e5).toISOString().slice(0,10):"",a=Object.keys(r).map(function(y){var d=r[y],k=e[y]||{},m=d.lastMove||d.first;return d.close=k.close||0,d.cost=k.cost||0,d.value=k.value||0,d.soldValue=w(Math.max(0,d.sold)*d.cost),d.idle=c&&m?Math.round((Date.parse(c)-Date.parse(m))/864e5):null,d.cover=n&&d.sold>0&&d.close>0?Math.round(d.close/(d.sold/n)):null,d.cls="",d.rank=0,d}),p=a.filter(function(y){return y.sold>0}).sort(function(y,d){return d.soldValue-y.soldValue||d.sold-y.sold}),g=Math.max(1,Math.ceil(p.length/3));p.forEach(function(y,d){y.rank=d+1,d<g&&(y.cls="fast")}),a.forEach(function(y){y.cls||(y.close>0&&t&&(y.lastMove||y.first)<=t?y.cls="none":(y.close>0||y.sold>0)&&(y.cls="slow"))});var E={fast:0,slow:1,none:2};return a.filter(function(y){return y.cls}).sort(function(y,d){return E[y.cls]-E[d.cls]||(y.rank||1e9)-(d.rank||1e9)||d.value-y.value||y.name.localeCompare(d.name)})}function He(o,s){return o===s||!!(o&&s&&(o.id&&o.id===s.id||!o.id&&!s.id&&(o.type||"invoice")===(s.type||"invoice")&&b(o.no)&&b(o.no)===b(s.no)&&Q(o)===Q(s)))}function ke(o,s,h){return(o||[]).filter(function(l){return!(h&&l.id===h)&&!He(l,s)})}function Je(o,s,h,l,c){if(!l)return[];var u=ke(o,l,c),i=Object.assign({},l,{_me:1,id:c||l.id||"_new"}),f=_(u.concat([i]),s,h),e=H(f.filter(function(a){return!a.d._me}),s),r={};f.forEach(function(a){if(!(!a.d._me||a.qty>=0||!e[a.k]||a.src==="move"&&!a.dc)){var p=a.k+"|"+b(a.g||D)+"|"+b(a.batch),g=r[p]=r[p]||{k:a.k,name:a.name,unit:e[a.k].unit||a.unit,want:0,g:a.g,batch:a.batch};g.want=q(g.want-a.qty)}});var n=l.date||"",t=[];return Object.keys(r).forEach(function(a){var p=r[a],g=p.g||D,E;p.batch?E=(ee(u,s,h,p.k,n,g).filter(function(y){return b(y.batch)===b(p.batch)})[0]||{}).qty||0:E=pe(u,s,h,p.k,"",n,g).close,p.have=q(E),p.want>p.have+5e-4&&t.push(p)}),t.sort(function(a,p){return a.name.localeCompare(p.name)})}function Xe(o,s,h,l,c,u){var i=c||"";return ee(o,s,h,l,i,u==null?null:u||D).map(function(f){var e=$(f.exp);return{batch:f.batch,exp:f.exp,end:e,qty:f.qty,expired:!!(e&&i&&e<i)}}).filter(function(f){return f.batch}).sort(function(f,e){return f.expired-e.expired||(f.exp||"9999").localeCompare(e.exp||"9999")||f.batch.localeCompare(e.batch)})}function Ze(o,s,h,l,c){var u={dup:[],gone:[],unknown:[]};if(!l)return u;var i=Object.assign({},l,{_me:1,id:c||l.id||"_new"}),f=_([i],s,h).filter(function(a){return a.qty<0&&a.sn.length});if(!f.length)return u;var e=de(ke(o,l,c),s,h),r={},n={},t={};return e.inHand.forEach(function(a){r[b(a.sn)]=1}),e.out.forEach(function(a){n[b(a.sn)]=1}),f.forEach(function(a){a.sn.forEach(function(p){var g=b(p),E={sn:p,name:a.name};if(t[g]){u.dup.push(E);return}t[g]=1,n[g]&&!r[g]?u.gone.push(E):r[g]||u.unknown.push(E)})}),u}function Fe(o,s){var h=F();if(!h||!h.unitOk||!o)return[];var l={};return(s||[]).forEach(function(c){c&&c.desc&&(l[b(c.desc)]=c)}),(o.items||o.lines||[]).map(function(c){var u=l[b(c&&(c.stk||c.desc))];return u&&u.kind!=="service"&&!B(u,c)&&!h.unitOk(u,c.unit)?{name:u.desc,unit:c.unit,base:u.unit}:null}).filter(Boolean)}var ge={"":1,popen:1},qe={"":1,sopen:1,spart:1};function Ke(o,s,h,l,c){c=c||{};var u=b(h),i=_(o,s,h),f=H(i,s),e={},r={},n={},t={},a={};A(o,s,h,"",l).items.forEach(function(k){e[k.k]=k});var p=new Date(Date.parse(l+"T00:00:00Z")-89*864e5).toISOString().slice(0,10);i.forEach(function(k){k.date>l||((k.src==="sale"||k.src==="dn"||k.src==="use"||k.src==="sret"||k.src==="rej")&&k.date>=p&&(t[k.k]=q((t[k.k]||0)-k.qty)),k.src==="buy"&&k.d.buyer&&k.d.buyer.name&&(a[k.k]=k.d.buyer.name))});var g=U.NSOrders||(typeof require=="function"?(function(){try{return require("./ordercore.js")}catch{return null}})():null);if(g){var E=F(),y={};(s||[]).forEach(function(k){k&&k.desc&&(y[b(k.desc)]=k)}),g.track(o,h,{today:l}).list.forEach(function(k){var m=k.d.type==="po"?r:k.d.type==="so"?n:null;!m||k.d.date>l||k.lines.forEach(function(v){if(v.pending>0){var S=E?E.factor(y[v.k],v.unit):1;m[v.k]=q((m[v.k]||0)+v.pending*S)}})})}else(o||[]).forEach(function(k){if(!(!k||u&&Q(k)!==u||k.date>l)){var m=k.type==="po"&&ge[k.status||""]?r:k.type==="so"&&qe[k.status||""]?n:null;if(m){var v=F(),S={};(s||[]).forEach(function(j){j&&j.desc&&(S[b(j.desc)]=j)}),(k.items||[]).forEach(function(j){var T=b(j.desc);if(T){var M=v?v.factor(S[T],j.unit):1;m[T]=q((m[T]||0)+I(j)*M)}})}}});var d=Object.keys(f).map(function(k){var m=f[k].m||{},v=e[k]||{close:0},S=O(m.min),j=O(m.max),T=O(m.rq),M=O(m.lead);if(!(S>0)&&!(j>0)&&!c.all)return null;var N=q(v.close||0),R=q(r[k]||0),J=q(n[k]||0),G=q(N+R-J),oe=q(Math.max(0,t[k]||0)/90),ce=S>0?G<=S:G<0,$e=j>0?j:oe>0?oe*((M||0)+15)+S:2*S,L=0;return ce&&(L=Math.max(T,q($e-G)),L>0&&T>0&&(L=Math.ceil(L/T-1e-9)*T),L=Math.ceil(L*1e3-1e-6)/1e3),{k,name:f[k].name,unit:f[k].unit,m:f[k].m,have:N,po:R,so:J,projected:G,min:S,max:j,rq:T,lead:M,daily:oe,suggest:ce?L:0,supplier:String(m.supplier||a[k]||"").trim(),due:ce}}).filter(Boolean);return d.sort(function(k,m){return m.due-k.due||k.supplier.localeCompare(m.supplier)||k.name.localeCompare(m.name)})}var C={num:O,r2:w,r3:q,key:b,moves:_,tracked:H,summary:A,ledger:pe,inHand:Ie,OUTR:Y,INR:fe,MAIN:D,godowns:me,batches:ee,expiring:Ve,expEnd:$,serials:de,serialsOf:se,makeCost:Pe};C.itemGroupOf=Ae,C.groupTree=Qe,C.VT=ie,C.ledgers=Be,C.ledgerTotals=Ge,C.valuation=De,C.fifoValue=he,C.lotsOn=Re,C.godownMatrix=Le,C.batchLedger=Ue,C.movement=We,C.stockRole=W,C.shortfall=Je,C.batchPick=Xe,C.serialCheck=Ze,C.badUnits=Fe,C.reorder=Ke,C.PO_OPEN=ge,C.SO_OPEN=qe,C.adjValue=we,C.LC_WORDS=le,C.landed=Oe,C.promised=Se;var ue=typeof NSBooks<"u"?NSBooks:U.NSBooks;ue&&ue.memoize&&(C.moves=be("moves",C.moves),C.summary=be("summary",C.summary));function be(o,s){var h=ue.memoize("stk."+o,s);return function(){return h.apply(this,arguments)}}typeof module<"u"&&module.exports?module.exports=C:U.NSStock=C})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* plcore.js */
try{/* NSPL: trial balance, profit and loss and balance sheet underneath profit-loss.niveshsahayak.in.
   Pure functions, nothing stored for the books themselves. The trial balance comes from the saved records (NSBooks: every
   document turned into double-entry lines), the stock register (NSStock: opening and closing stock value) and lines the
   user types (fixed assets, depreciation, capital, loans, drawings, other income, tax...). Every line carries a head of the
   Schedule III format (Companies Act, 2013, Division I; ICAI uses the same heads for proprietors and firms), and the two
   statements are added up from the heads, so typed lines and saved records always land in the same place.
   Trial balance line: { k, name, g (head), dr, cr, src: 'books' | 'stock' | 'typed', n (parties in a total) }.
   Books part: profit and loss accounts (sales, purchases, expenses, round off) are the movement inside the period;
   balance sheet accounts are the balance on the last day. Profit of earlier periods, opening stock and stock brought in
   with an opening stock record are added so the trial balance always agrees:
     earlier = P&L accounts before the period − opening stock + value of all opening stock records up to the last day. */
(function (G) {
  'use strict';
  var B = G.NSBooks || (typeof NSBooks !== 'undefined' ? NSBooks : null), S = G.NSStock || (typeof NSStock !== 'undefined' ? NSStock : null);
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
  function r2(n) { return Math.round((+n + Number.EPSILON) * 100) / 100; }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function prevDay(iso) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); }

  /* heads in the order they print; side 'bs' (balance sheet) or 'pl' (profit and loss) */
  var ORDER = ['cap', 'drw', 'res', 'ltb', 'stb', 'tpay', 'ocl', 'ppe', 'ninv', 'trec', 'cash', 'oca', 'rev', 'oinc', 'osk', 'mat', 'pur', 'emp', 'fin', 'dep', 'oth', 'tax'];
  var SIDE = {}; ORDER.forEach(function (g, i) { SIDE[g] = i < 12 ? 'bs' : 'pl'; });

  /* head of an expense by its name; map = { name key: head } from the page (names in the screen language) */
  function headOf(name, map) {
    var k = key(name);
    if (map && map[k]) return map[k];
    var H = G.NSHeads || (typeof NSHeads !== 'undefined' ? NSHeads : null), hh = H && H.find(name);   /* the income and expense heads list (heads.js) */
    if (hh && !H.isIncome(hh)) return hh.s3;
    if (/advance|deposit|loan to/.test(k)) return 'oca';
    if (/salar|wage|staff|bonus|provident|\bpf\b|\besi\b|gratuity|employee/.test(k)) return 'emp';
    if (/\bemi\b|loan repay/.test(k)) return 'ltb';   /* an EMI mostly pays back the loan; its interest part is a finance cost */
    if (/interest|loan processing/.test(k)) return 'fin';
    if (/depreciat|amorti/.test(k)) return 'dep';
    if (/^purchase/.test(k)) return 'pur';
    if (/income tax/.test(k)) return 'drw';   /* a proprietor's own income tax is drawings, not a business expense */
    return 'oth';
  }
  /* A-9 (r2-billwise): a named sales / purchase ledger ('sales:<name>', 'purchases:<name>') sits under Revenue / Purchases */
  function nmOf(a) { return NAMES[a] || (a.indexOf('sales:') === 0 ? [B && B.ledName && B.ledName(a) || cap1(a.slice(6)), 'rev'] : a.indexOf('purchases:') === 0 ? [B && B.ledName && B.ledName(a) || cap1(a.slice(10)), 'pur'] : null); }
  function isPL(a) { return /^(sales|purchases):/.test(a) || a === 'sales' || a === 'sales-return' || a === 'purchases' || a === 'purchase-return' || a === 'round-off' || a.indexOf('exp:') === 0 || a.indexOf('inc:') === 0; }
  /* accounts of journal entries and the fixed assets register (Batch 2): prefix -> head */
  var PREFIX = { 'fa:': 'ppe', 'loan:': 'ltb', 'od:': 'stb', 'given:': 'oca', 'cap:': 'cap', 'drw:': 'drw', 'ocl:': 'ocl', 'oca:': 'oca', 'sadv:': 'oca' };
  /* name of a prefixed account: an advance to staff names the employee (WP-5), the rest the name as typed */
  function pxName(a, px) { var n = a.slice(px.length); return px === 'sadv:' ? (n === 'staff' ? 'Advance to staff' : 'Advance to ' + cap1(n)) : cap1(n); }
  /* GST ledgers, one trial balance line each like Tally (user test 2026-11-06); on the balance sheet they stay one net figure:
     every GST line takes the head of their net balance (input credit 'oca' or payable 'ocl') */
  var GSTN = { 'gst-in-cgst': 'Input CGST', 'gst-in-sgst': 'Input SGST', 'gst-in-utgst': 'Input UTGST', 'gst-in-igst': 'Input IGST', 'gst-out-cgst': 'Output CGST', 'gst-out-sgst': 'Output SGST',
    'gst-out-utgst': 'Output UTGST', 'gst-out-igst': 'Output IGST', 'gst-rcm-payable': 'GST payable on reverse charge', 'gst-adv': 'GST paid on advances' };
  function gstName(a) { return GSTN[a] || 'GST: ' + a.slice(4); }
  /* balance sheets show GST as one net line (input credit or payable); the trial balance keeps the ledgers */
  function gstNet(rows) {
    var v = 0, at = -1, out = [];
    (rows || []).forEach(function (r) { if (/^gst-/.test(r.k)) { v += num(r.dr) - num(r.cr); if (at < 0) at = out.length; } else out.push(r); });
    if (at >= 0 && r2(v)) out.splice(at, 0, line('gst', v > 0 ? 'GST input credit (net)' : 'GST payable (net)', v > 0 ? 'oca' : 'ocl', v));
    return out;
  }
  var CASE = {};   /* small-letter key -> the name as typed (F2-3) */
  function learn(docs) {
    function put(s) { if (typeof s !== 'string' || !s.trim()) return; var k = key(s), v = s.trim().replace(/\s+/g, ' '); if (!CASE[k] || CASE[k] === CASE[k].toLowerCase()) CASE[k] = v; }
    (docs || []).forEach(function (d) { if (!d) return; put(d.lender); put(d.name); put(d.payer); put(d.head); put(d.emp && d.emp.name); put(d.buyer && d.buyer.name); put(d.employee); (d.lines || []).forEach(function (l) { if (l) { put(l.nm); put(l.name); put(l.head); put(l.acct); } }); });
  }
  function cap1(s) { var c = CASE[key(s)]; s = c && c !== c.toLowerCase() ? c : String(s).replace(/^./, function (x) { return x.toUpperCase(); }); return s.replace(/\b(pf|esi|gst|tds|tcs|emi|epf|eps|lic)\b/gi, function (m) { return m.toUpperCase(); }); }
  function line(k, name, g, v, src) { v = r2(v); return { k: k, name: name, g: g, dr: v > 0 ? v : 0, cr: v < 0 ? -v : 0, src: src || 'books' }; }
  function bizOk(d, b) { return !b || key(d.seller && d.seller.name) === b; }

  /* value of opening stock records (stk open) dated from..to */
  function openStock(docs, biz, from, to) {
    var b = key(biz), v = 0;
    (docs || []).forEach(function (d) {
      if (d.type !== 'stk' || d.kind !== 'open' || !bizOk(d, b) || from && d.date < from || to && d.date > to) return;
      (d.lines || []).forEach(function (l) { v += num(l.qty) * num(l.rate); });
    });
    return r2(v);
  }

  var NAMES = { sales: ['Sales', 'rev'], 'sales-return': ['Sales returns', 'rev'], purchases: ['Purchases', 'pur'], 'purchase-return': ['Purchase returns', 'pur'],
    cash: ['Cash in hand', 'cash'], bank: ['Bank', 'cash'], 'chq-in': ['Cheques in hand', 'cash'], 'chq-out': ['Cheques issued, not yet cleared', 'ocl'],
    'tds-receivable': ['TDS receivable', 'oca'], 'tds-payable': ['TDS payable', 'ocl'], 'tcs-receivable': ['TCS receivable', 'oca'], 'tcs-payable': ['TCS payable', 'ocl'],
    'gsttds-igst': ['GST TDS payable: IGST', 'ocl'], 'gsttds-cgst': ['GST TDS payable: CGST', 'ocl'], 'gsttds-sgst': ['GST TDS payable: SGST/UTGST', 'ocl'],   /* section 51 TDS on purchase bills */
    pdd: ['Less: provision for doubtful debts', 'trec'],
    'sal-payable': ['Salary payable', 'ocl'], 'pf-payable': ['PF payable', 'ocl'], 'esi-payable': ['ESI payable', 'ocl'], 'pt-payable': ['Professional tax payable', 'ocl'],   /* WP-5 */   /* WP-3: shown as less from trade receivables */
    'gstcash-igst': ['GST electronic cash ledger: IGST', 'oca'], 'gstcash-cgst': ['GST electronic cash ledger: CGST', 'oca'], 'gstcash-sgst': ['GST electronic cash ledger: SGST/UTGST', 'oca'], 'gstcash-cess': ['GST electronic cash ledger: cess', 'oca'], 'gst-itc-held': ['GST input credit held (rule 37: supplier not paid in 180 days)', 'oca'], opening: ['Opening balances (difference carried to capital)', 'cap'] };   /* opening cash, bank and party balances typed in (user test 2026-11-06: not only parties) */

  /* trial balance from the saved records. opt: { os, cs } typed opening / closing stock (else from the stock register), map (expense heads) */
  function fromBooks(docs, items, biz, from, to, opt) {
    learn(docs);
    opt = opt || {};
    var before = from ? B.accounts(docs, biz, prevDay(from)) : {}, upto = B.accounts(docs, biz, to), b = key(biz);
    var heads = {}; (docs || []).forEach(function (d) {
      if (!bizOk(d, b)) return;
      if (d.cat) heads[key(d.cat)] = heads[key(d.cat)] || String(d.cat).trim();
      (d.lines || []).forEach(function (l) { if (l && l.head) heads[key(l.head)] = heads[key(l.head)] || String(l.head).trim(); });
    });
    var rows = [], plBefore = 0, rec = 0, pay = 0, nr = 0, np = 0, gst = 0, gstL = [], seen = {};
    Object.keys(upto).concat(Object.keys(before)).forEach(function (a) {
      if (seen[a]) return; seen[a] = 1;
      var u = upto[a] || 0, b0 = before[a] || 0;
      if (isPL(a)) {
        plBefore += b0;
        var v = r2(u - b0); if (!v) return;
        if (a === 'round-off') rows.push(line(a, 'Round off', v > 0 ? 'oth' : 'oinc', v));
        else if (a.indexOf('inc:') === 0) rows.push(line(a, cap1(a.slice(4)), 'oinc', v));
        else if (a.indexOf('exp:') === 0) { var nm = heads[a.slice(4)] || cap1(a.slice(4)); rows.push(line(a, nm, headOf(nm, opt.map), v)); }
        else rows.push(line(a, nmOf(a)[0], nmOf(a)[1], v));
        return;
      }
      if (!u) return;
      if (a.indexOf('p:') === 0) { if (u > 0) { rec += u; nr++; } else { pay -= u; np++; } return; }
      if (/^gst-/.test(a)) { gst += u; gstL.push([a, u]); return; }
      var px = Object.keys(PREFIX).filter(function (x) { return a.indexOf(x) === 0; })[0];
      if (px) { rows.push(line(a, pxName(a, px), PREFIX[px], u)); return; }
      /* a bank account in credit is an overdraft: a short-term borrowing (Schedule III), not a negative asset (round C).
         Several banks (ERP masters step 3): each bank account 'bank:<name>' is its own line under cash and cash equivalents */
      var isBk = B && B.isBank ? B.isBank(a) : a === 'bank', bkNm = isBk && B.bankName ? B.bankName(a) : 'Bank';
      if (isBk && u < 0) rows.push(line(a, bkNm === 'Bank' ? 'Bank overdraft' : 'Bank overdraft: ' + bkNm.replace(/^Bank: /, ''), 'stb', u));
      else if (isBk) rows.push(line(a, bkNm, 'cash', u));
      else if (NAMES[a]) rows.push(line(a, NAMES[a][0], NAMES[a][1], u));
      else rows.push(line(a, a, u > 0 ? 'oca' : 'ocl', u));
    });
    if (r2(rec)) { var x = line('trec', 'Trade receivables (customers who owe you)', 'trec', rec); x.n = nr; rows.push(x); }
    if (r2(pay)) { var y = line('tpay', 'Trade payables (suppliers you owe)', 'tpay', -pay); y.n = np; rows.push(y); }
    gstL.forEach(function (p) { if (r2(p[1])) rows.push(line(p[0], gstName(p[0]), gst > 0 ? 'oca' : 'ocl', p[1])); });
    var openAll = openStock(docs, biz, '', to), openIn = openStock(docs, biz, from, to);
    var os = opt.os != null ? r2(num(opt.os)) : r2((from && S ? S.summary(docs, items, biz, '', prevDay(from)).value : 0) + openIn);
    var cs = opt.cs != null ? r2(num(opt.cs)) : S ? S.summary(docs, items, biz, '', to).value : 0;
    /* work in progress (manufacturing, typed in the App: facore.js / famore.js): opening WIP joins the opening stock (it was profit
       of earlier periods), closing WIP joins the closing stock (inventories) */
    var wo = r2(num(opt.wipOpen)), wc = r2(num(opt.wipClose));
    if (wo || wc) { os = r2(os + wo); cs = r2(cs + wc); }
    /* finished goods at full cost (AS 2, facore.js fullCost): factory overheads on made goods in stock, given by the page */
    var ao = opt.os != null ? 0 : r2(num(opt.as2Open)), ac = opt.cs != null ? 0 : r2(num(opt.as2Close));
    if (ao || ac) { os = r2(os + ao); cs = r2(cs + ac); }
    if (os) rows.push(line('osk', wo ? 'Opening stock (with work in progress)' : 'Opening stock', 'osk', os, 'stock'));
    if (openAll) rows.push(line('cap-stock', 'Stock brought in (opening stock records)', 'cap', -openAll, 'stock'));
    var earlier = r2(plBefore - os + openAll);
    if (earlier) rows.push(line('res-earlier', earlier < 0 ? 'Profit of earlier periods' : 'Loss of earlier periods', 'res', earlier));
    rows.sort(function (p, q) { return ORDER.indexOf(p.g) - ORDER.indexOf(q.g) || p.name.localeCompare(q.name); });
    return { rows: rows, os: os, cs: cs, wipOpen: wo, wipClose: wc, as2Open: ao, as2Close: ac };
  }

  function totals(rows) {
    var dr = 0, cr = 0; rows.forEach(function (r) { dr += num(r.dr); cr += num(r.cr); });
    return { dr: r2(dr), cr: r2(cr), diff: r2(dr - cr) };
  }

  /* the two statements from trial balance lines and the closing stock */
  function statements(rows, cs) {
    var s = {}; cs = r2(num(cs));
    rows.forEach(function (r) { s[r.g] = r2((s[r.g] || 0) + num(r.dr) - num(r.cr)); });
    function g(k) { return s[k] || 0; }
    var pl = { rev: -g('rev'), oinc: -g('oinc') };
    pl.income = r2(pl.rev + pl.oinc);
    pl.mat = g('mat'); pl.pur = g('pur'); pl.chg = r2(g('osk') - cs); pl.emp = g('emp'); pl.fin = g('fin'); pl.dep = g('dep'); pl.oth = g('oth');
    pl.exp = r2(pl.mat + pl.pur + pl.chg + pl.emp + pl.fin + pl.dep + pl.oth);
    pl.pbt = r2(pl.income - pl.exp); pl.tax = g('tax'); pl.profit = r2(pl.pbt - pl.tax);
    pl.gross = r2(pl.rev - pl.mat - pl.pur - pl.chg);   /* gross profit: sales less cost of goods sold */
    var bs = { cap: -g('cap'), drw: g('drw'), res: r2(-g('res') + pl.profit), ltb: -g('ltb'), stb: -g('stb'), tpay: -g('tpay'), ocl: -g('ocl'),
      ppe: g('ppe'), ninv: g('ninv'), inv: cs, trec: g('trec'), cash: g('cash'), oca: g('oca') };
    bs.own = r2(bs.cap - bs.drw + bs.res); bs.ncl = bs.ltb; bs.cl = r2(bs.stb + bs.tpay + bs.ocl); bs.el = r2(bs.own + bs.ncl + bs.cl);
    bs.nca = r2(bs.ppe + bs.ninv); bs.ca = r2(bs.inv + bs.trec + bs.cash + bs.oca); bs.assets = r2(bs.nca + bs.ca);
    bs.diff = r2(bs.assets - bs.el);
    return { pl: pl, bs: bs, tb: totals(rows) };
  }

  /* journal lines of the App's capital and loan forms (finrep.js): kind capin | drw | loanin | loanout | givenin | givenout,
     o = { name, amt, int (interest, loanout / givenin), mode (money account 'cash' | 'bank'), lk (account of the loan for loanout /
     givenin), lt ('loan' long term | 'od' short term, loanin) }. Interest paid goes to the finance cost 'Interest on loan',
     interest received to other income 'Interest received'. Lines with nothing on either side are left out. */
  function capLoanLines(kind, o) {
    var amt = r2(num(o.amt)), int = r2(num(o.int)), name = String(o.name || '').trim(), M = o.mode === 'bank' ? (B && B.isBank && B.isBank(o.bank) ? o.bank : 'bank') : 'cash', lines;
    function m(dr, cr) { return { t: M === 'cash' ? 'cash' : 'bank', a: M, dr: r2(dr), cr: r2(cr) }; }
    if (kind === 'capin') lines = [m(amt, 0), { t: 'cap', nm: name || 'Capital', a: 'cap:' + key(name || 'Capital'), dr: 0, cr: amt }];
    else if (kind === 'drw') lines = [{ t: 'drw', nm: name || 'Drawings', a: 'drw:' + key(name || 'Drawings'), dr: amt, cr: 0 }, m(0, amt)];
    else if (kind === 'loanin') lines = [m(amt, 0), { t: 'loan', nm: name, a: (o.lt === 'od' ? 'od:' : 'loan:') + key(name), dr: 0, cr: amt }];
    else if (kind === 'givenout') lines = [{ t: 'given', nm: name, a: 'given:' + key(name), dr: amt, cr: 0 }, m(0, amt)];
    else if (kind === 'loanout') lines = [{ t: 'loan', nm: name, a: o.lk, dr: amt, cr: 0 }, { t: 'exp', nm: 'Interest on loan', a: 'exp:interest on loan', dr: int, cr: 0 }, m(0, amt + int)];
    else if (kind === 'givenin') lines = [m(amt + int, 0), { t: 'given', nm: name, a: o.lk, dr: 0, cr: amt }, { t: 'inc', nm: 'Interest received', a: 'inc:interest received', dr: 0, cr: int }];
    else return [];
    return lines.filter(function (l) { return l.dr || l.cr; });
  }

  /* ---------- Trial balance styles (finrep.js) ----------
     tbDetail: the trial balance with opening balance (day before the period), the period's debits and credits and the closing
     balance of every account, like Tally's detailed trial balance. Each line: { k, name, g, od, oc (opening), td, tc
     (transactions), dr, cr (closing, the same figures fromBooks gives) } and opening + td − tc = closing on every line.
     Profit and loss accounts open at nil (earlier years sit in 'res-earlier'); stock brought in during the period with an
     opening stock record is a transaction of opening stock (debit) and of 'cap-stock' (credit), so every column pair agrees.
     Accounts that end at nil but moved in the period are listed too. opt.each: one line per customer / supplier ('p:<key>').
     stockOff: the lines without opening stock and stock brought in (their net folded into earlier periods): ledgers only.
     tbGroups: one line per Tally-like group. tbTotals: the six column totals. prevYear: the same dates one year earlier. */
  function pair(v) { v = r2(v); return v > 0 ? [v, 0] : [0, v < 0 ? -v : 0]; }
  function setPair(o, f, v) { var p = pair(v); o[f[0]] = p[0]; o[f[1]] = p[1]; return o; }
  function moves(docs, biz, from, to) {
    var m = {};
    B.inBooks(docs, biz).forEach(function (d) {
      if (from && d.date < from || to && d.date > to) return;
      B.postings(d).forEach(function (l) { var x = m[l.a] = m[l.a] || { dr: 0, cr: 0 }; x.dr = r2(x.dr + l.dr); x.cr = r2(x.cr + l.cr); });
    });
    return m;
  }
  function tbDetail(docs, items, biz, from, to, opt) {
    learn(docs);
    opt = opt || {};
    var base = fromBooks(docs, items, biz, from, to, opt), before = from ? B.accounts(docs, biz, prevDay(from)) : {}, upto = B.accounts(docs, biz, to);
    var M = moves(docs, biz, from, to), openIn = openStock(docs, biz, from, to), rows = [], done = {}, agg = {};
    function mv(a) { return M[a] || { dr: 0, cr: 0 }; }
    function add(row, open, td, tc) { var o = Object.assign({}, row); setPair(o, ['od', 'oc'], open); o.td = r2(td); o.tc = r2(tc); setPair(o, ['dr', 'cr'], r2(open + td - tc)); rows.push(o); return o; }
    /* parties and GST: summed (or one line per party), grouped by the closing balance, else the opening one */
    Object.keys(upto).concat(Object.keys(before), Object.keys(M)).forEach(function (a) {
      if (done[a]) return; done[a] = 1;
      var u = upto[a] || 0, b0 = before[a] || 0, x = mv(a), g;
      if (!r2(u) && !r2(b0) && !x.dr && !x.cr) return;
      if (a.indexOf('p:') === 0) {
        g = u > 0 || !r2(u) && (b0 > 0 || !r2(b0) && x.dr >= x.cr) ? 'trec' : 'tpay';
        if (opt.each) { add({ k: a, name: a.slice(2), g: g, src: 'books' }, b0, x.dr, x.cr); return; }
      } else if (/^gst-/.test(a)) {   /* each GST ledger on its own line, with the head fromBooks gave the GST lines */
        var gh = base.rows.filter(function (r) { return r.k === a; })[0] || base.rows.filter(function (r) { return /^gst-/.test(r.k); })[0];
        add(gh && gh.k === a ? gh : line(a, gstName(a), gh ? gh.g : 'ocl', 0), b0, x.dr, x.cr); return;
      } else if (isPL(a)) {
        var hit = base.rows.filter(function (r) { return r.k === a; })[0];
        if (hit) add(hit, 0, x.dr, x.cr);
        else if (x.dr || x.cr) add(line(a, a.indexOf('exp:') === 0 ? cap1(a.slice(4)) : a.indexOf('inc:') === 0 ? cap1(a.slice(4)) : nmOf(a) ? nmOf(a)[0] : a, a.indexOf('inc:') === 0 ? 'oinc' : a.indexOf('exp:') === 0 ? 'oth' : nmOf(a) ? nmOf(a)[1] : 'oth', 0), 0, x.dr, x.cr);
        return;
      } else {
        var h = base.rows.filter(function (r) { return r.k === a; })[0], px = Object.keys(PREFIX).filter(function (p) { return a.indexOf(p) === 0; })[0];
        h = h || line(a, px ? pxName(a, px) : NAMES[a] ? NAMES[a][0] : a, px ? PREFIX[px] : NAMES[a] ? NAMES[a][1] : b0 >= 0 ? 'oca' : 'ocl', 0);
        add(h, b0, x.dr, x.cr); return;
      }
      var s = agg[g] = agg[g] || { o: 0, td: 0, tc: 0, n: 0 }; s.o += b0; s.td += x.dr; s.tc += x.cr; if (r2(u)) s.n++;
    });
    Object.keys(agg).forEach(function (g) {
      var s = agg[g], hit = base.rows.filter(function (r) { return r.k === g; })[0];
      var row = hit || (g === 'gst' ? line('gst', 'GST (net)', 'oca', 0) : line(g, g === 'trec' ? 'Trade receivables (customers who owe you)' : 'Trade payables (suppliers you owe)', g, 0));
      var o = add(row, s.o, s.td, s.tc); o.n = hit ? hit.n : s.n;
    });
    /* stock and earlier periods: as fromBooks made them, with stock brought in during the period as a transaction pair */
    base.rows.forEach(function (r) {
      if (r.k === 'osk') add(r, opt.os != null ? r.dr : r.dr - openIn, opt.os != null ? 0 : openIn, 0);
      else if (r.k === 'cap-stock') add(r, opt.os != null ? -r.cr : -(r.cr - openIn), 0, opt.os != null ? 0 : openIn);
      else if (r.k === 'res-earlier') add(r, r.dr - r.cr, 0, 0);
    });
    rows.sort(function (p, q) { return ORDER.indexOf(p.g) - ORDER.indexOf(q.g) || String(p.name).localeCompare(String(q.name)); });
    return { rows: rows, os: base.os, cs: base.cs };
  }
  /* without stock lines: opening stock and stock brought in leave, their net goes to profit / loss of earlier periods */
  var PAIRS = [['od', 'oc'], ['td', 'tc'], ['dr', 'cr']];
  function stockOff(rows) {
    var out = [], net = {}, er = null, det = rows.some(function (r) { return r.td != null; });
    PAIRS.forEach(function (p) { net[p[0]] = 0; });
    rows.forEach(function (r) {
      if (r.k === 'osk' || r.k === 'cap-stock') { PAIRS.forEach(function (p) { net[p[0]] += num(r[p[0]]) - num(r[p[1]]); }); return; }
      var o = Object.assign({}, r); if (r.k === 'res-earlier') er = o; out.push(o);
    });
    if (!r2(net.od) && !r2(net.td) && !r2(net.dr)) return out;
    if (!er) { er = { k: 'res-earlier', g: 'res', src: 'books' }; out.push(er); }
    PAIRS.forEach(function (p) { if (det || p[0] === 'dr') setPair(er, p, num(er[p[0]]) - num(er[p[1]]) + net[p[0]]); });
    er.name = er.cr ? 'Profit of earlier periods' : 'Loss of earlier periods';
    if (!er.dr && !er.cr && !er.od && !er.oc && !er.td && !er.tc) out.splice(out.indexOf(er), 1);
    return out.sort(function (p, q) { return ORDER.indexOf(p.g) - ORDER.indexOf(q.g); });
  }
  /* Tally-like groups in the order they print, with their English names */
  var TBG = [['gcap', 'Capital account'], ['gres', 'Reserves and surplus (profit and loss account)'], ['gloan', 'Loans (liability)'], ['gcred', 'Sundry creditors'], ['gtax', 'Duties and taxes'], ['gcl', 'Current liabilities'],
    ['gfa', 'Fixed assets'], ['ginv', 'Investments'], ['gdeb', 'Sundry debtors'], ['gcash', 'Cash-in-hand'], ['gbank', 'Bank accounts'], ['gadv', 'Loans and advances (asset)'], ['gosk', 'Opening stock'],
    ['gsales', 'Sales accounts'], ['gpur', 'Purchase accounts'], ['gdir', 'Direct expenses'], ['gind', 'Indirect expenses'], ['ginc', 'Indirect incomes']];
  /* direct expenses: costs of getting goods in or making them; the rest (rent, electricity, salary, transport) are indirect */
  var DIRECT = /(^|\s)(wages?|freight in\w*|carriage in\w*|cartage|loading|unloading|packing|factory|manufactur\w*|job work|customs|import duty|power and fuel)(\s|$)/;
  function tbGroupOf(r) {
    var g = r.g, k = r.k || '';
    if (g === 'cap' || g === 'drw') return 'gcap';
    if (g === 'res') return 'gres';
    if (g === 'ltb' || g === 'stb') return 'gloan';
    if (g === 'tpay') return 'gcred';
    if (k === 'gst' || /^gst-/.test(k) || /^gsttds-/.test(k) || k === 'tds-payable') return 'gtax';   /* Tally keeps input and output GST under Duties & Taxes */
    if (g === 'ocl') return 'gcl';
    if (g === 'ppe') return 'gfa';
    if (g === 'ninv') return 'ginv';
    if (g === 'trec') return 'gdeb';
    if (g === 'cash') return /^bank(:|$)/.test(k) ? 'gbank' : 'gcash';
    if (g === 'oca') return 'gadv';
    if (g === 'osk') return 'gosk';
    if (g === 'rev') return 'gsales';
    if (g === 'pur' || g === 'mat') return 'gpur';
    if (g === 'oinc') return 'ginc';
    if (typeof API.isDirect === 'function') return API.isDirect(r) ? 'gdir' : 'gind';   /* when the books know direct expenses, follow them */
    return DIRECT.test(key(r.name)) && !/salar/.test(key(r.name)) ? 'gdir' : 'gind';
  }
  function tbGroups(rows) {
    var s = {};
    rows.forEach(function (r) {
      var id = tbGroupOf(r), x = s[id] = s[id] || { k: 'grp:' + id, grp: id, o: 0, td: 0, tc: 0, c: 0, n: 0 };
      x.o += num(r.od) - num(r.oc); x.td += num(r.td); x.tc += num(r.tc); x.c += num(r.dr) - num(r.cr); x.n++;
    });
    return TBG.filter(function (g) { return s[g[0]]; }).map(function (g) {
      var x = s[g[0]], o = { k: x.k, grp: x.grp, name: g[1], n: x.n, td: r2(x.td), tc: r2(x.tc) };
      setPair(o, ['od', 'oc'], x.o); setPair(o, ['dr', 'cr'], x.c);
      return o;
    });
  }
  function tbTotals(rows) {
    var t = { od: 0, oc: 0, td: 0, tc: 0, dr: 0, cr: 0 };
    rows.forEach(function (r) { Object.keys(t).forEach(function (f) { t[f] += num(r[f]); }); });
    Object.keys(t).forEach(function (f) { t[f] = r2(t[f]); });
    t.dopen = r2(t.od - t.oc); t.dtr = r2(t.td - t.tc); t.diff = r2(t.dr - t.cr);
    return t;
  }
  function yearBack(iso) { var y = +iso.slice(0, 4) - 1, md = iso.slice(5); if (md === '02-29') md = '02-28'; return y + '-' + md; }
  /* previous year column: a statement of profit and loss compares the same dates one year earlier; a balance sheet compares
     the last closed year end (as at 31 March before this period's financial year), with that whole year for its profit */
  function prevYear(from, to, bs) {
    if (bs) { var y = +to.slice(0, 4) - (+to.slice(5, 7) < 4 ? 1 : 0); return [(y - 1) + '-04-01', y + '-03-31']; }
    return [from ? yearBack(from) : '', yearBack(to)];
  }

  var API = { NAMES: NAMES, ORDER: ORDER, SIDE: SIDE, headOf: headOf, fromBooks: fromBooks, totals: totals, statements: statements, openStock: openStock, prevDay: prevDay, num: num, r2: r2 };
  API.capLoanLines = capLoanLines;
  API.proper = function (s, docs) { if (docs) learn(docs); return cap1(s); };   /* money.js, the day book */
  API.gstNet = gstNet;   /* user test 2026-11-06: GST ledgers one by one in the trial balance, net on the balance sheet */   /* capital and loans (finrep.js) */
  API.tbDetail = tbDetail; API.stockOff = stockOff; API.tbGroups = tbGroups; API.tbGroupOf = tbGroupOf; API.tbTotals = tbTotals; API.TBG = TBG; API.prevYear = prevYear;   /* trial balance styles (finrep.js) */
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.NSPL = API;
})(typeof window !== 'undefined' ? window : this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tfcore.js */
try{(function(F){"use strict";function S(r){var f=parseFloat(String(r??"").replace(/,/g,""));return isFinite(f)?f:0}function a(r){return Math.round((+r+Number.EPSILON)*100)/100}function U(r){return String(r||"").trim().toLowerCase().replace(/\s+/g," ")}var Z={cap:1,res:1,ltb:1,stb:1,tpay:1,ocl:1,rev:1,oinc:1};function L(r){return Z[r.g]?a(S(r.cr)-S(r.dr)):a(S(r.dr)-S(r.cr))}function $(r){r=r||{};var f=String(r.constitution||r.gst&&(r.gst.constitution||r.gst.const)||"");if(/company|limited|pvt|private ltd/i.test(f))return!0;var o=String(r.pan||"").toUpperCase(),s=String(r.gstin||"").toUpperCase();return o.length===10?o[3]==="C":s.length===15?s[5]==="C":!1}function G(r,f){var o=r&&r.tf&&r.tf.fmt;return o==="t"||o==="v"?o:$(f)?"v":"t"}var B={transport:1,fuel:1},q={rent:1,power:1,salary:1,phone:1,repair:1,office:1,bank:1,prof:1,ads:1,misc:1},z=/freight|carriage|cartage|wage|factory|packing|loading|unloading|octroi|import duty|custom duty|customs|clearing|power and fuel|coal|job ?work|manufactur|production|labour|labor|majdoori|mazdoori|hammali/;function J(r,f){var o=String(r||"").indexOf("exp:")===0?String(r).slice(4):"";if(B[o])return!0;if(q[o])return!1;var s=F.NSHeads||(typeof NSHeads<"u"?NSHeads:null),h=s&&s.find(f||o);if(h&&!s.isIncome(h))return h.t==="dexp";var m=U(f)+" "+U(o);return/office|admin|sales|selling|outward/.test(m)?!1:z.test(m)}function K(r){return(r.g==="emp"||r.g==="oth")&&r.k!=="round-off"}function Q(r,f){return K(r)?r.dx!=null?!!r.dx:f&&f[r.k]!=null?!!f[r.k]:J(r.k,r.en||r.name):!1}function x(r,f,o){f=a(S(f));var s=0,h=0,m=0,c=0,b=0,T=[],y=[],g=[],D=[],H=[],n=[],N=[];r.forEach(function(p){var d=L(p);p.g==="osk"?s=a(s+d):p.g==="rev"?p.k==="sales-return"?m=a(m-d):h=a(h+d):p.g==="pur"?p.k==="purchase-return"?b=a(b-d):c=a(c+d):p.g==="mat"?T.push({t:"row",row:p,v:d}):p.g==="emp"||p.g==="oth"?(Q(p,o)?y:g).push({t:"row",row:p,v:d}):p.g==="dep"?D.push({t:"row",row:p,v:d}):p.g==="fin"?H.push({t:"row",row:p,v:d}):p.g==="tax"?n.push({t:"row",row:p,v:d}):p.g==="oinc"&&N.push({t:"row",row:p,v:d})});function i(p){return a(p.reduce(function(d,I){return d+I.v},0))}var _=a(h-m),j=a(c-b),E=a(_+f-s-j-i(T)-i(y)),k=[],l=[];s&&k.push({t:"osk",v:s}),(c||b)&&k.push({t:"pur",v:j,parts:b?[{t:"purg",v:c},{t:"pret",v:b}]:null}),k=k.concat(T),y.length&&k.push({t:"dirh",v:i(y),parts:y}),E>=0&&k.push({t:"gpcd",v:E}),(h||m)&&l.push({t:"sales",v:_,parts:m?[{t:"salg",v:h},{t:"sret",v:m}]:null}),l.push({t:"csk",v:f}),E<0&&l.push({t:"glcd",v:-E});var M=a(Math.max(i(k),i(l))),O=a(E+i(N)-i(g)-i(D)-i(H)-i(n)),C=[],w=[];E<0&&C.push({t:"glbd",v:-E}),g.length&&C.push({t:"indh",v:i(g),parts:g}),C=C.concat(D,H,n),O>=0&&C.push({t:"np",v:O}),E>=0&&w.push({t:"gpbd",v:E}),w=w.concat(N),O<0&&w.push({t:"nl",v:-O});var R=a(Math.max(i(C),i(w)));return{tr:{dr:k,cr:l,tot:M,drTot:i(k),crTot:i(l)},pl:{dr:C,cr:w,tot:R,drTot:i(C),crTot:i(w)},gross:E,net:O,os:s,cs:f,sales:_,purchases:j,direct:i(y),indirect:i(g)}}function tt(r,f,o,s){s=s||{},f=a(S(f)),o=a(S(o));var h=s.capOpen||{},m=s.dep||{},c={},b=0,T=[],y=0,g=[],D=[];function H(t,e,u){var v=c[t]=c[t]||{k:t,name:e,open:0,add:0,drw:0};return u&&!v.row&&(v.row=u),v}var n={ltb:[],stb:[],tpay:[],duty:[],ocl:[],ppe:[],ninv:[],trec:[],cash:[],bank:[],chq:[],oca:[],gstin:[],tdsr:[]};r.forEach(function(t){var e=L(t);if(t.g==="cap")if(t.k.indexOf("cap:")===0){var u=H(t.k.slice(4),t.en||t.name,t),v=a(S(h[t.k]));u.open=a(u.open+v),u.add=a(u.add+e-v)}else b=a(b+e);else t.g==="drw"?t.k.indexOf("drw:")===0&&(c[t.k.slice(4)]||r.some(function(et){return et.k==="cap:"+t.k.slice(4)}))?H(t.k.slice(4),"").drw+=e:T.push({t:"row",row:t,v:e}):t.g==="res"?y=a(y+e):t.g==="ltb"?n.ltb.push(t):t.g==="stb"?n.stb.push(t):t.g==="tpay"?n.tpay.push(t):t.g==="ocl"?(t.k==="gst"||/^gst-/.test(t.k)||t.k==="tds-payable"||/\b(gst|tds|tcs|tax|duty|duties|cess)\b/i.test(t.en||t.name||"")?n.duty:n.ocl).push(t):t.g==="ppe"?n.ppe.push(t):t.g==="ninv"?n.ninv.push(t):t.g==="trec"?n.trec.push(t):t.g==="cash"?(/^bank(:|$)/.test(t.k)?n.bank:t.k==="chq-in"?n.chq:n.cash).push(t):t.g==="oca"&&(t.k==="gst"||/^gst-/.test(t.k)?n.gstin:t.k==="tds-receivable"?n.tdsr:n.oca).push(t)}),Object.keys(c).forEach(function(t){var e=c[t];if(e.drw=a(e.drw),!e.name){var u=r.filter(function(v){return v.k==="drw:"+t})[0];e.name=u?u.en||u.name:t}});var N=Object.keys(c).map(function(t){return c[t]}).sort(function(t,e){return String(t.name).localeCompare(String(e.name))});function i(t){return a(t.reduce(function(e,u){return e+u.v},0))}var _=i(T),j=s.firm&&s.firm.caps&&s.firm.caps.length?s.firm.caps:null;if(j){var E={};j.forEach(function(t){E[t.k]=1}),j.forEach(function(t){var e=[{t:"capopen",v:t.open}];t.intro&&e.push({t:"capadd",v:t.intro}),t.int&&e.push({t:"capint",v:t.int}),t.sal&&e.push({t:"capsal",v:t.sal}),t.share&&e.push({t:t.share<0?"capshl":"capsh",v:t.share}),t.drw&&e.push({t:"capdrw",v:-t.drw}),g.push({t:"cap",name:t.name,own:c[t.k]&&c[t.k].row,v:t.close,parts:e})});var k=a(b+y),l=[],M=0,O=0;N.forEach(function(t){E[t.k]||(k=a(k+t.open),M=a(M+t.add),O=a(O+t.drw))}),k&&l.push({t:"capopen",v:k}),M&&l.push({t:"capadd",v:M}),O&&l.push({t:"capdrw",v:-O});var C=a(o-S(s.firm.appr&&s.firm.appr.profit));C&&l.push({t:C<0?"capnl":"capnp",v:C}),T.forEach(function(t){l.push({t:"capdrw",row:t.row,v:-t.v})}),l.length&&a(i(l))&&g.push({t:"capo",v:i(l),parts:l})}else if(N.length<=1){var w=N[0]||{k:"",name:"",open:0,add:0,drw:0},R=[{t:"capopen",v:a(w.open+b+y)}];w.add&&R.push({t:"capadd",v:w.add}),R.push({t:o<0?"capnl":"capnp",v:o}),w.drw&&R.push({t:"capdrw",v:-w.drw}),T.forEach(function(t){R.push({t:"capdrw",row:t.row,v:-t.v})}),g.push({t:"cap",name:w.name,own:w.row,v:i(R),parts:R})}else{N.forEach(function(e){var u=[{t:"capopen",v:e.open}];e.add&&u.push({t:"capadd",v:e.add}),e.drw&&u.push({t:"capdrw",v:-e.drw}),g.push({t:"cap",name:e.name,own:e.row,v:i(u),parts:u})});var l=[];a(b+y)&&l.push({t:"capopen",v:a(b+y)}),l.push({t:o<0?"capnl":"capnp",v:o}),T.forEach(function(e){l.push({t:"capdrw",row:e.row,v:-e.v})}),g.push({t:"capu",v:i(l),parts:l})}function p(t){return t.map(function(e){return{t:"row",row:e,v:L(e)}})}function d(t,e,u){if(!(!e.length&&!u)){var v=p(e);g.push({t,v:i(v),parts:v.length>1||u&&v.length?v:null,row:v.length===1?e[0]:null})}}d("loans",n.ltb),d("stl",n.stb),n.tpay.length&&g.push({t:"cred",v:i(p(n.tpay)),row:n.tpay[0]}),d("duty",n.duty),d("ocl",n.ocl);function I(t,e,u){if(!(!e.length&&!u)){var v=p(e);D.push({t,v:i(v),parts:v.length>1?v:null,row:v.length===1?e[0]:null})}}if(n.ppe.length){var W=n.ppe.map(function(t){var e=L(t),u=a(S(m[t.k]));return{t:"row",row:t,v:e,parts:u?[{t:"fagross",v:a(e+u)},{t:"fadep",v:-u}]:null}});D.push({t:"fa",v:i(W),parts:W})}if(I("inv",n.ninv),D.push({t:"csk",v:f}),n.trec.length){var P=n.trec.filter(function(t){return t.k==="pdd"})[0],A=i(p(n.trec));D.push(P&&L(P)?{t:"debt",v:A,row:n.trec.filter(function(t){return t.k!=="pdd"})[0]||P,pdd:-L(P),gross:a(A-L(P))}:{t:"debt",v:A,row:n.trec[0]})}I("cash",n.cash),I("chq",n.chq),I("bank",n.bank),I("adv",n.oca),I("gstin",n.gstin),I("tdsr",n.tdsr);var X=i(g),Y=i(D);return{liab:g,assets:D,tl:X,ta:Y,diff:a(Y-X),owners:N.length}}function rt(r,f,o){var s={};return(r||[]).forEach(function(h){if(!(h.type!=="jv"||f&&h.date<f||o&&h.date>o)){var m=h.lines||[];m.some(function(c){return c.a==="exp:depreciation"})&&m.forEach(function(c){String(c.a||"").indexOf("fa:")===0&&(s[c.a]=a((s[c.a]||0)+S(c.cr)-S(c.dr)))})}}),s}var V={isCompany:$,fmt:G,defaultDirect:J,canDirect:K,isDirect:Q,DIRECT_CODES:B,tradingPL:x,balanceSheet:tt,depOf:rt,amt:L};typeof module<"u"&&module.exports?module.exports=V:F.NSTF=V})(typeof window<"u"?window:this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tfview.js */
try{/* NSTFV: draws the T format final accounts of NSTF (tfcore.js) for the App (tformat.js) and profit-loss. (plreport.js).
     html(R, 'tpl' | 'bs', o)   Trading and Profit and Loss Account (R = NSTF.tradingPL) or Balance Sheet (R = NSTF.balanceSheet)
                                as one table, Dr / Liabilities on the left and Cr / Assets on the right, totals on one row; on a
                                narrow screen the two sides stack (two tables, .tf-n). o = { en (English, for paper), name(row, en) }
     rows(R, ctx, o)            the same lines as spreadsheet rows: [Particulars, Rs, Rs, Particulars, Rs, Rs]
     dx(settings)               which expenses are direct: the user's choice (settings.tf.dx) over the defaults for the App's
                                own expense heads in the screen language
   Screen words: NS.t('tf.*'); paper words: EN below (printed documents are always English). */
(function () {
  'use strict';
  var esc = NS.esc, money = NS.money, TF = window.NSTF;
  var EN = { osk: 'To Opening stock', pur: 'To Purchases', purg: 'Purchases', pret: 'Less: Purchase returns', dirh: 'To Direct expenses', gpcd: 'To Gross profit c/d',
    sales: 'By Sales', salg: 'Sales', sret: 'Less: Sales returns', csk: 'By Closing stock', glcd: 'By Gross loss c/d', glbd: 'To Gross loss b/d', indh: 'To Indirect expenses',
    np: 'To Net profit (transferred to capital account)', gpbd: 'By Gross profit b/d', nl: 'By Net loss (transferred to capital account)',
    cap: 'Capital account', capn: 'Capital account: {n}', capu: 'Profit and loss account (not yet divided between partners)', capopen: 'Opening balance', capadd: 'Add: Capital brought in',
    capnp: 'Add: Net profit', capnl: 'Less: Net loss', capdrw: 'Less: Drawings', capint: 'Add: Interest on capital', capsal: 'Add: Salary (remuneration)',
    capsh: 'Add: Share of profit', capshl: 'Less: Share of loss', capo: 'Other capital and profit of earlier periods',
    npa: 'To Net profit (transferred to P&L appropriation account)', nla: 'By Net loss (transferred to P&L appropriation account)', loans: 'Loans (long term)', stl: 'Short-term loans and bank overdraft', cred: 'Sundry creditors',
    duty: 'Duties and taxes', ocl: 'Other current liabilities', fa: 'Fixed assets', fadepx: '{n} (cost {g} less depreciation {d})', inv: 'Investments', cskb: 'Closing stock',
    debt: 'Sundry debtors', debtpdd: 'Sundry debtors {g} less provision for doubtful debts {d}', cash: 'Cash in hand', chq: 'Cheques in hand', bank: 'Bank', adv: 'Loans and advances', gstin: 'GST input credit', tdsr: 'TDS receivable',
    to: 'To {x}', by: 'By {x}', diff: 'Difference (trial balance does not agree)', total: 'Total', part: 'Particulars', amt: 'Amount (Rs)', dr: 'Dr.', cr: 'Cr.',
    liab: 'Liabilities', assets: 'Assets', t_tpl: 'Trading and Profit and Loss Account', t_bs: 'Balance Sheet', trd: 'Trading account', pla: 'Profit and loss account' };
  var LESS = { pret: 1, sret: 1, capdrw: 1, fadep: 1, capnl: 1, capshl: 1 };
  /* groups that name their only account after a colon: "Loans (long term): HDFC Bank" */
  var NAMED = { loans: 1, stl: 1, inv: 1, adv: 1, duty: 1, ocl: 1 };

  function w(id, o, v) {
    var s = o.en ? EN[id] : NS.t('tf.' + id);
    return v ? s.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s;
  }
  function nm(row, o) { return o.name ? o.name(row, !!o.en) : o.en ? row.en || row.name : row.loc || row.name; }
  function m(v) { return v == null || v === '' ? '' : money(v, false); }
  function lab(x, side, ctx, o, top) {
    if (x.t === 'row') {
      var n = nm(x.row, o);
      if (x.parts) { var g = x.parts[0], d = x.parts[1]; n = w('fadepx', o, { n: n, g: m(g.v), d: m(-d.v) }); }
      return top && ctx === 'tpl' ? w(side === 'dr' ? 'to' : 'by', o, { x: n }) : n;
    }
    if (x.t === 'capdrw' && x.row) return w('capdrw', o) + ' (' + nm(x.row, o) + ')';
    if (x.t === 'cap') { var on = x.own ? nm(x.own, o) : x.name; return on ? w('capn', o, { n: on }) : w('cap', o); }
    if (x.t === 'csk' && ctx === 'bs') return w('cskb', o);
    if (x.t === 'debt' && x.pdd) return w('debtpdd', o, { g: m(x.gross), d: m(x.pdd) });   /* WP-3 */
    if (o.firm && (x.t === 'np' || x.t === 'nl')) return w(x.t + 'a', o);   /* a firm: the net profit or loss goes to the appropriation account */
    if (NAMED[x.t] && x.row && !x.parts) return w(x.t, o) + ': ' + nm(x.row, o);
    return w(x.t, o);
  }
  function show(x) { return LESS[x.t] ? Math.abs(x.v) : x.v; }
  /* one side as rows { l (label), i (inner amount), v (outer amount), c (class) } */
  function flat(lines, side, ctx, o) {
    var out = [];
    lines.forEach(function (x) {
      if (x.parts && !(x.t === 'row')) {
        out.push({ l: lab(x, side, ctx, o, true), c: 'h' });
        x.parts.forEach(function (p, i) { out.push({ l: lab(p, side, ctx, o, false), i: show(p), v: i === x.parts.length - 1 ? x.v : null, c: 'sub' }); });
      } else out.push({ l: lab(x, side, ctx, o, true), v: x.v });
    });
    return out;
  }
  /* the two sides of a part, balanced with a difference row when they do not agree */
  function sides(R, ctx, o) {
    var parts = [];
    if (ctx === 'tpl') {
      parts.push({ h: w('trd', o), a: flat(R.tr.dr, 'dr', ctx, o), b: flat(R.tr.cr, 'cr', ctx, o), tot: R.tr.tot });
      parts.push({ h: w('pla', o), a: flat(R.pl.dr, 'dr', ctx, o), b: flat(R.pl.cr, 'cr', ctx, o), tot: R.pl.tot });
    } else {
      var a = flat(R.liab, 'dr', ctx, o), b = flat(R.assets, 'cr', ctx, o);
      if (Math.abs(R.diff) >= 0.005) (R.diff > 0 ? a : b).push({ l: w('diff', o), v: Math.abs(R.diff), c: 'bad' });
      parts.push({ a: a, b: b, tot: Math.max(R.tl, R.ta) });
    }
    return parts;
  }
  /* "Dr." / "Cr." keep their dot at the end in right-to-left screens (round C: ".Dr") */
  function heads(ctx, o) { return ctx === 'bs' ? [w('liab', o), w('assets', o)] : [w('dr', o), w('cr', o)].map(function (s) { return /^[A-Za-z]+\.$/.test(s) ? '\u2066' + s + '\u2069' : s; }); }
  function cells(r) { return r ? '<th scope="row" class="l' + (r.c === 'sub' ? ' sub' : '') + '">' + esc(r.l) + '</th><td class="n i">' + m(r.i) + '</td><td class="n">' + m(r.v) + '</td>' : '<td></td><td></td><td></td>'; }
  function html(R, ctx, o) {
    o = o || {};
    var H = heads(ctx, o), P = sides(R, ctx, o), sub = '<th class="l">' + esc(w('part', o)) + '</th><th class="n" colspan="2">' + esc(w('amt', o)) + '</th>';
    var wide = '<table class="tbl tf-t tf-w"><thead><tr><th class="l tf-side" colspan="3">' + esc(H[0]) + '</th><th class="l tf-side" colspan="3">' + esc(H[1]) + '</th></tr><tr>' + sub + sub + '</tr></thead><tbody>' +
      P.map(function (p) {
        var n = Math.max(p.a.length, p.b.length), s = p.h ? '<tr class="sec"><th colspan="6" class="l">' + esc(p.h) + '</th></tr>' : '';
        for (var i = 0; i < n; i++) s += '<tr class="' + [p.a[i] && p.a[i].c, p.b[i] && p.b[i].c].filter(Boolean).map(function (c) { return 'a-' + c; }).join(' ') + '">' + cells(p.a[i]) + cells(p.b[i]) + '</tr>';
        return s + '<tr class="tot"><th class="l">' + esc(w('total', o)) + '</th><td></td><td class="n">' + m(p.tot) + '</td><th class="l">' + esc(w('total', o)) + '</th><td></td><td class="n">' + m(p.tot) + '</td></tr>';
      }).join('') + '</tbody></table>';
    if (o.en) return wide;
    /* narrow screens: the left side, then the right side */
    var narrow = [0, 1].map(function (k) {
      return '<table class="tbl tf-t tf-n"><thead><tr><th class="l tf-side" colspan="3">' + esc(H[k]) + '</th></tr><tr>' + sub + '</tr></thead><tbody>' +
        P.map(function (p) {
          var L = k ? p.b : p.a;
          return (p.h ? '<tr class="sec"><th colspan="3" class="l">' + esc(p.h) + '</th></tr>' : '') + L.map(function (r) { return '<tr class="a-' + (r.c || 'x') + '">' + cells(r) + '</tr>'; }).join('') +
            '<tr class="tot"><th class="l">' + esc(w('total', o)) + '</th><td></td><td class="n">' + m(p.tot) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }).join('');
    return '<div class="tf-box">' + wide + narrow + '</div>';
  }
  /* spreadsheet rows (English): one row per line, both sides side by side */
  function rows(R, ctx, oo) {
    var o = { en: true, firm: !!(oo && oo.firm) }, H = heads(ctx, o), out = [[H[0], '', '', H[1], '', ''], [EN.part, 'Rs', 'Rs', EN.part, 'Rs', 'Rs']];
    function c(r) { return r ? [(r.c === 'sub' ? '    ' : '') + r.l, r.i == null ? '' : r.i, r.v == null ? '' : r.v] : ['', '', '']; }
    sides(R, ctx, o).forEach(function (p) {
      if (p.h) out.push([p.h, '', '', '', '', '']);
      for (var i = 0; i < Math.max(p.a.length, p.b.length); i++) out.push(c(p.a[i]).concat(c(p.b[i])));
      out.push(['Total', '', p.tot, 'Total', '', p.tot]);
    });
    return out;
  }
  /* direct or indirect: defaults for the App's own heads (as typed in the screen language and in English) under the user's choice */
  var CODE_EN = { transport: 'Transport and freight', fuel: 'Fuel', rent: 'Rent', power: 'Electricity', salary: 'Salary and wages', phone: 'Phone and internet', repair: 'Repairs and maintenance',
    office: 'Office expenses', bank: 'Bank charges', prof: 'Professional fees', ads: 'Advertising', misc: 'Miscellaneous' };
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  /* a manufacturer's power, fuel, wages and carriage are factory costs: direct by default, the same rule the AS 2 full cost and
     the manufacturing account use, so every screen shows one gross profit (round C) */
  var MAKER = { power: 1, salary: 1, fuel: 1, transport: 1 };
  function dx(settings, maker) {
    var o = {};
    Object.keys(CODE_EN).forEach(function (c) {
      var d = maker && MAKER[c] ? true : TF.defaultDirect('exp:' + c, CODE_EN[c]);
      o['exp:' + c] = d; o['exp:' + key(CODE_EN[c])] = d; o['exp:' + key(NS.t('app.ex_' + c))] = d;
    });
    return Object.assign(o, settings && settings.tf && settings.tf.dx || {});
  }
  window.NSTFV = { EN: EN, html: html, rows: rows, dx: dx, CODE_EN: CODE_EN };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* plreport.js */
try{/* profit-loss.niveshsahayak.in: trial balance, profit and loss and balance sheet on the shared data home.
   The figures come from the saved records (NSPL.fromBooks over NSBooks and NSStock) or, for a business whose books are
   kept elsewhere (Tally, a CA, a register), only from lines typed here. Typed lines add what the documents never hold:
   fixed assets and depreciation, capital, loans, drawings, other income, tax. Every line has a Schedule III head and can be
   moved to another head. A set of statements can be saved as a 'pl' record (books.js ignores it); a draft of the typed
   lines is kept in this browser per business. Screens are in the user's language; the print sheet is English. */
(function () {
  'use strict';
  var $ = NS.$, $$ = NS.$$, esc = NS.esc, num = NS.num, r2 = NS.r2, money = NS.money, P = NSPL, t = NSB.t, key = NSB.key;
  var SITE = 'profit-loss', TABS = ['pl', 'bs', 'tb', 'saved'], cur = 'pl', W = null, wid = '';
  /* credit-nature heads: their amount is cr − dr */
  var CRH = { cap: 1, res: 1, ltb: 1, stb: 1, tpay: 1, ocl: 1, rev: 1, oinc: 1 };
  var EN_H = { cap: 'Capital', drw: 'Drawings', res: 'Reserves and surplus', ltb: 'Long-term borrowings', stb: 'Short-term borrowings', tpay: 'Trade payables', ocl: 'Other current liabilities',
    ppe: 'Property, plant and equipment', ninv: 'Investments', trec: 'Trade receivables', cash: 'Cash and cash equivalents', oca: 'Short-term loans, advances and other current assets',
    rev: 'Revenue from operations', oinc: 'Other income', osk: 'Opening stock', mat: 'Cost of materials consumed', pur: 'Purchases of stock-in-trade', emp: 'Employee benefits expense',
    fin: 'Finance costs', dep: 'Depreciation and amortisation expense', oth: 'Other expenses', tax: 'Tax expense' };

  function route() { var h = location.hash.slice(1); cur = TABS.indexOf(h) >= 0 ? h : 'pl'; show(true); }
  function show(focus) {
    NSB.navMark(cur);
    return NSB.load().then(function () {
      var pane = $('[data-pane]');
      NSB.modeLine();
      if (!NSB.biz()) { pane.innerHTML = NSB.noBiz(); return; }
      work();
      pane.innerHTML = NSB.bizBar() + (cur === 'saved' ? savedHtml() : mainHtml());
      wire(pane);
      if (focus) NSB.focusH2(pane);
    });
  }
  function D() { return NSB.mine(); }
  function byId(id) { return NSB.data().doc.filter(function (d) { return d.id === id; })[0]; }

  /* ---------- working set: one per business, draft kept in this browser ---------- */
  function work() {
    var b = NSB.biz(), id = b.id || key(b.name);
    if (W && wid === id) return;
    wid = id; W = null;
    try { W = JSON.parse(localStorage.getItem('ns-pl-draft-' + id) || 'null'); } catch (e) {}
    W = Object.assign({ src: 'books', typed: [], os: null, cs: null, heads: {}, saveId: '' }, W || {});
  }
  function keepDraft() { try { localStorage.setItem('ns-pl-draft-' + wid, JSON.stringify(W)); } catch (e) {} }
  /* expense heads typed in the screen language: their head */
  function headMap() {
    var m = {}; m[key(t('app.ex_salary'))] = 'emp'; m[key(t('br.e_int'))] = 'fin'; m[key(t('br.e_emi'))] = 'ltb'; m[key(t('br.e_chg'))] = 'oth';
    return m;
  }
  function calc() {
    var p = NSB.period(SITE), base;
    if (W.src === 'typed') {
      base = { rows: [], os: r2(num(W.os)), cs: r2(num(W.cs)) };
      if (base.os) base.rows.push({ k: 'osk', name: 'Opening stock', g: 'osk', dr: base.os, cr: 0, src: 'stock' });
    } else base = P.fromBooks(D(), NSB.data().item, NSB.bizName(), p.from, p.to, { os: W.os, cs: W.cs, map: headMap() });
    var rows = base.rows.map(function (r) { return W.heads[r.k] ? Object.assign({}, r, { g: W.heads[r.k] }) : r; })
      .concat(W.typed.map(function (r, i) { return Object.assign({ src: 'typed', ti: i }, r); }));
    rows.sort(function (a, b) { return P.ORDER.indexOf(a.g) - P.ORDER.indexOf(b.g); });
    return { p: p, rows: rows, os: base.os, cs: base.cs, F: P.statements(rows, base.cs) };
  }
  /* screen names of the lines made from the books (expense lines keep the head the user typed) */
  var LBL = { sales: 'sales', 'sales-return': 'sret', purchases: 'pur', 'purchase-return': 'pret', 'round-off': 'round', cash: 'cash', bank: 'bank', 'chq-in': 'chqin', 'chq-out': 'chqout',
    'tds-receivable': 'tdsr', 'tds-payable': 'tdsp', opening: 'opening', osk: 'osk', 'cap-stock': 'capstock' };
  function nm(r) {
    if (r.src === 'typed') return r.name;
    if (r.k === 'trec' || r.k === 'tpay') return t('pl.l_' + r.k, { n: r.n });
    if (r.k === 'gst') return t(r.dr ? 'pl.l_gstin' : 'pl.l_gstout');
    if (r.k === 'res-earlier') return t(r.cr ? 'pl.l_earlierp' : 'pl.l_earlierl');
    if (r.k === 'opening') return t('fx.l_opening');
    return LBL[r.k] && !(r.k === 'bank' && r.name !== 'Bank') ? t('pl.l_' + LBL[r.k]) : r.name;
  }
  function amt(r) { return CRH[r.g] ? r2(r.cr - r.dr) : r2(r.dr - r.cr); }

  /* ---------- screens ---------- */
  function mainHtml() {
    var C = calc(), F = C.F, p = C.p;
    var head = '<div class="pane-hd"><h2>' + esc(t('pl.t_' + cur)) + '</h2><div class="quick"><button type="button" class="btn primary" data-add>+ ' + esc(t('pl.addline')) + '</button></div></div>';
    var setup = NSB.periodBar(SITE) + '<div class="sb-period"><div class="f"><label for="pl-src">' + esc(t('pl.src')) + '</label><select id="pl-src"><option value="books"' + (W.src === 'books' ? ' selected' : '') + '>' + esc(t('pl.src_books')) + '</option><option value="typed"' + (W.src === 'typed' ? ' selected' : '') + '>' + esc(t('pl.src_typed')) + '</option></select></div>' +
      '<div class="f"><label for="pl-os">' + esc(t('pl.os', { d: NS.fmtDate(p.from) })) + '</label><input id="pl-os" inputmode="decimal" value="' + esc(W.os == null ? '' : W.os) + '" placeholder="' + esc(W.src === 'books' ? money(C.os, false) : '0') + '"></div>' +
      '<div class="f"><label for="pl-cs">' + esc(t('pl.cs', { d: NS.fmtDate(p.to) })) + '</label><input id="pl-cs" inputmode="decimal" value="' + esc(W.cs == null ? '' : W.cs) + '" placeholder="' + esc(W.src === 'books' ? money(C.cs, false) : '0') + '"></div></div>' +
      '<p class="hint">' + esc(t(W.src === 'books' ? 'pl.stockh' : 'pl.typedh')) + (W.src === 'books' ? ' ' + esc(t('pl.stockh2')) : '') + '</p>';   /* round C: what the App already posted is in; typing it again counts it twice */
    var ok = Math.abs(F.tb.diff) < 0.005;
    var tiles = '<div class="tiles"><div class="tile"><span>' + esc(t('pl.k_rev')) + '</span><b>' + money(F.pl.rev) + '</b></div><div class="tile"><span>' + esc(t('pl.k_gross')) + '</span><b>' + money(tfOn() ? tfFigs(C).R.gross : F.pl.gross) + '</b></div>' +
      '<div class="tile' + (F.pl.profit < 0 ? ' neg' : ' ok') + '"><span>' + esc(t(F.pl.profit < 0 ? 'pl.k_loss' : 'pl.k_profit')) + '</span><b>' + money(Math.abs(F.pl.profit)) + '</b></div>' +
      '<a class="tile' + (ok ? ' ok' : ' warn') + '" href="#tb"><span>' + esc(t('pl.k_tb')) + '</span><b>' + esc(ok ? t('pl.agrees') : money(F.tb.diff)) + '</b></a></div>';
    var warn = '';
    if (!ok) warn += '<p class="sb-note bad">' + esc(t('pl.w_diff', { x: money(Math.abs(F.tb.diff)), s: t(F.tb.diff > 0 ? 'pl.dr' : 'pl.cr') })) + '</p>';
    var typedCash = W.typed.some(function (r) { return r.g === 'cash'; });
    if (!typedCash) C.rows.forEach(function (r) { if ((r.k === 'cash' || /^bank(:|$)/.test(r.k)) && r.cr) warn += '<p class="sb-note bad">' + esc(t('pl.w_neg', { a: nm(r) })) + '</p>'; });
    if (W.src === 'books' && !C.rows.some(function (r) { return r.g === 'rev'; })) warn += '<p class="sb-note">' + esc(t('pl.w_nosales')) + '</p>';
    if (W.src === 'books' && cur !== 'bs') warn += '<p class="hint">' + esc(t('uf.pfpl')) + '</p>';   /* why the App's Profit report can show another figure */
    var body = withPY(cur === 'bs' ? bsHtml(C) : cur === 'tb' ? tbHtml(C) : plHtml(C), C);
    if (cur !== 'tb' && window.NSTF) body = fmtSwitch() + (tfOn() ? tfHtml(C) : body);   /* T format (tfcore.js, tfview.js) */
    return head + setup + tiles + warn + body +
      '<div class="btns"><button type="button" class="btn primary" data-save>' + esc(t('sb.save')) + '</button><button type="button" class="btn" data-print>' + esc(t('sb.print')) + '</button><button type="button" class="btn" data-pdf>' + esc(t('sb.pdf')) + '</button><button type="button" class="btn" data-csv>' + esc(t('sb.csv')) + '</button>' +
      (W.typed.length || W.os != null || W.cs != null || Object.keys(W.heads).length ? '<button type="button" class="btn danger" data-reset>' + esc(t('pl.reset')) + '</button>' : '') + '</div>' +
      '<div class="sb-print">' + sheetPY(C) + '</div>';
  }
  function tr(label, v, cls, sub) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th scope="row" class="l' + (sub ? ' sub' : '') + '">' + esc(label) + '</th><td class="n">' + (v == null ? '' : money(v, false)) + '</td></tr>'; }
  function subs(C, g, neg) { return P.gstNet(C.rows).filter(function (r) { return r.g === g; }).map(function (r) { return tr(nm(r), neg ? -amt(r) : amt(r), '', 1); }).join(''); }
  function hd(g, v, C, neg) { return tr(t('pl.g_' + g), v, 'b') + (C.rows.filter(function (r) { return r.g === g; }).length > 1 || g === 'oth' || g === 'emp' ? subs(C, g, neg) : ''); }
  function plHtml(C) {
    var L = C.F.pl, p = C.p;
    return '<h3>' + esc(t('pl.plfor', { a: NS.fmtDate(p.from), b: NS.fmtDate(p.to) })) + '</h3><div class="tbl-wrap"><table class="tbl pl-st"><thead><tr><th class="l">' + esc(t('sb.part')) + '</th><th class="n">' + esc(t('pl.amt')) + '</th></tr></thead><tbody>' +
      hd('rev', L.rev, C) + hd('oinc', L.oinc, C) + tr(t('pl.income'), L.income, 'tot') +
      '<tr class="sec"><th colspan="2" class="l">' + esc(t('pl.expenses')) + '</th></tr>' +
      (L.mat ? hd('mat', L.mat, C) : '') + hd('pur', L.pur, C) + tr(t('pl.chg'), L.chg, 'b') + tr(t('pl.l_osk'), C.os, '', 1) + tr(t('pl.lesscs'), C.cs, '', 1) +
      hd('emp', L.emp, C) + hd('fin', L.fin, C) + hd('dep', L.dep, C) + hd('oth', L.oth, C) + tr(t('pl.totexp'), L.exp, 'tot') +
      tr(t('pl.pbt'), L.pbt, 'tot') + (L.tax ? hd('tax', L.tax, C) : '') + tr(t(L.profit < 0 ? 'pl.loss' : 'pl.profit'), Math.abs(L.profit), 'tot big') + '</tbody></table></div>' +
      '<p class="sb-note">' + esc(t('pl.grossh', { g: money(L.gross) })) + '</p>';
  }
  /* WP-3: trade receivables before the provision for doubtful debts, and the provision taken off */
  function pddHtml(C, row) {
    var p = C.rows.filter(function (x) { return x.k === 'pdd'; })[0], v = p ? NS.r2(NS.num(p.cr) - NS.num(p.dr)) : 0;
    return v ? row('wo.l_gross', 'Before provision', NS.r2(C.F.bs.trec + v)) + row('wo.l_pdd', 'Less: provision for doubtful debts', -v) : '';
  }
  function bsHtml(C) {
    var S = C.F.bs;
    return '<h3>' + esc(t('pl.bsat', { d: NS.fmtDate(C.p.to) })) + '</h3><div class="tbl-wrap"><table class="tbl pl-st"><thead><tr><th class="l">' + esc(t('sb.part')) + '</th><th class="n">' + esc(t('pl.amt')) + '</th></tr></thead><tbody>' +
      '<tr class="sec"><th colspan="2" class="l">' + esc(t('pl.el')) + '</th></tr>' +
      tr(t('pl.own'), S.own, 'b') + subs(C, 'cap') + (S.drw ? tr(t('pl.lessdrw'), -S.drw, '', 1) : '') + tr(t('pl.g_res'), S.res, '', 1) +
      (S.ltb ? tr(t('pl.ncl'), S.ncl, 'b') + subs(C, 'ltb') : '') +
      tr(t('pl.cl'), S.cl, 'b') + (S.stb ? tr(t('pl.g_stb'), S.stb, '', 1) : '') + tr(t('pl.g_tpay'), S.tpay, '', 1) + tr(t('pl.g_ocl'), S.ocl, '', 1) +
      tr(t('pl.total'), S.el, 'tot') +
      '<tr class="sec"><th colspan="2" class="l">' + esc(t('pl.assets')) + '</th></tr>' +
      (S.nca ? tr(t('pl.nca'), S.nca, 'b') + (S.ppe ? tr(t('pl.g_ppe'), S.ppe, '', 1) : '') + (S.ninv ? tr(t('pl.g_ninv'), S.ninv, '', 1) : '') : '') +
      tr(t('pl.ca'), S.ca, 'b') + tr(t('pl.inv'), S.inv, '', 1) + tr(t('pl.g_trec'), S.trec, '', 1) + pddHtml(C, function (k, en, v) { return tr(t(k), v, '', 1); }) + tr(t('pl.g_cash'), S.cash, '', 1) + tr(t('pl.g_oca'), S.oca, '', 1) +
      tr(t('pl.total'), S.assets, 'tot') + (Math.abs(S.diff) >= 0.005 ? tr(t('pl.bsdiff'), S.diff, 'bad') : '') + '</tbody></table></div>' +
      '<p class="sb-note">' + esc(t('pl.bsh')) + '</p>';
  }
  function headSel(id, g, attr) {
    function opts(side) { return P.ORDER.filter(function (h) { return P.SIDE[h] === side && h !== 'osk'; }).map(function (h) { return '<option value="' + h + '"' + (h === g ? ' selected' : '') + '>' + esc(t('pl.g_' + h)) + '</option>'; }).join(''); }
    return '<select id="' + id + '" ' + (attr || '') + '><optgroup label="' + esc(t('pl.side_bs')) + '">' + opts('bs') + '</optgroup><optgroup label="' + esc(t('pl.side_pl')) + '">' + opts('pl') + '</optgroup></select>';
  }
  function tbHtml(C) {
    var T = C.F.tb, i = 0;
    return '<h3>' + esc(t('pl.tbas', { d: NS.fmtDate(C.p.to) })) + '</h3><p class="hint">' + esc(t('pl.tbh')) + '</p><div class="tbl-wrap"><table class="tbl pl-tb"><thead><tr><th class="l">' + esc(t('pl.acct')) + '</th><th class="l">' + esc(t('pl.head')) + '</th><th class="n">' + esc(t('pl.dr')) + '</th><th class="n">' + esc(t('pl.cr')) + '</th><th></th></tr></thead><tbody>' +
      C.rows.map(function (r) {
        var id = 'pl-h' + (i++), mov = r.src === 'books' && r.g !== 'osk';
        return '<tr><td class="l">' + esc(nm(r)) + (r.src === 'typed' ? ' <span class="pill">' + esc(t('pl.typed')) + '</span>' : '') + '</td><td class="l">' +
          (mov ? '<label class="sr" for="' + id + '">' + esc(t('pl.head')) + '</label>' + headSel(id, r.g, 'data-move="' + esc(r.k) + '"') : r.src === 'typed' ? esc(t('pl.g_' + r.g)) : esc(t('pl.g_' + r.g))) + '</td>' +
          '<td class="n">' + (r.dr ? money(r.dr, false) : '') + '</td><td class="n">' + (r.cr ? money(r.cr, false) : '') + '</td><td>' +
          (r.src === 'typed' ? '<button type="button" class="btn sm" data-edit="' + r.ti + '">' + esc(t('sb.edit')) + '</button> <button type="button" class="btn sm danger" data-rm="' + r.ti + '">' + esc(t('sb.del')) + '</button>' : '') + '</td></tr>';
      }).join('') + '</tbody><tfoot><tr><th class="l" colspan="2">' + esc(t('pl.total')) + '</th><th class="n">' + money(T.dr, false) + '</th><th class="n">' + money(T.cr, false) + '</th><th></th></tr>' +
      (Math.abs(T.diff) >= 0.005 ? '<tr class="bad"><th class="l" colspan="2">' + esc(t('pl.k_tb')) + '</th><th class="n" colspan="2">' + money(T.diff) + '</th><th></th></tr>' : '') + '</tfoot></table></div>' +
      '<p class="sb-note">' + esc(t('pl.csnote', { x: money(C.cs) })) + '</p>';
  }

  /* ---------- previous year column (Schedule III): the same dates one year earlier, from the saved records ----------
     The tables are drawn as before for this period and for last year; the second one's figures are put beside the first,
     row by row (rows only last year had go in at their place). Typed lines belong to this period only, so a statement made
     from typed lines alone has no previous year (—). */
  function prevCalc(C) {
    var r = P.prevYear(C.p.from, C.p.to, cur === 'bs'), pl = cur !== 'bs';
    var has = W.src === 'books' && D().some(function (d) { return d.date && d.date <= r[1] && (!pl || d.date >= r[0]) && (NSBooks.role(d) || d.type === 'stk'); });
    if (!has) return { r: r, bs: !pl };
    var base = P.fromBooks(D(), NSB.data().item, NSB.bizName(), r[0], r[1], { map: headMap() });
    var rows = base.rows.map(function (x) { return W.heads[x.k] ? Object.assign({}, x, { g: W.heads[x.k] }) : x; });
    rows.sort(function (a, b) { return P.ORDER.indexOf(a.g) - P.ORDER.indexOf(b.g); });
    return { r: r, bs: !pl, C: { p: { from: r[0], to: r[1] }, rows: rows, os: base.os, cs: base.cs, F: P.statements(rows, base.cs) } };
  }
  function rowKey(tr) {   /* class and label; the profit or loss line matches whichever word it has */
    var c = tr.firstElementChild, x = c ? c.textContent.trim().replace(/\s+/g, ' ') : '';
    return /\bbig\b/.test(tr.className) || /^(Profit|Loss) for the period$/.test(x) ? 'PL|' + tr.className : tr.className + '|' + x;
  }
  /* one table of this period (a) with last year's table (b) beside it; b null = no records */
  function pyTable(a, b, heads) {
    var dash = '—', th = a.tHead && a.tHead.rows[0];
    if (th) { th.cells[th.cells.length - 1].textContent = heads[0]; var x = document.createElement('th'); x.className = 'n'; x.textContent = heads[1]; th.appendChild(x); }
    var A1 = [].slice.call(a.tBodies[0].rows), last = null, used = [];
    A1.forEach(function (tr) { var c = tr.cells[0]; if (tr.cells.length === 1 && c.colSpan > 1) c.colSpan = 3; else { var d = document.createElement('td'); d.className = 'n'; d.textContent = b ? '' : dash; tr.appendChild(d); } });
    if (!b) return;
    [].slice.call(b.tBodies[0].rows).forEach(function (tr) {
      if (tr.cells.length === 1) return;
      var k = rowKey(tr), v = tr.cells[tr.cells.length - 1].textContent, hit = null;
      for (var i = 0; i < A1.length; i++) if (!used[i] && A1[i].cells.length > 1 && rowKey(A1[i]) === k) { hit = A1[i]; used[i] = 1; break; }
      if (!hit) {
        hit = tr.cloneNode(true); hit.cells[hit.cells.length - 1].textContent = dash; hit.appendChild(document.createElement('td')).className = 'n';
        if (last && last.nextSibling) last.parentNode.insertBefore(hit, last.nextSibling); else (last ? last.parentNode : a.tBodies[0]).appendChild(hit);
      } else if (/^PL\|/.test(k) && hit.cells[0].textContent !== tr.cells[0].textContent && v) v = '-' + v;   /* profit this year, loss last year */
      hit.cells[hit.cells.length - 1].textContent = v || (hit.cells[hit.cells.length - 2].textContent.trim() ? dash : ''); last = hit;
    });
    A1.forEach(function (tr) { var c = tr.cells[tr.cells.length - 1]; if (tr.cells.length > 2 && !c.textContent && tr.cells[1].textContent) c.textContent = dash; });
  }
  function pyNote(pr, en) {
    var a = NS.fmtDate(pr.r[0]), b = NS.fmtDate(pr.r[1]);
    if (pr.bs) return en ? (pr.C ? 'Previous year: as at ' + b + ', the last year end, from the saved records.' : 'Previous year (as at ' + b + '): no records, shown as —.') : t(pr.C ? 'fx.pybs' : 'fx.pybsnone', { b: b });
    return en ? (pr.C ? 'Previous year: ' + a + ' to ' + b + ', the same dates one year earlier, from the saved records.' : 'Previous year (' + a + ' to ' + b + '): no records, shown as —.')
      : t(pr.C ? 'tbs.pyh' : 'tbs.pynone', { a: a, b: b });
  }
  /* screen: the statement of this tab with the previous year column */
  function withPY(html, C) {
    if (cur === 'tb') return html;
    var pr = prevCalc(C), box = document.createElement('div'), old = document.createElement('div');
    box.innerHTML = html;
    if (pr.C) old.innerHTML = cur === 'bs' ? bsHtml(pr.C) : plHtml(pr.C);
    var ta = box.querySelector('table'), tb = pr.C && old.querySelector('table');
    if (ta) { pyTable(ta, tb, [t('tbs.cy'), t('tbs.py')]); ta.parentNode.insertAdjacentHTML('afterend', '<p class="hint">' + esc(pyNote(pr)) + '</p>'); }
    return box.innerHTML;
  }
  /* print sheet: profit and loss and balance sheet (the first two tables) with the previous year column */
  function sheetPY(C) {
    if (tfOn()) return sheet(C);   /* the T format sheet has no previous year column */
    var html = sheet(C), save = cur, pr = []; cur = 'pl'; pr[0] = prevCalc(C); cur = 'bs'; pr[1] = prevCalc(C); cur = save;   /* the balance sheet compares the last year end */
    var box = document.createElement('div'); box.innerHTML = html;
    var ta = box.querySelectorAll('table');
    for (var i = 0; i < 2 && ta[i]; i++) {
      var old = document.createElement('div'); if (pr[i].C) old.innerHTML = sheet(pr[i].C);
      var tb = pr[i].C ? old.querySelectorAll('table') : [];
      pyTable(ta[i], tb[i] || null, ['Current year (₹)', 'Previous year (₹)']); ta[i].insertAdjacentHTML('afterend', '<p class="soft">' + esc(pyNote(pr[i], 1)) + '</p>');
    }
    return box.innerHTML;
  }

  /* ---------- T format (horizontal): trading and profit and loss account, balance sheet ---------- */
  function tfOn() { return !!window.NSTF && NSTF.fmt(NSB.cfg(), NSB.biz()) === 't'; }
  function tfFigs(C) {
    var R = NSTF.tradingPL(C.rows, C.cs, NSTFV.dx(NSB.cfg())), open = {}, books = W.src === 'books';
    if (books && C.p.from) { var acc = NSBooks.accounts(D(), NSB.bizName(), P.prevDay(C.p.from)); Object.keys(acc).forEach(function (k) { if (k.indexOf('cap:') === 0) open[k] = -acc[k]; }); }
    return { R: R, B: NSTF.balanceSheet(P.gstNet(C.rows), C.cs, R.net, { capOpen: open, dep: books ? NSTF.depOf(D(), C.p.from, C.p.to) : {} }) };
  }
  function tfName(r, en) {   /* the App's expense heads saved as codes (power, rent ...) get their names; owners as typed */
    if (/^(cap|drw):/.test(r.k)) { var jl = []; D().forEach(function (d) { if (d.type === 'jv') jl = jl.concat(d.lines || []); }); var hit = jl.filter(function (l) { return l.a === r.k && l.nm; })[0]; if (hit) return String(hit.nm).trim(); }
    var c = r.src !== 'typed' && String(r.k).indexOf('exp:') === 0 && NSTFV.CODE_EN[r.k.slice(4)] ? r.k.slice(4) : '';
    return c ? (en ? NSTFV.CODE_EN[c] : t('app.ex_' + c)) : en ? r.name : nm(r);
  }
  function fmtSwitch() {
    var on = tfOn();
    return '<div class="seg tf-fmt" role="group" aria-label="' + esc(t('tf.fmt')) + '" data-tffmt>' + [['t', 'tf.f_t'], ['v', 'tf.f_v']].map(function (x) {
      return '<button type="button" class="btn sm" data-f="' + x[0] + '" aria-pressed="' + ((x[0] === 't') === on) + '">' + esc(t(x[1])) + '</button>'; }).join('') + '</div>';
  }
  function tfHtml(C) {
    var F = tfFigs(C), p = C.p;
    if (cur === 'bs') return '<h3>' + esc(t('tf.bsat', { d: NS.fmtDate(p.to) })) + '</h3><div class="tbl-wrap">' + NSTFV.html(F.B, 'bs', { name: tfName }) + '</div><p class="sb-note">' + esc(t('tf.bsnote')) + '</p>';
    return '<h3>' + esc(t('tf.plfor', { a: NS.fmtDate(p.from), b: NS.fmtDate(p.to) })) + '</h3><div class="tbl-wrap">' + NSTFV.html(F.R, 'tpl', { name: tfName }) + '</div>' +
      '<p class="sb-note">' + esc(F.R.gross < 0 ? t('fx.gpnotel', { g: money(-F.R.gross), d: money(F.R.direct) }) : t('tf.gpnote', { g: money(F.R.gross), d: money(F.R.direct) })) + ' <a href="' + esc(NSB.myUrl('#settings')) + '">' + esc(t('tf.dxchg')) + ' ›</a></p>';
  }
  /* English print sheet in the T format: trading and P&L, balance sheet, then the trial balance page of the vertical sheet */
  function tfSheet(C) {
    var b = NSB.biz() || {}, F = tfFigs(C), p = C.p, E = NSTFV.EN, o = { en: true, name: tfName }, full = sheet(C, true), tb = full.lastIndexOf('<div class="pb"></div>');
    var top = function (what) { return '<div class="st-hd"><div><h3>' + esc(b.name || '') + '</h3><div class="soft">' + esc([b.addr, b.city, b.gstin && 'GSTIN ' + b.gstin].filter(Boolean).join(', ')) + '</div></div><div class="r"><b>' + esc(what) + '</b></div></div>'; };
    return '<div class="stsheet" data-sheet>' + top(E.t_tpl + ' for ' + NS.fmtDate(p.from) + ' to ' + NS.fmtDate(p.to)) + NSTFV.html(F.R, 'tpl', o) +
      '<p class="soft">Gross profit = sales less (opening stock + purchases + direct expenses − closing stock).</p>' +
      '<div class="pb"></div>' + top(E.t_bs + ' as at ' + NS.fmtDate(p.to)) + NSTFV.html(F.B, 'bs', o) + full.slice(tb);
  }

  /* English print sheet: profit and loss, balance sheet, trial balance (each on its own page) */
  function sheet(C, vert) {
    if (!vert && tfOn()) return tfSheet(C);
    var b = NSB.biz() || {}, L = C.F.pl, S = C.F.bs, p = C.p;
    function r(l, v, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + esc(l) + '</td><td class="n">' + (v == null ? '' : money(v, false)) + '</td></tr>'; }
    function lines(g, neg) { return C.rows.filter(function (x) { return x.g === g; }).map(function (x) { return r('   ' + x.name, neg ? -amt(x) : amt(x), 's'); }).join(''); }
    var top = function (what) { return '<div class="st-hd"><div><h3>' + esc(b.name || '') + '</h3><div class="soft">' + esc([b.addr, b.city, b.gstin && 'GSTIN ' + b.gstin].filter(Boolean).join(', ')) + '</div></div><div class="r"><b>' + esc(what) + '</b></div></div>'; };
    return '<div class="stsheet" data-sheet>' + top('Statement of profit and loss for ' + NS.fmtDate(p.from) + ' to ' + NS.fmtDate(p.to)) +
      '<table class="tbl"><thead><tr><th>Particulars</th><th class="n">Amount (₹)</th></tr></thead><tbody>' +
      r(EN_H.rev, L.rev, 'b') + lines('rev') + r(EN_H.oinc, L.oinc, 'b') + lines('oinc') + r('Total income', L.income, 'b') +
      r('Expenses', null, 'b') + (L.mat ? r(EN_H.mat, L.mat) : '') + r(EN_H.pur, L.pur) + r('Changes in inventories of stock-in-trade (opening ' + money(C.os, false) + ' less closing ' + money(C.cs, false) + ')', L.chg) +
      r(EN_H.emp, L.emp) + lines('emp') + r(EN_H.fin, L.fin) + r(EN_H.dep, L.dep) + r(EN_H.oth, L.oth) + lines('oth') + r('Total expenses', L.exp, 'b') +
      r('Profit before tax', L.pbt, 'b') + (L.tax ? r(EN_H.tax, L.tax) : '') + r(L.profit < 0 ? 'Loss for the period' : 'Profit for the period', Math.abs(L.profit), 'b') + '</tbody></table>' +
      '<div class="pb"></div>' + top('Balance sheet as at ' + NS.fmtDate(p.to)) +
      '<table class="tbl"><thead><tr><th>Particulars</th><th class="n">Amount (₹)</th></tr></thead><tbody>' +
      r('EQUITY AND LIABILITIES', null, 'b') + r("Owner's funds", S.own, 'b') + lines('cap') + (S.drw ? r('   Less: drawings', -S.drw, 's') : '') + r('   ' + EN_H.res + ' (including profit for the period)', S.res, 's') +
      (S.ltb ? r('Non-current liabilities: ' + EN_H.ltb, S.ltb, 'b') : '') + r('Current liabilities', S.cl, 'b') + (S.stb ? r('   ' + EN_H.stb, S.stb, 's') : '') + r('   ' + EN_H.tpay, S.tpay, 's') + r('   ' + EN_H.ocl, S.ocl, 's') +
      r('Total', S.el, 'b') + r('ASSETS', null, 'b') + (S.nca ? r('Non-current assets', S.nca, 'b') + (S.ppe ? r('   ' + EN_H.ppe, S.ppe, 's') : '') + (S.ninv ? r('   ' + EN_H.ninv, S.ninv, 's') : '') : '') +
      r('Current assets', S.ca, 'b') + r('   Inventories', S.inv, 's') + r('   ' + EN_H.trec, S.trec, 's') + pddHtml(C, function (k, en, v) { return r('      ' + en, v, 's'); }) + r('   ' + EN_H.cash, S.cash, 's') + r('   ' + EN_H.oca, S.oca, 's') + r('Total', S.assets, 'b') +
      (Math.abs(S.diff) >= 0.005 ? r('Difference (trial balance does not agree)', S.diff, 'b') : '') + '</tbody></table>' +
      '<div class="pb"></div>' + top('Trial balance as at ' + NS.fmtDate(p.to)) +
      '<table class="tbl"><thead><tr><th>Account</th><th>Head</th><th class="n">Debit (₹)</th><th class="n">Credit (₹)</th></tr></thead><tbody>' +
      C.rows.map(function (x) { return '<tr><td>' + esc(x.k === 'trec' ? 'Trade receivables (' + x.n + ' parties)' : x.k === 'tpay' ? 'Trade payables (' + x.n + ' parties)' : x.name) + '</td><td>' + esc(EN_H[x.g]) + '</td><td class="n">' + (x.dr ? money(x.dr, false) : '') + '</td><td class="n">' + (x.cr ? money(x.cr, false) : '') + '</td></tr>'; }).join('') +
      '<tr class="b"><td colspan="2">Total</td><td class="n">' + money(C.F.tb.dr, false) + '</td><td class="n">' + money(C.F.tb.cr, false) + '</td></tr></tbody></table>' +
      '<p class="soft">Closing stock ' + money(C.cs, false) + ' is shown as inventories and in the change in inventories. ' + (W.src === 'books' ? 'Figures from the records saved in Nivesh Sahayak, with typed lines.' : 'Figures typed by hand.') + ' Not audited.</p>' +
      NS.creditLine('st-ft') + '</div>';
  }

  /* ---------- typed lines ---------- */
  function lineForm(i) {
    var x = i == null ? { name: '', g: 'dep', dr: 0, cr: 0 } : W.typed[i];
    var f = NSB.dialog(t(i == null ? 'pl.addline' : 'pl.editline'), '<p class="hint">' + esc(t('pl.lineh')) + '</p><div class="fg"><div class="f wide"><label for="f-name">' + esc(t('pl.acct')) + '</label><input id="f-name" dir="auto" required value="' + esc(x.name) + '" list="pl-ideas"><datalist id="pl-ideas">' +
      ['i_cap', 'i_drw', 'i_ppe', 'i_dep', 'i_loan', 'i_int', 'i_oinc', 'i_cash', 'i_tax'].map(function (k) { return '<option value="' + esc(t('pl.' + k)) + '">'; }).join('') + '</datalist></div>' +
      '<div class="f wide"><label for="f-g">' + esc(t('pl.head')) + '</label>' + headSel('f-g', x.g) + '</div>' +
      (window.NSTF ? '<div class="f wide" data-dxf><label class="chk"><input type="checkbox" id="f-dx"' + ((x.dx != null ? x.dx : NSTF.defaultDirect('', x.name)) ? ' checked' : '') + '> ' + esc(t('tf.dxq')) + '</label></div>' : '') +
      '<div class="f"><label for="f-dr">' + esc(t('pl.dr')) + '</label><input id="f-dr" inputmode="decimal" value="' + esc(x.dr || '') + '"></div><div class="f"><label for="f-cr">' + esc(t('pl.cr')) + '</label><input id="f-cr" inputmode="decimal" value="' + esc(x.cr || '') + '"></div></div>' +
      '<p class="hint">' + esc(t('pl.drcrh')) + '</p><div class="btns"><button class="btn primary">' + esc(t('sb.save')) + '</button><button type="button" class="btn" onclick="this.closest(\'dialog\').close()">' + esc(t('sb.cancel')) + '</button></div>');
    var guess = { i_cap: 'cap', i_drw: 'drw', i_ppe: 'ppe', i_dep: 'dep', i_loan: 'ltb', i_int: 'fin', i_oinc: 'oinc', i_cash: 'cash', i_tax: 'tax' };
    var dxf = $('[data-dxf]', f), dxs = function () { if (dxf) dxf.hidden = !/^(emp|oth)$/.test($('#f-g', f).value); };
    $('#f-g', f).addEventListener('change', dxs); dxs();
    if (dxf && i == null) $('#f-name', f).addEventListener('change', function () { $('#f-dx', f).checked = NSTF.defaultDirect('', this.value); });   /* new line: default by its name */
    $('#f-name', f).addEventListener('change', function () { var v = key(this.value); Object.keys(guess).forEach(function (k) { if (key(t('pl.' + k)) === v) $('#f-g', f).value = guess[k]; }); });
    f.onsubmit = function (e) {
      e.preventDefault();
      var dr = r2(num($('#f-dr', f).value)), cr = r2(num($('#f-cr', f).value)), name = $('#f-name', f).value.trim();
      if (!name || !dr === !cr) { NS.toast(t('pl.oneamt'), 'bad'); return; }
      var row = { k: 'typed-' + Date.now().toString(36), name: name, g: $('#f-g', f).value, dr: dr, cr: cr };
      if ($('#f-dx', f) && (row.g === 'emp' || row.g === 'oth')) row.dx = $('#f-dx', f).checked;   /* direct expense: T format trading account */
      if (i == null) W.typed.push(row); else { row.k = W.typed[i].k; W.typed[i] = row; }
      keepDraft(); NSB.closeDialog(); NS.toast(t('pl.lineok')); show();
    };
  }

  /* ---------- saved statements ---------- */
  function save() {
    var C = calc(), rec = W.saveId && byId(W.saveId) || { type: 'pl', app: 1 };
    Object.assign(rec, { seller: NSB.sellerCopy(), date: C.p.to, from: C.p.from, to: C.p.to, src: W.src, typed: W.typed, os: W.os, cs: W.cs, heads: W.heads,
      profit: C.F.pl.profit, revenue: C.F.pl.rev, assets: C.F.bs.assets, diff: C.F.tb.diff });
    NSStore.put('doc', rec).then(function (s) { W.saveId = s && s.id || rec.id; keepDraft(); NS.toast(t('sb.saved')); show(); });
  }
  function savedHtml() {
    var list = D().filter(function (d) { return d.type === 'pl'; }).sort(function (a, b) { return (b.to || '').localeCompare(a.to || ''); });
    return '<div class="pane-hd"><h2>' + esc(t('pl.t_saved')) + '</h2></div>' + (list.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + esc(t('pl.period')) + '</th><th class="l">' + esc(t('pl.src')) + '</th><th class="n">' + esc(t('pl.k_rev')) + '</th><th class="n">' + esc(t('pl.k_profit')) + '</th><th></th></tr></thead><tbody>' +
      list.map(function (d) {
        return '<tr><td>' + NS.fmtDate(d.from) + ' – ' + NS.fmtDate(d.to) + '</td><td class="l">' + esc(t(d.src === 'typed' ? 'pl.src_typed' : 'pl.src_books')) + '</td><td class="n">' + money(d.revenue || 0, false) + '</td><td class="n">' + money(d.profit || 0, false) + '</td>' +
          '<td><button type="button" class="btn sm" data-open="' + esc(d.id) + '">' + esc(t('pl.reopen')) + '</button> <button type="button" class="btn sm danger" data-del="' + esc(d.id) + '">' + esc(t('sb.del')) + '</button></td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="card"><p>' + esc(t('pl.nosaved')) + '</p></div>');
  }
  function reopen(d) {
    W = { src: d.src || 'books', typed: d.typed || [], os: d.os == null ? null : d.os, cs: d.cs == null ? null : d.cs, heads: d.heads || {}, saveId: d.id };
    if (NS.periodSet) NS.periodSet(d.from, d.to); else try { localStorage.setItem('ns-' + SITE + '-period', JSON.stringify({ from: d.from, to: d.to })); } catch (e) {}
    keepDraft(); location.hash = '';
    route();
  }

  function wire(pane) {
    NSB.wireBiz(pane, function () { W = null; show(); });
    NSB.wirePeriod(pane, SITE, show);
    var src = $('#pl-src', pane); if (src) src.addEventListener('change', function () { W.src = src.value; keepDraft(); show(); });
    [['#pl-os', 'os'], ['#pl-cs', 'cs']].forEach(function (a) { var x = $(a[0], pane); if (x) x.addEventListener('change', function () { W[a[1]] = x.value.trim() === '' ? null : r2(num(x.value)); keepDraft(); show(); }); });
    var add = $('[data-add]', pane); if (add) add.addEventListener('click', function () { lineForm(null); });
    $$('[data-edit]', pane).forEach(function (b) { b.addEventListener('click', function () { lineForm(+b.getAttribute('data-edit')); }); });
    $$('[data-rm]', pane).forEach(function (b) { b.addEventListener('click', function () { W.typed.splice(+b.getAttribute('data-rm'), 1); keepDraft(); show(); }); });
    $$('[data-move]', pane).forEach(function (s) { s.addEventListener('change', function () { W.heads[s.getAttribute('data-move')] = s.value; keepDraft(); show(); }); });
    var sv = $('[data-save]', pane); if (sv) sv.addEventListener('click', save);
    var rs = $('[data-reset]', pane); if (rs) rs.addEventListener('click', function () { if (NS.okSync(t('pl.resetc'))) { W = { src: W.src, typed: [], os: null, cs: null, heads: {}, saveId: '' }; keepDraft(); show(); } });
    $$('[data-open]', pane).forEach(function (b) { b.addEventListener('click', function () { var d = byId(b.getAttribute('data-open')); if (d) reopen(d); }); });
    $$('[data-del]', pane).forEach(function (b) { b.addEventListener('click', function () {
      var d = byId(b.getAttribute('data-del'));
      if (d && NS.okSync(t('sb.cdel', { x: t('pl.one') + ' ' + NS.fmtDate(d.to) }))) NSStore.del('doc', d.id).then(function () { if (W.saveId === d.id) W.saveId = ''; NS.toast(t('sb.deleted')); show(); });
    }); });
    var pr = $('[data-print]', pane), pdf = $('[data-pdf]', pane), cv = $('[data-csv]', pane);
    if (pr) pr.addEventListener('click', NSB.printSheet);
    if (pdf) pdf.addEventListener('click', function () { NSB.shareSheet($('[data-sheet]', pane), NSB.bizName() + ' profit and loss ' + NSB.period(SITE).to); });
    var sw = $('[data-tffmt]', pane); if (sw) sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
      var f = b.getAttribute('data-f');
      NS.cfgEdit(NSB.biz() && NSB.biz().id || '', function (s) { s.tf = Object.assign({}, s.tf, { fmt: f }); NSB.cfg().tf = s.tf; })
        .then(function () { NS.toast(t('tf.fmtsaved')); show(); });
    });
    if (cv) cv.addEventListener('click', function () {
      if (tfOn()) {   /* T format: trading and P&L, balance sheet, trial balance */
        var C2 = calc(), F2 = tfFigs(C2);
        NSB.csv('final-accounts-' + C2.p.to + '.csv', [['Trading and Profit and Loss Account ' + C2.p.from + ' to ' + C2.p.to]].concat(NSTFV.rows(F2.R, 'tpl'), [[], ['Balance Sheet as at ' + C2.p.to]], NSTFV.rows(F2.B, 'bs'),
          [[], ['Trial balance as at ' + C2.p.to], ['Account', 'Head', 'Debit', 'Credit']], C2.rows.map(function (x) { return [x.name, EN_H[x.g], x.dr || '', x.cr || '']; }), [['Total', '', C2.F.tb.dr, C2.F.tb.cr]]));
        return;
      }
      var C = calc(), L = C.F.pl, S = C.F.bs;
      NSB.csv('profit-and-loss-' + C.p.to + '.csv', [['Trial balance as at ' + C.p.to], ['Account', 'Head', 'Debit', 'Credit']]
        .concat(C.rows.map(function (x) { return [x.name, EN_H[x.g], x.dr || '', x.cr || '']; })).concat([['Total', '', C.F.tb.dr, C.F.tb.cr], [], ['Statement of profit and loss ' + C.p.from + ' to ' + C.p.to]])
        .concat([[EN_H.rev, L.rev], [EN_H.oinc, L.oinc], ['Total income', L.income], [EN_H.mat, L.mat], [EN_H.pur, L.pur], ['Changes in inventories', L.chg], [EN_H.emp, L.emp], [EN_H.fin, L.fin], [EN_H.dep, L.dep], [EN_H.oth, L.oth],
          ['Total expenses', L.exp], ['Profit before tax', L.pbt], [EN_H.tax, L.tax], ['Profit for the period', L.profit], [], ['Balance sheet as at ' + C.p.to], ["Owner's funds", S.own], [EN_H.ltb, S.ltb], [EN_H.stb, S.stb], [EN_H.tpay, S.tpay],
          [EN_H.ocl, S.ocl], ['Total equity and liabilities', S.el], [EN_H.ppe, S.ppe], [EN_H.ninv, S.ninv], ['Inventories', S.inv], [EN_H.trec, S.trec], [EN_H.cash, S.cash], [EN_H.oca, S.oca], ['Total assets', S.assets]]));
    });
  }

  function init() {
    if (!$('#plreport')) return;
    window.addEventListener('hashchange', route);
    document.addEventListener('ns-lang', function () { show(); });
    NSStore.ready().then(route).then(function () { NSStore.persist().catch(function () {}); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tallyin.js */
try{/* NSTallyIn: Tally (TallyPrime / Tally.ERP 9) export files -> NSBiz records. Pure, no screen; runs in the App ("Bring data from other
   software") and in Node (tests). Tally's XML is also what Marg, Vyapar, myBillBook, Swipe, Zoho Invoice, Gofrugal, Petpooja, greytHR and
   many more produce for "Export to Tally", so this one reader brings in their users too.

   Files: Tally's "Export > Masters" and "Export > Day Book / Transactions" (XML, UTF-16 or UTF-8), in any number; read together.
   Layout (Tally's own import/export format): ENVELOPE / BODY / (IMPORTDATA / REQUESTDATA | DATA / COLLECTION) / TALLYMESSAGE with
   GROUP, LEDGER, STOCKITEM, UNIT, VOUCHERTYPE masters and VOUCHER records. A voucher's ledger lines are LEDGERENTRIES.LIST /
   ALLLEDGERENTRIES.LIST, and for invoices also ACCOUNTINGALLOCATIONS.LIST inside each ALLINVENTORYENTRIES.LIST / INVENTORYENTRIES.LIST
   (the sales / purchase ledger of that item). AMOUNT: minus = debit, plus = credit (ISDEEMEDPOSITIVE Yes = debit). Ledger OPENINGBALANCE
   uses the same sign. Quantities "2 PCS", rates "50.00/PCS", dates yyyymmdd.

   How it comes into NSBiz (the same way as Evershine, engine/evcore.js):
   - ledgers by their Tally group: Sundry Debtors / Creditors -> parties, Bank Accounts / Bank OD -> banks, Cash-in-Hand -> cash,
     Duties & Taxes -> GST accounts (or other taxes), Sales / Purchase Accounts -> sales / purchases, expenses, incomes, capital,
     loans, fixed assets, current assets and liabilities by prefix. Stock items -> items with HSN, unit and GST rate.
   - Sales, Purchase, Credit Note and Debit Note with item lines -> NSBiz documents with those lines; each posts exactly what Tally
     posted (a small journal beside the bill holds any difference). Every other voucher (Receipt, Payment, Contra, Journal, invoices
     without items, custom types) -> a journal of Tally's own ledger lines. Orders, delivery / receipt notes, memoranda, optional and
     cancelled vouchers post nothing in Tally and are left out (counted).
   - ledger and stock item opening balances -> NSBiz openings on the first day.
   Every record carries src = { sw: 'tally', co, id }: a second run brings only what is new. */
(function (G) {
  'use strict';
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function r2(n) { return Math.round((+n + Number.EPSILON) * 100) / 100; }
  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(n) ? n : 0; }
  function t(s) { return String(s == null ? '' : s).trim(); }

  /* ---------- reading the files ---------- */
  /* bytes -> text: UTF-16 (Tally's default) or UTF-8, with or without a byte order mark */
  function decode(bytes) {
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var enc = 'utf-8', start = 0;
    if (b[0] === 0xFF && b[1] === 0xFE) { enc = 'utf-16le'; start = 2; }
    else if (b[0] === 0xFE && b[1] === 0xFF) { enc = 'utf-16be'; start = 2; }
    else if (b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF) start = 3;
    else if (b.length > 3 && b[1] === 0 && b[3] === 0) enc = 'utf-16le';
    else if (b.length > 3 && b[0] === 0 && b[2] === 0) enc = 'utf-16be';
    return new TextDecoder(enc).decode(b.subarray(start));
  }
  var ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
  function unent(s) {
    return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function (m, e) {
      if (e[0] === '#') { var c = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return c < 32 && c !== 9 && c !== 10 && c !== 13 ? '' : String.fromCodePoint(c); }
      return ENT[e.toLowerCase()] != null ? ENT[e.toLowerCase()] : m;
    });
  }
  /* a small, forgiving XML reader (Tally writes control characters as &#4; and the like, which strict parsers refuse):
     -> { n: name, a: {attrs}, c: [children], x: text } */
  function parse(text) {
    var root = { n: '#root', a: {}, c: [], x: '' }, stack = [root], i = 0, L = text.length;
    while (i < L) {
      var lt = text.indexOf('<', i);
      if (lt < 0) break;
      if (lt > i) { var top = stack[stack.length - 1]; top.x += unent(text.slice(i, lt)); }
      if (text.startsWith('<!--', lt)) { var e1 = text.indexOf('-->', lt + 4); i = e1 < 0 ? L : e1 + 3; continue; }
      if (text.startsWith('<![CDATA[', lt)) { var e2 = text.indexOf(']]>', lt + 9); stack[stack.length - 1].x += text.slice(lt + 9, e2 < 0 ? L : e2); i = e2 < 0 ? L : e2 + 3; continue; }
      if (text[lt + 1] === '?' || text[lt + 1] === '!') { var e3 = text.indexOf('>', lt); i = e3 < 0 ? L : e3 + 1; continue; }
      var gt = text.indexOf('>', lt); if (gt < 0) break;
      var tag = text.slice(lt + 1, gt);
      if (tag[0] === '/') { var nm = tag.slice(1).trim(); for (var s = stack.length - 1; s > 0; s--) if (stack[s].n === nm) { stack.length = s; break; } i = gt + 1; continue; }
      var self = /\/\s*$/.test(tag); if (self) tag = tag.replace(/\/\s*$/, '');
      var m = tag.match(/^([^\s]+)/), node = { n: m ? m[1] : tag, a: {}, c: [], x: '' };
      tag.replace(/([\w:.-]+)\s*=\s*("([^"]*)"|'([^']*)')/g, function (_, k, __, v1, v2) { node.a[k] = unent(v1 != null ? v1 : v2); return ''; });
      stack[stack.length - 1].c.push(node);
      if (!self) stack.push(node);
      i = gt + 1;
    }
    return root;
  }
  function kid(n, name) { for (var i = 0; i < (n.c || []).length; i++) if (n.c[i].n === name) return n.c[i]; return null; }
  function kids(n, name) { return (n.c || []).filter(function (c) { return c.n === name; }); }
  function val(n, name) { var k = kid(n, name); return k ? t(k.x) : ''; }
  function walk(n, fn) { fn(n); (n.c || []).forEach(function (c) { walk(c, fn); }); }
  function ymd(s) { s = t(s); return /^\d{8}$/.test(s) ? s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6) : ''; }
  function nameOf(n) { return t(n.a.NAME) || val(n, 'NAME') || (kid(n, 'NAME.LIST') ? val(kid(n, 'NAME.LIST'), 'NAME') : ''); }
  /* "2 PCS" -> { q: 2, u: 'PCS' }; "50.00/PCS" -> 50 */
  function qty(s) { var m = t(s).match(/^(-?[\d.,]+)\s*(.*)$/); return m ? { q: Math.abs(num(m[1])), u: t(m[2]).split(/\s+/)[0] } : { q: 0, u: '' }; }
  function rate(s) { return Math.abs(num(t(s).split('/')[0])); }

  /* ---------- Indian states: name -> GST code (Tally keeps the state name) ---------- */
  var STATES = { 'jammu and kashmir': '01', 'himachal pradesh': '02', 'punjab': '03', 'chandigarh': '04', 'uttarakhand': '05', 'haryana': '06', 'delhi': '07', 'rajasthan': '08',
    'uttar pradesh': '09', 'bihar': '10', 'sikkim': '11', 'arunachal pradesh': '12', 'nagaland': '13', 'manipur': '14', 'mizoram': '15', 'tripura': '16', 'meghalaya': '17', 'assam': '18',
    'west bengal': '19', 'jharkhand': '20', 'odisha': '21', 'orissa': '21', 'chhattisgarh': '22', 'madhya pradesh': '23', 'gujarat': '24', 'dadra and nagar haveli and daman and diu': '26',
    'daman and diu': '26', 'dadra and nagar haveli': '26', 'maharashtra': '27', 'karnataka': '29', 'goa': '30', 'lakshadweep': '31', 'kerala': '32', 'tamil nadu': '33', 'puducherry': '34',
    'pondicherry': '34', 'andaman and nicobar islands': '35', 'telangana': '36', 'andhra pradesh': '37', 'ladakh': '38', 'other territory': '97' };
  function stateCode(s) { s = key(s).replace(/&/g, 'and'); return STATES[s] || (/^\d\d$/.test(s) ? s : ''); }

  /* ---------- reading Tally's files, piece by piece ----------
     A working company's day book is often hundreds of MB. Each master and voucher is cut out of the text on its own, read, and kept
     in a small form (only what the import uses); the whole file is never held as a tree. collector().feed(bytes) takes a file in
     parts (decoded as it comes), .end() closes that file, .M is the result; collect([...]) does the same for whole texts or bytes. */
  var WANT = /<(VOUCHER|LEDGER|GROUP|STOCKITEM|VOUCHERTYPE|UNIT|SVCURRENTCOMPANY)(?=[\s>\/])/g;
  var VF = ['VOUCHERTYPENAME', 'DATE', 'VOUCHERNUMBER', 'PARTYLEDGERNAME', 'REFERENCE', 'REFERENCEDATE', 'NARRATION', 'PLACEOFSUPPLY', 'STATENAME', 'PARTYGSTIN', 'GUID',
    'ISCANCELLED', 'ISOPTIONAL', 'ISDELETED', 'ISINVOICE'];
  function vchOf(n) {
    var f = {}; VF.forEach(function (k) { var x = val(n, k); if (x) f[k] = x; });
    var lines = [];
    function led(x, alloc) { if (!val(x, 'LEDGERNAME')) return; var l = { name: val(x, 'LEDGERNAME'), amt: r2(-num(val(x, 'AMOUNT'))) }; if (alloc) l.alloc = 1;
      /* a bank ledger's line: cheque / UTR number and the date the bank cleared it, as typed in Tally's bank allocation (bank reconciliation, 28 Nov 2026) */
      var ba = kids(x, 'BANKALLOCATIONS.LIST')[0]; if (ba) { var ch = val(ba, 'INSTRUMENTNUMBER'), bd = ymd(val(ba, 'BANKERSDATE')); if (ch) l.chq = ch; if (bd) l.bdate = bd; if (val(ba, 'TRANSACTIONTYPE')) l.ttype = val(ba, 'TRANSACTIONTYPE'); }
      /* bill-wise references of the line (New Ref / Agst Ref names): byof3-msme43bh (28 Nov 2026), to tie a payment to the bill it settles */
      var bl = kids(x, 'BILLALLOCATIONS.LIST').map(function (b) { return { name: val(b, 'NAME'), amt: r2(-num(val(b, 'AMOUNT'))), type: val(b, 'BILLTYPE') }; }).filter(function (b) { return b.name; }); if (bl.length) l.bills = bl;
      lines.push(l); }
    ['LEDGERENTRIES.LIST', 'ALLLEDGERENTRIES.LIST'].forEach(function (nm) { kids(n, nm).forEach(function (x) { led(x); }); });
    var inv = [];
    ['ALLINVENTORYENTRIES.LIST', 'INVENTORYENTRIES.LIST', 'INVENTORYENTRIESIN.LIST', 'INVENTORYENTRIESOUT.LIST'].forEach(function (nm) {
      kids(n, nm).forEach(function (ie) {
        var al = kids(ie, 'ACCOUNTINGALLOCATIONS.LIST'); al.forEach(function (x) { led(x, 1); });
        if (nm === 'ALLINVENTORYENTRIES.LIST' || nm === 'INVENTORYENTRIES.LIST')
          inv.push({ name: val(ie, 'STOCKITEMNAME'), qty: val(ie, 'BILLEDQTY') || val(ie, 'ACTUALQTY'), rate: val(ie, 'RATE'), amt: val(ie, 'AMOUNT'), gst: gstOfItem(ie), hsn: hsnOf(ie),
            allocs: al.map(function (x) { return key(val(x, 'LEDGERNAME')); }) });
      });
    });
    return { a: { VCHTYPE: n.a.VCHTYPE || '', REMOTEID: n.a.REMOTEID || '', ACTION: n.a.ACTION || '' }, f: f, lines: lines, inv: inv };
  }
  function ledOf(n, nm) {
    var o = { name: nm, parent: val(n, 'PARENT'), duty: (val(n, 'GSTDUTYHEAD') || val(n, 'TAXTYPE')).toLowerCase(), gstin: (val(n, 'PARTYGSTIN') || '').toUpperCase(), addr: [], pin: '', st: '',
      phone: val(n, 'LEDGERPHONE') || val(n, 'LEDGERMOBILE'), email: val(n, 'EMAIL'), cdays: num(val(n, 'BILLCREDITPERIOD')) || '', opening: val(n, 'OPENINGBALANCE'), closing: val(n, 'CLOSINGBALANCE'),   /* closing: byof2-final (28 Nov 2026), trial balance from masters */
      gst: gstOfItem(n),
      pan: (val(n, 'INCOMETAXNUMBER') || '').toUpperCase(), tdsType: val(n, 'TDSDEDUCTEETYPE') || val(n, 'DEDUCTEETYPE') };   /* byof-tds (28 Nov 2026): PAN and deductee type of a party, for the TDS site */
    walk(n, function (x) { if (!o.gstin && x.n === 'GSTIN') o.gstin = t(x.x).toUpperCase(); if (x.n === 'ADDRESS') o.addr.push(t(x.x)); if (!o.pin && x.n === 'PINCODE') o.pin = t(x.x); if (!o.st && (x.n === 'LEDSTATENAME' || x.n === 'STATE' || x.n === 'STATENAME')) o.st = t(x.x); });
    o.addr = o.addr.filter(Boolean).join(', ');
    /* MSME details of a party ledger (TallyPrime's MSME registration part; tags matched by name, not tried on a real export): byof3-msme43bh (28 Nov 2026) */
    walk(n, function (x) { if (!/MSME|UDYAM/.test(x.n || '')) return; var v = t(x.x); if (!v) return; if (!o.udyam && /^UDYAM/i.test(v.replace(/[^A-Za-z0-9]/g, ''))) o.udyam = v.toUpperCase(); else if (!o.msme && /^(micro|small|medium)$/i.test(v)) o.msme = v.toLowerCase(); else if (!o.activity && /ACTIVITY/.test(x.n) && /manufactur|service|trad/i.test(v)) o.activity = v; });
    return o;
  }
  function itemOf(n, nm) { return Object.assign({ name: nm, unit: val(n, 'BASEUNITS'), hsn: hsnOf(n), gst: gstOfItem(n), ob: val(n, 'OPENINGBALANCE'), ov: val(n, 'OPENINGVALUE'), orate: val(n, 'OPENINGRATE') }, itemMore(n, nm)); }
  /* byof-pricelist (28 Nov 2026): what a price list needs from a STOCKITEM (extra fields only; the import above does not use them):
     group = PARENT (stock group), cat = CATEGORY, alias = other names in NAME.LIST, mrp = newest MRPRATE, sp = newest STANDARDPRICELIST
     RATE (selling price), cost = newest STANDARDCOSTLIST RATE, levels = { price level: rate } from FULLPRICELIST.LIST, cb = CLOSINGBALANCE */
  function itemMore(n, nm) {
    var o = { group: val(n, 'PARENT'), cat: val(n, 'CATEGORY'), alias: '', mrp: 0, sp: 0, cost: 0, levels: {}, cb: val(n, 'CLOSINGBALANCE') };
    var nl = kid(n, 'NAME.LIST'); if (nl) o.alias = kids(nl, 'NAME').map(function (x) { return t(x.x); }).filter(function (x) { return x && key(x) !== key(nm); })[0] || '';
    function newest(list, rk) { var best = null; list.forEach(function (x) { var d = val(x, 'DATE') || val(x, 'FROMDATE'), r = rate(val(x, rk)); if (r && (!best || d >= best.d)) best = { d: d, r: r }; }); return best ? best.r : 0; }
    o.sp = newest(kids(n, 'STANDARDPRICELIST.LIST'), 'RATE');
    o.cost = newest(kids(n, 'STANDARDCOSTLIST.LIST'), 'RATE');
    var mrps = []; walk(n, function (x) { if (x.n === 'MRPDETAILS.LIST') { var d = val(x, 'FROMDATE'); walk(x, function (y) { if (y.n === 'MRPRATE' && rate(y.x)) mrps.push({ d: d, r: rate(y.x) }); }); } });
    var md = null; mrps.forEach(function (m) { if (md === null || m.d >= md) { md = m.d; o.mrp = m.r; } });
    kids(n, 'FULLPRICELIST.LIST').forEach(function (x) { var lv = val(x, 'PRICELEVEL'), pl = kids(x, 'PRICELEVELLIST.LIST')[0]; if (lv && pl && rate(val(pl, 'RATE'))) o.levels[lv] = rate(val(pl, 'RATE')); });
    return o;
  }
  function collector() {
    var M = { groups: {}, ledgers: {}, items: {}, vtypes: {}, units: {}, vouchers: [], company: '', _m: 1 }, dec = null, buf = '';
    function take(name, xml) {
      var n = parse(xml).c[0]; if (!n) return;
      if (name === 'SVCURRENTCOMPANY') { if (!M.company) M.company = t(n.x); return; }
      if (name === 'VOUCHER') { M.vouchers.push(vchOf(n)); return; }
      var nm = nameOf(n); if (!nm) return;
      if (name === 'GROUP') M.groups[key(nm)] = { name: nm, parent: val(n, 'PARENT') };
      else if (name === 'LEDGER') M.ledgers[key(nm)] = ledOf(n, nm);
      else if (name === 'STOCKITEM') M.items[key(nm)] = itemOf(n, nm);
      else if (name === 'VOUCHERTYPE') M.vtypes[key(nm)] = val(n, 'PARENT');
      else if (name === 'UNIT') M.units[key(nm)] = nm;
    }
    function scan() {
      var pos = 0, m;
      for (;;) {
        WANT.lastIndex = pos; m = WANT.exec(buf);
        if (!m) { pos = Math.max(pos, buf.length - 40); break; }   /* a tag cut at the end of this part waits for the next */
        var gt = buf.indexOf('>', m.index); if (gt < 0) { pos = m.index; break; }
        if (buf[gt - 1] === '/') { take(m[1], buf.slice(m.index, gt + 1)); pos = gt + 1; continue; }
        var close = '</' + m[1] + '>', end = buf.indexOf(close, gt); if (end < 0) { pos = m.index; break; }
        take(m[1], buf.slice(m.index, end + close.length)); pos = end + close.length;
      }
      buf = buf.slice(pos);
    }
    return {
      M: M,
      text: function (txt) { buf += txt; scan(); buf = ''; },
      feed: function (bytes) {
        var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), st = 0;
        if (!dec) {
          var enc = 'utf-8';
          if (b[0] === 0xFF && b[1] === 0xFE) { enc = 'utf-16le'; st = 2; } else if (b[0] === 0xFE && b[1] === 0xFF) { enc = 'utf-16be'; st = 2; }
          else if (b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF) st = 3;
          else if (b.length > 3 && b[1] === 0 && b[3] === 0) enc = 'utf-16le'; else if (b.length > 3 && b[0] === 0 && b[2] === 0) enc = 'utf-16be';
          dec = new TextDecoder(enc);
        }
        buf += dec.decode(st ? b.subarray(st) : b, { stream: true }); scan();
      },
      end: function () { if (dec) buf += dec.decode(); scan(); buf = ''; dec = null; }
    };
  }
  /* texts, byte arrays, or an already collected result */
  function collect(inputs) {
    if (inputs && inputs._m) return inputs;
    var c = collector();
    (inputs || []).forEach(function (x) { if (typeof x === 'string') c.text(x); else { c.feed(x); c.end(); } });
    return c.M;
  }
  function fv(v, k) { return v.f[k] || ''; }

  /* ---------- ledgers: Tally group -> NSBiz account ---------- */
  var RES = ['capital account', 'reserves & surplus', 'loans (liability)', 'bank od a/c', 'secured loans', 'unsecured loans', 'current liabilities', 'duties & taxes', 'provisions',
    'sundry creditors', 'fixed assets', 'investments', 'current assets', 'bank accounts', 'cash-in-hand', 'deposits (asset)', 'loans & advances (asset)', 'stock-in-hand', 'sundry debtors',
    'branch / divisions', 'misc. expenses (asset)', 'suspense a/c', 'sales accounts', 'purchase accounts', 'direct incomes', 'indirect incomes', 'direct expenses', 'indirect expenses'];
  function topGroup(M, g) {
    var seen = {}, k = key(g);
    while (k && !seen[k]) { seen[k] = 1; if (RES.indexOf(k) >= 0) return k; var p = M.groups[k]; if (!p) return k; k = key(p.parent); }
    return k;
  }
  function ledgerMap(M) {
    var out = {}, used = {};
    function one(nm, parent, n) {
      var g = topGroup(M, parent), k = key(nm), lower = nm.toLowerCase(), m;
      var duty = n ? n.duty : '';
      if (/round(ing)?\s*-?\s*off/.test(lower)) m = { k: 'round-off' };
      else if (g === 'sundry debtors' || g === 'sundry creditors') {
        var role = g === 'sundry creditors' ? 'supplier' : 'customer';
        m = { k: 'p:' + k, party: nm, role: role, side: role === 'supplier' ? 'pay' : 'recv', grp: key(parent) !== g ? t(parent) : '' };
      }
      else if (g === 'cash-in-hand') m = { k: 'cash' };
      else if (g === 'bank accounts') m = { k: 'bank:' + k, bank: nm };
      else if (g === 'bank od a/c') m = { k: 'od:' + k };
      else if (g === 'duties & taxes') {
        var w = duty + ' ' + lower;   /* "SGST/UTGST" and "State Tax" are SGST; UTGST only when it says nothing of the state */
        var head = /igst|integrated/.test(w) ? 'igst' : /cgst|central/.test(w) ? 'cgst' : /sgst|state/.test(w) ? 'sgst' : /utgst|union/.test(w) ? 'utgst' : '';
        if (head && /gst|tax/.test(duty + ' ' + lower) && !/tds|tcs|cess/.test(lower)) {
          var io = /input|itc|purchase/.test(lower) ? 'in' : /output|sale/.test(lower) ? 'out' : '';
          m = { k: 'gst-' + (io || 'out') + '-' + head, dual: !io, head: head };   /* one ledger for both sides: compared as one */
        } else m = { k: 'ocl:' + k };
      }
      else if (g === 'sales accounts') m = { k: 'sales' };
      else if (g === 'purchase accounts') m = { k: 'purchases' };
      else if (g === 'direct expenses' || g === 'indirect expenses' || g === 'misc. expenses (asset)') m = { k: 'exp:' + k };
      else if (g === 'direct incomes' || g === 'indirect incomes') m = { k: 'inc:' + k };
      else if (g === 'capital account' || g === 'reserves & surplus') m = { k: 'cap:' + k };
      else if (g === 'loans (liability)' || g === 'secured loans' || g === 'unsecured loans') m = { k: 'loan:' + k };
      else if (g === 'fixed assets') m = { k: 'fa:' + k };
      else if (g === 'current liabilities' || g === 'provisions' || g === 'suspense a/c') m = { k: 'ocl:' + k };
      else m = { k: 'oca:' + k };
      m.name = nm; m.group = g; if (n && n.gst) m.gst = n.gst; out[key(nm)] = m;
      return m;
    }
    Object.keys(M.ledgers).forEach(function (k) { var n = M.ledgers[k]; one(n.name, n.parent, n); });
    /* a ledger used in a voucher but not in the masters export: a party when it is the voucher's party, else by its name */
    M.vouchers.forEach(function (v) {
      v.lines.forEach(function (l) {
        if (out[key(l.name)]) return;
        var party = key(fv(v, 'PARTYLEDGERNAME')) === key(l.name);
        var base = baseType(M, v);
        var guess = l.alloc ? (/purchase|debit note/.test(base) ? 'purchase accounts' : 'sales accounts') : party ? (/purchase|debit note/.test(base) ? 'sundry creditors' : 'sundry debtors') : /^(cash)$/i.test(l.name) ? 'cash-in-hand' : /\bbank\b/i.test(l.name) ? 'bank accounts' :
          /cgst|sgst|igst|utgst|gst/i.test(l.name) ? 'duties & taxes' : /^sales?\b/i.test(l.name) ? 'sales accounts' : /^purchases?\b/i.test(l.name) ? 'purchase accounts' : '';
        one(l.name, guess, null).guessed = true;
      });
    });
    void used;
    ['sales', 'purchases'].forEach(function (b) {
      var ks = Object.keys(out).filter(function (k) { return out[k].k === b; });
      if (ks.length > 1) ks.forEach(function (k) { out[k].k = b + ':' + k; out[k].led = out[k].name; });
    });
    return out;
  }

  /* ---------- vouchers ---------- */
  var BASE = ['sales', 'purchase', 'credit note', 'debit note', 'receipt', 'payment', 'contra', 'journal', 'sales order', 'purchase order', 'delivery note', 'receipt note',
    'rejections in', 'rejections out', 'stock journal', 'physical stock', 'memorandum', 'reversing journal', 'material in', 'material out', 'job work in order', 'job work out order', 'attendance', 'payroll'];
  function baseType(M, v) {
    var k = key(fv(v, 'VOUCHERTYPENAME') || v.a.VCHTYPE), seen = {};
    while (k && !seen[k]) { seen[k] = 1; if (BASE.indexOf(k) >= 0) return k; var p = M.vtypes[k]; if (!p) break; k = key(p); }
    var a = key(v.a.VCHTYPE); if (BASE.indexOf(a) >= 0) return a;
    return byName(k);
  }
  /* a custom type whose master is not in the files: by the words of its name ("Gst Sale", "GST PURCHASE", "Sales Invoice 2"...) */
  function byName(k) {
    if (/order/.test(k)) return /purchase/.test(k) ? 'purchase order' : /sale/.test(k) ? 'sales order' : k;
    if (/challan|delivery/.test(k)) return 'delivery note';   /* goods sent before the bill: posts nothing in Tally (owner's Tally, 25 Nov 2026) */
    if (/receipt\s*note|\bgrn\b|goods\s*receipt|material\s*receipt/.test(k)) return 'receipt note';
    if (/credit\s*note|sales?\s*return/.test(k)) return 'credit note';
    if (/debit\s*note|purchase\s*return/.test(k)) return 'debit note';
    if (/stock\s*journal|manufactur/.test(k)) return 'stock journal';
    if (/purchase/.test(k)) return 'purchase';
    if (/\bsales?\b|invoice|\bbill\b/.test(k)) return 'sales';
    if (/receipt/.test(k)) return 'receipt';
    if (/payment/.test(k)) return 'payment';
    if (/contra/.test(k)) return 'contra';
    if (/journal/.test(k)) return 'journal';
    return k;
  }
  var NOPOST = { 'sales order': 1, 'purchase order': 1, 'delivery note': 1, 'receipt note': 1, 'rejections in': 1, 'rejections out': 1, 'memorandum': 1, 'physical stock': 1, 'material in': 1, 'material out': 1,
    'job work in order': 1, 'job work out order': 1, 'attendance': 1, 'reversing journal': 1, 'stock journal': 1 };
  function gstOfItem(n) {
    if (!n) return 0;
    var best = 0;
    walk(n, function (x) { if (x.n === 'RATEDETAILS.LIST') { var h = val(x, 'GSTRATEDUTYHEAD').toLowerCase(), r = num(val(x, 'GSTRATE')); if (/igst|integrated/.test(h) && r) best = r; } });
    if (!best) walk(n, function (x) { if (x.n === 'RATEDETAILS.LIST') { var h = val(x, 'GSTRATEDUTYHEAD').toLowerCase(), r = num(val(x, 'GSTRATE')); if (/cgst|central|sgst|state/.test(h)) best += r; } });
    if (!best) { var g = val(n, 'GSTRATE') || val(n, 'IGSTRATE'); best = num(g); }
    return best;
  }
  function hsnOf(n) { var h = ''; if (n) walk(n, function (x) { if (!h && (x.n === 'HSNCODE' || x.n === 'GSTHSNCODE' || x.n === 'GSTHSNNAME' || x.n === 'HSN') && /^\d{4,8}$/.test(t(x.x))) h = t(x.x); }); return h; }

  function plan(texts, opts) {
    opts = opts || {};
    var M = collect(texts), L = ledgerMap(M), co = opts.co || M.company || 'tally', seller = opts.seller || { name: opts.bizName || co }, have = opts.have || {}, tot = opts.totals, warn = [];
    var src = function (id) { return { sw: 'tally', co: co, id: id }; };
    var out = { company: M.company, parties: [], items: [], groups: [], banks: [], docs: [], warn: warn, counts: {}, skipped: 0, left: {}, map: L };
    function add(d) { d.seller = seller; d.app = 1; if (have[d.src.id]) { out.skipped++; return; } out.docs.push(d); out.counts[d.type] = (out.counts[d.type] || 0) + 1; }
    function acct(name) { var m = L[key(name)]; if (!m) { m = { k: 'oca:' + key(name), name: name }; L[key(name)] = m; } return m; }
    function lineOf(m, dr, cr, narr) { var l = m.party ? { a: 'party', party: m.party, side: m.side } : { a: m.k }; l.dr = r2(dr); l.cr = r2(cr); if (narr) l.narr = narr; return l; }

    /* masters */
    var grpSeen = {};
    Object.keys(L).forEach(function (k) {
      var m = L[k], n = M.ledgers[k];
      if (m.party) {
        var gid = m.grp ? 'gtl-' + key(co + ' ' + m.grp).replace(/[^a-z0-9]+/g, '-') : '';
        if (gid && !grpSeen[gid]) { grpSeen[gid] = 1; out.groups.push({ id: gid, name: m.grp, under: m.side === 'pay' ? 'creditors' : 'debtors', src: src('grp/' + gid) }); }
        var o = n || { gstin: '', st: '', addr: '', pin: '', phone: '', email: '', cdays: '' }, gstin = o.gstin;
        out.parties.push({ name: m.party, role: m.role, group: gid || (m.side === 'pay' ? 'creditors' : 'debtors'), addr: o.addr, pin: o.pin, state: stateCode(o.st) || (/^\d\d/.test(gstin) ? gstin.slice(0, 2) : ''),
          gstin: gstin, phone: t(o.phone), email: t(o.email), cdays: o.cdays || '', src: src('led/' + k) });
        m.state = out.parties[out.parties.length - 1].state; m.gstin = gstin;
      }
      if (m.bank) out.banks.push({ k: m.k, name: m.bank, src: src('led/' + k) });
    });
    var items = {};
    Object.keys(M.items).forEach(function (k) {
      var n = M.items[k];
      var x = { desc: n.name, hsn: n.hsn, unit: n.unit, gst: n.gst, rate: '', kind: 'goods', src: src('item/' + k) };
      items[k] = x; out.items.push(x);
    });

    var L2 = {}; Object.keys(L).forEach(function (k) { L2[L[k].k] = L2[L[k].k] || L[k]; });
    var ownSt = {};
    /* vouchers */
    var firstDay = '';
    M.vouchers.forEach(function (v) { var d = ymd(fv(v, 'DATE')); if (d && (!firstDay || d < firstDay)) firstDay = d; });
    if (firstDay) { var y = +firstDay.slice(0, 4); if (+firstDay.slice(5, 7) < 4) y--; firstDay = y + '-04-01'; }
    firstDay = opts.from || firstDay;
    M.vouchers.forEach(function (v, vi) {
      var base = baseType(M, v), date = ymd(fv(v, 'DATE')), no = fv(v, 'VOUCHERNUMBER'), id = (t(v.a.REMOTEID) || fv(v, 'GUID') || (base + '/' + date + '/' + no + '/' + vi));
      if (gone(v)) { out.left.cancelled = (out.left.cancelled || 0) + 1; return; }
      if (NOPOST[base]) { out.left[base] = (out.left[base] || 0) + 1; return; }
      var lines = v.lines, narr = fv(v, 'NARRATION');
      if (!lines.length) { out.left.empty = (out.left.empty || 0) + 1; return; }
      var inv = v.inv, party = L[key(fv(v, 'PARTYLEDGERNAME'))];
      var acInv = !inv.length && /^yes$/i.test(fv(v, 'ISINVOICE')) && lines.some(function (l) { return isSP(acct(l.name)); });
      var asDoc = (inv.length || acInv) && party && party.party && /^(sales|purchase|credit note|debit note)$/.test(base);
      /* a purchase bill booked straight to expense or asset ledgers (consumables, repairs, a machine): NSBiz expense / fixed-asset
         records, one per ledger, on credit from the supplier, as the Evershine import does; the goods do not go into stock */
      if (base === 'purchase' && party && party.party && (inv.length || /^yes$/i.test(fv(v, 'ISINVOICE')))) {
        var oth = lines.filter(function (l) { var m = acct(l.name); return m !== party && !/^gst-/.test(m.k) && m.k !== 'round-off'; });
        if (oth.length && oth.every(function (l) { return /^(exp|fa):/.test(acct(l.name).k); })) { expBill(v, lines, oth, party, base, date, no, id, narr); return; }
      }
      if (asDoc) {
        var buy = base === 'purchase' || base === 'debit note';
        var pState = stateCode(fv(v, 'PLACEOFSUPPLY') || fv(v, 'STATENAME')) || party.state || '';
        var pl = { name: party.party, state: buy ? (party.state || pState) : party.state || pState, gstin: party.gstin || fv(v, 'PARTYGSTIN').toUpperCase() };
        var taxLines = lines.filter(function (l) { return /^gst-/.test(acct(l.name).k); }), taxable = 0, taxAmt = 0;
        /* the business's own state: that of parties billed with CGST + SGST */
        if (pl.state && taxLines.some(function (l) { return /cgst|sgst|utgst/.test(acct(l.name).k); })) ownSt[pl.state] = (ownSt[pl.state] || 0) + 1;
        var src0 = inv.length ? inv : lines.filter(function (l) { return isSP(acct(l.name)); }).map(function (l) {
          var m = acct(l.name), pc = (l.name.match(/(\d+(?:\.\d+)?)\s*%/) || [])[1];
          return { name: l.name, qty: '1', rate: String(Math.abs(l.amt)), amt: String(Math.abs(l.amt)), gst: m.gst || (pc ? +pc : 0), hsn: '', allocs: [key(l.name)], acc: 1 };
        });
        var its = src0.map(function (ie) {
          var nm = ie.name, q = qty(ie.qty), amt = Math.abs(num(ie.amt)), r = rate(ie.rate);
          var qq = q.q || 1, rr = r;
          if (Math.abs(qq * rr - amt) >= 0.01) rr = Math.round(amt / qq * 10000) / 10000;
          taxable += amt;
          var g = ie.gst || (items[key(nm)] && items[key(nm)].gst) || 0;
          var lm = ie.allocs.length ? L[ie.allocs[0]] : null, lf = buy ? 'pl' : 'sl', o = {};
          if (lm && lm.led) o[lf] = lm.led;
          return Object.assign(o, { desc: nm || 'Item', hsn: ie.hsn || (items[key(nm)] && items[key(nm)].hsn) || '', qty: qq, unit: q.u || (items[key(nm)] && items[key(nm)].unit) || '', rate: rr, disc: '', gst: g });
        });
        taxLines.forEach(function (l) { taxAmt += Math.abs(l.amt); });
        /* no rate on the lines: the bill's own tax over its value, to the nearest GST rate */
        if (taxAmt && its.some(function (x) { return !x.gst; }) && taxable) { var eff = taxAmt / taxable * 100, R = [0.25, 3, 5, 12, 18, 28, 40].sort(function (a, b) { return Math.abs(a - eff) - Math.abs(b - eff); })[0]; its.forEach(function (x) { if (!x.gst) x.gst = R; }); }
        var pAmt = Math.abs((lines.filter(function (l) { return key(l.name) === key(party.name); })[0] || { amt: 0 }).amt);
        var d = { no: (base === 'purchase' && fv(v, 'REFERENCE')) || no, date: date, notes: narr, items: its, charges: [], round: false, buyer: pl, src: src(id) };
        if (base === 'sales') Object.assign(d, { type: 'invoice', kind: taxAmt || its.some(function (x) { return x.gst; }) ? 'tax' : 'supply', vno: no, pos: pl.state, status: 'unpaid', withGst: true, comp: true, copies: 1, paper: 'a4', design: 'classic' });
        else if (base === 'purchase') Object.assign(d, { type: 'pbill', kind: 'bill', noGst: false, bdate: ymd(fv(v, 'REFERENCEDATE')), vno: no });
        else if (base === 'credit note') Object.assign(d, { type: 'note', kind: 'credit', side: 'sale', reason: 'ret', orig: fv(v, 'REFERENCE') });
        else Object.assign(d, { type: 'note', kind: 'debit', side: 'purchase', reason: 'ret', orig: fv(v, 'REFERENCE') });
        /* other charges in the bill (freight and the like) that are not GST, round off or the party: become bill charges */
        /* every other line (freight, packing, a sales ledger not tied to an item...): a bill charge. It carries the main item's GST when
           the bill's tax shows GST was charged on it, else none */
        var itemTax = its.reduce(function (a, x) { return a + x.qty * x.rate * (x.gst || 0) / 100; }, 0), spare = taxAmt - itemTax;
        var mainG = its.slice().sort(function (a, b) { return b.qty * b.rate - a.qty * a.rate; })[0];
        mainG = mainG ? mainG.gst || 0 : 0;
        lines.forEach(function (l) {
          var m = acct(l.name); if (m === party || /^gst-/.test(m.k) || m.k === 'round-off') return;
          if (src0.some(function (ie) { return ie.allocs.indexOf(key(l.name)) >= 0; })) return;
          var amt = r2(Math.abs(l.amt)), need = amt * mainG / 100, taxed = mainG && spare >= need - 1;
          if (taxed) spare -= need;
          d.charges.push({ name: l.name, amt: amt, gst: taxed ? '' : 0 });
          if (m.led && !d[buy ? 'pl' : 'sl']) d[buy ? 'pl' : 'sl'] = m.led;
        });
        if (!d[buy ? 'pl' : 'sl']) { var big = its.slice().sort(function (a, b) { return b.qty * b.rate - a.qty * a.rate; })[0]; if (big && big[buy ? 'pl' : 'sl']) d[buy ? 'pl' : 'sl'] = big[buy ? 'pl' : 'sl']; }
        d.total = pAmt || (tot ? tot(Object.assign({}, d, { total: null })).total : 0);
        if (tot && pAmt) { var gap = r2(pAmt - tot(Object.assign({}, d, { total: null })).total); if (Math.abs(gap) > 1) warn.push({ w: 'billgap', id: no, amt: gap }); }
        add(d);
        if (opts.postings) fix(d, lines, id, no);
        return;
      }
      var jl = lines.map(function (l) { return lineOf(acct(l.name), l.amt > 0 ? l.amt : 0, l.amt < 0 ? -l.amt : 0); });
      var s = jl.reduce(function (a, l) { return r2(a + l.dr - l.cr); }, 0);
      if (s) { warn.push({ w: 'unbalanced', id: no, amt: s }); jl.push({ a: 'ocl:tally difference', dr: s < 0 ? -s : 0, cr: s > 0 ? s : 0 }); }
      add({ type: 'jv', no: no || base, date: date, lines: jl, narr: narr, evtype: base, src: src(id) });
    });
    function expBill(v, lines, oth, party, base, date, no, id, narr) {
      var tax = 0, inter = false, val = 0, grp = {}, order = [];
      lines.forEach(function (l) { var m = acct(l.name); if (/^gst-/.test(m.k)) { tax += l.amt; if (/igst/.test(m.k)) inter = true; } });
      oth.forEach(function (l) { var k = key(l.name); if (!grp[k]) { grp[k] = 0; order.push(k); } grp[k] = r2(grp[k] + l.amt); val += l.amt; });
      tax = r2(tax);
      var rates = {}; v.inv.forEach(function (ie) { (ie.allocs || []).forEach(function (a) { if (ie.gst) rates[a] = ie.gst; }); });
      var pl = { name: party.party, state: party.state || '', gstin: party.gstin || fv(v, 'PARTYGSTIN').toUpperCase() }, bill = fv(v, 'REFERENCE') || no, recs = [], left = tax;
      order.forEach(function (k, j) {
        var m = L[k], amt = grp[k], tx = j === order.length - 1 ? left : r2(val ? tax * amt / val : 0); left = r2(left - tx);
        var g = rates[k] || (amt && tx ? [0.25, 3, 5, 12, 18, 28, 40].sort(function (a, b) { return Math.abs(a - tx / amt * 100) - Math.abs(b - tx / amt * 100); })[0] : 0);
        var r = /^fa:/.test(m.k) ?
          { type: 'fa', kind: 'buy', date: date, no: bill, name: m.name, amount: r2(amt), gstAmt: tx, gst: g ? String(g) : '', itc: !!tx, inter: inter, mode: 'credit', buyer: pl, notes: narr, total: r2(amt + tx), src: src(id + '#' + j) } :
          { type: 'exp', date: date, no: bill, cat: m.name, amount: r2(amt + tx), gst: g ? String(g) : '', itc: !!tx, inter: inter, mode: 'credit', buyer: pl, notes: narr, total: r2(amt + tx), src: src(id + '#' + j) };
        add(r); recs.push(r);
      });
      if (opts.postings) fix(recs, lines, id, no);
    }
    /* the bill posts exactly Tally's lines: differences in a small journal beside it (as for Evershine) */
    function fix(d, lines, id, no) {
      var want = {}, got = {}, recs = Array.isArray(d) ? d : [d]; d = recs[0];
      lines.forEach(function (l) { var k = canon(acct(l.name)); want[k] = r2((want[k] || 0) + l.amt); });
      recs.forEach(function (r) { opts.postings(r).forEach(function (l) { var k = canon(L2[l.a] || { k: l.a }); got[k] = r2((got[k] || 0) + l.dr - l.cr); }); });
      var fl = [];
      Object.keys(Object.assign({}, want, got)).forEach(function (k) {
        var diff = r2((want[k] || 0) - (got[k] || 0)); if (Math.abs(diff) < 0.005) return;
        var m = null; lines.some(function (l) { var x = acct(l.name); if (canon(x) === k) { m = x; return true; } return false; }); m = m || byCanon(k); fl.push(m ? lineOf(m, diff > 0 ? diff : 0, diff < 0 ? -diff : 0) : { a: k, dr: diff > 0 ? diff : 0, cr: diff < 0 ? -diff : 0 });
      });
      if (!fl.length) return;
      var s2 = fl.reduce(function (a, l) { return r2(a + l.dr - l.cr); }, 0);
      /* a voucher whose own lines in the file do not add up (an incomplete export): the gap is shown, never hidden in round off */
      var own = lines.reduce(function (a, l) { return r2(a + l.amt); }, 0);
      if (Math.abs(own) >= 0.01) warn.push({ w: 'unbalanced', id: no, amt: own });
      if (Math.abs(s2) >= 0.005) fl.push({ a: Math.abs(own) >= 0.01 ? 'ocl:tally difference' : 'round-off', dr: s2 < 0 ? -s2 : 0, cr: s2 > 0 ? s2 : 0 });
      out.fixed = (out.fixed || 0) + 1;
      add({ type: 'jv', no: (d.no || no) + ' (Tally)', date: d.date, lines: fl, narr: 'Tally posting of ' + (d.no || no), fixOf: d.src.id, src: src(id + '#fix') });
    }
    function byCanon(c) { var f = null; Object.keys(L).some(function (k) { if (canon(L[k]) === c) { f = L[k]; return true; } return false; }); return f; }

    /* openings: ledgers and stock items */
    if (!opts.noOpening) {
      var rest = [];
      Object.keys(M.ledgers).forEach(function (k) {
        var n = M.ledgers[k], amt = -num(n.opening), m = L[k]; if (!amt || !m) return;
        var id = 'OP/' + k;
        if (m.party) add({ type: 'ob', date: firstDay, side: amt > 0 ? 'recv' : 'pay', amount: r2(Math.abs(amt)), buyer: { name: m.party }, no: '', total: r2(Math.abs(amt)), src: src(id) });
        else if (m.k === 'cash' || /^bank:/.test(m.k)) add({ type: 'ob', date: firstDay, side: m.k === 'cash' ? 'cash' : 'bank', bacct: m.k === 'cash' ? '' : m.k, amount: r2(amt), buyer: { name: '' }, no: '', total: r2(Math.abs(amt)), src: src(id) });
        else rest.push(lineOf(m, amt > 0 ? amt : 0, amt < 0 ? -amt : 0));
      });
      if (rest.length) { var s3 = rest.reduce(function (a, l) { return r2(a + l.dr - l.cr); }, 0); if (s3) rest.push({ a: 'opening', dr: s3 < 0 ? -s3 : 0, cr: s3 > 0 ? s3 : 0 }); add({ type: 'jv', no: 'OP', date: firstDay, lines: rest, narr: 'Opening balances from Tally', src: src('OP/ledgers') }); }
      var stk = Object.keys(M.items).map(function (k) {
        var n = M.items[k], q = qty(n.ob); if (!q.q) return null;
        var v2 = Math.abs(num(n.ov)); return { desc: n.name, unit: q.u || n.unit, qty: q.q, rate: v2 ? Math.round(v2 / q.q * 10000) / 10000 : rate(n.orate) };
      }).filter(Boolean);
      if (stk.length && firstDay) add({ type: 'stk', kind: 'open', no: 'OPEN/TALLY', date: firstDay, gd: '', note: 'Opening stock from Tally', lines: stk, src: src('OP/stock') });
    }
    /* items used on bills but not in the masters file (Tally's accounting-masters export leaves stock items out) */
    M.vouchers.forEach(function (v) {
      v.inv.forEach(function (ie) {
        var k = key(ie.name); if (!k || items[k]) return;
        var x = { desc: ie.name, hsn: ie.hsn || '', unit: qty(ie.qty).u, gst: ie.gst || 0, rate: '', kind: 'goods', src: src('item/' + k) };
        items[k] = x; out.items.push(x);
      });
    });
    out.ownState = Object.keys(ownSt).sort(function (a, b) { return ownSt[b] - ownSt[a]; })[0] || '';
    out.docs.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    return out;
  }
  function isSP(m) { return /^(sales|purchases)(:|$)/.test(m.k); }
  function gone(v) { return /^yes$/i.test(fv(v, 'ISCANCELLED')) || /^yes$/i.test(fv(v, 'ISOPTIONAL')) || /^yes$/i.test(fv(v, 'ISDELETED')) || /^delete$/i.test(v.a.ACTION || ''); }
  /* GST ledgers Tally keeps for both sides (one "CGST" ledger) and returns booked by NSBiz to their own accounts: compared as one */
  var SAME = { 'sales-return': 'sales', 'purchase-return': 'purchases' };
  function canon(m) { var k = m.k; k = SAME[k] || k; if (/^gst-(in|out)-/.test(k)) k = 'gst-' + k.split('-')[2]; return k; }

  /* ---------- the check: NSBiz's books against Tally's own ledger lines and openings ---------- */
  function check(texts, P, books0, opts) {
    opts = opts || {};
    var M = collect(texts), want = {}, names = {}, got = {};
    function put(name, amt) { var m = P.map[key(name)]; if (!m) return; var k = canon(m); want[k] = r2((want[k] || 0) + amt); names[k] = names[k] || m.name; }
    if (!opts.noOpening) Object.keys(M.ledgers).forEach(function (k) { var n = M.ledgers[k]; put(n.name, -num(n.opening)); });
    M.vouchers.forEach(function (v) {
      if (gone(v) || NOPOST[baseType(M, v)]) return;
      v.lines.forEach(function (l) { put(l.name, l.amt); });
    });
    Object.keys(books0).forEach(function (k) { var c = canon({ k: k }); got[c] = r2((got[c] || 0) + books0[k]); });
    var rows = [], ok = 0, bad = 0;
    Object.keys(Object.assign({}, want, got)).forEach(function (k) {
      if (k === 'opening' || k === 'ocl:tally difference') return;
      var e = r2(want[k] || 0), n = r2(got[k] || 0), d = r2(n - e); if (!e && !n) return;
      if (Math.abs(d) < 0.01) ok++; else bad++;
      rows.push({ k: k, name: names[k] || k, tally: e, nsbiz: n, diff: d });
    });
    rows.sort(function (a, b) { return Math.abs(b.diff) - Math.abs(a.diff); });
    return { rows: rows, ok: ok, bad: bad };
  }

  /* ---------- the purchase register of a Day Book (for the GSTR-2B matcher, g2core.js) ----------
     Purchase vouchers and debit notes (purchase returns) only, cancelled / optional ones left out. One bill each: the supplier's own
     number and date (REFERENCE, REFERENCEDATE; else the voucher's), the party's GSTIN, the bill value = the party line, tax = the
     Duties & Taxes lines by head (IGST, CGST, SGST / UTGST, cess), taxable value = value - tax - round off. Nothing is changed. */
  function purchases(texts) {
    var M = collect(texts), L = ledgerMap(M), out = { company: M.company, bills: [], read: 0, left: 0 };
    M.vouchers.forEach(function (v) {
      var base = baseType(M, v);
      if (base !== 'purchase' && base !== 'debit note') return;
      out.read++;
      if (gone(v)) { out.left++; return; }
      var party = fv(v, 'PARTYLEDGERNAME'), pk = key(party), val = 0, tax = { igst: 0, cgst: 0, sgst: 0, cess: 0 }, ro = 0;
      v.lines.forEach(function (l) {
        var m = L[key(l.name)] || {}, a = Math.abs(l.amt), nm = l.name.toLowerCase();
        if (pk ? key(l.name) === pk : m.party) { val = r2(val + a); return; }
        if (m.k === 'round-off') { ro = r2(ro + l.amt); return; }
        if (m.group === 'duties & taxes' || /\b(cgst|sgst|igst|utgst|cess)\b/.test(nm)) {
          var h = /cess/.test(nm) ? 'cess' : m.head === 'utgst' ? 'sgst' : m.head || (/igst|integrated/.test(nm) ? 'igst' : /cgst|central/.test(nm) ? 'cgst' : /sgst|utgst|state/.test(nm) ? 'sgst' : '');
          if (h) tax[h] = r2(tax[h] + a);
        }
      });
      var led = M.ledgers[pk] || {}, sumTax = tax.igst + tax.cgst + tax.sgst + tax.cess;
      out.bills.push({ kind: base === 'debit note' ? 'cn' : 'inv', name: party, gstin: (fv(v, 'PARTYGSTIN') || led.gstin || '').toUpperCase(), no: fv(v, 'REFERENCE') || fv(v, 'VOUCHERNUMBER'),
        date: ymd(fv(v, 'REFERENCEDATE')) || ymd(fv(v, 'DATE')), vno: fv(v, 'VOUCHERNUMBER'), vtype: fv(v, 'VOUCHERTYPENAME') || v.a.VCHTYPE || '', value: val,
        txv: r2(val - sumTax - (base === 'debit note' ? -ro : ro)), igst: tax.igst, cgst: tax.cgst, sgst: tax.sgst, cess: tax.cess });
    });
    return out;
  }

  /* ---------- money paid to suppliers (byof3-msme43bh, 28 Nov 2026: MSME 45-day check on audit.) ----------
     Payment and Journal vouchers (and any other non-invoice type) that DEBIT a Sundry Creditors ledger: one row per supplier line, with
     the voucher's date, the amount, and the bill references of its bill-wise allocation (Agst Ref names). Purchase bills: purchases().
     Also the suppliers' MSME details from their ledgers (msme, udyam, activity, credit days). */
  function supplierPayments(texts) {
    var M = collect(texts), L = ledgerMap(M), out = { company: M.company, pays: [], read: 0, left: 0, sups: [] };
    M.vouchers.forEach(function (v) {
      var base = baseType(M, v);
      if (/^(purchase|sales|debit note|credit note|purchase order|sales order|delivery note|receipt note|stock journal|memorandum)$/.test(base)) return;
      v.lines.forEach(function (l) {
        var m = L[key(l.name)] || {}; if (m.role !== 'supplier' || !(l.amt > 0)) return;
        out.read++; if (gone(v)) { out.left++; return; }
        out.pays.push({ name: l.name, date: ymd(fv(v, 'DATE')), amt: r2(l.amt), vno: fv(v, 'VOUCHERNUMBER'), vtype: fv(v, 'VOUCHERTYPENAME') || v.a.VCHTYPE || '', base: base,
          refs: (l.bills || []).filter(function (b) { return !/^(on account|new ref)$/i.test(b.type); }).map(function (b) { return b.name; }) });
      });
    });
    Object.keys(M.ledgers).forEach(function (k) { var d = M.ledgers[k], m = L[k] || {}; if (m.role === 'supplier') out.sups.push({ name: d.name, msme: d.msme || '', udyam: d.udyam || '', activity: d.activity || '', cdays: d.cdays || '', gstin: d.gstin }); });
    return out;
  }
  /* voucher number + date -> the supplier line's bill reference names (New Ref) of each purchase / debit note, to match Agst Ref payments */
  function purchaseRefs(texts) {
    var M = collect(texts), L = ledgerMap(M), out = {};
    M.vouchers.forEach(function (v) { var base = baseType(M, v); if (base !== 'purchase' && base !== 'debit note') return;
      v.lines.forEach(function (l) { var m = L[key(l.name)] || {}; if (m.role === 'supplier' && l.bills) out[fv(v, 'VOUCHERNUMBER') + '|' + ymd(fv(v, 'DATE'))] = l.bills.map(function (b) { return b.name; }); }); });
    return out;
  }

  var API = { decode: decode, parse: parse, collect: collect, collector: collector, plan: plan, check: check, stateCode: stateCode, purchases: purchases, supplierPayments: supplierPayments, purchaseRefs: purchaseRefs };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.NSTallyIn = API;
})(typeof window !== 'undefined' ? window : this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tplcore.js */
try{(function(Pe){"use strict";function g(t){return String(t||"").trim().toLowerCase().replace(/\s+/g," ")}function T(t){return Math.round((+t+Number.EPSILON)*100)/100}function p(t){return String(t??"").trim()}function G(t){return g(t).replace(/[^a-z0-9%]+/g,"")}var Y=[{k:"parties",name:"Parties",w:"Your customers and suppliers. One row each.",cols:[{k:"name",h:"Name",need:1,w:"Name as on their bills",ex:"Garg Traders",a:["party","party name","customer","supplier","account name","ledger","cardname"]},{k:"type",h:"Customer or supplier",w:"Customer, Supplier or Both (empty = Customer)",ex:"Customer",a:["type","role","party type"]},{k:"group",h:"Group",w:"Your own group name, if any (Ludhiana parties, Dealers)",ex:"Ludhiana dealers",a:["party group","under"]},{k:"gstin",h:"GSTIN",w:"15 characters, if registered",ex:"03AAACG1234A1Z5",a:["gst no","gst number","gstin/uin","gst","vat"]},{k:"state",h:"State",w:"State name or GST state code (empty = from the GSTIN)",ex:"Punjab",a:["state name","state code"]},{k:"addr",h:"Address",w:"Street, area",ex:"12 Mall Road",a:["address 1","address1","street"]},{k:"city",h:"City",w:"",ex:"Ludhiana",a:["town","place"]},{k:"pin",h:"PIN code",w:"6 digits",ex:"141001",a:["pin","pincode","zip","zip code","postal code"]},{k:"phone",h:"Phone",w:"Mobile or phone",ex:"9876543210",a:["mobile","phone no","contact","mobile no"]},{k:"email",h:"Email",w:"",ex:"garg@example.com",a:["e-mail","email id","mail"]},{k:"cdays",h:"Credit days",w:"Days you allow for payment",ex:"30",a:["credit period","due days","payment terms"]},{k:"climit",h:"Credit limit",w:"Rupees",ex:"200000",a:[]},{k:"obal",h:"Opening balance",w:"What they owed you (or you owed them) on the first day",ex:"5000",a:["opening","balance","op balance","opening amount"]},{k:"odrcr",h:"Dr or Cr",w:"Dr = they owe you, Cr = you owe them (empty: customers Dr, suppliers Cr)",ex:"Dr",a:["drcr","dr/cr","balance type"]}]},{k:"items",name:"Items",w:"Goods and services you sell or buy. One row each.",cols:[{k:"name",h:"Item name",need:1,w:"",ex:"MS Pipe 1 inch",a:["item","name","product","description","stock item","itemname"]},{k:"kind",h:"Goods or service",w:"Goods or Service (empty = Goods)",ex:"Goods",a:["type","item type"]},{k:"hsn",h:"HSN or SAC",w:"HSN for goods, SAC for services",ex:"7306",a:["hsn","sac","hsn code","hsn/sac"]},{k:"unit",h:"Unit",w:"Nos, Kgs, Box, Mtr...",ex:"Kgs",a:["uom","units","unit of measure"]},{k:"gst",h:"GST %",w:"0, 5, 12, 18, 28 or 40",ex:"18",a:["gst rate","tax %","gst%","rate of tax","igst %"]},{k:"rate",h:"Sale rate",w:"Rupees per unit, before GST",ex:"95",a:["sale price","selling rate","price","mrp","rate"]},{k:"prate",h:"Purchase rate",w:"Rupees per unit, before GST",ex:"80",a:["purchase price","cost","cost price"]},{k:"oqty",h:"Opening quantity",w:"Stock on the first day",ex:"50",a:["opening qty","op qty","opening stock"]},{k:"orate",h:"Opening rate",w:"Cost per unit of that stock",ex:"80",a:["opening value rate","op rate"]}]},{k:"openings",name:"Opening balances",w:"Balances on the first day of every other account: cash, banks, capital, loans, assets. Parties and stock have theirs on their own sheets.",cols:[{k:"acct",h:"Account",need:1,w:"Account name",ex:"HDFC Bank",a:["account name","ledger","name","particulars"]},{k:"type",h:"Kind of account",need:1,w:"Cash, Bank, Capital, Loan taken, Loan given, Fixed asset, Other asset, Other liability, Customer, Supplier",ex:"Bank",a:["type","group","account type"]},{k:"amt",h:"Amount",need:1,w:"Rupees",ex:"50000",a:["balance","opening balance","amount rs"]},{k:"drcr",h:"Dr or Cr",need:1,w:"Dr (asset, cash, bank) or Cr (capital, loan taken)",ex:"Dr",a:["drcr","dr/cr"]},{k:"date",h:"As on date",w:"The first day of your books (empty = start of the financial year of your first bill)",ex:"01-04-2026",a:["date","as on"]}]},{k:"sales",name:"Sales bills",w:"Sale bills and sale returns (credit notes). One row for every item line; the bill number repeats on each line of the same bill.",cols:[{k:"no",h:"Bill no",need:1,w:"Your bill number",ex:"INV/101",a:["invoice no","bill number","voucher no","vch no","inv no","invoice number","docnum"]},{k:"date",h:"Date",need:1,w:"Bill date",ex:"10-04-2026",a:["bill date","invoice date","voucher date","docdate","posting date"]},{k:"party",h:"Party",need:1,w:"Customer name (empty = Cash sale)",ex:"Garg Traders",a:["customer","party name","buyer","customer name","cardname","billed to"]},{k:"gstin",h:"Party GSTIN",w:"Only for a party not on the Parties sheet",ex:"03AAACG1234A1Z5",a:["gstin","customer gstin","buyer gstin"]},{k:"pos",h:"Place of supply",w:"State name or code (empty = the party's state)",ex:"Punjab",a:["pos","state","supply state"]},{k:"item",h:"Item",need:1,w:"Item or service name",ex:"MS Pipe 1 inch",a:["item name","description","product","particulars","stock item","dscription"]},{k:"hsn",h:"HSN or SAC",w:"",ex:"7306",a:["hsn","sac","hsn code"]},{k:"qty",h:"Qty",w:"Empty = 1",ex:"10",a:["quantity","qnty"]},{k:"unit",h:"Unit",w:"",ex:"Kgs",a:["uom","unitmsr"]},{k:"rate",h:"Rate",need:1,w:"Per unit, before GST",ex:"100",a:["price","unit price","rate per unit","pricebefdi"]},{k:"disc",h:"Discount %",w:"",ex:"",a:["disc %","discount","disc","discprcnt"]},{k:"gst",h:"GST %",w:"0, 5, 12, 18, 28 or 40",ex:"18",a:["gst rate","tax %","igst %","vatprcnt","gst%"]},{k:"kind",h:"Kind",w:"Tax invoice, Bill of supply or Credit note (empty = Tax invoice)",ex:"Tax invoice",a:["bill type","type","voucher type"]},{k:"against",h:"Against bill no",w:"For a credit note: the bill it returns",ex:"",a:["original bill","ref bill","reference"]},{k:"total",h:"Bill total",w:"The bill's total with GST, on its first row; checked against the lines",ex:"1180",a:["grand total","invoice total","net amount","doctotal","total amount"]},{k:"narr",h:"Narration",w:"",ex:"",a:["remarks","notes","comments"]}]},{k:"purchases",name:"Purchase bills",w:"Purchase bills and purchase returns (debit notes). One row for every item line.",cols:[{k:"no",h:"Supplier bill no",need:1,w:"The number on the supplier's bill",ex:"DS/55",a:["bill no","invoice no","supplier invoice no","ref no","numatcard","vendor bill no"]},{k:"date",h:"Date",need:1,w:"Supplier bill date",ex:"12-04-2026",a:["bill date","invoice date","docdate"]},{k:"party",h:"Supplier",need:1,w:"Supplier name",ex:"Delhi Steels Pvt Ltd",a:["party","party name","vendor","supplier name","cardname"]},{k:"gstin",h:"Supplier GSTIN",w:"Only for a supplier not on the Parties sheet",ex:"07AAACD9999B1Z2",a:["gstin","party gstin","vendor gstin"]},{k:"item",h:"Item",need:1,w:"",ex:"MS Pipe 1 inch",a:["item name","description","product","particulars","dscription"]},{k:"hsn",h:"HSN or SAC",w:"",ex:"7306",a:["hsn","sac"]},{k:"qty",h:"Qty",w:"Empty = 1",ex:"10",a:["quantity"]},{k:"unit",h:"Unit",w:"",ex:"Kgs",a:["uom","unitmsr"]},{k:"rate",h:"Rate",need:1,w:"Per unit, before GST",ex:"100",a:["price","unit price","pricebefdi"]},{k:"disc",h:"Discount %",w:"",ex:"",a:["disc %","discount","discprcnt"]},{k:"gst",h:"GST %",w:"",ex:"18",a:["gst rate","tax %","vatprcnt"]},{k:"kind",h:"Kind",w:"Purchase or Return (debit note) (empty = Purchase)",ex:"Purchase",a:["type","bill type","voucher type"]},{k:"against",h:"Against bill no",w:"For a return: the supplier bill it returns",ex:"",a:["original bill","reference"]},{k:"vno",h:"Our entry no",w:"Your own number for the entry, if any",ex:"P/7",a:["voucher no","entry no","docnum"]},{k:"total",h:"Bill total",w:"The bill's total with GST, on its first row",ex:"1230",a:["grand total","invoice total","doctotal"]},{k:"narr",h:"Narration",w:"",ex:"",a:["remarks","notes"]}]},{k:"money",name:"Receipts and payments",w:"Money received and paid. One row each. For an expense paid (rent, salary) leave Party empty and write the expense in Account.",cols:[{k:"date",h:"Date",need:1,w:"",ex:"20-04-2026",a:["voucher date","docdate","posting date"]},{k:"dir",h:"Received or paid",need:1,w:"Received or Paid",ex:"Received",a:["type","in or out","receipt or payment","voucher type","payment type"]},{k:"party",h:"Party",w:"Customer or supplier",ex:"Garg Traders",a:["party name","customer","supplier","cardname","name"]},{k:"acct",h:"Account",w:"When there is no party: Rent, Salary, Interest received...",ex:"",a:["expense","head","account head","ledger"]},{k:"amt",h:"Amount",need:1,w:"Rupees",ex:"900",a:["amount rs","paid amount","received amount","doctotal"]},{k:"mode",h:"Mode",w:"Cash, Bank, UPI, Cheque or Card (empty = Cash)",ex:"Bank",a:["payment mode","mode of payment","by"]},{k:"bank",h:"Bank account",w:"Which bank (when you have more than one)",ex:"HDFC Bank",a:["bank","bank name"]},{k:"against",h:"Against bill no",w:"The bill it pays",ex:"INV/101",a:["bill no","against","invoice no"]},{k:"ref",h:"Cheque or reference no",w:"",ex:"UTR 123456",a:["cheque no","reference","ref no","utr"]},{k:"narr",h:"Narration",w:"",ex:"",a:["remarks","notes"]}]}],M={};Y.forEach(function(t){M[t.k]=t});var Z=[{k:"bankbook",name:"Bank book",w:"The bank account as your books show it",cols:[{k:"date",h:"Date",need:1,a:["dated","vch date","voucher date","entry date","txn date","transaction date","posting date","doc date","bill date"]},{k:"party",h:"Particulars",a:["account","account name","ledger","ledger name","party","party name","name","description","details","paid to","received from"]},{k:"vtype",h:"Vch Type",a:["voucher type","type","vchtype","entry type","vch/bill type"]},{k:"vno",h:"Vch No.",a:["voucher no","voucher number","vch/bill no","bill no","entry no","doc no","document no"]},{k:"ref",h:"Cheque / Ref No",a:["cheque no","chq no","chq/ref no","cheque/ref no","chq./ref.no.","instrument no","instrument number","inst no","ref no","reference","reference no","utr","utr no","transaction id","cheque number"]},{k:"narr",h:"Narration",a:["short narration","long narration","remarks","notes","narr"]},{k:"dr",h:"Debit",a:["dr","debit amount","debit rs","debit(rs.)","debit (rs)","dr amount","receipt","receipts","deposit","deposits","money in","amount in","inflow","received"]},{k:"cr",h:"Credit",a:["cr","credit amount","credit rs","credit(rs.)","credit (rs)","cr amount","payment","payments","withdrawal","withdrawals","money out","amount out","outflow","paid"]},{k:"amt",h:"Amount",a:["amount rs","amount (rs)","value"]},{k:"drcr",h:"Dr or Cr",a:["drcr","dr/cr","dr / cr","side"]},{k:"bal",h:"Balance",a:["running balance","closing balance","balance rs","bal","balance (rs)"]}]}];Z.forEach(function(t){M[t.k]=t});function le(t,a,o){var n=M[t],r=null;if(!n)return null;for(var i=0;i<Math.min((a||[]).length,40);i++){var d=a[i]||[],u=z(d),y={},k=0;if(o&&u&&o[u]&&o[u].kind===t)return{kind:t,row:i,map:o[u].map,sig:u,heads:d,remembered:!0};d.forEach(function(h,c){var b=J(t,h);b&&!(b in y)&&(y[b]=c,k++)}),!n.cols.some(function(h){return h.need&&!(h.k in y)})&&k>=2&&(!r||k>r.n)&&(r={kind:t,row:i,map:y,sig:u,heads:d,n:k,score:k})}return r}var pe=[{k:"pricelist",name:"Price list",w:"Your items with their prices. One row each.",cols:[{k:"name",h:"Item name",need:1,w:"",ex:"MS Pipe 1 inch",a:["item","name","product","product name","description","stock item","itemname","particulars","item description","name of item","article"]},{k:"code",h:"Item code",w:"Your code, SKU or part number",ex:"MSP-1",a:["code","sku","part no","part number","product code","alias","barcode","item no","article no","model","model no","catalogue no"]},{k:"cat",h:"Category",w:"Group the list by this (Pipes, Paints, Hardware)",ex:"Pipes",a:["group","item group","stock group","product group","category name","parent","under","brand","department","section","sub group"]},{k:"unit",h:"Unit",w:"Nos, Kgs, Box, Mtr...",ex:"Nos",a:["uom","units","unit of measure","base unit","base units","unit name","per","main unit","primary unit"]},{k:"hsn",h:"HSN or SAC",w:"",ex:"7306",a:["hsn","sac","hsn code","hsn/sac","hsn sac","hsn sac code"]},{k:"gst",h:"GST %",w:"0, 5, 18 or 40",ex:"18",a:["gst rate","tax %","gst%","rate of tax","igst %","igst rate","tax rate","tax category","tax","gst"]},{k:"mrp",h:"MRP",w:"Rupees, including all taxes",ex:"130",a:["m.r.p","max retail price","maximum retail price","mrp rs","mrp rate"]},{k:"rate",h:"Retail price",w:"Your selling price",ex:"115",a:["sale price","selling price","sale rate","selling rate","retail","retail rate","price","rate","sp","unit price","list price","standard price","standard selling price","sales price","sell price","rate a","sale price incl tax"]},{k:"wrate",h:"Wholesale price",w:"Price for dealers and bulk buyers",ex:"100",a:["wholesale","wholesale rate","dealer price","dealer rate","trade price","distributor price","distributor rate","bulk price","whole sale price","b2b price","rate b"]},{k:"prate",h:"Purchase price",w:"Your cost (never shown to customers unless you tick it)",ex:"85",a:["purchase rate","purch price","purch rate","cost","cost price","landing cost","buying price","standard cost","purchase","purc price","purc rate"]},{k:"stock",h:"Stock",w:"Quantity in hand, if you want it on the list",ex:"40",a:["closing stock","qty","quantity","balance","in stock","closing qty","closing balance","available","stock qty","current stock","opening stock quantity","stock quantity"]},{k:"img",h:"Picture link",w:"A web address of the item's picture, or a file name (pipe1.jpg) of a picture you add",ex:"",a:["picture","image","photo","image url","img","image link","photo url","picture url","image file","photo link"]},{k:"desc",h:"Details",w:"One short line under the name",ex:"ISI, 6 m length",a:["detail","specification","specifications","remarks","notes","size","features"]},{k:"kind",h:"Goods or service",w:"Goods or Service (empty = Goods)",ex:"Goods",a:["item type","goods/service"]}]}];pe.forEach(function(t){M[t.k]=t}),Z=Z.concat(pe);var ne={parties:/part(y|ies)|customer|supplier|debtor|creditor|ledger/,items:/item|product|stock|goods/,openings:/opening/,sales:/sale|invoice/,purchases:/purchase|buy/,money:/receipt|payment|money|cash|bank/};function Oe(){var t=[["Sheet","Column","Must fill","What to type","Example"]];t.push(["","","","Fill the sheets you need and leave the others empty. Keep the heading row as it is. Dates as 25-04-2026; amounts without commas or Rs. Then: NSBiz > Utilities > Bring data from other software > NSBiz template > Choose the file.",""]),Y.forEach(function(o){t.push([o.name,"","",o.w,""]),o.cols.forEach(function(n){t.push(["",n.h,n.need?"Yes":"",n.w,n.ex])})});var a=[["How to fill",t,[20,26,10,80,22],"wrap"]];return Y.forEach(function(o){a.push([o.name,[o.cols.map(function(n){return n.h})],o.cols.map(function(n){return Math.max(12,Math.min(28,n.h.length+4))})])}),a}function J(t,a){var o=G(a);if(!o)return"";var n="";return M[t].cols.some(function(r){return G(r.h)===o||(r.a||[]).some(function(i){return G(i)===o})?(n=r.k,!0):!1}),n}function z(t){return t.map(G).filter(Boolean).join("|")}function me(t,a,o){for(var n=null,r=0;r<Math.min(a.length,15);r++){var i=a[r]||[],d=z(i);if(o&&d&&o[d])return{kind:o[d].kind,row:r,map:o[d].map,sig:d,heads:i,remembered:!0};Y.forEach(function(u){var y={},k=0,h=0;i.forEach(function(b,v){var q=J(u.k,b);q&&!(q in y)&&(y[q]=v,k++,u.cols.some(function(S){return S.k===q&&S.need})&&h++)});var c=k+h*2+(ne[u.k].test(g(t))?3:0)+(g(t)===g(u.name)?10:0);k>=2&&(!n||c>n.score)&&(n={kind:u.k,row:r,map:y,sig:d,heads:i,score:c})})}return n}function ee(t,a){for(var o=[],n=a.row+1;n<t.length;n++){var r=t[n]||[],i={_r:n+1},d=!1;Object.keys(a.map).forEach(function(u){var y=p(r[a.map[u]]);i[u]=y,y&&(d=!0)}),d&&o.push(i)}return o}var he={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};function H(t){return(t<10?"0":"")+t}function F(t){var a=Ae(t);return a&&Ee(a)?a:""}function Ee(t){var a=new Date(t+"T00:00:00Z");return!isNaN(a)&&a.toISOString().slice(0,10)===t&&+t.slice(0,4)>1950&&+t.slice(0,4)<2100}function Ae(t){if(t=p(t),!t)return"";var a;if(/^\d{5}(\.\d+)?$/.test(t)){var o=new Date(Date.UTC(1899,11,30)+Math.floor(+t)*864e5);return o.toISOString().slice(0,10)}if(a=t.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return a[1]+"-"+H(+a[2])+"-"+H(+a[3]);if((a=t.match(/^(\d{1,2})[-\/. ]([A-Za-z]{3})[A-Za-z]*[-\/. ,]+(\d{2,4})$/))&&he[a[2].toLowerCase()])return n(a[3])+"-"+H(he[a[2].toLowerCase()])+"-"+H(+a[1]);if(a=t.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/))return n(a[3])+"-"+H(+a[2])+"-"+H(+a[1]);if(a=t.match(/^(\d{4})(\d{2})(\d{2})$/))return a[1]+"-"+a[2]+"-"+a[3];return"";function n(r){return r=+r,r<100?2e3+r:r}}function te(t){if(t=p(t),!t)return{v:0,side:""};var a=/\bcr\b/i.test(t)?"cr":/\bdr\b/i.test(t)?"dr":"",o=/^\(.*\)$/.test(t)||/^-/.test(t),n=t.replace(/,/g,"").match(/\d+(\.\d+)?|\.\d+/),r=n?parseFloat(n[0]):0;return isFinite(r)||(r=0),{v:o?-r:r,side:a}}function P(t){return te(t).v}var fe={"jammu and kashmir":"01","himachal pradesh":"02",punjab:"03",chandigarh:"04",uttarakhand:"05",haryana:"06",delhi:"07",rajasthan:"08","uttar pradesh":"09",bihar:"10",sikkim:"11","arunachal pradesh":"12",nagaland:"13",manipur:"14",mizoram:"15",tripura:"16",meghalaya:"17",assam:"18","west bengal":"19",jharkhand:"20",odisha:"21",orissa:"21",chhattisgarh:"22","madhya pradesh":"23",gujarat:"24","daman and diu":"26","dadra and nagar haveli":"26","dadra and nagar haveli and daman and diu":"26",maharashtra:"27",karnataka:"29",goa:"30",lakshadweep:"31",kerala:"32","tamil nadu":"33",puducherry:"34",pondicherry:"34","andaman and nicobar islands":"35",telangana:"36","andhra pradesh":"37",ladakh:"38","other territory":"97","outside india":"96"};function ae(t,a){var o=g(t).replace(/&/g,"and"),n=o.match(/^(\d{1,2})\b/);if(n)return H(+n[1]);if(fe[o])return fe[o];var r=p(a).toUpperCase();return/^\d{2}/.test(r)?r.slice(0,2):""}var _=[0,.1,.25,1.5,3,5,12,18,28,40];function ie(t){var a=P(t);if(_.indexOf(a)>=0)return a;var o=_.filter(function(n){return Math.abs(n-a)<=.2})[0];return o??a}function Ge(t,a){a=a||{};var o={parties:[],items:[],openings:[],sales:[],purchases:[],money:[]},n=[],r=[];return(t||[]).forEach(function(i){if(g(i.name)!=="how to fill"){var d=a.force&&a.force[i.name]||me(i.name,i.rows||[],a.layouts);if(!d){(i.rows||[]).length>1&&n.push({name:i.name,kind:"",rows:i.rows.length,heads:(i.rows[0]||[]).slice(0,30)});return}var u=ee(i.rows,d),y=M[d.kind],k=y.cols.filter(function(h){return h.need&&!(h.k in d.map)}).map(function(h){return h.h});if(n.push({name:i.name,kind:d.kind,rows:u.length,map:d.map,sig:d.sig,heads:d.heads,headRow:d.row,remembered:!!d.remembered,missing:k}),k.length&&u.length){r.push({sheet:i.name,row:d.row+1,msg:"No column for "+k.join(", ")+": choose it with Columns."});return}u.forEach(function(h){h._s=i.name,o[d.kind].push(h)})}}),o.found=n,o.probs=r,o}function Be(t,a){a=a||{};var o=a.sw||"excel",n=a.co||"file",r=a.seller||{name:"My business",state:""},i=r.state||"",d=a.have||{},u=a.totals,y=[],k=(t.probs||[]).slice(),h={parties:[],items:[],groups:[],banks:[],docs:[],warn:y,probs:k,counts:{},skipped:0,left:{},sums:{}};function c(e){return{sw:o,co:n,id:e}}function b(e){if(e.seller=r,e.app=1,d[e.src.id]){h.skipped++;return}h.docs.push(e),h.counts[e.type]=(h.counts[e.type]||0)+1}function v(e,s){k.push({sheet:e._s,row:e._r,msg:s})}function q(e,s){h.sums[e]=T((h.sums[e]||0)+s)}var S={},B={},ke={};function re(e,s,f){var l=g(e);if(!l)return null;if(S[l])return s&&S[l].role!==s&&S[l].role!=="both"&&(S[l].role="both"),S[l];var x=a.partiesHave&&a.partiesHave[l],m=Object.assign({name:p(e),role:s||"customer",group:"",addr:"",pin:"",state:"",gstin:"",phone:"",email:"",cdays:"",src:c("party/"+l)},f||{});return x&&(m.state=m.state||x.state||"",m.gstin=m.gstin||x.gstin||"",m._known=1),S[l]=m,x||h.parties.push(m),m}var O=a.from||"";if(!O){var L="";if(["sales","purchases","money"].forEach(function(e){t[e].forEach(function(s){var f=F(s.date);f&&(!L||f<L)&&(L=f)})}),L){var ge=+L.slice(0,4);+L.slice(5,7)<4&&ge--,O=ge+"-04-01"}t.openings.forEach(function(e){var s=F(e.date);s&&(!O||s<O)&&(O=s)})}O||(O=new Date().toISOString().slice(0,10)),t.parties.forEach(function(e){if(!e.name)return v(e,"Name is empty.");var s=g(e.type),f=/both/.test(s)?"both":/suppl|credit|vendor|^s$/.test(s)?"supplier":"customer",l=p(e.gstin).toUpperCase().replace(/\s+/g,"");l&&!/^\d{2}[A-Z0-9]{13}$/.test(l)&&(v(e,'GSTIN "'+e.gstin+'" is not 15 characters: kept out.'),l="");var x=p(e.group),m="";x&&(m="gti-"+g(n+" "+x).replace(/[^a-z0-9]+/g,"-"),B[m]||(B[m]=1,h.groups.push({id:m,name:x,under:f==="supplier"?"creditors":"debtors",src:c("grp/"+m)})));var w=re(e.name,f,{group:m||(f==="supplier"?"creditors":"debtors"),addr:[p(e.addr),p(e.city)].filter(Boolean).join(", "),pin:p(e.pin),state:ae(e.state,l),gstin:l,phone:p(e.phone),email:p(e.email),cdays:P(e.cdays)||"",climit:P(e.climit)||""}),C=te(e.obal);if(C.v){if(ke[g(e.name)])return v(e,e.name+" is on the Parties sheet twice: the opening balance is taken once.");ke[g(e.name)]=1;var E=g(e.odrcr)==="cr"||C.side==="cr"?"cr":g(e.odrcr)==="dr"||C.side==="dr"?"dr":f==="supplier"?"cr":"dr";C.v<0&&(E=E==="dr"?"cr":"dr"),a.noOpening||(b({type:"ob",date:O,side:E==="dr"?"recv":"pay",amount:T(Math.abs(C.v)),buyer:{name:w.name},no:"",total:T(Math.abs(C.v)),src:c("ob/party/"+g(e.name))}),q("ob:"+(E==="dr"?"dr":"cr"),Math.abs(C.v)))}});var j={};t.items.forEach(function(e){if(!e.name)return v(e,"Item name is empty.");var s=g(e.name);if(!j[s]){var f=ie(e.gst);e.gst&&_.indexOf(f)<0&&v(e,"GST % "+e.gst+" is not a GST rate.");var l={desc:p(e.name),hsn:p(e.hsn).replace(/\s+/g,""),unit:p(e.unit),gst:f,rate:P(e.rate)||"",kind:/serv/i.test(e.kind)?"service":"goods",src:c("item/"+s)};P(e.prate)&&(l.prate=P(e.prate)),j[s]=l,h.items.push(l)}});function He(e,s){var f=g(e);if(!(!f||j[f])){var l={desc:p(e),hsn:s.hsn||"",unit:s.unit||"",gst:s.gst||0,rate:"",kind:/^99/.test(s.hsn||"")?"service":"goods",src:c("item/"+f)};j[f]=l,h.items.push(l)}}if(!a.noOpening){var se=t.items.filter(function(e){return P(e.oqty)}).map(function(e){return{desc:p(e.name),unit:p(e.unit),qty:P(e.oqty),rate:P(e.orate)||P(e.prate)||0}});se.length&&(b({type:"stk",kind:"open",no:"OPEN/IMPORT",date:O,gd:"",note:"Opening stock (imported)",lines:se,src:c("ob/stock")}),q("stock",se.reduce(function(e,s){return e+s.qty*s.rate},0)))}var be={};function ve(e){var s=g(e);return s?(be[s]||(be[s]=1,h.banks.push({k:"bank:"+s,name:p(e),src:c("bank/"+s)})),"bank:"+s):""}if(!a.noOpening){var $=[];if(t.openings.forEach(function(e){var s=te(e.amt);if(s.v){var f=g(e.drcr)==="cr"||s.side==="cr"?"cr":g(e.drcr)==="dr"||s.side==="dr"?"dr":"";if(!f)return v(e,"Write Dr or Cr for "+(e.acct||"this account")+".");s.v<0&&(f=f==="dr"?"cr":"dr");var l=T(Math.abs(s.v)),x=g(e.type),m=p(e.acct),w="ob/acct/"+g(m);if(q("ob:"+f,l),/cash/.test(x))return b({type:"ob",date:O,side:"cash",amount:f==="dr"?l:-l,buyer:{name:""},no:"",total:l,src:c(w)});if(/bank|od|overdraft|cc/.test(x)&&!/loan/.test(x))return b({type:"ob",date:O,side:"bank",bacct:ve(m),amount:f==="dr"?l:-l,buyer:{name:""},no:"",total:l,src:c(w)});if(/customer|debtor/.test(x)||/supplier|creditor/.test(x)){var C=re(m,/suppl|credit/.test(x)?"supplier":"customer");return b({type:"ob",date:O,side:f==="dr"?"recv":"pay",amount:l,buyer:{name:C.name},no:"",total:l,src:c(w)})}var E=/capital|reserve|drawing|proprietor|partner/.test(x)?"cap:":/loan given|advance given|given/.test(x)?"given:":/loan|borrow|od/.test(x)?"loan:":/fixed|asset.*fix|machine|furniture|vehicle|building/.test(x)?"fa:":/liab|payable|provision|duty|tax/.test(x)?"ocl:":/expense/.test(x)?"exp:":/income/.test(x)?"inc:":"oca:";$.push({a:E+g(m),dr:f==="dr"?l:0,cr:f==="cr"?l:0})}}),$.length){var V=$.reduce(function(e,s){return T(e+s.dr-s.cr)},0);V&&$.push({a:"opening",dr:V<0?-V:0,cr:V>0?V:0}),b({type:"jv",no:"OP",date:O,lines:$,narr:"Opening balances (imported)",src:c("ob/accounts")})}}function we(e,s){var f=[],l=null;e.forEach(function(m){var w=p(m.no),C=w?g(w)+"|"+g(m.party||l&&l.party):"";if(!w&&l){l.lines.push(m);return}if(l&&C===l.k&&(!m.date||F(m.date)===l.date)){l.lines.push(m);return}l={k:C,no:w,date:F(m.date),party:p(m.party),head:m,lines:[m]},f.push(l)});var x={};f.forEach(function(m){var w=m.head;if(!m.no)return v(w,"Bill no is empty.");if(!m.date)return v(w,'Date "'+(w.date||"")+'" is not a date (use 25-04-2026).');var C=g(w.kind),E=!s&&/credit|return/.test(C),D=s&&/debit|return/.test(C),K=!s&&/supply/.test(C),Q=m.party||(s?"":"Cash sale");if(!Q)return v(w,"Supplier is empty.");var W=re(Q,s?"supplier":"customer",{gstin:p(w.gstin).toUpperCase(),state:ae("",w.gstin)}),ce=ae(w.pos)||W.state||i,ue=[];if(m.lines.forEach(function(A){if(!(!p(A.item)&&!P(A.rate))){var Ce=ie(A.gst);A.gst&&_.indexOf(Ce)<0&&v(A,"GST % "+A.gst+" is not a GST rate.");var de=p(A.qty)===""?1:P(A.qty);(E||D)&&(de=Math.abs(de));var R={desc:p(A.item)||"Item",hsn:p(A.hsn).replace(/\s+/g,""),qty:de,unit:p(A.unit),rate:P(A.rate),disc:P(A.disc)||"",gst:K?0:Ce};!R.hsn&&j[g(R.desc)]&&(R.hsn=j[g(R.desc)].hsn),!R.unit&&j[g(R.desc)]&&(R.unit=j[g(R.desc)].unit),ue.push(R),He(R.desc,R)}}),!ue.length)return v(w,"This bill has no item lines with a rate.");var Se=(s?"p|":"s|")+g(W.name)+"|"+g(m.no)+"|"+m.date;if(x[Se]){v(w,"Bill "+m.no+" appears twice; the second is left out.");return}x[Se]=1;var Ue=(s?"pur/":"sale/")+g(W.name)+"/"+g(m.no)+"/"+m.date,N={no:m.no,date:m.date,notes:p(w.narr),items:ue,charges:[],buyer:{name:W.name,state:W.state||ce,gstin:W.gstin},src:c(Ue)};!s&&!E?Object.assign(N,{type:"invoice",kind:K?"supply":"tax",pos:ce,status:"unpaid",withGst:!K,comp:!0,copies:1,paper:"a4",design:"classic"}):s?D?Object.assign(N,{type:"note",kind:"debit",side:"purchase",reason:"ret",orig:p(w.against)}):Object.assign(N,{type:"pbill",kind:"bill",noGst:!1,vno:p(w.vno),bdate:m.date}):Object.assign(N,{type:"note",kind:"credit",side:"sale",reason:"ret",orig:p(w.against),pos:ce});var qe=u?u(Object.assign({},N,{total:null})).total:0,X=P(w.total);if((E||D)&&(X=Math.abs(X)),X){var Te=T(X-qe);u&&Math.abs(Te)>1&&y.push({w:"billgap",id:m.no,amt:Te,sheet:w._s,row:w._r}),N.total=X}else N.total=qe||null;q(s?D?"pret":"pur":E?"sret":"sale",N.total||0),b(N)})}we(t.sales,!1),we(t.purchases,!0);var xe={};return t.money.forEach(function(e){var s=F(e.date);if(!s)return v(e,'Date "'+(e.date||"")+'" is not a date.');var f=P(e.amt);if(!f)return v(e,"Amount is empty.");var l=/^(r|rec|in|receipt|received|receive|inbound|cr)/i.test(p(e.dir))?"in":/^(p|pay|out|payment|paid|outbound|dr)/i.test(p(e.dir))?"out":"";if(!l)return v(e,"Write Received or Paid.");f<0&&(f=-f,l=l==="in"?"out":"in");var x=g(e.mode),m=/upi|gpay|phonepe|paytm/.test(x)?"upi":/cheque|chq|check/.test(x)?"cheque":/card/.test(x)?"card":/bank|neft|rtgs|imps|transfer|online|dd/.test(x)||p(e.bank)?"bank":"cash",w=s+"|"+l+"|"+g(e.party||e.acct)+"|"+f+"|"+g(e.ref),C=xe[w]=(xe[w]||0)+1,E="money/"+w+"|"+C,D={date:s,mode:m,ref:p(e.ref),paper:"a4",design:"classic",copies:1,src:c(E)};if(m!=="cash"){var K=p(e.bank)?ve(e.bank):"";K&&(D.bacct=K)}if(p(e.party)){var Q=re(e.party,l==="in"?"customer":"supplier");l==="in"?Object.assign(D,{type:"receipt",kind:"pay",no:p(e.ref)||"",buyer:{name:Q.name},amount:T(f),tds:"",disc:0,against:p(e.against),purpose:p(e.narr),alloc:[],total:T(f)}):Object.assign(D,{type:"voucher",forBill:!0,no:p(e.ref)||"",buyer:{name:Q.name},lines:[{desc:p(e.narr)||"Payment"+(e.against?" against bill "+p(e.against):""),head:"Supplier payment",amt:T(f)}],total:T(f),tdsRate:""})}else if(p(e.acct))l==="in"?Object.assign(D,{type:"oinc",no:p(e.ref)||"",head:p(e.acct),amount:T(f),tds:"",notes:p(e.narr),total:T(f)}):Object.assign(D,{type:"voucher",forBill:!1,no:p(e.ref)||"",buyer:{name:""},lines:[{desc:p(e.narr)||p(e.acct),head:p(e.acct),amt:T(f)}],total:T(f),tdsRate:""});else return v(e,"Write the Party, or the Account for money not from a party.");q(l==="in"?"in":"out",f),b(D)}),h.from=O,h.docs.sort(function(e,s){return e.date<s.date?-1:e.date>s.date?1:0}),h}function De(t,a,o){var n=t.sums,r={};function i(c,b){r[c]=T((r[c]||0)+b)}t.docs.forEach(function(c){if(!(c.type==="ob"||c.type==="stk"||c.no==="OP")){var b=a(c),v=0,q=0;b.forEach(function(S){var B=(+S.dr||0)-(+S.cr||0);/^p:/.test(S.a)&&(v+=B),/^(cash|bank)(:|$)/.test(S.a)&&(q+=B)}),c.type==="invoice"?i("sale",v):c.type==="note"&&c.kind==="credit"?i("sret",-v):c.type==="pbill"?i("pur",-v):c.type==="note"?i("pret",v):c.type==="receipt"||c.type==="oinc"?i("in",q):c.type==="voucher"&&i("out",-q)}});var d={sale:"Sales bills",sret:"Sale returns (credit notes)",pur:"Purchase bills",pret:"Purchase returns (debit notes)",in:"Money received",out:"Money paid"},u=[];Object.keys(d).forEach(function(c){var b=T(n[c]||0),v=T(r[c]||0);!b&&!v||u.push({k:c,name:d[c],file:b,nsbiz:v,diff:T(v-b)})});var y=T((n["ob:dr"]||0)+(n.stock||0)),k=T(n["ob:cr"]||0),h=o?T(Object.keys(o).reduce(function(c,b){return c+o[b]},0)):0;return{rows:u,bad:u.filter(function(c){return Math.abs(c.diff)>.01}).length,openings:{dr:y,cr:k,gap:T(y-k)},balanced:Math.abs(h)<.01,gaps:t.warn.filter(function(c){return c.w==="billgap"}).length}}function Re(t){return t&&t.k&&!M[t.k]&&(M[t.k]=t,ne[t.k]=ne[t.k]||/(?!)/),M[t&&t.k]}function Me(t,a,o,n){var r=M[t];if(!r)return null;for(var i=null,d=0;d<Math.min(o.length,15);d++){var u=o[d]||[],y=z(u);if(n&&y&&n[y]&&n[y].kind===t)return{kind:t,row:d,map:n[y].map,sig:y,heads:u,remembered:!0};var k={},h=0,c=0;u.forEach(function(v,q){var S=J(t,v);S&&!(S in k)&&(k[S]=q,h++,r.cols.some(function(B){return B.k===S&&B.need})&&c++)});var b=h+c*2;h>=2&&(!i||b>i.score)&&(i={kind:t,row:d,map:k,sig:y,heads:u,score:b})}return i}var U={};U.tds={k:"tds",name:"TDS payments",w:"Payments on which TDS is (or may be) due. One row per payment or credit.",cols:[{k:"party",h:"Party name",need:1,w:"Name of the payee (deductee)",ex:"Sharma Builders",a:["party","name","payee","payee name","deductee","deductee name","name of deductee","name of the deductee","vendor","vendor name","supplier","supplier name","ledger","ledger name","particulars","account","account name"]},{k:"pan",h:"PAN",w:"10 characters",ex:"ABCPS1234K",a:["pan no","pan number","pan of deductee","deductee pan","pan of the deductee","party pan","payee pan","permanent account number"]},{k:"sec",h:"Section",need:1,w:"Old (194C) or new (393(1) Sl. 6(i)) section, the 4-digit code (1024), or a word (contractor, rent)",ex:"194C",a:["tds section","section code","nature","nature of payment","tds nature","tds nature of payment","tds head","type of payment","payment for","tds ledger","sec"]},{k:"dtype",h:"Deductee type",w:"Individual, HUF, Firm, Company... (empty = from the PAN)",ex:"Individual",a:["type","payee type","deductee status","status","party type","deductee category"]},{k:"date",h:"Date of payment or credit",need:1,w:"Bill booked or paid, whichever was first",ex:"15-05-2026",a:["date","payment date","date of payment","credit date","date of credit","voucher date","bill date","invoice date","transaction date","vch date","entry date","posting date","doc date","date of payment/credit","date of payment or credit (dd/mm/yyyy)"]},{k:"amt",h:"Amount paid or credited",need:1,w:"Rupees, without GST",ex:"75000",a:["amount","amount paid","amount credited","gross amount","taxable value","taxable amount","bill amount","base amount","amount paid/credited","amount of payment","payment amount","value"]},{k:"tds",h:"TDS deducted",w:"What you deducted (empty = not known)",ex:"750",a:["tds","tds amount","tds amt","tax deducted","amount of tds","tds deducted amount","total tax deducted","tds rs"]},{k:"rate",h:"TDS rate %",w:"The rate you used, if any",ex:"1",a:["rate","tds rate","tds %","rate %","rate of tds","rate at which tax deducted"]},{k:"ded",h:"Date of deduction",w:"Empty = same as the payment date",ex:"15-05-2026",a:["deduction date","tds date","date of tds","date of deduction (dd/mm/yyyy)"]},{k:"bsr",h:"BSR code",w:"7 digits on the challan",ex:"0510308",a:["bsr","bsr code of bank","bank bsr code"]},{k:"chsr",h:"Challan serial no",w:"5 digits on the challan",ex:"00123",a:["challan no","challan serial","challan number","challan serial number","cin serial","serial no"]},{k:"chdate",h:"Challan date",w:"Date the TDS was paid to the Government",ex:"05-06-2026",a:["date of deposit","deposit date","paid on","tds paid on","date paid","challan deposit date","date of challan"]},{k:"ldc",h:"Lower deduction certificate",w:"Certificate number, if the payee gave one",ex:"",a:["ldc","ldc no","certificate no","certificate number","lower deduction certificate no"]},{k:"ref",h:"Bill or voucher no",w:"",ex:"SB/21",a:["bill no","invoice no","voucher no","vch no","ref","reference","ref no","doc no"]}]},U.stock={k:"stock",name:"Stock movements",w:"One row per goods in or out: item, date, quantity in / out (or one + / - quantity), rate.",cols:[{k:"item",h:"Item name",need:1,w:"Stock item",ex:"Paracetamol 500 Tab",a:["item","item name","stock item","stock item name","name of item","product","product name","item description","description","description of goods","goods","medicine","medicine name","article","sku","material","material name"]},{k:"date",h:"Date",need:1,w:"Date of the bill or entry",ex:"12-05-2026",a:["date","vch date","voucher date","bill date","invoice date","trans date","transaction date","entry date","doc date","txn date","tran date","dated"]},{k:"vtype",h:"Type",w:"Purchase, Sales, Opening, Sales return, Damage...",ex:"Purchase",a:["vch type","voucher type","type","vtype","transaction type","trans type","entry type","doc type","nature","movement","txn type","tran type","particular","remarks"]},{k:"vno",h:"Voucher no",ex:"P-101",a:["vch no","vch no.","voucher no","voucher number","bill no","invoice no","doc no","ref no","reference"]},{k:"party",h:"Party",w:"Supplier or customer",ex:"Sharma Traders",a:["particulars","party","party name","account","account name","supplier","customer","supplier / customer","ledger"]},{k:"inq",h:"Quantity in",w:"Goods received",ex:"300",a:["in","in qty","qty in","inward","inwards","inward qty","inwards qty","inward quantity","inwards quantity","receipt","receipts","receipt qty","received","received qty","purchase qty","stock in","qty received"]},{k:"inval",h:"Value in",ex:"3720",a:["inward value","inwards value","in value","receipt value","purchase value","value in"]},{k:"outq",h:"Quantity out",w:"Goods sold or issued",ex:"180",a:["out","out qty","qty out","outward","outwards","outward qty","outwards qty","outward quantity","outwards quantity","issue","issues","issued","issue qty","sold","sold qty","sale qty","sales qty","stock out","qty issued"]},{k:"outval",h:"Value out",ex:"3240",a:["outward value","outwards value","out value","issue value","sale value","sales value","value out"]},{k:"qty",h:"Quantity (+ in / - out)",w:"One column: plus for goods in, minus for goods out",ex:"-55",a:["qty","quantity","qnty","nos","billed qty","actual qty","qty (+/-)","net qty"]},{k:"rate",h:"Rate",w:"Cost per unit for goods in (selling rate for goods out)",ex:"12.40",a:["rate","cost","cost price","purchase rate","unit cost","rate per unit","price","unit price","ptr","purchase price","landing cost","landed cost"]},{k:"unit",h:"Unit",ex:"Pcs",a:["unit","uom","units","per","unit of measure"]},{k:"batch",h:"Batch",ex:"PC2611",a:["batch","batch no","batch no.","batch number","lot","lot no","batch/lot"]},{k:"exp",h:"Expiry",w:"Month and year (03/2027) or a date",ex:"03/2027",a:["expiry","exp","exp date","expiry date","exp. date","expiry dt","best before","use before","exp dt"]},{k:"sale",h:"Selling price",w:"For the lower of cost and net realisable value (AS 2)",ex:"20",a:["selling price","sale price","sales price","mrp","sale rate","selling rate","market price","nrv","net realisable value","net realizable value","retail price","list price"]}]},U.stocksum={k:"stocksum",name:"Stock summary",w:"One row per item: closing quantity and its rate or value.",cols:[{k:"item",h:"Item name",need:1,ex:"Wall Putty 20 kg",a:U.stock.cols[0].a.concat(["particulars","name"])},{k:"close",h:"Closing quantity",need:1,ex:"35",a:["closing quantity","closing qty","closing balance quantity","closing stock","closing stock qty","stock","stock qty","balance","balance qty","qty","quantity","in hand","qty in hand","stock in hand","current stock","cl qty","cl. qty"]},{k:"rate",h:"Rate",ex:"640",a:["closing rate","closing balance rate","rate","cost","cost price","purchase rate","unit cost","avg rate","average rate","avg cost","price"]},{k:"cval",h:"Closing value",ex:"22400",a:["closing value","closing balance value","value","stock value","amount","closing amount","cl value","cl. value","total value"]},{k:"unit",h:"Unit",ex:"Bag",a:["unit","uom","units","per"]},{k:"batch",h:"Batch",ex:"",a:["batch","batch no","batch no.","lot","lot no"]},{k:"exp",h:"Expiry",ex:"",a:["expiry","exp","exp date","expiry date"]},{k:"sale",h:"Selling price",ex:"600",a:["selling price","sale price","mrp","sale rate","selling rate","market price","nrv","net realisable value","net realizable value"]}]},U.notice={k:"notice",name:"Mismatch list",w:"One row per difference: what differs, the party or bill, the two figures or the difference, and your reason.",cols:[{k:"point",h:"Point no",w:"The point of the notice this row answers (1, 2, 3...)",ex:"1",a:["point","para","para no","notice point","point of notice","discrepancy no","item no","sr no","sl no","s no","serial no"]},{k:"topic",h:"Discrepancy",w:"What differs (empty = the sheet name)",ex:"ITC in GSTR-3B more than GSTR-2B",a:["issue","mismatch","mismatch type","type of mismatch","what differs","nature of difference","nature","category","status","result","remark","head","table","section","particulars of difference","difference type"]},{k:"party",h:"Party",w:"Supplier or customer",ex:"Sample Steel Traders",a:["supplier","supplier name","customer","customer name","party name","name","trade name","legal name","trade/legal name","name of supplier","recipient","recipient name","buyer","seller","vendor","ledger","particulars"]},{k:"gstin",h:"GSTIN",w:"",ex:"03AAFCS5678L1Z5",a:["gstin of supplier","supplier gstin","gstin/uin","gstin of recipient","customer gstin","party gstin","ctin","gstin/uin of recipient","gst no"]},{k:"no",h:"Bill no",w:"Invoice or note number",ex:"SST/115",a:["bill no.","invoice no","invoice number","inv no","doc no","document no","document number","note no","voucher no","vch no","bill no (your books)","your bill no","no","invoice no (books)","number"]},{k:"date",h:"Date",w:"",ex:"18-04-2026",a:["bill date","invoice date","doc date","document date","date (your bill)","date (books)","vch date","month","period","tax period","return period"]},{k:"txa",h:"Taxable (your bill)",w:"Taxable value as per your books",ex:"22000",a:["taxable value (books)","taxable as per books","books taxable","taxable (books)","taxable value as per books","taxable (gstr-1)","taxable as per gstr-1"]},{k:"txb",h:"Taxable (2B)",w:"Taxable value as per the other side",ex:"22000",a:["taxable value (2b)","taxable as per 2b","taxable (gstr-2b)","taxable (portal)","taxable as per notice","taxable (gstr-3b)","taxable (e-invoice)"]},{k:"taxa",h:"Tax (your bill)",w:"Tax as per your books or your return",ex:"3960",a:["tax (books)","tax as per books","books tax","tax (gstr-1)","tax as per gstr-1","gstr-1 tax","as per books","as per our books","as per return","as per gstr-3b","gstr-3b","tax (gstr-3b)","claimed","itc claimed","itc as per books","itc in gstr-3b","books","our figure","amount (books)"]},{k:"taxb",h:"Tax (2B)",w:"Tax as per GSTR-2B, the portal or the notice",ex:"0",a:["tax (gstr-2b)","tax as per 2b","tax (portal)","tax (e-invoice)","as per notice","as per department","as per gstr-2b","gstr-2b","as per gstr-1","gstr-1","itc as per 2b","itc in gstr-2b","portal","department figure","amount (notice)","as per portal"]},{k:"tax1",h:"Tax",w:"One tax figure, when the sheet lists bills found on one side only",ex:"2700",a:["tax amount","total tax","gst","gst amount","total gst","itc amount","tax rs","tax (rs)"]},{k:"txv1",h:"Taxable value",w:"One taxable value, when there is no tax column",ex:"15000",a:["taxable","taxable amount","taxable value (rs)","value","invoice value","total value","bill amount","invoice amount"]},{k:"diff",h:"Difference",w:"Rupees; empty = worked out from the two figures",ex:"3960",a:["gap","difference amount","diff","excess","short","excess/short","variance","mismatch amount","difference (rs)","tax difference","amount","amount of difference"]},{k:"reason",h:"Reason",w:"Your explanation for this row",ex:"Supplier reported it in May 2026",a:["reply","explanation","remarks","our reply","reason for difference","justification","comments","comment","notes"]},{k:"proof",h:"Proof attached",w:"Documents you will attach",ex:"Invoice copy, e-way bill",a:["proof","documents","document","evidence","annexure","supporting documents","attachment","attachments","enclosure","enclosures"]}]};function oe(t,a){var o=G(a);if(!o)return"";t&&!Array.isArray(t)&&(t=t.cols||[]);var n="";return t.some(function(r){return G(r.h)===o||(r.a||[]).some(function(i){return G(i)===o})?(n=r.k,!0):!1}),n}function Ne(t,a,o){var n=U[t];if(!n)return null;for(var r=null,i=0;i<Math.min((a||[]).length,15);i++){var d=a[i]||[],u=z(d);if(o&&u&&o[u]&&o[u].map){r={row:i,map:o[u].map,sig:u,heads:d,remembered:!0,score:1e9};break}var y={},k=0,h=0;d.forEach(function(b,v){var q=oe(n.cols,b);q&&!(q in y)&&(y[q]=v,k++,n.cols.some(function(S){return S.k===q&&S.need})&&h++)});var c=k+h*2;k>=2&&(!r||c>r.score)&&(r={row:i,map:y,sig:u,heads:d,score:c})}return r&&(r.missing=n.cols.filter(function(b){return b.need&&!(b.k in r.map)}).map(function(b){return b.k})),r}function ye(t,a,o,n){for(var r=null,i=0;i<Math.min(o.length,15);i++){var d=o[i]||[],u=z(d);if(n&&u&&n[u]&&t.some(function(y){return y.k===n[u].kind}))return{kind:n[u].kind,row:i,map:n[u].map,sig:u,heads:d,remembered:!0};t.forEach(function(y){var k={},h=0,c=0;d.forEach(function(v,q){var S=oe(y,v);S&&!(S in k)&&(k[S]=q,h++,y.cols.some(function(B){return B.k===S&&B.need})&&c++)});var b=h+c*2+(y.words&&y.words.test(g(a))?3:0)+(g(a)===g(y.name)?10:0);h>=2&&(!r||b>r.score)&&(r={kind:y.k,row:i,map:k,sig:u,heads:d,score:b})})}return r}function Ie(t,a,o){o=o||{};var n={found:[],probs:[]};return a.forEach(function(r){n[r.k]=[]}),(t||[]).forEach(function(r){if(g(r.name)!=="how to fill"){var i=o.force&&o.force[r.name]||ye(a,r.name,r.rows||[],o.layouts);if(!i){(r.rows||[]).length>1&&n.found.push({name:r.name,kind:"",rows:r.rows.length,heads:(r.rows[0]||[]).slice(0,30)});return}var d=a.filter(function(k){return k.k===i.kind})[0],u=ee(r.rows,i),y=d.cols.filter(function(k){return k.need&&!(k.k in i.map)}).map(function(k){return k.h});if(n.found.push({name:r.name,kind:i.kind,rows:u.length,map:i.map,sig:i.sig,heads:i.heads,headRow:i.row,remembered:!!i.remembered,missing:y}),y.length&&u.length){n.probs.push({sheet:r.name,row:i.row+1,msg:"No column for "+y.join(", ")+": choose it with Columns."});return}u.forEach(function(k){k._s=r.name,n[i.kind].push(k)})}}),n}function je(t,a){for(var o=null,n=0;n<Math.min((t||[]).length,15);n++){var r=t[n]||[],i={},d=0,u=0;r.forEach(function(y,k){var h=G(y);h&&a.some(function(c){return c.k in i?!1:G(c.h)===h||(c.a||[]).some(function(b){return G(b)===h})?(i[c.k]=k,d++,c.need&&u++,!0):!1})}),u&&(!o||d+u*2>o.score)&&(o={row:n,map:i,heads:r,score:d+u*2})}return o}var I={SHEETS:Y,template:Oe,layout:me,sig:z,read:Ge,plan:Be,check:De,date:F,amt:te,stateCode:ae,fieldOf:J,addSet:Re,match:Me,objects:ee,hk:G,SETS:U,pick:Ne,fieldIn:oe,layoutAs:ye,readAs:Ie,EXTRA:Z,layoutOf:le,matchCols:je};I.EXTRA=Z,I.layoutOf=le,I.objects=ee,I.num=P,I.rate=ie,I.RATES=_,typeof module<"u"&&module.exports?module.exports=I:Pe.NSTpl=I})(typeof window<"u"?window:this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* auditcore.js */
try{/* Audit and accounts kit (audit.niveshsahayak.in): pure calculations, no screen. Used by audit.js and node scripts/test_audit_kit.js.
   - Companies Act 2013 Schedule II depreciation: straight line or written down value over the useful life, by days used in the year,
     never below the residual value (Schedule II Part A: residual value normally not more than 5% of cost).
   - Income-tax depreciation by block of assets (Income-tax Act 2025, old section 32): rate on the written down value of the block;
     half the rate on additions put to use for less than 180 days in the year. Rates are typed by the user (Appendix of the Income-tax Rules).
   - Deferred tax on the difference between book and tax written down values (AS 22).
   - Cash flow statement, indirect method (AS 3), and the Schedule III ratios with the change over the previous year. */
(function (root) {
  'use strict';
  function n(v) { var x = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return isFinite(x) ? x : 0; }
  function r2(x) { return Math.round((+x + Number.EPSILON) * 100) / 100; }
  function d(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null; }
  var DAY = 864e5;
  function fyOf(t) { var x = new Date(t), y = x.getUTCFullYear(); return x.getUTCMonth() >= 3 ? y : y - 1; }
  function fyStart(y) { return Date.UTC(y, 3, 1); }
  function fyEnd(y) { return Date.UTC(y + 1, 2, 31); }
  function days(a, b) { return Math.max(0, Math.round((b - a) / DAY) + 1); }

  /* Schedule II, Part C: the common classes (years of useful life). The full schedule has more; "other" lets the user type the life. */
  var CLASSES = [
    ['bfac', 'Factory buildings', 30], ['brcc', 'Buildings other than factory, RCC frame structure', 60], ['bother', 'Buildings other than factory, not RCC frame', 30],
    ['fence', 'Fences, wells, tube wells', 5], ['temp', 'Temporary structures', 3], ['pm', 'Plant and machinery (general, not continuous process)', 15],
    ['pmcp', 'Continuous process plant', 25], ['furn', 'Furniture and fittings (general)', 10], ['furnh', 'Furniture and fittings used in hotels, restaurants, schools, cinemas', 8],
    ['office', 'Office equipment', 5], ['comp', 'Computers: end-user devices (desktops, laptops)', 3], ['server', 'Computers: servers and networks', 6],
    ['elec', 'Electrical installations and equipment', 10], ['lab', 'Laboratory equipment (general)', 10], ['bike', 'Motor cycles, scooters, mopeds', 10],
    ['car', 'Motor cars (not used in a hire business), other vehicles', 8], ['hire', 'Motor buses, lorries, cars and taxis used in a business of running them on hire', 6],
    ['other', 'Other (type the useful life)', 0]
  ];
  var LIFE = {}; CLASSES.forEach(function (c) { LIFE[c[0]] = c[2]; });
  /* Income-tax Rules 2026, Appendix I (see rule 25), 'Table of rates at which depreciation is admissible', as published on
     incometaxindia.gov.in (page uploaded 5 May 2026, read 27 Nov 2026). The common blocks; the user may still type another rate. */
  var BLOCKS = [
    ['res', 'Buildings mainly residential (not hotels or boarding houses)', 5], ['bld', 'Other buildings (including roads, bridges, wells, tube wells)', 10],
    ['temp', 'Purely temporary erections such as wooden structures', 40], ['furn', 'Furniture and fittings, including electrical fittings', 10],
    ['pm', 'Machinery and plant (general)', 15], ['car', 'Motor cars, not used in a business of running them on hire', 15],
    ['hire', 'Motor buses, lorries and taxis used in a business of running them on hire', 30], ['comp', 'Computers including computer software', 40],
    ['mould', 'Moulds used in rubber and plastic goods factories', 30], ['green', 'Devices listed at 40% (energy saving, renewable energy, pollution control, life saving medical)', 40],
    ['ship', 'Ships and vessels', 20], ['intang', 'Know-how, patents, copyrights, trademarks, licences, franchises', 25]
  ];
  var BRATE = {}; BLOCKS.forEach(function (b) { BRATE[b[0]] = b[2]; });
  var CLASS_BLOCK = { bfac: 'bld', brcc: 'bld', bother: 'bld', fence: 'bld', temp: 'temp', pm: 'pm', pmcp: 'pm', furn: 'furn', furnh: 'furn', office: 'pm', comp: 'comp', server: 'comp', elec: 'furn', lab: 'pm', bike: 'pm', car: 'car', hire: 'hire', other: 'pm' };

  /* one asset: {name, cls, life?, cost, date (put to use), res (residual %, default 5), method 'slm'|'wdv', saleDate, saleAmt, openWdv? (book WDV at the start of the year, for registers brought in)} */
  function bookDep(a, fy) {
    var cost = n(a.cost), life = n(a.life) || LIFE[a.cls] || 0, resPc = a.res === '' || a.res == null ? 5 : n(a.res), res = cost * resPc / 100;
    var put = d(a.date), sold = d(a.saleDate), S = fyStart(fy), E = fyEnd(fy);
    var out = { cost: cost, life: life, res: res, open: 0, add: 0, dep: 0, close: 0, sold: false, saleAmt: 0, gain: 0, rate: 0 };
    if (!cost || !life || put == null || put > E || (sold != null && sold < S)) { if (put != null && put <= E && sold != null && sold < S) out.gone = true; return out; }
    var wdvRate = 1 - Math.pow(res > 0 ? res / cost : 0.05, 1 / life);
    out.rate = a.method === 'wdv' ? wdvRate * 100 : (100 - resPc) / life;
    var y0 = fyOf(put), wdv = cost, used = 0;
    var typed = a.openWdv !== '' && a.openWdv != null && y0 < fy;
    if (typed) { wdv = n(a.openWdv); used = Math.max(0, (S - put) / (365.25 * DAY)); y0 = fy; }
    for (var y = y0; y <= fy; y++) {
      var from = Math.max(put, fyStart(y)), to = y === fy && sold != null && sold <= E ? sold : fyEnd(y);
      var part = days(from, to) / days(fyStart(y), fyEnd(y)), dep;
      if (y === fy) out.open = y === fyOf(put) && !typed ? 0 : wdv;
      if (a.method === 'wdv') dep = wdv * wdvRate * part;
      else dep = typed ? (wdv - res) / Math.max(0.5, life - used) * part : (cost - res) / life * part;
      dep = Math.max(0, Math.min(dep, wdv - res));
      if (y === fy) { out.add = y === fyOf(put) && !typed ? cost : 0; out.dep = dep; }
      wdv -= dep;
    }
    if (sold != null && sold <= E) { out.sold = true; out.saleAmt = n(a.saleAmt); out.gain = out.saleAmt - wdv; out.close = 0; out.wdvAtSale = wdv; }
    else out.close = wdv;
    return out;
  }

  /* tax depreciation, one block: {rate, open (WDV at the start), adds [{amt, date}], sales (money received for assets of the block sold)} */
  function taxBlock(b, fy) {
    var rate = n(b.rate) / 100, open = n(b.open), full = 0, half = 0, E = fyEnd(fy), S = fyStart(fy);
    (b.adds || []).forEach(function (x) { var t = d(x.date); if (t == null || t < S || t > E) return; if (days(t, E) >= 180) full += n(x.amt); else half += n(x.amt); });
    var sales = n(b.sales), base = open + full + half - sales, stcg = 0;
    if (base < 0) { stcg = -base; base = 0; }
    var fullBase = Math.max(0, base - half), halfBase = Math.min(half, base);
    var dep = fullBase * rate + halfBase * rate / 2;
    return { open: open, full: full, half: half, sales: sales, base: base, dep: dep, close: base - dep, stcg: stcg };
  }
  /* blocks from the assets: rate typed on each asset (tax rate %), additions = assets put to use in the year, sales = their sale money */
  function blocksFrom(assets, openings, fy) {
    var B = {}, S = fyStart(fy), E = fyEnd(fy);
    assets.forEach(function (a) {
      var r = String(n(a.taxRate)); if (!n(a.taxRate)) return;
      var b = B[r] = B[r] || { rate: r, open: n((openings || {})[r]), adds: [], sales: 0 };
      var t = d(a.date), s = d(a.saleDate);
      if (t != null && t >= S && t <= E) b.adds.push({ amt: n(a.cost), date: a.date });
      if (s != null && s >= S && s <= E) b.sales += n(a.saleAmt);
    });
    Object.keys(openings || {}).forEach(function (r) { if (!B[r] && n(openings[r])) B[r] = { rate: r, open: n(openings[r]), adds: [], sales: 0 }; });
    return Object.keys(B).sort(function (a, b) { return +a - +b; }).map(function (r) { var x = taxBlock(B[r], fy); x.rate = +r; return x; });
  }
  function register(assets, openings, fy, taxPc) {
    var rows = assets.map(function (a) { var x = bookDep(a, fy); x.a = a; return x; }).filter(function (x) { return !x.gone && (x.cost || x.a.name); });
    var T = { open: 0, add: 0, dep: 0, close: 0, saleAmt: 0, gain: 0 };
    rows.forEach(function (x) { T.open += x.open; T.add += x.add; T.dep += x.dep; T.close += x.close; if (x.sold) { T.saleAmt += x.saleAmt; T.gain += x.gain; } });
    var blocks = blocksFrom(assets, openings, fy), TB = { dep: 0, close: 0 };
    blocks.forEach(function (b) { TB.dep += b.dep; TB.close += b.close; });
    var diff = T.close - TB.close, rate = n(taxPc) / 100;
    return { rows: rows, T: T, blocks: blocks, TB: TB, diff: diff, deferred: diff * rate, kind: diff >= 0 ? 'dtl' : 'dta' };
  }

  /* cash flow statement, indirect method. c = {pbt, dep, intExp, intInc, divInc, gainFA (profit on sale of fixed assets), inv0, inv1, rec0, rec1, oca0, oca1,
     pay0, pay1, ocl0, ocl1, taxPaid, faBought, faSold, invBought, invSold, borrowIn, borrowOut, capitalIn, intPaid, divPaid, cash0, cash1} */
  var CFK = ['pbt', 'dep', 'intExp', 'intInc', 'divInc', 'gainFA', 'inv0', 'inv1', 'rec0', 'rec1', 'oca0', 'oca1', 'pay0', 'pay1', 'ocl0', 'ocl1', 'taxPaid', 'faBought', 'faSold', 'invBought', 'invSold', 'borrowIn', 'borrowOut', 'capitalIn', 'intPaid', 'divPaid', 'cash0', 'cash1'];
  function cashflow(c) {
    var v = {}; CFK.forEach(function (k) { v[k] = n((c || {})[k]); });
    var opBefore = v.pbt + v.dep + v.intExp - v.intInc - v.divInc - v.gainFA;
    var wc = -(v.inv1 - v.inv0) - (v.rec1 - v.rec0) - (v.oca1 - v.oca0) + (v.pay1 - v.pay0) + (v.ocl1 - v.ocl0);
    var A = opBefore + wc - v.taxPaid;
    var B = -v.faBought + v.faSold - v.invBought + v.invSold + v.intInc + v.divInc;
    var C = v.borrowIn - v.borrowOut + v.capitalIn - v.intPaid - v.divPaid;
    var net = A + B + C;
    return { opBefore: opBefore, wc: wc, A: A, B: B, C: C, net: net, expect: v.cash1 - v.cash0, gap: r2(net - (v.cash1 - v.cash0)) };
  }

  /* Schedule III (Division I) ratios, this year and last. y = {rev, cogs, purchases, pat, ebit, int, prin (loan principal repaid), dep, equity, debt, ca, cl, inv, rec, pay, invest, invIncome}.
     Averages use the opening (last year's) and closing figures when both are given. Change over 25% must be explained in the notes. */
  var RATIOS = [
    ['cr', 'Current ratio', 'Current assets / current liabilities'], ['de', 'Debt-equity ratio', 'Total debt / shareholders\' equity'],
    ['dscr', 'Debt service coverage ratio', 'Earnings available for debt service / (interest + principal repaid)'], ['roe', 'Return on equity (%)', 'Profit after tax / average equity'],
    ['itr', 'Inventory turnover (times)', 'Cost of goods sold / average inventory'], ['rtr', 'Trade receivables turnover (times)', 'Revenue / average trade receivables'],
    ['ptr', 'Trade payables turnover (times)', 'Purchases / average trade payables'], ['nct', 'Net capital turnover (times)', 'Revenue / working capital'],
    ['npr', 'Net profit ratio (%)', 'Profit after tax / revenue'], ['roce', 'Return on capital employed (%)', 'Earnings before interest and tax / capital employed'],
    ['roi', 'Return on investment (%)', 'Income from investments / average investments']
  ];
  function div(a, b) { return b ? a / b : null; }
  function avg(a, b, has) { return has ? (a + b) / 2 : b; }
  var RK = ['rev', 'cogs', 'purchases', 'pat', 'ebit', 'int', 'prin', 'dep', 'equity', 'debt', 'ca', 'cl', 'inv', 'rec', 'pay', 'invest', 'invIncome'];
  function ratios(cy, py) {
    var c = {}, p = {}, has = !!py;
    RK.forEach(function (k) { c[k] = n((cy || {})[k]); p[k] = n((py || {})[k]); });
    function one(x, o, hasO) {
      o = o || {}; var A = function (k) { return avg(n(o[k]), x[k] || 0, hasO); };
      return {
        cr: div(x.ca, x.cl), de: div(x.debt, x.equity), dscr: div(x.pat + x.dep + x.int, x.int + x.prin), roe: div(x.pat * 100, A('equity')),
        itr: div(x.cogs, A('inv')), rtr: div(x.rev, A('rec')), ptr: div(x.purchases, A('pay')), nct: div(x.rev, x.ca - x.cl),
        npr: div(x.pat * 100, x.rev), roce: div(x.ebit * 100, x.equity + x.debt), roi: div(x.invIncome * 100, A('invest'))
      };
    }
    var R = one(c, p, has), P = has ? one(p, null, false) : {};
    return RATIOS.map(function (r) { var a = R[r[0]], b = P[r[0]], ch = a != null && b != null && b !== 0 ? (a - b) * 100 / Math.abs(b) : null; return { k: r[0], name: r[1], formula: r[2], cy: a, py: b, ch: ch, explain: ch != null && Math.abs(ch) > 25 }; });
  }

  /* CARO 2020 (MCA order of 25 Feb 2020, applies from FY 2021-22): who it does not apply to. f = {type: 'public'|'private'|'opc'|'sec8'|'bank'|'insurance'|'small',
     holdSub (holding or subsidiary of a public company), capRes (paid-up capital + reserves at the balance sheet date), borrow (highest bank/FI borrowing in the year), rev (revenue)} in rupees */
  function caroApplies(f) {
    var t = f.type;
    if (t === 'bank' || t === 'insurance' || t === 'sec8' || t === 'opc' || t === 'small') return { applies: false, why: t };
    if (t === 'private' && !f.holdSub && n(f.capRes) <= 1e7 && n(f.borrow) <= 1e7 && n(f.rev) <= 1e8) return { applies: false, why: 'pvt' };
    return { applies: true, why: t === 'private' ? 'pvtover' : 'public' };
  }
  /* small company (Companies Act s.2(85) with Rule 2(1)(t), limits from 1 Dec 2025, G.S.R. 880(E)): paid-up capital up to Rs 10 crore and turnover up to Rs 100 crore;
     not a public company, holding or subsidiary company, section 8 company or company under a special Act */
  function isSmall(f) { return f.type === 'private' && !f.holdSub && !f.sec8 && n(f.paidUp) <= 1e8 && n(f.turnover) <= 1e9; }

  var API = { BLOCKS: BLOCKS, BRATE: BRATE, CLASS_BLOCK: CLASS_BLOCK, CFK: CFK, RK: RK, n: n, r2: r2, CLASSES: CLASSES, LIFE: LIFE, bookDep: bookDep, taxBlock: taxBlock, blocksFrom: blocksFrom, register: register, cashflow: cashflow, RATIOS: RATIOS, ratios: ratios, caroApplies: caroApplies, isSmall: isSmall, fyStart: fyStart, fyEnd: fyEnd };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.NSAudit = API;
})(this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tbcore.js */
try{/* NSTB: a trial balance from another program -> lines with Schedule III heads (byof2-final, 28 Nov 2026). Pure, no screen; runs on
   profit-loss.niveshsahayak.in (tbfiles.js) and in Node (scripts/test_tbfiles.js). Other sites may read a trial balance with it too.

   What it reads:
   - Any Excel / CSV sheet (sheets = [{ name, rows: [[cells]] }]): one row per ledger with the ledger name and Debit / Credit columns
     (or one balance column with Dr / Cr), optionally a Group column and last year's Debit / Credit (or balance). Headings are found
     anywhere in the first 25 rows, also over two rows ("Closing Balance" over "Debit | Credit", the way Tally and Busy export to Excel).
     Without a Group column, rows named like a Tally / Busy group ("Sundry Debtors", "Expenses (Indirect/Admn.)") are group headings:
     the ledgers under them take that group, and the heading's own total is left out when its ledgers (and sub-groups) add up to it.
   - Tally's Trial Balance report exported as XML (DSPACCNAME / DSPDISPNAME + DSPACCINFO / DSPCLDRAMTA, DSPCLCRAMTA; Tally writes debits
     as minus figures) and Tally masters XML (LEDGER with PARENT and CLOSINGBALANCE, read with NSTallyIn.collect).
   Each line: { i, name, group (as in the file), dr, cr (this year), pdr, pcr (last year), g (head), dx (direct expense, T format),
   why ('group' | 'name' | 'map' | ''), k (key for NSTF) }. Heads are plcore.js ORDER keys, plus 'cs' = closing stock (not part of the
   trial balance), 'skip' = left out; g '' = could not be placed (the user chooses once; place() takes the remembered choices).
   Facts: Schedule III to the Companies Act, 2013, Division I (as amended by MCA notification G.S.R. 207(E), 24 Mar 2021) for the
   heads; ICAI Guidance Note on Financial Statements of Non-corporate Entities (2023) for proprietors and firms. */
(function (G) {
  'use strict';
  function key(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' '); }
  function gk(s) { return key(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim(); }   /* "Loans (Liability)" -> "loans liability" */
  function hk(s) { return key(s).replace(/[^a-z0-9%]+/g, ''); }
  function r2(n) { return Math.round((+n + Number.EPSILON) * 100) / 100; }
  function t(s) { return String(s == null ? '' : s).trim(); }

  /* an amount cell: 1,23,456.00 | (2,000) | -500 | 1200 Dr | 1,200.00 Cr | ₹ 500 -> { v (signed: + Dr, - Cr when a side is written), side, ok } */
  function amount(c) {
    if (typeof c === 'number') return { v: isFinite(c) ? c : 0, side: '', ok: isFinite(c) };
    var s = t(c); if (!s) return { v: 0, side: '', ok: true };
    var side = /\bdr\.?\s*$/i.test(s) || /^dr\.?\b/i.test(s) ? 'dr' : /\bcr\.?\s*$/i.test(s) || /^cr\.?\b/i.test(s) ? 'cr' : '';
    var neg = /^\(.*\)$/.test(s.replace(/\s*(dr|cr)\.?\s*$/i, '')) || /^-/.test(s.replace(/^[^\d(-]*/, ''));
    var x = s.replace(/(dr|cr)\.?/gi, '').replace(/[₹,\s]|rs\.?|inr/gi, '').replace(/[()]/g, '').replace(/^-/, '');
    if (!/^\d*\.?\d+$/.test(x)) return { v: 0, side: '', ok: false };
    var v = parseFloat(x); if (neg) v = -v;
    if (side === 'cr') v = -Math.abs(v); else if (side === 'dr') v = Math.abs(v);
    return { v: v, side: side, ok: true };
  }

  /* a CSV text -> rows (quoted cells with commas, "" inside quotes, CRLF or LF; a ; or tab separated file when the first line says so) */
  function csvRows(text) {
    text = String(text || '').replace(/^﻿/, '');
    var first = text.split(/\r?\n/)[0] || '', nc = (first.match(/,/g) || []).length;
    var sep = (first.match(/\t/g) || []).length > nc ? '\t' : (first.match(/;/g) || []).length > nc ? ';' : ',';
    var rows = [], row = [], c = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; continue; }
      if (ch === '"') q = true;
      else if (ch === sep) { row.push(c); c = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(c); rows.push(row); row = []; c = ''; }
      else c += ch;
    }
    if (c || row.length) { row.push(c); rows.push(row); }
    return rows;
  }

  /* ---------- groups of Tally, Busy, Marg and plain trial balances -> heads ---------- */
  var GROUPS = {
    'capital account': 'cap', 'capital accounts': 'cap', 'capital': 'cap', 'share capital': 'cap', 'partners capital': 'cap', 'partners capital account': 'cap', 'proprietors capital': 'cap', 'owners capital': 'cap', 'owners funds': 'cap',
    'reserves and surplus': 'res', 'reserves': 'res', 'profit and loss a c': 'res', 'profit and loss account': 'res', 'profit loss a c': 'res', 'retained earnings': 'res',
    'loans liability': 'ltb', 'secured loans': 'ltb', 'unsecured loans': 'ltb', 'long term borrowings': 'ltb', 'term loans': 'ltb', 'loans': 'ltb', 'borrowings': 'ltb', 'non current liabilities': 'ltb',
    'bank od a c': 'stb', 'bank od': 'stb', 'bank od accounts': 'stb', 'bank occ a c': 'stb', 'bank cc a c': 'stb', 'cash credit': 'stb', 'short term borrowings': 'stb', 'bank overdraft': 'stb',
    'sundry creditors': 'tpay', 'trade payables': 'tpay', 'creditors': 'tpay', 'sundry creditors for goods': 'tpay', 'sundry creditors for expenses': 'tpay',
    'duties and taxes': 'tax', 'duties taxes': 'tax', 'gst': 'tax', 'taxes': 'tax',
    'provisions': 'ocl', 'current liabilities': 'ocl', 'other current liabilities': 'ocl', 'provisions expenses payable': 'ocl', 'expenses payable': 'ocl', 'outstanding expenses': 'ocl', 'liabilities': 'ocl', 'advance from customers': 'ocl', 'short term provisions': 'ocl',
    'fixed assets': 'ppe', 'property plant and equipment': 'ppe', 'tangible assets': 'ppe', 'intangible assets': 'ppe', 'capital work in progress': 'ppe',
    'investments': 'ninv', 'non current investments': 'ninv', 'current investments': 'ninv',
    'sundry debtors': 'trec', 'trade receivables': 'trec', 'debtors': 'trec',
    'cash in hand': 'cash', 'cash and bank balances': 'cash', 'cash and cash equivalents': 'cash', 'bank accounts': 'bank', 'bank account': 'bank', 'banks': 'bank',
    'current assets': 'oca', 'deposits asset': 'oca', 'loans and advances asset': 'oca', 'loans and advances': 'oca', 'other current assets': 'oca', 'advances': 'oca', 'misc expenses asset': 'oca', 'deposits': 'oca', 'short term loans and advances': 'oca', 'long term loans and advances': 'oca',
    'stock in hand': 'stock', 'inventories': 'stock', 'closing stock': 'stock',
    'sales accounts': 'rev', 'sales account': 'rev', 'sales': 'rev', 'sale': 'rev', 'revenue from operations': 'rev', 'income direct opr': 'rev',
    'purchase accounts': 'pur', 'purchase account': 'pur', 'purchases': 'pur', 'purchase': 'pur',
    'direct expenses': 'dexp', 'expenses direct mfg': 'dexp', 'direct expense': 'dexp', 'manufacturing expenses': 'dexp', 'factory expenses': 'dexp', 'trading expenses': 'dexp',
    'indirect expenses': 'iexp', 'expenses indirect admn': 'iexp', 'indirect expense': 'iexp', 'expenses': 'iexp', 'administrative expenses': 'iexp', 'selling expenses': 'iexp', 'office expenses': 'iexp', 'other expenses': 'iexp',
    'direct incomes': 'dinc', 'direct income': 'dinc', 'indirect incomes': 'iinc', 'indirect income': 'iinc', 'income indirect': 'iinc', 'other income': 'iinc',
    'suspense a c': 'ask', 'suspense': 'ask', 'branch divisions': 'ask', 'branch division': 'ask', 'difference in opening balances': 'ask'
  };
  /* names that are group headings in a sheet without a Group column (Tally and Busy primary and reserved groups) */
  var HEADINGS = ['capital account', 'reserves and surplus', 'loans liability', 'current liabilities', 'fixed assets', 'investments', 'current assets', 'branch divisions', 'suspense a c',
    'sales accounts', 'purchase accounts', 'direct incomes', 'indirect incomes', 'direct expenses', 'indirect expenses', 'misc expenses asset', 'bank accounts', 'bank od a c', 'cash in hand',
    'deposits asset', 'duties and taxes', 'loans and advances asset', 'provisions', 'secured loans', 'stock in hand', 'sundry creditors', 'sundry debtors', 'unsecured loans',
    'expenses direct mfg', 'expenses indirect admn', 'income direct opr', 'income indirect', 'provisions expenses payable', 'share capital', 'trade payables', 'trade receivables',
    'long term borrowings', 'short term borrowings', 'other current liabilities', 'property plant and equipment', 'other current assets', 'short term loans and advances', 'revenue from operations', 'other income'];
  var ISHEAD = {}; HEADINGS.forEach(function (h) { ISHEAD[h] = 1; });
  function groupHead(g) { return GROUPS[gk(g)] || ''; }

  /* ---------- a ledger -> head ---------- */
  var NOT_PL = { oca: 1, ltb: 1, drw: 1, cap: 1, res: 1, stb: 1, tpay: 1, trec: 1, ocl: 1, ppe: 1, ninv: 1, cash: 1 };
  var EXP_RE = /rent|electric|power|wage|salar|bonus|staff|freight|carriage|cartage|transport|telephone|phone|mobile|internet|postage|courier|printing|stationery|repair|maintenance|insurance|audit|professional|legal|fees|commission paid|advertis|bank charges|interest paid|interest on|depreciat|travel|conveyance|fuel|petrol|diesel|office|misc|general|discount allowed|bad debts|rates and taxes|packing|loading|unloading|labour|labor|hamali|majdoori|donation|entertainment|tea|refreshment|charges|expenses?\b|exp\b|loss on/;
  function expHead(name) {
    var P = G.NSPL || (typeof NSPL !== 'undefined' ? NSPL : null), h = P ? P.headOf(name) : 'oth';
    return /^(emp|fin|dep|tax|oth|mat|pur)$/.test(h) ? h : 'oth';
  }
  function isBankName(k) { return /\bbank\b|\bhdfc\b|\bicici\b|\bsbi\b|\baxis\b|\bkotak\b|\bpnb\b|\bcanara\b|\bbaroda\b|\bidbi\b|\bindusind\b|\byes bank\b|\bunion bank\b|current a ?c|savings a ?c|\bcc a ?c|\bod a ?c/.test(k); }
  function directOf(name) { var F = G.NSTF || (typeof NSTF !== 'undefined' ? NSTF : null); return F ? F.defaultDirect('', name) : /freight|carriage|cartage|wage|factory|packing|loading|unloading|power and fuel|job ?work|labour|labor|hamali/.test(key(name)); }
  /* the head of one ledger, its group (as written) and its net (dr - cr) */
  function auto(name, group, net) {
    var k = key(name), gh = groupHead(group), side = net >= 0 ? 'dr' : 'cr';
    if (/^opening stock|^stock (as )?on 1|^op(\.|ening)? ?stock/.test(k)) return { g: 'osk', why: 'name' };
    if (/^closing stock|^stock (as )?on 31|^cl(\.|osing)? ?stock/.test(k)) return { g: 'cs', why: 'name' };
    if (gh === 'stock') return { g: /closing|31/.test(k) ? 'cs' : 'osk', why: 'group' };
    if (gh === 'ask') return { g: '', why: '' };
    if (gh) {
      if (gh === 'cap') return { g: /drawing/.test(k) ? 'drw' : 'cap', why: 'group' };
      if (gh === 'tax') return { g: side === 'dr' ? 'oca' : 'ocl', why: 'group' };
      if (gh === 'bank') return { g: side === 'cr' ? 'stb' : 'cash', why: 'group', bank: 1 };
      if (gh === 'cash') return { g: side === 'cr' && isBankName(k) ? 'stb' : 'cash', why: 'group', bank: isBankName(k) ? 1 : 0 };
      if (gh === 'rev') return { g: 'rev', why: 'group', ret: /return/.test(k) && side === 'dr' };
      if (gh === 'pur') return { g: 'pur', why: 'group', ret: /return/.test(k) && side === 'cr' };
      if (gh === 'dexp') { var hd = expHead(name); return { g: hd, why: 'group', dx: !/^(dep|fin|tax)$/.test(hd) }; }
      if (gh === 'iexp') { var hi = expHead(name); return { g: hi, why: 'group', dx: false }; }
      if (gh === 'dinc' || gh === 'iinc') return { g: 'oinc', why: 'group' };
      if (gh === 'ppe' && /depreciation|accumulated/.test(k)) return { g: 'ppe', why: 'group' };
      return { g: gh, why: 'group' };
    }
    /* no group we know: by the ledger's own name */
    if (/drawing/.test(k)) return { g: 'drw', why: 'name' };
    if (/share capital|capital a\/?c|capital account|^capital$|\bcapital\b/.test(k) && side === 'cr') return { g: 'cap', why: 'name' };
    if (/^profit (and|&) loss|^p ?& ?l a\/?c|reserve|surplus/.test(k)) return { g: 'res', why: 'name' };
    if (/sales? return|return inward/.test(k)) return { g: 'rev', why: 'name', ret: side === 'dr' };
    if (/purchase return|return outward/.test(k)) return { g: 'pur', why: 'name', ret: side === 'cr' };
    if (/^sales?\b|\bsales a\/?c|\bsales account|turnover|revenue from|service income|job work income|^income from (services|operations)/.test(k)) return { g: 'rev', why: 'name' };
    if (/^purchases?\b|\bpurchase a\/?c|\bpurchase account|raw material/.test(k)) return { g: /raw material/.test(k) ? 'mat' : 'pur', why: 'name' };
    if (/^cash( in hand| a\/?c| account)?$|^petty cash/.test(k)) return { g: 'cash', why: 'name' };
    if (isBankName(k)) return { g: side === 'cr' ? (/loan|term/.test(k) ? 'ltb' : 'stb') : 'cash', why: 'name', bank: 1 };
    if (/\b(cgst|sgst|igst|utgst|gst|tds|tcs|cess)\b/.test(k)) return { g: side === 'dr' ? 'oca' : 'ocl', why: 'name' };
    if (/debtor|receivable/.test(k)) return { g: 'trec', why: 'name' };
    if (/creditor|payable/.test(k)) return { g: /salary|wages|expense|gst|tax|tds|pf|esi|bonus|audit/.test(k) ? 'ocl' : 'tpay', why: 'name' };
    if (/outstanding|provision for/.test(k)) return { g: side === 'cr' ? 'ocl' : 'oca', why: 'name' };
    if (/prepaid|advance|deposit|security|accrued|loan to|receivable/.test(k)) return { g: side === 'dr' ? 'oca' : 'ocl', why: 'name' };
    if (/loan|borrowing|mortgage/.test(k)) return { g: side === 'cr' ? (/short|od|overdraft|cash credit/.test(k) ? 'stb' : 'ltb') : 'oca', why: 'name' };
    if (/investment|fixed deposit|\bfd\b|mutual fund|shares in/.test(k)) return { g: 'ninv', why: 'name' };
    if (/furniture|fixture|machinery|machine|plant|building|land|vehicle|car\b|truck|computer|laptop|equipment|motor|scooter|goodwill|software|printer|air ?conditioner|\bac\b|generator|tools/.test(k)) return { g: 'ppe', why: 'name' };
    if (/interest received|interest income|discount received|commission received|rent received|dividend|other income|misc(ellaneous)? income|profit on sale|income$/.test(k) && side === 'cr') return { g: 'oinc', why: 'name' };
    if (/income tax|advance tax/.test(k) && side === 'dr') return { g: 'tax', why: 'name' };
    if (EXP_RE.test(k) && side === 'dr') { var he = expHead(name); return { g: he, why: 'name', dx: directOf(name) }; }
    return { g: '', why: '' };
  }

  /* ---------- the heading row of a sheet ---------- */
  var COLS = [
    { k: 'name', h: 'Particulars', need: 1, a: ['ledger', 'ledger name', 'ledgers', 'account', 'account name', 'accounts', 'name', 'name of account', 'account head', 'head of account', 'description', 'ledger account', 'name of ledger', 'account title', 'a/c name', 'party', 'particular'] },
    { k: 'group', h: 'Group', a: ['under', 'parent', 'group name', 'account group', 'primary group', 'ledger group', 'group/under', 'schedule', 'category', 'type', 'nature', 'main group', 'group head', 'head'] },
    { k: 'dr', h: 'Debit', a: ['dr', 'debit amount', 'debit balance', 'closing debit', 'closing balance debit', 'closing balance dr', 'closing dr', 'dr amount', 'debit rs', 'amount dr', 'dr balance', 'debit (rs)', 'debit (₹)', 'closing balance (dr)', 'this year debit', 'current year debit', 'cy debit', 'cy dr', 'current year dr', 'debit amount (rs)'] },
    { k: 'cr', h: 'Credit', a: ['cr', 'credit amount', 'credit balance', 'closing credit', 'closing balance credit', 'closing balance cr', 'closing cr', 'cr amount', 'credit rs', 'amount cr', 'cr balance', 'credit (rs)', 'credit (₹)', 'closing balance (cr)', 'this year credit', 'current year credit', 'cy credit', 'cy cr', 'current year cr', 'credit amount (rs)'] },
    { k: 'bal', h: 'Closing balance', a: ['balance', 'amount', 'closing', 'net balance', 'closing amount', 'closing bal', 'cl balance', 'balance amount', 'current year', 'this year', 'cy', 'amount (rs)', 'balance (rs)'] },
    { k: 'side', h: 'Dr/Cr', a: ['dr cr', 'drcr', 'dr/cr', 'balance type', 'type of balance', 'side', 'd/c', 'dc', 'dr or cr'] },
    { k: 'pdr', h: 'Previous year debit', a: ['last year debit', 'py debit', 'py dr', 'previous year dr', 'last year dr', 'prev year debit', 'previous debit', 'previous year debit (rs)', 'prior year debit'] },
    { k: 'pcr', h: 'Previous year credit', a: ['last year credit', 'py credit', 'py cr', 'previous year cr', 'last year cr', 'prev year credit', 'previous credit', 'previous year credit (rs)', 'prior year credit'] },
    { k: 'pbal', h: 'Previous year', a: ['last year', 'py', 'previous year balance', 'last year balance', 'py balance', 'previous year amount', 'last year amount', 'prior year', 'prev year'] },
    { k: 'pside', h: 'Previous year Dr/Cr', a: ['last year dr/cr', 'py dr/cr', 'py side'] },
    /* columns that must not be taken for the closing figures */
    { k: 'odr', h: 'Opening balance debit', a: ['opening debit', 'opening dr', 'opening balance dr', 'op debit', 'op dr'] },
    { k: 'ocr', h: 'Opening balance credit', a: ['opening credit', 'opening cr', 'opening balance cr', 'op credit', 'op cr'] },
    { k: 'obal', h: 'Opening balance', a: ['opening', 'op balance'] },
    { k: 'tdr', h: 'Transactions debit', a: ['debit transactions', 'transactions dr', 'period debit', 'debit during the year'] },
    { k: 'tcr', h: 'Transactions credit', a: ['credit transactions', 'transactions cr', 'period credit', 'credit during the year'] }
  ];
  function fieldOf(h) {
    var TPL = G.NSTpl || (typeof NSTpl !== 'undefined' ? NSTpl : null);
    if (TPL && TPL.fieldIn) return TPL.fieldIn(COLS, h);   /* the same heading matching as every import screen (tplcore.js) */
    var x = hk(h); if (!x) return '';
    var f = ''; COLS.some(function (c) { if (hk(c.h) === x || c.a.some(function (a) { return hk(a) === x; })) { f = c.k; return true; } return false; });
    return f;
  }
  /* headings of row r: a cell that only says Debit / Credit / Dr / Cr takes the heading above it (merged cells: the nearest one to the left) */
  function headsAt(rows, r) {
    var h = (rows[r] || []).map(t), up = r > 0 ? (rows[r - 1] || []).map(t) : [], last = '';
    var fill = up.map(function (c) { if (c) last = c; return last; });
    return h.map(function (c, i) {
      if (!c && up[i] && fieldOf(up[i]) === 'name') return up[i];   /* "Particulars" written in the row above (two-row headings) */
      if (/^(debit|credit|dr\.?|cr\.?)$/i.test(c) && fill[i] && !/^particulars$/i.test(fill[i])) { var comb = fill[i] + ' ' + c; if (fieldOf(comb)) return comb; }
      return c;
    });
  }
  function sigOf(heads) { return heads.map(hk).filter(Boolean).join('|'); }
  function layoutOf(rows, saved) {
    var best = null;
    for (var r = 0; r < Math.min(rows.length, 25); r++) {
      var heads = headsAt(rows, r), sig = sigOf(heads);
      if (saved && sig && saved[sig] && saved[sig].map) return { row: r, map: saved[sig].map, heads: heads, sig: sig, remembered: true };
      var map = {}, n = 0;
      heads.forEach(function (h, i) { var f = fieldOf(h); if (f && !(f in map)) { map[f] = i; n++; } });
      var ok = 'name' in map && (('dr' in map && 'cr' in map) || 'bal' in map);
      var score = n + (ok ? 10 : 0);
      if (n >= 2 && (!best || score > best.score)) best = { row: r, map: map, heads: heads, sig: sig, score: score, ok: ok };
    }
    return best;
  }
  /* the year end written above the headings: "1-Apr-2025 to 31-Mar-2026", "As at 31/03/2026" */
  var MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  function yearEnd(rows, upto) {
    var txt = (rows || []).slice(0, Math.max(1, upto || 8)).map(function (r) { return (r || []).join(' '); }).join(' '), m, out = '';
    var re = /(\d{1,2})[-\/. ]([A-Za-z]{3}|\d{1,2})[a-z]*[-\/. ,]+(\d{2,4})/g;
    while ((m = re.exec(txt))) {
      var d = +m[1], mo = MON[m[2].slice(0, 3).toLowerCase()] || +m[2], y = +m[3]; if (y < 100) y += 2000;
      if (d >= 1 && d <= 31 && mo >= 1 && mo <= 12 && y > 1990 && y < 2100) out = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d;
    }
    return out;
  }

  /* ---------- a sheet -> raw lines ---------- */
  function cell(row, i) { return i == null ? '' : row[i]; }
  function pairOf(row, L, d, c, b, s) {
    var probs = [], v = 0, any = false, dd = 0, cc = 0;
    if (d in L.map || c in L.map) {
      var x = amount(cell(row, L.map[d])), y = amount(cell(row, L.map[c]));
      if (!x.ok) probs.push(t(cell(row, L.map[d]))); if (!y.ok) probs.push(t(cell(row, L.map[c])));
      v = Math.abs(x.v) - Math.abs(y.v); any = !!(x.v || y.v); dd = Math.abs(x.v); cc = Math.abs(y.v);
      if (x.v < 0 && !y.v) v = x.v;   /* a minus figure in the debit column: Tally's way of writing a debit, or a credit */
    } else if (b in L.map) {
      var z = amount(cell(row, L.map[b])), sd = s in L.map ? key(cell(row, L.map[s])) : '';
      if (!z.ok) probs.push(t(cell(row, L.map[b])));
      v = z.v; any = !!z.v;
      if (/^c/.test(sd)) v = -Math.abs(v); else if (/^d/.test(sd)) v = Math.abs(v);
    }
    return { v: r2(v), any: any, probs: probs, dr: r2(dd), cr: r2(cc) };
  }
  var TOTAL_RE = /^(grand )?total\b|^total$|^difference in (trial|tb)|^net total|^sub ?total/;
  function fromRows(rows, L, src) {
    var out = [], skipped = [], hasGroup = 'group' in L.map;
    for (var r = L.row + 1; r < rows.length; r++) {
      var row = rows[r] || [], name = t(cell(row, L.map.name));
      if (!name) { if (row.some(function (c) { return t(c); })) skipped.push({ row: r + 1, why: 'noname' }); continue; }
      if (TOTAL_RE.test(key(name))) { var tv = pairOf(row, L, 'dr', 'cr', 'bal', 'side'); var tp = pairOf(row, L, 'pdr', 'pcr', 'pbal', 'pside'); out.push({ total: 1, row: r + 1, name: name, v: tv.v, dr: tv.dr, cr: tv.cr, pdr: tp.dr, pcr: tp.cr }); continue; }
      var cy = pairOf(row, L, 'dr', 'cr', 'bal', 'side'), py = pairOf(row, L, 'pdr', 'pcr', 'pbal', 'pside');
      if (cy.probs.length || py.probs.length) { skipped.push({ row: r + 1, why: 'amount', name: name, text: cy.probs.concat(py.probs).join(', ') }); continue; }
      out.push({ row: r + 1, name: name, group: hasGroup ? t(cell(row, L.map.group)) : '', v: cy.v, pv: py.v, any: cy.any || py.any, src: src });
    }
    return { lines: out, skipped: skipped, hasPY: 'pdr' in L.map || 'pcr' in L.map || 'pbal' in L.map, hasGroup: hasGroup };
  }

  /* ---------- group heading rows (a sheet without a Group column) ----------
     sections: a heading and the rows under it up to the next heading. A heading is left out when the rows under it, or the rows under it
     plus the next headings (its sub-groups), add up to it; inside a section a row that equals the sum of the rows right after it is an
     unknown sub-group (a group made by the user) and is left out too. A heading with nothing under it is a line itself (a short trial
     balance of groups only). */
  function close(a, b) { return Math.abs(a - b) <= 1; }
  function groupRows(lines) {
    var heads = [], warn = [], i;
    lines.forEach(function (l, j) { if (!l.total && ISHEAD[gk(l.name)]) heads.push(j); });
    if (!heads.length) return { lines: lines, warn: warn };
    var anyLedger = lines.some(function (l, j) { return !l.total && heads.indexOf(j) < 0 && l.any; });
    var out = [], cur = '';
    var secs = heads.map(function (h, n) { var end = n + 1 < heads.length ? heads[n + 1] : lines.length; return { h: h, kids: lines.slice(h + 1, end).filter(function (l) { return !l.total; }) }; });
    lines.slice(0, heads[0]).forEach(function (l) { if (!l.total) out.push(l); });   /* rows before the first heading */
    function sum(a, f) { return a.reduce(function (s, l) { return s + (l[f] || 0); }, 0); }
    secs.forEach(function (S, n) {
      var H = lines[S.h], g = H.name; cur = g;
      /* unknown sub-groups inside the section: a row equal to the sum of two or more rows right after it (or of one row, when
         that is what makes the section add up to its heading) */
      var kids = S.kids.slice(), drop = {};
      function subOf(i, min) {
        for (var j = i + 1, s = 0, ps = 0; j < kids.length; j++) {
          s += kids[j].v; ps += kids[j].pv || 0;
          if (j - i >= min && kids[i].v && close(s, kids[i].v) && close(ps, kids[i].pv || 0)) return true;
          if (Math.abs(s) > Math.abs(kids[i].v) + 1 && kids[i].v * s > 0) return false;
        }
        return false;
      }
      for (i = 0; i < kids.length; i++) if (subOf(i, 2)) drop[i] = 1;
      function rest() { return r2(kids.reduce(function (a, k, x) { return drop[x] ? a : a + k.v; }, 0)); }
      if (!close(rest(), H.v)) for (i = 0; i < kids.length; i++) if (!drop[i] && subOf(i, 1)) { drop[i] = 1; if (close(rest(), H.v)) break; delete drop[i]; }
      var led = kids.filter(function (k, x) { return !drop[x]; }), ks = r2(sum(led, 'v'));
      if (!led.length && !S.kids.length) {
        /* nothing under it: a line itself, unless it is a parent whose sub-groups follow */
        var follow = 0, ok = false;
        for (var m = n + 1; m < secs.length && anyLedger; m++) { follow += lines[secs[m].h].v; if (close(follow, H.v) && H.v) { ok = true; break; } }
        if (!ok) out.push(Object.assign({}, H, { group: g }));
        return;
      }
      if (!close(ks, H.v) && H.any) {
        var extra = 0, ok2 = false;
        for (var q = n + 1; q < secs.length; q++) { extra += lines[secs[q].h].v; if (close(ks + extra, H.v)) { ok2 = true; break; } }
        if (!ok2) warn.push({ w: 'grpsum', g: g, file: H.v, led: ks });
      }
      led.forEach(function (l) { out.push(Object.assign({}, l, { group: l.group || cur, under: g })); });
    });
    return { lines: out, warn: warn };
  }

  /* ---------- Tally XML: the Trial Balance report and masters ---------- */
  function tallyReport(text) {
    var names = [], vals = [], re = /<DSPDISPNAME>([\s\S]*?)<\/DSPDISPNAME>|<DSPACCINFO>([\s\S]*?)<\/DSPACCINFO>/g, m;
    function un(s) { return String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, function (x, c) { return +c < 32 ? '' : String.fromCharCode(+c); }).trim(); }
    function tag(s, n) { var x = new RegExp('<' + n + '>([\\s\\S]*?)</' + n + '>').exec(s); return x ? un(x[1]) : ''; }
    var rows = [['Particulars', 'Debit', 'Credit']], pend = null;
    while ((m = re.exec(text))) {
      if (m[1] != null) { pend = un(m[1]); continue; }
      if (pend == null) continue;
      var d = amount(tag(m[2], 'DSPCLDRAMTA')), c = amount(tag(m[2], 'DSPCLCRAMTA'));
      rows.push([pend, d.v ? Math.abs(d.v) : '', c.v ? Math.abs(c.v) : '']); pend = null;
    }
    void names; void vals;
    return rows;
  }
  function tallyMasters(texts) {
    var TI = G.NSTallyIn || (typeof NSTallyIn !== 'undefined' ? NSTallyIn : null); if (!TI) return null;
    var M = TI.collect(texts), rows = [['Particulars', 'Group', 'Closing balance', 'Opening balance']], closing = 0;
    function top(g) { var seen = {}, k = key(g), last = g; while (k && !seen[k]) { seen[k] = 1; if (GROUPS[gk(k)]) return M.groups[k] ? M.groups[k].name : last; var p = M.groups[k]; if (!p) return last; last = p.parent; k = key(p.parent); } return last; }
    Object.keys(M.ledgers).forEach(function (k) {
      var L = M.ledgers[k], cl = L.closing != null && t(L.closing) !== '' ? L.closing : null; if (cl != null) closing++;
      /* Tally: minus = debit */
      var c = cl == null ? 0 : -amount(cl).v, o = -amount(L.opening).v;
      rows.push([L.name, top(L.parent) || L.parent, cl == null ? '' : r2(c), r2(o)]);
    });
    return { rows: rows, company: M.company, closing: closing, ledgers: Object.keys(M.ledgers).length };
  }
  function xmlKind(text) { return /<DSPACCNAME|<DSPDISPNAME/.test(text) ? 'report' : /<LEDGER[\s>]/.test(text) ? 'masters' : /<BusyData/i.test(text) ? 'busy' : ''; }

  /* ---------- read: sheets and / or XML texts -> lines ----------
     input = [{ name, rows } | { name, xml }]; opts.layouts = remembered column layouts { sig: { map } }; opts.force = { sheet name: layout }.
     -> { lines, skipped, warn, found: [{ name, kind, map, heads, row, sig }], hasPY, end, company, totals: { dr, cr, pdr, pcr, file } } */
  function read(input, opts) {
    opts = opts || {};
    var R = { lines: [], skipped: [], warn: [], found: [], hasPY: false, end: '', company: '', file: null, pfile: null };
    (input || []).forEach(function (f) {
      var rows = f.rows, kind = 'sheet', L;
      if (f.xml != null) {
        var xk = xmlKind(f.xml);
        if (xk === 'report') { rows = tallyReport(f.xml); kind = 'tally-report'; }
        else if (xk === 'masters') {
          var TM = tallyMasters([f.xml]);
          if (!TM) { R.warn.push({ w: 'notally', f: f.name }); return; }
          R.company = R.company || TM.company; rows = TM.rows; kind = 'tally-masters';
          if (!TM.closing) { R.warn.push({ w: 'openonly', f: f.name }); rows = rows.map(function (r, i) { return i ? [r[0], r[1], r[3]] : ['Particulars', 'Group', 'Closing balance']; }); }
          else rows = rows.map(function (r) { return r.slice(0, 3); });
        } else { R.warn.push({ w: xk === 'busy' ? 'busyxml' : 'xmlunknown', f: f.name }); return; }
      }
      rows = (rows || []).filter(function (r) { return r && r.some(function (c) { return t(c); }); });
      L = opts.force && opts.force[f.name] || layoutOf(rows, opts.layouts);
      if (!L || !L.ok && !L.remembered && !('name' in L.map && ('dr' in L.map || 'cr' in L.map || 'bal' in L.map))) { R.found.push({ name: f.name, kind: '', rows: rows.length, heads: (rows[0] || []).slice(0, 20) }); return; }
      R.end = R.end || yearEnd(rows, L.row + 1);
      var F = fromRows(rows, L, f.name);
      var lines = F.lines.filter(function (l) { return !l.total; }), totals = F.lines.filter(function (l) { return l.total; });
      if (!F.hasGroup) { var GR = groupRows(lines); lines = GR.lines; R.warn = R.warn.concat(GR.warn); }
      if (totals.length) R.file = totals[totals.length - 1];
      R.hasPY = R.hasPY || F.hasPY;
      R.found.push({ name: f.name, kind: kind, map: L.map, heads: L.heads, row: L.row, sig: L.sig, remembered: !!L.remembered, n: lines.length });
      R.skipped = R.skipped.concat(F.skipped.map(function (s) { s.f = f.name; return s; }));
      R.lines = R.lines.concat(lines.filter(function (l) { return l.any !== false || l.v || l.pv; }));
    });
    /* the same ledger twice (two files of one year): added together */
    var by = {}, out = [];
    R.lines.forEach(function (l) { var k = key(l.name) + '|' + key(l.group); if (by[k]) { by[k].v = r2(by[k].v + l.v); by[k].pv = r2((by[k].pv || 0) + (l.pv || 0)); return; } by[k] = Object.assign({}, l); out.push(by[k]); });
    R.lines = out.filter(function (l) { return r2(l.v) || r2(l.pv || 0); });
    R.lines.forEach(function (l, i) { l.i = i; });
    return R;
  }
  /* last year's trial balance in its own file: its closing figures become this year's lines' pdr / pcr (matched by ledger name) */
  function joinPY(R, P) {
    var by = {}; R.lines.forEach(function (l) { by[key(l.name)] = l; });
    (P.lines || []).forEach(function (p) {
      var l = by[key(p.name)];
      if (l) { l.pv = r2((l.pv || 0) + p.v); return; }
      var n = { name: p.name, group: p.group, v: 0, pv: p.v, i: R.lines.length, src: p.src, pyOnly: 1 }; R.lines.push(n); by[key(p.name)] = n;
    });
    R.hasPY = true; R.pfile = P.file; R.pend = P.end;
    return R;
  }

  /* ---------- heads for every line; map = the user's choices { ledger name key: head } ---------- */
  function ownerKey(name) { return key(name).replace(/\b(capital|drawings?|current|a\/?c|account|partners?|proprietors?|'s)\b/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim() || 'capital'; }
  function place(R, map) {
    map = map || {};
    var lines = R.lines.map(function (l) {
      var net = l.v || l.pv || 0, a = auto(l.name, l.group, net), u = map[key(l.name)], g = a.g, why = a.why, dx = a.dx;
      if (u) { why = 'map'; if (/:d$/.test(u)) { g = u.slice(0, -2); dx = true; } else { g = u; dx = /^(emp|oth)$/.test(u) ? (map[key(l.name) + '|dx'] != null ? !!map[key(l.name) + '|dx'] : a.dx != null ? a.dx : directOf(l.name)) : undefined; } }
      var x = { i: l.i, name: l.name, group: l.group || '', dr: l.v > 0 ? r2(l.v) : 0, cr: l.v < 0 ? r2(-l.v) : 0, pdr: (l.pv || 0) > 0 ? r2(l.pv) : 0, pcr: (l.pv || 0) < 0 ? r2(-l.pv) : 0, g: g, why: why, src: l.src };
      if (/^(emp|oth)$/.test(g)) x.dx = dx != null ? !!dx : directOf(l.name);
      x.k = 'tb:' + l.i;
      if (g === 'rev' && a.ret) x.k = 'sales-return';
      else if (g === 'pur' && a.ret) x.k = 'purchase-return';
      else if (g === 'cap') x.k = 'cap:' + ownerKey(l.name);
      else if (g === 'drw') x.k = 'drw:' + ownerKey(l.name);
      else if (g === 'cash' && (a.bank || isBankName(key(l.name)))) x.k = 'bank:' + key(l.name);
      else if ((g === 'ocl' || g === 'oca') && /\b(c|s|i|ut)?gst\b/.test(key(l.name))) x.k = 'gst-' + l.i;   /* NSTF: duties and taxes / GST input credit */
      x.en = l.name;
      return x;
    });
    var cs = 0, pcs = 0, csFrom = false, tb = [], skip = [], ask = [];
    lines.forEach(function (x) {
      if (x.g === 'cs') { cs = r2(cs + x.dr - x.cr); pcs = r2(pcs + x.pdr - x.pcr); csFrom = true; return; }
      if (x.g === 'skip') { skip.push(x); return; }
      if (!x.g) ask.push(x);
      tb.push(x);
    });
    function tot(f) { return r2(tb.reduce(function (s, x) { return s + x[f]; }, 0)); }
    return { lines: lines, tb: tb, ask: ask, skip: skip, cs: cs, pcs: pcs, csFrom: csFrom, dr: tot('dr'), cr: tot('cr'), pdr: tot('pdr'), pcr: tot('pcr') };
  }
  /* trial balance lines of one year for NSPL.statements / NSTF (py = last year's columns); lines without a head are left out */
  function yearRows(P, py) {
    return P.tb.filter(function (x) { return x.g; }).map(function (x) { var o = Object.assign({}, x); if (py) { o.dr = x.pdr; o.cr = x.pcr; } return o; }).filter(function (x) { return x.dr || x.cr; });
  }
  /* figures for NSAudit.ratios (auditcore.js) from NSPL.statements */
  function ratioInput(F) {
    var L = F.pl, S = F.bs;
    return { rev: L.rev, cogs: r2(L.mat + L.pur + L.chg), purchases: L.pur, pat: L.profit, ebit: r2(L.pbt + L.fin), int: L.fin, prin: 0, dep: L.dep, equity: S.own, debt: r2(S.ltb + S.stb),
      ca: S.ca, cl: S.cl, inv: S.inv, rec: S.trec, pay: S.tpay, invest: S.ninv, invIncome: 0 };
  }
  /* a company? Share capital in the trial balance, or the words "Limited" / "Pvt" in the name */
  function looksCompany(R, P, name) {
    if (/\b(limited|ltd|pvt|private limited|llp)\b/i.test(name || R.company || '')) return !/\bllp\b/i.test(name || R.company || '');
    return P.lines.some(function (x) { return /share capital|equity shares/.test(key(x.name)) || /share capital/.test(key(x.group)); });
  }

  /* ---------- sample trial balance (made-up figures, clearly marked) ----------
     Tally style: group headings with their totals, ledgers under them, this year and last year, totals agree both years. */
  function sample() {
    var R = [
      ['Sharma Traders (SAMPLE, made-up figures)', '', '', '', ''],
      ['Trial Balance', '', '', '', ''],
      ['1-Apr-2025 to 31-Mar-2026', '', '', '', ''],
      ['Particulars', 'Closing Balance', '', 'Previous Year', ''],
      ['', 'Debit', 'Credit', 'Debit', 'Credit']];
    var G = [
      ['Opening Stock', [['Opening Stock', 412000, 0, 380000, 0]]],
      ['Capital Account', [['Ramesh Sharma Capital A/c', 0, 346700, 0, 600000], ['Ramesh Sharma Drawings', 120000, 0, 110000, 0]]],
      ['Loans (Liability)', [['HDFC Bank Term Loan', 0, 300000, 0, 360000]]],
      ['Current Liabilities', [['Audit Fees Payable', 0, 15000, 0, 12000], ['Salary Payable', 0, 22000, 0, 20000]]],
      ['Duties & Taxes', [['Output CGST', 0, 18400, 0, 15100], ['Output SGST', 0, 18400, 0, 15100], ['TDS Payable', 0, 3200, 0, 2800]]],
      ['Sundry Creditors', [['Gupta Wholesale', 0, 145000, 0, 120000], ['Kumar Agencies', 0, 98000, 0, 85000]]],
      ['Fixed Assets', [['Furniture and Fixtures', 85000, 0, 95000, 0], ['Computers', 42000, 0, 60000, 0], ['Delivery Van', 310000, 0, 365000, 0]]],
      ['Current Assets', [['Security Deposit (Shop)', 50000, 0, 50000, 0], ['Advance to Suppliers', 18000, 0, 12000, 0]]],
      ['Sundry Debtors', [['Mehta Stores', 132000, 0, 98000, 0], ['City Mart', 87000, 0, 76000, 0], ['Singh Kirana', 41000, 0, 39000, 0]]],
      ['Cash-in-Hand', [['Cash', 23400, 0, 18300, 0]]],
      ['Bank Accounts', [['State Bank of India Current A/c', 164000, 0, 121400, 0]]],
      ['Sales Accounts', [['Sales @ 18%', 0, 3150000, 0, 2650000], ['Sales @ 5%', 0, 410000, 0, 365000], ['Sales Returns', 35000, 0, 28000, 0]]],
      ['Purchase Accounts', [['Purchase @ 18%', 2240000, 0, 1960000, 0], ['Purchase @ 5%', 302000, 0, 270000, 0], ['Purchase Returns', 0, 21000, 0, 16000]]],
      ['Direct Expenses', [['Freight Inward', 46000, 0, 41000, 0], ['Loading and Unloading', 12000, 0, 10500, 0]]],
      ['Indirect Expenses', [['Salary', 264000, 0, 240000, 0], ['Shop Rent', 180000, 0, 168000, 0], ['Electricity Charges', 38000, 0, 34500, 0], ['Interest on Term Loan', 34000, 0, 39000, 0],
        ['Depreciation', 83000, 0, 85000, 0], ['Telephone and Internet', 14400, 0, 13200, 0], ['Audit Fees', 15000, 0, 12000, 0], ['Bank Charges', 3800, 0, 3100, 0], ['Advertisement', 22000, 0, 18000, 0],
        ['Office Expenses', 16000, 0, 14000, 0]]],
      ['Indirect Incomes', [['Discount Received', 0, 9200, 0, 7600], ['Interest on FD', 0, 6000, 0, 4200]]]];
    var td = 0, tc = 0, pd = 0, pc = 0;
    G.forEach(function (g) {
      var s = g[1].reduce(function (a, l) { return [a[0] + l[1] - l[2], a[1] + l[3] - l[4]]; }, [0, 0]);
      if (g[0] !== 'Opening Stock') R.push([g[0], s[0] > 0 ? s[0] : '', s[0] < 0 ? -s[0] : '', s[1] > 0 ? s[1] : '', s[1] < 0 ? -s[1] : '']);
      g[1].forEach(function (l) { R.push([l[0], l[1] || '', l[2] || '', l[3] || '', l[4] || '']); td += l[1]; tc += l[2]; pd += l[3]; pc += l[4]; });
    });
    /* profit of earlier years: last year's figure plus last year's profit (1,38,500) */
    R.push(['Reserves & Surplus', '', 226700, '', 88200]);
    R.push(['Profit & Loss A/c', '', 226700, '', 88200]); tc += 226700; pc += 88200;
    td = Math.max(td, tc); pd = Math.max(pd, pc);
    R.push(['Grand Total', td, td, pd, pd]);
    return { name: 'Sample trial balance (Sharma Traders).xlsx', rows: R, cs: 468000, pcs: 412000, end: '2026-03-31' };
  }

  var API = { amount: amount, GROUPS: GROUPS, groupHead: groupHead, auto: auto, COLS: COLS, fieldOf: fieldOf, headsAt: headsAt, layoutOf: layoutOf, yearEnd: yearEnd, groupRows: groupRows,
    tallyReport: tallyReport, tallyMasters: tallyMasters, xmlKind: xmlKind, read: read, joinPY: joinPY, place: place, yearRows: yearRows, ratioInput: ratioInput, looksCompany: looksCompany,
    sample: sample, csvRows: csvRows, key: key, ownerKey: ownerKey, sig: sigOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.NSTB = API;
})(typeof window !== 'undefined' ? window : this);

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* tbfiles.js */
try{/* Final accounts from a trial balance file (profit-loss.niveshsahayak.in, byof2-final 28 Nov 2026): the screen part of engine/tbcore.js.
   Step 1 drop this year's trial balance (Tally / Busy / Marg Excel, CSV or Tally XML) and, if you like, last year's; step 2 check what was
   read and choose a head for every ledger it could not place (the choice is remembered on this device); step 3 the balance sheet and the
   statement of profit and loss in the Schedule III format (company) or the T format (others), notes by heads, last year beside this
   year, key ratios; Print, PDF, Excel. No business or saved record is needed; files are read in this browser only and nothing is saved
   anywhere except the head choices, column layouts and the business name (localStorage, this device). Statements are documents and stay
   in English like every printed paper; screen words: tbp.*. */
(function () {
  'use strict';
  var anchor = NS.$('#plreport'); if (!anchor || !window.NSTB) return;
  var $ = NS.$, $$ = NS.$$, esc = NS.esc, t = NS.t, r2 = NS.r2, B = window.NSTB, P = window.NSPL;
  var XLJS = '/assets/vendor/xlsx-0.20.3.full.min.js';
  var CY = [], PY = [], ST = null, tab = 'bs', busy = false;
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function heads() { return ls('ns-tb-map') || {}; }
  function lays() { return ls('ns-tb-lay') || {}; }
  function set() { return Object.assign({ name: '', kind: 'auto', fmt: '' }, ls('ns-tb-set') || {}); }
  function m(v) { return v == null || v === '' ? '' : NS.money(v, false); }
  function key(s) { return B.key(s); }
  /* Excel out: extras.js NS.xlsx(file, [{ name, rows }]) where it is on the page, else xlsx.js NS.xlsx.write */
  function xl(file, sheets) {
    if (typeof NS.xlsx === 'function') return NS.xlsx(file, sheets);
    var blob = NS.xlsx.write(sheets.map(function (x) { return [x.name, x.rows]; })), a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = file; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  /* heads a ledger can be given: Schedule III order; ':d' = a direct expense (T format trading account) */
  var HEADS = ['cap', 'drw', 'res', 'ltb', 'stb', 'tpay', 'ocl', 'ppe', 'ninv', 'trec', 'cash', 'oca', 'osk', 'cs', 'rev', 'oinc', 'mat', 'pur', 'emp', 'emp:d', 'fin', 'dep', 'oth', 'oth:d', 'tax', 'skip'];
  var CRH = { cap: 1, res: 1, ltb: 1, stb: 1, tpay: 1, ocl: 1, rev: 1, oinc: 1 };
  function hv(x, py) { var d = py ? x.pdr : x.dr, c = py ? x.pcr : x.cr; return CRH[x.g] ? r2(c - d) : r2(d - c); }
  function headSel(id, cur, attr) {
    return '<select id="' + id + '" ' + (attr || '') + '><option value="">' + esc(t('tbp.choose')) + '</option>' + HEADS.map(function (h) { return '<option value="' + h + '"' + (h === cur ? ' selected' : '') + '>' + esc(t('tbp.g_' + h.replace(':', '_'))) + '</option>'; }).join('') + '</select>';
  }
  function curHead(x) { return x.g && /^(emp|oth)$/.test(x.g) && x.dx ? x.g + ':d' : x.g; }

  /* ---------- the panel ---------- */
  function panel() {
    var box = document.createElement('section'); box.className = 'wrap tbf'; box.id = 'tbfile'; box.setAttribute('aria-labelledby', 'tbf-h');
    box.innerHTML = '<h2 id="tbf-h" data-i18n="tbp.h">' + esc(t('tbp.h')) + '</h2><p class="soft" data-i18n="tbp.intro">' + esc(t('tbp.intro')) + '</p>' +
      '<ol class="tbf-steps"><li data-i18n="tbp.s1">' + esc(t('tbp.s1')) + '</li><li data-i18n="tbp.s2">' + esc(t('tbp.s2')) + '</li><li data-i18n="tbp.s3">' + esc(t('tbp.s3')) + '</li></ol>' +
      '<div class="tbf-drops">' +
        '<label class="tbf-drop" for="tbf-in" data-drop="cy" tabindex="0"><input id="tbf-in" type="file" multiple accept=".xlsx,.xls,.xlsm,.csv,.txt,.xml"><b data-i18n="tbp.drop">' + esc(t('tbp.drop')) + '</b><span class="soft" data-i18n="tbp.droph">' + esc(t('tbp.droph')) + '</span><span class="tbf-fn" data-fn="cy"></span></label>' +
        '<label class="tbf-drop" for="tbf-py" data-drop="py" tabindex="0"><input id="tbf-py" type="file" multiple accept=".xlsx,.xls,.xlsm,.csv,.txt,.xml"><b data-i18n="tbp.droppy">' + esc(t('tbp.droppy')) + '</b><span class="soft" data-i18n="tbp.droppyh">' + esc(t('tbp.droppyh')) + '</span><span class="tbf-fn" data-fn="py"></span></label>' +
      '</div>' +
      '<div class="row tbf-row"><button type="button" class="btn" data-f="sample" data-i18n="tbp.sample">' + esc(t('tbp.sample')) + '</button><button type="button" class="btn sm" data-f="dlsample" data-i18n="tbp.dlsample">' + esc(t('tbp.dlsample')) + '</button>' +
        '<button type="button" class="btn sm" data-f="clear" data-i18n="tbp.clear" hidden>' + esc(t('tbp.clear')) + '</button></div>' +
      '<p class="soft tbf-busy" aria-live="polite" data-busy></p><div data-tbf-out></div>';
    anchor.parentNode.insertBefore(box, anchor.previousElementSibling && anchor.previousElementSibling.matches('[data-mode]') ? anchor.previousElementSibling : anchor);
    box.addEventListener('change', onChange);
    box.addEventListener('click', onClick);
    $$('.tbf-drop', box).forEach(function (z) {
      z.addEventListener('dragover', function (e) { e.preventDefault(); z.classList.add('on'); });
      z.addEventListener('dragleave', function () { z.classList.remove('on'); });
      z.addEventListener('drop', function (e) { e.preventDefault(); z.classList.remove('on'); var fs = e.dataTransfer && e.dataTransfer.files; if (fs && fs.length) load(fs, z.getAttribute('data-drop')); });
      z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('input', z).click(); } });
    });
    return box;
  }
  var BOX = null;
  function say(s) { var b = $('[data-busy]', BOX); if (b) b.textContent = s || ''; }

  /* ---------- reading files ---------- */
  function sheets(f) {
    if (/\.xml$/i.test(f.name)) return f.arrayBuffer().then(function (b) { var txt = window.NSTallyIn ? NSTallyIn.decode(b) : new TextDecoder().decode(b); return [{ name: f.name, xml: txt }]; });
    if (/\.(csv|txt)$/i.test(f.name)) return f.text().then(function (txt) { return [{ name: f.name, rows: B.csvRows(txt) }]; });
    return NS.loadJs(XLJS, '').then(function () { return f.arrayBuffer(); }).then(function (buf) {
      var wb = window.XLSX.read(buf, { type: 'array', cellDates: false });
      return wb.SheetNames.map(function (n) { return { name: wb.SheetNames.length > 1 ? f.name + ': ' + n : f.name, rows: window.XLSX.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: '' }) }; });
    });
  }
  function load(files, which) {
    files = Array.prototype.slice.call(files || []); if (!files.length || busy) return;
    busy = true; say(t('tbp.reading', { f: files.map(function (x) { return x.name; }).join(', ') }));
    var all = [];
    files.reduce(function (p, f) { return p.then(function () { return sheets(f).then(function (S) { all = all.concat(S); }); }); }, Promise.resolve()).then(function () {
      if (which === 'py') PY = all; else { CY = all; ST = null; }
      busy = false; say(''); $('[data-fn="' + which + '"]', BOX).textContent = files.map(function (x) { return x.name; }).join(', ');
      run(true);
    }).catch(function (e) { busy = false; say(''); NS.toast(t('tbp.readfail', { f: files.map(function (x) { return x.name; }).join(', ') }) + (e && e.message === 'xls' ? ' ' + t('tbp.xls') : ''), 'bad'); });
  }
  function sample() {
    var S = B.sample();
    CY = [{ name: S.name, rows: S.rows }]; PY = [];
    var s = set(); if (!s.name) { s.name = 'Sharma Traders (sample)'; ls('ns-tb-set', s); }
    ST = { cs: S.cs, pcs: S.pcs, sample: 1 };
    $('[data-fn="cy"]', BOX).textContent = S.name; $('[data-fn="py"]', BOX).textContent = '';
    run(true);
  }
  function dlSample() {
    var S = B.sample(); xl(S.name, [{ name: 'Trial Balance', rows: S.rows }]);
  }

  /* ---------- working it out ---------- */
  var RES = null;
  function work() {
    var R = B.read(CY, { layouts: lays(), force: ST && ST.force });
    if (PY.length) { var Q = B.read(PY, { layouts: lays(), force: ST && ST.forcePy }); B.joinPY(R, Q); R.pyRead = Q; }
    var Pl = B.place(R, heads()), s = set(), cs = ST && ST.cs != null ? +ST.cs : Pl.csFrom ? Pl.cs : null, pcs = ST && ST.pcs != null ? +ST.pcs : Pl.csFrom && R.hasPY ? Pl.pcs : null;
    var end = ST && ST.end || R.end || defEnd(), pend = yearBack(end);
    var osk = Pl.tb.filter(function (x) { return x.g === 'osk'; }).reduce(function (a, x) { return a + x.dr - x.cr; }, 0);
    if (pcs == null && R.hasPY && osk) pcs = r2(osk);   /* last year's closing stock is this year's opening stock */
    var co = s.kind === 'co' || s.kind === 'auto' && B.looksCompany(R, Pl, s.name);
    var fmt = s.fmt === 't' || s.fmt === 'v' ? s.fmt : co ? 'v' : 't';
    var rows = B.yearRows(Pl), F = P.statements(rows, cs || 0), FP = null, prow = null;
    if (R.hasPY) { prow = B.yearRows(Pl, true); FP = P.statements(prow, pcs || 0); }
    RES = { R: R, Pl: Pl, rows: rows, prow: prow, F: F, FP: FP, cs: cs || 0, pcs: pcs || 0, csKnown: cs != null, pcsKnown: pcs != null, end: end, pend: pend, co: co, fmt: fmt, name: s.name || R.company || '', kind: s.kind };
    return RES;
  }
  function defEnd() { var d = new Date(), y = d.getFullYear() - (d.getMonth() < 3 ? 1 : 0); return y + '-03-31'; }
  function yearBack(iso) { return (+iso.slice(0, 4) - 1) + iso.slice(4).replace('-02-29', '-02-28'); }
  function fd(iso) { return NS.fmtDate ? NS.fmtDate(iso) : iso; }

  function run(scroll) {
    var out = $('[data-tbf-out]', BOX); $('[data-f="clear"]', BOX).hidden = !CY.length;
    if (!CY.length) { out.innerHTML = ''; return; }
    var X = work();
    out.innerHTML = readHtml(X) + (X.R.lines.length ? setupHtml(X) + askHtml(X) + resultHtml(X) : '');
    if (scroll) { var h = $('h3', out); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
  }

  /* step 2: what was read */
  function readHtml(X) {
    var R = X.R, Pl = X.Pl, h = '<h3 data-i18n="tbp.read">' + esc(t('tbp.read')) + '</h3><ul class="tbf-files">';
    R.found.concat(R.pyRead ? R.pyRead.found.map(function (f) { return Object.assign({ py: 1 }, f); }) : []).forEach(function (f, i) {
      h += '<li>' + (f.kind ? '<b>' + esc(f.name) + '</b> ' + esc(t(f.py ? 'tbp.fpy' : 'tbp.fcy', { n: f.n, r: f.row + 1 })) + (f.remembered ? ' <span class="pill">' + esc(t('tbp.remembered')) + '</span>' : '') :
        '<b>' + esc(f.name) + '</b> <span class="bad">' + esc(t('tbp.nohead')) + '</span>') + ' <button type="button" class="btn sm" data-cols="' + i + '" data-py="' + (f.py ? 1 : 0) + '">' + esc(t('tbp.cols')) + '</button></li>';
    });
    h += '</ul>';
    var w = R.warn.concat(R.pyRead ? R.pyRead.warn : []), msg = [];
    w.forEach(function (x) {
      if (x.w === 'grpsum') msg.push(t('tbp.w_grpsum', { g: x.g, a: m(Math.abs(x.file)), b: m(Math.abs(x.led)) }));
      else if (x.w === 'openonly') msg.push(t('tbp.w_openonly', { f: x.f }));
      else if (x.w === 'busyxml') msg.push(t('tbp.w_busyxml', { f: x.f }));
      else msg.push(t('tbp.w_xml', { f: x.f }));
    });
    var sk = R.skipped.concat(R.pyRead ? R.pyRead.skipped : []);
    if (sk.length) {
      h += '<details class="tbf-skip"><summary>' + esc(t('tbp.skipped', { n: sk.length })) + '</summary><ul>' + sk.slice(0, 200).map(function (s) {
        return '<li>' + esc(t('tbp.skiprow', { f: s.f, r: s.row })) + ': ' + esc(s.why === 'amount' ? t('tbp.why_amt', { x: s.text, n: s.name }) : t('tbp.why_noname')) + '</li>'; }).join('') + '</ul></details>';
    }
    if (!R.lines.length && R.found.some(function (f) { return f.kind; })) msg.push(t('tbp.nolines'));
    if (R.lines.length) {
      var ok = Math.abs(Pl.dr - Pl.cr) < 0.5;
      msg.unshift(t(ok ? 'tbp.tbok' : 'tbp.tbbad', { n: R.lines.length, d: m(Pl.dr), c: m(Pl.cr), x: m(Math.abs(r2(Pl.dr - Pl.cr))) }));
      if (R.file && R.file.dr && (Math.abs(R.file.dr - Pl.dr) > 1 || Math.abs(R.file.cr - Pl.cr) > 1)) msg.push(t('tbp.w_total', { d: m(R.file.dr), c: m(R.file.cr) }));
      if (R.hasPY && Math.abs(Pl.pdr - Pl.pcr) >= 0.5) msg.push(t('tbp.pybad', { x: m(Math.abs(r2(Pl.pdr - Pl.pcr))) }));
      if (Pl.skip.length) msg.push(t('tbp.left', { n: Pl.skip.length }));
    }
    return h + msg.map(function (s, i) { return '<p class="sb-note' + (i === 0 && R.lines.length && Math.abs(Pl.dr - Pl.cr) < 0.5 ? ' ok' : /does not|did not|could not|not agree|do not/i.test(s) ? ' bad' : '') + '">' + esc(s) + '</p>'; }).join('');
  }
  function setupHtml(X) {
    var s = set();
    return '<div class="sb-period tbf-set">' +
      '<div class="f"><label for="tbf-name" data-i18n="tbp.name">' + esc(t('tbp.name')) + '</label><input id="tbf-name" dir="auto" value="' + esc(X.name) + '" autocomplete="organization"></div>' +
      '<div class="f"><label for="tbf-end" data-i18n="tbp.end">' + esc(t('tbp.end')) + '</label><input id="tbf-end" type="date" value="' + esc(X.end) + '"></div>' +
      '<div class="f"><label for="tbf-kind" data-i18n="tbp.kind">' + esc(t('tbp.kind')) + '</label><select id="tbf-kind">' + ['auto', 'co', 'prop', 'firm', 'llp', 'other'].map(function (k) { return '<option value="' + k + '"' + (s.kind === k ? ' selected' : '') + '>' + esc(t('tbp.k_' + k)) + '</option>'; }).join('') + '</select></div>' +
      '<div class="f"><label for="tbf-cs">' + esc(t('tbp.cs', { d: fd(X.end) })) + '</label><input id="tbf-cs" inputmode="decimal" value="' + esc(X.csKnown ? X.cs : '') + '" placeholder="0"></div>' +
      (X.R.hasPY ? '<div class="f"><label for="tbf-pcs">' + esc(t('tbp.cs', { d: fd(X.pend) })) + '</label><input id="tbf-pcs" inputmode="decimal" value="' + esc(X.pcsKnown ? X.pcs : '') + '" placeholder="0"></div>' : '') +
      '</div>' + (!X.csKnown ? '<p class="sb-note bad">' + esc(t('tbp.nocs')) + '</p>' : X.Pl.csFrom && !(ST && ST.cs != null) ? '<p class="sb-note">' + esc(t('tbp.csfrom')) + '</p>' : '');
  }
  /* ledgers it could not place: the user picks a head once */
  function askHtml(X) {
    var A = X.Pl.ask; if (!A.length) return '';
    return '<div class="tbf-ask"><h3>' + esc(t('tbp.ask', { n: A.length })) + '</h3><p class="soft">' + esc(t('tbp.askh')) + '</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th class="l">' + esc(t('tbp.ledger')) + '</th><th class="l">' + esc(t('tbp.group')) + '</th><th class="n">' + esc(t('tbp.dr')) + '</th><th class="n">' + esc(t('tbp.cr')) + '</th><th class="l">' + esc(t('tbp.head')) + '</th></tr></thead><tbody>' +
      A.slice(0, 300).map(function (x) { var id = 'tbf-a' + x.i; return '<tr><th scope="row" class="l">' + esc(x.name) + '</th><td class="l">' + esc(x.group) + '</td><td class="n">' + m(x.dr || '') + '</td><td class="n">' + m(x.cr || '') + '</td><td class="l"><label class="sr" for="' + id + '">' + esc(t('tbp.head')) + '</label>' + headSel(id, '', 'data-map="' + esc(x.name) + '"') + '</td></tr>'; }).join('') +
      '</tbody></table></div>' + (A.length > 300 ? '<p class="soft">' + esc(t('tbp.askmore', { n: A.length - 300 })) + '</p>' : '') + '</div>';
  }

  /* ---------- the statements: one model, drawn as HTML and as spreadsheet rows ----------
     a row: { l (label), n (note no.), a (this year), b (last year), c ('h' heading | 'b' bold | 't' total | 's' sub) } */
  function model(X) {
    var F = X.F, FP = X.FP, L = F.pl, S = F.bs, LP = FP && FP.pl, SP = FP && FP.bs, notes = [], no = 0;
    function pv(o, k) { return o ? o[k] : null; }
    /* a note of one head: its ledgers, both years */
    function note(title, gs, extra, neg) {
      var lines = X.Pl.tb.filter(function (x) { return gs.indexOf(x.g) >= 0 && (x.dr || x.cr || x.pdr || x.pcr); });
      if (!lines.length && !extra) return '';
      var R = lines.map(function (x) { var s = neg && neg(x) ? -1 : 1; return { l: x.name, a: s * hv(x), b: X.R.hasPY ? s * hv(x, 1) : null, c: 's' }; });
      if (extra) R = extra(R);
      var tot = R.filter(function (r) { return r.c === 's' || r.c === 'm'; });
      R.push({ l: 'Total', a: r2(tot.reduce(function (s, r) { return s + (r.a || 0); }, 0)), b: X.R.hasPY ? r2(tot.reduce(function (s, r) { return s + (r.b || 0); }, 0)) : null, c: 't' });
      no++; notes.push({ no: no, title: title, rows: R });
      return no;
    }
    var bs = [], pl = [];
    var lt = 0;   /* (a), (b) ... counted again under every bold line, so a missing line leaves no gap */
    function line(arr, l, n, a, b, c) {
      if (c === 'b' || c === 'h' || c === 't') lt = 0;
      if (c === 's' && /^\([a-z]\) /.test(l)) l = '(' + String.fromCharCode(97 + lt++) + ') ' + l.slice(4);
      arr.push({ l: l, n: n || '', a: a, b: FP ? b : null, c: c || '' });
    }
    var co = X.co;
    /* balance sheet */
    line(bs, 'I. EQUITY AND LIABILITIES', '', null, null, 'h');
    line(bs, co ? "(1) Shareholders' funds" : "(1) Owners' funds", '', S.own, pv(SP, 'own'), 'b');
    var nCap = note(co ? 'Share capital' : X.kind === 'firm' || X.kind === 'llp' ? "Partners' capital accounts" : "Owner's capital account", ['cap', 'drw'], null, function (x) { return x.g === 'drw'; });
    line(bs, co ? '(a) Share capital' : '(a) Capital account', nCap, r2(S.cap - S.drw), SP ? r2(SP.cap - SP.drw) : null, 's');
    var nRes = note('Reserves and surplus', ['res'], function (R) {
      var ra = r2(S.res - L.profit), rb = SP ? r2(SP.res - LP.profit) : null;
      return [{ l: 'Opening balance (profit of earlier years, reserves)', a: ra, b: rb, c: 'm' }, { l: 'Add: profit (or less: loss) for the year', a: L.profit, b: LP ? LP.profit : null, c: 'm' }];
    });
    line(bs, '(b) Reserves and surplus', nRes, S.res, pv(SP, 'res'), 's');
    if (S.ltb || SP && SP.ltb) { line(bs, '(2) Non-current liabilities', '', S.ncl, pv(SP, 'ncl'), 'b'); line(bs, '(a) Long-term borrowings', note('Long-term borrowings', ['ltb']), S.ltb, pv(SP, 'ltb'), 's'); }
    line(bs, (S.ltb || SP && SP.ltb ? '(3)' : '(2)') + ' Current liabilities', '', S.cl, pv(SP, 'cl'), 'b');
    if (S.stb || SP && SP.stb) line(bs, '(a) Short-term borrowings', note('Short-term borrowings', ['stb']), S.stb, pv(SP, 'stb'), 's');
    line(bs, '(b) Trade payables', note('Trade payables', ['tpay']), S.tpay, pv(SP, 'tpay'), 's');
    line(bs, '(c) Other current liabilities', note('Other current liabilities', ['ocl']), S.ocl, pv(SP, 'ocl'), 's');
    line(bs, 'TOTAL', '', S.el, pv(SP, 'el'), 't');
    line(bs, 'II. ASSETS', '', null, null, 'h');
    if (S.nca || SP && SP.nca) {
      line(bs, '(1) Non-current assets', '', S.nca, pv(SP, 'nca'), 'b');
      if (S.ppe || SP && SP.ppe) line(bs, '(a) Property, plant and equipment', note('Property, plant and equipment (written down value)', ['ppe']), S.ppe, pv(SP, 'ppe'), 's');
      if (S.ninv || SP && SP.ninv) line(bs, '(b) Investments', note('Investments', ['ninv']), S.ninv, pv(SP, 'ninv'), 's');
    }
    line(bs, (S.nca || SP && SP.nca ? '(2)' : '(1)') + ' Current assets', '', S.ca, pv(SP, 'ca'), 'b');
    var nInv = note('Inventories', [], function () { return [{ l: 'Closing stock (as valued and certified by the management)', a: X.cs, b: FP ? X.pcs : null, c: 'm' }]; });
    line(bs, '(a) Inventories', nInv, S.inv, pv(SP, 'inv'), 's');
    line(bs, '(b) Trade receivables', note('Trade receivables', ['trec']), S.trec, pv(SP, 'trec'), 's');
    line(bs, '(c) Cash and cash equivalents', note('Cash and cash equivalents', ['cash']), S.cash, pv(SP, 'cash'), 's');
    line(bs, '(d) Short-term loans and advances, other current assets', note('Short-term loans and advances, other current assets', ['oca']), S.oca, pv(SP, 'oca'), 's');
    line(bs, 'TOTAL', '', S.assets, pv(SP, 'assets'), 't');
    if (Math.abs(S.diff) >= 0.5 || SP && Math.abs(SP.diff) >= 0.5) line(bs, 'Difference (the trial balance does not agree)', '', S.diff, pv(SP, 'diff'), 'bad');
    /* statement of profit and loss */
    line(pl, 'I. Revenue from operations', note('Revenue from operations', ['rev'], null, function () { return false; }), L.rev, pv(LP, 'rev'), 'b');
    line(pl, 'II. Other income', note('Other income', ['oinc']), L.oinc, pv(LP, 'oinc'), 'b');
    line(pl, 'III. Total income (I + II)', '', L.income, pv(LP, 'income'), 't');
    line(pl, 'IV. Expenses', '', null, null, 'h');
    if (L.mat || LP && LP.mat) line(pl, 'Cost of materials consumed', note('Cost of materials consumed', ['mat']), L.mat, pv(LP, 'mat'), 's');
    line(pl, 'Purchases of stock-in-trade', note('Purchases of stock-in-trade', ['pur']), L.pur, pv(LP, 'pur'), 's');
    var nChg = note('Changes in inventories of stock-in-trade', [], function () {
      var os = X.rows.filter(function (x) { return x.g === 'osk'; }).reduce(function (a, x) { return a + x.dr - x.cr; }, 0), pos = X.prow ? X.prow.filter(function (x) { return x.g === 'osk'; }).reduce(function (a, x) { return a + x.dr - x.cr; }, 0) : null;
      return [{ l: 'Opening stock', a: r2(os), b: FP ? r2(pos) : null, c: 'm' }, { l: 'Less: closing stock', a: -X.cs, b: FP ? -X.pcs : null, c: 'm' }];
    });
    line(pl, 'Changes in inventories of stock-in-trade', nChg, L.chg, pv(LP, 'chg'), 's');
    line(pl, 'Employee benefits expense', note('Employee benefits expense', ['emp']), L.emp, pv(LP, 'emp'), 's');
    line(pl, 'Finance costs', note('Finance costs', ['fin']), L.fin, pv(LP, 'fin'), 's');
    line(pl, 'Depreciation and amortisation expense', note('Depreciation and amortisation expense', ['dep']), L.dep, pv(LP, 'dep'), 's');
    line(pl, 'Other expenses', note('Other expenses', ['oth']), L.oth, pv(LP, 'oth'), 's');
    line(pl, 'Total expenses (IV)', '', L.exp, pv(LP, 'exp'), 't');
    line(pl, 'V. Profit before tax (III - IV)', '', L.pbt, pv(LP, 'pbt'), 'b');
    if (L.tax || LP && LP.tax) line(pl, 'VI. Tax expense', note('Tax expense', ['tax']), L.tax, pv(LP, 'tax'), 's');
    line(pl, L.profit < 0 ? 'VII. Loss for the year' : 'VII. Profit for the year', '', L.profit, pv(LP, 'profit'), 't');
    return { bs: bs, pl: pl, notes: notes };
  }
  /* key ratios (Schedule III Division I list; auditcore.js NSAudit.ratios). Two need figures a trial balance does not have. */
  function ratios(X) {
    if (!window.NSAudit) return [];
    return NSAudit.ratios(B.ratioInput(X.F), X.FP ? B.ratioInput(X.FP) : null).filter(function (r) { return r.k !== 'dscr' && r.k !== 'roi'; });
  }
  function rv(v, k) { return v == null || !isFinite(v) ? '—' : /roe|npr|roce/.test(k) ? (Math.round(v * 100) / 100).toFixed(2) + '%' : (Math.round(v * 100) / 100).toFixed(2); }

  function heads2(X) { return ['Particulars', 'Note', 'As at ' + fd(X.end) + ' (₹)'].concat(X.FP ? ['As at ' + fd(X.pend) + ' (₹)'] : []); }
  function pheads(X) { return ['Particulars', 'Note', 'Year ended ' + fd(X.end) + ' (₹)'].concat(X.FP ? ['Year ended ' + fd(X.pend) + ' (₹)'] : []); }
  function table(rows, hd, cls) {
    return '<table class="tbl tbf-st ' + (cls || '') + '"><thead><tr>' + hd.map(function (h, i) { return '<th class="' + (i < 1 ? 'l' : i === 1 ? 'nt' : 'n') + '">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        if (r.c === 'h') return '<tr class="sec"><th class="l" colspan="' + hd.length + '">' + esc(r.l) + '</th></tr>';
        return '<tr class="' + (r.c === 't' ? 'tot' : r.c === 'b' ? 'b' : r.c === 'bad' ? 'bad' : '') + '"><th scope="row" class="l' + (r.c === 's' || r.c === 'm' ? ' sub' : '') + '">' + esc(r.l) + '</th>' + (hd.length > 3 || hd[1] === 'Note' ? '<td class="nt">' + esc(r.n || '') + '</td>' : '') + '<td class="n">' + m(r.a) + '</td>' + (hd.length > 3 ? '<td class="n">' + (r.b == null ? '' : m(r.b)) + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table>';
  }
  function notesHtml(X, M) {
    var hd = ['Particulars', '', fd(X.end) + ' (₹)'].concat(X.FP ? [fd(X.pend) + ' (₹)'] : []);
    return M.notes.map(function (n) {
      return '<h4>Note ' + n.no + ': ' + esc(n.title) + '</h4>' + '<table class="tbl tbf-st"><thead><tr><th class="l">Particulars</th><th class="n">' + esc(hd[2]) + '</th>' + (X.FP ? '<th class="n">' + esc(hd[3]) + '</th>' : '') + '</tr></thead><tbody>' +
        n.rows.map(function (r) { return '<tr class="' + (r.c === 't' ? 'tot' : '') + '"><th scope="row" class="l' + (r.c === 't' ? '' : ' sub') + '">' + esc(r.l) + '</th><td class="n">' + m(r.a) + '</td>' + (X.FP ? '<td class="n">' + (r.b == null ? '' : m(r.b)) + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table>';
    }).join('');
  }
  function ratiosHtml(X, RT) {
    if (!RT.length) return '';
    return '<table class="tbl tbf-st"><thead><tr><th class="l">Ratio</th><th class="l">How it is worked out</th><th class="n">' + esc(fd(X.end)) + '</th>' + (X.FP ? '<th class="n">' + esc(fd(X.pend)) + '</th><th class="n">Change</th>' : '') + '</tr></thead><tbody>' +
      RT.map(function (r) { return '<tr' + (r.explain ? ' class="low"' : '') + '><th scope="row" class="l">' + esc(r.name) + '</th><td class="l soft">' + esc(r.formula) + '</td><td class="n">' + rv(r.cy, r.k) + '</td>' + (X.FP ? '<td class="n">' + rv(r.py, r.k) + '</td><td class="n">' + (r.ch == null ? '—' : (Math.round(r.ch * 10) / 10) + '%') + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table>' +
      '<p class="soft">Averages use last year\'s and this year\'s figures when last year is given. Debt service coverage and return on investment are left out: they need the loan principal repaid and income from investments, which a trial balance does not show. A change over 25% is marked: Schedule III asks for the reason in the notes.</p>';
  }
  /* T format (NSTF / NSTFV): this year, then last year */
  function tf(X, py) {
    var rows = py ? X.prow : X.rows, cs = py ? X.pcs : X.cs, R = NSTF.tradingPL(rows, cs, {}), open = {};
    rows.forEach(function (x) { if (x.g === 'cap') open[x.k] = r2((open[x.k] || 0) + x.cr - x.dr); });
    return { R: R, BS: NSTF.balanceSheet(rows, cs, R.net, { capOpen: open }) };
  }
  function capName(n) { var s = String(n).replace(/\b(capital|a\/c|account)\b/gi, ' ').replace(/['’]s\b/g, '').replace(/\s+/g, ' ').trim(); return s || n; }
  function tfHtml(X, what, en) {
    var o = { name: function (r) { return r.g === 'cap' ? capName(r.name) : r.name; } }; if (en) o.en = true;
    var A = tf(X), h = NSTFV.html(what === 'bs' ? A.BS : A.R, what === 'bs' ? 'bs' : 'tpl', o);
    if (X.FP) { var Bp = tf(X, true); h += '<h4>' + esc('Previous year: ' + (what === 'bs' ? 'as at ' + fd(X.pend) : 'year ended ' + fd(X.pend))) + '</h4>' + NSTFV.html(what === 'bs' ? Bp.BS : Bp.R, what === 'bs' ? 'bs' : 'tpl', o); }
    return h;
  }

  function resultHtml(X) {
    var M = model(X), RT = ratios(X), L = X.F.pl, ok = Math.abs(X.F.bs.diff) < 0.5;
    var tiles = '<div class="tiles"><div class="tile"><span>' + esc(t('tbp.t_rev')) + '</span><b>' + NS.money(L.rev) + '</b></div><div class="tile"><span>' + esc(t('tbp.t_gross')) + '</span><b>' + NS.money(X.fmt === 't' ? tf(X).R.gross : L.gross) + '</b></div>' +
      '<div class="tile' + (L.profit < 0 ? ' neg' : ' ok') + '"><span>' + esc(t(L.profit < 0 ? 'tbp.t_loss' : 'tbp.t_profit')) + '</span><b>' + NS.money(Math.abs(L.profit)) + '</b></div>' +
      '<div class="tile' + (ok ? ' ok' : ' warn') + '"><span>' + esc(t('tbp.t_bs')) + '</span><b>' + esc(ok ? t('tbp.agrees') : NS.money(X.F.bs.diff)) + '</b></div></div>';
    var TABS = [['bs', 'tbp.tab_bs'], ['pl', 'tbp.tab_pl'], ['notes', 'tbp.tab_notes'], ['ratios', 'tbp.tab_ratios'], ['tb', 'tbp.tab_tb']];
    var seg = '<div class="seg tf-fmt" role="group" aria-label="' + esc(t('tbp.fmt')) + '">' + [['v', 'tbp.f_v'], ['t', 'tbp.f_t']].map(function (f) { return '<button type="button" class="btn sm" data-fmt="' + f[0] + '" aria-pressed="' + (X.fmt === f[0]) + '">' + esc(t(f[1])) + '</button>'; }).join('') + '</div>';
    var nav = '<div class="tbf-tabs" role="tablist">' + TABS.map(function (x) { return '<button type="button" role="tab" class="btn sm" data-tab="' + x[0] + '" aria-selected="' + (tab === x[0]) + '">' + esc(t(x[1])) + '</button>'; }).join('') + '</div>';
    var body = '';
    if (tab === 'bs') body = X.fmt === 't' ? '<div class="tbl-wrap">' + tfHtml(X, 'bs') + '</div>' : '<div class="tbl-wrap">' + table(M.bs, heads2(X)) + '</div>';
    else if (tab === 'pl') body = X.fmt === 't' ? '<div class="tbl-wrap">' + tfHtml(X, 'pl') + '</div>' : '<div class="tbl-wrap">' + table(M.pl, pheads(X)) + '</div>';
    else if (tab === 'notes') body = '<div class="tbl-wrap tbf-notes">' + notesHtml(X, M) + '</div>';
    else if (tab === 'ratios') body = '<div class="tbl-wrap">' + ratiosHtml(X, RT) + '</div>';
    else body = tbHtml(X);
    var note = X.fmt === 't' ? t('tbp.tnote') : t(X.co ? 'tbp.vnote' : 'tbp.vnote2');
    return '<h3 data-i18n="tbp.result">' + esc(t('tbp.result')) + '</h3>' + tiles + seg + '<p class="hint">' + esc(note) + '</p>' + nav + '<div class="tbf-body">' + body + '</div>' +
      '<div class="btns"><button type="button" class="btn primary" data-f="print">' + esc(t('tbp.print')) + '</button><button type="button" class="btn" data-f="pdf">' + esc(t('tbp.pdf')) + '</button><button type="button" class="btn" data-f="xlsx">' + esc(t('tbp.xlsx')) + '</button>' +
      (Object.keys(heads()).length ? '<button type="button" class="btn sm danger" data-f="forget">' + esc(t('tbp.forget')) + '</button>' : '') + '</div>' +
      '<p class="soft">' + esc(t('tbp.notaudit')) + '</p><div class="tbf-print">' + sheet(X, M, RT) + '</div>';
  }
  function tbHtml(X) {
    var L = X.Pl.lines;
    return '<p class="hint">' + esc(t('tbp.tbh')) + '</p><div class="tbl-wrap"><table class="tbl"><thead><tr><th class="l">' + esc(t('tbp.ledger')) + '</th><th class="l">' + esc(t('tbp.group')) + '</th><th class="l">' + esc(t('tbp.head')) + '</th><th class="n">' + esc(t('tbp.dr')) + '</th><th class="n">' + esc(t('tbp.cr')) + '</th>' +
      (X.R.hasPY ? '<th class="n">' + esc(t('tbp.pdr')) + '</th><th class="n">' + esc(t('tbp.pcr')) + '</th>' : '') + '<th></th></tr></thead><tbody>' +
      L.map(function (x) {
        return '<tr' + (!x.g ? ' class="low"' : '') + '><th scope="row" class="l">' + esc(x.name) + '</th><td class="l">' + esc(x.group) + '</td><td class="l">' + esc(x.g ? t('tbp.g_' + curHead(x).replace(':', '_')) : t('tbp.noplace')) + (x.why === 'map' ? ' <span class="pill">' + esc(t('tbp.yours')) + '</span>' : '') + '</td>' +
          '<td class="n">' + m(x.dr || '') + '</td><td class="n">' + m(x.cr || '') + '</td>' + (X.R.hasPY ? '<td class="n">' + m(x.pdr || '') + '</td><td class="n">' + m(x.pcr || '') + '</td>' : '') +
          '<td><button type="button" class="btn sm" data-chg="' + x.i + '">' + esc(t('tbp.change')) + '</button></td></tr>';
      }).join('') + '</tbody><tfoot><tr><th class="l" colspan="3">' + esc(t('tbp.total')) + '</th><th class="n">' + m(X.Pl.dr) + '</th><th class="n">' + m(X.Pl.cr) + '</th>' + (X.R.hasPY ? '<th class="n">' + m(X.Pl.pdr) + '</th><th class="n">' + m(X.Pl.pcr) + '</th>' : '') + '<th></th></tr></tfoot></table></div>';
  }
  /* the English paper: balance sheet, profit and loss, notes, ratios (and the T format pages when that is chosen) */
  function sheet(X, M, RT) {
    var top = function (what) { return '<div class="st-hd"><div><h3>' + esc(X.name || 'Final accounts') + '</h3></div><div class="r"><b>' + esc(what) + '</b></div></div>'; };
    var pb = '<div class="pb"></div>', s = '<div class="stsheet" data-tbf-sheet>';
    if (X.fmt === 't') s += top('Trading and Profit and Loss Account for the year ended ' + fd(X.end)) + tfHtml(X, 'pl', 1) + pb + top('Balance Sheet as at ' + fd(X.end)) + tfHtml(X, 'bs', 1);
    else s += top('Balance Sheet as at ' + fd(X.end)) + table(M.bs, heads2(X)) + pb + top('Statement of Profit and Loss for the year ended ' + fd(X.end)) + table(M.pl, pheads(X));
    s += pb + top('Notes to the accounts') + notesHtml(X, M) + (RT.length ? pb + top('Key ratios') + ratiosHtml(X, RT) : '');
    return s + '<p class="soft">Prepared from the trial balance in ' + esc(X.R.found.filter(function (f) { return f.kind; }).map(function (f) { return f.name; }).join(', ')) + '. Closing stock as typed. Not audited.</p>' + NS.creditLine('st-ft') + '</div>';
  }
  function xlsx() {
    var X = RES; if (!X) return;
    var M = model(X), RT = ratios(X), py = !!X.FP;
    function rows(arr, hd) { return [hd].concat(arr.map(function (r) { return [r.c === 's' || r.c === 'm' ? '    ' + r.l : r.l, r.n || '', r.a == null ? '' : r.a].concat(py ? [r.b == null ? '' : r.b] : []); })); }
    var notes = [['Note', 'Particulars', 'This year'].concat(py ? ['Last year'] : [])];
    M.notes.forEach(function (n) { notes.push([n.no, n.title, '', '']); n.rows.forEach(function (r) { notes.push(['', r.c === 't' ? 'Total' : '    ' + r.l, r.a == null ? '' : r.a].concat(py ? [r.b == null ? '' : r.b] : [])); }); notes.push([]); });
    var sh = [];
    if (X.fmt === 't') { var A = tf(X); sh.push(['Trading and P&L', NSTFV.rows(A.R, 'tpl'), [40, 14, 14, 40, 14, 14]], ['Balance Sheet (T)', NSTFV.rows(A.BS, 'bs'), [40, 14, 14, 40, 14, 14]]); }
    sh.push(['Balance Sheet', rows(M.bs, heads2(X)), [58, 8, 18, 18]], ['Profit and Loss', rows(M.pl, pheads(X)), [58, 8, 18, 18]], ['Notes', notes, [8, 60, 18, 18]]);
    if (RT.length) sh.push(['Ratios', [['Ratio', 'How it is worked out', 'This year'].concat(py ? ['Last year', 'Change %'] : [])].concat(RT.map(function (r) { return [r.name, r.formula, r.cy == null ? '' : r2(r.cy)].concat(py ? [r.py == null ? '' : r2(r.py), r.ch == null ? '' : r2(r.ch)] : []); })), [36, 60, 14, 14, 12]]);
    sh.push(['Trial balance', [['Ledger', 'Group', 'Head', 'Debit', 'Credit'].concat(py ? ['Last year debit', 'Last year credit'] : [])].concat(X.Pl.lines.map(function (x) { return [x.name, x.group, x.g ? t('tbp.g_' + curHead(x).replace(':', '_')) : 'Not placed', x.dr || '', x.cr || ''].concat(py ? [x.pdr || '', x.pcr || ''] : []); })), [40, 26, 34, 16, 16, 16, 16]]);
    xl('final-accounts-' + (X.name || 'business').replace(/[^\w-]+/g, '-').toLowerCase() + '-' + X.end + '.xlsx', sh.map(function (x) { return { name: x[0], rows: x[1] }; }));
  }

  /* ---------- the column screen (a sheet it could not read, or one read wrongly) ---------- */
  var CK = ['name', 'group', 'dr', 'cr', 'bal', 'side', 'pdr', 'pcr', 'pbal'];
  function colsDlg(i, py) {
    var list = py ? PY : CY, R = py ? RES.R.pyRead : RES.R, f = R && R.found[i]; if (!f) return;
    var sh = list.filter(function (s) { return s.name === f.name; })[0]; if (!sh || !sh.rows) { NS.toast(t('tbp.colsxml'), 'bad'); return; }
    var rows = sh.rows.filter(function (r) { return r && r.some(function (c) { return String(c == null ? '' : c).trim(); }); });
    var hr = f.kind ? f.row : 0, map = f.map || {}, width = Math.max.apply(null, rows.slice(0, 30).map(function (r) { return r.length; }).concat([1]));
    var opts = function (k) { var s = '<option value="">—</option>'; for (var c = 0; c < width; c++) s += '<option value="' + c + '"' + (map[k] === c ? ' selected' : '') + '>' + esc(t('tbp.colno', { n: c + 1 })) + ': ' + esc(String(rows[hr] && rows[hr][c] != null ? rows[hr][c] : '').slice(0, 30)) + '</option>'; return s; };
    var d = document.createElement('dialog'); d.className = 'hub-dlg tbf-dlg';
    d.innerHTML = '<div class="dlg-hd"><h2>' + esc(t('tbp.colst', { f: f.name })) + '</h2><button type="button" class="icon-btn" data-x aria-label="Close">✕</button></div><form method="dialog"><p class="soft">' + esc(t('tbp.colsh')) + '</p>' +
      '<div class="tbl-wrap"><table class="tbl"><tbody>' + rows.slice(0, 8).map(function (r, ri) { return '<tr><th class="l">' + (ri + 1) + '</th>' + r.slice(0, 10).map(function (c) { return '<td class="l">' + esc(String(c == null ? '' : c).slice(0, 24)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="fg"><div class="f"><label for="tbf-hr">' + esc(t('tbp.hrow')) + '</label><input id="tbf-hr" type="number" min="1" value="' + (hr + 1) + '"></div>' +
      CK.map(function (k) { return '<div class="f"><label for="tbf-c-' + k + '">' + esc(t('tbp.c_' + k)) + '</label><select id="tbf-c-' + k + '">' + opts(k) + '</select></div>'; }).join('') + '</div>' +
      '<div class="btns"><button class="btn primary" value="ok">' + esc(t('tbp.usecols')) + '</button><button type="button" class="btn" data-x>' + esc(t('tbp.cancel')) + '</button></div></form>';
    document.body.appendChild(d); d.showModal();
    $$('[data-x]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    d.addEventListener('close', function () {
      if (d.returnValue === 'ok') {
        var row = Math.max(0, (+$('#tbf-hr', d).value || 1) - 1), mp = {};
        CK.forEach(function (k) { var v = $('#tbf-c-' + k, d).value; if (v !== '') mp[k] = +v; });
        if (!('name' in mp) || !('dr' in mp || 'cr' in mp || 'bal' in mp)) { NS.toast(t('tbp.colsneed'), 'bad'); d.remove(); return; }
        var heads = B.headsAt(rows, row), sig = B.sig(heads), L = lays(); L[sig] = { map: mp }; ls('ns-tb-lay', L);
        ST = ST || {}; var fk = py ? 'forcePy' : 'force'; ST[fk] = ST[fk] || {}; ST[fk][f.name] = { row: row, map: mp, heads: heads, sig: sig, remembered: true, ok: true };
        NS.toast(t('tbp.colsok')); run();
      }
      d.remove();
    });
  }
  function chgDlg(i) {
    var x = RES.Pl.lines.filter(function (y) { return y.i === i; })[0]; if (!x) return;
    var d = document.createElement('dialog'); d.className = 'hub-dlg tbf-dlg';
    d.innerHTML = '<div class="dlg-hd"><h2>' + esc(x.name) + '</h2><button type="button" class="icon-btn" data-x aria-label="Close">✕</button></div><form method="dialog"><p class="soft">' + esc(t('tbp.chgh', { g: x.group || '—' })) + '</p>' +
      '<div class="f"><label for="tbf-cg">' + esc(t('tbp.head')) + '</label>' + headSel('tbf-cg', curHead(x)) + '</div><div class="btns"><button class="btn primary" value="ok">' + esc(t('tbp.save')) + '</button><button type="button" class="btn" data-x>' + esc(t('tbp.cancel')) + '</button></div></form>';
    document.body.appendChild(d); d.showModal();
    $$('[data-x]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    d.addEventListener('close', function () { if (d.returnValue === 'ok') remember(x.name, $('#tbf-cg', d).value); d.remove(); });
  }
  function remember(name, h) {
    var M = heads(); if (h) M[key(name)] = h; else delete M[key(name)];
    ls('ns-tb-map', M); run();
  }

  /* ---------- events ---------- */
  function onChange(e) {
    var el = e.target;
    if (el.id === 'tbf-in') { load(el.files, 'cy'); el.value = ''; }
    else if (el.id === 'tbf-py') { load(el.files, 'py'); el.value = ''; }
    else if (el.matches('[data-map]')) { if (el.value) remember(el.getAttribute('data-map'), el.value); }
    else if (el.id === 'tbf-name' || el.id === 'tbf-kind') { var s = set(); s.name = $('#tbf-name', BOX).value.trim(); s.kind = $('#tbf-kind', BOX).value; if (el.id === 'tbf-kind') s.fmt = ''; ls('ns-tb-set', s); run(); }
    else if (el.id === 'tbf-end') { ST = ST || {}; ST.end = el.value || ''; run(); }
    else if (el.id === 'tbf-cs' || el.id === 'tbf-pcs') { ST = ST || {}; var v = el.value.trim(); ST[el.id === 'tbf-cs' ? 'cs' : 'pcs'] = v === '' ? null : r2(NS.num(v)); run(); }
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b) return;
    var f = b.getAttribute('data-f');
    if (f === 'sample') sample();
    else if (f === 'dlsample') dlSample();
    else if (f === 'clear') { CY = []; PY = []; ST = null; RES = null; $$('.tbf-fn', BOX).forEach(function (s) { s.textContent = ''; }); run(); }
    else if (f === 'print') { document.documentElement.classList.add('tbf-printing'); window.print(); }
    else if (f === 'pdf') { var n = $('[data-tbf-sheet]', BOX); if (n) NS.sharePdf([n], (RES.name || 'final accounts') + ' ' + RES.end, 'a4', 'Final accounts', 'Final accounts'); }
    else if (f === 'xlsx') xlsx();
    else if (f === 'forget') { if (NS.okSync ? NS.okSync(t('tbp.forgetq')) : confirm(t('tbp.forgetq'))) { ls('ns-tb-map', null); run(); } }
    else if (b.hasAttribute('data-fmt')) { var s = set(); s.fmt = b.getAttribute('data-fmt'); ls('ns-tb-set', s); run(); }
    else if (b.hasAttribute('data-tab')) { tab = b.getAttribute('data-tab'); run(); var tb = $('[data-tab="' + tab + '"]', BOX); if (tb) tb.focus(); }
    else if (b.hasAttribute('data-cols')) colsDlg(+b.getAttribute('data-cols'), b.getAttribute('data-py') === '1');
    else if (b.hasAttribute('data-chg')) chgDlg(+b.getAttribute('data-chg'));
  }
  window.addEventListener('afterprint', function () { document.documentElement.classList.remove('tbf-printing'); });

  function init() {
    BOX = panel();
    document.addEventListener('ns-lang', function () { run(); });
    /* ?try=sample opens the sample at once (links from the guides) */
    if (/[?&]try=sample\b/.test(location.search)) sample();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.NSTBF = { sample: sample, load: load, res: function () { return RES; } };
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* altkeys.js */
try{(function(){if(window.NSAlt)return;var g=window.NS=window.NS||{},T=document.documentElement,m="SPNDEAXLWVBKCMORTHYIJUQ".split(""),x=[[/\bsave\b|^ok$|^done$|^accept|^apply|^update\b|^confirm|^yes\b/,"S"],[/\bprint\b/,"P"],[/\bpreview\b|\bview\b|^open\b|^show\b/,"V"],[/\badd (a )?(line|row)\b/,"A"],[/^\+?\s*new\b|\bcreate\b|^\+?\s*add (a |an )?(new |party|item|ledger|business|customer|supplier|employee|bank|group)/,"N"],[/\bdelete\b|\bremove\b|\bclear\b/,"D"],[/^edit\b|\bmodify\b|^change\b/,"E"],[/^\+?\s*add\b/,"A"],[/\bexcel\b|\bexport\b|\bdownload\b|\bcsv\b|\bpdf\b/,"X"],[/\blist\b|\bregister\b/,"L"],[/whatsapp|\bshare\b|\bsend\b|\bemail\b|\bmail\b/,"W"],[/^back\b|^previous\b|^prev\b/,"B"],[/\bsearch\b|\bfind\b/,"K"],[/^cancel\b|^close\b|^no\b|^not now|^later\b|^skip\b/,"C"],[/\bsettings?\b|\bconfigur|\boptions?\b/,"O"],[/\bhelp\b|\bguide\b/,"H"],[/\bcopy\b|\bduplicate\b|\brepeat\b/,"Y"],[/\bnext\b|\bforward\b/,"T"],[/^first\b/,"I"],[/^last\b/,"U"],[/\breceive|\bmoney in\b|\breceipt\b/,"R"],[/\bmoney (out|paid)\b|\bpay\b|\bpayment\b/,"Y"],[/\bmore\b|\bmenu\b/,"M"],[/\bfilter\b|\bperiod\b|\bdate\b/,"Q"]],M='a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=menuitem],[role=option],[role=switch],[tabindex]:not([tabindex="-1"])',f=null,h="",y=!1,w=!1,S=0,s=null;function K(e){if(e.disabled||e.closest('[hidden],[inert],[aria-hidden="true"],.ns-alt'))return null;for(var t=e.closest("details");t;t=t.parentElement&&t.parentElement.closest("details"))if(!t.open&&!(e.closest("summary")&&e.closest("summary").parentElement===t))return null;e.matches("input[type=radio],input[type=checkbox]")&&e.closest("label")&&!e.offsetWidth&&(e=e.closest("label"));var r=e.getBoundingClientRect(),n=e.closest(".sc-panel"),a=n&&n.getBoundingClientRect();if(a&&a.width>2&&r.height>=2&&(r.top<a.top||r.bottom>a.bottom))return{el:e,r,off:1};if(r.width<2||r.height<2||r.bottom<0||r.right<0||r.top>innerHeight||r.left>innerWidth)return null;var c=getComputedStyle(e);if(c.visibility==="hidden")return null;for(var l=e;l&&l!==document.body;l=l.parentElement)if(+getComputedStyle(l).opacity==0)return null;var p=Math.min(Math.max(r.left+Math.min(r.width/2,12),1),innerWidth-1),d=Math.min(Math.max(r.top+r.height/2,1),innerHeight-1),u=document.elementFromPoint(p,d);if(!u||u!==e&&!e.contains(u)){var v=e.labels&&e.labels[0];if(!(v&&(v===u||v.contains(u))))return null}return{el:e,r}}var $={sale:"SA",pbill:"PB",min:"MI",mout:"MO",contra:"CO",exp:"EX"},D={party:"NP",item:"NI"},R={"#dues":"DU","#stock":"SK","#books":"CB","#parties":"PA","#dlist":"DR","#clist":"CR","#fin/tb":"TB","#fin/bs":"BS","#fin/pl":"PL","#b2jv":"JE"};function B(e){if(!e.closest(".sc-panel"))return"";if(e.hasAttribute("data-sc-cust"))return"ZCU";var t=e.getAttribute("data-sccode")||"";if(!t){var r=/Alt\+G\s+([A-Z]{2})\b/.exec((e.querySelector("kbd")||{}).textContent||"");t=r?r[1]:""}return!t&&e.hasAttribute("data-dform")&&(t=$[e.getAttribute("data-dform")]||""),!t&&e.hasAttribute("data-qnew")&&(t=D[e.getAttribute("data-qnew")]||""),t||(t=R[e.getAttribute("href")||""]||""),/^[A-Z]{2}$/.test(t)?"Z"+t:""}function H(e){var t="";if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)){var r=e.labels&&e.labels[0];if(t=e.getAttribute("aria-label")||r&&r.innerText||e.placeholder||e.title||"",!t&&e.type&&/^(submit|button)$/.test(e.type)&&(t=e.value),!t){var n=e.closest("label,.fld,.field,.f");t=n?n.innerText:""}}else t=e.getAttribute("aria-label")||e.innerText||e.title||e.value||"";return String(t||"").replace(/\s+/g," ").trim().slice(0,60)}function q(e){var t=g.meaning?g.meaning(e):"";return((t?t.replace(/^\S+\s/,"")+" | ":"")+e).toLowerCase()}function W(){var e=Array.prototype.filter.call(document.querySelectorAll(".mb-drop,[role=menu]"),function(n){return!n.offsetWidth||n.closest("[hidden]")||getComputedStyle(n).visibility==="hidden"?!1:Array.prototype.some.call(n.querySelectorAll(M),function(a){return!!K(a)})}).pop();if(e)return e;var t=Array.prototype.filter.call(document.querySelectorAll("dialog[open]"),function(n){return n.offsetWidth});if(t.length){var r=t.filter(function(n){return n.matches(":modal")});return r.length?r[r.length-1]:t[t.length-1]}return document.body}function I(e){return e.closest(".vs-foot,.actions,.tool-top,.dlg-foot,menu,.btns,footer.f")||e.type==="submit"?0:e.matches("input,select,textarea,[role=switch]")&&!e.closest("table,.bigtable")?1:e.matches("[role=tab],.mb-t")||e.closest("[role=tablist],.tabs,.seg")?2:e.matches(".mb-m")||e.matches("button,.btn,[role=button],input,select,textarea")&&!e.closest("#ns-side,header,.sbar,nav")?3:e.closest("header,.mb,.menubar,.dk-top")?4:e.closest("#ns-side")?6:e.closest(".sbar,footer,.ft")?8:5}function A(){var e=W(),t=new Set,r=[];return Array.prototype.forEach.call(e.querySelectorAll(M),function(n){if(!n.closest(".lang-list")){var a=K(n);!a||t.has(a.el)||(t.add(a.el),a.label=H(a.el),!(!a.label&&!a.el.matches("input,select,textarea"))&&(a.rank=I(a.el),a.mean=q(a.label),r.push(a)))}}),r.sort(function(n,a){return n.rank-a.rank||n.r.top-a.r.top||n.r.left-a.r.left}),{scope:e,items:r}}function E(e){var t={},r=[],n=[],a=e.length>m.length?m.length-3:m.length;function c(i,o){return!o||t[o]||m.indexOf(o)<0||r.length>=a?!1:(t[o]=i,i.key=o,r.push(i),!0)}var l=0;e.forEach(function(i){i.rank===6&&i.el.matches("#ns-side a[data-sec]")&&l<9&&!(g.featHidden&&g.featHidden(i.el))&&(l++,i.key=String(l),i.side=1)});var p={},d=Array.prototype.slice.call(document.querySelectorAll(".sc-panel .sc-i"));e.filter(function(i){return!i.key&&i.el.closest(".sc-panel")&&!i.el.hasAttribute("data-sc-cust")}).forEach(function(i){var o=d.indexOf(i.el);o>=0&&o<10&&(i.key="Z"+(o+1)%10)}),e.forEach(function(i){var o=!i.key&&B(i.el);o&&!p[o]&&(p[o]=1,i.key=o)});var u=e.filter(function(i){return!i.key&&i.rank<6});u.forEach(function(i){for(var o=0;o<x.length;o++)if(x[o][0].test(i.mean)){c(i,x[o][1]);break}}),u.forEach(function(i){if(!i.key){var o=(i.mean.split(" | ")[0]||i.label).toUpperCase(),G=o.match(/[A-Z]+/g)||[];if(!G.some(function(X){return c(i,X[0])})){for(var P=0;P<o.length;P++)if(c(i,o[P]))return}}}),u.forEach(function(i){i.key||n.push(i)}),e.forEach(function(i){!i.key&&i.rank>=6&&n.push(i)});var v=m.filter(function(i){return!t[i]}),N=0;return n.forEach(function(i){if(!(r.length<a&&!v.length)&&v.length){var o=v[Math.floor(N/m.length)];o&&(i.key=o+m[N%m.length],N++)}}),e.filter(function(i){return i.key})}function Z(e){if(s&&s.remove(),s=document.createElement("div"),s.className="ns-alt",s.setAttribute("aria-hidden","true"),s.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:2147483646;background:none;border:0;margin:0;padding:0;width:auto;height:auto;overflow:visible;max-width:none;max-height:none",document.body.appendChild(s),e!==document.body&&s.showPopover)try{s.setAttribute("popover","manual"),s.showPopover()}catch{}return s}function U(e){if(e.key.length!==1||/^\d$/.test(e.key))return null;for(var t=document.createTreeWalker(e.el,NodeFilter.SHOW_TEXT),r,n=null;r=t.nextNode();)if(!(!r.parentElement||r.parentElement.closest("svg"))){var a=r.textContent,c=new RegExp("(^|[^A-Za-z])("+e.key+")","i"),l=c.exec(a);if(l){n=[r,l.index+l[1].length];break}if(!n){var p=a.toUpperCase().indexOf(e.key);p>=0&&(n=[r,p])}}if(!n)return null;var d=document.createRange();d.setStart(n[0],n[1]),d.setEnd(n[0],n[1]+1);var u=d.getBoundingClientRect();return u.width?u:null}function k(){var e=A(),t=E(e.items);if(!t.length)return!1;var r=Z(e.scope);t.forEach(function(a){if(!a.off){var c=document.createElement("span");c.className="ns-alt-k"+(a.key.length>1?" alt-two":"")+(a.side?" alt-side":""),c.textContent=a.key,c.setAttribute("data-k",a.key);var l=Math.max(2,a.r.top-7),p=Math.max(2,a.r.left-6);a.side&&(l=a.r.top+(a.r.height-18)/2,p=Math.max(2,a.r.right-22)),c.style.top=l+"px",c.style.left=p+"px",r.appendChild(c);var d=U(a);if(d){var u=document.createElement("i");u.className="ns-alt-u",u.style.cssText="top:"+(d.bottom-1)+"px;left:"+d.left+"px;width:"+d.width+"px",r.appendChild(u)}}});var n=document.createElement("div");return n.className="ns-alt-tip",n.textContent=g.t?g.t("alt.tip"):"Press a letter. Esc closes.",n.textContent==="alt.tip"&&(n.textContent="Press a letter. Esc closes."),r.appendChild(n),f={list:t,scope:e.scope},h="",T.classList.add("ns-alt-on"),!0}function b(){if(s){try{s.matches(":popover-open")&&s.hidePopover()}catch{}s.remove(),s=null}f=null,h="",T.classList.remove("ns-alt-on")}function C(e){var t=e.el;if(b(),e.side){t.click(),t.focus&&t.focus();return}if(t.matches("input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea")){t.focus();try{t.select&&!/^(date|month|time|number)$/.test(t.type)&&t.select()}catch{}return}if(t.tagName==="SELECT"){t.focus();try{t.showPicker&&t.showPicker()}catch{}return}if(t.matches("input[type=checkbox],input[type=radio],[role=switch]")){t.click(),t.focus();return}if(t.tagName==="LABEL"){t.click();var r=t.querySelector("input");r&&r.focus();return}t.focus({preventScroll:!0}),t.click(),t.matches("[aria-haspopup],.mb-m,summary")&&setTimeout(function(){f||k()},120)}function L(){!f||!s||Array.prototype.forEach.call(s.querySelectorAll(".ns-alt-k"),function(e){var t=e.getAttribute("data-k");e.classList.toggle("alt-dim",t.indexOf(h)!==0)})}function O(e){var t=e.code||"";if(/^Key[A-Z]$/.test(t))return t.slice(3);if(/^Digit[0-9]$/.test(t))return t.slice(5);if(/^Numpad[0-9]$/.test(t))return t.slice(6);var r=(e.key||"").toUpperCase();return/^[A-Z0-9]$/.test(r)?r:""}function _(e){var t=A(),r=E(t.items),n=r.filter(function(a){return a.key===e&&!a.side})[0];return n?(C(n),!0):!1}window.addEventListener("keydown",function(e){if(e.key==="Alt"||e.key==="AltGraph"){if(e.ctrlKey||e.metaKey||e.key==="AltGraph")return;if(f){e.preventDefault();return}e.repeat||(y=!0,w=!1,clearTimeout(S),S=setTimeout(function(){y&&!w&&!f&&k()},450)),e.preventDefault();return}if(y&&(w=!0),f){if(e.ctrlKey||e.metaKey){b();return}if(e.key==="Escape"){e.preventDefault(),e.stopImmediatePropagation(),b();return}if(e.key==="Backspace"){e.preventDefault(),e.stopImmediatePropagation(),h=h.slice(0,-1),L();return}var t=O(e);if(!t){/^(Shift|Control|Meta|CapsLock)$/.test(e.key)||b();return}if(e.preventDefault(),e.stopImmediatePropagation(),e.altKey&&/^\d$/.test(t)){b();return}h+=t;var r=f.list.filter(function(a){return a.key===h})[0];if(r){C(r);return}f.list.some(function(a){return a.key.indexOf(h)===0})||(h=""),L();return}if(e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!(e.getModifierState&&e.getModifierState("AltGraph"))){var n=O(e);if(!n||/^\d$/.test(n)||n==="G"||n==="F")return;if(e.repeat){e.preventDefault();return}_(n)&&(e.preventDefault(),e.stopImmediatePropagation())}},!0),window.addEventListener("keyup",function(e){if(e.key==="Alt"){clearTimeout(S);var t=y&&!w;if(y=!1,!t){f&&w&&b();return}if(e.preventDefault(),f){!s||!s._fromHold?b():s._fromHold=!1;return}k()}},!0);var F=k;k=function(){var e=F();return e&&y&&s&&(s._fromHold=!0),e},["mousedown","wheel","resize","blur"].forEach(function(e){window.addEventListener(e,function(){y=!1,f&&b()},!0)}),window.addEventListener("scroll",function(){f&&b()},!0),window.NSAlt={show:function(){return k()},hide:b,keys:function(){var e=A();return E(e.items).map(function(t){return[t.key,t.label]})},press:function(e){var t=A(),r=E(t.items).filter(function(n){return n.key===e})[0];return r&&C(r),!!r}}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* desk.js */
try{/* The software window, on every Nivesh Sahayak site (build.py adds this file and desk.css to every site, so new sites get it too).
   build.py draws the parts in the HTML: slim title bar with a menu button and the command box button, the side menu (this site's
   screens and guides, the App and saved data, every document maker, every feature site, the Nivesh Sahayak pages) and the status bar.
   This file makes them work: side menu folds to icons (Ctrl+B) or slides in on phones, the App's own screens move into the side menu,
   status bar (business, financial year, where the data is kept, online or offline, last backup), command box (Ctrl+K: every screen,
   every tool, every party and saved document, every entry form, settings), keyboard shortcuts, the Install button, and in-app confirm
   boxes (NS.ask) instead of the browser's pop-ups. Inside the App's frame (html.embed) the page shows no window parts of its own.
   It reads the App only through window.NSApp. Screen words: NS.t('desk.<key>') (English in i18n.js, other languages in engine/lang). */
(function () {
  'use strict';
  if (!window.NS || !NS.$) return;
  var $ = NS.$, $$ = NS.$$, esc = NS.esc, root = document.documentElement;
  function T(k, v) { return NS.t('desk.' + k, v); }
  function A() { return window.NSApp; }
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var SEARCH = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4';
  function ic(d) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>'; }
  /* icons for the App's own screens (the other side-menu icons are CSS masks in desk.css, by data-ic) */
  var SECIC = { home: 'home', sales: 'doc', money: 'money', dues: 'clock', buy: 'cart', parties: 'people', cash: 'bank', chq: 'cheque', books: 'book', khata: 'book', preg: 'cart', ebook: 'cart',
    day: 'calendar', inbox: 'save', mkimp: 'data', mig: 'data', msg: 'msg', pd: 'doc', env: 'doc', lh: 'doc', tools: 'layers', repeat: 'repeat', reports: 'chart', b2jv: 'journal', b2fa: 'asset', b2gd: 'box', b2make: 'factory', b2profit: 'trend', b2sman: 'badge', b2year: 'calendar', grp: 'layers', fin: 'scale', fam: 'factory', capl: 'coins', b2job: 'wrench', ledger: 'book', move: 'trend', st: 'list', stf: 'badge', acx: 'tax', tdsr: 'tax', gststk: 'tax', gtds: 'tax', isd: 'tax', charts: 'chart', pdffill: 'doc', ftools: 'wrench', features: 'toggle', bimp: 'bimport', itx: 'itax', msme: 'coins', limits: 'scale', trust: 'coins', warr: 'wrench', fees: 'cap', packs: 'pack', cadb: 'dash', cadoc: 'folder', cagst: 'tax', cacom: 'chat', saved: 'save',
    entries: 'list', low: 'alert', biz: 'shop', party: 'people', pgroups: 'list', item: 'box', igroups: 'list', doc: 'doc', settings: 'set', backup: 'data', bin: 'trash', log: 'clock' };
  /* screen lists that stay inside the page (my., the stock site...) get the same icons */
  function secIcons() { $$('.hub-nav a[data-sec]:not([data-ic])').forEach(function (a) { var k = SECIC[a.getAttribute('data-sec')]; if (k) a.setAttribute('data-ic', k); }); }

  /* ---------- in-app confirm box: NS.ask(message, {ok, no, danger}) -> Promise<boolean> ---------- */
  var askDlg;
  NS.ask = function (msg, o) {
    o = o || {};
    if (!askDlg) {
      askDlg = NS.el('dialog', { id: 'desk-ask', class: 'desk-ask', 'aria-labelledby': 'desk-ask-m' });
      askDlg.innerHTML = '<p id="desk-ask-m"></p><div class="btns"><button type="button" class="btn primary" data-ok></button><button type="button" class="btn" data-no></button></div>';
      document.body.appendChild(askDlg);
    }
    $('#desk-ask-m', askDlg).textContent = msg;
    var ok = $('[data-ok]', askDlg), no = $('[data-no]', askDlg);
    ok.textContent = o.ok || T('ok'); no.textContent = o.no || T('cancel');
    ok.classList.toggle('danger', !!o.danger); ok.toggleAttribute('data-noic', !!o.danger); var oi = ok.querySelector('svg'); if (oi && o.danger) oi.remove();
    return new Promise(function (res) {
      var done = false;
      function fin(v) { if (done) return; done = true; ok.onclick = no.onclick = null; askDlg.onclose = null; if (askDlg.open) askDlg.close(); res(v); }
      ok.onclick = function () { fin(true); }; no.onclick = function () { fin(false); };
      askDlg.onclose = function () { fin(false); };
      askDlg.showModal(); (o.danger ? no : ok).focus();
    });
  };

  /* ---------- NS.okSync(message): for code that asked the browser's confirm() and goes on at once (F6-2, F7-13, F3-7).
     The first call shows the App's own box and answers "no"; on "yes" the same button is pressed (or form sent) again and
     this time the call answers "yes". So every old question looks like the software and works where confirm() is blocked. ---------- */
  var lastAct = null, okPass = {};
  document.addEventListener('click', function (e) { lastAct = { el: e.target }; }, true);
  document.addEventListener('submit', function (e) { lastAct = { form: e.target, sub: e.submitter || null }; }, true);
  NS.okSync = function (msg, o) {
    if (okPass[msg]) { delete okPass[msg]; return true; }
    var act = lastAct;
    if (!act) return window.confirm(msg);
    NS.ask(msg, o).then(function (yes) {
      if (!yes) return;
      okPass[msg] = 1; NS.okRetry = true;   /* the double-save guards let this second press through */
      try {
        if (act.form && act.form.isConnected) { if (act.form.requestSubmit) act.form.requestSubmit(act.sub && act.sub.isConnected ? act.sub : undefined); else act.form.submit(); }
        else if (act.el && act.el.isConnected) act.el.click();
      } finally { NS.okRetry = false; setTimeout(function () { delete okPass[msg]; }, 0); }
    });
    return false;
  };

  /* ---------- side menu ---------- */
  function standalone() { var t; try { t = sessionStorage.getItem('ns-fr-installed') === '1'; } catch (e) {} return t || matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay)').matches || navigator.standalone === true; }   /* ?installed=1 (firstrun.js) = test flag */
  var side, sbar, deferredInstall = null;
  var VSZ = 60;   /* entry screens open without locking the page; the newest sits on top */
  function wide() { return matchMedia('(min-width: 861px)').matches; }
  function mini(force) {
    var on = typeof force === 'boolean' ? force : !root.classList.contains('side-mini');
    root.classList.toggle('side-mini', on); if (typeof force !== 'boolean') LS.set('ns-side-mini', on ? '1' : '0');
    var b = $('[data-side-mini]'); if (b) b.setAttribute('aria-pressed', String(on));
  }
  function drawer(open) {
    root.classList.toggle('side-open', open);
    var b = $('[data-side-btn]'); if (b) b.setAttribute('aria-expanded', String(open));
    var sh = $('[data-side-shade]'); if (sh) sh.hidden = !open;
    if (open) { var f = $('a[aria-current=page], a', side); if (f) f.focus(); }
  }
  function toggleMenu() { if (wide()) mini(); else drawer(!root.classList.contains('side-open')); }
  /* the App (and the money door sites) keep their own screen list: it moves to the top of the side menu */
  function adoptHub() {
    secIcons();
    var hub = $('#app .hub-nav'), own = $('.side-own', side) || null;
    if (!hub || hub.hasAttribute('data-desk')) return;
    hub.setAttribute('data-desk', '');
    $$('a[data-sec]', hub).forEach(function (a, i) {
      a.setAttribute('data-ic', SECIC[a.getAttribute('data-sec')] || 'dot');
      if (i < 9) a.setAttribute('aria-keyshortcuts', 'Alt+' + (i + 1));
      var m = SECKEY[a.getAttribute('data-sec')], fk = m && fName(a.getAttribute('data-sec'));
      if (m) { var hk = fk || (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]); a.setAttribute('data-kh', hk); a.title = hk + (m[1] || fk ? '  ·  Alt+G ' + m[0] : ''); }
    });
    if (!own) {
      own = NS.el('div', { class: 'side-g side-own', 'data-g': 'own' });
      own.innerHTML = '<h2 class="side-h"><span data-i18n="nav.app">' + esc(NS.t('nav.app')) + '</span></h2>';
      var first = $('.side-g', side); side.insertBefore(own, first);
    }
    var h = $('.side-h', own); own.insertBefore(hub, h.nextSibling);
    var home = $('a[data-ic=home]', own); if (home && hub.contains(home) === false) home.remove();   /* the screen list has its own Dashboard */
    groupHub(hub); foldOthers();
    root.classList.add('has-hub');
    /* phones: the first four screens also sit in a tab bar at the bottom, the rest are under More (the side menu) */
    if (!$('.tabbar')) {
      var TABSHORT = { home: 'Dashboard', sales: 'Sales', money: 'Receipts', dues: 'Dues', parties: 'Parties', day: 'My day', buy: 'Purchases', books: 'Day Book' };
      var tb = NS.el('nav', { class: 'tabbar', 'aria-label': T('menu') });
      document.body.appendChild(tb);
      /* bars that sit on top of the tab bar (the App's action bar on phones) use its real height: it differs by look, and Horizon puts it at the top (3 Dec 2026) */
      var tbH = function () { var r = tb.getBoundingClientRect(), on = r.height > 0 && r.bottom > innerHeight - 40; root.style.setProperty('--tabbar-h', on ? Math.max(0, Math.round(innerHeight - r.top)) + 'px' : 'env(safe-area-inset-bottom,0px)'); };
      if (window.ResizeObserver) new ResizeObserver(tbH).observe(tb); addEventListener('resize', tbH); tbH();
      var fillTab = function () {
        var PREF = ['home', 'sales', 'money', 'dues', 'parties', 'day'], all = $$('a[data-sec]', hub).filter(function (x) { return x.getAttribute('data-sec') !== 'features' && !(NS.featHidden && NS.featHidden(x)); }), pick = [];
        PREF.forEach(function (k) { var a = all.filter(function (x) { return x.getAttribute('data-sec') === k; })[0]; if (a && pick.length < 4) pick.push(a); });
        all.forEach(function (a) { if (pick.length < 4 && pick.indexOf(a) < 0) pick.push(a); });   /* F1-19 */
        var sig = pick.map(function (a) { return a.getAttribute('data-sec'); }).join();
        if (tb.getAttribute('data-sig') === sig) return;
        tb.setAttribute('data-sig', sig);
        tb.innerHTML = pick.map(function (a) { return a.outerHTML.replace(/\s(aria-keyshortcuts|title|id|aria-current)="[^"]*"/g, ''); }).join('') +
          '<button type="button" data-side-btn data-ic="more" aria-expanded="false"><span data-i18n="desk.more">' + esc(T('more')) + '</span></button>';
        $$('a', tb).forEach(function (a) { a.addEventListener('click', function () { a.blur(); }); });
        /* the bottom bar is narrow: the App's long accounting names (Outstandings (Receivable and Payable)) get one short word there (19 Nov 2026) */
        if (window.NSApp && NSApp.data) $$('a[data-sec]', tb).forEach(function (a) { var v = TABSHORT[a.getAttribute('data-sec')], s = $('span', a); if (v && s) { s.removeAttribute('data-i18n'); s.setAttribute('data-erp', '1'); s.textContent = v; } });
      };
      fillTab();
      /* the App adds Sales, Money and Dues to its screen list a moment later (they were missing from the bar): fill it again when the list changes */
      var tabT = 0; new MutationObserver(function () { clearTimeout(tabT); tabT = setTimeout(fillTab, 80); }).observe(hub, { childList: true, subtree: true });
    }
  }
  /* ---------- the umbrella (owner 2026-11-18, after showing Tally, Busy, ZEEFA and Evershine): the App's menu by accounting job,
     Masters / Transactions / Reports / GST and tax / Utilities, like an accounting program's gateway. Each group holds screens
     (data-sec, moved here from the App's own list), voucher entries ({f: form}), master pages in My data ({my: part}),
     final account views ({fin: view}) and GST tools ({site: name}). Dashboard and My day stay on top without a heading.
     Click a heading to open or fold it; the group of the screen in use opens; what is folded is remembered (ns-sg).
     A screen this list does not know goes under More. No new keys: every item shows the key it already had. ---------- */
  var SG = [
    ['top', ['home', 'day', { h: 'coa', t: 'v_coa', ic: 'layers' }]],   /* Chart of Accounts sits on top with Dashboard and My day (owner 19 Nov) */
    ['masters', [{ h: 'masters', t: 'v_masters', ic: 'layers' },
      '§acc', { h: 'masters/led', t: 'v_ledgers', ic: 'book' }, { h: 'masters/grp', t: 'v_groups', ic: 'layers' }, { h: 'masters/bank', t: 'v_banks', ic: 'bank' }, { h: 'masters/vt', t: 'v_vtypes', ic: 'list' }, { f: 'ob', t: 'v_ob', ic: 'scale' },
      '§inv', { h: 'masters/item', t: 'v_items', ic: 'box' }, { h: 'masters/igrp', t: 'v_sgroups', ic: 'layers' }, { h: 'masters/unit', t: 'v_units', ic: 'box' }, 'b2gd',
      '§pay', { h: 'stf/emp', t: 'v_emp', ic: 'people' }, { h: 'stf/heads', t: 'v_payheads', ic: 'list' }, 'b2sman',
      '§dsp', { h: 'masters/trn', t: 'v_trn', ic: 'truck' }, { h: 'masters/veh', t: 'v_veh', ic: 'truck' },
      '§co', { h: 'masters/biz', t: 'v_biz', ic: 'shop' }]],
    ['trans', ['§vch', { f: 'sale', t: 'v_sale', ic: 'doc' }, { f: 'pbill', t: 'v_pbill', ic: 'cart' }, { f: 'min', t: 'v_min', ic: 'money' }, { f: 'mout', t: 'v_mout', ic: 'money' }, { f: 'contra', t: 'v_contra', ic: 'bank' }, 'b2jv', { f: 'genr', t: 'v_genr', ic: 'money' }, { f: 'genp', t: 'v_genp', ic: 'money' }, { f: 'exp', t: 'v_exp', ic: 'cart' }, { f: 'pret', t: 'v_pret', ic: 'repeat' }, 'repeat',
      '§ivch', { h: 'ord', t: 'v_ord', ic: 'list' }, { or: 'grn', t: 'v_grn', ic: 'cart' }, { or: 'rejin', t: 'v_rejin', ic: 'repeat' }, { or: 'rejout', t: 'v_rejout', ic: 'repeat' }, { or: 'lc', t: 'v_lc', ic: 'truck' }, 'b2make', 'b2job',
      '§payv', { h: 'stf/run', t: 'v_payrun', ic: 'money' }, { h: 'stf/att', t: 'v_att', ic: 'clock' }, { h: 'stf/leave', t: 'v_leave', ic: 'clock' }, { h: 'stf/adv', t: 'v_adv', ic: 'money' }, { h: 'stf/loan', t: 'v_sloan', ic: 'money' },
      '§lists', 'sales', 'buy', 'money', 'chq', 'khata', 'preg',
      '§assets', 'capl', 'b2fa',
      '§trade', 'trust', 'fees', 'warr']],
    ['reports', ['§final', { fin: 'bs', t: 'v_bs', ic: 'scale' }, { fin: 'pl', t: 'v_pl', ic: 'chart' }, { fin: 'tb', t: 'v_tb', ic: 'list' }, 'fin',
      '§books', 'books', { h: 'ssum', t: 'v_ssum', ic: 'chart' }, { h: 'psum', t: 'v_psum', ic: 'chart' }, { h: 'vreg', t: 'v_vreg', ic: 'list' }, { h: 'cbsum', t: 'v_cbsum', ic: 'bank' }, 'grp',
      '§os', { h: 'os', t: 'v_os', ic: 'clock' }, 'dues', { h: 'dlist', t: 'v_dlist', ic: 'people' }, { h: 'clist', t: 'v_clist', ic: 'people' }, 'parties', { h: 'int', t: 'v_int', ic: 'clock' }, 'msme',
      '§irep', { site: 'stock' }, 'b2profit',
      '§payr', 'stf', { h: 'stf/year', t: 'v_bonus', ic: 'list' },
      '§xrep', 'charts', { h: 'exc', t: 'v_exc', ic: 'flag' }, 'reports', 'cadb', 'ebook']],
    ['tax', ['§gst', { site: 'gstr1' }, { site: 'gstr3b' }, { site: 'gstr2b' }, { site: 'cmp08' }, 'gststk', 'gtds', 'isd', 'cagst',
      '§itax', 'tdsr', 'acx', 'itx', 'limits',
      '§payst', { h: 'stf/pf', t: 'v_pf', ic: 'doc' }, { h: 'stf/esi', t: 'v_esi', ic: 'doc' }, { h: 'stf/tax', t: 'v_saltds', ic: 'doc' },
      '§audit', 'cacom', 'cadoc']],
    ['util', ['§data', { my: 'backup', t: 'v_backup', ic: 'data' }, 'bimp', 'mig', 'mkimp', 'msg', 'pd', 'env', 'lh', { h: 'mprint', t: 'v_mprint', ic: 'doc' }, 'b2year',
      '§setup', { h: 'config', t: 'v_config', ic: 'set' }, { h: 'bw', t: 'v_bw', ic: 'list' }, 'features', 'packs',   /* one Configuration (owner 19 Nov): it opens the My data settings itself */
      '§tools', { site: 'tds' }, { site: 'declaration' }, 'pdffill', 'ftools', 'tools']]];   /* TDS and TCS calculator and Declarations under Utilities (owner 20 Nov) */
  /* the sub-headings inside a group (accounting names; the App is English only) */
  var SUBN = { acc: 'Accounting Masters', inv: 'Inventory Masters', pay: 'Payroll Masters', dsp: 'Dispatch Masters', co: 'Company',
    vch: 'Accounting Vouchers', ivch: 'Inventory Vouchers', payv: 'Payroll Vouchers', payr: 'Payroll Reports', payst: 'Payroll Statutory', lists: 'Lists and Registers', assets: 'Assets and Loans', trade: 'Trade Registers',
    final: 'Final Accounts', books: 'Books and Registers', os: 'Outstandings', irep: 'Inventory Reports', xrep: 'Exceptions and Export',
    gst: 'GST', itax: 'TDS and Income Tax', audit: 'Audit', data: 'Data', setup: 'Configuration', tools: 'Tools' };
  var SGOF = {}; SG.forEach(function (g) { g[1].forEach(function (s) { if (typeof s === 'string') SGOF[s] = g[0]; }); });
  SGOF.st = 'masters';
  function sgName(g) { var v = window.NSApp && NSApp.data && ERPG[g === 'docs' ? 'x-docs' : g]; if (v) return v; return g === 'docs' ? NS.t('desk.sg_new') : NS.t('desk.um_' + g); }   /* the App's menu bar uses the accounting names too */
  function myUrl(part) { var ap = A(); if (ap && ap.myUrl) return ap.myUrl('#' + part);   /* the App's own data home address (a Configuration link also has the set icon) */
    var a = $('#ns-side a[data-ic=set]'); return (a ? a.href.split('#')[0] : 'https://my.niveshsahayak.in/') + '#' + part; }
  function formKey(f) { var r = FORMKEY.filter(function (x) { return x[0] === f; })[0]; return r ? r[2] || 'Alt+G ' + r[1] : ''; }
  function secKey(s) { if (CALBL[s]) return CALBL[s]; var m = SECKEY[s], fk = m && fName(s); return fk || (m && m[1] ? 'Alt+' + m[1] : m ? 'Alt+G ' + m[0] : ''); }
  /* an item of the list that is not one of the App's screens: drawn like a side link */
  /* logo polish (owner 4 Dec 2026): the emblem draws itself once per visit on the empty Dashboard, then the BIZ pill pops in */
  var DLT = Date.now();
  function dashAnim() { try { if (sessionStorage.getItem('ns-dl')) return ''; sessionStorage.setItem('ns-dl', '1'); } catch (e) { return ''; } return document.documentElement.classList.contains('bq') ? ' dl-anim' : ' dl-pop'; }   /* the loading screen just drew the emblem: only the pill pops in */
  function vItem(x) {
    var a = NS.el('a', { 'class': 'side-v', 'data-ic': x.ic || 'dot' }), key = '';
    if (x.f) { a.href = '#'; a.setAttribute('data-dform', x.f); key = formKey(x.f); if (offForm(x.f)) a.hidden = true; }
    else if (x.or) { a.href = '#'; a.setAttribute('data-oract', x.or); if (ORKEY[x.or]) key = 'Alt+G ' + ORKEY[x.or]; }   /* an Inventory Vouchers entry of the Orders screen (orders.js) */
    else if (x.my) { a.href = myUrl(x.my); a.setAttribute('data-my', x.my); if (MYKEY[x.my]) key = 'Alt+G ' + MYKEY[x.my]; }
    else if (x.fin) { a.href = '#fin/' + x.fin; a.setAttribute('data-hsec', 'fin/' + x.fin); key = secKey('fin/' + x.fin); }
    else if (x.h) { a.href = '#' + x.h; a.setAttribute('data-hsec', x.h); key = secKey(x.h); }
    else if (x.site) { var o = $('#ns-side .side-g a[data-ic="t-' + x.site + '"]'); if (!o) return null; a.href = o.href; a.setAttribute('data-ic', 't-' + x.site); if (o.getAttribute('data-port')) a.setAttribute('data-port', o.getAttribute('data-port')); a.innerHTML = o.innerHTML; a.title = (o.textContent || '').trim(); o.hidden = true; return a; }   /* listed here, not twice */
    a.innerHTML = '<span data-i18n="desk.' + x.t + '">' + esc(NS.t('desk.' + x.t)) + '</span>';
    if (key) { a.setAttribute('data-kh', key); a.title = NS.t('desk.' + x.t) + '  ·  ' + key; } else a.title = NS.t('desk.' + x.t);
    return a;
  }
  document.addEventListener('click', function (e) {
    var qn = e.target.closest && e.target.closest('[data-qnew]');   /* New party / New item open the quick add box right here, not My data */
    if (qn) { e.preventDefault(); closeDrops(); NS.quickAddNew(qn.getAttribute('data-qnew')); return; }
    var oa = e.target.closest && e.target.closest('[data-oract]');
    if (oa) { e.preventDefault(); closeDrops(); var ap = A(); if (ap && ap.orAct) (ap.whenReady || function (g) { g(); })(function () { if (ap.biz() && !$('dialog[open]')) ap.orAct(oa.getAttribute('data-oract')); }); return; }
    var a = e.target.closest && e.target.closest('[data-dform]'); if (!a) return;
    e.preventDefault(); closeDrops(); runForm(a.getAttribute('data-dform'));
  });
  NS.crumbs = function (cur) {   /* called by the App when it draws a screen: the Dashboard gets the shortcut panel */
    var on = cur === 'home' && root.classList.contains('has-hub');
    root.classList.toggle('sc-on', on);
    return on ? scPanel() + '<div class="dash-logo' + dashAnim() + '" aria-hidden="true"><span class="brand"><span class="dl-em"><img class="mk mk-l" src="/icons/mark-light-270.webp" alt=""><img class="mk mk-d" src="/icons/mark-dark-270.webp" alt=""><img class="dl-draw dl-l" src="/icons/draw-light.svg?' + DLT + '" alt=""><img class="dl-draw dl-d" src="/icons/draw-dark.svg?' + DLT + '" alt=""></span><b class="nsb"><span class="nsb-b">Biz</span></b></span></div>' : '';
  };
  /* ---- 4. the Dashboard's shortcut panel (like Busy and Evershine): the usual entries and reports with their keys ---- */
  var VIC = { sale: 'shop', pbill: 'cart', min: 'money', mout: 'send', contra: 'bank', b2jv: 'journal', exp: 'coins', challan: 'truck', credit: 'repeat', debit: 'repeat', note: 'repeat' };
  function scDefs() {   /* the standard items: [{ id, t, html }] */
    var L = [['v_newparty', 'q:party', 'people', CALBL['q:party']], ['v_newitem', 'q:item', 'box', CALBL['q:item']]].concat(
      [['sale', 'v_sale'], ['pbill', 'v_pbill'], ['min', 'v_min'], ['mout', 'v_mout'], ['contra', 'v_contra'], ['b2jv', 'v_jv'], ['exp', 'v_exp']].map(function (x) { return [x[1], x[0] === 'b2jv' ? '#b2jv' : 'f:' + x[0], VIC[x[0]] || 'doc', x[0] === 'b2jv' ? secKey('b2jv') : formKey(x[0])]; }),
      [['v_tb', '#fin/tb', 'list', CALBL['fin/tb']], ['v_bs', '#fin/bs', 'scale', CALBL['fin/bs']], ['v_pl', '#fin/pl', 'chart', CALBL['fin/pl']], ['v_ledger', '#parties', 'people', secKey('parties')], ['v_dlist', '#dlist', 'people', secKey('dlist')], ['v_clist', '#clist', 'people', secKey('clist')], ['v_dues', '#dues', 'clock', secKey('dues')], ['v_stock', '#stock', 'box', secKey('stock')], ['v_books', '#books', 'book', secKey('books')]]);
    return L.filter(function (x) {
      var h = x[1]; if (/^q:/.test(h)) return !!NS.quickAddNew; if (/^f:/.test(h)) return !offForm(h.slice(2)); if (/^#/.test(h)) { var s = h.slice(1).split('/')[0]; return s === 'fin' || /^(dlist|clist|ssum|psum|vreg|cbsum|coa)$/.test(s) || ($('#ns-side a[data-sec="' + s + '"]') && !isOff(s)); } return true;
    }).map(function (x) {
      var f = /^f:/.test(x[1]), q = /^q:/.test(x[1]);
      return { id: x[1], t: NS.t('desk.' + x[0]), html: '<a class="sc-i" href="' + (f || q ? '#' : esc(x[1])) + '"' + (f ? ' data-dform="' + x[1].slice(2) + '"' : '') + (q ? ' data-qnew="' + x[1].slice(2) + '"' : '') + ' data-ic="' + x[2] + '"><span>' + esc(NS.t('desk.' + x[0])) + '</span>' + (x[3] ? '<kbd>' + esc(x[3]) + '</kbd>' : '') + '</a>' };
    });
  }

  /* the user's own list (Customize): ids of the standard items and 'c:XX' = any screen, entry or document by its Go to code */
  var SCP = 'ns-scp';
  /* no limit (owner 27 Nov); the first ten get the Alt keys Z1-Z9, Z0, every one keeps its own Z + two-letter code; the standard ten */
  var SCMAX = Infinity, SCSTD = ['q:party', 'q:item', 'f:sale', 'f:pbill', 'f:min', 'f:mout', 'f:exp', '#fin/tb', '#parties', '#dues'];
  function scSaved() { try { var v = JSON.parse(localStorage.getItem(SCP) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } }
  function scSave(v) { try { if (v) localStorage.setItem(SCP, JSON.stringify(v)); else localStorage.removeItem(SCP); } catch (e) {} }
  function scItems() {
    var defs = scDefs(), byId = {}; defs.forEach(function (x) { byId[x.id] = x; });
    var list = scSaved(); if (!list) { var std = SCSTD.map(function (id) { return byId[id]; }).filter(Boolean); return (std.length ? std : defs).slice(0, SCMAX); }
    var reg = {}; registry().forEach(function (x) { if (x.c && !x.off) reg[x.c] = x; });
    return list.map(function (id) {
      if (byId[id]) return byId[id];
      var x = /^c:/.test(id) && reg[id.slice(2)]; if (!x) return null;
      var k = x.k || 'Alt+G ' + x.c;
      var lk = x.h && ($('#ns-side a[href="#' + x.h + '"]') || $('#ns-side a[data-hsec="' + x.h + '"]')), ic = lk && lk.getAttribute('data-ic') || (x.k && /^F|Alt\+[A-Z]$/.test(x.k) ? 'doc' : 'list');
      return { id: id, t: x.t, html: '<a class="sc-i" href="#" data-sccode="' + esc(x.c) + '" data-ic="' + esc(ic === 'dot' ? 'list' : ic) + '"><span>' + esc(x.t) + '</span><kbd>' + esc(k) + '</kbd></a>' };
    }).filter(Boolean).slice(0, SCMAX);
  }
  function scPanel() {
    return '<aside class="sc-panel" aria-label="' + esc(NS.t('desk.sc_t')) + '"><h3><span>' + esc(NS.t('desk.sc_t')) + '</span><button type="button" class="sc-cust" data-sc-cust title="Customize the shortcuts" aria-label="Customize the shortcuts">Customize</button></h3>' +
      scItems().map(function (x) { return x.html; }).join('') + '</aside>';
  }
  function scRedraw() { var o = $('.sc-panel'); if (!o) return; var t = document.createElement('div'); t.innerHTML = scPanel(); o.replaceWith(t.firstChild); }
  var scDlg = null;
  function scCustomize() {
    if (!scDlg) { scDlg = NS.el('dialog', { 'class': 'sc-dlg', 'aria-labelledby': 'sc-dlg-h' }); document.body.appendChild(scDlg); }
    var defs = scDefs(), reg = registry().filter(function (x) { return x.c && !x.off; }), name = {}, all = [];
    defs.forEach(function (x) { name[x.id] = x.t; all.push({ id: x.id, t: x.t, g: 'Common' }); });
    reg.filter(function (x) { return !defs.some(function (d) { return d.t === x.t; }); }).sort(function (a, b) { return a.t.localeCompare(b.t); })
      .forEach(function (x) { name['c:' + x.c] = x.t; all.push({ id: 'c:' + x.c, t: x.t, g: 'All screens, entries and documents' }); });
    var ids = scItems().map(function (x) { return x.id; });
    scDlg.innerHTML = '<div class="dlg-hd"><h2 id="sc-dlg-h">Customize the shortcuts</h2><button type="button" class="btn sm" data-sc-reset>Reset to the standard list</button><button type="button" class="btn sm primary" data-sc-close>Done</button></div>' +
      '<p class="soft sc-help">Tick as many shortcuts as you like for the right of the Dashboard. The first ten get the Alt keys Z1 to Z9 and Z0; every one also keeps its own Alt key code. Drag the list on the right into your order (or Alt+Up / Alt+Down). Saved at once in this browser.</p>' +
      '<div class="sc-cols"><section class="sc-all" aria-label="Every screen"><input type="search" class="sc-q" placeholder="Search every screen…" aria-label="Search every screen"><div class="sc-opts" data-sc-opts></div></section>' +
      '<section class="sc-mine" aria-label="Your shortcuts"><h3>Your shortcuts <span class="soft" data-sc-n></span></h3><ol class="sc-list" data-sc-list></ol></section></div>';
    var opts = $('[data-sc-opts]', scDlg), list = $('[data-sc-list]', scDlg), q = $('.sc-q', scDlg);
    function save() { scSave(ids.slice()); scRedraw(); $('[data-sc-n]', scDlg).textContent = '(' + ids.length + ')'; }
    function drawList(focusId) {
      list.innerHTML = ids.map(function (id, i) {
        return '<li draggable="true" tabindex="0" data-id="' + esc(id) + '"><span class="sc-grip" aria-hidden="true">⠿</span><span class="sc-t">' + esc(name[id] || id) + '</span>' +
          '<button type="button" class="btn sm" data-sc-top' + (i ? '' : ' disabled') + ' title="Move to the top">Top</button><button type="button" class="btn sm sc-x" data-sc-rm title="Remove" aria-label="Remove ' + esc(name[id] || id) + '">×</button></li>';
      }).join('');
      $('[data-sc-n]', scDlg).textContent = '(' + ids.length + ')';
      if (focusId) { var f = $('li[data-id="' + focusId.replace(/"/g, '') + '"]', list); if (f) f.focus(); }
    }
    function drawOpts() {
      var w = q.value.trim().toLowerCase(), g0 = '';
      opts.innerHTML = all.filter(function (x) { return !w || x.t.toLowerCase().indexOf(w) >= 0; }).map(function (x) {
        var h = x.g !== g0 ? '<p class="sc-g">' + esc(x.g) + '</p>' : ''; g0 = x.g;
        return h + '<label class="chk sc-o"><input type="checkbox" data-sc-pick="' + esc(x.id) + '"' + (ids.indexOf(x.id) >= 0 ? ' checked' : '') + '> ' + esc(x.t) + '</label>';
      }).join('') || '<p class="soft">Nothing found.</p>';
    }
    function tick(id, on) { var k = $('[data-sc-pick="' + id.replace(/"/g, '') + '"]', opts); if (k) k.checked = on; }
    function move(from, to, focusId) { if (to < 0 || to >= ids.length || from === to) return; ids.splice(to, 0, ids.splice(from, 1)[0]); save(); drawList(focusId); }
    drawList(); drawOpts();
    q.addEventListener('input', drawOpts);
    opts.addEventListener('change', function (e) {
      var k = e.target.closest('[data-sc-pick]'); if (!k) return; var id = k.getAttribute('data-sc-pick'), at = ids.indexOf(id);
      if (k.checked && at < 0) ids.push(id); else if (!k.checked && at >= 0) ids.splice(at, 1);
      save(); drawList();
    });
    scDlg.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-sc-close')) { scDlg.close(); return; }
      if (b.hasAttribute('data-sc-reset')) { scSave(null); scRedraw(); ids = scItems().map(function (x) { return x.id; }); drawList(); drawOpts(); return; }
      var li = b.closest('li'); if (!li) return; var id = li.getAttribute('data-id'), i = ids.indexOf(id);
      if (b.hasAttribute('data-sc-top')) move(i, 0, id);
      else if (b.hasAttribute('data-sc-rm')) { ids.splice(i, 1); save(); drawList(); tick(id, false); }
    };
    /* drag and drop: the row shows where it will land */
    var dragId = null;
    list.ondragstart = function (e) { var li = e.target.closest('li'); if (!li) return; dragId = li.getAttribute('data-id'); li.classList.add('sc-drag'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); } catch (er) {} };
    list.ondragover = function (e) {
      if (!dragId) return; e.preventDefault(); var li = e.target.closest('li'); $$('.sc-over-a,.sc-over-b', list).forEach(function (x) { x.classList.remove('sc-over-a', 'sc-over-b'); });
      if (li && li.getAttribute('data-id') !== dragId) { var r = li.getBoundingClientRect(); li.classList.add(e.clientY < r.top + r.height / 2 ? 'sc-over-a' : 'sc-over-b'); }
    };
    list.ondrop = function (e) {
      e.preventDefault(); var li = e.target.closest('li'); if (!dragId || !li) return;
      var from = ids.indexOf(dragId), r = li.getBoundingClientRect(), to = ids.indexOf(li.getAttribute('data-id')) + (e.clientY < r.top + r.height / 2 ? 0 : 1);
      if (from < to) to--; var id = dragId; dragId = null; move(from, to, id); drawList(id);
    };
    list.ondragend = function () { dragId = null; $$('.sc-drag,.sc-over-a,.sc-over-b', list).forEach(function (x) { x.classList.remove('sc-drag', 'sc-over-a', 'sc-over-b'); }); };
    list.onkeydown = function (e) {
      var li = e.target.closest('li'); if (!li || e.target !== li) return; var id = li.getAttribute('data-id'), i = ids.indexOf(id);
      if (e.altKey && e.key === 'ArrowUp') { e.preventDefault(); move(i, i - 1, id); }
      else if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); move(i, i + 1, id); }
      else if (e.key === 'ArrowUp' && li.previousElementSibling) { e.preventDefault(); li.previousElementSibling.focus(); }
      else if (e.key === 'ArrowDown' && li.nextElementSibling) { e.preventDefault(); li.nextElementSibling.focus(); }
      else if (e.key === 'Delete') { e.preventDefault(); ids.splice(i, 1); save(); drawList(ids[i] || ids[i - 1]); tick(id, false); }
    };
    if (!scDlg.open) scDlg.showModal();
    q.focus();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-sc-cust], [data-sccode]'); if (!c) return;
    e.preventDefault();
    if (c.hasAttribute('data-sc-cust')) { scCustomize(); return; }
    var x = registry().filter(function (r) { return r.c === c.getAttribute('data-sccode'); })[0]; if (x) x.run();
  });
  /* ---- 2 + 3. the menu bar (Masters ▾ Transactions ▾ ...) and the voucher toolbar, App only, on computers ---- */
  var mbar = null;
  function closeDrops() { $$('.mb-drop').forEach(function (d) { d.remove(); }); $$('.mb-m[aria-expanded="true"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  function menuBar() {
    if (mbar || !$('#app .hub-nav, #app [data-pane]')) return;
    var main = $('#main'); if (!main) return;
    mbar = NS.el('div', { 'class': 'mbar', role: 'menubar' });
    var menus = SG.filter(function (g) { return g[0] !== 'top'; }).map(function (g) { return g[0]; });
    menus.splice(2, 0, 'docs');
    mbar.innerHTML = '<div class="mb-menus">' + menus.map(function (k) { return '<button type="button" class="mb-m" role="menuitem" aria-haspopup="true" aria-expanded="false" data-mb="' + k + '"><span data-i18n="' + (k === 'docs' ? 'desk.sg_new' : 'desk.um_' + k) + '">' + esc(sgName(k)) + '</span> ▾</button>'; }).join('') + '</div>' +
      '<div class="mb-tools" role="toolbar" aria-label="' + esc(NS.t('desk.tb_t')) + '">' + [['sale', 'tb_sale'], ['pbill', 'tb_pur'], ['min', 'tb_rec'], ['mout', 'tb_pay'], ['contra', 'tb_contra'], ['#b2jv', 'tb_jv'], ['exp', 'tb_exp'], ['@challan', 'tb_challan'], ['@credit-note', 'tb_cn'], ['@debit-note', 'tb_dn']].map(function (t) {
        var w = t[0], key = w.charAt(0) === '#' ? secKey(w.slice(1)) : w.charAt(0) === '@' ? fName(w.slice(1)) || (DOCKEY[w.slice(1)] ? (DOCKEY[w.slice(1)][1] ? 'Alt+' + DOCKEY[w.slice(1)][1] : 'Alt+G ' + DOCKEY[w.slice(1)][0]) : '') : formKey(w);
        if (w.charAt(0) === '@' ? isOff(w.slice(1)) : w.charAt(0) === '#' ? isOff(w.slice(1)) : offForm(w)) return '';
        return '<button type="button" class="mb-t" data-mbt="' + esc(w) + '" data-ic="' + (VIC[w.replace(/^[#@]/, '').replace(/-note$/, '')] || (/note/.test(w) ? 'repeat' : 'doc')) + '" title="' + esc(NS.t('desk.' + t[1]) + (key ? '  ·  ' + key : '')) + '"><span data-i18n="desk.' + t[1] + '">' + esc(NS.t('desk.' + t[1])) + '</span>' + (key ? '<kbd>' + esc(key.replace('Alt+G ', '')) + '</kbd>' : '') + '</button>';
      }).join('') + '</div>';
    var ap0 = $('#app', main); while (ap0 && ap0.parentNode !== main) ap0 = ap0.parentNode; main.insertBefore(mbar, ap0 || main.firstChild);   /* the App screen may sit deeper on a tool page (cheque, fees) */ root.classList.add('mb-on');
    var setH = function () { root.style.setProperty('--mb-h', (mbar.offsetHeight || 0) + 'px'); }; setH(); window.addEventListener('resize', setH);
    mbar.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mbt]');
      if (t) { var w = t.getAttribute('data-mbt'); closeDrops(); if (w.charAt(0) === '#') goSec(w.slice(1)); else if (w.charAt(0) === '@') newDoc(w.slice(1)); else runForm(w); return; }
      var b = e.target.closest('[data-mb]'); if (!b) return;
      var was = b.getAttribute('aria-expanded') === 'true'; closeDrops(); if (was) return;
      var k = b.getAttribute('data-mb'), src = k === 'docs' ? $('.side-g[data-g="docs"] .sg-b', side) : $('.sg[data-sg="' + k + '"] .sg-b', side);
      var d = NS.el('div', { 'class': 'mb-drop', role: 'menu' });
      if (src) $$(':scope > a:not([hidden])', src).forEach(function (a) { var sb = a.getAttribute('data-sub'); if (sb && d.lastSub !== sb) { d.lastSub = sb; var hh = $(':scope > .sg-sub[data-sub="' + sb + '"]', src); if (hh) d.appendChild(NS.el('div', { 'class': 'mb-sub', role: 'presentation' }, esc(hh.textContent))); } var c = a.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('aria-current'); c.setAttribute('role', 'menuitem'); c.classList.remove('on'); var kh = a.getAttribute('data-kh'); if (kh) c.insertAdjacentHTML('beforeend', '<kbd>' + esc(kh) + '</kbd>'); d.appendChild(c); });
      if (!d.children.length) return;
      var pk = pinned().map(function (x) { return x.k; });
      if (src) $$(':scope > a:not([hidden])', src).forEach(function (a, i) { var k = linkKey(a), c = $$('a', d)[i]; if (!k || !c) return;   /* pin it to the left (owner 19 Nov 2026) */
        c.insertAdjacentHTML('beforeend', '<button type="button" class="mb-pin' + (pk.indexOf(k) >= 0 ? ' on' : '') + '" data-pin="' + esc(k) + '" title="Pin to the left" aria-label="Pin ' + esc((a.textContent || '').trim()) + ' to the left"></button>'); });
      /* Busy: Add / Modify / List under each voucher. The item is Add; Modify and List are small buttons on its line */
      var VLIST = { sale: 'sales', pbill: 'buy', pret: 'buy', exp: 'buy', min: 'money', mout: 'money', contra: 'books' };
      $$('a[data-dform]', d).forEach(function (c) { var f = c.getAttribute('data-dform'); if (!VLIST[f]) return;
        c.insertAdjacentHTML('beforeend', '<span class="mb-aml"><button type="button" data-vmod="' + f + '" title="Modify: open the last saved one">Modify</button><button type="button" data-vlist="' + VLIST[f] + '" title="List of saved ones">List</button></span>'); });
      d.addEventListener('click', function (ev) { var ml = ev.target.closest('[data-vmod],[data-vlist]'); if (!ml) return; ev.preventDefault(); ev.stopPropagation(); closeDrops();
        var ap = A(); if (ml.hasAttribute('data-vlist')) { location.hash = ml.getAttribute('data-vlist'); return; }
        if (ap && ap.vtModify) (ap.whenReady || function (g) { g(); })(function () { ap.vtModify(ml.getAttribute('data-vmod')); }); }, true);
      d.addEventListener('click', function (ev) { var pb = ev.target.closest('.mb-pin'); if (!pb) return; ev.preventDefault(); ev.stopPropagation();
        var a0 = pb.closest('a'), t0 = a0 ? ((a0.querySelector('span') || a0).textContent || '').trim() : ''; togglePin(pb.getAttribute('data-pin'), t0); pb.classList.toggle('on'); }, true);
      b.setAttribute('aria-expanded', 'true'); b.parentNode.appendChild(d);
      d.style.insetInlineStart = (b.offsetLeft) + 'px';
      var first = $('a', d); if (first) first.focus();
    });
    mbar.addEventListener('keydown', function (e) {
      var d = $('.mb-drop', mbar); if (!d) return;
      var items = $$('a', d), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); var b = $('.mb-m[aria-expanded="true"]', mbar); closeDrops(); if (b) b.focus(); }
    });
    mbar.addEventListener('click', function (e) { if (e.target.closest('.mb-drop a')) setTimeout(closeDrops, 0); }, true);
    document.addEventListener('click', function (e) { if (!e.target.closest('.mbar')) closeDrops(); });
    window.addEventListener('hashchange', closeDrops);
  }
  function sgFolded() { try { return JSON.parse(localStorage.getItem('ns-sg') || '{}') || {}; } catch (e) { return {}; } }
  /* Inside the App the side menu's other parts (document makers, more tools, Your software, pages) fold the same way and start
     folded, sit below the App's own groups, and leave out every tool that is already an App screen (Cash book = Cash and bank,
     Cheques, Khata...), so nothing shows twice. The makers' heading reads "Make a new document" (Billing makes an invoice; Sales lists them). */
  /* the document makers and the more tools in A to Z order of the names on screen (owner 2026-11-18) */
  var abcCol = {};
  function abcSort(box) {
    var L = (NS.lang && NS.lang()) || 'en', col = abcCol[L] || (abcCol[L] = new Intl.Collator(L, { sensitivity: 'base' })), cmp = function (x, y) { return col.compare((x.textContent || '').trim(), (y.textContent || '').trim()); };   /* one collator per language: localeCompare with options built a new one for every comparison */
    var links = $$(':scope > a', box), subs = $$(':scope > .sg-sub', box), put = function (x) { box.appendChild(x); };
    if (!subs.length) { links.sort(cmp).forEach(put); return; }
    links.filter(function (a) { return !a.getAttribute('data-sub'); }).sort(cmp).forEach(put);   /* the group's own first line (All Masters) stays on top */
    subs.forEach(function (h) {
      var mine = links.filter(function (a) { return a.getAttribute('data-sub') === h.getAttribute('data-sub'); }).sort(cmp);
      box.appendChild(h); mine.forEach(put);
      h.hidden = !mine.some(function (a) { return !a.hidden && getComputedStyle(a).display !== 'none'; });
    });
  }
  function foldOthers() {
    var map = (window.NS_CFG && NS_CFG.inapp) || {}, door = {};
    Object.keys(map).forEach(function (k) { var v = map[k] || []; if (/^#/.test(String(v[2] || ''))) { door[k] = 1; if (v[1]) door[':' + v[1]] = 1; } });
    var fold = sgFolded(), order = ['docs', 'more', 'app'];
    $$('.side-g:not(.side-own)', side).forEach(function (g) {
      var id = g.getAttribute('data-g') || 'x', h = $('.side-h', g); if (!h || g.hasAttribute('data-sgx')) return;
      g.setAttribute('data-sgx', '');
      $$('a', g).forEach(function (a) {
        var host = '', port = a.getAttribute('data-port');
        try { host = new URL(a.href, location.href).hostname.split('.')[0]; } catch (e) {}
        if (door[host] || (port && door[':' + port])) a.hidden = true;
      });
      if (id === 'docs') { var sp = $('span', h); if (sp && !sp.hasAttribute('data-erp')) { sp.setAttribute('data-i18n', 'desk.sg_new'); sp.textContent = NS.t('desk.sg_new'); } }
      var b = NS.el('button', { type: 'button', 'class': 'sg-h', 'aria-expanded': 'true' }); b.innerHTML = h.innerHTML; h.replaceWith(b);
      var box = NS.el('div', { 'class': 'sg-b' }); while (b.nextSibling) box.appendChild(b.nextSibling); g.appendChild(box);
      g.classList.add('sg'); g.setAttribute('data-sg', 'x-' + id);
      var shut = fold['x-' + id] !== false; g.classList.toggle('shut', shut); b.setAttribute('aria-expanded', String(!shut));
      b.addEventListener('click', function () { var f = sgFolded(), sh = !g.classList.contains('shut'); g.classList.toggle('shut', sh); b.setAttribute('aria-expanded', String(!sh)); f['x-' + id] = sh; try { localStorage.setItem('ns-sg', JSON.stringify(f)); } catch (e) {} });
      if (!$$('.sg-b a:not([hidden])', g).length) g.hidden = true;
      if (id === 'docs' || id === 'more') { abcSort(box); document.addEventListener('ns-lang', function () { setTimeout(function () { abcSort(box); }, 50); }); }
    });
    /* order below the App: makers, more tools, then Your software, then any other part */
    var parts = $$('.side-g[data-sgx]', side).sort(function (x, y) { var a = order.indexOf(x.getAttribute('data-g')), c = order.indexOf(y.getAttribute('data-g')); return (a < 0 ? 9 : a) - (c < 0 ? 9 : c); });
    parts.forEach(function (g) { side.appendChild(g); });
    var tr = $('.sg[data-sg="trans"]', side), dg = $('.side-g[data-g="docs"]', side); if (tr && dg) tr.parentNode.insertBefore(dg, tr.nextSibling);
    menuBar();
  }

  /* ---------- accounting names in the App's menus (owner 2026-11-19: "rename them to fit a real ERP accounting software"). The App is English
     only, so the menu words are set here by what each link opens (section, form, maker), not through the language packs; the standalone
     sites keep their own names. Keys and Alt+G codes do not change. ---------- */
  var ERPN = {
    'h:masters': 'All Masters', 'h:masters/led': 'Ledgers', 'h:masters/bank': 'Bank Accounts', 'h:masters/biz': 'Companies', 'h:masters/grp': 'Account Groups',
    'h:masters/item': 'Stock Items', 'h:masters/igrp': 'Stock Groups', 'h:masters/unit': 'Units of Measure', 'h:masters/trn': 'Transporters', 'h:masters/veh': 'Vehicles',
    'h:masters/vt': 'Voucher Types', 'h:coa': 'Chart of Accounts', 's:parties': 'Party Accounts', 's:b2gd': 'Godowns and Stock Transfer', 's:stf': 'Employees and Payroll',
    's:b2sman': 'Salesmen and Agents', 's:stf': 'Salary Register', 'f:ob': 'Opening Balances', 's:trust': 'Donors and Members', 's:fees': 'Students and Fees', 's:warr': 'Warranty and Service Register',
    'f:sale': 'Sales Voucher', 'f:pbill': 'Purchase Voucher', 'f:min': 'Receipt Voucher', 'f:mout': 'Payment Voucher', 'f:contra': 'Contra Voucher', 'f:exp': 'Expense Voucher',
    'f:pret': 'Purchase Return', 's:b2jv': 'Journal Vouchers', 's:capl': 'Capital and Loans', 's:chq': 'Cheque Register', 's:b2fa': 'Fixed Asset Register',
    's:b2job': 'Job Work (In and Out)', 's:b2make': 'Manufacturing Journal', 's:money': 'Receipts and Payments List', 's:buy': 'Purchases and Expenses List',
    's:sales': 'Sales List', 's:repeat': 'Recurring Vouchers', 's:khata': 'Khata (Party Book)', 's:preg': 'Purchase Book',
    'k:nav.billing': 'Tax Invoice', 'k:nav.cashmemo': 'Cash Memo', 'k:nav.challan': 'Delivery Challan', 'k:nav.note': 'Credit Note', 'k:nav.dnote': 'Debit Note',
    'k:nav.petty': 'Petty Cash Book', 'k:nav.proforma': 'Proforma Invoice', 'k:nav.po': 'Purchase Order', 'k:nav.quote': 'Quotation and Estimate',
    'k:nav.receipt': 'Money Receipt (print)', 'k:nav.rent': 'Rent Receipt', 'k:nav.salary': 'Salary Slip', 'k:nav.so': 'Sales Order', 'k:nav.self': 'Self Invoice (RCM)',
    'k:nav.voucher': 'Payment Voucher (print)',
    'k:desk.v_bs': 'Balance Sheet', 'k:desk.v_pl': 'Profit and Loss A/c', 'k:desk.v_tb': 'Trial Balance', 'h:os': 'Bills Outstanding', 's:books': 'Day Book, Cash and Bank Books',
    'h:cbsum': 'Cash and Bank Summary', 'h:clist': 'Sundry Creditors', 'h:dlist': 'Sundry Debtors', 's:dues': 'Outstandings (Receivable and Payable)', 's:fin': 'Final Accounts',
    's:grp': 'Group Summary', 's:msme': 'MSME Payables (45 days)', 's:b2profit': 'Bill-wise Gross Profit', 's:reports': 'Export Reports to Excel', 'h:ssum': 'Sales Register',
    'h:psum': 'Purchase Register', 'h:exc': 'Exception Reports', 'h:vreg': 'Voucher Registers',
    's:cacom': 'Auditor Comments', 'k:nav.cmp08': 'CMP-08 Statement', 'k:nav.gstr1': 'GSTR-1 Return', 'k:nav.gstr2b': 'GSTR-2B Reconciliation', 'k:nav.gstr3b': 'GSTR-3B Return',
    's:itx': 'Income Tax Computation', 's:limits': 'Statutory Limits', 's:acx': 'Other Income and Tax Payments', 'k:nav.tds': 'TDS and TCS Calculator',
    's:features': 'Feature Settings', 's:tools': 'All Tools', 'k:desk.v_backup': 'Backup and Restore', 's:bimp': 'Bank Statement Import', 's:mig': 'Bring Data from Other Software', 's:mkimp': 'Marketplace and Payment Reports', 's:msg': 'Messages (SMS and WhatsApp)', 's:pd': 'Print Designs', 's:env': 'Envelope Printing', 's:lh': 'Letterhead Maker', 'h:mprint': 'Print Many Vouchers',
    'k:desk.v_settings': 'Company Settings', 's:packs': 'Trade Packs', 's:b2year': 'Year-End Closing'
  };
  var ERPG = { trans: 'Transactions (Vouchers)', reports: 'Display and Reports', tax: 'Statutory (GST and Tax)', 'x-docs': 'Other Documents' };
  function erpKey(a) { var s = a.querySelector('span'), k = s && s.getAttribute('data-i18n'); return a.getAttribute('data-hsec') ? 'h:' + a.getAttribute('data-hsec') : a.getAttribute('data-dform') ? 'f:' + a.getAttribute('data-dform') : a.getAttribute('data-sec') ? 's:' + a.getAttribute('data-sec') : k ? 'k:' + k : ''; }
  function erpNames(box) {
    if (!(window.NSApp && NSApp.data)) return;   /* the App only */
    $$('.sg-b > a, .side-g a', box).forEach(function (a) {
      var v = ERPN[erpKey(a)], s = a.querySelector('span'); if (!v || !s || s.textContent === v) return;
      s.removeAttribute('data-i18n'); s.setAttribute('data-erp', '1'); s.textContent = v; var kh = a.getAttribute('data-kh'); a.title = v + (kh ? '  ·  ' + kh : '');
    });
    $$('.sg[data-sg]', box).forEach(function (g) { var v = ERPG[g.getAttribute('data-sg')], h = $('.sg-h span', g); if (v && h && h.textContent !== v) { h.removeAttribute('data-i18n'); h.setAttribute('data-erp', '1'); h.textContent = v; } });
  }

  /* screen and voucher headings use the same accounting names as the menus (owner 2026-11-19: "rename the screen headings too").
     The old words are swapped at the start of each heading of the App's screens and entry boxes, so the screens' own code stays as it is. */
  var ERPH = [['Other income and taxes', 'Other Income and Tax Payments'], ['Fixed assets', 'Fixed Asset Register'], ['Godowns and stock transfer', 'Godowns and Stock Transfer'],
    ['Job work', 'Job Work (In and Out)'], ['Journal entries', 'Journal Vouchers'], ['Production', 'Manufacturing Journal'], ['Profit report', 'Bill-wise Gross Profit'],
    ['Salesmen', 'Salesmen and Agents'], ['Year end', 'Year-End Closing'], ['Bank statement import', 'Bank Statement Import'], ['Cash and bank books', 'Day Book, Cash and Bank Books'],
    ['Purchases and expenses', 'Purchases and Expenses List'], ['CA comments', 'Auditor Comments'], ['Cash and bank summary', 'Cash and Bank Summary'], ['Cheques', 'Cheque Register'],
    ['Creditors list', 'Sundry Creditors'], ['Debtors list', 'Sundry Debtors'], ['Dues', 'Outstandings (Receivable and Payable)'], ['Things to check', 'Exception Reports'],
    ['Cash and bank transfer', 'Contra Voucher'], ['Expense', 'Expense Voucher'], ['Money received', 'Receipt Voucher'], ['Money paid', 'Payment Voucher'], ['Opening balance', 'Opening Balance'],
    ['Purchase bill', 'Purchase Voucher'], ['Purchase return', 'Purchase Return'], ['Sale bill', 'Sales Voucher'], ['Additional features', 'Feature Settings'], ['Student fees', 'Students and Fees'],
    ['Balance sheet', 'Balance Sheet'], ['Profit and loss', 'Profit and Loss A/c'], ['Trial balance', 'Trial Balance'], ['Group reports', 'Group Summary'], ['Income tax planner', 'Income Tax Computation'],
    ['Limits helper', 'Statutory Limits'], ['Money in and out', 'Receipts and Payments List'], ['Print many vouchers', 'Print Many Vouchers'], ['MSME payables', 'MSME Payables (45 days)'],
    ['Parties', 'Party Accounts'], ['Purchase summary', 'Purchase Register'], ['Sales summary', 'Sales Register'], ['Repeating bills', 'Recurring Vouchers'], ['Reports to Excel', 'Export Reports to Excel'],
    ['Sales', 'Sales List'], ['Employee salary and loans', 'Employees and Payroll'], ['Staff, salary and loans', 'Employees and Payroll'], ['All tools by job', 'All Tools'], ['Donations and members', 'Donors and Members'], ['Voucher registers', 'Voucher Registers'],
    ['Warranty and service due', 'Warranty and Service Register'], ['Bill-wise outstanding', 'Bills Outstanding'], ['Capital and loans', 'Capital and Loans'], ['Journal entry', 'Journal Voucher'],
    ['Delivery challan', 'Delivery Challan'], ['Credit note', 'Credit Note'], ['Debit note', 'Debit Note'], ['Cash memo', 'Cash Memo'], ['Sales order', 'Sales Order'], ['Purchase order', 'Purchase Order'],
    ['Proforma invoice', 'Proforma Invoice'], ['Self invoice', 'Self Invoice (RCM)'], ['Export invoice', 'Export Invoice']]
    .sort(function (a, b) { return b[0].length - a[0].length; });   /* longest first: "Sales summary" before "Sales" */
  function erpHead(h) {
    var n = h.firstChild; while (n && !(n.nodeType === 3 && n.nodeValue.trim()) && !(n.nodeType === 1 && n.tagName === 'SPAN' && n.textContent.trim())) n = n.nextSibling;
    if (!n) return; var t = n.nodeType === 3 ? n.nodeValue : n.textContent, lead = t.match(/^\s*/)[0], tt = t.slice(lead.length);
    if (ERPH.some(function (x) { return tt.indexOf(x[1]) === 0 && (tt.length === x[1].length || /^[\s·:(\d?]/.test(tt.slice(x[1].length))); })) return;   /* already an accounting name ("Sales Voucher" is not "Sales" + Voucher) */
    for (var i = 0; i < ERPH.length; i++) { var o = ERPH[i][0]; if (tt === o || tt.indexOf(o) === 0 && /^[\s·:(\d]/.test(tt.slice(o.length))) { if (tt.indexOf(ERPH[i][1]) === 0) return; var v = lead + ERPH[i][1] + tt.slice(o.length); if (n.nodeType === 3) n.nodeValue = v; else n.textContent = v; return; } }
  }
  var erpQ = false;
  function erpHeads() { erpQ = false; $$('[data-pane] h2, dialog[open] .dlg-hd h2, dialog[open] .dlg-h h2, dialog[open] > h2, #app-form h2').forEach(erpHead); }
  if (window.NSApp && NSApp.data) new MutationObserver(function () { if (!erpQ) { erpQ = true; setTimeout(erpHeads, 20); } }).observe(document.body, { childList: true, subtree: true });


  /* ---------- the Gateway on the left (owner 19 Nov 2026): company, Dashboard / My day / Chart of Accounts, Recently opened, Pinned ---------- */
  var PINK = 'ns-pins', RECK = 'ns-recent', KEYATTR = ['data-sec', 'data-hsec', 'data-dform', 'data-oract', 'data-my', 'data-qnew'];
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function linkKey(a) {
    for (var i = 0; i < KEYATTR.length; i++) if (a.hasAttribute(KEYATTR[i])) return KEYATTR[i] + '=' + a.getAttribute(KEYATTR[i]);
    var ic = a.getAttribute('data-ic'); return /^[td]-/.test(ic || '') ? 'data-ic=' + ic : '';
  }
  function linkByKey(k) { var p = k.split('='); return p[1] ? $('#ns-side a[' + p[0] + '="' + p.slice(1).join('=') + '"]:not(.gw-row)') : null; }
  function recIc(h) { var s = String(h || '').split('/')[0]; return { st: 'people', acl: 'book', do: 'doc', gsum: 'layers', fin: 'scale', masters: 'set', stf: 'people', os: 'clock' }[s] || 'list'; }
  function gwClone(a, extra) {
    var c = a.cloneNode(true); c.removeAttribute('id'); c.removeAttribute('aria-current'); c.classList.remove('on'); c.classList.add('gw-row'); c.hidden = false;
    if (extra) c.insertAdjacentHTML('beforeend', extra); return c;
  }
  function gwBig() { return !!(window.matchMedia && matchMedia('(min-width: 901px)').matches) && root.classList.contains('mb-on'); }
  function pinned() { return lsGet(PINK); }
  function togglePin(k, t) {
    var L = pinned(), at = L.map(function (x) { return x.k; }).indexOf(k);
    if (at >= 0) L.splice(at, 1); else L.push({ k: k, t: t });
    lsSet(PINK, L.slice(0, 12)); gateway();
    NS.toast(at >= 0 ? 'Unpinned: ' + t : 'Pinned: ' + t);
  }
  /* screens used: kept per hash change (the Dashboard, My day and Chart of Accounts are on top anyway) */
  function noteScreen() {
    var h = location.hash.replace(/^#/, ''); if (!h || /^(home|day|coa)$/.test(h) || /^do\/(my|page|web)\b/.test(h)) return;
    setTimeout(function () {
      var a = $('#ns-side a[href="#' + h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + h + '"]:not(.gw-row)') || $('#ns-side a[data-sec="' + h.split('/')[0] + '"]:not(.gw-row)');
      var ph = (($('[data-pane]:not([hidden]) h2') || {}).textContent || '').replace(/\?$/, '').trim();
      var t = /^ftools\/./.test(h) && ph ? ph : a ? (a.textContent || '').trim() : ph;   /* a free tool or branch is listed by its own name (25 Nov) */
      if (!t) return;
      var L = lsGet(RECK).filter(function (x) { return x.h !== h && x.t !== t.slice(0, 60); });   /* one line per name, never three the same */ L.unshift({ h: h, t: t.slice(0, 60) }); lsSet(RECK, L.slice(0, 8)); gateway();
    }, 700);
  }
  function gateway() {
    var app = A(), hub = $('#ns-side .sg-top'); if (!app || !app.biz || !hub) return;
    var box = $('#gw-box'); if (!box) { box = NS.el('div', { id: 'gw-box', 'class': 'gw' }); hub.parentNode.insertBefore(box, hub); var after = NS.el('div', { id: 'gw-after', 'class': 'gw' }); hub.parentNode.insertBefore(after, hub.nextSibling); }
    if (!app.biz()) return;   /* data not read yet: keep what is there; app.js calls this again after every load */
    var after2 = $('#gw-after'), b = app.biz() || {}, D = app.mine ? app.mine() : [], p = NS.period ? NS.period() : null;
    if (!gwBig()) { box.innerHTML = ''; after2.innerHTML = ''; return; }
    var last = D.reduce(function (m, d) { return d && d.date && !d.cancelled && d.date > m ? d.date : m; }, '');
    var fy = p && p.from ? NS.fy(p.from) : NS.fy(NS.today());
    /* drawn again only when something in it changed: redrawing the same left panel after every screen change made it flicker (owner 19 Nov) */
    var boxH = '<div class="gw-co"><b>' + esc(b.name || '') + '</b>' + (b.gstin ? '<small>GSTIN ' + esc(b.gstin) + '</small>' : '') +
      '<p><span>Financial year</span><b>' + esc(fy) + '</b></p>' +
      '<p><span>Period</span><button type="button" class="linkish" data-gw-per>' + esc(p ? NS.fmtDate(p.from) + ' – ' + NS.fmtDate(p.to) : fy) + '</button></p>' +
      (last ? '<p><span>Last entry</span><b>' + esc(NS.fmtDate(last)) + '</b></p>' : '') + '</div>';
    /* Recently opened: the last screens used, then the entries saved last (newest first), six in all */
    var rec = lsGet(RECK).slice(0, 4), rows = [];
    rec.forEach(function (x) { var a = $('#ns-side a[href="#' + x.h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + x.h + '"]:not(.gw-row)'); var c = a ? gwClone(a) : NS.el('a', { href: '#' + x.h, 'class': 'side-v gw-row', 'data-ic': recIc(x.h) }, '<span>' + esc(x.t) + '</span>'); if (!a) c.title = x.t; rows.push(c); });
    D.filter(function (d) { return d && d.no && d.id && !d.cancelled && d.type !== 'ob'; }).sort(function (x, y) { return (y.updated || y.created || 0) - (x.updated || x.created || 0); }).slice(0, 6 - rows.length).forEach(function (d) {
      var party = d.buyer && d.buyer.name || d.party || '', amt = app.amountOf ? app.amountOf(d) : d.total;
      var c = NS.el('a', { href: '#', 'class': 'side-v gw-row gw-doc', 'data-ic': 'doc', 'data-gwdoc': d.id, title: (app.docName ? app.docName(d) : d.type) + ' ' + d.no },
        '<span>' + esc((app.docName ? app.docName(d) : d.type) + ' ' + d.no) + (party || amt ? '<small>' + esc(party) + (party && amt ? ' · ' : '') + (amt ? esc(NS.money ? NS.money(amt) : String(amt)) : '') + '</small>' : '') + '</span>');
      rows.push(c);
    });
    if (box._h !== boxH) { box.innerHTML = boxH; box._h = boxH; }
    var A2 = after2; after2 = document.createElement('div');
    after2.innerHTML = rows.length ? '<div class="gw-h">Recently opened</div>' : '';
    rows.forEach(function (c) { after2.appendChild(c); });
    var pins = pinned().map(function (x) { var a = linkByKey(x.k); return a ? gwClone(a, '<button type="button" class="gw-unpin" data-gw-unpin="' + esc(x.k) + '" title="Unpin" aria-label="Unpin ' + esc(x.t) + '"></button>') : null; }).filter(Boolean);
    if (pins.length) { after2.insertAdjacentHTML('beforeend', '<div class="gw-h">Pinned</div>'); pins.forEach(function (c) { after2.appendChild(c); }); }
    else after2.insertAdjacentHTML('beforeend', '<div class="gw-h">Pinned</div><p class="gw-hint">Point at any item in the top menu and press its pin to keep it here.</p>');
    if (A2.innerHTML !== after2.innerHTML) A2.replaceChildren.apply(A2, [].slice.call(after2.childNodes));
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-gw-unpin],[data-gw-per],[data-gwdoc]'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (t.hasAttribute('data-gw-unpin')) { var k = t.getAttribute('data-gw-unpin'); togglePin(k, (pinned().filter(function (x) { return x.k === k; })[0] || {}).t || ''); }
    else if (t.hasAttribute('data-gw-per')) { if (NS.periodBox) NS.periodBox(); }
    else { var ap = A(); if (ap && ap.viewDoc) ap.viewDoc(t.getAttribute('data-gwdoc')); }
  }, true);
  window.addEventListener('hashchange', noteScreen);
  var gwT = 0, gwSoon = function () { clearTimeout(gwT); gwT = setTimeout(gateway, 250); };
  document.addEventListener('ns-saved', gwSoon); document.addEventListener('ns-data', gwSoon); window.addEventListener('resize', gwSoon);
  NS.gateway = gateway;

  /* ---------- where you are, in the status bar (Busy: 'Transactions -> Sales') ---------- */
  function sbPath() {
    var sb = $('[data-sbar] .s-l'); if (!sb || !A() || !A().biz) return;
    var el = $('[data-s-path]', sb); if (!el) { el = NS.el('span', { 'class': 's-path', 'data-s-path': '' }); var fy = $('[data-s-fy]', sb); if (fy && fy.parentNode) fy.parentNode.insertBefore(el, fy.nextSibling); else sb.appendChild(el); }
    var f = $('#app-form[open]'), out = [];
    var h = location.hash.replace(/^#/, ''), a = h ? ($('#ns-side a[href="#' + h + '"]:not(.gw-row)') || $('#ns-side a[data-hsec="' + h + '"]:not(.gw-row)') || $('#ns-side a[data-sec="' + h.split('/')[0] + '"]:not(.gw-row)')) : null;
    if (f) { var t = (($('h2', f) || {}).textContent || '').split(' · ')[0].trim(); var fa = $('#ns-side a[data-dform="' + f.getAttribute('data-kind') + '"]:not(.gw-row)'); out = [fa ? grpOf(fa) : 'Transactions (Vouchers)', subOf(fa), t]; }
    else if (!h || h === 'home' || $('#ns-side a[data-sec="home"][aria-current="page"]')) out = ['Gateway'];
    else if (a) out = [grpOf(a), subOf(a), (a.textContent || '').trim().split('\n')[0]];
    else { var h2 = $('[data-pane]:not([hidden]) h2'), t2 = h2 ? [].slice.call(h2.childNodes).filter(function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join(' ').replace(/\?$/, '').trim() : ''; out = t2 ? [t2] : []; }   /* the heading's own words, not its buttons */
    el.textContent = out.filter(Boolean).join(' › ');
  }
  function grpOf(a) { var g = a && a.closest('.sg'); if (!g) return ''; var k = g.getAttribute('data-sg'); return k === 'top' ? '' : sgName(k); }
  function subOf(a) { var k = a && a.getAttribute('data-sub'); return k && SUBN[k] || ''; }
  window.addEventListener('hashchange', function () { setTimeout(sbPath, 300); });
  new MutationObserver(function (m) { if (m.some(function (x) { return x.target && x.target.id === 'app-form'; })) setTimeout(sbPath, 60); })
    .observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['open'] });
  /* ---------- calculator (Ctrl+Alt+C): type a sum, Enter works it out; Use puts the answer in the box you were in ---------- */
  var calcDlg = null, calcFrom = null, calcHist = [];
  function calcVal(x) {
    var e = String(x || '').replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    if (!/^[\d\s.+\-*/()]+$/.test(e) || !/\d/.test(e)) return null;
    try { var v = Function('"use strict";return (' + e + ')')(); return typeof v === 'number' && isFinite(v) ? Math.round(v * 1e6) / 1e6 : null; } catch (er) { return null; }
  }
  function calc() {
    calcFrom = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) ? document.activeElement : null;
    if (!calcDlg) {
      calcDlg = NS.el('dialog', { 'class': 'calc-dlg', 'aria-labelledby': 'calc-h' });
      calcDlg.innerHTML = '<div class="dlg-hd"><h2 id="calc-h">Calculator</h2><button type="button" class="btn sm" data-calc-x>Close</button></div><div class="calc-b">' +
        '<input id="calc-in" type="text" inputmode="decimal" autocomplete="off" aria-label="Sum to work out" placeholder="For example 1250*18% or (450+120)*3">' +
        '<p class="calc-r" aria-live="polite">= <b data-calc-r>0</b></p><div class="calc-a"><button type="button" class="btn sm" data-calc-copy>Copy</button><button type="button" class="btn sm primary" data-calc-use>Use in the box</button></div>' +
        '<ol class="calc-h" data-calc-hist></ol><p class="soft">+ − × ÷ and %: 18% of 1250 is 1250*18%. Enter keeps the line below.</p></div>';
      document.body.appendChild(calcDlg);
      var inp = $('#calc-in', calcDlg), out = $('[data-calc-r]', calcDlg), hist = $('[data-calc-hist]', calcDlg);
      var show = function () { var v = calcVal(inp.value); out.textContent = v === null ? (inp.value.trim() ? '…' : '0') : NS.money ? String(v) : v; return v; };
      inp.addEventListener('input', show);
      inp.addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var v = show(); if (v === null) return; calcHist.unshift(inp.value + ' = ' + v); calcHist = calcHist.slice(0, 6); hist.innerHTML = calcHist.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); inp.value = String(v); });
      calcDlg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var v = calcVal(inp.value);
        if (b.hasAttribute('data-calc-x')) calcDlg.close();
        else if (b.hasAttribute('data-calc-copy') && v !== null) { try { navigator.clipboard.writeText(String(v)); NS.toast('Copied ' + v); } catch (er) {} }
        else if (b.hasAttribute('data-calc-use') && v !== null) { calcDlg.close(); if (calcFrom && calcFrom.isConnected) { calcFrom.value = String(v); calcFrom.dispatchEvent(new Event('input', { bubbles: true })); calcFrom.dispatchEvent(new Event('change', { bubbles: true })); calcFrom.focus(); } }
      });
    }
    calcDlg.showModal(); var i0 = $('#calc-in', calcDlg); i0.focus(); i0.select();
  }
  NS.calc = calc;
  function groupHub(hub) {
    var made = {}, fold = sgFolded(), done = {};
    function box(k) {
      if (made[k]) return made[k];
      var g = $('.sg[data-sg="' + k + '"]', hub);
      if (!g) {
        g = NS.el('div', { 'class': 'sg' + (k === 'top' ? ' sg-top' : ''), 'data-sg': k });
        g.innerHTML = (k === 'top' ? '' : '<button type="button" class="sg-h" aria-expanded="true"><span data-i18n="desk.um_' + k + '">' + esc(NS.t('desk.um_' + k)) + '</span></button>') + '<div class="sg-b"></div>';
        var order = SG.map(function (x) { return x[0]; }).concat(['more']), at = order.indexOf(k), next = null;
        $$('.sg', hub).forEach(function (o) { if (!next && order.indexOf(o.getAttribute('data-sg')) > at) next = o; });
        hub.insertBefore(g, next);
        var h = $('.sg-h', g);
        if (h) h.addEventListener('click', function () { var f = sgFolded(), shut = !g.classList.contains('shut'); g.classList.toggle('shut', shut); this.setAttribute('aria-expanded', String(!shut)); f['u-' + k] = shut; try { localStorage.setItem('ns-sg', JSON.stringify(f)); } catch (e) {} });
        var big = window.matchMedia && matchMedia('(min-width: 901px)').matches;   /* a computer: the top menu bar has every group, so the left side starts folded (owner 19 Nov 2026) */
        if (h && (('u-' + k) in fold ? fold['u-' + k] : big)) { g.classList.add('shut'); h.setAttribute('aria-expanded', 'false'); }
      }
      return (made[k] = $('.sg-b', g));
    }
    /* a sub-heading whose entries are all switched off for this business is hidden too (R-007: Inventory Reports, Trade Registers and Audit stood empty) */
    function tidySubs() {
      $$('.sg-b', side || document).forEach(function (b) {
        var kids = Array.prototype.slice.call(b.children), i, j, any;
        for (i = 0; i < kids.length; i++) {
          if (!kids[i].classList.contains('sg-sub')) continue;
          any = false;
          for (j = i + 1; j < kids.length && !kids[j].classList.contains('sg-sub'); j++) if (!kids[j].hidden && getComputedStyle(kids[j]).display !== 'none') { any = true; break; }
          kids[i].hidden = !any;
        }
      });
    }
    NS.sideTidy = tidySubs;
    function sort() {
      SG.forEach(function (g) {
        var b = box(g[0]), sub = '';
        g[1].forEach(function (x) {
          if (typeof x === 'string' && x.charAt(0) === '§') {   /* a sub-heading: what follows sits under it */
            sub = x.slice(1); if (!$(':scope > .sg-sub[data-sub="' + sub + '"]', b) && SUBN[sub]) b.appendChild(NS.el('div', { 'class': 'sg-sub', 'data-sub': sub }, esc(SUBN[sub])));
            return;
          }
          if (typeof x === 'string') { var a = $(':scope > a[data-sec="' + x + '"]', hub) || $('.sg-b > a[data-sec="' + x + '"]', hub); if (a) { b.appendChild(a); if (sub) a.setAttribute('data-sub', sub); else a.removeAttribute('data-sub'); } return; }
          var id = JSON.stringify(x); if (!done[id]) { var v = vItem(x); done[id] = v || 1; } if (done[id] && done[id] !== 1) { b.appendChild(done[id]); if (sub) done[id].setAttribute('data-sub', sub); }
        });
      });
      $$(':scope > a[data-sec]', hub).forEach(function (a) { box('more').appendChild(a); });
      /* every group (Masters, Transactions, Reports, GST and tax, Utilities...) in A to Z order of the names on screen (owner 19 Nov); Dashboard and My day stay on top */
      erpNames(side || document);   /* accounting names first, so the A to Z order uses them */
      $$('.sg[data-sg="x-docs"] .sg-b, .sg[data-sg="x-more"] .sg-b', side || document).forEach(abcSort);
      $$('#ns-side a[data-ic^="t-"], #ns-side a[data-ic^="d-"]').forEach(function (a) {
        var id = a.getAttribute('data-ic').replace(/^[td]-/, ''), m = DOCKEY[id], c = SITEKEY[id] || (SECKEY[id] && SECKEY[id][0]), k = m ? (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]) : c ? 'Alt+G ' + c : '';
        if (k && !a.getAttribute('data-kh')) { a.setAttribute('data-kh', k); a.title = (a.textContent || '').trim() + '  ·  ' + k; }
      });
      var stfOn = window.NSApp && NSApp.stfTabs ? NSApp.stfTabs() : null;   /* payroll parts that are switched off stay out of the menu */
      if (stfOn) $$('a[data-hsec^="stf/"]', side || document).forEach(function (a) { a.hidden = stfOn.indexOf(a.getAttribute('data-hsec').slice(4)) < 0; });
      $$('a[data-oract]', side || document).forEach(function (a) { a.hidden = !(window.NSApp && NSApp.orAct); });
      Object.keys(made).forEach(function (k) { if (k !== 'top') abcSort(made[k]); });
      tidySubs();
      gwSoon(); setTimeout(sbPath, 50);
      var cur = $('a[aria-current="page"]', hub); if (cur) { var g = cur.closest('.sg'); if (g && g.classList.contains('shut')) { g.classList.remove('shut'); var h = $('.sg-h', g); if (h) h.setAttribute('aria-expanded', 'true'); } }
    }
    var lastSig = '';
    function sideSig() { return [$$('a', side || document).length, (NS.lang && NS.lang()) || '', window.NSApp && NSApp.stfTabs ? String(NSApp.stfTabs()) : '', !!(window.NSApp && NSApp.orAct)].join('|'); }
    var sort0 = sort; sort = function () { sort0(); lastSig = sideSig(); };
    sort();
    document.addEventListener('ns-lang', function () { setTimeout(sort, 60); });   /* another language: another A to Z */
    new MutationObserver(function () { if ($(':scope > a[data-sec]', hub)) sort(); }).observe(hub, { childList: true });
    /* Speed (27 Nov 2026): a screen change does not rebuild and re-sort the whole menu when nothing in it changed (it did, with a layout read for every link) */
    window.addEventListener('hashchange', function () { setTimeout(function () { if (sideSig() !== lastSig) sort(); else { gwSoon(); sbPath(); var cur2 = $('a[aria-current="page"]', hub); if (cur2) { var g2 = cur2.closest('.sg'); if (g2 && g2.classList.contains('shut')) { g2.classList.remove('shut'); var h2 = $('.sg-h', g2); if (h2) h2.setAttribute('aria-expanded', 'true'); } } } }, 50); });
  }
  function build() {
    side = $('#ns-side'); sbar = $('[data-sbar]');
    if (!side) return;
    /* the backup reminder sits inside the page, under the title bar, so the title bar is always at the top */
    var rem = $('#ns-remind'), main = $('#main'); if (rem && main) main.insertBefore(rem, main.firstChild);
    $$('a', side).forEach(function (a) { if (!a.title) a.title = (a.textContent || '').trim(); });
    if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $$('.desk-cmdbtn kbd').forEach(function (k) { k.textContent = '⌘ K'; });
    if (LOCAL) $$('a[data-port]', side).forEach(function (a) { a.href = 'http://localhost:' + a.getAttribute('data-port') + '/'; });
    adoptHub();
    side.addEventListener('click', function (e) {
      if (e.target.closest('[data-side-mini]')) { mini(); return; }
      if (e.target.closest('a') && !wide()) drawer(false);
      /* another screen opens at its top, not half-way down where the last one was scrolled (round C) */
      if (e.target.closest('a[data-sec]')) setTimeout(function () { window.scrollTo(0, 0); }, 0);
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-side-btn]')) toggleMenu();
      else if (e.target.closest('[data-side-shade]')) drawer(false);
      else if (e.target.closest('[data-desk-cmd]')) palette();
      else if (e.target.closest('[data-desk-install]')) install();
      else if (e.target.closest('[data-s-keys]')) keysSheet();
      else if (e.target.closest('[data-s-backup]')) click('[data-act="my-data"]');
    });
    if (LS.get('ns-side-mini') === '1') mini(true);
    /* a small laptop window (or 150% zoom): the menu starts folded to icons unless the user opened it on purpose (round C) */
    else if (wide() && innerWidth < 1100 && LS.get('ns-side-mini') !== '0') mini(true);
    var cur = $('a[aria-current=page]', side); if (cur && cur.scrollIntoView && wide()) cur.scrollIntoView({ block: 'nearest' });
    status();
    var pane = $('[data-pane]');
    if (pane) new MutationObserver(function () { adoptHub(); status(); }).observe(pane, { childList: true });
    if (standalone()) root.classList.add('installed');
    window.addEventListener('hashchange', here); here();
  }
  /* inside the App a document maker opens in its frame (#do/<site>/...): that tool lights up in the side menu */
  function here() {
    if (!A() || !side) return;
    var m = /^#do\/([a-z0-9-]+)/.exec(location.hash), on = null;
    $$('.side-g:not(.side-own) a', side).forEach(function (a) {
      var hit = m && (a.href.indexOf('//' + m[1] + '.niveshsahayak.in') > 0 || a.getAttribute('data-port') && (A().toolUrl(m[1]) === a.href || m[1] === 'my' && a.getAttribute('data-ic') === 'set'));
      if (hit) { a.setAttribute('aria-current', 'page'); on = a; } else a.removeAttribute('aria-current');
    });
    $$('a[data-sec]', side).forEach(function (a) { if (m) a.setAttribute('aria-current', 'false'); });
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- status bar ---------- */
  function ago(ts) {
    if (!ts) return T('nobackup');
    var d = Math.floor((Date.now() - ts) / 864e5);
    return T('backup', { d: d < 1 ? T('today') : T('days', { n: d }) });
  }
  var sbizP = null;
  function bizName() {
    if (A() && A().biz) { var b = A().biz(); return Promise.resolve(b ? b.name : ''); }
    if (!window.NSStore) return Promise.resolve('');
    return Promise.all([NSStore.list('biz'), NSStore.meta('settings')]).then(function (r) {
      var cfg = r[1] || {}, want = NS.curBiz() || cfg.defBiz;
      var b = r[0].filter(function (x) { return x.id === want; })[0] || r[0][0]; return b ? b.name : '';
    }).catch(function () { return ''; });
  }
  function status() {
    if (!sbar) return;
    var pp = A() && A().biz && NS.period && NS.period();
    $('[data-s-fy]', sbar).textContent = pp ? NS.fmtDate(pp.from) + ' – ' + NS.fmtDate(pp.to) : T('fy', { y: NS.fy(NS.today()) });
    net();
    if (!window.NSStore) return;
    clearTimeout(sbizP); sbizP = setTimeout(function () {
      NSStore.ready().then(function () {
        $('[data-s-store]', sbar).textContent = NSStore.mode() === 'vault' ? T('shared') : T('local');
        bizName().then(function (n) { var e = $('[data-s-biz]', sbar); e.textContent = n; e.hidden = !n; });
        NSStore.meta('lastBackup').then(function (ts) {
          var e = $('[data-s-backup]', sbar); e.textContent = ago(ts);
          e.classList.toggle('warn', !ts || Date.now() - ts > 7 * 864e5);
        });
      }).catch(function () {});
    }, 60);
  }
  function net() {
    if (!sbar) return;
    var e = $('[data-s-net]', sbar), on = navigator.onLine !== false;
    e.textContent = on ? T('online') : T('offline'); e.className = on ? 'on' : 'off';
  }
  function click(sel) { var e = $(sel); if (e) e.click(); }

  /* ---------- Install (the browser's own install prompt; hidden once installed) ---------- */
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; var b = $('[data-desk-install]'); if (b && !standalone()) b.hidden = false; });
  window.addEventListener('appinstalled', function () { deferredInstall = null; var b = $('[data-desk-install]'); if (b) b.hidden = true; NS.toast(T('installed')); });
  /* owner 21 Nov: "make the web version like the Windows software": on the App the Install button is always there (not installed,
     not the Windows program) and opens a box that says what installing gives and, where the browser has no install prompt, the
     exact steps for that browser; plus one gentle note on the 3rd day of use, again at most once a month. App screens are English. */
  var ISAPP = !!(window.NS_CFG && NS_CFG.inapp) && window.top === window;
  function winProg() { return !!window.NSDesktopXL || /Electron\//.test(navigator.userAgent); }
  function browserIs() {
    var u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return 'ios';
    var mob = /Android/.test(u);
    if (/SamsungBrowser/.test(u)) return 'samsung';
    if (/Firefox\//.test(u)) return mob ? 'ffandroid' : 'firefox';
    if (/Edg\//.test(u)) return mob ? 'android' : 'edge';
    if (/OPR\//.test(u)) return mob ? 'android' : 'opera';
    if (/Chrome\//.test(u)) return mob ? 'android' : 'chrome';
    if (/Safari\//.test(u)) return 'safari';
    return 'other';
  }
  var STEPS = {
    chrome: ['Click the <b>install</b> icon at the right end of the address bar,', 'or open the menu <b>&#8942;</b> › <b>Cast, save and share</b> › <b>Install page as app</b>.', 'Press <b>Install</b>.'],
    edge: ['Click the <b>App available</b> icon at the right end of the address bar,', 'or open the menu <b>…</b> › <b>Apps</b> › <b>Install this site as an app</b>.', 'Press <b>Install</b>.'],
    opera: ['Open the menu, choose <b>Install NSBiz</b> (or look for the install icon in the address bar).'],
    android: ['Tap the menu <b>&#8942;</b> at the top right.', 'Tap <b>Add to home screen</b> (or <b>Install app</b>).', 'Tap <b>Install</b>. NSBiz now has its own icon on your home screen.'],
    samsung: ['Tap the menu <b>&#9776;</b> at the bottom.', 'Tap <b>Add page to</b> › <b>Home screen</b>.'],
    ffandroid: ['Tap the menu <b>&#8942;</b>.', 'Tap <b>Install</b> (or <b>Add to Home screen</b>).'],
    ios: ['Tap the <b>Share</b> button (the square with an arrow).', 'Scroll down and tap <b>Add to Home Screen</b>.', 'Tap <b>Add</b>. NSBiz now has its own icon on your home screen.'],
    safari: ['In Safari on a Mac: open the <b>File</b> menu › <b>Add to Dock</b>.'],
    firefox: ['Firefox on a computer cannot install web apps.', 'Open <b>app.niveshsahayak.in</b> in <b>Chrome</b> or <b>Edge</b> and install it there, or download <b>NSBiz for Windows</b> below.'],
    other: ['Open your browser menu and look for <b>Install app</b> or <b>Add to home screen</b>.', 'If there is none, use Chrome or Edge, or download NSBiz for Windows below.']
  };
  function installBox() {
    var old = $('#ns-inst'); if (old) old.remove();
    var b = browserIs(), win = /Windows/.test(navigator.userAgent);
    var d = NS.el('dialog', { id: 'ns-inst', class: 'inst-dlg', 'aria-labelledby': 'ns-inst-h' });
    d.innerHTML = '<h2 id="ns-inst-h">Install NSBiz on this device</h2>' +
      '<ul class="inst-why"><li><b>Its own window and icon</b>, like any other program: no address bar, no tabs.</li>' +
      '<li><b>Opens without the internet</b> and starts faster.</li><li><b>Same data as now.</b> Nothing moves and nothing is sent to us.</li></ul>' +
      (deferredInstall ? '<p><button type="button" class="btn primary" data-inst-go>Install now</button></p>' :
        '<p class="inst-how">How to install in this browser:</p><ol class="inst-steps">' + STEPS[b].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>') +
      (win ? '<p class="soft inst-win">Prefer a normal Windows program with automatic daily copies of your data and the office network? <a href="/desktop/">Download NSBiz for Windows</a> (free).</p>' : '') +
      '<div class="inst-b"><button type="button" class="btn" data-inst-x>Close</button></div>';
    document.body.appendChild(d);
    var go = $('[data-inst-go]', d);
    if (go) go.onclick = function () {
      var p = deferredInstall; if (!p) return;
      p.prompt(); p.userChoice.finally(function () { deferredInstall = null; d.close(); });
    };
    $('[data-inst-x]', d).onclick = function () { d.close(); };
    d.addEventListener('close', function () { d.remove(); });
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
  }
  /* the note: from the 3rd day the App was used on this device; "Not now" waits 30 days */
  function installNote() {
    if (!ISAPP || standalone() || winProg() || $('#ns-wncard') || $('#ns-instnote')) return;
    var now = Date.now(), days = [], later = 0;
    try { days = JSON.parse(localStorage.getItem('ns-inst-days') || '[]'); later = +localStorage.getItem('ns-inst-later') || 0; } catch (e) {}
    var today = new Date().toISOString().slice(0, 10);
    if (days.indexOf(today) < 0) { days.push(today); days = days.slice(-5); try { localStorage.setItem('ns-inst-days', JSON.stringify(days)); } catch (e) {} }
    if (days.length < 3 || now < later) return;
    if (document.querySelector('dialog[open]')) { setTimeout(installNote, 5000); return; }
    var bar = NS.el('div', { id: 'ns-instnote', class: 'remind', role: 'status' });
    bar.innerHTML = '<div class="wrap"><span><b>Install NSBiz on this device:</b> its own window and icon, and it opens without the internet.</span>' +
      '<button type="button" class="btn primary" data-inst-open>Install</button><button type="button" class="btn" data-inst-later>Not now</button></div>';
    $('[data-inst-open]', bar).onclick = function () { bar.remove(); installBox(); };
    $('[data-inst-later]', bar).onclick = function () { try { localStorage.setItem('ns-inst-later', String(now + 30 * 864e5)); } catch (e) {} bar.remove(); };
    document.body.appendChild(bar);
  }
  if (ISAPP && !standalone() && !winProg()) {
    var showBtn = function () {
      var b = $('[data-desk-install]'); if (b) b.hidden = false;
      /* phones: the title bar has no room for the button, so the side menu gets it too */
      var sd = $('#ns-side'), g = sd && $('.side-g', sd);
      if (g && !$('.side-inst', sd)) { var x = NS.el('button', { type: 'button', class: 'side-a side-inst', 'data-desk-install': '' }); x.setAttribute('aria-label', 'Install NSBiz on this device'); x.innerHTML = '<img src="/icons/icon-192.png" alt="" width="40" height="40"><span class="si-t"><b>Install NSBiz</b><small>Own icon, opens like an app, works offline.</small></span><span class="si-go">Install</span>'; g.parentNode.insertBefore(x, g); }   /* above the groups: never folded away */
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBtn); else showBtn();
    window.addEventListener('load', function () { setTimeout(installNote, 8000); });
  }
  window.addEventListener('appinstalled', function () { var n = $('#ns-instnote'); if (n) n.remove(); var si = $('.side-inst'); if (si) si.remove(); });
  function install() {
    if (ISAPP) { installBox(); return; }
    if (!deferredInstall) { NS.toast(T('installhow')); return; }
    deferredInstall.prompt(); deferredInstall.userChoice.finally(function () { deferredInstall = null; var b = $('[data-desk-install]'); if (b) b.hidden = true; });
  }


  /* ---------- shortcuts for every tool (owner 2026-11-18: "like normal Windows software") ----------
     Tally-style F keys for new entries, Alt+letter for the main screens, and Alt+G + a 2-letter code ("Go to", as in
     TallyPrime) for EVERY screen and document maker. Fixed letters, so a key never moves when the business type hides tools. */
  var SECKEY = { inbox: ['FW'], home: ['DB'],   /* FW = From the add-on (things sent From the Web, NSBiz Helper) */
    sales: ['SL'], money: ['MN'], acx: ['OI'], stf: ['SF'], itx: ['IT'], bimp: ['BI'], mig: ['SW'], mkimp: ['MQ'], msg: ['MG'], pd: ['PD'], env: ['EO'], lh: ['LM'], dues: ['DU'],
    msme: ['MS'], limits: ['LH'], buy: ['PE'], parties: ['PA'], grp: ['GR'], chq: ['CQ'], books: ['CB'], cash: ['CK'], repeat: ['RB'],
    reports: ['RE'], day: ['MD'], tools: ['AT'], fin: ['FA'], capl: ['CL'], b2jv: ['JE'], b2fa: ['FX'], b2gd: ['GD'], b2make: ['PR'],
    b2job: ['JW'], b2profit: ['PF'], b2sman: ['SM'], b2year: ['YE'], features: ['AF'], packs: ['TP'], trust: ['DM'], warr: ['WS'], cacom: ['CC'],
    fees: ['FE'], stock: ['SK'], fam: ['MA'], cadb: ['CD'], cadoc: ['CA'], cagst: ['CG'], ebook: ['EB'], khata: ['KH'], preg: ['PG'], dlist: ['DR'], clist: ['CR'], ssum: ['SY'], psum: ['PY'], vreg: ['VR'], cbsum: ['CS'], mprint: ['MV'], coa: ['AC'], acl: ['LA'], masters: ['MT'], tdsr: ['TQ'], gststk: ['GF'], gtds: ['GW'], isd: ['GJ'], charts: ['CH'], pdffill: ['FQ'], ftools: ['FT'], config: ['CF'],
    gsum: ['GS'], gvch: ['GV'], os: ['OS'], exc: ['TC'], int: ['IR'], bw: ['BW'], ord: ['OU'],
    /* menu entries that had no key (owner 19 Nov 2026): masters, payroll parts and the final account views */
    'masters/led': ['LD'], 'masters/grp': ['AG'], 'masters/bank': ['BK'], 'masters/vt': ['VT'], 'masters/item': ['IM'], 'masters/igrp': ['IG'], 'masters/unit': ['UM'],
    'masters/trn': ['TN'], 'masters/veh': ['VH'], 'masters/biz': ['CY'], 'stf/emp': ['EP'], 'stf/heads': ['HD'], 'stf/run': ['RS'], 'stf/att': ['AD'], 'stf/leave': ['LV'],
    'stf/adv': ['AV'], 'stf/loan': ['LN'], 'stf/year': ['BG'], 'stf/pf': ['EF'], 'stf/esi': ['EI'], 'stf/tax': ['SD'], 'fin/bs': ['BS'], 'fin/pl': ['PL'], 'fin/tb': ['TB'] };
  /* other menu entries with fixed codes: the Inventory Vouchers entries of the Orders screen, the GST and TDS sites, My data parts */
  var ORKEY = { grn: 'GN', rejin: 'GI', rejout: 'GO', lc: 'LC' };
  var SITEKEY = { gstr1: 'GA', gstr3b: 'GB', gstr2b: 'GC', cmp08: 'CP', tds: 'TD',
    /* the free tools under More free tools (owner 19 Nov 2026); Stock keeps the code SK of its screen */
    ca: 'AW', amc: 'AM', 'bank-reco': 'BR', barcode: 'BC', calc: 'CU', declaration: 'DF', distance: 'DS', 'e-invoice': 'EV', 'eway-bill': 'EW', 'export-invoice': 'XI',
    garage: 'GG', 'gst-calendar': 'DD', gstin: 'GK', hsn: 'HS', ifsc: 'IF', learn: 'LG', marketplace: 'MK', compare: 'NC', pincode: 'PN', 'price-list': 'LP',
    'profit-loss': 'PK', share: 'SH', tally: 'TL', file: 'WF' };
  var MYKEY = { backup: 'BU' };
  var QAKEY = { party: 'NP', item: 'NI' };   /* Go to codes of New party / New item (quick add) */
  /* Ctrl+Alt + a letter (owner 19 Nov 2026): the Shortcuts panel's items that had no simple key. A letter -> what it opens. */
  var CAKEY = { q: 'quick', p: 'q:party', i: 'q:item', t: 'fin/tb', b: 'fin/bs', l: 'fin/pl', d: 'dlist', r: 'clist', s: 'stock', c: 'calc' };
  var CALBL = {}; Object.keys(CAKEY).forEach(function (l) { CALBL[CAKEY[l]] = 'Ctrl+Alt+' + l.toUpperCase(); });
  function simpleKey(s) { return CALBL[s] || fName(s); }
  function caRun(job) {
    if (/^q:/.test(job)) { if (NS.quickAddNew) NS.quickAddNew(job.slice(2)); return; }
    if (job === 'calc') { calc(); return; }
    if (job === 'quick') { var ap = A(); if (ap && ap.quickEntry) ap.quickEntry(); return; }
    if (job === 'stock') { var st = $('#ns-side a[data-sec="stock"]'); if (st) st.click(); else location.hash = 'do/stock/'; return; }
    location.hash = job;
  }   /* ord: orders.js (ERP round 2) */   /* billwise.js (ERP Round 2): interest report, bill-wise settings */   /* reports.js (ERP review round 1): group summary, group vouchers, bill-wise outstanding, things to check */
  var DOCKEY = { billing: ['IN'], quotation: ['QT'], proforma: ['PI'], 'sales-order': ['SO'], challan: ['DC'], 'purchase-order': ['PO'],
    'credit-note': ['CN'], 'debit-note': ['DN'], 'cash-memo': ['CM'], receipt: ['RC'], voucher: ['VC'], 'self-invoice': ['SI'], 'rent-receipt': ['RR'],
    'salary-slip': ['SS'], 'petty-cash': ['PC'], pos: ['PS'], pharmacy: ['PH'], restaurant: ['RT'], bilty: ['LR'], 'job-card': ['JC'], hotel: ['HT'],
    rent: ['RN'], 'contractor-bill': ['CT'], 'fee-receipt': ['FR'], clinic: ['CV'], salon: ['SN'], jewellery: ['JL'], garment: ['GM'], mandi: ['MI'],
    petrol: ['PP'], dairy: ['DY'], subscribers: ['SU'], tripsheet: ['TS'] };
  /* new entries: [form, 2-letter code, F key] (the App's own forms) */
  var FORMKEY = [['sale', 'SB', 'F8'], ['min', 'MR', 'F6'], ['mout', 'MP', 'F5'], ['pbill', 'PB', 'F9'], ['exp', 'EX', 'F10'], ['contra', 'CO', 'F4'], ['pret', 'PT', ''], ['ob', 'OB', ''], ['genr', 'RV', ''], ['genp', 'PM', '']];   /* A-10: Receipt / Payment with any ledgers */
  var FKEY = { F3: 'biz', F4: 'contra', F5: 'mout', F6: 'min', F7: 'b2jv', F8: 'sale', F9: 'pbill', F10: 'exp', 'Ctrl+F8': 'credit-note', 'Ctrl+F9': 'debit-note' };
  var ALTKEY = {};   /* letter -> what it opens (filled from SECKEY / DOCKEY) */
  Object.keys(SECKEY).forEach(function (s) { if (SECKEY[s][1]) ALTKEY[SECKEY[s][1].toLowerCase()] = { sec: s }; });
  Object.keys(DOCKEY).forEach(function (s) { if (DOCKEY[s][1]) ALTKEY[DOCKEY[s][1].toLowerCase()] = { site: s }; });
  function secName(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); return a ? (a.textContent || '').trim() : ''; }
  function goSec(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); if (a) { a.click(); a.focus(); } else location.hash = s; }
  function newDoc(site) { var app = A(); if (app && app.newDoc) app.newDoc(site); else goUrl(siteUrl(site)); }
  function runForm(f) {
    var app = A(); if (!app || !app.openForm) return;
    (app.whenReady || function (g) { g(); })(function () { if (app.biz() && !$('dialog[open]')) app.openForm(f); });
  }
  function fRun(what) {
    var app = A();
    if (isOff(what)) { NS.toast(NS.t('desk.offkey')); return; }
    if (what === 'biz') { if (app && app.switchBiz) (app.whenReady || function (g) { g(); })(app.switchBiz); return; }
    if (SECKEY[what]) { goSec(what); return; }
    if (DOCKEY[what]) { newDoc(what); return; }
    runForm(what);
  }
  function fName(k) { var r = []; Object.keys(FKEY).forEach(function (x) { if (FKEY[x] === k) r.push(x); }); return r[0] || ''; }
  /* every tool with its keys: [group, name, direct key, code, run] (the sheet, the Go to box and the Ctrl K box use it) */
  function registry() {
    var app = A(), out = [];
    if (!app || !app.biz) return out;
    FORMKEY.forEach(function (f) { out.push({ g: 'rec', off: offForm(f[0]), t: app.T(f[0] === 'sale' ? 'qe_sale' : f[0]), k: f[2], c: f[1], run: function () { runForm(f[0]); } }); });
    out.push({ g: 'rec', t: NS.t('app.qe_title'), k: 'Ctrl+Alt+Q', c: 'QE', run: function () { if (app.quickEntry) app.quickEntry(); } });
    $$('#ns-side a[data-sec]').forEach(function (a) {
      var s = a.getAttribute('data-sec'), m = SECKEY[s] || [];
      out.push({ g: 'go', off: offSec(s), t: (a.textContent || '').trim(), k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { goSec(s); } });
    });
    /* report screens that sit in the side menu as plain links (Debtors list, Chart of Accounts...): Alt+G codes and Ctrl K find them too (P2-10) */
    $$('#ns-side a[data-hsec]').forEach(function (a) {
      var s = a.getAttribute('data-hsec'), m = SECKEY[s] || [];
      if (out.some(function (x) { return x.sec === s; })) return;
      out.push({ g: 'go', sec: s, off: false, t: (a.textContent || '').trim(), k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { location.hash = s; } });
    });
    /* F1-6: every screen that has a Go to code on the Keyboard shortcuts page works, also when the side menu does not list it
       (cash and bank books, stock, CA hand-over, e-books...). The account ledger code opens the Chart of Accounts to pick the account. */
    var have = {}; out.forEach(function (x) { if (x.c) have[x.c] = 1; });
    Object.keys(SECKEY).forEach(function (s) {
      var m = SECKEY[s]; if (!m[0] || have[m[0]] || offSec(s)) return;
      var a = $('#ns-side a[data-sec="' + s + '"]'), lk = 'app.' + s, lbl = a ? (a.textContent || '').trim() : NS.t(lk) !== lk ? NS.t(lk) : s;
      /* screens that live on another site of ours (F1-6 re-check: they fell back to the Dashboard): open that site inside the App */
      var OTHER = { stock: 'do/stock/', cadb: 'do/ca/#cadb', cadoc: 'do/ca/#cadoc', cagst: 'do/ca/#cagst' };
      var to = s === 'acl' ? 'coa' : OTHER[s] || s;
      have[m[0]] = 1;
      out.push({ g: 'go', sec: s, off: false, t: s === 'acl' ? NS.t('desk.v_coa') : lbl, k: simpleKey(s) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0], run: function () { if (a && !OTHER[s]) goSec(s); else location.hash = to; } });
    });
    (app.newDocs ? app.newDocs() : []).forEach(function (n) {
      var m = DOCKEY[n[0]] || [];
      out.push({ g: 'new', off: offSite(n[0]), t: n[1], k: fName(n[0]) || (m[1] ? 'Alt+' + m[1] : ''), c: m[0] || '', run: function () { newDoc(n[0]); } });
    });
    var byLink = function (sel, code) { var a = $(sel); if (!a || a.hidden) return; out.push({ g: 'go', off: false, t: (a.textContent || '').trim(), k: '', c: code, run: function () { a.click(); } }); };
    Object.keys(ORKEY).forEach(function (k) { byLink('#ns-side a[data-oract="' + k + '"]', ORKEY[k]); });
    Object.keys(SITEKEY).forEach(function (k) { byLink('#ns-side .sg a[data-ic="t-' + k + '"]', SITEKEY[k]); });
    Object.keys(MYKEY).forEach(function (k) { byLink('#ns-side a[data-my="' + k + '"]', MYKEY[k]); });
    if (NS.quickAddNew) Object.keys(QAKEY).forEach(function (k) { out.push({ g: 'rec', off: false, t: NS.t('desk.v_new' + k), k: CALBL['q:' + k], c: QAKEY[k], run: function () { NS.quickAddNew(k); } }); });
    /* a screen or maker this table does not know yet still gets a code: its first free pair of letters */
    var used = {}; out.forEach(function (x) { if (x.c) used[x.c] = 1; });
    out.forEach(function (x) {
      if (x.c) return;
      var L = (x.t || '').toUpperCase().replace(/[^A-Z]/g, '');
      for (var i = 1; i < L.length && !x.c; i++) { var c = L[0] + L[i]; if (!used[c]) { x.c = c; used[c] = 1; } }
    });
    return out;
  }
  /* switched off for this type of business (firstrun.js)? A screen, a form or a site (maker / feature site) */
  function offSec(s) { var a = $('#ns-side a[data-sec="' + s + '"]'); return !!(a && NS.featHidden && NS.featHidden(a)); }
  function offSite(s) { if (!NS.featHidden) return false; var a = document.createElement('a'); a.setAttribute('data-ic', 'd-' + s); return NS.featHidden(a); }
  function offForm(f) { return !!(NS.featHidden && NS.featHidden(f)); }
  function isOff(what) { return SECKEY[what] ? offSec(what) : DOCKEY[what] ? offSite(what) : what === 'biz' ? false : offForm(what); }
  NS.deskKeys = function () { return registry().filter(function (x) { return !x.off; }); };

  /* ---------- command box (Ctrl+K) ---------- */
  var cmd, list, items = [], shown = [], at = 0;
  var FORMS = [['min', 'F6'], ['mout', 'F5'], ['pbill', 'F9'], ['exp', 'F10'], ['pret', ''], ['ob', '']];
  var OWNSITE = { invoice: 'billing', quote: 'quotation', proforma: 'proforma', so: 'sales-order', challan: 'challan', po: 'purchase-order', self: 'self-invoice', note: 'credit-note', cashmemo: 'cash-memo', receipt: 'receipt', voucher: 'voucher', rent: 'rent-receipt', salary: 'salary-slip', petty: 'petty-cash' };
  var DOCWORD = { invoice: 'Doc.invoice', quote: 'Doc.quote', proforma: 'Doc.proforma', so: 'Doc.so', challan: 'Doc.challan', po: 'Doc.po', self: 'Doc.self', note: 'Doc.note', cashmemo: 'Doc.cashmemo', receipt: 'Doc.receipt', voucher: 'Doc.voucher', rent: 'Doc.rent', salary: 'Doc.salary', petty: 'Doc.petty' };
  function formOf(d) { return d.type === 'jv' ? 'jv' : (d.type || 'invoice') === 'invoice' ? 'sale' : d.type === 'contra' ? 'contra' : d.type === 'exp' ? 'exp' : d.type === 'ob' ? 'ob' : d.type === 'pbill' ? (d.kind === 'return' ? 'pret' : 'pbill') : d.type === 'receipt' ? 'min' : 'mout'; }
  function siteUrl(site) {
    var a = $('#ns-side a[href*="//' + site + '.niveshsahayak.in"], #ns-side a[data-port][href*="localhost"]');
    var tools = (window.NS_CFG && NS_CFG.tools) || [], x = tools.filter(function (t) { return t[0] === site; })[0];
    if (x) return LOCAL ? 'http://localhost:' + x[4] + '/' : 'https://' + x[1] + '/';
    return a ? a.href : 'https://' + site + '.niveshsahayak.in/';
  }
  function appUrl(hash) { var a = $('#ns-side a[data-ic=app]'); return (a ? a.href : 'https://app.niveshsahayak.in/') + (hash ? '#' + hash : ''); }
  function goUrl(u) { if (A() && A().openUrl && A().openUrl(u)) return; location.href = u; }
  function key(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function collect() {
    var out = [];
    $$('#ns-side .side-g').forEach(function (g) {
      var gk = g.getAttribute('data-g') === 'about' ? 'act' : 'go';
      $$('a', g).forEach(function (a) {
        var off = !!(NS.featHidden && NS.featHidden(a));   /* a feature switched off (firstrun.js): still found when typed, never in the first list */
        var sec = a.getAttribute('data-sec'), i = sec ? $$('#ns-side a[data-sec]').indexOf(a) : -1;
        var tx = (a.textContent || '').trim();
        out.push({ off: off, s: off ? NS.t('fr.offnote') : '', g: g.getAttribute('data-g') === 'docs' || g.getAttribute('data-g') === 'more' ? 'new' : gk, t: tx, e: NS.meaning(tx) + ' ' + (SYN[sec] || ''),
          k: a.getAttribute('data-ic') === 'd-billing' ? 'Alt+G IN' : DOCKEY[(a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')] ? (function (m, s) { return fName(s) || (m[1] ? 'Alt+' + m[1] : 'Alt+G ' + m[0]); })(DOCKEY[(a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')], (a.getAttribute('data-ic') || '').replace(/^[dt]-/, '')) : sec && SECKEY[sec] ? (fName(sec) || (SECKEY[sec][1] ? 'Alt+' + SECKEY[sec][1] : 'Alt+G ' + SECKEY[sec][0])) : i >= 0 && i < 9 ? 'Alt+' + (i + 1) : '', run: function () { a.click(); } });
      });
    });
    var app = A();
    if (app && app.biz && app.biz()) FORMS.forEach(function (f) { var off = !!(NS.featHidden && NS.featHidden(f[0])); out.push({ off: off, s: off ? NS.t('fr.offnote') : '', g: 'rec', t: app.T(f[0]), e: NS.meaning(app.T(f[0])), k: f[1], run: function () { app.openForm(f[0]); } }); });
    /* screens inside a section (final accounts) are found by their own names too */
    if (app && $('#ns-side a[data-sec="fin"]')) SUB.forEach(function (x) { out.push({ g: 'go', t: NS.t(x[1]), e: x[2], run: function () { location.hash = x[0]; } }); });
    return out.concat(actions());
  }
  /* parties and saved documents are read when the box opens (from the App if it is here, else from the data home) */
  /* English words an accountant may type whatever the screen language (round C: 'trial', 'depreciation', 'bank book') */
  var SYN = { fin: 'final accounts trial balance profit loss balance sheet', cash: 'cash book bank book', b2fa: 'fixed assets depreciation register', b2jv: 'journal entries',
    dues: 'outstanding receivable payable ageing', capl: 'capital loans drawings', books: 'day book cash book bank book', st: 'ledger statement', fam: 'manufacturing account partners',
    b2year: 'year end closing', reports: 'excel reports registers', acx: 'other income tax payment' };
  var SUB = [['fin/tb', 'pl.t_tb', 'trial balance tb'], ['fin/pl', 'pl.t_pl', 'profit and loss p&l income statement'], ['fin/bs', 'pl.t_bs', 'balance sheet bs']];
  function dataItems() {
    var app = A();
    var getP = app && app.data ? Promise.resolve({ party: app.data().party, doc: app.mine ? app.mine() : app.data().doc }) :
      window.NSStore ? Promise.all([NSStore.list('party'), NSStore.list('doc')]).then(function (r) { return { party: r[0], doc: r[1] }; }) : Promise.resolve({ party: [], doc: [] });
    var getI = app && app.data && app.data().item ? Promise.resolve(app.data().item) : window.NSStore ? NSStore.list('item').catch(function () { return []; }) : Promise.resolve([]);
    return Promise.all([getP, getI]).then(function (R) {
      var C = R[0], out = [], seen = {}, seenI = {};
      (R[1] || []).forEach(function (it) {   /* items (F1-16) */
        var k = key(it.desc || it.name); if (!k || seenI[k] || it.sample) return; seenI[k] = 1;
        out.push({ g: 'item', e: NS.cfText ? NS.cfText(it) : '', t: it.desc || it.name, s: [it.hsn ? 'HSN ' + it.hsn : '', it.rate ? NS.money(it.rate) : '', it.gst !== '' && it.gst != null ? it.gst + '%' : ''].filter(Boolean).join(' · '), run: function () { if (app && app.biz) location.hash = 'do/my/#item'; else location.href = myUrl('item'); } });
      });
      C.party.forEach(function (p) {
        var k = key(p.name); if (!k || seen[k]) return; seen[k] = 1;
        out.push({ g: 'party', e: NS.cfText ? NS.cfText(p) : '', t: p.name, s: [p.gstin, p.phone, p.city].filter(Boolean).join(' · '), run: function () { if (app && app.biz) location.hash = 'st/' + encodeURIComponent(k); else location.href = appUrl('st/' + encodeURIComponent(k)); } });
      });
      C.doc.slice().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); }).slice(0, 400).forEach(function (d) {
        var site = (d.type === 'note' && d.kind === 'debit' ? 'debit-note' : OWNSITE[d.type]), appRec = d.app || /^(pbill|exp|ob|contra)$/.test(d.type);
        if (!site && !appRec) return;
        var who = (d.buyer && d.buyer.name) || '', name = app && app.docName ? app.docName(d) : NS.t(d.type === 'note' && (d.kind === 'credit' || d.kind === 'debit') ? 'k.' + d.kind : DOCWORD[d.type] || '') || d.type;
        out.push({ g: 'doc', e: NS.cfText ? NS.cfText(d) : '', t: name + (d.no ? ' ' + d.no : '') + (who ? ' · ' + who : ''), s: (d.date ? NS.fmtDate(d.date) : '') + (d.total ? ' · ' + NS.money(d.total) : ''),
          run: function () {
            if (appRec) { if (app && app.openForm) app.openForm(formOf(d), { rec: d }); else location.href = appUrl(''); return; }
            goUrl(app && app.docUrl && app.docUrl(d) || siteUrl(site) + '?open=' + encodeURIComponent(d.id));
          } });
      });
      return out;
    }).catch(function () { return []; });
  }
  /* the App: every other business is one search away ("Business: <name>") */
  function bizActs() {
    var app = A();
    if (!app || !app.setBiz || !app.biz || !app.biz()) return [];
    return app.data().biz.filter(function (b) { return b.id !== app.biz().id; }).map(function (b) { return { g: 'act', t: NS.t('app.biz') + ': ' + b.name, k: 'F3', run: function () { app.setBiz(b.id); } }; });
  }
  function actions() {
    return [
      { g: 'act', t: T('a_theme'), run: function () { click('[data-theme-btn]'); } },
      { g: 'act', t: 'Look and feel: colour pack, spacing, text size', run: function () { if (window.NSTheme) NSTheme.open(); } },
      { g: 'act', t: NS.t('mydata'), run: function () { click('[data-act="my-data"]'); } },
      { g: 'act', t: NS.t('md.save'), run: function () { var b = NS.el('button', { 'data-act': 'backup', hidden: '' }); document.body.appendChild(b); b.click(); b.remove(); } },
      { g: 'act', t: T('mini'), k: 'Ctrl+B', run: toggleMenu },
      { g: 'act', t: T('keys'), k: 'Ctrl /', run: keysSheet },
    ].concat(bizActs()).concat([
      { g: 'act', t: T('lang'), run: function () { var s = $('[data-lang-pick]'); if (s && !s.offsetParent && A() && root.classList.contains('installed')) { location.hash = '#features'; return; } var m = $('.lang-menu'); if (m && m.offsetParent) setTimeout(function () { m.open = true; ($('[aria-current]', m) || $('summary', m)).focus(); }, 60);   /* after the press that chose it, or that press would close it again */ else { var b = $('[data-side-btn]'); if (b) b.click(); } } }
    ]).concat(deferredInstall ? [{ g: 'act', t: T('install'), run: install }] : []);
  }
  var back = null, picked = false, goMode = false;
  function palette(from, mode) {
    if (!window.MiniSearch) NS.loadJs(MSLIB).catch(function () {});   /* ready by the time the first letters are typed */
    goMode = mode === 'go';
    if (!cmd) {
      cmd = NS.el('dialog', { id: 'desk-cmd', class: 'desk-cmd' });
      cmd.innerHTML = '<div class="cmd-in">' + ic(SEARCH) + '<input type="search" role="combobox" aria-label="' + esc(T('find')) + '" aria-expanded="true" aria-controls="desk-cmd-l" aria-autocomplete="list" autocomplete="off" spellcheck="false" dir="auto"><kbd>Esc</kbd></div>' +
        '<ul id="desk-cmd-l" role="listbox"></ul><p class="cmd-ft"></p>';
      document.body.appendChild(cmd);
      list = $('ul', cmd);
      var inpt = $('input', cmd);
      inpt.addEventListener('input', function () {
        at = 0;
        /* Go to: the 2 letters of a code open it at once (Alt+G, I, N = new invoice) */
        var v = inpt.value.trim().toUpperCase();
        if (goMode && /^[A-Z]{2}$/.test(v)) { var hitc = items.filter(function (x) { return x.code === v; })[0]; if (hitc) { picked = true; cmd.close(); setTimeout(hitc.run, 0); return; } }
        draw(inpt.value);
      });
      inpt.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (shown.length) { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); } }
        else if (e.key === 'Enter') { e.preventDefault(); pick(at); }
        else if (e.key === 'Escape') { e.preventDefault(); cmd.close(); }
      });
      list.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) pick(+li.getAttribute('data-i')); });
      list.addEventListener('mousemove', function (e) { var li = e.target.closest('li[data-i]'); if (li && +li.getAttribute('data-i') !== at) { at = +li.getAttribute('data-i'); mark(true); } });
      cmd.addEventListener('click', function (e) { if (e.target === cmd) cmd.close(); });
      cmd.addEventListener('close', function () {
        var b = back; back = null;
        /* after the dialog's own focus return: a field inside the App's document frame needs its window focused first */
        if (b && b.isConnected && !picked) setTimeout(function () { try { var w = b.ownerDocument.defaultView; if (w && w !== window) w.focus(); b.focus(); } catch (er) {} }, 0);
        picked = false;
      });
    }
    var inp = $('input', cmd);
    cmd.setAttribute('aria-label', T('find'));
    inp.placeholder = T(goMode ? 'go_ph' : 'ph'); inp.setAttribute('aria-label', T(goMode ? 'go_ph' : 'ph')); $('.cmd-ft', cmd).textContent = T(goMode ? 'go_ft' : 'cmdft');
    cmd.classList.toggle('cmd-go', goMode);
    items = goMode ? NS.deskKeys().map(function (x) { return { g: x.g, t: x.t, s: x.k, e: x.c, k: x.c, code: x.c, run: x.run }; }) : collect(); inp.value = ''; at = 0; draw('');
    back = from || (document.activeElement !== document.body ? document.activeElement : null);
    cmd.showModal(); inp.focus(); setTimeout(function () { if (cmd.open && document.activeElement !== inp) inp.focus(); }, 30);
    if (!goMode) dataItems().then(function (more) { items = items.concat(more); if (cmd.open && inp.value) draw(inp.value); });
    /* other files add their own results (helppanel.js: help articles), each a function giving items or a promise of them */
    if (!goMode) (NS.cmdMore || []).forEach(function (f) { Promise.resolve().then(f).then(function (more) { items = items.concat(more || []); if (cmd.open && inp.value) draw(inp.value); }).catch(function () {}); });
  }
  var GROUPS = ['go', 'rec', 'new', 'party', 'item', 'doc', 'help', 'act'];
  var MSLIB = '/assets/vendor/minisearch-7.2.0.js', msIx = null, msFor = null, msLen = -1;
  function fuzzyIx() {
    if (!window.MiniSearch) { NS.loadJs(MSLIB).catch(function () {}); return null; }
    if (msIx && msFor === items && msLen === items.length) return msIx;
    msIx = new window.MiniSearch({ fields: ['t', 's', 'e'], idField: 'id', searchOptions: { boost: { t: 3 } } });
    msIx.addAll(items.map(function (x, i) { return { id: i, t: String(x.t || ''), s: String(x.s || ''), e: String(x.e || '') }; }));
    msFor = items; msLen = items.length; return msIx;
  }
  /* everyday words -> the tool names they mean (audit 4 Dec). A phrase matches whole words of the query. */
  var SYN = [
    ['upi qr', ['upi', 'free tools', 'gst invoice']], ['upi', ['free tools', 'gst invoice']], ['qr code', ['qr', 'barcode', 'free tools']], ['qr', ['barcode', 'free tools']],
    ['payment link', ['dues', 'upi', 'receipt']], ['udhar', ['khata', 'dues']], ['udhaar', ['khata', 'dues']], ['hisab', ['khata', 'cash book']], ['bahi', ['khata', 'cash book']],
    ['estimate', ['quotation']], ['kacha bill', ['cash memo', 'quotation']], ['delivery note', ['challan']], ['packing list', ['challan']], ['bill book', ['invoice', 'cash memo']],
    ['day book', ['cash book', 'day book']], ['stock register', ['stock']], ['inventory', ['stock']], ['pf', ['salary']], ['esi', ['salary']], ['payslip', ['salary']], ['pay slip', ['salary']],
    ['pan card', ['pan', 'tds']], ['rent agreement', ['rent', 'agreement']], ['gst return', ['gstr', 'cmp-08']], ['gst filing', ['gstr', 'cmp-08']], ['tds return', ['tds']],
    ['gst rate', ['hsn']], ['gst number', ['gstin']], ['gst no', ['gstin']], ['bank reconciliation', ['bank']], ['ledger', ['khata', 'ledger']]
  ];
  function draw(qs) {
    var words = qs.toLowerCase().split(/\s+/).filter(Boolean);
    /* audit 3 Dec: everyday phrasings ("gst return", "gstr 1 json", "invoice format online") also find the screen: words that only
       describe the kind of thing ask nothing of the match, as long as one real word is left */
    var FILL = { 'return': 1, returns: 1, json: 1, file: 1, files: 1, format: 1, formats: 1, online: 1, free: 1, software: 1, app: 1, tool: 1, tools: 1, maker: 1, make: 1, generator: 1, 'for': 1, the: 1, a: 1, an: 1, of: 1, to: 1, 'in': 1, how: 1, my: 1, kaise: 1, banaye: 1 };
    var real = words.filter(function (w) { return !FILL[w]; }); if (real.length) words = real;
    var one = goMode && /^[a-z]$/i.test(qs.trim()) ? qs.trim().toUpperCase() : '';
    var has = function (ws) { return function (x) { var h = (x.t + ' ' + (x.s || '') + ' ' + (x.e || '')).toLowerCase(); return ws.every(function (w) { return h.indexOf(w) >= 0; }); }; };
    var hit = one ? items.filter(function (x) { return x.code && x.code.charAt(0) === one; }) : items.filter(has(words));
    /* audit 4 Dec: everyday names for a tool ("upi qr", "udhar", "estimate", "delivery note", "pf esi") also find it: each phrase
       below adds the tools it means, after the exact matches */
    if (!one) {
      /* the tools a phrase means come first (its own words may also match plainer pages); a shorter phrase inside a longer one
         that already matched ("qr" in "upi qr") adds nothing more */
      var q2 = ' ' + qs.toLowerCase().replace(/\s+/g, ' ').trim() + ' ', seen2 = new Set(), first = [], used = [];
      SYN.forEach(function (r) {
        if (q2.indexOf(' ' + r[0] + ' ') < 0 || used.some(function (u) { return u.indexOf(r[0]) >= 0; })) return;
        used.push(r[0]);
        r[1].forEach(function (alt) { items.filter(has(alt.split(' '))).forEach(function (x) { if (!seen2.has(x)) { seen2.add(x); first.push(x); } }); });
      });
      if (first.length) hit = first.concat(hit.filter(function (x) { return !seen2.has(x); }));
    }
    /* close matches (MiniSearch 7.2.0, MIT, kept in /assets/vendor/): a typing mistake or half a word still finds the party, item
       or screen ("sharma tradrs" finds Sharma Traders). Exact matches stay first; close ones follow, best first. */
    if (!one && words.length && qs.trim().length >= 3 && hit.length < 6) {
      var ms = fuzzyIx(); if (ms) { var seen = new Set(hit); ms.search(qs, { fuzzy: 0.25, prefix: true, combineWith: 'AND' }).slice(0, 12).forEach(function (r) { var x = items[r.id]; if (x && !seen.has(x)) { seen.add(x); hit.push(x); } }); }
    }
    if (!words.length && !goMode) hit = hit.filter(function (x) { return !x.off && x.g !== 'doc' && x.g !== 'party' && x.g !== 'item' && x.g !== 'new' && x.g !== 'help'; });
    else hit = hit.filter(function (x) { return !x.off; });   /* strict (owner 2026-11-18): a tool switched off for this type of business is not offered */   /* what is switched off comes last, so it never pushes the business's own tools down */
    shown = []; var html = '';
    GROUPS.forEach(function (g) {
      var part = hit.filter(function (x) { return x.g === g; }).slice(0, goMode ? 99 : words.length ? 8 : 12);
      if (!part.length) return;
      html += '<li class="cmd-g" role="presentation">' + esc(T('g_' + g)) + '</li>';
      part.forEach(function (x) {
        var i = shown.length; shown.push(x);
        html += '<li role="option" id="cmd-o' + i + '" data-i="' + i + '"><span class="ct">' + esc(x.t) + (x.s ? '<small>' + esc(x.s) + '</small>' : '') + '</span>' + (x.k ? '<kbd>' + esc(x.k) + '</kbd>' : '') + '</li>';
      });
    });
    list.innerHTML = html || '<li class="cmd-none" role="presentation">' + esc(T('none')) + '</li>';
    mark();
  }
  function mark(noScroll) {
    $$('li[role=option]', list).forEach(function (li) { li.setAttribute('aria-selected', String(+li.getAttribute('data-i') === at)); });
    var cur = $('#cmd-o' + at, list), inp = $('input', cmd);
    if (cur) { inp.setAttribute('aria-activedescendant', cur.id); if (!noScroll) cur.scrollIntoView({ block: 'nearest' }); } else inp.removeAttribute('aria-activedescendant');
  }
  function pick(i) { var x = shown[i]; if (!x) return; picked = true; cmd.close(); setTimeout(x.run, 0); }
  /* a document inside the App's frame sends its Ctrl K here (inapp.js): the box opens, takes the cursor, and Esc gives it back to that field */
  NS.deskPalette = function (from) { if (cmd && cmd.open) cmd.close(); else palette(from); };

  /* ---------- the voucher screen (moved here from app.js so every site and tool has it): every entry form (#app-form) is a full screen beside the side menu, not a box over the page
     (owner 2026-11-18). Title bar with Back, the form, a Save bar that stays at the bottom. Leaving with unsaved typing asks first
     (Esc, Back, Cancel, an F key for another entry). Small questions stay small boxes. ---------- */
  function voucherScreen(d) {
    if (!d) {
      /* every site and tool (owner 2026-11-18): the App's entry form, the b2 boxes, and any box with an entry form */
      var af = $('#app-form'); if (af) voucherScreen(af);   /* never call with no box: that would start this again, for ever */
      $$('dialog.b2-dlg').forEach(function (x) { voucherScreen(x); });
      new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.matches('dialog.b2-dlg')) voucherScreen(n); }); }); }).observe(document.body, { childList: true });
      /* any other box with an entry form (a Save button and a title bar) becomes a voucher screen when it opens; questions, search,
         help, the setup and other small boxes stay small. Some boxes draw their whole inside again at every opening: dressed each time */
      var SMALL = '#desk-ask,#ns-wncard,#ns-inst,#desk-cmd,#desk-keys,#ns-help,.nsf-dlg,.pk-dlg,.bz-dlg,#ns-mydata,.cap-dlg,#ns-tell,#ns-series,.sf-gate,.help-pnl,.qe-cus,.vt-cpd,.vt-ask';
      var open0 = HTMLDialogElement.prototype.showModal;
      HTMLDialogElement.prototype.showModal = function () {
        try { if (this.classList.contains('vs')) vsDress(this, 1); else if (!this.matches(SMALL) && $('.dlg-hd,.dlg-h', this) && $('input:not([type=hidden]),select,textarea,table,button[type=submit]', this)) voucherScreen(this);   /* any titled box with fields or a list (a tool's rooms, diary, stock...) */ } catch (e) {}
        this._at = Date.now();
        if (NS.pickSet) NS.pickSet(this);
        /* an entry screen opens WITHOUT locking the page (multitasking): the title bar (bell, search, Help), the side menu and the
           status bar stay usable; a newer screen sits above an older one. Small boxes and questions still lock the page. */
        if (this.classList.contains('vs')) {
          VSZ += 1; this.style.zIndex = String(VSZ); vsHist(this);
          var r0 = HTMLDialogElement.prototype.show.apply(this, arguments);
          frVs(); this.addEventListener('close', frVs, { once: true });
          return r0;
        }
        return open0.apply(this, arguments);
      };
      return;
    }
    if (d.classList.contains('vs')) return;
    d.classList.add('vs', 'hub-dlg');
    /* Back asks first when something is typed (before the box's own close listener runs) */
    d.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.vs-back')) { e.preventDefault(); e.stopPropagation(); NS.vsLeave(null, d); } }, true);
    d.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('form')) d.setAttribute('data-dirty', '1'); });
    d.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('form')) d.setAttribute('data-dirty', '1'); });
    /* the other parts' boxes get the same keys as the App's own entry form: Ctrl+S saves, Enter goes to the next box */
    if (d.id !== 'app-form') d.addEventListener('keydown', function (e) {
      if (e.defaultPrevented) return;   /* a box's own keys handled it (quick add: P4-17, saved twice) */
      var k = (e.key || '').toLowerCase(), t = e.target, sb = $('button[type=submit]', d), f = sb && sb.closest('form');
      if (!f) return;
      if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 's') { e.preventDefault(); if (f.requestSubmit) f.requestSubmit(sb); else sb.click(); return; }
      if (k !== 'enter' || e.shiftKey || e.ctrlKey || !t || !/^(INPUT|SELECT)$/.test(t.tagName) || /^(checkbox|radio|file|submit|button)$/.test(t.type)) return;
      var all = $$('input,select', f).filter(function (x) { return !x.disabled && x.type !== 'hidden' && x.type !== 'file' && x.type !== 'checkbox' && x.offsetParent !== null && !x.closest('details:not([open])'); });
      var i = all.indexOf(t); if (i >= 0 && i < all.length - 1) { e.preventDefault(); NS.focusSel(all[i + 1]); }   /* the text is selected: typing 3 replaces a default 1 (F4-13) */
    });
    d.addEventListener('cancel', function (e) { if (d.getAttribute('data-dirty')) { e.preventDefault(); NS.vsLeave(null, d); } });
    d.addEventListener('close', function () { if (!d._parking) d.removeAttribute('data-dirty'); });
    /* a form drawn again inside the box (the App's entry form, the b2 boxes) is dressed again */
    new MutationObserver(function () { vsDress(d); }).observe(d, { childList: true, subtree: false });
    $$('form', d).forEach(function (f) { new MutationObserver(function () { vsDress(d); }).observe(f, { childList: true }); });
    vsDress(d);
  }
  /* ---------- phones: the buttons of a voucher or document are the bottom menu (owner 1 Dec 2026), an icon and a name each. What does
     not fit, what deletes or cancels, and the voucher's own List, Copy, First and Last go under More. The REAL buttons stay where
     they are (only hidden), so every rule on them still works; More presses the real one. Upright phones only: sideways there is no room. */
  var NBV = window.matchMedia('(max-width:860px) and (min-height:501px)'), NBM = window.matchMedia('(max-width:960px) and (min-height:501px)'), nbDlg = null;
  var NBTOP = '[data-vtnav=first],[data-vtnav=last],[data-vtnav=list],[data-vtnav=copy],[data-vtnav=einv]', NBIC = { first: 'up', last: 'down', list: 'list', copy: 'copy', einv: 'file' };
  function nbName(b) {
    var k = b.getAttribute('data-vtnav');
    return ((k === 'first' || k === 'last' ? b.getAttribute('title') : b.textContent) || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
  }
  function nbRank(b) {
    if (b.matches('[data-vtedit],[data-do=save]') || (b.type === 'submit' && b.classList.contains('primary'))) return 0;
    if (b.classList.contains('danger')) return 5;
    if (b.matches('[data-close],[data-cancel],[data-x],[data-orx],[data-no]')) return 6;
    if (b.classList.contains('primary') || b.matches('[data-vtprint],[data-do=print]')) return 1;
    if (b.matches('[data-vtnew],[data-vtpv],.appdoc-pvb,[data-ic=print],[data-ic=share],[data-do=share]')) return 2;
    return b.classList.contains('act-x') ? 4 : 3;
  }
  function nbSheet(items) {
    if (!nbDlg) {
      nbDlg = NS.el('dialog', { 'class': 'nb-sheet', 'data-still': '', 'aria-labelledby': 'nb-h' });
      document.body.appendChild(nbDlg);
      nbDlg.addEventListener('click', function (e) {
        var b = e.target.closest('[data-nbi]'), real = b && nbDlg._items[+b.getAttribute('data-nbi')];
        if (b || e.target === nbDlg || e.target.closest('[data-nbx]')) nbDlg.close();
        if (real && real.isConnected && !real.disabled) real.click();
      });
    }
    nbDlg._items = items;
    nbDlg.innerHTML = '<div class="nb-top"><b id="nb-h">' + esc(NS.t('desk.more')) + '</b><button type="button" class="icon-btn" data-nbx data-noic aria-label="' + esc(NS.t('close')) + '">' + (NS.icSvg('x') || '✕') + '</button></div><ul>' +
      items.map(function (b, i) {
        var svg = !b.hasAttribute('data-vtnav') && $('svg.bi', b), k = NBIC[b.getAttribute('data-vtnav')];
        return '<li><button type="button" data-nbi="' + i + '" data-noic' + (b.classList.contains('danger') ? ' class="bad"' : '') + '>' + (svg ? svg.outerHTML : NS.icSvg(k || 'go')) + '<span>' + esc(nbName(b)) + '</span></button></li>';
      }).join('') + '</ul>';
    nbDlg.showModal();
  }
  function nbFit(ft) {
    var box = ft._nbBox, on = (box ? NBV : NBM).matches, mo = ft._nbMo, more = $(':scope>[data-nbmore]', ft), busy = document.activeElement === more;
    if (mo) mo.disconnect();
    var all = [].filter.call(ft.children, function (b) { return b.matches('button,a.btn') && b !== more; });
    all.forEach(function (b) { b.classList.remove('nb-x'); });
    if (box) box.classList.toggle('nb-on', on);
    var rest = [];
    if (on) {
      var seen = all.filter(function (b) { return !b.hidden && getComputedStyle(b).display !== 'none'; });
      var top = box ? $$(NBTOP, box).filter(function (b) { return !b.disabled && !b.hidden; }) : [];
      var cap = window.innerWidth < 340 ? 4 : 5, risky = seen.length > 2 && seen.some(function (b) { return nbRank(b) === 5; });
      if (top.length || risky || seen.length > cap) {
        var show = seen.map(function (b, i) { return { b: b, r: nbRank(b), i: i }; }).filter(function (x) { return x.r < 5; })
          .sort(function (x, y) { return x.r - y.r || x.i - y.i; }).slice(0, cap - 1).map(function (x) { return x.b; });
        rest = seen.filter(function (b) { return show.indexOf(b) < 0; });
        rest.forEach(function (b) { b.classList.add('nb-x'); });
        /* Back at the top already closes the screen: "Cancel" beside "Cancel voucher" would only confuse */
        if (box && $('.vs-back', box)) rest = rest.filter(function (b) { return nbRank(b) !== 6; });
        /* the voucher's own tools first, then the other buttons, with deleting and leaving last */
        rest = top.concat(rest.map(function (b, i) { return { b: b, r: nbRank(b), i: i }; }).sort(function (x, y) { return x.r - y.r || x.i - y.i; }).map(function (x) { return x.b; }));
      }
    }
    ft._nbRest = rest;
    if (rest.length) {
      if (!more) {
        more = NS.el('button', { type: 'button', 'class': 'btn nb-more', 'data-nbmore': '', 'data-noic': '', 'aria-haspopup': 'dialog' });
        more.addEventListener('click', function () { nbSheet(ft._nbRest.filter(function (b) { return b.isConnected && !b.disabled; })); });
      }
      var html = NS.icSvg('more') + '<span>' + esc(NS.t('desk.more')) + '</span>';
      if (more._h !== html) { more._h = html; more.innerHTML = html; }
      if (ft.lastElementChild !== more) { ft.appendChild(more); if (busy) more.focus(); }
    } else if (more) more.remove();
    if (mo) {
      var o = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'disabled'] };
      mo.observe(ft, o);
      if (box && $('.dlg-hd,.dlg-h', box)) mo.observe($('.dlg-hd,.dlg-h', box), { childList: true, subtree: true });
    }
  }
  function navBar(ft, box) {
    if (!ft || ft._nbMo || $('input:not([type=hidden]),select,textarea,[role=alert],[aria-live]', ft)) return;   /* a row that also asks or says something stays a row */
    ft._nbBox = box || null; ft.classList.add('nbar');
    var due = 0;
    ft._nbMo = new MutationObserver(function () { if (!due) due = setTimeout(function () { due = 0; if (ft.isConnected) nbFit(ft); }, 0); });
    nbFit(ft);
  }
  function navBars() { $$('#tool .actions,.appdoc-bar').forEach(function (x) { navBar(x); }); $$('.nbar').forEach(nbFit); }
  window.addEventListener('resize', navBars); document.addEventListener('ns-lang', navBars);
  [0, 400, 1500].forEach(function (ms) { setTimeout(navBars, ms); });   /* makers draw their buttons after this file */

  /* the title bar's close button becomes Back; the Save bar gets the keys to remember; a new form starts clean at the top */
  function vsDress(d, opening) {
    var back = $('.vs-back', d) || $('.dlg-hd .icon-btn', d) || $('.dlg-hd [data-x]', d) || $('.dlg-h form[method=dialog] button', d) || $('.dlg-h > button:last-child', d);
    if (!back) {   /* phone test 21 Nov: a title bar with no close button (Additional cost) left only Cancel at the very bottom */
      var hd0 = $('.dlg-hd,.dlg-h', d);
      if (hd0) { back = NS.el('button', { type: 'button' }); hd0.insertBefore(back, hd0.firstChild); }
    }
    if (back && !back.classList.contains('vs-back')) {
      back.removeAttribute('onclick'); back.type = 'button'; back.className = 'btn sm vs-back'; back.setAttribute('aria-keyshortcuts', 'Escape');
      back.innerHTML = '<span data-i18n="app.back">' + esc(NS.t('app.back')) + '</span>';
    }
    var sb = $('button[type=submit]', d), ft = sb && (sb.closest('.dlg-foot,.btns,.dlg-f') || sb.parentNode);
    if (ft) ft.classList.add('vs-foot');
    if (ft && ft.matches('.dlg-foot,.btns,.dlg-f')) navBar(ft, d);
    if (ft && !$('.vs-keys', ft)) ft.insertAdjacentHTML('beforeend', '<span class="vs-keys" aria-hidden="true">' + esc(NS.t('app.vs_keys')) + '</span>');
    /* a clean start only when the screen opens or ANOTHER form is drawn in it (its own Save button or first form is new). A line that is only
       added to the same form, such as the party's balance, is not a new form: it used to wipe the mark that something was entered, so the
       phone's Back closed the voucher without asking (found on 1 Dec 2026) */
    var form0 = sb || $('form', d) || d.firstElementChild, same = !opening && d._vsForm === form0;
    d._vsForm = form0;
    if (d._resuming || Date.now() - (d._resumeAt || 0) < 1500) { d._resuming = false; return; }   /* a parked entry comes back as it was */
    if (same) return;
    d.removeAttribute('data-dirty'); d.scrollTop = 0;
  }
  /* phone test 21 Nov 2026: the phone's Back button (and the browser's Back) closes the open entry screen instead of leaving
     the App and losing the entry. Each entry screen is one step in the browser history (same address); Back takes that step
     away: the screen closes, asking first when something is typed (Stay puts the step back). Closing it any other way takes
     the step away too, without moving the page. */
  var popSkip = 0;
  /* phone test 21 Nov: inside the App's frame an entry screen showed the App's Back row AND its own Back: while one is open, the
     App's row steps aside (same site, so the frame can tell the App directly) */
  function frVs() {
    if (!document.documentElement.classList.contains('embed')) return;
    try {
      var pd = window.parent.document.documentElement, on = !!document.querySelector('dialog.vs[open]');
      if (pd.classList.contains('fr-vs') !== on) { pd.classList.toggle('fr-vs', on); window.parent.dispatchEvent(new Event('resize')); }
    } catch (e) {}
  }
  /* Chrome on Android skips history steps a page adds, so its Back key never reached them (tested on Android 16): where the browser
     has close watchers (Chrome 120+), the phone's Back closes the entry screen through one; elsewhere the history step is used */
  function vsLeaveAsk(d, stay) {
    if (NS.pkBack && NS.pkBack()) { stay(); return; }   /* a list of names is open over the voucher: Back closes only the list */
    if (!d.getAttribute('data-dirty')) { d.close(); return; }
    NS.ask(NS.t('app.vs_leave'), { ok: NS.t('app.vs_discard'), no: NS.t('app.vs_stay'), danger: 1 }).then(function (y) {
      if (y) { d.removeAttribute('data-dirty'); d.close(); return; }
      stay();
      var x = $('input,select', d); if (x) x.focus();
    });
  }
  /* the watcher is made just after the screen shows and made again at each tap inside it: Chrome only gives the Back key to a
     close watcher that is new enough (one made while the screen was opening never got it on Android 16) */
  function vsUnwatch(d) { if (d._cw) { var w = d._cw; d._cw = null; w.onclose = null; try { w.destroy(); } catch (e) {} } }
  function vsWatchNow(d) {
    if (!d.open) return;
    vsUnwatch(d);
    try { d._cw = new CloseWatcher(); } catch (e) { d._cw = null; return; }
    d._cw.onclose = function () { d._cw = null; if (d.open) vsLeaveAsk(d, function () { vsWatchNow(d); }); };
  }
  function vsWatch(d) {
    setTimeout(function () { vsWatchNow(d); }, 0);
    if (d._cwWired) return;
    d._cwWired = 1;
    /* after the tap or key press has counted as the user's action (a touch counts when the finger lifts, so not pointerdown) */
    var re = function () { if (d.open) vsWatchNow(d); };
    d.addEventListener('click', re, true);
    d.addEventListener('input', re, true);
    d.addEventListener('close', function () { vsUnwatch(d); });
  }
  function vsHist(d) {
    if (typeof CloseWatcher === 'function') { vsWatch(d); return; }
    if (d._hist) return;
    d._hist = 1;
    try { history.pushState({ nsvs: Date.now() }, ''); } catch (e) { d._hist = 0; return; }
    if (d._histWired) return;
    d._histWired = 1;
    d.addEventListener('close', function () {
      if (!d._hist) return;
      d._hist = 0;
      if (history.state && history.state.nsvs) { popSkip += 1; history.back(); }
    });
  }
  window.addEventListener('popstate', function () {
    if (popSkip) { popSkip -= 1; return; }
    var open = $$('dialog.vs[open]').filter(function (x) { return x._hist; }).sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); })[0];
    if (!open) return;
    open._hist = 0;   /* the step is already gone */
    vsLeaveAsk(open, function () { vsHist(open); });   /* staying: the step comes back, so the next Back asks again */
  });
  /* leave the voucher screen; with typing in it, ask first. then = what to open next (an F key) */
  /* Esc on an entry screen (it is not a locked box, so the browser does not do it): the top one goes back, asking first when typed */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented || $('dialog:modal')) return;
    var open = $$('dialog.vs[open]'); if (!open.length) return;
    var d = open.sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); })[0];
    e.preventDefault(); var ev = new Event('cancel', { cancelable: true }); if (d.dispatchEvent(ev)) d.close();
  });
  /* Esc on any other App screen goes one level up, like Tally: the screen's own Back, else the Dashboard.
     In a box being typed in, the first Esc only leaves the box. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]') || !A() || root.classList.contains('side-open')) return;
    if ($('.mb-drop')) return;
    var t = e.target; if (NS.typingIn(t)) { t.blur(); return; }
    var h = location.hash.replace(/^#/, ''); if (!h || h === 'home') return;
    var tr = A().trail && A().trail();   /* ERP review R-1: one level up = the screen the user came from (reports.js puts the row back) */
    if (tr && tr.length > 1 && !/^do\//.test(h)) { e.preventDefault(); history.back(); return; }
    var vis = function (n) { return n && n.offsetParent !== null; };
    var bk = $$('[data-fback]').filter(vis)[0] || $$('#main a.link[href^="#"]').filter(function (a) { return vis(a) && /^\s*‹|back/i.test(a.textContent); })[0];
    e.preventDefault();
    if (bk) bk.click(); else location.hash = 'home';
  });
  NS.vsLeave = function (then, d) {
    d = d || $('dialog.vs[open]');
    var go = function () { if (d) { d.removeAttribute('data-dirty'); if (d.open) d.close(); } if (then) setTimeout(then, 0); };
    if (!d || !d.open || !d.getAttribute('data-dirty')) { go(); return; }
    NS.ask(NS.t('app.vs_leave'), { ok: NS.t('app.vs_discard'), no: NS.t('app.vs_stay'), danger: 1 }).then(function (y) { if (y) go(); else { var x = $('input,select', d); if (x) x.focus(); } });
  };
  voucherScreen();
  /* going to another screen (Ctrl K, an Alt or F key, a link) while an entry screen is open: the entry screen closes, asking first
     when something is typed (owner 2026-11-18: the party ledger did not show until Esc) */
  /* ---------- multitasking: an entry with typing in it is PARKED when another screen opens (a link, Ctrl K, an Alt key):
     it goes to the status bar as a button with its name, and that button brings it back exactly as it was (owner 2026-11-18).
     An entry with nothing typed simply closes. Parked boxes are closed without counting as closed (_parking), so a bill
     number kept for them is not let go. ---------- */
  var parked = [];   /* [{ list: [dialogs, bottom first], name }] */
  function taskName(list) {
    var top = list[list.length - 1], base = list[0];
    var t = (($('.dlg-hd h2,.dlg-h h2,h2', base) || {}).textContent || '').replace(/\s+/g, ' ').trim();
    var p = $('input[list="dl-party"],#b-name,#f-party', base), pv = p && p.value.trim();
    return (t || NS.t('desk.task')) + (pv ? ' · ' + pv : '') + (top !== base ? ' + ' + ((($('h2', top) || {}).textContent) || '').trim() : '');
  }
  function drawTray() {
    var tray = $('#ns-tasks');
    if (!tray && sbar) { tray = NS.el('div', { id: 'ns-tasks', 'class': 'task-tray', role: 'group' }); tray.setAttribute('aria-label', NS.t('desk.tasks')); sbar.insertBefore(tray, sbar.firstChild); }
    if (!tray) return;
    tray.hidden = !parked.length;
    tray.innerHTML = parked.length ? '<span class="tt-l">' + esc(NS.t('desk.tasks')) + '</span>' + parked.map(function (k, i) {
      return '<button type="button" class="tt-b" data-task="' + i + '" title="' + esc(NS.t('desk.resume')) + '">' + NS.icSvg('edit') + '<span>' + esc(k.name) + '</span></button>';
    }).join('') : '';
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-task]'); if (b) NS.vsResume(+b.getAttribute('data-task')); });
  /* the status bar never cuts a word in half (owner 25 Nov: "He…", "Last backup: tod"): when everything does not fit, whole
     items step aside, least needed first, and come back when there is room again */
  var SBFIT = ['[data-s-path]', '.s-copy', '[data-s-keys]', '.task-tray .tt-l', '[data-s-fy]', '[data-s-store]', '[data-s-backup]', '[data-s-net]'], sbT = 0, sbBusy = false;
  function sbFit() {
    var bar = $('[data-sbar]'); if (!bar || sbBusy || !bar.getClientRects().length) return;   /* a fixed bar has no offsetParent */
    sbBusy = true;
    $$('.sb-off', bar).forEach(function (x) { x.classList.remove('sb-off'); });
    var over = function () { var l = $('.s-l', bar); return bar.scrollWidth > bar.clientWidth + 1 || (l && l.scrollWidth > l.clientWidth + 1); };
    for (var i = 0; i < SBFIT.length && over(); i++) $$(SBFIT[i], bar).forEach(function (x) { x.classList.add('sb-off'); });
    sbBusy = false;
  }
  NS.sbFit = function () { clearTimeout(sbT); sbT = setTimeout(sbFit, 60); };
  window.addEventListener('resize', NS.sbFit);
  (function watch() {
    var bar = $('[data-sbar]'); if (!bar) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); return; }
    new MutationObserver(function () { if (!sbBusy) NS.sbFit(); }).observe(bar, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
    NS.sbFit();
  })();
  NS.vsPark = function (then) {
    var open = $$('dialog.vs[open]');
    if (!open.length) { if (then) then(); return; }
    if (!open.some(function (d) { return d.getAttribute('data-dirty'); })) { open.forEach(function (d) { d.close(); }); if (then) then(); return; }
    var task = { list: open, name: taskName(open) };
    for (var i = open.length - 1; i >= 0; i--) { var d = open[i]; d._parking = true; d._parked = task; d._scroll = d.scrollTop; d.addEventListener('close', function () { var x = this; setTimeout(function () { x._parking = false; }, 0); }, { once: true }); d.close(); }   /* the close event comes a moment later: the mark stays until it has run */
    parked.push(task); drawTray();
    NS.toast(NS.t('desk.parked', { n: task.name }));
    if (then) setTimeout(then, 0);
  };
  NS.vsResume = function (i) {
    var task = typeof i === 'number' ? parked[i] : parked.filter(function (k) { return k.list.indexOf(i) >= 0; })[0];
    if (!task) return;
    var go = function () {
      parked.splice(parked.indexOf(task), 1); drawTray();
      task.list.forEach(function (d) { if (!document.contains(d)) return; var dirty = d.getAttribute('data-dirty'); d._resuming = true; d._resumeAt = Date.now(); d.showModal(); d._parked = null; if (dirty) d.setAttribute('data-dirty', dirty); d.scrollTop = d._scroll || 0; });
      var top = task.list[task.list.length - 1], f = top && $('input:not([type=hidden]),select,textarea', top); if (f) f.focus();
    };
    if ($$('dialog.vs[open]').length) NS.vsPark(go); else go();
  };
  NS.vsDrop = function (d) { var task = parked.filter(function (k) { return k.list.indexOf(d) >= 0; })[0]; if (!task) return; parked.splice(parked.indexOf(task), 1); task.list.forEach(function (x) { x._parked = null; x.removeAttribute('data-dirty'); }); drawTray(); };
  NS.vsParked = function (d) { return !!(d && d._parked); };
  window.addEventListener('hashchange', function () {
    if ($$('dialog.vs[open]').some(function (d) { return Date.now() - (d._at || 0) > 400; })) NS.vsPark();
  });

  /* ---------- the folded side menu shows only icons: pointing at one (or moving onto it with Tab) shows its name and key
     beside it (owner 2026-11-18: "taking the cursor to the sidebar should say what this is") ---------- */
  (function sideTip() {
    var tip = null;
    function hide() { if (tip) tip.hidden = true; }
    function show(a) {
      if (!root.classList.contains('side-mini') || !a) return;
      var name = ($('span', a) || a).textContent.trim() || a.getAttribute('aria-label') || '';
      if (!name) return;
      if (!tip) { tip = NS.el('div', { 'class': 'side-tip', role: 'tooltip', id: 'side-tip' }); document.body.appendChild(tip); }
      var k = a.getAttribute('data-kh') || a.getAttribute('aria-keyshortcuts') || '';
      tip.innerHTML = esc(name) + (k ? ' <kbd>' + esc(k.replace(/\+/g, '+')) + '</kbd>' : '');
      tip.hidden = false;
      var r = a.getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl';
      tip.style.top = Math.max(4, r.top + r.height / 2 - tip.offsetHeight / 2) + 'px';
      if (rtl) { tip.style.left = ''; tip.style.right = (innerWidth - r.left + 8) + 'px'; } else { tip.style.right = ''; tip.style.left = (r.right + 8) + 'px'; }
      a.setAttribute('aria-describedby', 'side-tip');
    }
    document.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('#ns-side a, #ns-side button.side-fold'); if (a) show(a); else hide(); });
    document.addEventListener('focusin', function (e) { var a = e.target.closest && e.target.closest('#ns-side a'); if (a) show(a); else hide(); });
    document.addEventListener('scroll', hide, true);
    window.addEventListener('blur', hide);
  })();

  /* ---------- keyboard ---------- */
  var KEYS = [['Alt G', 'k_go'], ['Ctrl K', 'k_cmd'], ['Ctrl B', 'k_menu'], ['Alt 1 … 9', 'k_secs'], ['Alt Z1 … Z0', '+k_panel'], ['F3', '=app.biz'],
    ['Ctrl Shift F', 'k_find'], ['F1', 'k_hlp'], ['Ctrl /', 'k_help'], ['Ctrl S', 'k_save'], ['F2', 'k_qadd'], ['Ctrl P', 'k_print'], ['Esc', 'k_esc']];
  var keysDlg;
  function keysSheet() {
    if (!keysDlg) { keysDlg = NS.el('dialog', { id: 'desk-keys', class: 'desk-keys', 'aria-labelledby': 'desk-keys-h' }); document.body.appendChild(keysDlg); }
    keysDlg.innerHTML = '<div class="dk-hd"><h2 id="desk-keys-h">' + esc(T('keys')) + '</h2><span><a class="btn sm" href="' + (A() ? '/keyboard-shortcuts/' : appUrl('').replace(/#$/, '') + 'keyboard-shortcuts/') + '" data-dk-full>' + esc(T('k_full')) + '</a> ' + (registry().length ? '<button type="button" class="btn sm" data-dk-print>' + esc(NS.t('b.print')) + '</button> ' : '') + '<button type="button" class="icon-btn" aria-label="' + esc(NS.t('close')) + '" data-close>✕</button></span></div>' +
      '<h3 class="dk-g">' + esc(T('kg_gen')) + '</h3><table class="dk-t"><tbody>' + KEYS.filter(function (k) { return k[1].charAt(0) === '+' ? !!A() : k[1].charAt(0) !== '=' || A() && A().switchBiz && A().data().biz.length > 1; }).map(function (k) { return '<tr><th scope="row"><kbd>' + esc(k[0]) + '</kbd></th><td>' + esc(k[1].charAt(0) === '=' ? NS.t(k[1].slice(1)) : T(k[1].replace(/^\+/, ''))) + '</td></tr>'; }).join('') + '</tbody></table>' + toolTables() + '<p class="dk-note">' + esc(T('k_note')) + '</p>';
    $('[data-close]', keysDlg).onclick = function () { keysDlg.close(); };
    $('[data-dk-full]', keysDlg).addEventListener('click', function () { keysDlg.close(); });
    var pb = $('[data-dk-print]', keysDlg);
    /* print: the sheet is copied into a plain block (a modal window does not print well), everything else is hidden */
    if (pb) pb.onclick = function () {
      var box = NS.el('div', { id: 'dk-printarea' }), biz = A() && A().biz && A().biz();
      box.innerHTML = '<h1>NSBiz: ' + esc(T('keys')) + '</h1>' + (biz ? '<p>' + esc(biz.name) + '</p>' : '') + $$('.dk-g, .dk-t', keysDlg).map(function (n) { return n.outerHTML; }).join('');
      document.body.appendChild(box); keysDlg.close(); root.classList.add('dk-print');
      var done = function () { root.classList.remove('dk-print'); box.remove(); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done); setTimeout(function () { window.print(); }, 60);
    };
    keysDlg.showModal();
  }
  /* every tool: its key and its Go to code (Alt+G, then the 2 letters) */
  function toolTables() {
    var reg = NS.deskKeys(); if (!reg.length) return '';
    return [['rec', 'kg_rec'], ['go', 'kg_go'], ['new', 'kg_new']].map(function (g) {
      var rows = reg.filter(function (x) { return x.g === g[0]; });
      return rows.length ? '<h3 class="dk-g">' + esc(T(g[1])) + '</h3><table class="dk-t dk-3"><thead><tr><th scope="col">' + esc(T('k_what')) + '</th><th scope="col">' + esc(T('k_key')) + '</th><th scope="col">Alt G +</th></tr></thead><tbody>' +
        rows.map(function (x) { return '<tr><td>' + esc(x.t) + '</td><td>' + (x.k ? '<kbd>' + esc(x.k) + '</kbd>' : '') + '</td><td><kbd>' + esc(x.c) + '</kbd></td></tr>'; }).join('') + '</tbody></table>' : '';
    }).join('');
  }
  NS.deskKeysSheet = function () { keysSheet(); };
  function typing(e) { var t = e.target; return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && k === 'k') { e.preventDefault(); if (cmd && cmd.open) cmd.close(); else palette(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 'b' && !typing(e)) { e.preventDefault(); toggleMenu(); return; }
    if (e.key === 'Escape' && root.classList.contains('side-open')) { drawer(false); var b = $('[data-side-btn]'); if (b) b.focus(); return; }
    var vs = $('dialog.vs[open]');
    if ($('dialog[open]') && !(vs && $$('dialog[open]').length === 1)) return;
    var app = A();
    if (app && app.biz && e.ctrlKey && e.altKey && !e.shiftKey && !e.metaKey) {
      var cj = CAKEY[(e.code || '').replace('Key', '').toLowerCase()];
      /* AltGr (some Indian layouts) is Ctrl+Alt: while typing in a box, an AltGr letter stays a letter */
      if (cj && !(typing(e) && e.getModifierState && e.getModifierState('AltGraph'))) {
        e.preventDefault(); if (e.repeat) return;
        if (isOff(cj)) { NS.toast(NS.t('desk.offkey')); return; }
        if (vs) NS.vsPark(function () { caRun(cj); }); else caRun(cj);
        return;
      }
    }
    if (vs) {   /* on a voucher screen: F keys switch to another entry, Alt+G and the Alt letters leave it (asking first) */
      var fk2 = /^F([3-9]|10)$/.test(e.key) && !e.altKey && !e.shiftKey && !e.metaKey ? FKEY[(e.ctrlKey ? 'Ctrl+' : '') + e.key] : null;
      var al = e.altKey && !e.ctrlKey && !e.metaKey ? (e.code || '').replace('Key', '').toLowerCase() : '';
      if (fk2) { e.preventDefault(); if (!e.repeat) NS.vsLeave(function () { fRun(fk2); }); return; }
      if (al === 'g') { e.preventDefault(); if (!e.repeat) NS.vsPark(function () { palette(null, 'go'); }); return; }
      return;
    }
    /* F keys, Tally style (F8 sale, F9 purchase, F6 receipt, F5 payment, F4 contra, F7 journal, F10 expense, F3 business,
       Ctrl+F8 credit note, Ctrl+F9 debit note): only inside the App, where they never type a letter, so they work in any box */
    if (app && app.biz && /^F([3-9]|10)$/.test(e.key) && !e.altKey && !e.shiftKey && !e.metaKey) {
      var fk = FKEY[(e.ctrlKey ? 'Ctrl+' : '') + e.key];
      if (fk) { e.preventDefault(); if (!e.repeat) fRun(fk); }
      return;
    }
    if (e.altKey && !e.ctrlKey && !e.metaKey) {
      var n = /^Digit([1-9])$/.exec(e.code || '');
      if (n) { var a = $$('#ns-side a[data-sec]').filter(function (x) { return !(NS.featHidden && NS.featHidden(x)); })[+n[1] - 1]; if (a) { e.preventDefault(); a.click(); a.focus(); } return; }
      var c = (e.code || '').replace('Key', '').toLowerCase();
      if (c === 'g' && app && app.biz) { e.preventDefault(); if (!e.repeat) palette(null, 'go'); return; }
      /* Alt + a letter: the letter of something on this screen (altkeys.js, 25 Nov 2026). The old App-wide letters
         (Alt+N, R, P, B, X, S, Q, H, L ...) are gone: F keys, Alt+G codes and Ctrl+Alt letters open the same things. */
      return;
    }
    /* combinations only, never a bare key (owner 19 Nov 2026): Ctrl+Shift+F searches the list on the screen, Ctrl+/ shows the keys */
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.shiftKey && (e.code === 'KeyF' || (e.key || '').toLowerCase() === 'f')) { var q = $('[data-q], main input[type=search]'); if (q) { e.preventDefault(); q.focus(); q.select(); } return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === '/' || e.code === 'Slash')) { e.preventDefault(); keysSheet(); return; }
  });

  window.addEventListener('online', net); window.addEventListener('offline', net);
  document.addEventListener('ns-lang', status);
  window.addEventListener('focus', status);
  document.addEventListener('ns-data', status);
  function init() { build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* What's new (App only, NS_CFG.wn = newest day + its first headline): a dot on the side menu link when the App changed since
   this person last opened What's new, and one slim note after an update. First visit: remembered quietly, no note. */
(function () {
  var W = window.NS_CFG && NS_CFG.wn;
  if (!W || window.top !== window || !window.NS) return;
  var SEEN = 'ns-wn-seen', NOTE = 'ns-wn-note', get = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return null; } };
  var put = function (k) { try { localStorage.setItem(k, W.d); } catch (e) {} };
  var seen = get(SEEN);
  if (seen === null) return;
  if (/\/whats-new\/$/.test(location.pathname)) [].forEach.call(document.querySelectorAll('#ns-side a[href$="whats-new/"]'), function (a) { a.setAttribute('aria-current', 'page'); });
  if (/\/whats-new\/$/.test(location.pathname) || !seen) { put(SEEN); put(NOTE); return; }
  if (seen >= W.d) return;
  function dot() { [].forEach.call(document.querySelectorAll('#ns-side a[href$="whats-new/"]'), function (a) { a.classList.add('wn-new'); }); }
  dot(); setTimeout(dot, 1500);
  if (get(NOTE) >= W.d) return;
  /* owner 21 Nov ("will anyone see what we did?"): after an update the App shows ONE card with the newest update's top lines,
     a link to everything and Got it; never again for that update. It waits until no entry screen or box is open. */
  function card() {
    if (!W.h || !W.h.length || document.getElementById('ns-wncard')) return note();
    if (document.querySelector('dialog[open]')) { setTimeout(card, 4000); return; }
    var link = document.querySelector('#ns-side a[href$="whats-new/"]'), href = link ? link.getAttribute('href') : '/whats-new/';
    var KW = { new: 'New', better: 'Better', fix: 'Fixed' };
    var d = NS.el('dialog', { id: 'ns-wncard', class: 'wn-card', 'aria-labelledby': 'ns-wncard-h' });
    d.innerHTML = '<p class="wn-card-k">' + NS.esc(NS.t('wn.card_k')) + '</p><h2 id="ns-wncard-h"></h2><ul class="wn-card-l"></ul>' +
      '<p class="wn-card-more soft"></p><div class="wn-card-b"><a class="btn" data-ic="new"></a><button type="button" class="btn primary" data-wn-ok data-noic></button></div>';
    NS.$('h2', d).textContent = W.n || NS.t('wn.title');
    NS.$('ul', d).innerHTML = W.h.map(function (x) {
      return '<li class="t-' + NS.esc(x[0]) + '"><span class="wn-tag">' + NS.esc(KW[x[0]] || '') + '</span><b>' + NS.esc(x[1]) + '</b><span>' + NS.esc(x[2] || '') + '</span></li>';
    }).join('');
    var more = (W.c || 0) - W.h.length;
    NS.$('.wn-card-more', d).textContent = more > 1 ? NS.t('wn.card_more', { n: more }) : more === 1 ? NS.t('wn.card_more1') : '';
    var a = NS.$('a', d); a.href = href; a.textContent = NS.t('wn.see');
    var ok = NS.$('[data-wn-ok]', d); ok.textContent = NS.t('wn.ok');
    var done = function () { put(NOTE); try { d.close(); } catch (e) {} d.remove(); };
    ok.onclick = done; a.addEventListener('click', function () { put(NOTE); put(SEEN); d.remove(); });
    d.addEventListener('cancel', function () { put(NOTE); });
    d.addEventListener('close', function () { put(NOTE); if (d.isConnected) d.remove(); });
    document.body.appendChild(d);
    try { d.showModal(); ok.focus(); } catch (e) { d.setAttribute('open', ''); }
  }
  function note() {
    if (document.getElementById('ns-wnnote')) return;
    var L = NS.lang ? NS.lang() : 'en', link = document.querySelector('#ns-side a[href$="whats-new/"]');
    var bar = NS.el('div', { id: 'ns-wnnote', class: 'remind', role: 'status' });
    bar.innerHTML = '<div class="wrap"><span></span><a class="btn primary" data-ic="new"></a><button type="button" class="btn" data-wn-ok></button></div>';
    NS.$('span', bar).textContent = NS.t('wn.note') + ' ' + ((W.t && (W.t[L] || W.t.en)) || '');
    var a = NS.$('a', bar); a.href = link ? link.getAttribute('href') : '/whats-new/'; a.textContent = NS.t('wn.see');
    var ok = NS.$('[data-wn-ok]', bar); ok.textContent = NS.t('wn.ok');
    ok.onclick = function () { put(NOTE); bar.remove(); };
    a.addEventListener('click', function () { put(NOTE); });
    document.body.appendChild(bar);   /* owner 20 Nov: at the bottom, above the status bar (desk.css #ns-wnnote), not above the screen */
    document.addEventListener('ns-lang', function () {
      var l2 = NS.lang(); NS.$('span', bar).textContent = NS.t('wn.note') + ' ' + ((W.t && (W.t[l2] || W.t.en)) || '');
      a.textContent = NS.t('wn.see'); ok.textContent = NS.t('wn.ok');
    });
  }
  if (document.readyState === 'complete') setTimeout(card, 2500); else window.addEventListener('load', function () { setTimeout(card, 2500); });
  /* opened from the App (it shows inside the App's frame, #do/page/whats-new/): seen (F1-14) */
  function seenNow() { put(SEEN); put(NOTE); [].forEach.call(document.querySelectorAll('#ns-side a.wn-new'), function (a) { a.classList.remove('wn-new'); }); var nb = document.getElementById('ns-wnnote'); if (nb) nb.remove(); }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="whats-new"]'); if (a) seenNow(); }, true);
  window.addEventListener('hashchange', function () { if (/whats-new/.test(location.hash)) seenNow(); });
})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* helppanel.js */
try{(function(){"use strict";var h=NS.$,j=NS.$$,i=NS.esc;function u(e,n){return NS.t("hp."+e,n)}var N=window.NS_CFG&&NS_CFG.inApp,y={home:["dashboard","quick-entry","getting-started","search-and-shortcuts"],sales:["sales-screen","new-document-inside-the-app","repeating-bills"],money:["money-received","money-paid","opening-balances"],dues:["dues-and-reminders","party-ledger","interest-and-credit-limits"],parties:["party-ledger","group-reports"],st:["party-ledger","bill-wise-and-adjust","interest-and-credit-limits"],grp:["group-reports"],buy:["purchase-bill","expenses"],exp:["expenses"],cash:["cash-and-bank-books","cheques"],books:["cash-and-bank-books"],chq:["cheques"],stock:["stock-in-the-app"],b2make:["production"],b2job:["job-work"],b2jv:["journal-entries","receipt-payment-any-ledgers"],capl:["capital-and-loans"],b2fa:["fixed-assets"],fin:["final-accounts","trial-balance"],fam:["manufacturing-account","partnership-accounts","trust-income-expenditure"],b2year:["year-end"],reports:["reports-to-excel","gst-from-the-app"],acx:["gst-from-the-app"],stf:["process-salary","staff-salary-loans","attendance-pf-esi"],tdsr:["tds-on-bills-returns"],itx:["income-tax-planner"],bimp:["bank-statement-import"],mkimp:["marketplace-payment-reports","bank-statement-import"],day:["my-day","dues-and-reminders"],tools:["all-tools-by-job","new-document-inside-the-app"],packs:["trade-packs","additional-features"],features:["additional-features"],settings:["additional-features","where-data-is-kept"],coa:["final-accounts","trial-balance"],acl:["final-accounts","party-ledger"],dlist:["dues-and-reminders","party-ledger"],clist:["party-ledger","purchase-bill"],ssum:["sales-screen","reports-to-excel"],psum:["purchase-bill","reports-to-excel"],vreg:["money-received","money-paid"],cbsum:["cash-and-bank-books"],mprint:["sales-screen"],b2gd:["stock-in-the-app"],ord:["orders-and-pending-goods","receipt-notes-and-returns"],int:["interest-and-credit-limits","bill-wise-and-adjust"],bw:["bill-wise-and-adjust","interest-and-credit-limits","sales-and-purchase-ledgers","receipt-payment-any-ledgers"]};y.masters=(y.masters||[]).concat(["custom-fields"]),[["masters",["masters","bank-accounts","transporters-and-vehicles"]],["config",["voucher-screens","custom-fields"]],["sales",["voucher-screens","cancel-voucher"]],["buy",["voucher-screens","cancel-voucher"]],["money",["voucher-screens","cancel-voucher"]],["fin",["accounting-reports","working-period-and-drill-down"]],["coa",["accounting-reports"]],["os",["bill-wise-and-adjust","dues-and-reminders"]],["exc",["accounting-reports"]],["grp",["accounting-reports"]],["vreg",["accounting-reports"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),[["msg",["messages-sms-whatsapp","dues-and-reminders"]],["mig",["bring-data-from-other-software","opening-balances"]],["pd",["look-print-designs-envelopes"]],["env",["look-print-designs-envelopes"]],["inbox",["nsbiz-helper-add-on"]],["home",["look-print-designs-envelopes"]],["dues",["messages-sms-whatsapp"]],["settings",["nsbiz-helper-add-on"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),[["ftools",["free-tools"]],["pdffill",["pdf-tools","free-tools"]],["b2profit",["profit-report-and-salesmen"]],["b2sman",["profit-report-and-salesmen"]],["charts",["charts","accounting-reports"]]].forEach(function(e){var n=y[e[0]]||(y[e[0]]=[]);e[1].forEach(function(t){n.indexOf(t)<0&&n.push(t)})}),y.masters.sort(function(e,n){return(n==="masters")-(e==="masters")});var M={ifsc:["ifsc-code-checker","pin-code-finder"],pincode:["pin-code-finder","distance-calculator"],distance:["distance-calculator","pin-code-finder"]},s=null,x=null,U=!1;function W(){return location.origin}function q(){return N||s&&s.site||""}function $(){var e=NS.lang?NS.lang():"en";if(s&&s.want===e)return Promise.resolve(s);if(x&&x.want===e)return x;var n="/help/"+(N||A()||U?"all":"index"),t=function(a){return fetch(a,{cache:"no-cache"}).then(function(o){if(!o.ok)throw new Error(o.status);return o.json()})};return x=(e==="en"?t(n+".json"):t(n+"."+e+".json").then(function(a){return t(n+".json").then(function(o){var r={};return(a.articles||[]).forEach(function(f){r[(f.site||a.site)+"|"+f.slug]=1}),(o.articles||[]).forEach(function(f){r[(f.site||o.site)+"|"+f.slug]||a.articles.push(Object.assign({site:o.site,siteName:o.name,lang:"en"},f))}),a}).catch(function(){return a})}).catch(function(){return t(n+".json")})).catch(function(a){if(/all$/.test(n))return t("/help/index.json");throw a}).then(function(a){var o=(a.articles||[]).map(function(r){return Object.assign({site:a.site,siteName:a.name},r)});return o.forEach(function(r){r.lang=r.lang||a.lang||"en"}),s={site:N||a.site||(A()?"app":""),name:a.name||"",topics:a.topics||[],all:o,lang:a.lang||"en",want:e},A()&&!N&&(s.site="app"),s}).catch(function(a){throw x=null,a}),x.want=e,x}function A(){return!!(window.NSApp&&h("#app"))}function C(){return s?s.all.filter(function(e){return!e.site||e.site===q()}):[]}function V(){if(!s)return[];if(A()&&!N){var e=(location.hash||"#home").slice(1),n=e.split("/")[0]||"home";if(n==="do"){var t=e.split("/")[1],a=s.all.filter(function(r){return r.site===t}).slice(0,5);return a.length||!M[t]?a:s.all.filter(function(r){return r.site==="app"&&M[t].indexOf(r.slug)>=0}).sort(function(r,f){return M[t].indexOf(r.slug)-M[t].indexOf(f.slug)})}var o={};return s.all.forEach(function(r){r.site==="app"&&(o[r.slug]=r)}),(y[n]||y.home).map(function(r){return o[r]}).filter(Boolean)}return C().slice(0,5)}function _(e){return String(e||"").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(function(n){return n.length>1})}function X(e){var n=_(e);return!n.length||!s?[]:s.all.map(function(t){for(var a=(t.title+" "+(t.card||"")).toLowerCase(),o=((t.summary||"")+" "+(t.keywords||[]).join(" ")+" "+(t.topicName||"")+" "+(t.siteName||"")).toLowerCase(),r=0,f=0;f<n.length;f++){var E=n[f];if(a.indexOf(E)>=0)r+=3;else if(o.indexOf(E)>=0)r+=1;else return null}return t.site===q()&&(r+=1),{a:t,sc:r}}).filter(Boolean).sort(function(t,a){return a.sc-t.sc}).slice(0,30).map(function(t){return t.a})}function z(){var e=h("[data-help-find]");if(!e||e._on)return;e._on=1,e.getAttribute("data-help-find")==="all"&&(U=!0);var n=h("input",e),t=h(".hf-out",e),a;function o(d){return String(d||"").toLowerCase()}var r=" how what why when where which who can could do does did is are was the a an to of in on for and or my i me we our it this that with from by be at as if any not no will should would kaise kya kyon kab kahan kaun hai hain ka ki ke ko se me mein par aur ya kare karen karna karte hota hoti nu da di de vich te ate kiven ki hai ne ";function f(d){var l=_(d).filter(function(p){return r.indexOf(" "+p+" ")<0});return l.length?l:_(d)}function E(d){return d.length>4?d.replace(/(ies|es|s|ing|ed)$/,""):d}function m(d,l,p){var v=0,k=0;return d.forEach(function(g){var G=E(g);l.indexOf(G)>=0?(v+=3,k++):p.indexOf(G)>=0&&(v+=1,k++)}),k&&k>=Math.ceil(d.length/2)?v+k*2:0}function S(d){var l=[];return s.all.forEach(function(p){(p.faq||[]).forEach(function(v){var k=m(d,o(v[0]),o(v[1]));k&&l.push({a:p,f:v,sc:k})})}),l.sort(function(p,v){return v.sc-p.sc}).slice(0,5)}function T(d){return s.all.map(function(l){var p=m(d,o(l.title+" "+(l.card||"")),o((l.summary||"")+" "+(l.keywords||[]).join(" ")+" "+(l.topicName||"")+" "+(l.faq||[]).map(function(v){return v[0]}).join(" ")));return p?{a:l,sc:p+(l.site===q()?1:0)}:null}).filter(Boolean).sort(function(l,p){return p.sc-l.sc}).slice(0,8).map(function(l){return l.a})}function b(){var d=n.value.trim();if(!d){t.innerHTML="";return}$().then(function(){if(n.value.trim()===d){var l=f(d),p=T(l),v=S(l),k="";v.length&&(k+='<h3 class="hf-h">'+i(u("fq"))+"</h3>"+v.map(function(g){return'<details class="faq"><summary>'+i(g.f[0])+' <small class="hf-src">'+i(g.a.card||g.a.title)+"</small></summary><p>"+i(g.f[1])+'</p><p class="hf-more"><a href="'+i(D(g.a))+'">'+i(g.a.card||g.a.title)+" ›</a></p></details>"}).join("")),p.length&&(k+='<h3 class="hf-h">'+i(u("fa"))+'</h3><ul class="hf-list">'+p.map(function(g){return'<li><a href="'+i(D(g))+'"><b>'+i(g.card||g.title)+"</b><span>"+i(I(g.summary,120))+"</span>"+(g.site&&g.site!==s.site?"<small>"+i(g.siteName||g.site)+"</small>":"")+"</a></li>"}).join("")+"</ul>"),k+='<p class="hf-none">'+i(p.length||v.length?u("fnot"):u("fnone"))+' <button type="button" class="btn sm" data-hf-ask>'+i(u("fask"))+"</button></p>",t.innerHTML=k}},function(){t.innerHTML='<p class="soft">'+i(u("offline"))+"</p>"})}n.addEventListener("input",function(){clearTimeout(a),a=setTimeout(b,150)}),t.addEventListener("click",function(d){if(d.target.closest("[data-hf-ask]")){var l=h("#ask"),p=h(".help-ask textarea");p&&!p.value.trim()&&(p.value=n.value.trim()),l&&l.scrollIntoView({behavior:"smooth",block:"start"}),p&&setTimeout(function(){p.focus()},400)}}),/^#?q=/.test(location.hash)&&(n.value=decodeURIComponent(location.hash.replace(/^#?q=/,"")),b())}function D(e){return e.site&&e.site!==(s&&s.site)&&e.url||N&&e.url?e.url:e.path}var c,w,L,O="list";function J(){c=NS.el("dialog",{id:"ns-help",class:"help-pnl","aria-labelledby":"ns-help-t"}),c.innerHTML='<div class="hp-hd"><button type="button" class="icon-btn hp-back" data-hp-back hidden></button><h2 id="ns-help-t"></h2><button type="button" class="icon-btn" data-hp-x></button></div><div class="hp-find"><input type="search" dir="auto" autocomplete="off" spellcheck="false"></div><p class="hp-note" data-hp-note hidden></p><div class="hp-body" aria-live="polite"></div><p class="hp-ft"><a data-hp-all target="_blank" rel="noopener"></a></p>',document.body.appendChild(c),w=h(".hp-body",c),L=h("input",c),h("[data-hp-x]",c).addEventListener("click",function(){c.close()}),h("[data-hp-back]",c).addEventListener("click",function(){B(),L.focus()}),c.addEventListener("click",function(e){e.target===c&&c.close()}),L.addEventListener("input",function(){B()}),w.addEventListener("click",function(e){var n=e.target.closest("[data-hp-a]");if(n){e.preventDefault(),R(s.all[+n.getAttribute("data-hp-a")]);return}var t=e.target.closest("a[href]");if(t&&O==="art"&&/\/help\/[^#?]+/.test(t.pathname)&&/niveshsahayak\.in$|^localhost$|^127\.0\.0\.1$/.test(t.hostname)){var a=s&&s.all.filter(function(o){return t.pathname===o.path&&(t.host===location.host||o.url&&o.url.indexOf("//"+t.host+"/")>0)})[0];a&&(e.preventDefault(),R(a))}})}function K(){h("#ns-help-t",c).textContent=u("title"),h("[data-hp-x]",c).setAttribute("aria-label",NS.t("close")),h("[data-hp-x]",c).textContent="✕";var e=h("[data-hp-back]",c);e.setAttribute("aria-label",u("back")),e.textContent=document.documentElement.dir==="rtl"?"→":"←",L.placeholder=u("find"),L.setAttribute("aria-label",u("find"));var n=h("[data-hp-note]",c),t=NS.lang?NS.lang():"en";n.hidden=t==="en"||!!(s&&s.lang===t),n.textContent=u("en");var a=h("[data-hp-all]",c);a.textContent=u("all")+" ›",a.href=N&&s&&(C()[0]||{}).url?String((C()[0]||{}).url).replace(/\/help\/.*$/,"/help/"):"/help/"}function H(e,n){c||J(),K(),L.value=e||"",O="list",w.innerHTML='<p class="soft">'+i(u("loading"))+"</p>",c.open||c.showModal(),L.focus(),$().then(function(){K(),n?R(n):B()},function(){w.innerHTML='<p class="soft">'+i(u("offline"))+"</p>"})}function P(e){var n=s.all.indexOf(e);return'<li><button type="button" class="hp-it" data-hp-a="'+n+'"><b>'+i(e.card||e.title)+"</b><span>"+i(I(e.summary,110))+"</span>"+(e.site&&e.site!==s.site?"<small>"+i(e.siteName||e.site)+"</small>":"")+"</button></li>"}function I(e,n){return e=String(e||""),e.length>n?e.slice(0,n-1).replace(/\s+\S*$/,"")+"…":e}function B(){if(O="list",h("[data-hp-back]",c).hidden=!0,!!s){var e=L.value.trim(),n="";if(e){var t=X(e);n=t.length?"<h3>"+i(u("found",{n:t.length}))+'</h3><ul class="hp-l">'+t.map(P).join("")+"</ul>":'<p class="soft">'+i(u("none"))+"</p>"}else{var a=V(),o={};a.forEach(function(m){o[m.path+m.site]=1}),a.length&&(n+="<h3>"+i(u("screen"))+'</h3><ul class="hp-l">'+a.map(P).join("")+"</ul>");var r=C().filter(function(m){return!o[m.path+m.site]}),f={},E=[];r.forEach(function(m){var S=m.topicName||"";f[S]||(f[S]=[],E.push(S)),f[S].push(m)}),E.forEach(function(m){n+='<details class="hp-topic"><summary>'+i(m||u("more"))+' <span class="soft">('+f[m].length+')</span></summary><ul class="hp-l">'+f[m].map(P).join("")+"</ul></details>"}),n||(n='<p class="soft">'+i(u("none"))+"</p>")}w.innerHTML=n,w.scrollTop=0}}var F={};function R(e){if(e){O="art",h("[data-hp-back]",c).hidden=!1;var n=D(e),t=new URL(n,W()).href;w.innerHTML='<p class="soft">'+i(u("loading"))+"</p>",(F[t]?Promise.resolve(F[t]):fetch(t).then(function(a){if(!a.ok)throw new Error(a.status);return a.text()})).then(function(a){if(F[t]=a,O==="art"){var o=new DOMParser().parseFromString(a,"text/html"),r=o.querySelector(".help-art")||o.querySelector("main");if(!r)throw new Error("no article");j(".crumbs, .cta-box, script, .sponsor-slot, [data-sponsor]",r).forEach(function(b){b.remove()}),j("a[href]",r).forEach(function(b){b.setAttribute("href",new URL(b.getAttribute("href"),t).href),/\/help\//.test(b.getAttribute("href"))||(b.target="_blank",b.rel="noopener")}),j("img[src]",r).forEach(function(b){b.setAttribute("src",new URL(b.getAttribute("src"),t).href),b.loading="lazy"});var f=h("h1",r);if(f){var E=document.createElement("h3");E.className="hp-h1",E.innerHTML=f.innerHTML,f.replaceWith(E)}var m=e.lang||"en",S=/^(ur|ks|sd)$/.test(m);w.innerHTML=(m==="en"&&NS.lang&&NS.lang()!=="en"?'<p class="hp-note">'+i(u("en"))+"</p>":"")+'<article class="hp-art" lang="'+i(m)+'" dir="'+(S?"rtl":"ltr")+'">'+r.innerHTML+'</article><p class="hp-full"><a href="'+i(t)+'" target="_blank" rel="noopener">'+i(u("page"))+" ↗</a></p>",w.scrollTop=0;var T=h(".hp-h1",w);T&&(T.tabIndex=-1,T.focus())}}).catch(function(){w.innerHTML='<p class="soft">'+i(u("offline"))+'</p><p><a href="'+i(t)+'" target="_blank" rel="noopener">'+i(u("page"))+" ↗</a></p>"})}}NS.helpOpen=H,document.addEventListener("click",function(e){var n=e.target.closest("[data-help-open]");n&&(e.preventDefault(),H())}),document.addEventListener("keydown",function(e){e.key==="F1"&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(e.preventDefault(),c&&c.open?c.close():H())}),(NS.cmdMore=NS.cmdMore||[]).push(function(){return $().then(function(){return s.all.map(function(e){return{g:"help",t:e.card||e.title,s:e.site&&e.site!==s.site?e.siteName:I(e.summary,70),e:e.title+" "+(e.keywords||[]).join(" "),run:function(){H("",e)}}})}).catch(function(){return[]})}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",z):z()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* themes.js */
try{(function(){"use strict";var s=window.NS;if(!s)return;var d=document.documentElement,h=[{id:"",name:"Classic",note:"Side menu, top menus and a Shortcuts column. The teal and gold look",l:["#F6F8FB","#FFFFFF","#0F1B2A","#0B3B5B"],d:["#0B1420","#111D2B","#E6EDF5","#F5A524"]},{id:"blue",name:"Horizon",note:"Menus across the top, no side menu, coloured title bar, home as tiles. Calm blue",l:["#F3F7FD","#FFFFFF","#0F1E33","#1D4ED8"],d:["#0A1424","#101D33","#E8F0FC","#6EA8FF"]},{id:"earth",name:"Ledger book",note:"Serif type, ruled paper lines, an index-style side menu. Warm earth",l:["#FBF6EE","#FFFDF9","#2B2117","#9A4A1D"],d:["#1A140E","#231B13","#F3E9DA","#E8A15B"]},{id:"graphite",name:"Console",note:"Dense and square, an icon rail instead of the side menu, figures in mono type. Graphite",l:["#F1F2F4","#FFFFFF","#1C1F24","#2F6F5E"],d:["#0F1113","#16191C","#E4E7EB","#5DC9A8"]},{id:"contrast",name:"Clear",note:"Big text, big buttons and strong lines, one column. High contrast",l:["#FFFFFF","#FFFFFF","#000000","#000000"],d:["#000000","#000000","#FFFFFF","#FFE600"]},{id:"rose",name:"Boutique",note:"Side menu on the right, soft rounded cards, tile home. Rose",l:["#FFF5F7","#FFFFFF","#3B1020","#BE185D"],d:["#1F0A12","#2A1019","#FDE8EE","#F472A6"]},{id:"forest",name:"Accounts desk",note:"Boxy grid tables and a green menu bar, like desktop accounting software",l:["#EEF4EC","#FFFFFF","#10241A","#14532D"],d:["#0B1A12","#12251A","#E6F4EA","#6EE7A0"]},{id:"ocean",name:"Studio",note:"A white sheet on a tinted desk, floating side panel. Ocean teal",l:["#D9ECF1","#FFFFFF","#0B2530","#0E7490"],d:["#06171D","#0D2530","#E3F4F9","#5FD0EA"]},{id:"dock",name:"Launcher",note:"Big rounded tiles and a dock at the bottom, no side menu. Violet",l:["#F6F4FF","#FFFFFF","#1B1533","#5B3FD0"],d:["#120E24","#1A1533","#EEEAFC","#A895FF"]}],E=[["","Comfortable","Roomy rows and buttons"],["compact","Compact","More on one screen (computers)"]],v=[["","Normal"],["large","Large"],["xl","Extra large"]],c=s.esc||function(t){return String(t).replace(/[&<>"]/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]})};function i(t){try{return localStorage.getItem(t)||""}catch{return""}}function u(t,e){try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}}function f(t){return h.some(function(e){return e.id===t})?t:""}function l(){var t=f(i("ns-pack")),e=i("ns-dens")==="compact"?"compact":"",a=/^(large|xl)$/.test(i("ns-tsize"))?i("ns-tsize"):"";[["data-pack",t],["data-dens",e],["data-tsize",a]].forEach(function(r){r[1]?d.setAttribute(r[0],r[1]):d.removeAttribute(r[0])})}function y(){var t=d.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}function A(t){t==="light"||t==="dark"?(d.setAttribute("data-theme",t),u("ns-theme",t)):(d.removeAttribute("data-theme"),u("ns-theme",""))}function B(t){var e=y()?t.d:t.l;return'<span class="th-mini" aria-hidden="true" style="background:'+e[0]+";border-color:"+e[2]+'55"><i class="th-bar" style="background:'+e[3]+'"></i><i class="th-card" style="background:'+e[1]+";border-color:"+e[2]+'33"><b style="background:'+e[2]+'"></b><b style="background:'+e[2]+';opacity:.45"></b><u style="background:'+e[3]+'"></u></i></span>'}function m(t,e,a,r){return'<div class="th-row'+(r?" th-wide":"")+'" role="radiogroup" aria-label="'+c(t)+'">'+e.map(function(o){var b=o[0]===a;return'<button type="button" role="radio" class="th-opt" aria-checked="'+b+'" data-th-'+t+'="'+c(o[0])+'"><span><b>'+c(o[1])+"</b>"+(o[2]?"<small>"+c(o[2])+"</small>":"")+"</span></button>"}).join("")+"</div>"}function g(){var t=f(i("ns-pack")),e=i("ns-dens")==="compact"?"compact":"",a=/^(large|xl)$/.test(i("ns-tsize"))?i("ns-tsize"):"",r=d.getAttribute("data-theme")||"";return'<div class="th-panel"><h3 class="th-h" id="th-h-pack">Colour pack</h3><div class="th-packs" role="radiogroup" aria-labelledby="th-h-pack">'+h.map(function(o){var b=o.id===t;return'<button type="button" role="radio" class="th-pack" aria-checked="'+b+'" data-th-pack="'+o.id+'">'+B(o)+"<span><b>"+c(o.name)+"</b><small>"+c(o.note)+"</small></span></button>"}).join("")+'</div><h3 class="th-h">Light or dark</h3>'+m("mode",[["","Like my device"],["light","Light"],["dark","Dark"]],r)+'<h3 class="th-h">Spacing</h3>'+m("dens",E,e)+'<h3 class="th-h">Text size</h3>'+m("size",v,a)+'<p class="th-note">Every pack has a light and a dark look. Printouts and PDFs always stay paper-like, whatever you choose here. Your choice is kept with your other settings, so it follows you to your other devices.</p></div>'}function F(t){t&&(t.innerHTML=g(),!t._thWired&&(t._thWired=!0,t.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-th-pack],[data-th-mode],[data-th-dens],[data-th-size]");a&&(a.hasAttribute("data-th-pack")?u("ns-pack",a.getAttribute("data-th-pack")):a.hasAttribute("data-th-mode")?A(a.getAttribute("data-th-mode")):a.hasAttribute("data-th-dens")?u("ns-dens",a.getAttribute("data-th-dens")):u("ns-tsize",a.getAttribute("data-th-size")),l(),D(t,a))})))}function D(t,e){var a=[].slice.call(e.attributes).filter(function(o){return/^data-th-/.test(o.name)})[0];t.innerHTML=g();var r=a&&t.querySelector("["+a.name+'="'+a.value+'"]');r&&r.focus()}s.theme={panel:F,apply:l,packs:h},window.NSTheme={panel:F,apply:l,open:k,packs:h};var n=null;function k(){n||(n=s.el("dialog",{class:"th-dlg","aria-labelledby":"th-dt"}),n.innerHTML='<div class="dlg-hd"><h2 id="th-dt">Look and feel</h2><button type="button" class="btn sm" data-thx data-noic>Done</button></div><div data-thbox></div>',document.body.appendChild(n),n.addEventListener("click",function(t){(t.target===n||t.target.closest("[data-thx]"))&&n.close()})),F(n.querySelector("[data-thbox]")),n.open||n.showModal()}var L='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.8-.4-1.1-.3-.4-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4c0-4.3-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>';function p(){s.$$("[data-theme-btn]").forEach(function(t){if(!t.parentNode.querySelector("[data-pack-btn]")){var e=s.el("button",{type:"button",class:"icon-btn","data-pack-btn":"","aria-label":"Look and feel: colours, spacing, text size",title:"Look and feel"});e.innerHTML=L,e.addEventListener("click",k),t.insertAdjacentElement("afterend",e)}})}document.addEventListener("ns-prefs",function(){l(),n&&n.open&&F(n.querySelector("[data-thbox]"))}),window.addEventListener("storage",function(t){/^ns-(pack|dens|tsize|theme)$/.test(t.key||"")&&l()}),l(),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",p):p(),setTimeout(p,600)})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* contact.js */
try{(function(){"use strict";if(!window.NS||!NS.$)return;var f=NS.$,o=NS.esc,b=window.NS_CFG&&NS_CFG.contact,k=!!b&&/^https:\/\/formsubmit\.co\//.test(b),S="https://www.niveshsahayak.in/p/contact.html";function t(a){return NS.t("ct."+a)}var y={get:function(a){try{return localStorage.getItem(a)}catch{return null}},set:function(a,n){try{localStorage.setItem(a,n)}catch{}}},_=["err","bug","q","idea","other"],E=0;function T(a){return new Promise(function(n,r){var v=(window.NS_CFG&&NS_CFG.vault||"").replace(/vault\.html$/,"relay.html");if(!/relay\.html$/.test(v))return r(new Error("no"));var h=Date.now()+"-"+Math.random(),p=new URL(v).origin,c=!1,u,e=document.createElement("iframe");e.style.cssText="position:absolute;width:0;height:0;border:0;visibility:hidden",e.setAttribute("aria-hidden","true"),e.tabIndex=-1,e.title="";function d(i){c||(c=!0,clearTimeout(u),window.removeEventListener("message",g),e.parentNode&&e.parentNode.removeChild(e),i?n({ok:!0}):r(new Error("no")))}function g(i){var m=i.data;i.origin===p&&m&&m.ns==="contact-done"&&m.id===h&&d(!!m.ok)}window.addEventListener("message",g),u=setTimeout(function(){d(!1)},25e3),e.onload=function(){try{e.contentWindow.postMessage({ns:"contact-send",id:h,body:JSON.stringify(a)},p)}catch{d(!1)}},e.src=v,document.body.appendChild(e)})}function N(a){var n="ct"+ ++E,r=NS.el("form",{class:"ct-form",novalidate:""});r.innerHTML='<div class="ct-f"><label for="'+n+'-t">'+o(t("topic"))+'</label><select id="'+n+'-t" name="topic">'+_.map(function(e){return'<option value="'+e+'"'+(e===a?" selected":"")+">"+o(t("t_"+e))+"</option>"}).join("")+'</select></div><div class="ct-f"><label for="'+n+'-m">'+o(t("msg"))+'</label><textarea id="'+n+'-m" name="msg" rows="5" maxlength="3000" required placeholder="'+o(t("msg_ph"))+'"></textarea></div><div class="ct-2"><div class="ct-f"><label for="'+n+'-n">'+o(t("name"))+'</label><input id="'+n+'-n" name="name" maxlength="80" autocomplete="name"></div><div class="ct-f"><label for="'+n+'-r">'+o(t("reply"))+'</label><input id="'+n+'-r" name="reply" maxlength="120" autocomplete="email" inputmode="email"></div></div><div class="ct-hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div><p class="ct-priv">'+o(t("priv"))+'</p><p class="ct-out" role="status" aria-live="polite"></p><div class="ct-btns"><button type="submit" class="btn primary">'+o(t("send"))+"</button></div>";var v=Date.now(),h=f(".ct-out",r),p=f("[type=submit]",r);function c(e,d,g){h.className="ct-out"+(d?" bad":" ok"),h.innerHTML=o(e)+(g?' <a href="'+S+'" target="_blank" rel="noopener">'+o(t("other"))+"</a>":"")}function u(e){return r.elements.namedItem(e).value}return r.addEventListener("submit",function(e){e.preventDefault();var d=u("msg").trim();if(d.length<10){c(t("short"),!0),r.elements.namedItem("msg").focus();return}var g=+y.get("ns-ct-last")||0;if(Date.now()-g<6e4){c(t("wait"),!0);return}var i={topic:u("topic"),msg:d,name:u("name").trim(),reply:u("reply").trim(),website:u("website"),page:location.href.split("#")[0].slice(0,300),site:location.hostname,lang:NS.lang?NS.lang():"en",screen:innerWidth+"x"+innerHeight,agent:navigator.userAgent.slice(0,300),ms:String(Date.now()-v)},m;if(k){var w=i.reply,D=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(w);if(i.website){c(t("ok")),r.reset();return}if(Date.now()-v<3e3){c(t("wait"),!0);return}var x={_subject:"Nivesh Sahayak: ["+i.topic+"] "+i.site,_captcha:"false",_template:"table",_honey:"",Topic:i.topic,Message:d,Name:i.name,Reply:w,Page:i.page,Language:i.lang,Screen:i.screen,Browser:i.agent};D&&(x.email=w),m=T(x)}else m=fetch(b,{method:"POST",body:new URLSearchParams(i)}).then(function(s){return s.json()});p.disabled=!0,p.textContent=t("sending"),h.textContent="",m.then(function(s){if(!s||!s.ok)throw new Error(s&&s.why||"no");y.set("ns-ct-last",String(Date.now())),r.reset(),c(t("ok"))}).catch(function(s){c(t(s&&s.message==="short"?"short":"fail"),!0,s&&s.message!=="short")}).then(function(){p.disabled=!1,p.textContent=t("send")})}),r}var l;function M(){if(!b){window.open(S,"_blank","noopener");return}l||(l=NS.el("dialog",{id:"ns-tell","aria-labelledby":"ns-tell-h"}),document.body.appendChild(l)),l.innerHTML='<div class="dlg-h"><h2 id="ns-tell-h">'+o(t("title"))+'</h2><form method="dialog"><button class="btn sm">'+o(NS.t("close"))+'</button></form></div><div class="dlg-b"></div>',f(".dlg-b",l).appendChild(N("err")),l.showModal?l.showModal():l.setAttribute("open","");var a=f("textarea",l);a&&a.focus()}function C(){var a=f("[data-tell]");a&&(f("[data-tell-text]",a).textContent=t("note"),f("[data-tell-open]",a).textContent=t("btn")),b&&NS.$$("[data-ns-contact]").forEach(function(n){var r=n.querySelector("textarea")&&n.querySelector("textarea").value;r||(n.innerHTML="",n.appendChild(N(n.getAttribute("data-topic")||"q")))})}function L(){document.addEventListener("click",function(a){a.target.closest("[data-tell-open]")&&M()}),C(),document.addEventListener("ns-lang",C)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",L):L()})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
/* phonesite.js */
try{(function(){"use strict";var b=document.documentElement;if(b.classList.contains("embed"))return;var k=window.matchMedia("(max-width:600px)");function i(t,e){return(e||document).querySelector(t)}function f(t,e){return Array.prototype.slice.call((e||document).querySelectorAll(t))}function l(t){return String(t??"").replace(/[&<>"]/g,function(e){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[e]})}function u(t,e){try{var n=window.NS&&NS.t?NS.t(t):"";return n&&n!==t?n:e}catch{return e}}function x(){var t=window.NSApp;return!!(t&&t.data&&!(t.door&&t.door()))}function L(){return k.matches&&!x()&&!b.hasAttribute("data-en-only")}function A(t){return(t&&t.textContent||"").replace(/\s+/g," ").trim()}var s=null,E=null;function h(){if(s){var t=s;s=null;try{t.close()}catch{}t.remove()}}function N(t,e,n){return t=t.replace(/\bNS\s+Biz\b/,"NSBiz"),'<i aria-hidden="true" data-ic="'+l(e||"dot")+'"></i><span>'+l(t.length>30?t.slice(0,29)+"…":t)+"</span>"}function M(){h();var t=i("#ns-side"),e=[],n="";i("[data-desk-cmd]")&&e.push(["find",u("desk.find","Search").replace(/[.…]+$/,""),"ps-search"]),i("[data-help-open]")&&e.push(["help",u("f.help","Help"),"info"]),i('[data-act="my-data"]')&&e.push(["data",u("mydata","My data"),"data"]),i("[data-theme-btn]")&&e.push(["theme",u("theme","Colour theme"),"ps-theme"]);var c=i("[data-desk-install]");c&&!c.hidden&&e.push(["install",u("desk.install","Install app"),"app"]),n+='<section class="ph-g ps-quick"><span class="ps-h" role="heading" aria-level="3">'+l(u("desk.g_act","Settings and help"))+'</span><div class="ph-grid">'+e.map(function(a){return'<button type="button" class="ph-tile" data-psq="'+a[0]+'">'+N(a[1],a[2])+"</button>"}).join("")+"</div>";var r=i("[data-lang-pick]");r&&r.options.length>1&&!b.hasAttribute("data-en-only")&&(n+='<label class="ps-lang"><span>'+l(u("lang","Language"))+"</span><select data-psl>"+f("option",r).map(function(a){return'<option value="'+l(a.value)+'"'+(a.value===r.value?" selected":"")+">"+l(a.textContent)+"</option>"}).join("")+"</select></label>"),n+="</section>";function p(a){return!a.hidden&&!a.closest("[hidden]")&&!(window.NS&&NS.featHidden&&NS.featHidden(a))&&!/^javascript/i.test(a.getAttribute("href"))&&A(a)}function S(a,o,m){var g='<div class="ph-grid">'+o.map(function(d){var y=d.getAttribute("aria-current")==="page";return'<a class="ph-tile'+(y?" ps-cur":"")+'" href="'+l(d.href)+'"'+(y?' aria-current="page"':"")+(d.target?' target="'+l(d.target)+'"':"")+">"+N(A(d),d.getAttribute("data-ic"))+"</a>"}).join("")+"</div>";return m?'<details class="ph-g ps-fold"><summary><span class="ps-h" role="heading" aria-level="3">'+l(a)+'</span><span class="ps-n">'+o.length+"</span></summary>"+g+"</details>":'<section class="ph-g"><span class="ps-h" role="heading" aria-level="3">'+l(a)+"</span>"+g+"</section>"}t&&f(".side-g",t).forEach(function(a){var o=A(i(".side-h",a))||u("desk.allmods","All tools"),m=a.getAttribute("data-g")||"",g=f(".sg",a);if(g.length){var d=f("a[href]",a).filter(function(v){return p(v)&&(!v.closest(".sg")||v.closest(".sg-top"))});d.length&&(n+=S(o,d,!1)),g.forEach(function(v){if(!v.classList.contains("sg-top")){var $=f("a[href]",v).filter(p);$.length&&(n+=S(A(i(".sg-h",v))||o,$,!i("a[aria-current=page]",v)))}});return}var y=f("a[href]",a).filter(p);y.length&&(n+=S(o,y,(m==="docs"||m==="more"||m==="about")&&!i("a[aria-current=page]",a)))}),s=document.createElement("dialog"),s.className="ph-sheet ps-sheet",s.setAttribute("aria-label",u("desk.menu","Menu")),s.innerHTML='<div class="ph-sh-h"><b>'+l(u("desk.allmods","All tools"))+'</b><button type="button" class="ph-ic ph-cl" aria-label="'+l(u("close","Close"))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ph-sh-b">'+n+"</div>",document.body.appendChild(s),s.addEventListener("click",function(a){if(a.target===s){h();return}if(a.target.closest(".ph-cl")){h();return}var o=a.target.closest("[data-psq]");if(o){var m=o.getAttribute("data-psq");h(),setTimeout(function(){var g={find:"[data-desk-cmd]",help:"[data-help-open]",data:'[data-act="my-data"]',theme:"[data-theme-btn]",install:"[data-desk-install]"}[m],d=g&&i(g);d&&d.click()},0);return}a.target.closest("a[href]")&&h()}),s.addEventListener("change",function(a){if(a.target.matches("[data-psl]")){var o=i("[data-lang-pick]");o&&(o.value=a.target.value,o.dispatchEvent(new Event("change",{bubbles:!0})),h())}}),s.addEventListener("close",function(){s&&(s.remove(),s=null),E&&E.focus&&E.focus()}),s.showModal()}document.addEventListener("click",function(t){if(L()){var e=t.target.closest("[data-side-btn]");if(e){if(t.preventDefault(),t.stopPropagation(),b.classList.contains("side-open")){b.classList.remove("side-open");var n=i("[data-side-shade]");n&&(n.hidden=!0)}E=e,M()}}},!0);function T(t){var e=i("#ns-side"),n;try{n=new URL(t.href,location.href)}catch{return"guide"}if(n.origin!==location.origin){var c=e&&f("a[href]",e).filter(function(p){try{return new URL(p.href).origin===n.origin}catch{return!1}})[0];if(c&&c.getAttribute("data-ic"))return c.getAttribute("data-ic");var r=n.hostname.split(".")[0];return r==="app"?"app":r==="my"?"set":e&&i('a[data-ic="d-'+r+'"]',e)?"d-"+r:e&&i('a[data-ic="t-'+r+'"]',e)?"t-"+r:"tool"}return/\/help\//.test(n.pathname)?"info":"guide"}function q(){L()&&f("main .cards").forEach(function(t){var e=f(":scope>a",t);if(e.length){var n=0;e.forEach(function(c){var r=i(":scope>.ps-ci",c),p;r||(p=T(c),r=document.createElement("i"),r.className="ps-ci",r.setAttribute("aria-hidden","true"),r.setAttribute("data-ic",p),c.insertBefore(r,c.firstChild)),p=r.getAttribute("data-ic"),/^(d-|t-|app$|set$|tool$)/.test(p)&&n++}),t.classList.toggle("ps-tiles",n===e.length&&e.length>2)}})}var C=0;function j(){var t=i("main");!t||!window.MutationObserver||new MutationObserver(function(){clearTimeout(C),C=setTimeout(q,120)}).observe(t,{childList:!0,subtree:!0})}function w(){b.classList.toggle("ps-on",L()),L()?q():h()}j(),k.addEventListener&&k.addEventListener("change",w),w(),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):setTimeout(w,0),window.addEventListener("load",w),window.NSPhoneSite={menu:M,close:h}})();

}catch(e){(self.reportError||function(x){setTimeout(function(){throw x})})(e)}
