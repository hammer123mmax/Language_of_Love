(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Id={exports:{}},wl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv;function uE(){if(Dv)return wl;Dv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:f}}return wl.Fragment=e,wl.jsx=i,wl.jsxs=i,wl}var Uv;function cE(){return Uv||(Uv=1,Id.exports=uE()),Id.exports}var he=cE(),Fd={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nv;function fE(){if(Nv)return se;Nv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function L(D,j,ct){this.props=D,this.context=j,this.refs=y,this.updater=ct||C}L.prototype.isReactComponent={},L.prototype.setState=function(D,j){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,j,"setState")},L.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function P(){}P.prototype=L.prototype;function N(D,j,ct){this.props=D,this.context=j,this.refs=y,this.updater=ct||C}var q=N.prototype=new P;q.constructor=N,S(q,L.prototype),q.isPureReactComponent=!0;var I=Array.isArray;function A(){}var X={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function w(D,j,ct){var ut=ct.ref;return{$$typeof:o,type:D,key:j,ref:ut!==void 0?ut:null,props:ct}}function H(D,j){return w(D.type,j,D.props)}function lt(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function it(D){var j={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(ct){return j[ct]})}var dt=/\/+/g;function Y(D,j){return typeof D=="object"&&D!==null&&D.key!=null?it(""+D.key):j.toString(36)}function B(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(A,A):(D.status="pending",D.then(function(j){D.status==="pending"&&(D.status="fulfilled",D.value=j)},function(j){D.status==="pending"&&(D.status="rejected",D.reason=j)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function $(D,j,ct,ut,vt){var Bt=typeof D;(Bt==="undefined"||Bt==="boolean")&&(D=null);var Tt=!1;if(D===null)Tt=!0;else switch(Bt){case"bigint":case"string":case"number":Tt=!0;break;case"object":switch(D.$$typeof){case o:case e:Tt=!0;break;case v:return Tt=D._init,$(Tt(D._payload),j,ct,ut,vt)}}if(Tt)return vt=vt(D),Tt=ut===""?"."+Y(D,0):ut,I(vt)?(ct="",Tt!=null&&(ct=Tt.replace(dt,"$&/")+"/"),$(vt,j,ct,"",function(ne){return ne})):vt!=null&&(lt(vt)&&(vt=H(vt,ct+(vt.key==null||D&&D.key===vt.key?"":(""+vt.key).replace(dt,"$&/")+"/")+Tt)),j.push(vt)),1;Tt=0;var Et=ut===""?".":ut+":";if(I(D))for(var Nt=0;Nt<D.length;Nt++)ut=D[Nt],Bt=Et+Y(ut,Nt),Tt+=$(ut,j,ct,Bt,vt);else if(Nt=T(D),typeof Nt=="function")for(D=Nt.call(D),Nt=0;!(ut=D.next()).done;)ut=ut.value,Bt=Et+Y(ut,Nt++),Tt+=$(ut,j,ct,Bt,vt);else if(Bt==="object"){if(typeof D.then=="function")return $(B(D),j,ct,ut,vt);throw j=String(D),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Tt}function V(D,j,ct){if(D==null)return D;var ut=[],vt=0;return $(D,ut,"","",function(Bt){return j.call(ct,Bt,vt++)}),ut}function ht(D){if(D._status===-1){var j=D._result,ct=j();ct.then(function(ut){(D._status===0||D._status===-1)&&(D._status=1,D._result=ut,ct.status===void 0&&(ct.status="fulfilled",ct.value=ut))},function(ut){(D._status===0||D._status===-1)&&(D._status=2,D._result=ut,ct.status===void 0&&(ct.status="rejected",ct.reason=ut))}),D._status===-1&&(D._status=0,D._result=ct)}if(D._status===1)return D._result.default;throw D._result}var gt=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function At(D){var j=X.T,ct={};ct.types=j!==null?j.types:null,X.T=ct;try{var ut=D(),vt=X.S;vt!==null&&vt(ct,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(A,gt)}catch(Bt){gt(Bt)}finally{j!==null&&ct.types!==null&&(j.types=ct.types),X.T=j}}function kt(D){var j=X.T;if(j!==null){var ct=j.types;ct===null?j.types=[D]:ct.indexOf(D)===-1&&ct.push(D)}else At(kt.bind(null,D))}var Jt={map:V,forEach:function(D,j,ct){V(D,function(){j.apply(this,arguments)},ct)},count:function(D){var j=0;return V(D,function(){j++}),j},toArray:function(D){return V(D,function(j){return j})||[]},only:function(D){if(!lt(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return se.Activity=m,se.Children=Jt,se.Component=L,se.Fragment=i,se.Profiler=l,se.PureComponent=N,se.StrictMode=r,se.Suspense=p,se.ViewTransition=x,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,se.__COMPILER_RUNTIME={__proto__:null,c:function(D){return X.H.useMemoCache(D)}},se.addTransitionType=kt,se.cache=function(D){return function(){return D.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(D,j,ct){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ut=S({},D.props),vt=D.key;if(j!=null)for(Bt in j.key!==void 0&&(vt=""+j.key),j)!U.call(j,Bt)||Bt==="key"||Bt==="__self"||Bt==="__source"||Bt==="ref"&&j.ref===void 0||(ut[Bt]=j[Bt]);var Bt=arguments.length-2;if(Bt===1)ut.children=ct;else if(1<Bt){for(var Tt=Array(Bt),Et=0;Et<Bt;Et++)Tt[Et]=arguments[Et+2];ut.children=Tt}return w(D.type,vt,ut)},se.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},se.createElement=function(D,j,ct){var ut,vt={},Bt=null;if(j!=null)for(ut in j.key!==void 0&&(Bt=""+j.key),j)U.call(j,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(vt[ut]=j[ut]);var Tt=arguments.length-2;if(Tt===1)vt.children=ct;else if(1<Tt){for(var Et=Array(Tt),Nt=0;Nt<Tt;Nt++)Et[Nt]=arguments[Nt+2];vt.children=Et}if(D&&D.defaultProps)for(ut in Tt=D.defaultProps,Tt)vt[ut]===void 0&&(vt[ut]=Tt[ut]);return w(D,Bt,vt)},se.createRef=function(){return{current:null}},se.forwardRef=function(D){return{$$typeof:d,render:D}},se.isValidElement=lt,se.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:ht}},se.memo=function(D,j){return{$$typeof:g,type:D,compare:j===void 0?null:j}},se.startTransition=At,se.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},se.use=function(D){return X.H.use(D)},se.useActionState=function(D,j,ct){return X.H.useActionState(D,j,ct)},se.useCallback=function(D,j){return X.H.useCallback(D,j)},se.useContext=function(D){return X.H.useContext(D)},se.useDebugValue=function(){},se.useDeferredValue=function(D,j){return X.H.useDeferredValue(D,j)},se.useEffect=function(D,j){return X.H.useEffect(D,j)},se.useEffectEvent=function(D){return X.H.useEffectEvent(D)},se.useId=function(){return X.H.useId()},se.useImperativeHandle=function(D,j,ct){return X.H.useImperativeHandle(D,j,ct)},se.useInsertionEffect=function(D,j){return X.H.useInsertionEffect(D,j)},se.useLayoutEffect=function(D,j){return X.H.useLayoutEffect(D,j)},se.useMemo=function(D,j){return X.H.useMemo(D,j)},se.useOptimistic=function(D,j){return X.H.useOptimistic(D,j)},se.useReducer=function(D,j,ct){return X.H.useReducer(D,j,ct)},se.useRef=function(D){return X.H.useRef(D)},se.useState=function(D){return X.H.useState(D)},se.useSyncExternalStore=function(D,j,ct){return X.H.useSyncExternalStore(D,j,ct)},se.useTransition=function(){return X.H.useTransition()},se.version="19.3.1",se}var Lv;function fm(){return Lv||(Lv=1,Fd.exports=fE()),Fd.exports}var Pn=fm(),Hd={exports:{}},Dl={},Gd={exports:{}},Vd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function hE(){return Ov||(Ov=1,(function(o){function e(B,$){var V=B.length;B.push($);t:for(;0<V;){var ht=V-1>>>1,gt=B[ht];if(0<l(gt,$))B[ht]=$,B[V]=gt,V=ht;else break t}}function i(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var $=B[0],V=B.pop();if(V!==$){B[0]=V;t:for(var ht=0,gt=B.length,At=gt>>>1;ht<At;){var kt=2*(ht+1)-1,Jt=B[kt],D=kt+1,j=B[D];if(0>l(Jt,V))D<gt&&0>l(j,Jt)?(B[ht]=j,B[D]=V,ht=D):(B[ht]=Jt,B[kt]=V,ht=kt);else if(D<gt&&0>l(j,V))B[ht]=j,B[D]=V,ht=D;else break t}}return $}function l(B,$){var V=B.sortIndex-$.sortIndex;return V!==0?V:B.id-$.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,m=null,x=3,M=!1,T=!1,C=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function N(B){for(var $=i(g);$!==null;){if($.callback===null)r(g);else if($.startTime<=B)r(g),$.sortIndex=$.expirationTime,e(p,$);else break;$=i(g)}}function q(B){if(C=!1,N(B),!T)if(i(p)!==null)T=!0,I||(I=!0,lt());else{var $=i(g);$!==null&&Y(q,$.startTime-B)}}var I=!1,A=-1,X=5,U=-1;function w(){return S?!0:!(o.unstable_now()-U<X)}function H(){if(S=!1,I){var B=o.unstable_now();U=B;var $=!0;try{t:{T=!1,C&&(C=!1,L(A),A=-1),M=!0;var V=x;try{e:{for(N(B),m=i(p);m!==null&&!(m.expirationTime>B&&w());){var ht=m.callback;if(typeof ht=="function"){m.callback=null,x=m.priorityLevel;var gt=ht(m.expirationTime<=B);if(B=o.unstable_now(),typeof gt=="function"){m.callback=gt,N(B),$=!0;break e}m===i(p)&&r(p),N(B)}else r(p);m=i(p)}if(m!==null)$=!0;else{var At=i(g);At!==null&&Y(q,At.startTime-B),$=!1}}break t}finally{m=null,x=V,M=!1}$=void 0}}finally{$?lt():I=!1}}}var lt;if(typeof P=="function")lt=function(){P(H)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,dt=it.port2;it.port1.onmessage=H,lt=function(){dt.postMessage(null)}}else lt=function(){y(H,0)};function Y(B,$){A=y(function(){B(o.unstable_now())},$)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(B){switch(x){case 1:case 2:case 3:var $=3;break;default:$=x}var V=x;x=$;try{return B()}finally{x=V}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(B,$){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var V=x;x=B;try{return $()}finally{x=V}},o.unstable_scheduleCallback=function(B,$,V){var ht=o.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?ht+V:ht):V=ht,B){case 1:var gt=-1;break;case 2:gt=250;break;case 5:gt=1073741823;break;case 4:gt=1e4;break;default:gt=5e3}return gt=V+gt,B={id:v++,callback:$,priorityLevel:B,startTime:V,expirationTime:gt,sortIndex:-1},V>ht?(B.sortIndex=V,e(g,B),i(p)===null&&B===i(g)&&(C?(L(A),A=-1):C=!0,Y(q,V-ht))):(B.sortIndex=gt,e(p,B),T||M||(T=!0,I||(I=!0,lt()))),B},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(B){var $=x;return function(){var V=x;x=$;try{return B.apply(this,arguments)}finally{x=V}}}})(Vd)),Vd}var Pv;function dE(){return Pv||(Pv=1,Gd.exports=hE()),Gd.exports}var Xd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function pE(){if(zv)return On;zv=1;var o=fm();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,x)},On.flushSync=function(v){var m=p.T,x=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=m,r.p=x,r.d.f()}},On.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},On.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},On.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):x==="script"&&r.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=g(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},On.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=g(x,m.crossOrigin);r.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=g(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},On.requestFormReset=function(v){r.d.r(v)},On.unstable_batchedUpdates=function(v,m){return v(m)},On.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var Bv;function mE(){if(Bv)return Xd.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Xd.exports=pE(),Xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function gE(){if(Iv)return Dl;Iv=1;var o=dE(),e=fm(),i=mE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===s)return p(u),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=c;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,s=c;break}if(E===s){_=!0,s=u,a=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===a){_=!0,a=c,s=u;break}if(E===s){_=!0,s=c,a=u;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,u,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,L=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function N(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(y=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var c=n;c;c=a(c))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var A=Object.assign,X=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),ht=Symbol.for("react.memo"),gt=Symbol.for("react.lazy"),At=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),Jt=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),ct=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=ct&&t[ct]||t["@@iterator"],typeof t=="function"?t:null)}var vt=Symbol.for("react.client.reference");function Bt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===vt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case it:return"Profiler";case lt:return"StrictMode";case $:return"Suspense";case V:return"SuspenseList";case At:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case Y:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case B:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ht:return n=t.displayName||null,n!==null?n:Bt(t.type)||"Memo";case gt:n=t._payload,t=t._init;try{return Bt(t(n))}catch{}}return null}var Tt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},F=[],Ze=-1;function Yt(t){return{current:t}}function Gt(t){0>Ze||(t.current=F[Ze],F[Ze]=null,Ze--)}function Ct(t,n){Ze++,F[Ze]=t.current,t.current=n}var Me=Yt(null),Wt=Yt(null),O=Yt(null),b=Yt(null);function at(t,n){switch(Ct(O,n),Ct(Wt,t),Ct(Me,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?F0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=F0(n),t=H0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Gt(Me),Ct(Me,t)}function yt(){Gt(Me),Gt(Wt),Gt(O)}function St(t){var n=t.memoizedState;n!==null&&(Qr._currentValue=n.memoizedState,Ct(b,t)),n=Me.current;var a=H0(n,t.type);n!==a&&(Ct(Wt,t),Ct(Me,a))}function _t(t){Wt.current===t&&(Gt(Me),Gt(Wt)),b.current===t&&(Gt(b),Qr._currentValue=ne)}var jt,Ot;function It(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Ot}var _e=!1;function bt(t,n){if(!t||_e)return"";_e=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Dt){var W=Dt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Dt){W=Dt}mt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){W=Dt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Dt){if(Dt&&W&&typeof Dt.stack=="string")return[Dt.stack,W.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var z=_.split(`
`),Q=E.split(`
`);for(u=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(s===z.length||u===Q.length)for(s=z.length-1,u=Q.length-1;1<=s&&0<=u&&z[s]!==Q[u];)u--;for(;1<=s&&0<=u;s--,u--)if(z[s]!==Q[u]){if(s!==1||u!==1)do if(s--,u--,0>u||z[s]!==Q[u]){var st=`
`+z[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=u);break}}}finally{_e=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?It(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return It(t.type);case 16:return It("Lazy");case 13:return t.child!==n&&n!==null?It("Suspense Fallback"):It("Suspense");case 19:return It("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return It("Activity");case 30:return It("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ie=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Be=o.unstable_requestPaint,k=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,le=o.unstable_IdlePriority,Je=o.log,yn=o.unstable_setDisableYieldValue,Ae=null,Qe=null;function xn(t){if(typeof Je=="function"&&yn(t),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:Io,Zl=Math.log,la=Math.LN2;function Io(t){return t>>>=0,t===0?32:31-(Zl(t)/la|0)|0}var As=256,Rs=262144,ua=4194304;function Xi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ca(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?u=Xi(s):(_&=E,_!==0?u=Xi(_):a||(a=E&~t,a!==0&&(u=Xi(a))))):(E=s&~c,E!==0?u=Xi(E):_!==0?u=Xi(_):a||(a=s&~t,a!==0&&(u=Xi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ia(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Fo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-zn(a),u=1<<s;n|=t[s],a&=~u}return n}function hf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ql(){var t=ua;return ua<<=1,(ua&62914560)===0&&(ua=4194304),t}function Ho(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Cs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function df(t,n,a,s,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,z=t.expirationTimes,Q=t.hiddenUpdates;for(a=_&~a;0<a;){var st=31-zn(a),mt=1<<st;E[st]=0,z[st]=-1;var W=Q[st];if(W!==null)for(Q[st]=null,st=0;st<W.length;st++){var nt=W[st];nt!==null&&(nt.lane&=-536870913)}a&=~mt}s!==0&&Kl(t,s,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function Kl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-zn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-zn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:Ev(t.type))}function Mt(t,n){var a=Nt.p;try{return Nt.p=t,n()}finally{Nt.p=a}}var wt=Math.random().toString(36).slice(2),Rt="__reactFiber$"+wt,Ut="__reactProps$"+wt,$t="__reactContainer$"+wt,ae="__reactEvents$"+wt,Kt="__reactListeners$"+wt,Re="__reactHandles$"+wt,we="__reactResources$"+wt,Ye="__reactMarker$"+wt,Ve="__reactLoad$"+wt;function ve(t){delete t[Rt],delete t[Ut],delete t[Kt],delete t[Re]}function Zt(t){var n;if(n=t[Rt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Rt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=iv(t);t!==null;){if(a=t[Rt])return a;t=iv(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Rt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Sn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[Ye]=!0}function Bn(t){t[Ve]=void 0}var Fa=new Set,Xe={};function ln(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Fa.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},dr={};function fa(t){return ie.call(dr,t)?!0:ie.call(Cn,t)?!1:Rn.test(t)?dr[t]=!0:(Cn[t]=!0,!1)}var De=!1;function bm(){var t=De;return De=!1,t}function Jl(t,n,a){if(fa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function $l(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ha(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Am(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function wx(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function pf(t){if(!t._valueTracker){var n=Am(t)?"checked":"value";t._valueTracker=wx(t,n,""+t[n])}}function Rm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Am(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Dx=/[\n"\\]/g;function gi(t){return t.replace(Dx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function mf(t,n,a,s,u,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+si(n)):t.value!==""+si(n)&&(t.value=""+si(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?gf(t,si(t.value)):gf(t,si(n)):a!=null?gf(t,si(a)):s!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+si(E):t.removeAttribute("name")}function Cm(t,n,a,s,u,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){pf(t);return}a=a!=null?""+si(a):"",n=n!=null?""+si(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),pf(t)}function gf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function pr(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+si(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function wm(t,n,a){if(n!=null&&(n=""+si(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+si(a):""}function Dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Tt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=si(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),pf(t)}function mr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ux=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Um(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Ux.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Nm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",De=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Um(t,u,s),De=!0)}else for(var c in n)n.hasOwnProperty(c)&&Um(t,c,n[c])}function _f(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function tu(t){return Lx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var vf=null;function yf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gr=null,_r=null;function Lm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Ut]||null;t:switch(t=n.stateNode,n.type){case"input":if(mf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Ut]||null;if(!u)throw Error(r(90));mf(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Rm(s)}break t;case"textarea":wm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&pr(t,!!a.multiple,n,!1)}}}var xf=!1;function Om(t,n,a){if(xf)return t(n,a);xf=!0;try{var s=t(n);return s}finally{if(xf=!1,(gr!==null||_r!==null)&&(tc(),gr&&(n=gr,t=_r,_r=gr=null,Lm(n),t)))for(n=0;n<t.length;n++)Lm(t[n])}}function Go(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ut]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sf=!1;if(da)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){Sf=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{Sf=!1}var Ha=null,Mf=null,eu=null;function Pm(){if(eu)return eu;var t,n=Mf,a=n.length,s,u="value"in Ha?Ha.value:Ha.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[c-s];s++);return eu=u.slice(t,1<s?1-s:void 0)}function nu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function iu(){return!0}function zm(){return!1}function Vn(t){function n(a,s,u,c,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?iu:zm,this.isPropagationStopped=zm,this}return A(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=iu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=iu)},persist:function(){},isPersistent:iu}),n}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},au=Vn(Ga),Xo=A({},Ga,{view:0,detail:0}),Ox=Vn(Xo),Ef,Tf,ko,su=A({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Af,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ko&&(ko&&t.type==="mousemove"?(Ef=t.screenX-ko.screenX,Tf=t.screenY-ko.screenY):Tf=Ef=0,ko=t),Ef)},movementY:function(t){return"movementY"in t?t.movementY:Tf}}),Bm=Vn(su),Px=A({},su,{dataTransfer:0}),zx=Vn(Px),Bx=A({},Xo,{relatedTarget:0}),bf=Vn(Bx),Ix=A({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),Fx=Vn(Ix),Hx=A({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gx=Vn(Hx),Vx=A({},Ga,{data:0}),Im=Vn(Vx),Xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=qx[t])?!!n[t]:!1}function Af(){return Yx}var Wx=A({},Xo,{key:function(t){if(t.key){var n=Xx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=nu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Af,charCode:function(t){return t.type==="keypress"?nu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?nu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jx=Vn(Wx),Zx=A({},su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fm=Vn(Zx),Qx=A({},Ga,{submitter:0}),Kx=Vn(Qx),Jx=A({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Af}),$x=Vn(Jx),tS=A({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),eS=Vn(tS),nS=A({},su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),iS=Vn(nS),aS=A({},Ga,{newState:0,oldState:0,source:0}),sS=Vn(aS),rS=[9,13,27,32],Rf=da&&"CompositionEvent"in window,qo=null;da&&"documentMode"in document&&(qo=document.documentMode);var oS=da&&"TextEvent"in window&&!qo,Hm=da&&(!Rf||qo&&8<qo&&11>=qo),Gm=" ",Vm=!1;function Xm(t,n){switch(t){case"keyup":return rS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function km(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var vr=!1;function lS(t,n){switch(t){case"compositionend":return km(n);case"keypress":return n.which!==32?null:(Vm=!0,Gm);case"textInput":return t=n.data,t===Gm&&Vm?null:t;default:return null}}function uS(t,n){if(vr)return t==="compositionend"||!Rf&&Xm(t,n)?(t=Pm(),eu=Mf=Ha=null,vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hm&&n.locale!=="ko"?null:n.data;default:return null}}var cS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!cS[t.type]:n==="textarea"}function Ym(t,n,a,s){gr?_r?_r.push(s):_r=[s]:gr=s,n=rc(n,"onChange"),0<n.length&&(a=new au("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Yo=null,Wo=null;function fS(t){L0(t,0)}function ru(t){var n=Ee(t);if(Rm(n))return t}function Wm(t,n){if(t==="change")return n}var jm=!1;if(da){var Cf;if(da){var wf="oninput"in document;if(!wf){var Zm=document.createElement("div");Zm.setAttribute("oninput","return;"),wf=typeof Zm.oninput=="function"}Cf=wf}else Cf=!1;jm=Cf&&(!document.documentMode||9<document.documentMode)}function Qm(){Yo&&(Yo.detachEvent("onpropertychange",Km),Wo=Yo=null)}function Km(t){if(t.propertyName==="value"&&ru(Wo)){var n=[];Ym(n,Wo,t,yf(t)),Om(fS,n)}}function hS(t,n,a){t==="focusin"?(Qm(),Yo=n,Wo=a,Yo.attachEvent("onpropertychange",Km)):t==="focusout"&&Qm()}function dS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ru(Wo)}function pS(t,n){if(t==="click")return ru(n)}function mS(t,n){if(t==="input"||t==="change")return ru(n)}function gS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ri=typeof Object.is=="function"?Object.is:gS;function jo(t,n){if(ri(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!ie.call(n,u)||!ri(t[u],n[u]))return!1}return!0}function Df(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Jm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $m(t,n){var a=Jm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Jm(a)}}function tg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?tg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function eg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Df(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Df(t.document)}return n}function Uf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var _S=da&&"documentMode"in document&&11>=document.documentMode,yr=null,Nf=null,Zo=null,Lf=!1;function ng(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Lf||yr==null||yr!==Df(s)||(s=yr,"selectionStart"in s&&Uf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Zo&&jo(Zo,s)||(Zo=s,s=rc(Nf,"onSelect"),0<s.length&&(n=new au("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=yr)))}function ws(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var xr={animationend:ws("Animation","AnimationEnd"),animationiteration:ws("Animation","AnimationIteration"),animationstart:ws("Animation","AnimationStart"),transitionrun:ws("Transition","TransitionRun"),transitionstart:ws("Transition","TransitionStart"),transitioncancel:ws("Transition","TransitionCancel"),transitionend:ws("Transition","TransitionEnd")},Of={},ig={};da&&(ig=document.createElement("div").style,"AnimationEvent"in window||(delete xr.animationend.animation,delete xr.animationiteration.animation,delete xr.animationstart.animation),"TransitionEvent"in window||delete xr.transitionend.transition);function Ds(t){if(Of[t])return Of[t];if(!xr[t])return t;var n=xr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ig)return Of[t]=n[a];return t}var ag=Ds("animationend"),sg=Ds("animationiteration"),rg=Ds("animationstart"),vS=Ds("transitionrun"),yS=Ds("transitionstart"),xS=Ds("transitioncancel"),og=Ds("transitionend"),lg=new Map,Pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pf.push("scrollEnd");function wi(t,n){lg.set(t,n),ln(n,[t])}var SS=0;function pa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=SS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function ug(t){if(t==null||typeof t=="string")return t;var n=null,a=Hr;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ma(t,n){return t=ug(t),n=ug(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var ou=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],Sr=0,zf=0;function lu(){for(var t=Sr,n=zf=Sr=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var u=_i[n];_i[n++]=null;var c=_i[n];if(_i[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}c!==0&&cg(a,u,c)}}function uu(t,n,a,s){_i[Sr++]=t,_i[Sr++]=n,_i[Sr++]=a,_i[Sr++]=s,zf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Bf(t,n,a,s){return uu(t,n,a,s),cu(t)}function Us(t,n){return uu(t,null,null,n),cu(t)}function cg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-zn(a),t=c.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),c):null}function cu(t){if(50<_l)throw _l=0,$u=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Mr={};function MS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,n,a,s){return new MS(t,n,a,s)}function If(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,n){var a=t.alternate;return a===null?(a=Qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function fg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function fu(t,n,a,s,u,c){var _=0;if(s=t,typeof s=="function")If(s)&&(_=1);else if(typeof s=="string")_=QM(t,a,Me.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case At:return t=Qn(31,a,n,u),t.elementType=At,t.lanes=c,t;case H:return Ns(a.children,u,c,n);case lt:_=8,u|=24;break;case it:return t=Qn(12,a,n,u|2),t.elementType=it,t.lanes=c,t;case $:return t=Qn(13,a,n,u),t.elementType=$,t.lanes=c,t;case V:return t=Qn(19,a,n,u),t.elementType=V,t.lanes=c,t;case kt:case D:return t=u|32,t=Qn(30,a,n,t),t.elementType=D,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case Y:_=10;break t;case dt:_=9;break t;case B:_=11;break t;case ht:_=14;break t;case gt:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Qn(_,a,n,u),n.elementType=t,n.type=s,n.lanes=c,n}function Ns(t,n,a,s){return t=Qn(7,t,s,n),t.lanes=a,t}function Ff(t,n,a){return t=Qn(6,t,null,n),t.lanes=a,t}function hg(t){var n=Qn(18,null,null,0);return n.stateNode=t,n}function Hf(t,n,a){return n=Qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var dg=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=dg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},dg.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var Er=[],Tr=0,hu=null,Qo=0,yi=[],xi=0,Va=null,qi=1,Yi="";function _a(t,n){Er[Tr++]=Qo,Er[Tr++]=hu,hu=t,Qo=n}function pg(t,n,a){yi[xi++]=qi,yi[xi++]=Yi,yi[xi++]=Va,Va=t;var s=qi;t=Yi;var u=32-zn(s)-1;s&=~(1<<u),a+=1;var c=32-zn(n)+u;if(30<c){var _=u-u%5;c=(s&(1<<_)-1).toString(32),s>>=_,u-=_,qi=1<<32-zn(n)+u|a<<u|s,Yi=c+t}else qi=1<<c|a<<u|s,Yi=t}function du(t){t.return!==null&&(_a(t,1),pg(t,1,0))}function Gf(t){for(;t===hu;)hu=Er[--Tr],Er[Tr]=null,Qo=Er[--Tr],Er[Tr]=null;for(;t===Va;)Va=yi[--xi],yi[xi]=null,Yi=yi[--xi],yi[xi]=null,qi=yi[--xi],yi[xi]=null}function mg(t,n){yi[xi++]=qi,yi[xi++]=Yi,yi[xi++]=Va,qi=n.id,Yi=n.overflow,Va=t}var Mn=null,We=null,me=!1,Xa=null,Si=!1,Vf=Error(r(519));function ka(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ko(vi(n,t)),Vf}function gg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Rt]=t,n[Ut]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<yl.length;a++)xe(yl[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Cm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),Dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||B0(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||ka(t,!0)}function pu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Mn=Mn.return}}function br(t){if(t!==Mn)return!1;if(!me)return pu(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||vd(t.type,t.memoizedProps)),a=!a),a&&We&&ka(t),pu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=nv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));We=nv(t)}else n===27?(n=We,rs(t.type)?(t=Rd,Rd=null,We=t):We=n):We=Mn?Ei(t.stateNode.nextSibling):null;return!0}function Ls(){We=Mn=null,me=!1}function Xf(){var t=Xa;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),Xa=null),t}function Ko(t){Xa===null?Xa=[t]:Xa.push(t)}var kf=Yt(null),Os=null,va=null;function qa(t,n,a){Ct(kf,n._currentValue),n._currentValue=a}function ya(t){t._currentValue=kf.current,Gt(kf)}function mu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function qf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var z=0;z<n.length;z++)if(E.context===n[z]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),mu(c.return,a,t),s||(_=null);break t}c=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),mu(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),mu(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ps(t,n,a,s){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=u.type;ri(u.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Qr):t=[Qr])}u=u.return}return t!==null&&qf(n,t,a,s),n.flags|=262144,t!==null}function gu(t){for(t=t.firstContext;t!==null;){if(!ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function zs(t){Os=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return _g(Os,t)}function _u(t,n){return Os===null&&zs(t),_g(t,n)}function _g(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(r(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var ES=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},TS=o.unstable_scheduleCallback,bS=o.unstable_NormalPriority,un={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yf(){return{controller:new ES,data:new Map,refCount:0}}function Jo(t){t.refCount--,t.refCount===0&&TS(bS,function(){t.controller.abort()})}function vg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var $o=null;function AS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var tl=null,Wf=0,Bs=0,Ar=null;function RS(t,n){if(tl===null){var a=tl=[];Wf=0,Bs=ud(),Ar={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Wf++,n.then(yg,yg),n}function yg(){if(--Wf===0&&($o=null,tl!==null)){Ar!==null&&(Ar.status="fulfilled");var t=tl;tl=null,Bs=0,Ar=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function CS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var xg=Et.S;Et.S=function(t,n){if(h0=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&RS(t,n),$o!==null)for(var a=kr;a!==null;)vg(a,$o),a=a.next;if(a=t.types,a!==null){for(var s=kr;s!==null;)vg(s,a),s=s.next;if(Bs!==0){s=$o,s===null&&(s=$o=[]);for(var u=0;u<a.length;u++){var c=a[u];s.indexOf(c)===-1&&s.push(c)}}}xg!==null&&xg(t,n)};var Is=Yt(null);function jf(){var t=Is.current;return t!==null?t:ke.pooledCache}function vu(t,n){n===null?Ct(Is,Is.current):Ct(Is,n.pool)}function Sg(){var t=jf();return t===null?null:{parent:un._currentValue,pool:t}}var Rr=Error(r(460)),Zf=Error(r(474)),yu=Error(r(542)),xu={then:function(){}};function Mg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Eg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,bg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(ki,ki);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,bg(t),t}throw Hs=n,Rr}}function Fs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Hs=a,Rr):a}}var Hs=null;function Tg(){if(Hs===null)throw Error(r(459));var t=Hs;return Hs=null,t}function bg(t){if(t===Rr||t===yu)throw Error(r(483))}var Cr=null,el=0;function Su(t){var n=el;return el+=1,Cr===null&&(Cr=[]),Eg(Cr,t,n)}function Ya(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Mu(t,n){throw n.$$typeof===X?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Ag(t){function n(Z,G){if(t){var et=Z.deletions;et===null?(Z.deletions=[G],Z.flags|=16):et.push(G)}}function a(Z,G){if(!t)return null;for(;G!==null;)n(Z,G),G=G.sibling;return null}function s(Z){for(var G=new Map;Z!==null;)Z.key===null?G.set(Z.index,Z):G.set(Z.key,Z),Z=Z.sibling;return G}function u(Z,G){return Z=ga(Z,G),Z.index=0,Z.sibling=null,Z}function c(Z,G,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<G?(Z.flags|=2,G):et):(Z.flags|=134217730,G)):(Z.flags|=1048576,G)}function _(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,G,et,pt){return G===null||G.tag!==6?(G=Ff(et,Z.mode,pt),G.return=Z,G):(G=u(G,et),G.return=Z,G)}function z(Z,G,et,pt){var Ht=et.type;return Ht===H?(Z=st(Z,G,et.props.children,pt,et.key),Ya(Z,et),Z):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===gt&&Fs(Ht)===G.type)?(G=u(G,et.props),Ya(G,et),G.return=Z,G):(G=fu(et.type,et.key,et.props,null,Z.mode,pt),Ya(G,et),G.return=Z,G)}function Q(Z,G,et,pt){return G===null||G.tag!==4||G.stateNode.containerInfo!==et.containerInfo||G.stateNode.implementation!==et.implementation?(G=Hf(et,Z.mode,pt),G.return=Z,G):(G=u(G,et.children||[]),G.return=Z,G)}function st(Z,G,et,pt,Ht){return G===null||G.tag!==7?(G=Ns(et,Z.mode,pt,Ht),G.return=Z,G):(G=u(G,et),G.return=Z,G)}function mt(Z,G,et){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Ff(""+G,Z.mode,et),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case U:return et=fu(G.type,G.key,G.props,null,Z.mode,et),Ya(et,G),et.return=Z,et;case w:return G=Hf(G,Z.mode,et),G.return=Z,G;case gt:return G=Fs(G),mt(Z,G,et)}if(Tt(G)||ut(G))return G=Ns(G,Z.mode,et,null),G.return=Z,G;if(typeof G.then=="function")return mt(Z,Su(G),et);if(G.$$typeof===Y)return mt(Z,_u(Z,G),et);Mu(Z,G)}return null}function W(Z,G,et,pt){var Ht=G!==null?G.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Ht!==null?null:E(Z,G,""+et,pt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case U:return et.key===Ht?z(Z,G,et,pt):null;case w:return et.key===Ht?Q(Z,G,et,pt):null;case gt:return et=Fs(et),W(Z,G,et,pt)}if(Tt(et)||ut(et))return Ht!==null?null:st(Z,G,et,pt,null);if(typeof et.then=="function")return W(Z,G,Su(et),pt);if(et.$$typeof===Y)return W(Z,G,_u(Z,et),pt);Mu(Z,et)}return null}function nt(Z,G,et,pt,Ht){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get(et)||null,E(G,Z,""+pt,Ht);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case U:return Z=Z.get(pt.key===null?et:pt.key)||null,z(G,Z,pt,Ht);case w:return Z=Z.get(pt.key===null?et:pt.key)||null,Q(G,Z,pt,Ht);case gt:return pt=Fs(pt),nt(Z,G,et,pt,Ht)}if(Tt(pt)||ut(pt))return Z=Z.get(et)||null,st(G,Z,pt,Ht,null);if(typeof pt.then=="function")return nt(Z,G,et,Su(pt),Ht);if(pt.$$typeof===Y)return nt(Z,G,et,_u(G,pt),Ht);Mu(G,pt)}return null}function Dt(Z,G,et,pt){for(var Ht=null,be=null,Qt=G,ee=G=0,hn=null;Qt!==null&&ee<et.length;ee++){Qt.index>ee?(hn=Qt,Qt=null):hn=Qt.sibling;var Ce=W(Z,Qt,et[ee],pt);if(Ce===null){Qt===null&&(Qt=hn);break}t&&Qt&&Ce.alternate===null&&n(Z,Qt),G=c(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce,Qt=hn}if(ee===et.length)return a(Z,Qt),me&&_a(Z,ee),Ht;if(Qt===null){for(;ee<et.length;ee++)Qt=mt(Z,et[ee],pt),Qt!==null&&(G=c(Qt,G,ee),be===null?Ht=Qt:be.sibling=Qt,be=Qt);return me&&_a(Z,ee),Ht}for(Qt=s(Qt);ee<et.length;ee++)hn=nt(Qt,Z,ee,et[ee],pt),hn!==null&&(t&&(Ce=hn.alternate,Ce!==null&&Qt.delete(Ce.key===null?ee:Ce.key)),G=c(hn,G,ee),be===null?Ht=hn:be.sibling=hn,be=hn);return t&&Qt.forEach(function(fs){return n(Z,fs)}),me&&_a(Z,ee),Ht}function qt(Z,G,et,pt){if(et==null)throw Error(r(151));for(var Ht=null,be=null,Qt=G,ee=G=0,hn=null,Ce=et.next();Qt!==null&&!Ce.done;ee++,Ce=et.next()){Qt.index>ee?(hn=Qt,Qt=null):hn=Qt.sibling;var fs=W(Z,Qt,Ce.value,pt);if(fs===null){Qt===null&&(Qt=hn);break}t&&Qt&&fs.alternate===null&&n(Z,Qt),G=c(fs,G,ee),be===null?Ht=fs:be.sibling=fs,be=fs,Qt=hn}if(Ce.done)return a(Z,Qt),me&&_a(Z,ee),Ht;if(Qt===null){for(;!Ce.done;ee++,Ce=et.next())Ce=mt(Z,Ce.value,pt),Ce!==null&&(G=c(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce);return me&&_a(Z,ee),Ht}for(Qt=s(Qt);!Ce.done;ee++,Ce=et.next())Ce=nt(Qt,Z,ee,Ce.value,pt),Ce!==null&&(t&&(hn=Ce.alternate,hn!==null&&Qt.delete(hn.key===null?ee:hn.key)),G=c(Ce,G,ee),be===null?Ht=Ce:be.sibling=Ce,be=Ce);return t&&Qt.forEach(function(lE){return n(Z,lE)}),me&&_a(Z,ee),Ht}function fe(Z,G,et,pt){if(typeof et=="object"&&et!==null&&et.type===H&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case U:t:{for(var Ht=et.key;G!==null;){if(G.key===Ht){if(Ht=et.type,Ht===H){if(G.tag===7){a(Z,G.sibling),pt=u(G,et.props.children),Ya(pt,et),pt.return=Z,Z=pt;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===gt&&Fs(Ht)===G.type){a(Z,G.sibling),pt=u(G,et.props),Ya(pt,et),pt.return=Z,Z=pt;break t}a(Z,G);break}else n(Z,G);G=G.sibling}et.type===H?(pt=Ns(et.props.children,Z.mode,pt,et.key),Ya(pt,et),pt.return=Z,Z=pt):(pt=fu(et.type,et.key,et.props,null,Z.mode,pt),Ya(pt,et),pt.return=Z,Z=pt)}return _(Z);case w:t:{for(Ht=et.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===et.containerInfo&&G.stateNode.implementation===et.implementation){a(Z,G.sibling),pt=u(G,et.children||[]),pt.return=Z,Z=pt;break t}else{a(Z,G);break}else n(Z,G);G=G.sibling}pt=Hf(et,Z.mode,pt),pt.return=Z,Z=pt}return _(Z);case gt:return et=Fs(et),fe(Z,G,et,pt)}if(Tt(et))return Dt(Z,G,et,pt);if(ut(et)){if(Ht=ut(et),typeof Ht!="function")throw Error(r(150));return et=Ht.call(et),qt(Z,G,et,pt)}if(typeof et.then=="function")return fe(Z,G,Su(et),pt);if(et.$$typeof===Y)return fe(Z,G,_u(Z,et),pt);Mu(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,G!==null&&G.tag===6?(a(Z,G.sibling),pt=u(G,et),pt.return=Z,Z=pt):(a(Z,G),pt=Ff(et,Z.mode,pt),pt.return=Z,Z=pt),_(Z)):a(Z,G)}return function(Z,G,et,pt){try{el=0;var Ht=fe(Z,G,et,pt);return Cr=null,Ht}catch(Qt){if(Qt===Rr||Qt===yu)throw Qt;var be=Qn(29,Qt,null,Z.mode);return be.lanes=pt,be.return=Z,be}finally{}}}var Gs=Ag(!0),Rg=Ag(!1),Wa=!1;function Qf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ja(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ne&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=cu(t),cg(t,null,a),n}return uu(t,s,n,a),cu(t)}function nl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}function Jf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var $f=!1;function il(){if($f){var t=Ar;if(t!==null)throw t}}function al(t,n,a,s){$f=!1;var u=t.updateQueue;Wa=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var z=E,Q=z.next;z.next=null,_===null?c=Q:_.next=Q,_=z;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==_&&(E===null?st.firstBaseUpdate=Q:E.next=Q,st.lastBaseUpdate=z))}if(c!==null){var mt=u.baseState;_=0,st=Q=z=null,E=c;do{var W=E.lane&-536870913,nt=W!==E.lane;if(nt?(Te&W)===W:(s&W)===W){W!==0&&W===Bs&&($f=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,qt=E;W=n;var fe=a;switch(qt.tag){case 1:if(Dt=qt.payload,typeof Dt=="function"){mt=Dt.call(fe,mt,W);break t}mt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=qt.payload,W=typeof Dt=="function"?Dt.call(fe,mt,W):Dt,W==null)break t;mt=A({},mt,W);break t;case 2:Wa=!0}}W=E.callback,W!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[W]:nt.push(W))}else nt={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Q=st=nt,z=mt):st=st.next=nt,_|=W;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);st===null&&(z=mt),u.baseState=z,u.firstBaseUpdate=Q,u.lastBaseUpdate=st,c===null&&(u.shared.lanes=0),ns|=_,t.lanes=_,t.memoizedState=mt}}function Cg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function wg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Cg(a[t],n)}var Qa=Yt(null),Eu=Yt(0);function Dg(t,n){t=Ta,Ct(Eu,t),Ct(Qa,n),Ta=t|n.baseLanes}function th(){Ct(Eu,Ta),Ct(Qa,Qa.current)}function eh(){Ta=Eu.current,Gt(Qa),Gt(Eu)}var Dn=Yt(null),In=null;function Ka(t){var n=t.alternate;Ct(Un,Un.current&1),Ct(Dn,t),In===null&&(n===null||Qa.current!==null||n.memoizedState!==null)&&(In=t)}function nh(t){Ct(Un,Un.current),Ct(Dn,t),In===null&&(In=t)}function Ug(t){t.tag===22?(Ct(Un,Un.current),Ct(Dn,t),In===null&&(In=t)):Ja()}function Ja(){Ct(Un,Un.current),Ct(Dn,Dn.current)}function oi(t){Gt(Dn),In===t&&(In=null),Gt(Un)}var Un=Yt(0);function sl(t,n){Ct(Dn,Dn.current),Ct(Un,n)}function ih(t){Gt(Un),Gt(Dn),In===t&&(In=null)}function Tu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||bd(a)||Ad(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,ce=null,Ie=null,cn=null,bu=!1,wr=!1,Vs=!1,Au=0,rl=0,Dr=null,wS=0;function an(){throw Error(r(321))}function ah(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ri(t[a],n[a]))return!1;return!0}function sh(t,n,a,s,u,c){return xa=c,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?p_:m_,Vs=!1,c=a(s,u),Vs=!1,wr&&(c=Lg(n,a,s,u)),Ng(t),c}function Ng(t){Et.H=Lu;var n=Ie!==null&&Ie.next!==null;if(xa=0,cn=Ie=ce=null,bu=!1,rl=0,Dr=null,n)throw Error(r(300));t===null||fn||(t=t.dependencies,t!==null&&gu(t)&&(fn=!0))}function Lg(t,n,a,s){ce=t;var u=0;do{if(wr&&(Dr=null),rl=0,wr=!1,25<=u)throw Error(r(301));if(u+=1,cn=Ie=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=BS,c=n(a,s)}while(wr);return c}function DS(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?ol(n):n,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&(ce.flags|=1024),n}function rh(){var t=Au!==0;return Au=0,t}function oh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function lh(t){if(bu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}bu=!1}xa=0,cn=Ie=ce=null,wr=!1,rl=Au=0,Dr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ce.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Ie===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var n=cn===null?ce.memoizedState:cn.next;if(n!==null)cn=n,Ie=t;else{if(t===null)throw ce.alternate===null?Error(r(467)):Error(r(310));Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},cn===null?ce.memoizedState=cn=t:cn=cn.next=t}return cn}function Ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ol(t){var n=rl;return rl+=1,Dr===null&&(Dr=[]),t=Eg(Dr,t,n),n=ce,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?p_:m_),t}function Cu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ol(t);if(t.$$typeof===j)return;if(t.$$typeof===Y)return wn(t)}throw Error(r(438,String(t)))}function uh(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ce.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ru(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Jt;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function wu(t){var n=rn();return ch(n,Ie,t)}function ch(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,c=s.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,s.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=_=null,z=null,Q=n,st=!1;do{var mt=Q.lane&-536870913;if(mt!==Q.lane?(Te&mt)===mt:(xa&mt)===mt){var W=Q.revertLane;if(W===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),mt===Bs&&(st=!0);else if((xa&W)===W){Q=Q.next,W===Bs&&(st=!0);continue}else mt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(E=z=mt,_=c):z=z.next=mt,ce.lanes|=W,ns|=W;mt=Q.action,Vs&&a(c,mt),c=Q.hasEagerState?Q.eagerState:a(c,mt)}else W={lane:mt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(E=z=W,_=c):z=z.next=W,ce.lanes|=mt,ns|=mt;Q=Q.next}while(Q!==null&&Q!==n);if(z===null?_=c:z.next=E,!ri(c,t.memoizedState)&&(fn=!0,st&&(a=Ar,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=z,s.lastRenderedState=c}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function fh(t){var n=rn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);ri(c,n.memoizedState)||(fn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function Og(t,n,a){var s=ce,u=rn(),c=me;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ri((Ie||u).memoizedState,a);if(_&&(u.memoizedState=a,fn=!0),u=u.queue,ph(Bg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||cn!==null&&(cn.memoizedState.tag&1)!==0,Ur(t?9:8,{destroy:void 0},zg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,ke===null)throw Error(r(349));c||(xa&127)!==0||Pg(s,n,a)}return a}function Pg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=Ru(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function zg(t,n,a,s){n.value=a,n.getSnapshot=s,Ig(n)&&Fg(t)}function Bg(t,n,a){return a(function(){Ig(n)&&Fg(t)})}function Ig(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ri(t,a)}catch{return!0}}function Fg(t){var n=Us(t,2);n!==null&&ti(n,t,2)}function hh(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Vs){xn(!0);try{a()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function Hg(t,n,a,s){return t.baseState=a,ch(t,Ie,typeof s=="function"?s:Sa)}function US(t,n,a,s,u){if(Nu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Et.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,Gg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Gg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var c=Et.T,_={};_.types=c!==null?c.types:null,Et.T=_;try{var E=a(u,s),z=Et.S;z!==null&&z(_,E),Vg(t,n,E)}catch(Q){dh(t,n,Q)}finally{c!==null&&_.types!==null&&(c.types=_.types),Et.T=c}}else try{c=a(u,s),Vg(t,n,c)}catch(Q){dh(t,n,Q)}}function Vg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Xg(t,n,s)},function(s){return dh(t,n,s)}):Xg(t,n,a)}function Xg(t,n,a){n.status="fulfilled",n.value=a,kg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Gg(t,a)))}function dh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,kg(n),n=n.next;while(n!==s)}t.action=null}function kg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function qg(t,n){return n}function Yg(t,n){if(me){var a=ke.formState;if(a!==null){t:{var s=ce;if(me){if(We){e:{for(var u=We,c=Si;u.nodeType!==8;){if(!c){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){We=Ei(u.nextSibling),s=u.data==="F!";break t}}ka(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qg,lastRenderedState:n},a.queue=s,a=f_.bind(null,ce,s),s.dispatch=a,s=hh(!1),c=yh.bind(null,ce,!1,s.queue),s=Xn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=US.bind(null,ce,u,c,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Wg(t){var n=rn();return jg(n,Ie,t)}function jg(t,n,a){if(n=ch(t,n,qg)[0],t=wu(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=ol(n)}catch(_){throw _===Rr?yu:_}else s=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,Ur(9,{destroy:void 0},NS.bind(null,u,a),null)),[s,c,t]}function NS(t,n){t.action=n}function Zg(t){var n=rn(),a=Ie;if(a!==null)return jg(n,a,t);rn(),n=n.memoizedState,a=rn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Ur(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ce.updateQueue,n===null&&(n=Ru(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Qg(){return rn().memoizedState}function Du(t,n,a,s){var u=Xn();ce.flags|=t,u.memoizedState=Ur(1|n,{destroy:void 0},a,s===void 0?null:s)}function Uu(t,n,a,s){var u=rn();s=s===void 0?null:s;var c=u.memoizedState.inst;Ie!==null&&s!==null&&ah(s,Ie.memoizedState.deps)?u.memoizedState=Ur(n,c,a,s):(ce.flags|=t,u.memoizedState=Ur(1|n,c,a,s))}function Kg(t,n){Du(8390656,8,t,n)}function ph(t,n){Uu(2048,8,t,n)}function LS(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=Ru(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function Jg(t){var n=rn().memoizedState;return LS({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function $g(t,n){return Uu(4,2,t,n)}function t_(t,n){return Uu(4,4,t,n)}function e_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function n_(t,n,a){a=a!=null?a.concat([t]):null,Uu(4,4,e_.bind(null,n,t),a)}function mh(){}function i_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&ah(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function a_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&ah(n,s[1]))return s[0];if(s=t(),Vs){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s}function gh(t,n,a){return a===void 0||(xa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=p0(),ce.lanes|=t,ns|=t,a)}function s_(t,n,a,s){return ri(a,n)?a:Qa.current!==null?(t=gh(t,a,s),ri(t,n)||(fn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(Te&261930)===0?(fn=!0,t.memoizedState=a):(t=p0(),ce.lanes|=t,ns|=t,n)}function r_(t,n,a,s,u){var c=Nt.p;Nt.p=c!==0&&8>c?c:8;var _=Et.T,E={};E.types=_!==null?_.types:null,Et.T=E,yh(t,!1,n,a);try{var z=u(),Q=Et.S;if(Q!==null&&Q(E,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=CS(z,s);ll(t,n,st,fi(t))}else ll(t,n,s,fi(t))}catch(mt){ll(t,n,{then:function(){},status:"rejected",reason:mt},fi())}finally{Nt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Et.T=_}}function OS(){}function _h(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=o_(t).queue;r_(t,u,n,ne,a===null?OS:function(){return l_(t),a(s)})}function o_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:ne},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function l_(t){var n=o_(t);n.next===null&&(n=t.alternate.memoizedState),ll(t,n.next.queue,{},fi())}function vh(){return wn(Qr)}function u_(){return rn().memoizedState}function c_(){return rn().memoizedState}function PS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();t=ja(a);var s=Za(n,t,a);s!==null&&(ti(s,n,a),nl(s,n,a)),n={cache:Yf()},t.payload=n;return}n=n.return}}function zS(t,n,a){var s=fi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Nu(t)?h_(n,a):(a=Bf(t,n,a,s),a!==null&&(ti(a,t,s),d_(a,n,s)))}function f_(t,n,a){var s=fi();ll(t,n,a,s)}function ll(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Nu(t))h_(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,E=c(_,a);if(u.hasEagerState=!0,u.eagerState=E,ri(E,_))return uu(t,n,u,0),ke===null&&lu(),!1}catch{}finally{}if(a=Bf(t,n,u,s),a!==null)return ti(a,t,s),d_(a,n,s),!0}return!1}function yh(t,n,a,s){if(s={lane:2,revertLane:ud(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Nu(t)){if(n)throw Error(r(479))}else n=Bf(t,a,s,2),n!==null&&ti(n,t,2)}function Nu(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function h_(t,n){wr=bu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function d_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,R(t,a)}}var Lu={readContext:wn,use:Cu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},p_={readContext:wn,use:Cu,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:wn,useEffect:Kg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Du(4194308,4,e_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Du(4194308,4,t,n)},useInsertionEffect:function(t,n){Du(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var s=t();if(Vs){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Xn();if(a!==void 0){var u=a(n);if(Vs){xn(!0);try{a(n)}finally{xn(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=zS.bind(null,ce,t),[s.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=hh(t);var n=t.queue,a=f_.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:mh,useDeferredValue:function(t,n){var a=Xn();return gh(a,t,n)},useTransition:function(){var t=hh(!1);return t=r_.bind(null,ce,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ce,u=Xn();if(me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),ke===null)throw Error(r(349));(Te&127)!==0||Pg(s,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Kg(Bg.bind(null,s,c,t),[t]),s.flags|=2048,Ur(9,{destroy:void 0},zg.bind(null,s,c,a,n),null),a},useId:function(){var t=Xn(),n=ke.identifierPrefix;if(me){var a=Yi,s=qi;a=(s&~(1<<32-zn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=wS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:vh,useFormState:Yg,useActionState:Yg,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=yh.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:uh,useCacheRefresh:function(){return Xn().memoizedState=PS.bind(null,ce)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},m_={readContext:wn,use:Cu,useCallback:i_,useContext:wn,useEffect:ph,useImperativeHandle:n_,useInsertionEffect:$g,useLayoutEffect:t_,useMemo:a_,useReducer:wu,useRef:Qg,useState:function(){return wu(Sa)},useDebugValue:mh,useDeferredValue:function(t,n){var a=rn();return s_(a,Ie.memoizedState,t,n)},useTransition:function(){var t=wu(Sa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:Og,useId:u_,useHostTransitionStatus:vh,useFormState:Wg,useActionState:Wg,useOptimistic:function(t,n){var a=rn();return Hg(a,Ie,t,n)},useMemoCache:uh,useCacheRefresh:c_,useEffectEvent:Jg},BS={readContext:wn,use:Cu,useCallback:i_,useContext:wn,useEffect:ph,useImperativeHandle:n_,useInsertionEffect:$g,useLayoutEffect:t_,useMemo:a_,useReducer:fh,useRef:Qg,useState:function(){return fh(Sa)},useDebugValue:mh,useDeferredValue:function(t,n){var a=rn();return Ie===null?gh(a,t,n):s_(a,Ie.memoizedState,t,n)},useTransition:function(){var t=fh(Sa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ol(t),n]},useSyncExternalStore:Og,useId:u_,useHostTransitionStatus:vh,useFormState:Zg,useActionState:Zg,useOptimistic:function(t,n){var a=rn();return Ie!==null?Hg(a,Ie,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:uh,useCacheRefresh:c_,useEffectEvent:Jg};function xh(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:A({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Sh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=fi(),u=ja(s);u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,s),n!==null&&(ti(n,t,s),nl(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=fi(),u=ja(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,s),n!==null&&(ti(n,t,s),nl(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=fi(),s=ja(a);s.tag=2,n!=null&&(s.callback=n),n=Za(t,s,a),n!==null&&(ti(n,t,a),nl(n,t,a))}};function g_(t,n,a,s,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,_):n.prototype&&n.prototype.isPureReactComponent?!jo(a,s)||!jo(u,c):!0}function __(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Sh.enqueueReplaceState(n,n.state,null)}function Xs(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=A({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function v_(t){ou(t)}function y_(t){console.error(t)}function x_(t){ou(t)}function Ou(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function S_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Mh(t,n,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Ou(t,n)},a}function M_(t){return t=ja(t),t.tag=3,t}function E_(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=s.value;t.payload=function(){return u(c)},t.callback=function(){S_(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){S_(n,a,s),typeof u!="function"&&(is===null?is=new Set([this]):is.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function IS(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ps(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?ec():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===xu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),rd(t,s,u)),!1;case 22:return a.flags|=65536,s===xu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),rd(t,s,u)),!1}throw Error(r(435,a.tag))}return rd(t,s,u),ec(),!1}if(me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Vf&&(t=Error(r(422),{cause:s}),Ko(vi(t,a)))):(s!==Vf&&(n=Error(r(423),{cause:s}),Ko(vi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=vi(s,a),u=Mh(t.stateNode,s,u),Jf(t,u),sn!==4&&(sn=2)),!1;var c=Error(r(520),{cause:s});if(c=vi(c,a),gl===null?gl=[c]:gl.push(c),sn!==4&&(sn=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Mh(a.stateNode,s,t),Jf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(is===null||!is.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=M_(u),E_(u,t,a,s),Jf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Eh=Error(r(461)),fn=!1;function mn(t,n,a,s){n.child=t===null?Rg(n,null,a,s):Gs(n,t.child,a,s)}function T_(t,n,a,s,u){a=a.render;var c=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return zs(n),s=sh(t,n,a,_,c,u),E=rh(),t!==null&&!fn?(oh(t,n,u),Ma(t,n,u)):(me&&E&&du(n),n.flags|=1,mn(t,n,s,u),n.child)}function b_(t,n,a,s,u){if(t===null){var c=a.type;return typeof c=="function"&&!If(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,A_(t,n,c,s,u)):(t=fu(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Uh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:jo,a(_,s)&&t.ref===n.ref)return Ma(t,n,u)}return n.flags|=1,t=ga(c,s),t.ref=n.ref,t.return=n,n.child=t}function A_(t,n,a,s,u){if(t!==null){var c=t.memoizedProps;if(jo(c,s)&&t.ref===n.ref)if(fn=!1,n.pendingProps=s=c,Uh(t,u))(t.flags&131072)!==0&&(fn=!0);else return n.lanes=t.lanes,Ma(t,n,u)}return Th(t,n,a,s,u)}function R_(t,n,a,s){var u=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~c}else s=0,n.child=null;return C_(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&vu(n,c!==null?c.cachePool:null),c!==null?Dg(n,c):th(),Ug(n);else return s=n.lanes=536870912,C_(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(vu(n,c.cachePool),Dg(n,c),Ja(),n.memoizedState=null):(t!==null&&vu(n,null),th(),Ja());return mn(t,n,u,a),n.child}function ul(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function C_(t,n,a,s,u){var c=jf();return c=c===null?null:{parent:un._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&vu(n,null),th(),Ug(n),t!==null&&Ps(t,n,s,!0),n.childLanes=u,null}function Pu(t,n){return n=zu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function w_(t,n,a){return Gs(n,t.child,null,a),t=Pu(n,n.pendingProps),t.flags|=2,oi(n),n.memoizedState=null,t}function FS(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(s.mode==="hidden")return t=Pu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ul(null,t);if(nh(n),(t=We)?(t=ev(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=hg(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw ka(n);return n.lanes=536870912,null}return Pu(n,s)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(nh(n),u)if(n.flags&256)n.flags&=-257,n=w_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||Ps(t,n,a,!1),u=(a&t.childLanes)!==0,fn||u){if(Qa.current===null){if(s=ke,s!==null&&(_=K(s,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Us(t,_),ti(s,t,_),Eh;ec()}n=w_(t,n,a)}else t=c.treeContext,We=Ei(_.nextSibling),Mn=n,me=!0,Xa=null,Si=!1,t!==null&&mg(n,t),n=Pu(n,s),n.flags|=134221824;return n}return t=ga(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Nr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Th(t,n,a,s,u){return zs(n),a=sh(t,n,a,s,void 0,u),s=rh(),t!==null&&!fn?(oh(t,n,u),Ma(t,n,u)):(me&&s&&du(n),n.flags|=1,mn(t,n,a,u),n.child)}function D_(t,n,a,s,u,c){return zs(n),n.updateQueue=null,a=Lg(n,s,a,u),Ng(t),s=rh(),t!==null&&!fn?(oh(t,n,c),Ma(t,n,c)):(me&&s&&du(n),n.flags|=1,mn(t,n,a,c),n.child)}function U_(t,n,a,s,u){if(zs(n),n.stateNode===null){var c=Mr,_=a.contextType;typeof _=="object"&&_!==null&&(c=wn(_)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Sh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Qf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?wn(_):Mr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(xh(n,a,_,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Sh.enqueueReplaceState(c,c.state,null),al(n,s,c,u),il(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,z=Xs(a,E);c.props=z;var Q=c.context,st=a.contextType;_=Mr,typeof st=="object"&&st!==null&&(_=wn(st));var mt=a.getDerivedStateFromProps;st=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Q!==_)&&__(n,c,s,_),Wa=!1;var W=n.memoizedState;c.state=W,al(n,s,c,u),il(),Q=n.memoizedState,E||W!==Q||Wa?(typeof mt=="function"&&(xh(n,a,mt,s),Q=n.memoizedState),(z=Wa||g_(n,a,z,s,W,Q,_))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),c.props=s,c.state=Q,c.context=_,s=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Kf(t,n),_=n.memoizedProps,st=Xs(a,_),c.props=st,mt=n.pendingProps,W=c.context,Q=a.contextType,z=Mr,typeof Q=="object"&&Q!==null&&(z=wn(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==mt||W!==z)&&__(n,c,s,z),Wa=!1,W=n.memoizedState,c.state=W,al(n,s,c,u),il();var nt=n.memoizedState;_!==mt||W!==nt||Wa||t!==null&&t.dependencies!==null&&gu(t.dependencies)?(typeof E=="function"&&(xh(n,a,E,s),nt=n.memoizedState),(st=Wa||g_(n,a,st,s,W,nt,z)||t!==null&&t.dependencies!==null&&gu(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,nt,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,nt,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=nt),c.props=s,c.state=nt,c.context=z,s=st):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Nr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Gs(n,t.child,null,u),n.child=Gs(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=Ma(t,n,u),t}function N_(t,n,a,s){return Ls(),n.flags|=256,mn(t,n,a,s),n.child}var bh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ah(t){return{baseLanes:t,cachePool:Sg()}}function Rh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ci),t}function L_(t,n,a){var s=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(u?Ka(n):Ja(),(t=We)?(t=ev(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=hg(t),a.return=n,n.child=a,Mn=n,We=null)):t=null,t===null)throw ka(n);return Ad(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,u?(Ja(),u=n.mode,c=zu({mode:"hidden",children:c},u),s=Ns(s,u,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Ah(a),s.childLanes=Rh(t,_,a),n.memoizedState=bh,ul(null,s)):(Ka(n),Ch(n,c))}var E=t.memoizedState;if(E!==null){var z=E.dehydrated;if(z!==null)return HS(t,n,c,_,s,z,E,a)}return u?(Ja(),u=s.fallback,c=n.mode,E=t.child,z=E.sibling,s=ga(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,z!==null?u=ga(z,u):(u=Ns(u,c,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,ul(null,s),s=n.child,u=t.child.memoizedState,u===null?u=Ah(a):(c=u.cachePool,c!==null?(E=un._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Sg(),u={baseLanes:u.baseLanes|a,cachePool:c}),s.memoizedState=u,s.childLanes=Rh(t,_,a),n.memoizedState=bh,ul(t.child,s)):(Ka(n),a=t.child,t=a.sibling,a=ga(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Ch(t,n){return n=zu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function zu(t,n){return t=Qn(22,t,null,n),t.lanes=0,t}function Bu(t,n,a){return Gs(n,t.child,null,a),t=Ch(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function HS(t,n,a,s,u,c,_,E){if(a)return n.flags&256?(Ka(n),n.flags&=-257,Bu(t,n,E)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),c=u.fallback,_=n.mode,u=zu({mode:"visible",children:u.children},_),c=Ns(c,_,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Gs(n,t.child,null,E),u=n.child,u.memoizedState=Ah(E),u.childLanes=Rh(t,s,E),n.memoizedState=bh,ul(null,u));if(Ka(n),Ad(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Ko({value:u,source:null,stack:null})),Bu(t,n,E)}if(fn||Ps(t,n,E,!1),s=(E&t.childLanes)!==0,fn||s){if(Qa.current!==null)return Bu(t,n,E);if(s=ke,s!==null&&(u=K(s,E),u!==0&&u!==_.retryLane))throw _.retryLane=u,Us(t,u),ti(s,t,u),Eh;return bd(c)||ec(),Bu(t,n,E)}return bd(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,We=Ei(c.nextSibling),Mn=n,me=!0,Xa=null,Si=!1,t!==null&&mg(n,t),n=Ch(n,u.children),n.flags|=134221824,n)}function O_(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),mu(t.return,n,a)}function P_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Tu(a)===null&&(n=t),t=t.sibling}return n}function Iu(t,n,a,s,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function wh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Dh(t,n,a){var s=n.pendingProps,u=s.revealOrder,c=s.tail;s=s.children;var _=Un.current;if(n.flags&128)return sl(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,sl(n,_),u==="backwards"&&t!==null?(wh(t),mn(t,n,s,a),wh(t)):mn(t,n,s,a),s=me?Qo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&O_(t,a,n);else if(t.tag===19)O_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=P_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,wh(n)),Iu(n,!0,u,null,c,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&Tu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Iu(n,!0,a,null,c,s);break;case"together":Iu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=P_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Iu(n,!1,u,a,c,s)}return n.child}function z_(t,n,a){var s=n.pendingProps;return qa(n,n.type,s.value),mn(t,n,s.children,a),n.child}function Ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ns|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ps(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ga(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ga(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Uh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&gu(t)))}function GS(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),qa(n,un,t.memoizedState.cache),Ls();break;case 27:case 5:St(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,nh(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ka(n),n.flags|=128,null;s=Ps(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?L_(t,n,a):(Ka(n),t=Ma(t,n,a),t!==null?t.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return Dh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ps(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Dh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),sl(n,Un.current),s)break;return null;case 22:return n.lanes=0,R_(t,n,a,n.pendingProps);case 24:qa(n,un,t.memoizedState.cache)}return Ma(t,n,a)}function B_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)fn=!0;else{if(!Uh(t,a)&&(n.flags&128)===0)return fn=!1,GS(t,n,a);fn=(t.flags&131072)!==0}else fn=!1,me&&(n.flags&1048576)!==0&&pg(n,Qo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Fs(n.elementType),n.type=t,typeof t=="function")If(t)?(s=Xs(t,s),n.tag=1,n=U_(null,n,t,s,a)):(n.tag=0,n=Th(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===B){n.tag=11,n=T_(null,n,t,s,a);break t}else if(u===ht){n.tag=14,n=b_(null,n,t,s,a);break t}else if(u===Y){n.tag=10,n.type=t,n=z_(null,n,a);break t}}throw n=Bt(t)||t,Error(r(306,n,""))}}return n;case 0:return Th(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Xs(s,n.pendingProps),U_(t,n,s,u,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;u=c.element,Kf(t,n),al(n,s,null,a);var _=n.memoizedState;if(s=_.cache,qa(n,un,s),s!==c.cache&&qf(n,[un],a,!0),il(),s=_.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=N_(t,n,s,a);break t}else if(s!==u){u=vi(Error(r(424)),n),Ko(u),n=N_(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=Ei(t.firstChild),Mn=n,me=!0,Xa=null,Si=!0,a=Rg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ls(),s===u){n=Ma(t,n,a);break t}mn(t,n,s,a)}n=n.child}return n;case 26:return Nr(t,n),t===null?(a=lv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=G0(n.type,n.pendingProps,O.current,n)):n.memoizedState=lv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&me&&(s=n.stateNode=av(n.type,n.pendingProps,O.current),Mn=n,Si=!0,u=We,rs(n.type)?(Rd=u,We=Ei(s.firstChild)):We=u),mn(t,n,n.pendingProps.children,a),Nr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((u=s=We)&&(s=PM(s,n.type,n.pendingProps,Si),s!==null?(n.stateNode=s,Mn=n,We=Ei(s.firstChild),Si=!1,u=!0):u=!1),u||ka(n)),St(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,s=c.children,vd(u,c)?s=null:_!==null&&vd(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=sh(t,n,DS,null,null,a),Qr._currentValue=u),Nr(t,n),mn(t,n,s,a),n.child;case 6:return t===null&&me&&((t=a=We)&&(a=zM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,Mn=n,We=null,t=!0):t=!1),t||ka(n)),null;case 13:return L_(t,n,a);case 4:return at(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Gs(n,null,s,a):mn(t,n,s,a),n.child;case 11:return T_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Nr(t,n),mn(t,n,s,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return z_(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,zs(n),u=wn(u),s=s(u),n.flags|=1,mn(t,n,s,a),n.child;case 14:return b_(t,n,n.type,n.pendingProps,a);case 15:return A_(t,n,n.type,n.pendingProps,a);case 19:return Dh(t,n,a);case 31:return FS(t,n,a);case 22:return R_(t,n,a,n.pendingProps);case 24:return zs(n),s=wn(un),t===null?(u=jf(),u===null&&(u=ke,c=Yf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:s,cache:u},Qf(n),qa(n,un,u)):((t.lanes&a)!==0&&(Kf(t,n),al(n,null,null,a),il()),u=t.memoizedState,c=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),qa(n,un,s)):(s=c.cache,qa(n,un,s),s!==u.cache&&qf(n,[un],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&du(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Nr(t,n),mn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ea(t){t.flags|=4}function Nh(t,n,a,s,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?hv(n,s):hv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(v0())t.flags|=8192;else throw Hs=xu,Zf}else t.flags&=-16777217}function I_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!dv(n))if(v0())t.flags|=8192;else throw Hs=xu,Zf}function Fu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ql():536870912,t.lanes|=n,Br|=n)}function cl(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function VS(t,n,a){var s=n.pendingProps;switch(Gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ya(un),yt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(br(n)?Ea(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Xf())),je(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(Ea(n),c!==null?(je(n),I_(n,c)):(je(n),Nh(n,u,null,s,a))):c?c!==t.memoizedState?(Ea(n),je(n),I_(n,c)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ea(n),je(n),Nh(n,u,t,s,a)),null;case 27:if(_t(n),a=O.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ea(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),n.subtreeFlags&=-33554433,null}t=Me.current,br(n)?gg(n):(t=av(u,s,a),n.stateNode=t,Ea(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ea(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return je(n),n.subtreeFlags&=-33554433,null}if(c=Me.current,br(n))gg(n);else{var _=Sl(O.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}c[Rt]=n,c[Ut]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Ln(c,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ea(n)}}return je(n),n.subtreeFlags&=-33554433,Nh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ea(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=O.current,br(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Rt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||B0(t.nodeValue,a)),t||ka(n,!0)}else t=Sl(t).createTextNode(s),t[Rt]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=br(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Rt]=n}else Ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=Xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=br(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Rt]=n}else Ls(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=Xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Fu(n,n.updateQueue),je(n),null);case 4:return yt(),t===null&&dd(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return ya(n.type),je(n),null;case 19:if(ih(n),s=n.memoizedState,s===null)return je(n),null;if(u=(n.flags&128)!==0,c=s.rendering,c===null)if(u)cl(s,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Tu(t),c!==null){for(n.flags|=128,cl(s,!1),t=c.updateQueue,n.updateQueue=t,Fu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)fg(a,t),a=a.sibling;return sl(n,Un.current&1|2),me&&_a(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&k()>Ku&&(n.flags|=128,u=!0,cl(s,!1),n.lanes=4194304)}else{if(!u)if(t=Tu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Fu(n,t),cl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!me)return je(n),null}else 2*k()-s.renderingStartTime>Ku&&a!==536870912&&(n.flags|=128,u=!0,cl(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=k(),t.sibling=null,c=Un.current,c=u?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||me?sl(n,c):(a=c,Ct(Dn,n),Ct(Un,a),In===null&&(In=n)),me&&_a(n,s.treeForkCount),t}return je(n),null;case 22:case 23:return oi(n),eh(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&Fu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Gt(Is),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(un),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(r(156,n.tag))}function XS(t,n){switch(Gf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ya(un),yt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(r(340));Ls()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ls()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return ih(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return yt(),null;case 10:return ya(n.type),null;case 22:case 23:return oi(n),eh(),t!==null&&Gt(Is),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ya(un),null;case 25:return null;default:return null}}function F_(t,n){switch(Gf(n),n.tag){case 3:ya(un),yt();break;case 26:case 27:case 5:_t(n);break;case 4:yt();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:ih(n);break;case 10:ya(n.type);break;case 22:case 23:oi(n),eh(),t!==null&&Gt(Is);break;case 24:ya(un)}}function fl(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var c=a.create,_=a.inst;s=c(),_.destroy=s}a=a.next}while(a!==u)}}catch(E){Pe(n,n.return,E)}}function $a(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var c=u.next;s=c;do{if((s.tag&t)===t){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var z=a,Q=E;try{Q()}catch(st){Pe(u,z,st)}}}s=s.next}while(s!==c)}}catch(st){Pe(n,n.return,st)}}function H_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{wg(n,a)}catch(s){Pe(t,t.return,s)}}}function G_(t,n,a){a.props=Xs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Pe(t,n,s)}}function Wi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,c=pa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=j0(c)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new hi(t);m(t.child,!1,LM,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Pe(t,n,E)}}function Nn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Pe(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Pe(t,n,u)}else a.current=null}function Hu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)tv(t.stateNode,n[a])}function V_(t){for(var n=t.return;n!==null&&(Oh(n)&&tv(t.stateNode,n.stateNode),!Lh(n));)n=n.return}function hl(t){for(var n=t.return;n!==null&&(Oh(n)&&OM(t.stateNode,n.stateNode),!Lh(n));)n=n.return}function Lh(t){return t.tag===5||t.tag===3||t.tag===27}function Oh(t){return t&&t.tag===7&&t.stateNode!==null}function Ph(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Pe(t,t.return,u)}}function zh(t,n,a){try{var s=t.stateNode;mM(s,t.type,a,n),s[Ut]=n}catch(u){Pe(t,t.return,u)}}function X_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&rs(t.type)||t.tag===4}function Bh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||X_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&rs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ih(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki)),Hu(t,s),De=!0;else if(u!==4&&(u===27&&(Hu(t,s),s=null,rs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ih(t,n,a,s),t=t.sibling;t!==null;)Ih(t,n,a,s),t=t.sibling}function Gu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Hu(t,s),De=!0;else if(u!==4&&(u===27&&(Hu(t,s),s=null,rs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Gu(t,n,a,s),t=t.sibling;t!==null;)Gu(t,n,a,s),t=t.sibling}function k_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,s,a),n[Rt]=t,n[Ut]=a}catch(c){Pe(t,t.return,c)}}var Vu=!1,li=null;function q_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Vu=!0)}var ji=null;function Y_(){var t=ji;return ji=null,t}var Kn=0;function Lr(t,n,a,s,u){return Kn=0,W_(t.child,n,a,s,u)}function W_(t,n,a,s,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var E=Sd(_);s.push(E),E.view&&(c=!0)}else c||Sd(_).view&&(c=!0);Vu=!0,Y0(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||W_(t.child,n,a,s,u)&&(c=!0));t=t.sibling}return c}function Zi(t,n){for(;t!==null;)t.tag===5?W0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Zi(t.child,n)),t=t.sibling}function Xu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Xu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(Lr(t,a,n,null,!1)||Zi(t.child,!1))}t=t.sibling}}function Fh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=pa(s,a),c=ma(s.default,a.paired?s.share:s.enter);c!=="none"?Lr(t,u,c,null,!1)?(Xu(t),a.paired||n||Gr(t,s.onEnter)):Zi(t.child,!1):Xu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Fh(t,n),t=t.sibling;else Xu(t)}function Hh(t){if(li!==null&&li.size!==0){var n=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var c=ma(a.default,a.share);if(c!=="none"&&(Lr(t,s,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Gr(t,a.onShare)):Zi(t.child,!1)),n.delete(s),n.size===0)break}}}Hh(t)}t=t.sibling}}}function Gh(t){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode),s=li!==null?li.get(a):void 0,u=ma(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Lr(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,li.delete(a),Gr(t,n.onShare)):Gr(t,n.onExit):Zi(t.child,!1)),li!==null&&Hh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gh(t),t=t.sibling;else li!==null&&Hh(t)}function j_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode);n=ma(n.default,n.update),t.flags&=-5,n!=="none"&&Lr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&j_(t);t=t.sibling}}function Vh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Zi(t.child,!1))}Vh(t)}t=t.sibling}}function ku(t){if(t.tag===30)t.stateNode.paired=null,Zi(t.child,!1),Vh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ku(t),t=t.sibling;else Vh(t)}function Z_(t){for(t=t.child;t!==null;)t.tag===30?Zi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Z_(t),t=t.sibling}function Xh(t,n,a,s,u,c,_){for(var E=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&Kn<c.length){var Q=c[Kn],st=Sd(z);(Q.view||st.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(st.clip)mt=!0;else{mt=Q.rect;var W=st.rect;mt=mt.y!==W.y||mt.x!==W.x||mt.height!==W.height||mt.width!==W.width}mt&&(t.flags|=4),st.abs?st=!Q.abs:(Q=Q.rect,st=st.rect,st=Q.height!==st.height||Q.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Y0(z,Kn===0?a:a+"_"+Kn,u),E&&(t.flags&4)!==0||(ji===null&&(ji=[]),ji.push(z,Kn===0?s:s+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Xh(t,n.child,a,s,u,c,_)&&(E=!0));n=n.sibling}return E}function Q_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=pa(a,s),c=ma(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Kn=0,u=Xh(s,E,u,u,c,_,!1),(t.flags&4)!==0&&u&&Gr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Q_(t);t=t.sibling}}var En=!1,Le=!1,Qi=!1,kh=!1,K_=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Ki=!1,dl=!1,qu=!1,qh=!1;function kS(t,n,a){if(t=t.containerInfo,gd=Kr,t=eg(t),Uf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var E=0,z=-1,Q=-1,st=0,mt=0,W=t,nt=null;e:for(;;){for(var Dt;W!==s||c!==0&&W.nodeType!==3||(z=E+c),W!==_||u!==0&&W.nodeType!==3||(Q=E+u),W.nodeType===3&&(E+=W.nodeValue.length),(Dt=W.firstChild)!==null;)nt=W,W=Dt;for(;;){if(W===t)break e;if(nt===s&&++st===c&&(z=E),nt===_&&++mt===u&&(Q=E),(Dt=W.nextSibling)!==null)break;W=nt,nt=W.parentNode}W=Dt}s=z===-1||Q===-1?null:{start:z,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(_d={focusedElem:t,selectionRange:s},Kr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&Gh(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&q_(t),Yu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Gh(s),Yu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&q_(t),Yu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&j_(t),Yu(a))}}li=null}function Yu(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var _=Xs(n.type,u);a=c.getSnapshotBeforeUpdate(_,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Pe(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Td(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Td(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=pa(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=ma(u.default,u.update),u!=="none"&&Lr(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function J_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ji(t,a),s&4&&fl(5,a);break;case 1:if(Ji(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Pe(a,a.return,_)}else{var u=Xs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Pe(a,a.return,_)}}s&64&&H_(a),s&512&&Wi(a,a.return);break;case 3:if(Ji(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{wg(t,n)}catch(_){Pe(a,a.return,_)}}break;case 27:n===null&&s&4&&k_(a);case 26:case 5:Ji(t,a),n===null&&s&4&&Ph(a),s&512&&Wi(a,a.return);break;case 12:Ji(t,a);break;case 31:Ji(t,a),s&4&&n0(t,a);break;case 13:Ji(t,a),s&4&&i0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=nM.bind(null,a),BM(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var c=n!==null&&n.memoizedState!==null||Le;n=En,u=Le,En=s,(Le=c)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ni(t,a,s)):Ji(t,a),En=n,Le=u}break;case 30:Ji(t,a),s&512&&Wi(a,a.return);break;case 7:s&512&&Wi(a,a.return);default:Ji(t,a)}}function Yh(t,n){for(t=t.child;t!==null;)$_(t,n),t=t.sibling}function $_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Pe(t,t.return,z)}Wh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(z){Pe(t,t.return,z)}break;case 18:try{var E=t.stateNode;n?q0(E,!0):q0(t.stateNode,!1)}catch(z){Pe(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Yh(t,n);break;default:Yh(t,n)}}function Wh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:$_(a,s);break t;case 22:a.memoizedState===null&&Wh(a,s);break t;default:Wh(a,s)}}t=t.sibling}}function t0(t){var n=t.alternate;n!==null&&(t.alternate=null,t0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Jn=!1;function Di(t,n,a){for(a=a.child;a!==null;)e0(t,n,a),a=a.sibling}function e0(t,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Le||Nn(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||Nn(a,n),hl(a);var s=tn,u=Jn;rs(a.type)&&(tn=a.stateNode,Jn=!1),Di(t,n,a),sv(a.stateNode,a.type,a.memoizedProps),tn=s,Jn=u;break;case 5:Le||Nn(a,n),hl(a);case 6:if(a.tag===6&&hl(a),s=tn,u=Jn,tn=null,Di(t,n,a),tn=s,Jn=u,tn!==null)if(Jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),De=!0}catch(c){Pe(a,n,c)}else try{tn.removeChild(a.stateNode),De=!0}catch(c){Pe(a,n,c)}break;case 18:tn!==null&&(Jn?(t=tn,k0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Jr(t)):k0(tn,a.stateNode));break;case 4:s=tn,u=Jn,tn=a.stateNode.containerInfo,Jn=!0,Di(t,n,a),tn=s,Jn=u;break;case 0:case 11:case 14:case 15:$a(2,a,n),Le||$a(4,a,n),Di(t,n,a);break;case 1:Le||(Nn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&G_(a,n,s)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:Le=(s=Le)||a.memoizedState!==null,Di(t,n,a),Le=s;break;case 30:Nn(a,n),Di(t,n,a);break;case 7:Le||Nn(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function n0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Jr(t)}catch(a){Pe(n,n.return,a)}}}function i0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Jr(t)}catch(a){Pe(n,n.return,a)}}function qS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new K_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new K_),n;default:throw Error(r(435,t.tag))}}function Wu(t,n){var a=qS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=iM.bind(null,t,s);s.then(u,u)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var c=s[u],_=t,E=n,z=E;t:for(;z!==null;){switch(z.tag){case 27:if(rs(z.type)){tn=z.stateNode,Jn=!1;break t}break;case 5:tn=z.stateNode,Jn=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,Jn=!0;break t}z=z.return}if(tn===null)throw Error(r(160));e0(_,E,c),tn=null,Jn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)a0(n,t,a),n=n.sibling}var Ui=null;function a0(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var _=s[c];_.ref.impl=_.nextImpl}kn(n,t,a),qn(t),u&4&&($a(3,t,t.return),fl(3,t),$a(5,t,t.return));break;case 1:kn(n,t,a),qn(t),u&512&&(Le||s===null||Nn(s,s.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ui,kn(n,t,a),qn(t),u&512&&(Le||s===null||Nn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=G0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ye]||s[Rt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Ln(s,n,a),s[Rt]=t,Ke(s),n=s;break t;case"link":if(c=fv("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}s=u.createElement(n),Ln(s,n,a),u.head.appendChild(s);break;case"meta":if(c=fv("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}s=u.createElement(n),Ln(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Rt]=t,Ke(s),n=s}t.stateNode=n}else En||Ud(c,t.type,t.stateNode);else t.stateNode=cv(c,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Le||n.parentNode.removeChild(n)):u.count--,a===null?En||Ud(c,t.type,t.stateNode):cv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&zh(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),qn(t),u&512&&(Le||s===null||Nn(s,s.return)),s!==null&&u&4&&zh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Qi,Qi=!1,kn(n,t,a),Qi=c,qn(t),u&512&&(Le||s===null||Nn(s,s.return)),t.flags&32){n=t.stateNode;try{mr(n,""),De=!0}catch(st){Pe(t,t.return,st)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,zh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(kh=!0);break;case 6:if(kn(n,t,a),qn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(st){Pe(t,t.return,st)}}break;case 3:if(De=!1,lc=null,c=Ui,Ui=Ml(n.containerInfo),kn(n,t,a),Ui=c,qn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(st){Pe(t,t.return,st)}kh&&(kh=!1,s0(t)),De=!1;break;case 4:u=Qi,Qi=En,s=bm(),c=Ui,Ui=Ml(t.stateNode.containerInfo),kn(n,t,a),qn(t),Ui=c,De&&dl&&(qu=!0),De=s,Qi=u;break;case 12:kn(n,t,a),qn(t);break;case 31:kn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wu(t,n)));break;case 13:kn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Qu=k()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wu(t,n)));break;case 22:c=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var E=En,z=Le,Q=Qi;En=E||c,Qi=Q||c,Le=z||_,kn(n,t,a),Le=z,Qi=Q,En=E,qn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||_||En||Le||(n=_||Le,a=En,s=Le,En=c||En,Le=n,ts(t,2),En=a,Le=s),!c&&Qi||Yh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Wu(t,a))));break;case 19:kn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wu(t,n)));break;case 30:u&512&&(Le||s===null||Nn(s,s.return)),u=bm(),c=dl,_=(a&335544064)===a,E=t.memoizedProps,dl=_&&ma(E.default,E.update)!=="none",kn(n,t,a),qn(t),_&&s!==null&&De&&(t.flags|=4),dl=c,De=u;break;case 21:break;case 7:u&512&&(Le||s===null||Nn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(X_(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(Oh(u)){var c=u.stateNode;s===null?s=[c]:s.push(c)}if(Lh(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,z=Bh(t);Gu(t,z,E,_);break;case 5:var Q=a.stateNode;a.flags&32&&(mr(Q,""),a.flags&=-33);var st=Bh(t);Gu(t,st,Q,_);break;case 3:case 4:var mt=a.stateNode.containerInfo,W=Bh(t);Ih(t,W,mt,_);break;default:throw Error(r(161))}}catch(nt){Pe(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function s0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;s0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Kr=!0,n.reset(),Kr=!1),t=t.sibling}}function Or(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)r0(n,t),n=n.sibling;else Q_(n)}function r0(t,n){var a=t.alternate;if(a===null)Fh(t,!1);else switch(t.tag){case 3:if(qh=Ki=!1,Y_(),Or(n,t),!Ki&&!qu){if(t=ji,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];W0(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qh=!0}ji=null;break;case 5:Or(n,t);break;case 4:s=Ki,Ki=!1,Or(n,t),Ki&&(qu=!0),Ki=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Fh(t,!1):Or(n,t));break;case 30:s=Ki,u=Y_(),Ki=!1,Or(n,t),Ki&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=pa(c,_),_=pa(a.memoizedProps,_);var E=ma(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=Xh(t,a,n,_,E,c,!0),Kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Gr(t,t.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),Ki=(t.flags&32)!==0?!0:s;break;default:Or(n,t)}}function Ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)J_(t,n.alternate,n),n=n.sibling}function ts(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),ts(a,s);break;case 1:Nn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&G_(a,a.return,u),ts(a,s);break;case 27:(s&2)!==0&&sv(a.stateNode,a.type,a.memoizedProps);case 5:Nn(a,a.return),a.tag!==5&&a.tag!==27||hl(a),ts(a,s);break;case 6:hl(a);break;case 26:Nn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Le||u.parentNode.removeChild(u),ts(a,s);break;case 22:a.memoizedState===null&&ts(a,s);break;case 30:Nn(a,a.return),ts(a,s);break;case 7:Nn(a,a.return);default:ts(a,s)}t=t.sibling}}function Ni(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,c=n,_=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ni(u,c,a),fl(4,c);break;case 1:if(Ni(u,c,a),s=c,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(st){Pe(s,s.return,st)}if(s=c,u=s.updateQueue,u!==null){var z=s.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)Cg(Q[u],z)}catch(st){Pe(s,s.return,st)}}E&&_&64&&H_(c),Wi(c,c.return);break;case 27:(a&2)!==0&&k_(c);case 5:c.tag!==5&&c.tag!==27||V_(c),Ni(u,c,a),E&&s===null&&_&4&&Ph(c),Wi(c,c.return);break;case 6:V_(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||En||Ud(Ml(z.ownerDocument),c.type,z),Ni(u,c,a),E&&s===null&&_&4&&Ph(c),Wi(c,c.return);break;case 12:Ni(u,c,a);break;case 31:Ni(u,c,a),E&&_&4&&n0(u,c);break;case 13:Ni(u,c,a),E&&_&4&&i0(u,c);break;case 22:c.memoizedState===null&&Ni(u,c,a),Wi(c,c.return);break;case 30:Ni(u,c,a),Wi(c,c.return);break;case 7:Wi(c,c.return);default:Ni(u,c,a)}n=n.sibling}}function jh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Jo(a))}function Zh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Jo(t))}function Mi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)o0(t,n,a,s),n=n.sibling;else u&&Z_(n)}function o0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ku(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,s),c&2048&&fl(9,n);break;case 1:Mi(t,n,a,s);break;case 3:Mi(t,n,a,s),u&&qh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Jo(c)));break;case 12:if(c&2048){Mi(t,n,a,s),c=n.stateNode;try{var _=n.memoizedProps,E=_.id,z=_.onPostCommit;typeof z=="function"&&z(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){Pe(n,n.return,Q)}}else Mi(t,n,a,s);break;case 31:Mi(t,n,a,s);break;case 13:Mi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&ku(E),_._visibility&2?Mi(t,n,a,s):pl(t,n)):(u&&E!==null&&E.memoizedState!==null&&ku(n),_._visibility&2?Mi(t,n,a,s):(_._visibility|=2,Pr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&jh(E,n);break;case 24:Mi(t,n,a,s),c&2048&&Zh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Zi(c.child,!0),Zi(n.child,!0))),Mi(t,n,a,s);break;default:Mi(t,n,a,s)}}function Pr(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,E=a,z=s,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Pr(c,_,E,z,u),fl(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?Pr(c,_,E,z,u):pl(c,_):(st._visibility|=2,Pr(c,_,E,z,u)),u&&Q&2048&&jh(_.alternate,_);break;case 24:Pr(c,_,E,z,u),u&&Q&2048&&Zh(_.alternate,_);break;default:Pr(c,_,E,z,u)}n=n.sibling}}function pl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:pl(a,s),u&2048&&jh(s.alternate,s);break;case 24:pl(a,s),u&2048&&Zh(s.alternate,s);break;default:pl(a,s)}n=n.sibling}}var ks=8192;function qs(t,n,a){if(t.subtreeFlags&ks)for(t=t.child;t!==null;)l0(t,n,a),t=t.sibling}function l0(t,n,a){switch(t.tag){case 26:qs(t,n,a),t.flags&ks&&(t.memoizedState!==null?KM(a,Ui,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&mv(a,t)));break;case 5:qs(t,n,a),t.flags&ks&&(t=t.stateNode,(n&335544128)===n&&mv(a,t));break;case 3:case 4:var s=Ui;Ui=Ml(t.stateNode.containerInfo),qs(t,n,a),Ui=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=ks,ks=16777216,qs(t,n,a),ks=s):qs(t,n,a));break;case 30:if((t.flags&ks)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,li===null&&(li=new Map),li.set(s,u)}qs(t,n,a);break;default:qs(t,n,a)}}function u0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ml(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,f0(s,t)}u0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)c0(t),t=t.sibling}function c0(t){switch(t.tag){case 0:case 11:case 15:ml(t),t.flags&2048&&$a(9,t,t.return);break;case 3:ml(t);break;case 12:ml(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ju(t)):ml(t);break;default:ml(t)}}function ju(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,f0(s,t)}u0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:$a(8,n,n.return),ju(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ju(n));break;default:ju(n)}t=t.sibling}}function f0(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Jo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var u=s.sibling,c=s.return;if(t0(s),s===a){Tn=null;break t}if(u!==null){u.return=c,Tn=u;break t}Tn=c}}}var YS={getCacheForType:function(t){var n=wn(un),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return wn(un).controller.signal}},WS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,ke=null,ye=null,Te=0,Oe=0,ui=null,es=!1,zr=!1,Qh=!1,Ta=0,sn=0,ns=0,Ys=0,Zu=0,ci=0,Br=0,gl=null,$n=null,Kh=!1,Qu=0,h0=0,Ku=1/0,Ju=null,is=null,nn=0,Li=null,Ws=null,$i=0,Jh=0,$h=null,d0=null,Ir=null,Fr=null,Hr=null,_l=0,$u=null;function fi(){return(Ne&2)!==0&&Te!==0?Te&-Te:Et.T!==null?ud():tt()}function p0(){if(ci===0)if((Te&536870912)===0||me){var t=Rs;Rs<<=1,(Rs&3932160)===0&&(Rs=262144),ci=t}else ci=536870912;return t=Dn.current,t!==null&&(t.flags|=32),ci}function Gr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=j0(pa(t.memoizedProps,a))),Fr===null&&(Fr=[]),Fr.push(n.bind(null,s))}}function ti(t,n,a){(t===ke&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(Vr(t,0),as(t,Te,ci,!1)),Cs(t,a),((Ne&2)===0||t!==ke)&&(t===ke&&((Ne&2)===0&&(Ys|=a),sn===4&&as(t,Te,ci,!1)),ta(t))}function m0(t,n,a){if((Ne&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ia(t,n),u=s?QS(t,n):ed(t,n,!0),c=s;do{if(u===0){zr&&!s&&as(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!jS(a)){u=ed(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;u=gl;var z=E.current.memoizedState.isDehydrated;if(z&&(Vr(E,_).flags|=256),_=ed(E,_,!1),_!==2&&_!==6){if(Qh&&!z){E.errorRecoveryDisabledLanes|=c,Ys|=c,u=4;break t}c=$n,$n=u,c!==null&&($n===null?$n=c:$n.push.apply($n,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){Vr(t,0),as(t,n,0,!0);break}t:{switch(s=t,c=u,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:as(s,n,ci,!es);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Qu+300-k(),10<u)){if(as(s,n,ci,!es),ca(s,0,!0)!==0)break t;$i=n,s.timeoutHandle=xd(g0.bind(null,s,a,$n,Ju,Kh,n,ci,Ys,Br,es,c,"Throttled",-0,0),u);break t}g0(s,a,$n,Ju,Kh,n,ci,Ys,Br,es,c,null,-0,0)}}break}while(!0);ta(t)}function g0(t,n,a,s,u,c,_,E,z,Q,st,mt,W,nt){t.timeoutHandle=-1;var Dt=n.subtreeFlags,qt=(c&335544064)===c;if(mt=null,(qt||Dt&8192||(Dt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},li=null,l0(n,c,mt),qt&&(Dt=mt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=bl.bind(Dt),qt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?Qu-k():(c&4194048)===c?h0-k():0,Dt=JM(mt,Dt),Dt!==null)){$i=c,t.cancelPendingCommit=Dt(T0.bind(null,t,n,c,a,s,u,_,E,z,Q,st,mt,null,W,nt)),as(t,c,_,!Q);return}T0(t,n,c,a,s,u,_,E,z,Q,st,mt)}function jS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],c=u.getSnapshot;u=u.value;try{if(!ri(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function as(t,n,a,s){n=Fo(t,n),n&=~Zu,n&=~Ys,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var c=31-zn(u),_=1<<c;s[c]=-1,u&=~_}a!==0&&Kl(t,a,n)}function tc(){return(Ne&6)===0?(vl(0),!1):!0}function td(){if(ye!==null){if(Oe===0)var t=ye.return;else t=ye,va=Os=null,lh(t),Cr=null,el=0,t=ye;for(;t!==null;)F_(t.alternate,t),t=t.return;ye=null}}function Vr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,vM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),$i=0,td(),ke=t,ye=a=ga(t.current,null),Te=n,Oe=0,ui=null,es=!1,zr=Ia(t,n),Qh=!1,Br=ci=Zu=Ys=ns=sn=0,$n=gl=null,Kh=!1,Ta=Fo(t,n),lu(),a}function _0(t,n){ce=null,Et.H=Lu,n===Rr||n===yu?(n=Tg(),Oe=3):n===Zf?(n=Tg(),Oe=4):Oe=n===Eh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,ye===null&&(sn=1,Ou(t,vi(n,t.current)))}function v0(){var t=Dn.current;return t===null?!0:(Te&4194048)===Te?In===null:(Te&62914560)===Te||(Te&536870912)!==0?t===In:!1}function y0(){var t=Et.H;return Et.H=Lu,t===null?Lu:t}function x0(){var t=Et.A;return Et.A=YS,t}function ec(){sn=4,es||(Te&4194048)!==Te&&Dn.current!==null||(zr=!0),(ns&134217727)===0&&(Ys&134217727)===0||ke===null||as(ke,Te,ci,!1)}function ed(t,n,a){var s=Ne;Ne|=2;var u=y0(),c=x0();(ke!==t||Te!==n)&&(Ju=null,Vr(t,n)),n=!1;var _=sn;t:do try{if(Oe!==0&&ye!==null){var E=ye,z=ui;switch(Oe){case 8:td(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var Q=Oe;if(Oe=0,ui=null,Xr(t,E,z,Q),a&&zr){_=0;break t}break;default:Q=Oe,Oe=0,ui=null,Xr(t,E,z,Q)}}ZS(),_=sn;break}catch(st){_0(t,st)}while(!0);return n&&t.shellSuspendCounter++,va=Os=null,Ne=s,Et.H=u,Et.A=c,ye===null&&(ke=null,Te=0,lu()),_}function ZS(){for(;ye!==null;)S0(ye)}function QS(t,n){var a=Ne;Ne|=2;var s=y0(),u=x0();ke!==t||Te!==n?(Ju=null,Ku=k()+500,Vr(t,n)):zr=Ia(t,n);t:do try{if(Oe!==0&&ye!==null){n=ye;var c=ui;e:switch(Oe){case 1:Oe=0,ui=null,Xr(t,n,c,1);break;case 2:case 9:if(Mg(c)){Oe=0,ui=null,M0(n);break}n=function(){Oe!==2&&Oe!==9||ke!==t||(Oe=7),ta(t)},c.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Mg(c)?(Oe=0,ui=null,M0(n)):(Oe=0,ui=null,Xr(t,n,c,7));break;case 5:var _=null;switch(ye.tag){case 26:_=ye.memoizedState;case 5:case 27:var E=ye;if(_?dv(_):E.stateNode.complete){Oe=0,ui=null;var z=E.sibling;if(z!==null)ye=z;else{var Q=E.return;Q!==null?(ye=Q,nc(Q)):ye=null}break e}}Oe=0,ui=null,Xr(t,n,c,5);break;case 6:Oe=0,ui=null,Xr(t,n,c,6);break;case 8:td(),sn=6;break t;default:throw Error(r(462))}}KS();break}catch(st){_0(t,st)}while(!0);return va=Os=null,Et.H=s,Et.A=u,Ne=a,ye!==null?0:(ke=null,Te=0,lu(),sn)}function KS(){for(;ye!==null&&!ue();)S0(ye)}function S0(t){var n=B_(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,n===null?nc(t):ye=n}function M0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=D_(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=D_(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:lh(n);var s=n;s===Mn&&(me?(pu(s),s.tag===5&&s.stateNode!=null&&(We=s.stateNode)):(pu(s),me=!0));default:F_(a,n),n=ye=fg(n,Ta),n=B_(a,n,Ta)}t.memoizedProps=t.pendingProps,n===null?nc(t):ye=n}function Xr(t,n,a,s){va=Os=null,lh(n),Cr=null,el=0;var u=n.return;try{if(IS(t,u,n,a,Te)){sn=1,Ou(t,vi(a,t.current)),ye=null;return}}catch(c){if(u!==null)throw ye=u,c;sn=1,Ou(t,vi(a,t.current)),ye=null;return}n.flags&32768?(me||s===1?t=!0:zr||(Te&536870912)!==0?t=!1:(es=t=!0,(s===2||s===9||s===3||s===6)&&(s=Dn.current,s!==null&&s.tag===13&&(s.flags|=16384))),E0(n,t)):nc(n)}function nc(t){var n=t;do{if((n.flags&32768)!==0){E0(n,es);return}t=n.return;var a=VS(n.alternate,n,Ta);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);sn===0&&(sn=5)}function E0(t,n){do{var a=XS(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);sn=6,ye=null}function T0(t,n,a,s,u,c,_,E,z,Q,st,mt){t.cancelPendingCommit=null;do ic();while(nn!==0);if((Ne&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===ke&&(ye=ke=null,Te=0),Ws=n,Li=t,$i=a,$h=u,d0=s,JS(t,n,a,_,E,z,mt)}}function JS(t,n,a,s,u,c,_){var E=n.lanes|n.childLanes;if(Jh=E,E|=zf,df(t,a,E,s,u,c),Fr=null,(a&335544064)===a?(Hr=AS(t),s=10262):(Hr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,aM(zt,function(){return sd(),null})):(t.callbackNode=null,t.callbackPriority=0),Vu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null,u=Nt.p,Nt.p=2,c=Ne,Ne|=4;try{kS(t,n,a)}finally{Ne=c,Nt.p=u,Et.T=s}}nn=1,Vu?Ir=TM(_,t.containerInfo,Hr,nd,id,tM,ad,sd,$S):(nd(),id(),ad())}function $S(t){if(nn!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function tM(){nn===3&&(nn=0,r0(Ws,Li),nn=4)}function nd(){if(nn===1){nn=0;var t=Li,n=Ws,a=$i,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null;var u=Nt.p;Nt.p=2;var c=Ne;Ne|=4;try{dl=qu=!1,a0(n,t,a),a=_d;var _=eg(t.containerInfo),E=a.focusedElem,z=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&tg(E.ownerDocument.documentElement,E)){if(z!==null&&Uf(E)){var Q=z.start,st=z.end;if(st===void 0&&(st=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(st,E.value.length);else{var mt=E.ownerDocument||document,W=mt&&mt.defaultView||window;if(W.getSelection){var nt=W.getSelection(),Dt=E.textContent.length,qt=Math.min(z.start,Dt),fe=z.end===void 0?qt:Math.min(z.end,Dt);!nt.extend&&qt>fe&&(_=fe,fe=qt,qt=_);var Z=$m(E,qt),G=$m(E,fe);if(Z&&G&&(nt.rangeCount!==1||nt.anchorNode!==Z.node||nt.anchorOffset!==Z.offset||nt.focusNode!==G.node||nt.focusOffset!==G.offset)){var et=mt.createRange();et.setStart(Z.node,Z.offset),nt.removeAllRanges(),qt>fe?(nt.addRange(et),nt.extend(G.node,G.offset)):(et.setEnd(G.node,G.offset),nt.addRange(et))}}}}for(mt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&mt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var pt=mt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Kr=!!gd,_d=gd=null}finally{Ne=c,Nt.p=u,Et.T=s}}t.current=n,nn=2}}function id(){if(nn===2){nn=0;var t=Li,n=Ws,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var s=Nt.p;Nt.p=2;var u=Ne;Ne|=4;try{J_(t,n.alternate,n)}finally{Ne=u,Nt.p=s,Et.T=a}}nn=3}}function ad(){if(nn===4||nn===3){nn=0;var t=Ir;Ir=null,Be();var n=Li,a=Ws,s=$i,u=d0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?nn=5:(nn=0,Ws=Li=null,b0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(is=null),ot(s),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Et.T,c=Nt.p,Nt.p=2,Et.T=null;try{for(var _=n.onRecoverableError,E=0;E<u.length;E++){var z=u[E];_(z.value,{componentStack:z.stack})}}finally{Et.T=a,Nt.p=c}}if(u=Fr,_=Hr,Hr=null,u!==null&&(Fr=null,_===null&&(_=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(_),a!==void 0&&t.finished.finally(a);($i&3)!==0&&ic(),ta(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===$u?_l++:(_l=0,$u=n):(_l=0,$u=null),vl(0)}}function b0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Jo(n)))}function ic(){return Ir!==null&&(Ir.skipTransition(),Ir=null),nd(),id(),ad(),sd()}function sd(){if(nn!==5)return!1;var t=Li,n=Jh;Jh=0;var a=ot($i),s=Et.T,u=Nt.p;try{Nt.p=32>a?32:a,Et.T=null,a=$h,$h=null;var c=Li,_=$i;if(nn=0,Ws=Li=null,$i=0,(Ne&6)!==0)throw Error(r(331));var E=Ne;if(Ne|=4,c0(c.current),o0(c,c.current,_,a),Ne=E,vl(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Ae,c)}catch{}return!0}finally{Nt.p=u,Et.T=s,b0(t,n)}}function A0(t,n,a){n=vi(a,n),n=Mh(t.stateNode,n,2),t=Za(t,n,2),t!==null&&(Cs(t,2),ta(t))}function Pe(t,n,a){if(t.tag===3)A0(t,t,a);else for(;n!==null;){if(n.tag===3){A0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(is===null||!is.has(s))){t=vi(a,t),a=M_(2),s=Za(n,a,2),s!==null&&(E_(a,s,n,t),Cs(s,2),ta(s));break}}n=n.return}}function rd(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new WS;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Qh=!0,u.add(a),t=eM.bind(null,t,n,a),n.then(t,t))}function eM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Te&a)===a&&((sn===4||sn===3&&(Te&62914560)===Te&&300>k()-Qu)&&(Ne&2)===0?Vr(t,0):Zu|=a,Br===Te&&(Br=0)),ta(t)}function R0(t,n){n===0&&(n=Ql()),t=Us(t,n),t!==null&&(Cs(t,n),ta(t))}function nM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),R0(t,a)}function iM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),R0(t,a)}function aM(t,n){return Vt(t,n)}var kr=null,qr=null,od=!1,ac=!1,ld=!1,ss=0;function ta(t){t!==qr&&t.next===null&&(qr===null?kr=qr=t:qr=qr.next=t),ac=!0,od||(od=!0,rM())}function vl(t,n){if(!ld&&ac){ld=!0;do for(var a=!1,s=kr;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var c=0;else{var _=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-zn(42|t)+1)-1,c&=u&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,U0(s,c))}else c=Te,c=ca(s,s===ke?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ia(s,c)||(a=!0,U0(s,c));s=s.next}while(a);ld=!1}}function sM(){C0()}function C0(){ac=od=!1;var t=0;ss!==0&&_M()&&(t=ss);for(var n=k(),a=null,s=kr;s!==null;){var u=s.next,c=w0(s,n);c===0?(s.next=null,a===null?kr=u:a.next=u,u===null&&(qr=a)):(a=s,(t!==0||(c&3)!==0)&&(ac=!0)),s=u}nn!==0&&nn!==5||vl(t),ss!==0&&(ss=0)}function w0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-zn(c),E=1<<_,z=u[_];z===-1?((E&a)===0||(E&s)!==0)&&(u[_]=hf(E,n)):z<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Te,a=ca(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ge(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ia(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ge(s),ot(a)){case 2:case 8:a=xt;break;case 32:a=zt;break;case 268435456:a=le;break;default:a=zt}return s=D0.bind(null,t),a=Vt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ge(s),t.callbackPriority=2,t.callbackNode=null,2}function D0(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ic()&&t.callbackNode!==a)return null;var s=Te;return s=ca(t,t===ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(m0(t,s,n),w0(t,k()),t.callbackNode!=null&&t.callbackNode===a?D0.bind(null,t):null)}function U0(t,n){if(ic())return null;m0(t,n,!0)}function rM(){yM(function(){(Ne&6)!==0?Vt(ft,sM):C0()})}function ud(){if(ss===0){var t=Bs;t===0&&(t=As,As<<=1,(As&261888)===0&&(As=256)),ss=t}return ss}function N0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:tu(t)}function oM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var c=N0((u[Ut]||null).action),_=s.submitter;_&&(n=(n=_[Ut]||null)?N0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var E=new au("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ss!==0){var z=new FormData(u,_);_h(a,{pending:!0,data:z,method:u.method,action:c},null,z)}}else typeof c=="function"&&(E.preventDefault(),z=new FormData(u,_),_h(a,{pending:!0,data:z,method:u.method,action:c},c,z))},currentTarget:u}]})}}for(var cd=0;cd<Pf.length;cd++){var fd=Pf[cd],lM=fd.toLowerCase(),uM=fd[0].toUpperCase()+fd.slice(1);wi(lM,"on"+uM)}wi(ag,"onAnimationEnd"),wi(sg,"onAnimationIteration"),wi(rg,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(vS,"onTransitionRun"),wi(yS,"onTransitionStart"),wi(xS,"onTransitionCancel"),wi(og,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function L0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],z=E.instance,Q=E.currentTarget;if(E=E.listener,z!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=Q;try{c(u)}catch(st){ou(st)}u.currentTarget=null,c=z}else for(_=0;_<s.length;_++){if(E=s[_],z=E.instance,Q=E.currentTarget,E=E.listener,z!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=Q;try{c(u)}catch(st){ou(st)}u.currentTarget=null,c=z}}}}function xe(t,n){var a=n[ae];a===void 0&&(a=n[ae]=new Set);var s=t+"__bubble";a.has(s)||(O0(n,t,2,!1),a.add(s))}function hd(t,n,a){var s=0;n&&(s|=4),O0(a,t,s,n)}var sc="_reactListening"+Math.random().toString(36).slice(2);function dd(t){if(!t[sc]){t[sc]=!0,Fa.forEach(function(a){a!=="selectionchange"&&(cM.has(a)||hd(a,!1,t),hd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[sc]||(n[sc]=!0,hd("selectionchange",!1,n))}}function O0(t,n,a,s){switch(Ev(n)){case 2:var u=nE;break;case 8:u=iE;break;default:u=Ld}a=u.bind(null,n,a,t),u=void 0,!Sf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function pd(t,n,a,s,u){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=s.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=Zt(E),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){s=c=_;continue t}E=E.parentNode}}s=s.return}Om(function(){var Q=c,st=yf(a),mt=[];t:{var W=lg.get(t);if(W!==void 0){var nt=au,Dt=t;switch(t){case"keypress":if(nu(a)===0)break t;case"keydown":case"keyup":nt=jx;break;case"focusin":Dt="focus",nt=bf;break;case"focusout":Dt="blur",nt=bf;break;case"beforeblur":case"afterblur":nt=bf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=zx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=$x;break;case ag:case sg:case rg:nt=Fx;break;case og:nt=eS;break;case"scroll":case"scrollend":nt=Ox;break;case"wheel":nt=iS;break;case"copy":case"cut":case"paste":nt=Gx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Fm;break;case"submit":nt=Kx;break;case"toggle":case"beforetoggle":nt=sS}var qt=(n&4)!==0,fe=!qt&&(t==="scroll"||t==="scrollend"),Z=qt?W!==null?W+"Capture":null:W;qt=[];for(var G=Q,et;G!==null;){var pt=G;if(et=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||et===null||Z===null||(pt=Go(G,Z),pt!=null&&qt.push(xl(G,pt,et))),fe)break;G=G.return}0<qt.length&&(W=new nt(W,Dt,null,a,st),mt.push({event:W,listeners:qt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",nt&&a!==vf&&(Dt=a.relatedTarget||a.fromElement)&&(Zt(Dt)||Dt[$t]))break t;(W||nt)&&(Dt=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,W?(nt=a.relatedTarget||a.toElement,W=Q,nt=nt?Zt(nt):null,nt!==null&&(fe=f(nt),qt=nt.tag,nt!==fe||qt!==5&&qt!==27&&qt!==6)&&(nt=null)):(W=null,nt=Q),W!==nt&&(qt=Bm,pt="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Fm,pt="onPointerLeave",Z="onPointerEnter",G="pointer"),fe=W==null?Dt:Ee(W),et=nt==null?Dt:Ee(nt),Dt=new qt(pt,G+"leave",W,a,st),Dt.target=fe,Dt.relatedTarget=et,pt=null,Zt(st)===Q&&(qt=new qt(Z,G+"enter",nt,a,st),qt.target=et,qt.relatedTarget=fe,pt=qt),fe=pt,qt=W&&nt?I(W,nt,fM):null,W!==null&&P0(mt,Dt,W,qt,!1),nt!==null&&fe!==null&&P0(mt,fe,nt,qt,!0)))}t:{if(W=Q?Ee(Q):window,nt=W.nodeName&&W.nodeName.toLowerCase(),nt==="select"||nt==="input"&&W.type==="file")var Ht=Wm;else if(qm(W))if(jm)Ht=mS;else{Ht=dS;var be=hS}else nt=W.nodeName,!nt||nt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&_f(Q.elementType)&&(Ht=Wm):Ht=pS;if(Ht&&(Ht=Ht(t,Q))){Ym(mt,Ht,a,st);break t}be&&be(t,W,Q)}switch(be=Q?Ee(Q):window,t){case"focusin":(qm(be)||be.contentEditable==="true")&&(yr=be,Nf=Q,Zo=null);break;case"focusout":Zo=Nf=yr=null;break;case"mousedown":Lf=!0;break;case"contextmenu":case"mouseup":case"dragend":Lf=!1,ng(mt,a,st);break;case"selectionchange":if(_S)break;case"keydown":case"keyup":ng(mt,a,st)}var Qt;if(Rf)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else vr?Xm(t,a)&&(ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ee="onCompositionStart");ee&&(Hm&&a.locale!=="ko"&&(vr||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&vr&&(Qt=Pm()):(Ha=st,Mf="value"in Ha?Ha.value:Ha.textContent,vr=!0)),be=rc(Q,ee),0<be.length&&(ee=new Im(ee,t,null,a,st),mt.push({event:ee,listeners:be}),Qt?ee.data=Qt:(Qt=km(a),Qt!==null&&(ee.data=Qt)))),(Qt=oS?lS(t,a):uS(t,a))&&(ee=rc(Q,"onBeforeInput"),0<ee.length&&(be=new Im("onBeforeInput","beforeinput",null,a,st),mt.push({event:be,listeners:ee}),be.data=Qt)),oM(mt,t,Q,a,st)}L0(mt,n)})}function xl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function rc(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Go(t,a),u!=null&&s.unshift(xl(t,u,c)),u=Go(t,n),u!=null&&s.push(xl(t,u,c))),t.tag===3)return s;t=t.return}return[]}function fM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function P0(t,n,a,s,u){for(var c=n._reactName,_=[];a!==null&&a!==s;){var E=a,z=E.alternate,Q=E.stateNode;if(E=E.tag,z!==null&&z===s)break;E!==5&&E!==26&&E!==27||Q===null||(z=Q,u?(Q=Go(a,c),Q!=null&&_.unshift(xl(a,Q,z))):u||(Q=Go(a,c),Q!=null&&_.push(xl(a,Q,z)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var hM=/\r\n?/g,dM=/\u0000|\uFFFD/g;function z0(t){return(typeof t=="string"?t:""+t).replace(hM,`
`).replace(dM,"")}function B0(t,n){return n=z0(n),z0(t)===n}function ze(t,n,a,s,u,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||mr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&mr(t,""+s);else return;break;case"className":$l(t,"class",s);break;case"tabIndex":$l(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":$l(t,a,s);break;case"style":Nm(t,s,c);return;case"data":if(n!=="object"){$l(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=tu(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ze(t,n,"name",u.name,u,null),ze(t,n,"formEncType",u.formEncType,u,null),ze(t,n,"formMethod",u.formMethod,u,null),ze(t,n,"formTarget",u.formTarget,u,null)):(ze(t,n,"encType",u.encType,u,null),ze(t,n,"method",u.method,u,null),ze(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=tu(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=ki);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=tu(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Jl(t,"popover",s);break;case"xlinkActuate":ha(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ha(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ha(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ha(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ha(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ha(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ha(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ha(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ha(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Jl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Nx.get(a)||a,Jl(t,a,s);else return}De=!0}function md(t,n,a,s,u,c){switch(a){case"style":Nm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")mr(t,s);else if(typeof s=="number"||typeof s=="bigint")mr(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ut]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,u);break t}De=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Jl(t,a,s)}return}De=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,c,_,a,null)}}u&&ze(t,n,"srcSet",a.srcSet,a,null),s&&ze(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var E=c=_=u=null,z=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var st=a[s];if(st!=null)switch(s){case"name":u=st;break;case"type":_=st;break;case"checked":z=st;break;case"defaultChecked":Q=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:ze(t,n,s,st,a,null)}}Cm(t,c,E,z,Q,_,u,!1);return;case"select":xe("invalid",t),s=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:ze(t,n,u,E,a,null)}n=c,a=_,t.multiple=!!s,n!=null?pr(t,!!s,n,!1):a!=null&&pr(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:ze(t,n,_,E,a,null)}Dm(t,s,u,c);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(s=a[z],s!=null))switch(z){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:ze(t,n,z,s,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<yl.length;s++)xe(yl[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,Q,s,a,null)}return;default:if(_f(n)){for(st in a)a.hasOwnProperty(st)&&(s=a[st],s!==void 0&&md(t,n,st,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&ze(t,n,E,s,a,null))}var pM={};function mM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,E=null,z=null,Q=null,st=null;for(nt in a){var mt=a[nt];if(a.hasOwnProperty(nt)&&mt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":z=mt;default:s.hasOwnProperty(nt)||ze(t,n,nt,null,s,mt)}}for(var W in s){var nt=s[W];if(mt=a[W],s.hasOwnProperty(W)&&(nt!=null||mt!=null))switch(W){case"type":nt!==mt&&(De=!0),c=nt;break;case"name":nt!==mt&&(De=!0),u=nt;break;case"checked":nt!==mt&&(De=!0),Q=nt;break;case"defaultChecked":nt!==mt&&(De=!0),st=nt;break;case"value":nt!==mt&&(De=!0),_=nt;break;case"defaultValue":nt!==mt&&(De=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==mt&&ze(t,n,W,nt,s,mt)}}mf(t,_,E,z,Q,st,c,u);return;case"select":nt=_=E=W=null;for(c in a)if(z=a[c],a.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":nt=z;default:s.hasOwnProperty(c)||ze(t,n,c,null,s,z)}for(u in s)if(c=s[u],z=a[u],s.hasOwnProperty(u)&&(c!=null||z!=null))switch(u){case"value":c!==z&&(De=!0),W=c;break;case"defaultValue":c!==z&&(De=!0),E=c;break;case"multiple":c!==z&&(De=!0),_=c;default:c!==z&&ze(t,n,u,c,s,z)}n=E,a=_,s=nt,W!=null?pr(t,!!a,W,!1):!!s!=!!a&&(n!=null?pr(t,!!a,n,!0):pr(t,!!a,a?[]:"",!1));return;case"textarea":nt=W=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:ze(t,n,E,null,s,u)}for(_ in s)if(u=s[_],c=a[_],s.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(De=!0),W=u;break;case"defaultValue":u!==c&&(De=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==c&&ze(t,n,_,u,s,c)}wm(t,W,nt);return;case"option":for(var Dt in a)if(W=a[Dt],a.hasOwnProperty(Dt)&&W!=null&&!s.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:ze(t,n,Dt,null,s,W)}for(z in s)if(W=s[z],nt=a[z],s.hasOwnProperty(z)&&W!==nt&&(W!=null||nt!=null))switch(z){case"selected":W!==nt&&(De=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:ze(t,n,z,W,s,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)W=a[qt],a.hasOwnProperty(qt)&&W!=null&&!s.hasOwnProperty(qt)&&ze(t,n,qt,null,s,W);for(Q in s)if(W=s[Q],nt=a[Q],s.hasOwnProperty(Q)&&W!==nt&&(W!=null||nt!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(r(137,n));break;default:ze(t,n,Q,W,s,nt)}return;default:if(_f(n)){for(var fe in a)W=a[fe],a.hasOwnProperty(fe)&&W!==void 0&&!s.hasOwnProperty(fe)&&md(t,n,fe,void 0,s,W);for(st in s)W=s[st],nt=a[st],!s.hasOwnProperty(st)||W===nt||W===void 0&&nt===void 0||md(t,n,st,W,s,nt);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!s.hasOwnProperty(Z)&&ze(t,n,Z,null,s,W);for(mt in s)W=s[mt],nt=a[mt],!s.hasOwnProperty(mt)||W===nt||W==null&&nt==null||ze(t,n,mt,W,s,nt)}function I0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function gM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],c=u.transferSize,_=u.initiatorType,E=u.duration;if(c&&E&&I0(_)){for(_=0,E=u.responseEnd,s+=1;s<a.length;s++){var z=a[s],Q=z.startTime;if(Q>E)break;var st=z.transferSize,mt=z.initiatorType;st&&I0(mt)&&(z=z.responseEnd,_+=st*(z<E?1:(E-Q)/(z-Q)))}if(--s,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var gd=null,_d=null;function Sl(t){return t.nodeType===9?t:t.ownerDocument}function F0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function H0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function G0(t,n,a,s){return a=Sl(a).createElement(t),a[Rt]=s,a[Ut]=n,Ln(a,t,n),Ke(a),a}function vd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yd=null;function _M(){var t=window.event;return t&&t.type==="popstate"?t===yd?!1:(yd=t,!0):(yd=null,!1)}var xd=typeof setTimeout=="function"?setTimeout:void 0,vM=typeof clearTimeout=="function"?clearTimeout:void 0,V0=typeof Promise=="function"?Promise:void 0,X0=typeof requestAnimationFrame=="function"?requestAnimationFrame:xd,yM=typeof queueMicrotask=="function"?queueMicrotask:typeof V0<"u"?function(t){return V0.resolve(null).then(t).catch(xM)}:xd;function xM(t){setTimeout(function(){throw t})}function rs(t){return t==="head"}function k0(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Jr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Cd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Cd(a);for(var c=a.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&Cd(t.ownerDocument.body);a=u}while(a);Jr(n)}function q0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Y0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function W0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Sd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return SM(n,a,t)}function MM(t){return t.documentElement.clientHeight}function EM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function TM(t,n,a,s,u,c,_,E,z){var Q=n.nodeType===9?n:n.ownerDocument;try{var st=Q.startViewTransition({update:function(){var W=Q.defaultView,nt=W.navigation&&W.navigation.transition,Dt=Q.fonts.status;s();var qt=[];if(Dt==="loaded"&&(MM(Q),Q.fonts.status==="loading"&&qt.push(Q.fonts.ready)),Dt=qt.length,t!==null)for(var fe=t.suspenseyImages,Z=0,G=0;G<fe.length;G++){var et=fe[G];if(!et.complete){var pt=et.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<W.innerHeight&&pt.left<W.innerWidth){if(Z+=pv(et),Z>uc){qt.length=Dt;break}et=new Promise(EM.bind(et)),qt.push(et)}}}if(0<qt.length)return W=Promise.race([Promise.all(qt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,W]):W).then(c,c);if(u(),nt)return nt.finished.then(c,c);c()},types:a});Q.__reactViewTransition=st;var mt=[];return st.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),nt=0;nt<W.length;nt++){var Dt=W[nt],qt=Dt.effect,fe=qt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){mt.push(Dt),Dt=qt.getKeyframes();for(var Z=fe=void 0,G=!0,et=0;et<Dt.length;et++){var pt=Dt[et],Ht=pt.width;if(fe===void 0)fe=Ht;else if(fe!==Ht){G=!1;break}if(Ht=pt.height,Z===void 0)Z=Ht;else if(Z!==Ht){G=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}G&&fe!==void 0&&Z!==void 0&&(qt.setKeyframes(Dt),G=getComputedStyle(qt.target,qt.pseudoElement),G.width!==fe||G.height!==Z)&&(G=Dt[0],G.width=fe,G.height=Z,G=Dt[Dt.length-1],G.width=fe,G.height=Z,qt.setKeyframes(Dt))}}_()},function(W){Q.__reactViewTransition===st&&(Q.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&z(W)}finally{s(),u(),_()}}),st.finished.finally(function(){for(var W=0;W<mt.length;W++)mt[W].cancel();Q.__reactViewTransition===st&&(Q.__reactViewTransition=null),E()}),st}catch{return s(),u(),_(),null}}function js(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}js.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:A({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},js.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[u])}return s},js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function j0(t){return{name:t,group:new js("group",t),imagePair:new js("image-pair",t),old:new js("old",t),new:new js("new",t)}}function hi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Q0(c,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(z){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Yr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,bM,t,E,s)}this._eventListeners=c}};function bM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}hi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Q0(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var c=u.cleanup;u=Yr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,AM,t,a,u),s.splice(n,1),c!==null&&c()}};function AM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Yr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Z0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Q0(t,n,a,s){if(t.length===0)return-1;s=Z0(s);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&Z0(c.optionsOrUseCapture)===s)return u}return-1}hi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];s.addEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],s.removeEventListener(c.type,c.attachedListener,Yr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},hi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,K0,t,void 0,void 0)};function K0(t,n){return t.tag===6?!1:(t=S(t),IM(t,n))}hi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Md,n,void 0,void 0);for(var a=n.length-1;0<=a&&!K0(n[a],t);a--);};function Md(t,n){return n.push(t),!1}hi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Sl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,RM,t,void 0,void 0))};function RM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,CM,t,void 0,void 0)};function CM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}hi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,wM,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var s=Oi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Oi[n++]=s}Oi.length=n}};function wM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Oi=[],Ed=!1;function DM(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),Ed||(Ed=!0,FM(function(){Ed=!1;var s=Oi;Oi=[];for(var u=0;u<s.length;u++){var c=s[u];c.observer.unobserve(c.instance)}}))}hi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,UM,t,void 0,void 0),t};function UM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}hi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},hi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Md,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&u===t||z||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||NM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function NM(t,n,a,s,u){var c=Zt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=I(a,c,q),n===null?n=!1:(m(n,!0,P,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=I(s,c,q),n===null?n=!1:(m(n,!0,N,c,s),c=y,L=y=null,n=c!==null)),n):!1}function J0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Md,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),J0(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=S(u),J0(u,a)):S(u).scrollIntoView(t),s+=a?-1:1}};function LM(t,n){return t=S(t),$0(t,n),!1}function $0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function tv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,E=0;E<Oi.length;E++){var z=Oi[E];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(Oi[_++]=z)}Oi.length=_,c.observe(t)}),$0(t,n))}function OM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?DM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Td(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Td(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function PM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function zM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function ev(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function bd(t){return t.data==="$?"||t.data==="$~"}function Ad(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function BM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Rd=null;function nv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function iv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function IM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function FM(t){X0(function(){X0(function(n){return t(n)})})}function av(t,n,a){switch(n=Sl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function sv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&ze(t,n,s,null,pM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ki&&(t.onclick=null),ve(t)}function Cd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var Ti=new Map,rv=new Set;function Ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ba=Nt.d;Nt.d={f:HM,r:GM,D:VM,C:XM,L:kM,m:qM,X:WM,S:YM,M:jM};function HM(){var t=ba.f(),n=tc();return t||n}function GM(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?l_(n):ba.r(t)}var Wr=typeof document>"u"?null:document;function ov(t,n,a){var s=Wr;if(s&&typeof n=="string"&&n){var u=gi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),rv.has(u)||(rv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Ln(n,"link",t),Ke(n),s.head.appendChild(n)))}}function VM(t){ba.D(t),ov("dns-prefetch",t,null)}function XM(t,n){ba.C(t,n),ov("preconnect",t,n)}function kM(t,n,a){ba.L(t,n,a);var s=Wr;if(s&&t&&n){var u='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+gi(a.imageSizes)+'"]')):u+='[href="'+gi(t)+'"]';var c=u;switch(n){case"style":c=jr(t);break;case"script":c=Zr(t)}if(!(Ti.has(c)||(t=A({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(c,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(El(c))||n==="script"&&s.querySelector(Tl(c))))){var _=s.createElement("link");Ln(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){Bn(_)}),Ke(_),s.head.appendChild(_)}}}function qM(t,n){ba.m(t,n);var a=Wr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+gi(s)+'"][href="'+gi(t)+'"]',c=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Zr(t)}if(!Ti.has(c)&&(t=A({rel:"modulepreload",href:t},n),Ti.set(c,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Tl(c)))return}s=a.createElement("link"),Ln(s,"link",t),Ke(s),a.head.appendChild(s)}}}function YM(t,n,a){ba.S(t,n,a);var s=Wr;if(s&&t){var u=Sn(s).hoistableStyles,c=jr(t);n=n||"default";var _=u.get(c);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(El(c)))E.loading=5;else{t=A({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(c))&&wd(t,a);var z=_=s.createElement("link");Ke(z),Ln(z,"link",t),z._p=new Promise(function(Q,st){z.onload=Q,z.onerror=st}),z.addEventListener("load",function(){E.loading|=1}),z.addEventListener("error",function(){E.loading|=2}),E.loading|=4,oc(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(c,_)}}}function WM(t,n){ba.X(t,n);var a=Wr;if(a&&t){var s=Sn(a).hoistableScripts,u=Zr(t),c=s.get(u);c||(c=a.querySelector(Tl(u)),c||(t=A({src:t,async:!0},n),(n=Ti.get(u))&&Dd(t,n),c=a.createElement("script"),Ke(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function jM(t,n){ba.M(t,n);var a=Wr;if(a&&t){var s=Sn(a).hoistableScripts,u=Zr(t),c=s.get(u);c||(c=a.querySelector(Tl(u)),c||(t=A({src:t,async:!0,type:"module"},n),(n=Ti.get(u))&&Dd(t,n),c=a.createElement("script"),Ke(c),Ln(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(u,c))}}function lv(t,n,a,s){var u=(u=O.current)?Ml(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=jr(a.href),n=Sn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=jr(a.href);var c=Sn(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(El(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Ti.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,c)),ZM(u,t,c,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=Sn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function jr(t){return'href="'+gi(t)+'"'}function El(t){return'link[rel="stylesheet"]['+t+"]"}function uv(t){return A({},t,{"data-precedence":t.precedence,precedence:null})}function ZM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=Bn.bind(null,n),Ln(n,"link",a),Ke(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Zr(t){return'[src="'+gi(t)+'"]'}function Tl(t){return"script[async]"+t}function cv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(s)return n.instance=s,Ke(s),s;var u=A({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ke(s),Ln(s,"style",u),oc(s,a.precedence,t),n.instance=s;case"stylesheet":u=jr(a.href);var c=t.querySelector(El(u));if(c)return n.state.loading|=4,n.instance=c,Ke(c),c;s=uv(a),(u=Ti.get(u))&&wd(s,u),c=(t.ownerDocument||t).createElement("link"),Ke(c);var _=c;return _._p=new Promise(function(E,z){_.onload=E,_.onerror=z}),Ln(c,"link",s),n.state.loading|=4,oc(c,a.precedence,t),n.instance=c;case"script":return c=Zr(a.src),(u=t.querySelector(Tl(c)))?(n.instance=u,Ke(u),u):(s=a,(u=Ti.get(c))&&(s=A({},a),Dd(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ke(u),Ln(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,oc(s,a.precedence,t));return n.instance}function oc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,c=u,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function wd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Dd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var lc=null;function fv(t,n,a){if(lc===null){var s=new Map,u=lc=new Map;u.set(a,s)}else u=lc,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Ye]||c[Rt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var E=s.get(_);E?E.push(c):s.set(_,[c])}}return s}function Ud(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function QM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function hv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function dv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function pv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function mv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=pv(n),t.suspenseyImages.push(n)),t=$M.bind(t),n.decode().then(t,t))}function KM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=jr(s.href),c=n.querySelector(El(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=bl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,Ke(c);return}c=n.ownerDocument||n,s=uv(s),(u=Ti.get(u))&&wd(s,u),c=c.createElement("link"),Ke(c);var _=c;_._p=new Promise(function(E,z){_.onload=E,_.onerror=z}),Ln(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=bl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var uc=0;function JM(t,n){return t.stylesheets&&t.count===0&&fc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&fc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&uc===0&&(uc=62500*gM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&fc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>uc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function gv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)fc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function bl(){this.count--,gv(this)}function $M(){this.imgCount--,gv(this)}var cc=null;function fc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,cc=new Map,n.forEach(tE,t),cc=null,bl.call(t))}function tE(t,n){if(!(n.state.loading&4)){var a=cc.get(t);if(a)var s=a.get(null);else{a=new Map,cc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||s,c===s&&a.set(null,u),a.set(_,u),this.count++,s=bl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Qr={$$typeof:Y,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function eE(t,n,a,s,u,c,_,E,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ho(0),this.hiddenUpdates=Ho(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function _v(t,n,a,s,u,c,_,E,z,Q,st,mt){return t=new eE(t,n,a,_,z,Q,st,mt,E),n=1,c===!0&&(n|=24),c=Qn(3,null,null,n),t.current=c,c.stateNode=t,n=Yf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Qf(c),t}function vv(t){return t?(t=Mr,t):Mr}function yv(t,n,a,s,u,c){u=vv(u),s.context===null?s.context=u:s.pendingContext=u,s=ja(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Za(t,s,n),a!==null&&(ti(a,t,n),nl(a,t,n))}function xv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Nd(t,n){xv(t,n),(t=t.alternate)&&xv(t,n)}function Sv(t){if(t.tag===13||t.tag===31){var n=Us(t,67108864);n!==null&&ti(n,t,67108864),Nd(t,67108864)}}function Mv(t){if(t.tag===13||t.tag===31){var n=fi();n=rt(n);var a=Us(t,n);a!==null&&ti(a,t,n),Nd(t,n)}}var Kr=!0;function nE(t,n,a,s){var u=Et.T;Et.T=null;var c=Nt.p;try{Nt.p=2,Ld(t,n,a,s)}finally{Nt.p=c,Et.T=u}}function iE(t,n,a,s){var u=Et.T;Et.T=null;var c=Nt.p;try{Nt.p=8,Ld(t,n,a,s)}finally{Nt.p=c,Et.T=u}}function Ld(t,n,a,s){if(Kr){var u=Od(s);if(u===null)pd(t,n,s,hc,a),Tv(t,s);else if(sE(u,t,n,a,s))s.stopPropagation();else if(Tv(t,s),n&4&&-1<aE.indexOf(t)){for(;u!==null;){var c=$e(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=Xi(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var z=1<<31-zn(_);E.entanglements[1]|=z,_&=~z}ta(c),(Ne&6)===0&&(Ku=k()+500,vl(0))}}break;case 31:case 13:E=Us(c,2),E!==null&&ti(E,c,2),tc(),Nd(c,2)}if(c=Od(s),c===null&&pd(t,n,s,hc,a),c===u)break;u=c}u!==null&&s.stopPropagation()}else pd(t,n,s,null,a)}}function Od(t){return t=yf(t),Pd(t)}var hc=null;function Pd(t){if(hc=null,t=Zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return hc=t,null}function Ev(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ft:return 2;case xt:return 8;case zt:case Ft:return 32;case le:return 268435456;default:return 32}default:return 32}}var zd=!1,os=null,ls=null,us=null,Al=new Map,Rl=new Map,cs=[],aE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Tv(t,n){switch(t){case"focusin":case"focusout":os=null;break;case"dragenter":case"dragleave":ls=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":Al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rl.delete(n.pointerId)}}function Cl(t,n,a,s,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&Sv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function sE(t,n,a,s,u){switch(n){case"focusin":return os=Cl(os,t,n,a,s,u),!0;case"dragenter":return ls=Cl(ls,t,n,a,s,u),!0;case"mouseover":return us=Cl(us,t,n,a,s,u),!0;case"pointerover":var c=u.pointerId;return Al.set(c,Cl(Al.get(c)||null,t,n,a,s,u)),!0;case"gotpointercapture":return c=u.pointerId,Rl.set(c,Cl(Rl.get(c)||null,t,n,a,s,u)),!0}return!1}function bv(t){var n=Zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Mv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Mt(t.priority,function(){Mv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function dc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Od(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);vf=s,a.target.dispatchEvent(s),vf=null}else return n=$e(a),n!==null&&Sv(n),t.blockedOn=a,!1;n.shift()}return!0}function Av(t,n,a){dc(t)&&a.delete(n)}function rE(){zd=!1,os!==null&&dc(os)&&(os=null),ls!==null&&dc(ls)&&(ls=null),us!==null&&dc(us)&&(us=null),Al.forEach(Av),Rl.forEach(Av)}function pc(t,n){t.blockedOn===n&&(t.blockedOn=null,zd||(zd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,rE)))}var mc=null;function Rv(t){mc!==t&&(mc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){mc===t&&(mc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(Pd(s||a)===null)continue;break}var c=$e(a);c!==null&&(t.splice(n,3),n-=3,_h(c,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Jr(t){function n(z){return pc(z,t)}os!==null&&pc(os,t),ls!==null&&pc(ls,t),us!==null&&pc(us,t),Al.forEach(n),Rl.forEach(n);for(var a=0;a<cs.length;a++){var s=cs[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<cs.length&&(a=cs[0],a.blockedOn===null);)bv(a),a.blockedOn===null&&cs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],c=a[s+1],_=u[Ut]||null;if(typeof c=="function")_||Rv(a);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Ut]||null)E=_.formAction;else if(Pd(u)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),Rv(a)}}}function Cv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Bd(t){this._internalRoot=t}gc.prototype.render=Bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=fi();yv(a,s,t,n,null,null)},gc.prototype.unmount=Bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;yv(t.current,2,null,t,null,null),tc(),n[$t]=null}};function gc(t){this._internalRoot=t}gc.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<cs.length&&n!==0&&n<cs[a].priority;a++);cs.splice(a,0,t),a===0&&bv(t)}};var wv=e.version;if(wv!=="19.3.1")throw Error(r(527,wv,"19.3.1"));Nt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var oE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_c.isDisabled&&_c.supportsFiber)try{Ae=_c.inject(oE),Qe=_c}catch{}}return Dl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=v_,c=y_,_=x_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=_v(t,1,!1,null,null,a,s,null,u,c,_,Cv),t[$t]=n.current,dd(t),new Bd(n)},Dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",c=v_,_=y_,E=x_,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=_v(t,1,!0,n,a??null,s,u,z,c,_,E,Cv),n.context=vv(null),a=n.current,s=fi(),s=rt(s),u=ja(s),u.callback=null,Za(a,u,s),a=s,n.current.lanes=a,Cs(n,a),ta(n),t[$t]=n.current,dd(t),new gc(n)},Dl.version="19.3.1",Dl}var Fv;function _E(){if(Fv)return Hd.exports;Fv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Hd.exports=gE(),Hd.exports}var vE=_E();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hm="174",bo={ROTATE:0,DOLLY:1,PAN:2},Eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yE=0,Hv=1,xE=2,Zy=1,SE=2,Ua=3,bs=0,ai=1,ia=2,Ms=0,rr=1,sf=2,Gv=3,Vv=4,ME=5,ar=100,EE=101,TE=102,bE=103,AE=104,RE=200,CE=201,wE=202,DE=203,Mp=204,Ep=205,UE=206,NE=207,LE=208,OE=209,PE=210,zE=211,BE=212,IE=213,FE=214,Tp=0,bp=1,Ap=2,Co=3,Rp=4,Cp=5,wp=6,Dp=7,Qy=0,HE=1,GE=2,Es=0,VE=1,XE=2,kE=3,qE=4,YE=5,WE=6,jE=7,Ky=300,wo=301,Do=302,Up=303,Np=304,cf=306,Lp=1e3,La=1001,Op=1002,mi=1003,ZE=1004,vc=1005,Hi=1006,kd=1007,Ss=1008,za=1009,Jy=1010,$y=1011,ql=1012,dm=1013,ur=1014,sa=1015,Yl=1016,pm=1017,mm=1018,Uo=1020,tx=35902,ex=1021,nx=1022,Gi=1023,ix=1024,ax=1025,Ao=1026,No=1027,gm=1028,_m=1029,sx=1030,vm=1031,ym=1033,Zc=33776,Qc=33777,Kc=33778,Jc=33779,Pp=35840,zp=35841,Bp=35842,Ip=35843,Fp=36196,Hp=37492,Gp=37496,Vp=37808,Xp=37809,kp=37810,qp=37811,Yp=37812,Wp=37813,jp=37814,Zp=37815,Qp=37816,Kp=37817,Jp=37818,$p=37819,tm=37820,em=37821,$c=36492,nm=36494,im=36495,rx=36283,am=36284,sm=36285,rm=36286,QE=3200,KE=3201,JE=0,$E=1,Na="",ii="srgb",Lo="srgb-linear",rf="linear",Fe="srgb",$r=7680,Xv=519,tT=512,eT=513,nT=514,ox=515,iT=516,aT=517,sT=518,rT=519,om=35044,kv="300 es",Oa=2e3,of=2001;class fr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=Math.PI/180,lm=180/Math.PI;function Ts(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Se(o,e,i){return Math.max(e,Math.min(i,o))}function oT(o,e){return(o%e+e)%e}function qd(o,e,i){return(1-i)*o+i*e}function aa(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const lT={DEG2RAD:tf};class re{constructor(e=0,i=0){re.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*l+e.x,this.y=f*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,r,l,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g)}set(e,i,r,l,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],m=r[7],x=r[2],M=r[5],T=r[8],C=l[0],S=l[3],y=l[6],L=l[1],P=l[4],N=l[7],q=l[2],I=l[5],A=l[8];return f[0]=h*C+d*L+p*q,f[3]=h*S+d*P+p*I,f[6]=h*y+d*N+p*A,f[1]=g*C+v*L+m*q,f[4]=g*S+v*P+m*I,f[7]=g*y+v*N+m*A,f[2]=x*C+M*L+T*q,f[5]=x*S+M*P+T*I,f[8]=x*y+M*N+T*A,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+l*f*g-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=v*h-d*g,x=d*p-v*f,M=g*f-h*p,T=i*m+r*x+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=m*C,e[1]=(l*g-v*r)*C,e[2]=(d*r-l*h)*C,e[3]=x*C,e[4]=(v*i-l*p)*C,e[5]=(l*f-d*i)*C,e[6]=M*C,e[7]=(r*p-g*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-l*g,l*p,-l*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Yd.makeScale(e,i)),this}rotate(e){return this.premultiply(Yd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Yd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yd=new de;function lx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function lf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uT(){const o=lf("canvas");return o.style.display="block",o}const qv={};function er(o){o in qv||(qv[o]=!0,console.warn(o))}function cT(o,e,i){return new Promise(function(r,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function fT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Yv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dT(){const o={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(l,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(l.r=Pa(l.r),l.g=Pa(l.g),l.b=Pa(l.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(l.r=Ro(l.r),l.g=Ro(l.g),l.b=Ro(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Na?rf:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,h){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Lo]:{primaries:e,whitePoint:r,transfer:rf,toXYZ:Yv,fromXYZ:Wv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:Fe,toXYZ:Yv,fromXYZ:Wv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),o}const Ue=dT();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ro(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let to;class pT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{to===void 0&&(to=lf("canvas")),to.width=e.width,to.height=e.height;const r=to.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=to}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=lf("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Pa(f[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Pa(i[r]/255)*255):i[r]=Pa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mT=0;class xm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Wd(l[h].image)):f.push(Wd(l[h]))}else f=Wd(l);r.url=f}return i||(e.images[this.uuid]=r),r}}function Wd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?pT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gT=0;class Gn extends fr{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=La,l=La,f=Hi,h=Ss,d=Gi,p=za,g=Gn.DEFAULT_ANISOTROPY,v=Na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=Ts(),this.name="",this.source=new xm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ky)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lp:e.x=e.x-Math.floor(e.x);break;case La:e.x=e.x<0?0:1;break;case Op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lp:e.y=e.y-Math.floor(e.y);break;case La:e.y=e.y<0?0:1;break;case Op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Ky;Gn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,r=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],x=p[1],M=p[5],T=p[9],C=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-C)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+C)<.1&&Math.abs(T+S)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(g+1)/2,N=(M+1)/2,q=(y+1)/2,I=(v+x)/4,A=(m+C)/4,X=(T+S)/4;return P>N&&P>q?P<.01?(r=0,l=.707106781,f=.707106781):(r=Math.sqrt(P),l=I/r,f=A/r):N>q?N<.01?(r=.707106781,l=0,f=.707106781):(l=Math.sqrt(N),r=I/l,f=X/l):q<.01?(r=.707106781,l=.707106781,f=0):(f=Math.sqrt(q),r=A/f,l=X/f),this.set(r,l,f,i),this}let L=Math.sqrt((S-T)*(S-T)+(m-C)*(m-C)+(x-v)*(x-v));return Math.abs(L)<.001&&(L=1),this.x=(S-T)/L,this.y=(m-C)/L,this.z=(x-v)/L,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _T extends fr{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Gn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new xm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends _T{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ux extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=mi,this.minFilter=mi,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vT extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=mi,this.minFilter=mi,this.wrapR=La,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,f,h,d){let p=r[l+0],g=r[l+1],v=r[l+2],m=r[l+3];const x=f[h+0],M=f[h+1],T=f[h+2],C=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=T,e[i+3]=C;return}if(m!==C||p!==x||g!==M||v!==T){let S=1-d;const y=p*x+g*M+v*T+m*C,L=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const q=Math.sqrt(P),I=Math.atan2(q,y*L);S=Math.sin(S*I)/q,d=Math.sin(d*I)/q}const N=d*L;if(p=p*S+x*N,g=g*S+M*N,v=v*S+T*N,m=m*S+C*N,S===1-d){const q=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=q,g*=q,v*=q,m*=q}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,l,f,h){const d=r[l],p=r[l+1],g=r[l+2],v=r[l+3],m=f[h],x=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*m+p*M-g*x,e[i+1]=p*T+v*x+g*m-d*M,e[i+2]=g*T+v*M+d*x-p*m,e[i+3]=v*T-d*m-p*x-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(l/2),m=d(f/2),x=p(r/2),M=p(l/2),T=p(f/2);switch(h){case"XYZ":this._x=x*v*m+g*M*T,this._y=g*M*m-x*v*T,this._z=g*v*T+x*M*m,this._w=g*v*m-x*M*T;break;case"YXZ":this._x=x*v*m+g*M*T,this._y=g*M*m-x*v*T,this._z=g*v*T-x*M*m,this._w=g*v*m+x*M*T;break;case"ZXY":this._x=x*v*m-g*M*T,this._y=g*M*m+x*v*T,this._z=g*v*T+x*M*m,this._w=g*v*m-x*M*T;break;case"ZYX":this._x=x*v*m-g*M*T,this._y=g*M*m+x*v*T,this._z=g*v*T-x*M*m,this._w=g*v*m+x*M*T;break;case"YZX":this._x=x*v*m+g*M*T,this._y=g*M*m+x*v*T,this._z=g*v*T-x*M*m,this._w=g*v*m-x*M*T;break;case"XZY":this._x=x*v*m-g*M*T,this._y=g*M*m-x*v*T,this._z=g*v*T+x*M*m,this._w=g*v*m+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],m=i[10],x=r+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-l)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+g)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-g)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+l*g-f*p,this._y=l*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-l*d,this._w=h*v-r*d-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),m=Math.sin((1-i)*v)/g,x=Math.sin(i*v)/g;return this._w=h*m+this._w*x,this._x=r*m+this._x*x,this._y=l*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,i=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(jv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(jv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*l,this.y=f[1]*i+f[4]*r+f[7]*l,this.z=f[2]*i+f[5]*r+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*l-d*r),v=2*(d*i-f*l),m=2*(f*r-h*i);return this.x=i+p*g+h*m-d*v,this.y=r+p*v+d*g-f*m,this.z=l+p*m+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l,this.y=f[1]*i+f[5]*r+f[9]*l,this.z=f[2]*i+f[6]*r+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return jd.copy(this).projectOnVector(e),this.sub(jd)}reflect(e){return this.sub(jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jd=new J,jv=new Ci;class hr{constructor(e=new J(1/0,1/0,1/0),i=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Pi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Pi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Pi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Pi):Pi.fromBufferAttribute(f,h),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),yc.copy(r.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ul),xc.subVectors(this.max,Ul),eo.subVectors(e.a,Ul),no.subVectors(e.b,Ul),io.subVectors(e.c,Ul),hs.subVectors(no,eo),ds.subVectors(io,no),Zs.subVectors(eo,io);let i=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Zs.z,Zs.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Zs.z,0,-Zs.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Zs.y,Zs.x,0];return!Zd(i,eo,no,io,xc)||(i=[1,0,0,0,1,0,0,0,1],!Zd(i,eo,no,io,xc))?!1:(Sc.crossVectors(hs,ds),i=[Sc.x,Sc.y,Sc.z],Zd(i,eo,no,io,xc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Aa=[new J,new J,new J,new J,new J,new J,new J,new J],Pi=new J,yc=new hr,eo=new J,no=new J,io=new J,hs=new J,ds=new J,Zs=new J,Ul=new J,xc=new J,Sc=new J,Qs=new J;function Zd(o,e,i,r,l){for(let f=0,h=o.length-3;f<=h;f+=3){Qs.fromArray(o,f);const d=l.x*Math.abs(Qs.x)+l.y*Math.abs(Qs.y)+l.z*Math.abs(Qs.z),p=e.dot(Qs),g=i.dot(Qs),v=r.dot(Qs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const yT=new hr,Nl=new J,Qd=new J;class Po{constructor(e=new J,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):yT.setFromPoints(e).getCenter(r);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nl.subVectors(e,this.center);const i=Nl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Nl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nl.copy(e.center).add(Qd)),this.expandByPoint(Nl.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ra=new J,Kd=new J,Mc=new J,ps=new J,Jd=new J,Ec=new J,$d=new J;class Sm{constructor(e=new J,i=new J(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,i),Ra.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Kd.copy(e).add(i).multiplyScalar(.5),Mc.copy(i).sub(e).normalize(),ps.copy(this.origin).sub(Kd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Mc),d=ps.dot(this.direction),p=-ps.dot(Mc),g=ps.lengthSq(),v=Math.abs(1-h*h);let m,x,M,T;if(v>0)if(m=h*p-d,x=h*d-p,T=f*v,m>=0)if(x>=-T)if(x<=T){const C=1/v;m*=C,x*=C,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+g}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;else x<=-T?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g):x<=T?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+g):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+g);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Kd).addScaledVector(Mc,x),M}intersectSphere(e,i){Ra.subVectors(e.center,this.origin);const r=Ra.dot(this.direction),l=Ra.dot(Ra)-r*r,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),r>h||f>l||((f>r||isNaN(r))&&(r=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,i,r,l,f){Jd.subVectors(i,e),Ec.subVectors(r,e),$d.crossVectors(Jd,Ec);let h=this.direction.dot($d),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ps.subVectors(this.origin,e);const p=d*this.direction.dot(Ec.crossVectors(ps,Ec));if(p<0)return null;const g=d*this.direction.dot(Jd.cross(ps));if(g<0||p+g>h)return null;const v=-d*ps.dot($d);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,i,r,l,f,h,d,p,g,v,m,x,M,T,C,S){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,f,h,d,p,g,v,m,x,M,T,C,S)}set(e,i,r,l,f,h,d,p,g,v,m,x,M,T,C,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=m,y[14]=x,y[3]=M,y[7]=T,y[11]=C,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/ao.setFromMatrixColumn(e,0).length(),f=1/ao.setFromMatrixColumn(e,1).length(),h=1/ao.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*m,T=d*v,C=d*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+T*g,i[5]=x-C*g,i[9]=-d*p,i[2]=C-x*g,i[6]=T+M*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*m,T=g*v,C=g*m;i[0]=x+C*d,i[4]=T*d-M,i[8]=h*g,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=C+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*m,T=g*v,C=g*m;i[0]=x-C*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=C-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*m,T=d*v,C=d*m;i[0]=p*v,i[4]=T*g-M,i[8]=x*g+C,i[1]=p*m,i[5]=C*g+x,i[9]=M*g-T,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*g,T=d*p,C=d*g;i[0]=p*v,i[4]=C-x*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*m+T,i[10]=x-C*m}else if(e.order==="XZY"){const x=h*p,M=h*g,T=d*p,C=d*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=x*m+C,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=C*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xT,e,ST)}lookAt(e,i,r){const l=this.elements;return di.subVectors(e,i),di.lengthSq()===0&&(di.z=1),di.normalize(),ms.crossVectors(r,di),ms.lengthSq()===0&&(Math.abs(r.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),ms.crossVectors(r,di)),ms.normalize(),Tc.crossVectors(di,ms),l[0]=ms.x,l[4]=Tc.x,l[8]=di.x,l[1]=ms.y,l[5]=Tc.y,l[9]=di.y,l[2]=ms.z,l[6]=Tc.z,l[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],m=r[5],x=r[9],M=r[13],T=r[2],C=r[6],S=r[10],y=r[14],L=r[3],P=r[7],N=r[11],q=r[15],I=l[0],A=l[4],X=l[8],U=l[12],w=l[1],H=l[5],lt=l[9],it=l[13],dt=l[2],Y=l[6],B=l[10],$=l[14],V=l[3],ht=l[7],gt=l[11],At=l[15];return f[0]=h*I+d*w+p*dt+g*V,f[4]=h*A+d*H+p*Y+g*ht,f[8]=h*X+d*lt+p*B+g*gt,f[12]=h*U+d*it+p*$+g*At,f[1]=v*I+m*w+x*dt+M*V,f[5]=v*A+m*H+x*Y+M*ht,f[9]=v*X+m*lt+x*B+M*gt,f[13]=v*U+m*it+x*$+M*At,f[2]=T*I+C*w+S*dt+y*V,f[6]=T*A+C*H+S*Y+y*ht,f[10]=T*X+C*lt+S*B+y*gt,f[14]=T*U+C*it+S*$+y*At,f[3]=L*I+P*w+N*dt+q*V,f[7]=L*A+P*H+N*Y+q*ht,f[11]=L*X+P*lt+N*B+q*gt,f[15]=L*U+P*it+N*$+q*At,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],m=e[6],x=e[10],M=e[14],T=e[3],C=e[7],S=e[11],y=e[15];return T*(+f*p*m-l*g*m-f*d*x+r*g*x+l*d*M-r*p*M)+C*(+i*p*M-i*g*x+f*h*x-l*h*M+l*g*v-f*p*v)+S*(+i*g*m-i*d*M-f*h*m+r*h*M+f*d*v-r*g*v)+y*(-l*d*v-i*p*m+i*d*x+l*h*m-r*h*x+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],m=e[9],x=e[10],M=e[11],T=e[12],C=e[13],S=e[14],y=e[15],L=m*S*g-C*x*g+C*p*M-d*S*M-m*p*y+d*x*y,P=T*x*g-v*S*g-T*p*M+h*S*M+v*p*y-h*x*y,N=v*C*g-T*m*g+T*d*M-h*C*M-v*d*y+h*m*y,q=T*m*p-v*C*p-T*d*x+h*C*x+v*d*S-h*m*S,I=i*L+r*P+l*N+f*q;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/I;return e[0]=L*A,e[1]=(C*x*f-m*S*f-C*l*M+r*S*M+m*l*y-r*x*y)*A,e[2]=(d*S*f-C*p*f+C*l*g-r*S*g-d*l*y+r*p*y)*A,e[3]=(m*p*f-d*x*f-m*l*g+r*x*g+d*l*M-r*p*M)*A,e[4]=P*A,e[5]=(v*S*f-T*x*f+T*l*M-i*S*M-v*l*y+i*x*y)*A,e[6]=(T*p*f-h*S*f-T*l*g+i*S*g+h*l*y-i*p*y)*A,e[7]=(h*x*f-v*p*f+v*l*g-i*x*g-h*l*M+i*p*M)*A,e[8]=N*A,e[9]=(T*m*f-v*C*f-T*r*M+i*C*M+v*r*y-i*m*y)*A,e[10]=(h*C*f-T*d*f+T*r*g-i*C*g-h*r*y+i*d*y)*A,e[11]=(v*d*f-h*m*f-v*r*g+i*m*g+h*r*M-i*d*M)*A,e[12]=q*A,e[13]=(v*C*l-T*m*l+T*r*x-i*C*x-v*r*S+i*m*S)*A,e[14]=(T*d*l-h*C*l-T*r*p+i*C*p+h*r*S-i*d*S)*A,e[15]=(h*m*l-v*d*l+v*r*p-i*m*p-h*r*x+i*d*x)*A,this}scale(e){const i=this.elements,r=e.x,l=e.y,f=e.z;return i[0]*=r,i[4]*=l,i[8]*=f,i[1]*=r,i[5]*=l,i[9]*=f,i[2]*=r,i[6]*=l,i[10]*=f,i[3]*=r,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-l*p,g*p+l*d,0,g*d+l*p,v*d+r,v*p-l*h,0,g*p-l*d,v*p+l*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,f,h){return this.set(1,r,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,m=d+d,x=f*g,M=f*v,T=f*m,C=h*v,S=h*m,y=d*m,L=p*g,P=p*v,N=p*m,q=r.x,I=r.y,A=r.z;return l[0]=(1-(C+y))*q,l[1]=(M+N)*q,l[2]=(T-P)*q,l[3]=0,l[4]=(M-N)*I,l[5]=(1-(x+y))*I,l[6]=(S+L)*I,l[7]=0,l[8]=(T+P)*A,l[9]=(S-L)*A,l[10]=(1-(x+C))*A,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let f=ao.set(l[0],l[1],l[2]).length();const h=ao.set(l[4],l[5],l[6]).length(),d=ao.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],zi.copy(this);const g=1/f,v=1/h,m=1/d;return zi.elements[0]*=g,zi.elements[1]*=g,zi.elements[2]*=g,zi.elements[4]*=v,zi.elements[5]*=v,zi.elements[6]*=v,zi.elements[8]*=m,zi.elements[9]*=m,zi.elements[10]*=m,i.setFromRotationMatrix(zi),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,l,f,h,d=Oa){const p=this.elements,g=2*f/(i-e),v=2*f/(r-l),m=(i+e)/(i-e),x=(r+l)/(r-l);let M,T;if(d===Oa)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===of)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,f,h,d=Oa){const p=this.elements,g=1/(i-e),v=1/(r-l),m=1/(h-f),x=(i+e)*g,M=(r+l)*v;let T,C;if(d===Oa)T=(h+f)*m,C=-2*m;else if(d===of)T=f*m,C=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=C,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const ao=new J,zi=new qe,xT=new J(0,0,0),ST=new J(1,1,1),ms=new J,Tc=new J,di=new J,Zv=new qe,Qv=new Ci;class Ba{constructor(e=0,i=0,r=0,l=Ba.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],g=l[5],v=l[9],m=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Se(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Zv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Qv.setFromEuler(this),this.setFromQuaternion(Qv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ba.DEFAULT_ORDER="XYZ";class cx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MT=0;const Kv=new J,so=new Ci,Ca=new qe,bc=new J,Ll=new J,ET=new J,TT=new Ci,Jv=new J(1,0,0),$v=new J(0,1,0),ty=new J(0,0,1),ey={type:"added"},bT={type:"removed"},ro={type:"childadded",child:null},tp={type:"childremoved",child:null};class jn extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const e=new J,i=new Ba,r=new Ci,l=new J(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new qe},normalMatrix:{value:new de}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return so.setFromAxisAngle(e,i),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,i){return so.setFromAxisAngle(e,i),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Jv,e)}rotateY(e){return this.rotateOnAxis($v,e)}rotateZ(e){return this.rotateOnAxis(ty,e)}translateOnAxis(e,i){return Kv.copy(e).applyQuaternion(this.quaternion),this.position.add(Kv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Jv,e)}translateY(e){return this.translateOnAxis($v,e)}translateZ(e){return this.translateOnAxis(ty,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?bc.copy(e):bc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Ll,bc,this.up):Ca.lookAt(bc,Ll,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),so.setFromRotationMatrix(Ca),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ey),ro.child=e,this.dispatchEvent(ro),ro.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(bT),tp.child=e,this.dispatchEvent(tp),tp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ey),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,e,ET),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,TT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}jn.DEFAULT_UP=new J(0,1,0);jn.DEFAULT_MATRIX_AUTO_UPDATE=!0;jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new J,wa=new J,ep=new J,Da=new J,oo=new J,lo=new J,ny=new J,np=new J,ip=new J,ap=new J,sp=new on,rp=new on,op=new on;class Ri{constructor(e=new J,i=new J,r=new J){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Bi.subVectors(e,i),l.cross(Bi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,r,l,f){Bi.subVectors(l,i),wa.subVectors(r,i),ep.subVectors(e,i);const h=Bi.dot(Bi),d=Bi.dot(wa),p=Bi.dot(ep),g=wa.dot(wa),v=wa.dot(ep),m=h*g-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(g*p-d*v)*x,T=(h*v-d*p)*x;return f.set(1-M-T,T,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(e,i,r,l,f,h,d,p){return this.getBarycoord(e,i,r,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Da.x),p.addScaledVector(h,Da.y),p.addScaledVector(d,Da.z),p)}static getInterpolatedAttribute(e,i,r,l,f,h){return sp.setScalar(0),rp.setScalar(0),op.setScalar(0),sp.fromBufferAttribute(e,i),rp.fromBufferAttribute(e,r),op.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(sp,f.x),h.addScaledVector(rp,f.y),h.addScaledVector(op,f.z),h}static isFrontFacing(e,i,r,l){return Bi.subVectors(r,i),wa.subVectors(e,i),Bi.cross(wa).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Bi.cross(wa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ri.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,f){return Ri.getInterpolation(e,this.a,this.b,this.c,i,r,l,f)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,f=this.c;let h,d;oo.subVectors(l,r),lo.subVectors(f,r),np.subVectors(e,r);const p=oo.dot(np),g=lo.dot(np);if(p<=0&&g<=0)return i.copy(r);ip.subVectors(e,l);const v=oo.dot(ip),m=lo.dot(ip);if(v>=0&&m<=v)return i.copy(l);const x=p*m-v*g;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(oo,h);ap.subVectors(e,f);const M=oo.dot(ap),T=lo.dot(ap);if(T>=0&&M<=T)return i.copy(f);const C=M*g-p*T;if(C<=0&&g>=0&&T<=0)return d=g/(g-T),i.copy(r).addScaledVector(lo,d);const S=v*T-M*m;if(S<=0&&m-v>=0&&M-T>=0)return ny.subVectors(f,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(ny,d);const y=1/(S+C+x);return h=C*y,d=x*y,i.copy(r).addScaledVector(oo,h).addScaledVector(lo,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function lp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class oe{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=Ue.workingColorSpace){if(e=oT(e,1),i=Se(i,0,1),r=Se(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=lp(h,f,e+1/3),this.g=lp(h,f,e),this.b=lp(h,f,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=ii){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ii){const r=fx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Ue.fromWorkingColorSpace(Hn.copy(this),e),Math.round(Se(Hn.r*255,0,255))*65536+Math.round(Se(Hn.g*255,0,255))*256+Math.round(Se(Hn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Hn.copy(this),i);const r=Hn.r,l=Hn.g,f=Hn.b,h=Math.max(r,l,f),d=Math.min(r,l,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const m=h-d;switch(g=v<=.5?m/(h+d):m/(2-h-d),h){case r:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-r)/m+2;break;case f:p=(r-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=ii){Ue.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,r=Hn.g,l=Hn.b;return e!==ii?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+i,gs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(gs),e.getHSL(Ac);const r=qd(gs.h,Ac.h,i),l=qd(gs.s,Ac.s,i),f=qd(gs.l,Ac.l,i);return this.setHSL(r,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*l,this.g=f[1]*i+f[4]*r+f[7]*l,this.b=f[2]*i+f[5]*r+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new oe;oe.NAMES=fx;let AT=0;class zo extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=rr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mp,this.blendDst=Ep,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(r.blending=this.blending),this.side!==bs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Mp&&(r.blendSrc=this.blendSrc),this.blendDst!==Ep&&(r.blendDst=this.blendDst),this.blendEquation!==ar&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(r.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let f=0;f!==l;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hx extends zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ba,this.combine=Qy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new J,Rc=new re;let RT=0;class Zn{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=om,this.updateRanges=[],this.gpuType=sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Rc.fromBufferAttribute(this,i),Rc.applyMatrix3(e),this.setXY(i,Rc.x,Rc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=aa(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=He(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=aa(i,this.array)),i}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=aa(i,this.array)),i}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=aa(i,this.array)),i}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=aa(i,this.array)),i}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array),f=He(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==om&&(e.usage=this.usage),e}}class dx extends Zn{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class px extends Zn{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class or extends Zn{constructor(e,i,r){super(new Float32Array(e),i,r)}}let CT=0;const bi=new qe,up=new jn,uo=new J,pi=new hr,Ol=new hr,bn=new J;class oa extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lx(e)?px:dx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new or(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const f=i[r];pi.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];Ol.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(pi.min,Ol.min),pi.expandByPoint(bn),bn.addVectors(pi.max,Ol.max),pi.expandByPoint(bn)):(pi.expandByPoint(Ol.min),pi.expandByPoint(Ol.max))}pi.getCenter(r);let l=0;for(let f=0,h=e.count;f<h;f++)bn.fromBufferAttribute(e,f),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)bn.fromBufferAttribute(d,g),p&&(uo.fromBufferAttribute(e,g),bn.add(uo)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let X=0;X<r.count;X++)d[X]=new J,p[X]=new J;const g=new J,v=new J,m=new J,x=new re,M=new re,T=new re,C=new J,S=new J;function y(X,U,w){g.fromBufferAttribute(r,X),v.fromBufferAttribute(r,U),m.fromBufferAttribute(r,w),x.fromBufferAttribute(f,X),M.fromBufferAttribute(f,U),T.fromBufferAttribute(f,w),v.sub(g),m.sub(g),M.sub(x),T.sub(x);const H=1/(M.x*T.y-T.x*M.y);isFinite(H)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(H),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(H),d[X].add(C),d[U].add(C),d[w].add(C),p[X].add(S),p[U].add(S),p[w].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let X=0,U=L.length;X<U;++X){const w=L[X],H=w.start,lt=w.count;for(let it=H,dt=H+lt;it<dt;it+=3)y(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const P=new J,N=new J,q=new J,I=new J;function A(X){q.fromBufferAttribute(l,X),I.copy(q);const U=d[X];P.copy(U),P.sub(q.multiplyScalar(q.dot(U))).normalize(),N.crossVectors(I,U);const H=N.dot(p[X])<0?-1:1;h.setXYZW(X,P.x,P.y,P.z,H)}for(let X=0,U=L.length;X<U;++X){const w=L[X],H=w.start,lt=w.count;for(let it=H,dt=H+lt;it<dt;it+=3)A(e.getX(it+0)),A(e.getX(it+1)),A(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Zn(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const l=new J,f=new J,h=new J,d=new J,p=new J,g=new J,v=new J,m=new J;if(e)for(let x=0,M=e.count;x<M;x+=3){const T=e.getX(x+0),C=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,S),d.add(v),p.add(v),g.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,m=d.normalized,x=new g.constructor(p.length*v);let M=0,T=0;for(let C=0,S=p.length;C<S;C++){d.isInterleavedBufferAttribute?M=p[C]*d.data.stride+d.offset:M=p[C]*v;for(let y=0;y<v;y++)x[T++]=g[M++]}return new Zn(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new oa,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,m=g.length;v<m;v++){const x=g[v],M=e(x,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,x=g.length;m<x;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const m=h[g];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const iy=new qe,Ks=new Sm,Cc=new Po,ay=new J,wc=new J,Dc=new J,Uc=new J,cp=new J,Nc=new J,sy=new J,Lc=new J;class Vi extends jn{constructor(e=new oa,i=new hx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Nc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],m=f[p];v!==0&&(cp.fromBufferAttribute(m,e),h?Nc.addScaledVector(cp,v):Nc.addScaledVector(cp.sub(i),v))}i.add(Nc)}return i}raycast(e,i){const r=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cc.copy(r.boundingSphere),Cc.applyMatrix4(f),Ks.copy(e.ray).recast(e.near),!(Cc.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Cc,ay)===null||Ks.origin.distanceToSquared(ay)>(e.far-e.near)**2))&&(iy.copy(f).invert(),Ks.copy(e.ray).applyMatrix4(iy),!(r.boundingBox!==null&&Ks.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Ks)))}_computeIntersections(e,i,r){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=x.length;T<C;T++){const S=x[T],y=h[S.materialIndex],L=Math.max(S.start,M.start),P=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let N=L,q=P;N<q;N+=3){const I=d.getX(N),A=d.getX(N+1),X=d.getX(N+2);l=Oc(this,y,e,r,g,v,m,I,A,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let S=T,y=C;S<y;S+=3){const L=d.getX(S),P=d.getX(S+1),N=d.getX(S+2);l=Oc(this,h,e,r,g,v,m,L,P,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,C=x.length;T<C;T++){const S=x[T],y=h[S.materialIndex],L=Math.max(S.start,M.start),P=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let N=L,q=P;N<q;N+=3){const I=N,A=N+1,X=N+2;l=Oc(this,y,e,r,g,v,m,I,A,X),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let S=T,y=C;S<y;S+=3){const L=S,P=S+1,N=S+2;l=Oc(this,h,e,r,g,v,m,L,P,N),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function wT(o,e,i,r,l,f,h,d){let p;if(e.side===ai?p=r.intersectTriangle(h,f,l,!0,d):p=r.intersectTriangle(l,f,h,e.side===bs,d),p===null)return null;Lc.copy(d),Lc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Lc);return g<i.near||g>i.far?null:{distance:g,point:Lc.clone(),object:o}}function Oc(o,e,i,r,l,f,h,d,p,g){o.getVertexPosition(d,wc),o.getVertexPosition(p,Dc),o.getVertexPosition(g,Uc);const v=wT(o,e,i,r,wc,Dc,Uc,sy);if(v){const m=new J;Ri.getBarycoord(sy,wc,Dc,Uc,m),l&&(v.uv=Ri.getInterpolatedAttribute(l,d,p,g,m,new re)),f&&(v.uv1=Ri.getInterpolatedAttribute(f,d,p,g,m,new re)),h&&(v.normal=Ri.getInterpolatedAttribute(h,d,p,g,m,new J),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new J,materialIndex:0};Ri.getNormal(wc,Dc,Uc,x.normal),v.face=x,v.barycoord=m}return v}class Wl extends oa{constructor(e=1,i=1,r=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],m=[];let x=0,M=0;T("z","y","x",-1,-1,r,i,e,h,f,0),T("z","y","x",1,-1,r,i,-e,h,f,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,f,4),T("x","y","z",-1,-1,e,i,-r,l,f,5),this.setIndex(p),this.setAttribute("position",new or(g,3)),this.setAttribute("normal",new or(v,3)),this.setAttribute("uv",new or(m,2));function T(C,S,y,L,P,N,q,I,A,X,U){const w=N/A,H=q/X,lt=N/2,it=q/2,dt=I/2,Y=A+1,B=X+1;let $=0,V=0;const ht=new J;for(let gt=0;gt<B;gt++){const At=gt*H-it;for(let kt=0;kt<Y;kt++){const Jt=kt*w-lt;ht[C]=Jt*L,ht[S]=At*P,ht[y]=dt,g.push(ht.x,ht.y,ht.z),ht[C]=0,ht[S]=0,ht[y]=I>0?1:-1,v.push(ht.x,ht.y,ht.z),m.push(kt/A),m.push(1-gt/X),$+=1}}for(let gt=0;gt<X;gt++)for(let At=0;At<A;At++){const kt=x+At+Y*gt,Jt=x+At+Y*(gt+1),D=x+(At+1)+Y*(gt+1),j=x+(At+1)+Y*gt;p.push(kt,Jt,j),p.push(Jt,D,j),V+=6}d.addGroup(M,V,U),M+=V,x+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Oo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const r=Oo(o[i]);for(const l in r)e[l]=r[l]}return e}function DT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function mx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const UT={clone:Oo,merge:Wn};var NT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ra extends zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NT,this.fragmentShader=LT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=DT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class gx extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Oa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new J,ry=new re,oy=new re;class Ai extends gx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=lm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lm*2*Math.atan(Math.tan(tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,i){return this.getViewBounds(e,ry,oy),i.subVectors(oy,ry)}setViewOffset(e,i,r,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(tf*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*r/g,l*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const co=-90,fo=1;class OT extends jn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ai(co,fo,e,i);l.layers=this.layers,this.add(l);const f=new Ai(co,fo,e,i);f.layers=this.layers,this.add(f);const h=new Ai(co,fo,e,i);h.layers=this.layers,this.add(h);const d=new Ai(co,fo,e,i);d.layers=this.layers,this.add(d);const p=new Ai(co,fo,e,i);p.layers=this.layers,this.add(p);const g=new Ai(co,fo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Oa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===of)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,f),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,g),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(m,x,M),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class _x extends Gn{constructor(e,i,r,l,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:wo,super(e,i,r,l,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class PT extends cr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new _x(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Hi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Wl(5,5,5),f=new ra({name:"CubemapFromEquirect",uniforms:Oo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:Ms});f.uniforms.tEquirect.value=i;const h=new Vi(l,f),d=i.minFilter;return i.minFilter===Ss&&(i.minFilter=Hi),new OT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(f)}}class Xl extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zT={type:"move"};class fp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const S=i.getJointPose(C,r),y=this._getHandJoint(g,C);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,T=.005;g.inputState.pinching&&x>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(zT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Xl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class BT extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ba,this.environmentIntensity=1,this.environmentRotation=new Ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class IT{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=om,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new J;class uf{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix4(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyNormalMatrix(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.transformDirection(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=aa(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=He(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=aa(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=aa(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=aa(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=aa(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),r=He(r,this.array),l=He(l,this.array),f=He(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Zn(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new uf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class vx extends zo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ho;const Pl=new J,po=new J,mo=new J,go=new re,zl=new re,yx=new qe,Pc=new J,Bl=new J,zc=new J,ly=new re,hp=new re,uy=new re;class FT extends jn{constructor(e=new vx){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new oa;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new IT(i,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new uf(r,3,0,!1)),ho.setAttribute("uv",new uf(r,2,3,!1))}this.geometry=ho,this.material=e,this.center=new re(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),yx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);const r=this.material.rotation;let l,f;r!==0&&(f=Math.cos(r),l=Math.sin(r));const h=this.center;Bc(Pc.set(-.5,-.5,0),mo,h,po,l,f),Bc(Bl.set(.5,-.5,0),mo,h,po,l,f),Bc(zc.set(.5,.5,0),mo,h,po,l,f),ly.set(0,0),hp.set(1,0),uy.set(1,1);let d=e.ray.intersectTriangle(Pc,Bl,zc,!1,Pl);if(d===null&&(Bc(Bl.set(-.5,.5,0),mo,h,po,l,f),hp.set(0,1),d=e.ray.intersectTriangle(Pc,zc,Bl,!1,Pl),d===null))return;const p=e.ray.origin.distanceTo(Pl);p<e.near||p>e.far||i.push({distance:p,point:Pl.clone(),uv:Ri.getInterpolation(Pl,Pc,Bl,zc,ly,hp,uy,new re),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Bc(o,e,i,r,l,f){go.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(zl.x=f*go.x-l*go.y,zl.y=l*go.x+f*go.y):zl.copy(go),o.copy(e),o.x+=zl.x,o.y+=zl.y,o.applyMatrix4(yx)}class HT extends Gn{constructor(e=null,i=1,r=1,l,f,h,d,p,g=mi,v=mi,m,x){super(null,h,d,p,g,v,l,f,m,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ea extends Zn{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _o=new qe,cy=new qe,Ic=[],fy=new hr,GT=new qe,Il=new Vi,Fl=new Po;class VT extends Vi{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,GT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,_o),fy.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(fy)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,_o),Fl.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Fl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,f=r.length+1,h=e*f+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(Il.geometry=this.geometry,Il.material=this.material,Il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(r),e.ray.intersectsSphere(Fl)!==!1))for(let f=0;f<l;f++){this.getMatrixAt(f,_o),cy.multiplyMatrices(r,_o),Il.matrixWorld=cy,Il.raycast(e,Ic);for(let h=0,d=Ic.length;h<d;h++){const p=Ic[h];p.instanceId=f,p.object=this,i.push(p)}Ic.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new HT(new Float32Array(l*this.count),l,this.count,gm,sa));const f=this.morphTexture.source.data.data;let h=0;for(let g=0;g<r.length;g++)h+=r[g];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*e;f[p]=d,f.set(r,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const dp=new J,XT=new J,kT=new de;class xs{constructor(e=new J(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=dp.subVectors(r,i).cross(XT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(dp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||kT.getNormalMatrix(e),l=this.coplanarPoint(dp).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Js=new Po,Fc=new J;class xx{constructor(e=new xs,i=new xs,r=new xs,l=new xs,f=new xs,h=new xs){this.planes=[e,i,r,l,f,h]}set(e,i,r,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Oa){const r=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],g=l[4],v=l[5],m=l[6],x=l[7],M=l[8],T=l[9],C=l[10],S=l[11],y=l[12],L=l[13],P=l[14],N=l[15];if(r[0].setComponents(p-f,x-g,S-M,N-y).normalize(),r[1].setComponents(p+f,x+g,S+M,N+y).normalize(),r[2].setComponents(p+h,x+v,S+T,N+L).normalize(),r[3].setComponents(p-h,x-v,S-T,N-L).normalize(),r[4].setComponents(p-d,x-m,S-C,N-P).normalize(),i===Oa)r[5].setComponents(p+d,x+m,S+C,N+P).normalize();else if(i===of)r[5].setComponents(d,m,C,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Fc.x=l.normal.x>0?e.max.x:e.min.x,Fc.y=l.normal.y>0?e.max.y:e.min.y,Fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qT extends zo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hy=new qe,um=new Sm,Hc=new Po,Gc=new J;class YT extends jn{constructor(e=new oa,i=new qT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,f=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Hc.copy(r.boundingSphere),Hc.applyMatrix4(l),Hc.radius+=f,e.ray.intersectsSphere(Hc)===!1)return;hy.copy(l).invert(),um.copy(e.ray).applyMatrix4(hy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=r.index,m=r.attributes.position;if(g!==null){const x=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let T=x,C=M;T<C;T++){const S=g.getX(T);Gc.fromBufferAttribute(m,S),dy(Gc,S,p,l,e,i,this)}}else{const x=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let T=x,C=M;T<C;T++)Gc.fromBufferAttribute(m,T),dy(Gc,T,p,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function dy(o,e,i,r,l,f,h){const d=um.distanceSqToPoint(o);if(d<i){const p=new J;um.closestPointToPoint(o,p),p.applyMatrix4(r);const g=l.ray.origin.distanceTo(p);if(g<l.near||g>l.far)return;f.push({distance:g,distanceToRay:Math.sqrt(d),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Sx extends Gn{constructor(e,i,r,l,f,h,d,p,g){super(e,i,r,l,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mx extends Gn{constructor(e,i,r,l,f,h,d,p,g,v=Ao){if(v!==Ao&&v!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===Ao&&(r=ur),r===void 0&&v===No&&(r=Uo),super(null,l,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:mi,this.minFilter=p!==void 0?p:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class jl extends oa{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),g=d+1,v=p+1,m=e/d,x=i/p,M=[],T=[],C=[],S=[];for(let y=0;y<v;y++){const L=y*x-h;for(let P=0;P<g;P++){const N=P*m-f;T.push(N,-L,0),C.push(0,0,1),S.push(P/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let L=0;L<d;L++){const P=L+g*y,N=L+g*(y+1),q=L+1+g*(y+1),I=L+1+g*y;M.push(P,N,I),M.push(N,q,I)}this.setIndex(M),this.setAttribute("position",new or(T,3)),this.setAttribute("normal",new or(C,3)),this.setAttribute("uv",new or(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.width,e.height,e.widthSegments,e.heightSegments)}}class WT extends zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jT extends zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ZT extends gx{constructor(e=-1,i=1,r=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class QT extends Ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class py{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Se(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class KT extends fr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function my(o,e,i,r){const l=JT(r);switch(i){case ex:return o*e;case ix:return o*e;case ax:return o*e*2;case gm:return o*e/l.components*l.byteLength;case _m:return o*e/l.components*l.byteLength;case sx:return o*e*2/l.components*l.byteLength;case vm:return o*e*2/l.components*l.byteLength;case nx:return o*e*3/l.components*l.byteLength;case Gi:return o*e*4/l.components*l.byteLength;case ym:return o*e*4/l.components*l.byteLength;case Zc:case Qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Kc:case Jc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case Pp:case Bp:return Math.max(o,8)*Math.max(e,8)/2;case Fp:case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case $p:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case em:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case $c:case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16;case rx:case am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case sm:case rm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function JT(o){switch(o){case za:case Jy:return{byteLength:1,components:1};case ql:case $y:case Yl:return{byteLength:2,components:1};case pm:case mm:return{byteLength:2,components:4};case ur:case dm:case sa:return{byteLength:4,components:1};case tx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ex(){let o=null,e=!1,i=null,r=null;function l(f,h){i(f,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function $T(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,m=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,d),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<m.length;M++){const T=m[x],C=m[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++x,m[x]=C)}m.length=x+1;for(let M=0,T=m.length;M<T;M++){const C=m[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:l,remove:f,update:h}}var tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ab=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,db=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Eb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Db="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ub=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ob=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ib=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Yb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$b=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,B1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,I1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,j1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,oA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_A=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,SA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,MA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,TA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,CA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,UA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,NA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:tb,alphahash_pars_fragment:eb,alphamap_fragment:nb,alphamap_pars_fragment:ib,alphatest_fragment:ab,alphatest_pars_fragment:sb,aomap_fragment:rb,aomap_pars_fragment:ob,batching_pars_vertex:lb,batching_vertex:ub,begin_vertex:cb,beginnormal_vertex:fb,bsdfs:hb,iridescence_fragment:db,bumpmap_pars_fragment:pb,clipping_planes_fragment:mb,clipping_planes_pars_fragment:gb,clipping_planes_pars_vertex:_b,clipping_planes_vertex:vb,color_fragment:yb,color_pars_fragment:xb,color_pars_vertex:Sb,color_vertex:Mb,common:Eb,cube_uv_reflection_fragment:Tb,defaultnormal_vertex:bb,displacementmap_pars_vertex:Ab,displacementmap_vertex:Rb,emissivemap_fragment:Cb,emissivemap_pars_fragment:wb,colorspace_fragment:Db,colorspace_pars_fragment:Ub,envmap_fragment:Nb,envmap_common_pars_fragment:Lb,envmap_pars_fragment:Ob,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Yb,envmap_vertex:zb,fog_vertex:Bb,fog_pars_vertex:Ib,fog_fragment:Fb,fog_pars_fragment:Hb,gradientmap_pars_fragment:Gb,lightmap_pars_fragment:Vb,lights_lambert_fragment:Xb,lights_lambert_pars_fragment:kb,lights_pars_begin:qb,lights_toon_fragment:Wb,lights_toon_pars_fragment:jb,lights_phong_fragment:Zb,lights_phong_pars_fragment:Qb,lights_physical_fragment:Kb,lights_physical_pars_fragment:Jb,lights_fragment_begin:$b,lights_fragment_maps:t1,lights_fragment_end:e1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:l1,map_particle_pars_fragment:u1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:f1,morphinstance_vertex:h1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:_1,normal_fragment_maps:v1,normal_pars_fragment:y1,normal_pars_vertex:x1,normal_vertex:S1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:A1,opaque_fragment:R1,packing:C1,premultiplied_alpha_fragment:w1,project_vertex:D1,dithering_fragment:U1,dithering_pars_fragment:N1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:z1,shadowmap_vertex:B1,shadowmask_pars_fragment:I1,skinbase_vertex:F1,skinning_pars_vertex:H1,skinning_vertex:G1,skinnormal_vertex:V1,specularmap_fragment:X1,specularmap_pars_fragment:k1,tonemapping_fragment:q1,tonemapping_pars_fragment:Y1,transmission_fragment:W1,transmission_pars_fragment:j1,uv_pars_fragment:Z1,uv_pars_vertex:Q1,uv_vertex:K1,worldpos_vertex:J1,background_vert:$1,background_frag:tA,backgroundCube_vert:eA,backgroundCube_frag:nA,cube_vert:iA,cube_frag:aA,depth_vert:sA,depth_frag:rA,distanceRGBA_vert:oA,distanceRGBA_frag:lA,equirect_vert:uA,equirect_frag:cA,linedashed_vert:fA,linedashed_frag:hA,meshbasic_vert:dA,meshbasic_frag:pA,meshlambert_vert:mA,meshlambert_frag:gA,meshmatcap_vert:_A,meshmatcap_frag:vA,meshnormal_vert:yA,meshnormal_frag:xA,meshphong_vert:SA,meshphong_frag:MA,meshphysical_vert:EA,meshphysical_frag:TA,meshtoon_vert:bA,meshtoon_frag:AA,points_vert:RA,points_frag:CA,shadow_vert:wA,shadow_frag:DA,sprite_vert:UA,sprite_frag:NA},Lt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},na={basic:{uniforms:Wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new oe(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Wn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Wn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Wn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Wn([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Wn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Wn([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Wn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Wn([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Wn([Lt.common,Lt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Wn([Lt.lights,Lt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};na.physical={uniforms:Wn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Vc={r:0,b:0,g:0},$s=new Ba,LA=new qe;function OA(o,e,i,r,l,f,h){const d=new oe(0);let p=f===!0?0:1,g,v,m=null,x=0,M=null;function T(P){let N=P.isScene===!0?P.background:null;return N&&N.isTexture&&(N=(P.backgroundBlurriness>0?i:e).get(N)),N}function C(P){let N=!1;const q=T(P);q===null?y(d,p):q&&q.isColor&&(y(q,1),N=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(P,N){const q=T(N);q&&(q.isCubeTexture||q.mapping===cf)?(v===void 0&&(v=new Vi(new Wl(1,1,1),new ra({name:"BackgroundCubeMaterial",uniforms:Oo(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,A,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),$s.copy(N.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),v.material.uniforms.envMap.value=q,v.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(LA.makeRotationFromEuler($s)),v.material.toneMapped=Ue.getTransfer(q.colorSpace)!==Fe,(m!==q||x!==q.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=q,x=q.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):q&&q.isTexture&&(g===void 0&&(g=new Vi(new jl(2,2),new ra({name:"BackgroundMaterial",uniforms:Oo(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=q,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(q.colorSpace)!==Fe,q.matrixAutoUpdate===!0&&q.updateMatrix(),g.material.uniforms.uvTransform.value.copy(q.matrix),(m!==q||x!==q.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=q,x=q.version,M=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function y(P,N){P.getRGB(Vc,mx(o)),r.buffers.color.setClear(Vc.r,Vc.g,Vc.b,N,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,N=1){d.set(P),p=N,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,y(d,p)},render:C,addToRenderList:S,dispose:L}}function PA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=x(null);let f=l,h=!1;function d(w,H,lt,it,dt){let Y=!1;const B=m(it,lt,H);f!==B&&(f=B,g(f.object)),Y=M(w,it,lt,dt),Y&&T(w,it,lt,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,N(w,H,lt,it),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function p(){return o.createVertexArray()}function g(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,H,lt){const it=lt.wireframe===!0;let dt=r[w.id];dt===void 0&&(dt={},r[w.id]=dt);let Y=dt[H.id];Y===void 0&&(Y={},dt[H.id]=Y);let B=Y[it];return B===void 0&&(B=x(p()),Y[it]=B),B}function x(w){const H=[],lt=[],it=[];for(let dt=0;dt<i;dt++)H[dt]=0,lt[dt]=0,it[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:lt,attributeDivisors:it,object:w,attributes:{},index:null}}function M(w,H,lt,it){const dt=f.attributes,Y=H.attributes;let B=0;const $=lt.getAttributes();for(const V in $)if($[V].location>=0){const gt=dt[V];let At=Y[V];if(At===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(At=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(At=w.instanceColor)),gt===void 0||gt.attribute!==At||At&&gt.data!==At.data)return!0;B++}return f.attributesNum!==B||f.index!==it}function T(w,H,lt,it){const dt={},Y=H.attributes;let B=0;const $=lt.getAttributes();for(const V in $)if($[V].location>=0){let gt=Y[V];gt===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor));const At={};At.attribute=gt,gt&&gt.data&&(At.data=gt.data),dt[V]=At,B++}f.attributes=dt,f.attributesNum=B,f.index=it}function C(){const w=f.newAttributes;for(let H=0,lt=w.length;H<lt;H++)w[H]=0}function S(w){y(w,0)}function y(w,H){const lt=f.newAttributes,it=f.enabledAttributes,dt=f.attributeDivisors;lt[w]=1,it[w]===0&&(o.enableVertexAttribArray(w),it[w]=1),dt[w]!==H&&(o.vertexAttribDivisor(w,H),dt[w]=H)}function L(){const w=f.newAttributes,H=f.enabledAttributes;for(let lt=0,it=H.length;lt<it;lt++)H[lt]!==w[lt]&&(o.disableVertexAttribArray(lt),H[lt]=0)}function P(w,H,lt,it,dt,Y,B){B===!0?o.vertexAttribIPointer(w,H,lt,dt,Y):o.vertexAttribPointer(w,H,lt,it,dt,Y)}function N(w,H,lt,it){C();const dt=it.attributes,Y=lt.getAttributes(),B=H.defaultAttributeValues;for(const $ in Y){const V=Y[$];if(V.location>=0){let ht=dt[$];if(ht===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),ht!==void 0){const gt=ht.normalized,At=ht.itemSize,kt=e.get(ht);if(kt===void 0)continue;const Jt=kt.buffer,D=kt.type,j=kt.bytesPerElement,ct=D===o.INT||D===o.UNSIGNED_INT||ht.gpuType===dm;if(ht.isInterleavedBufferAttribute){const ut=ht.data,vt=ut.stride,Bt=ht.offset;if(ut.isInstancedInterleavedBuffer){for(let Tt=0;Tt<V.locationSize;Tt++)y(V.location+Tt,ut.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<V.locationSize;Tt++)S(V.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,Jt);for(let Tt=0;Tt<V.locationSize;Tt++)P(V.location+Tt,At/V.locationSize,D,gt,vt*j,(Bt+At/V.locationSize*Tt)*j,ct)}else{if(ht.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)y(V.location+ut,ht.meshPerAttribute);w.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<V.locationSize;ut++)S(V.location+ut);o.bindBuffer(o.ARRAY_BUFFER,Jt);for(let ut=0;ut<V.locationSize;ut++)P(V.location+ut,At/V.locationSize,D,gt,At*j,At/V.locationSize*ut*j,ct)}}else if(B!==void 0){const gt=B[$];if(gt!==void 0)switch(gt.length){case 2:o.vertexAttrib2fv(V.location,gt);break;case 3:o.vertexAttrib3fv(V.location,gt);break;case 4:o.vertexAttrib4fv(V.location,gt);break;default:o.vertexAttrib1fv(V.location,gt)}}}}L()}function q(){X();for(const w in r){const H=r[w];for(const lt in H){const it=H[lt];for(const dt in it)v(it[dt].object),delete it[dt];delete H[lt]}delete r[w]}}function I(w){if(r[w.id]===void 0)return;const H=r[w.id];for(const lt in H){const it=H[lt];for(const dt in it)v(it[dt].object),delete it[dt];delete H[lt]}delete r[w.id]}function A(w){for(const H in r){const lt=r[H];if(lt[w.id]===void 0)continue;const it=lt[w.id];for(const dt in it)v(it[dt].object),delete it[dt];delete lt[w.id]}}function X(){U(),h=!0,f!==l&&(f=l,g(f.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:U,dispose:q,releaseStatesOfGeometry:I,releaseStatesOfProgram:A,initAttributes:C,enableAttribute:S,disableUnusedAttributes:L}}function zA(o,e,i){let r;function l(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,m){m!==0&&(o.drawArraysInstanced(r,g,v,m),i.update(v,r,m))}function d(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,m);let M=0;for(let T=0;T<m;T++)M+=v[T];i.update(M,r,1)}function p(g,v,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<g.length;T++)h(g[T],v[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,v,0,x,0,m);let T=0;for(let C=0;C<m;C++)T+=v[C]*x[C];i.update(T,r,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function BA(o,e,i,r){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(A){return!(A!==Gi&&r.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(A){const X=A===Yl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==za&&r.convert(A)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==sa&&!X)}function p(A){if(A==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=T>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:N,vertexTextures:q,maxSamples:I}}function IA(o){const e=this;let i=null,r=0,l=!1,f=!1;const h=new xs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||r!==0||l;return l=x,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=v(m,x,0)},this.setState=function(m,x,M){const T=m.clippingPlanes,C=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||f&&!S)f?v(null):g();else{const L=f?0:r,P=L*4;let N=y.clippingState||null;p.value=N,N=v(T,x,P,M);for(let q=0;q!==P;++q)N[q]=i[q];y.clippingState=N,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,x,M,T){const C=m!==null?m.length:0;let S=null;if(C!==0){if(S=p.value,T!==!0||S===null){const y=M+C*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,N=M;P!==C;++P,N+=4)h.copy(m[P]).applyMatrix4(L,d),h.normal.toArray(S,N),S[N+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function FA(o){let e=new WeakMap;function i(h,d){return d===Up?h.mapping=wo:d===Np&&(h.mapping=Do),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Up||d===Np)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new PT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const To=4,gy=[.125,.215,.35,.446,.526,.582],sr=20,pp=new ZT,_y=new oe;let mp=null,gp=0,_p=0,vp=!1;const nr=(1+Math.sqrt(5))/2,vo=1/nr,vy=[new J(-nr,vo,0),new J(nr,vo,0),new J(-vo,0,nr),new J(vo,0,nr),new J(0,nr,-vo),new J(0,nr,vo),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],HA=new J;class yy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,f={}){const{size:h=256,position:d=HA}=f;mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),vp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=My(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mp,gp,_p),this._renderer.xr.enabled=vp,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===wo||e.mapping===Do?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mp=this._renderer.getRenderTarget(),gp=this._renderer.getActiveCubeFace(),_p=this._renderer.getActiveMipmapLevel(),vp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Yl,format:Gi,colorSpace:Lo,depthBuffer:!1},l=xy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xy(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=GA(f)),this._blurMaterial=VA(f,e,i)}return l}_compileMaterial(e){const i=new Vi(this._lodPlanes[0],e);this._renderer.compile(i,pp)}_sceneToCubeUV(e,i,r,l,f){const p=new Ai(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,M=m.toneMapping;m.getClearColor(_y),m.toneMapping=Es,m.autoClear=!1;const T=new hx({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),C=new Vi(new Wl,T);let S=!1;const y=e.background;y?y.isColor&&(T.color.copy(y),e.background=null,S=!0):(T.color.copy(_y),S=!0);for(let L=0;L<6;L++){const P=L%3;P===0?(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[L],f.y,f.z)):P===1?(p.up.set(0,0,g[L]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[L],f.z)):(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[L]));const N=this._cubeSize;Xc(l,P*N,L>2?N:0,N,N),m.setRenderTarget(l),S&&m.render(C,p),m.render(e,p)}C.geometry.dispose(),C.material.dispose(),m.toneMapping=M,m.autoClear=x,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===wo||e.mapping===Do;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=My()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sy());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Vi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Xc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,pp)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=vy[(l-f-1)%vy.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",f),this._halfBlur(h,e,r,r,l,"longitudinal",f)}_halfBlur(e,i,r,l,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Vi(this._lodPlanes[l],g),x=g.uniforms,M=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*sr-1),C=f/T,S=isFinite(f)?1+Math.floor(v*C):sr;S>sr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${sr}`);const y=[];let L=0;for(let A=0;A<sr;++A){const X=A/C,U=Math.exp(-X*X/2);y.push(U),A===0?L+=U:A<S&&(L+=2*U)}for(let A=0;A<y.length;A++)y[A]=y[A]/L;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=T,x.mipInt.value=P-r;const N=this._sizeLods[l],q=3*N*(l>P-To?l-P+To:0),I=4*(this._cubeSize-N);Xc(i,q,I,3*N,2*N),p.setRenderTarget(i),p.render(m,pp)}}function GA(o){const e=[],i=[],r=[];let l=o;const f=o-To+1+gy.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-To?p=gy[h-o+To-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,m=1+g,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,T=6,C=3,S=2,y=1,L=new Float32Array(C*T*M),P=new Float32Array(S*T*M),N=new Float32Array(y*T*M);for(let I=0;I<M;I++){const A=I%3*2/3-1,X=I>2?0:-1,U=[A,X,0,A+2/3,X,0,A+2/3,X+1,0,A,X,0,A+2/3,X+1,0,A,X+1,0];L.set(U,C*T*I),P.set(x,S*T*I);const w=[I,I,I,I,I,I];N.set(w,y*T*I)}const q=new oa;q.setAttribute("position",new Zn(L,C)),q.setAttribute("uv",new Zn(P,S)),q.setAttribute("faceIndex",new Zn(N,y)),e.push(q),l>To&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function xy(o,e,i){const r=new cr(o,e,i);return r.texture.mapping=cf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Xc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function VA(o,e,i){const r=new Float32Array(sr),l=new J(0,1,0);return new ra({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Sy(){return new ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function My(){return new ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Mm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function XA(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===Up||p===Np,v=p===wo||p===Do;if(g||v){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new yy(o)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new yy(o)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function kA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&er("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function qA(o,e,i,r){const l={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",h),delete l[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function g(m){const x=[],M=m.index,T=m.attributes.position;let C=0;if(M!==null){const L=M.array;C=M.version;for(let P=0,N=L.length;P<N;P+=3){const q=L[P+0],I=L[P+1],A=L[P+2];x.push(q,I,I,A,A,q)}}else if(T!==void 0){const L=T.array;C=T.version;for(let P=0,N=L.length/3-1;P<N;P+=3){const q=P+0,I=P+1,A=P+2;x.push(q,I,I,A,A,q)}}else return;const S=new(lx(x)?px:dx)(x,1);S.version=C;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function YA(o,e,i){let r;function l(x){r=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(r,M,f,x*h),i.update(M,r,1)}function g(x,M,T){T!==0&&(o.drawElementsInstanced(r,M,f,x*h,T),i.update(M,r,T))}function v(x,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=M[y];i.update(S,r,1)}function m(x,M,T,C){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)g(x[y]/h,M[y],C[y]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,x,0,C,0,T);let y=0;for(let L=0;L<T;L++)y+=M[L]*C[L];i.update(y,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function WA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function jA(o,e,i){const r=new WeakMap,l=new on;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==m){let w=function(){X.dispose(),r.delete(d),d.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let N=0;T===!0&&(N=1),C===!0&&(N=2),S===!0&&(N=3);let q=d.attributes.position.count*N,I=1;q>e.maxTextureSize&&(I=Math.ceil(q/e.maxTextureSize),q=e.maxTextureSize);const A=new Float32Array(q*I*4*m),X=new ux(A,q,I,m);X.type=sa,X.needsUpdate=!0;const U=N*4;for(let H=0;H<m;H++){const lt=y[H],it=L[H],dt=P[H],Y=q*I*4*H;for(let B=0;B<lt.count;B++){const $=B*U;T===!0&&(l.fromBufferAttribute(lt,B),A[Y+$+0]=l.x,A[Y+$+1]=l.y,A[Y+$+2]=l.z,A[Y+$+3]=0),C===!0&&(l.fromBufferAttribute(it,B),A[Y+$+4]=l.x,A[Y+$+5]=l.y,A[Y+$+6]=l.z,A[Y+$+7]=0),S===!0&&(l.fromBufferAttribute(dt,B),A[Y+$+8]=l.x,A[Y+$+9]=l.y,A[Y+$+10]=l.z,A[Y+$+11]=dt.itemSize===4?l.w:1)}}x={count:m,texture:X,size:new re(q,I)},r.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<g.length;S++)T+=g[S];const C=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function ZA(o,e,i,r){let l=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return m}function h(){l=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const Tx=new Gn,Ey=new Mx(1,1),bx=new ux,Ax=new vT,Rx=new _x,Ty=[],by=[],Ay=new Float32Array(16),Ry=new Float32Array(9),Cy=new Float32Array(4);function Bo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let f=Ty[l];if(f===void 0&&(f=new Float32Array(l),Ty[l]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function ff(o,e){let i=by[e];i===void 0&&(i=new Int32Array(e),by[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function QA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function KA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function JA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function tR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;Cy.set(r),o.uniformMatrix2fv(this.addr,!1,Cy),vn(i,r)}}function eR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;Ry.set(r),o.uniformMatrix3fv(this.addr,!1,Ry),vn(i,r)}}function nR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,r))return;Ay.set(r),o.uniformMatrix4fv(this.addr,!1,Ay),vn(i,r)}}function iR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function aR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function sR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function rR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function oR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function fR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Ey.compareFunction=ox,f=Ey):f=Tx,i.setTexture2D(e||f,l)}function hR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||Ax,l)}function dR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Rx,l)}function pR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||bx,l)}function mR(o){switch(o){case 5126:return QA;case 35664:return KA;case 35665:return JA;case 35666:return $A;case 35674:return tR;case 35675:return eR;case 35676:return nR;case 5124:case 35670:return iR;case 35667:case 35671:return aR;case 35668:case 35672:return sR;case 35669:case 35673:return rR;case 5125:return oR;case 36294:return lR;case 36295:return uR;case 36296:return cR;case 35678:case 36198:case 36298:case 36306:case 35682:return fR;case 35679:case 36299:case 36307:return hR;case 35680:case 36300:case 36308:case 36293:return dR;case 36289:case 36303:case 36311:case 36292:return pR}}function gR(o,e){o.uniform1fv(this.addr,e)}function _R(o,e){const i=Bo(e,this.size,2);o.uniform2fv(this.addr,i)}function vR(o,e){const i=Bo(e,this.size,3);o.uniform3fv(this.addr,i)}function yR(o,e){const i=Bo(e,this.size,4);o.uniform4fv(this.addr,i)}function xR(o,e){const i=Bo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function SR(o,e){const i=Bo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function MR(o,e){const i=Bo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ER(o,e){o.uniform1iv(this.addr,e)}function TR(o,e){o.uniform2iv(this.addr,e)}function bR(o,e){o.uniform3iv(this.addr,e)}function AR(o,e){o.uniform4iv(this.addr,e)}function RR(o,e){o.uniform1uiv(this.addr,e)}function CR(o,e){o.uniform2uiv(this.addr,e)}function wR(o,e){o.uniform3uiv(this.addr,e)}function DR(o,e){o.uniform4uiv(this.addr,e)}function UR(o,e,i){const r=this.cache,l=e.length,f=ff(i,l);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Tx,f[h])}function NR(o,e,i){const r=this.cache,l=e.length,f=ff(i,l);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Ax,f[h])}function LR(o,e,i){const r=this.cache,l=e.length,f=ff(i,l);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Rx,f[h])}function OR(o,e,i){const r=this.cache,l=e.length,f=ff(i,l);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||bx,f[h])}function PR(o){switch(o){case 5126:return gR;case 35664:return _R;case 35665:return vR;case 35666:return yR;case 35674:return xR;case 35675:return SR;case 35676:return MR;case 5124:case 35670:return ER;case 35667:case 35671:return TR;case 35668:case 35672:return bR;case 35669:case 35673:return AR;case 5125:return RR;case 36294:return CR;case 36295:return wR;case 36296:return DR;case 35678:case 36198:case 36298:case 36306:case 35682:return UR;case 35679:case 36299:case 36307:return NR;case 35680:case 36300:case 36308:case 36293:return LR;case 36289:case 36303:case 36311:case 36292:return OR}}class zR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=mR(i.type)}}class BR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=PR(i.type)}}class IR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],r)}}}const yp=/(\w+)(\])?(\[|\.)?/g;function wy(o,e){o.seq.push(e),o.map[e.id]=e}function FR(o,e,i){const r=o.name,l=r.length;for(yp.lastIndex=0;;){const f=yp.exec(r),h=yp.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===l){wy(i,g===void 0?new zR(d,o,e):new BR(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new IR(d),wy(i,m)),i=m}}}class ef{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);FR(f,h,this)}}setValue(e,i,r,l){const f=this.map[i];f!==void 0&&f.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Dy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const HR=37297;let GR=0;function VR(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Uy=new de;function XR(o){Ue._getMatrix(Uy,Ue.workingColorSpace,o);const e=`mat3( ${Uy.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case rf:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ny(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+VR(o.getShaderSource(e),h)}else return l}function kR(o,e){const i=XR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function qR(o,e){let i;switch(e){case VE:i="Linear";break;case XE:i="Reinhard";break;case kE:i="Cineon";break;case qE:i="ACESFilmic";break;case WE:i="AgX";break;case jE:i="Neutral";break;case YE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const kc=new J;function YR(){Ue.getLuminanceCoefficients(kc);const o=kc.x.toFixed(4),e=kc.y.toFixed(4),i=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function jR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function ZR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function kl(o){return o!==""}function Ly(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QR=/^[ \t]*#include +<([\w\d./]+)>/gm;function cm(o){return o.replace(QR,JR)}const KR=new Map;function JR(o,e){let i=pe[e];if(i===void 0){const r=KR.get(e);if(r!==void 0)i=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return cm(i)}const $R=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Py(o){return o.replace($R,t2)}function t2(o,e,i,r){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function zy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function e2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Zy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===SE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ua&&(e="SHADOWMAP_TYPE_VSM"),e}function n2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wo:case Do:e="ENVMAP_TYPE_CUBE";break;case cf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Do:e="ENVMAP_MODE_REFRACTION";break}return e}function a2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Qy:e="ENVMAP_BLENDING_MULTIPLY";break;case HE:e="ENVMAP_BLENDING_MIX";break;case GE:e="ENVMAP_BLENDING_ADD";break}return e}function s2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function r2(o,e,i,r){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=e2(i),g=n2(i),v=i2(i),m=a2(i),x=s2(i),M=WR(i),T=jR(f),C=l.createProgram();let S,y,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(kl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(kl).join(`
`),y.length>0&&(y+=`
`)):(S=[zy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),y=[zy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Es?"#define TONE_MAPPING":"",i.toneMapping!==Es?pe.tonemapping_pars_fragment:"",i.toneMapping!==Es?qR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,kR("linearToOutputTexel",i.outputColorSpace),YR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(kl).join(`
`)),h=cm(h),h=Ly(h,i),h=Oy(h,i),d=cm(d),d=Ly(d,i),d=Oy(d,i),h=Py(h),d=Py(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===kv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===kv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=L+S+h,N=L+y+d,q=Dy(l,l.VERTEX_SHADER,P),I=Dy(l,l.FRAGMENT_SHADER,N);l.attachShader(C,q),l.attachShader(C,I),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function A(H){if(o.debug.checkShaderErrors){const lt=l.getProgramInfoLog(C).trim(),it=l.getShaderInfoLog(q).trim(),dt=l.getShaderInfoLog(I).trim();let Y=!0,B=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,q,I);else{const $=Ny(l,q,"vertex"),V=Ny(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+lt+`
`+$+`
`+V)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(it===""||dt==="")&&(B=!1);B&&(H.diagnostics={runnable:Y,programLog:lt,vertexShader:{log:it,prefix:S},fragmentShader:{log:dt,prefix:y}})}l.deleteShader(q),l.deleteShader(I),X=new ef(l,C),U=ZR(l,C)}let X;this.getUniforms=function(){return X===void 0&&A(this),X};let U;this.getAttributes=function(){return U===void 0&&A(this),U};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(C,HR)),w},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=GR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=q,this.fragmentShader=I,this}let o2=0;class l2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new u2(e),i.set(e,r)),r}}class u2{constructor(e){this.id=o2++,this.code=e,this.usedTimes=0}}function c2(o,e,i,r,l,f,h){const d=new cx,p=new l2,g=new Set,v=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(U){return g.add(U),U===0?"uv":`uv${U}`}function S(U,w,H,lt,it){const dt=lt.fog,Y=it.geometry,B=U.isMeshStandardMaterial?lt.environment:null,$=(U.isMeshStandardMaterial?i:e).get(U.envMap||B),V=$&&$.mapping===cf?$.image.height:null,ht=T[U.type];U.precision!==null&&(M=l.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,At=gt!==void 0?gt.length:0;let kt=0;Y.morphAttributes.position!==void 0&&(kt=1),Y.morphAttributes.normal!==void 0&&(kt=2),Y.morphAttributes.color!==void 0&&(kt=3);let Jt,D,j,ct;if(ht){const Ae=na[ht];Jt=Ae.vertexShader,D=Ae.fragmentShader}else Jt=U.vertexShader,D=U.fragmentShader,p.update(U),j=p.getVertexShaderID(U),ct=p.getFragmentShaderID(U);const ut=o.getRenderTarget(),vt=o.state.buffers.depth.getReversed(),Bt=it.isInstancedMesh===!0,Tt=it.isBatchedMesh===!0,Et=!!U.map,Nt=!!U.matcap,ne=!!$,F=!!U.aoMap,Ze=!!U.lightMap,Yt=!!U.bumpMap,Gt=!!U.normalMap,Ct=!!U.displacementMap,Me=!!U.emissiveMap,Wt=!!U.metalnessMap,O=!!U.roughnessMap,b=U.anisotropy>0,at=U.clearcoat>0,yt=U.dispersion>0,St=U.iridescence>0,_t=U.sheen>0,jt=U.transmission>0,Ot=b&&!!U.anisotropyMap,It=at&&!!U.clearcoatMap,_e=at&&!!U.clearcoatNormalMap,bt=at&&!!U.clearcoatRoughnessMap,Xt=St&&!!U.iridescenceMap,te=St&&!!U.iridescenceThicknessMap,ie=_t&&!!U.sheenColorMap,Vt=_t&&!!U.sheenRoughnessMap,ge=!!U.specularMap,ue=!!U.specularColorMap,Be=!!U.specularIntensityMap,k=jt&&!!U.transmissionMap,Pt=jt&&!!U.thicknessMap,ft=!!U.gradientMap,xt=!!U.alphaMap,zt=U.alphaTest>0,Ft=!!U.alphaHash,le=!!U.extensions;let Je=Es;U.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Je=o.toneMapping);const yn={shaderID:ht,shaderType:U.type,shaderName:U.name,vertexShader:Jt,fragmentShader:D,defines:U.defines,customVertexShaderID:j,customFragmentShaderID:ct,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Tt,batchingColor:Tt&&it._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&it.instanceColor!==null,instancingMorph:Bt&&it.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Lo,alphaToCoverage:!!U.alphaToCoverage,map:Et,matcap:Nt,envMap:ne,envMapMode:ne&&$.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:Ze,bumpMap:Yt,normalMap:Gt,displacementMap:x&&Ct,emissiveMap:Me,normalMapObjectSpace:Gt&&U.normalMapType===$E,normalMapTangentSpace:Gt&&U.normalMapType===JE,metalnessMap:Wt,roughnessMap:O,anisotropy:b,anisotropyMap:Ot,clearcoat:at,clearcoatMap:It,clearcoatNormalMap:_e,clearcoatRoughnessMap:bt,dispersion:yt,iridescence:St,iridescenceMap:Xt,iridescenceThicknessMap:te,sheen:_t,sheenColorMap:ie,sheenRoughnessMap:Vt,specularMap:ge,specularColorMap:ue,specularIntensityMap:Be,transmission:jt,transmissionMap:k,thicknessMap:Pt,gradientMap:ft,opaque:U.transparent===!1&&U.blending===rr&&U.alphaToCoverage===!1,alphaMap:xt,alphaTest:zt,alphaHash:Ft,combine:U.combine,mapUv:Et&&C(U.map.channel),aoMapUv:F&&C(U.aoMap.channel),lightMapUv:Ze&&C(U.lightMap.channel),bumpMapUv:Yt&&C(U.bumpMap.channel),normalMapUv:Gt&&C(U.normalMap.channel),displacementMapUv:Ct&&C(U.displacementMap.channel),emissiveMapUv:Me&&C(U.emissiveMap.channel),metalnessMapUv:Wt&&C(U.metalnessMap.channel),roughnessMapUv:O&&C(U.roughnessMap.channel),anisotropyMapUv:Ot&&C(U.anisotropyMap.channel),clearcoatMapUv:It&&C(U.clearcoatMap.channel),clearcoatNormalMapUv:_e&&C(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&C(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&C(U.iridescenceMap.channel),iridescenceThicknessMapUv:te&&C(U.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&C(U.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&C(U.sheenRoughnessMap.channel),specularMapUv:ge&&C(U.specularMap.channel),specularColorMapUv:ue&&C(U.specularColorMap.channel),specularIntensityMapUv:Be&&C(U.specularIntensityMap.channel),transmissionMapUv:k&&C(U.transmissionMap.channel),thicknessMapUv:Pt&&C(U.thicknessMap.channel),alphaMapUv:xt&&C(U.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Gt||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!Y.attributes.uv&&(Et||xt),fog:!!dt,useFog:U.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:vt,skinning:it.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:kt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:Et&&U.map.isVideoTexture===!0&&Ue.getTransfer(U.map.colorSpace)===Fe,decodeVideoTextureEmissive:Me&&U.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(U.emissiveMap.colorSpace)===Fe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===ia,flipSided:U.side===ai,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:le&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&U.extensions.multiDraw===!0||Tt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return yn.vertexUv1s=g.has(1),yn.vertexUv2s=g.has(2),yn.vertexUv3s=g.has(3),g.clear(),yn}function y(U){const w=[];if(U.shaderID?w.push(U.shaderID):(w.push(U.customVertexShaderID),w.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)w.push(H),w.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(L(w,U),P(w,U),w.push(o.outputColorSpace)),w.push(U.customProgramCacheKey),w.join()}function L(U,w){U.push(w.precision),U.push(w.outputColorSpace),U.push(w.envMapMode),U.push(w.envMapCubeUVHeight),U.push(w.mapUv),U.push(w.alphaMapUv),U.push(w.lightMapUv),U.push(w.aoMapUv),U.push(w.bumpMapUv),U.push(w.normalMapUv),U.push(w.displacementMapUv),U.push(w.emissiveMapUv),U.push(w.metalnessMapUv),U.push(w.roughnessMapUv),U.push(w.anisotropyMapUv),U.push(w.clearcoatMapUv),U.push(w.clearcoatNormalMapUv),U.push(w.clearcoatRoughnessMapUv),U.push(w.iridescenceMapUv),U.push(w.iridescenceThicknessMapUv),U.push(w.sheenColorMapUv),U.push(w.sheenRoughnessMapUv),U.push(w.specularMapUv),U.push(w.specularColorMapUv),U.push(w.specularIntensityMapUv),U.push(w.transmissionMapUv),U.push(w.thicknessMapUv),U.push(w.combine),U.push(w.fogExp2),U.push(w.sizeAttenuation),U.push(w.morphTargetsCount),U.push(w.morphAttributeCount),U.push(w.numDirLights),U.push(w.numPointLights),U.push(w.numSpotLights),U.push(w.numSpotLightMaps),U.push(w.numHemiLights),U.push(w.numRectAreaLights),U.push(w.numDirLightShadows),U.push(w.numPointLightShadows),U.push(w.numSpotLightShadows),U.push(w.numSpotLightShadowsWithMaps),U.push(w.numLightProbes),U.push(w.shadowMapType),U.push(w.toneMapping),U.push(w.numClippingPlanes),U.push(w.numClipIntersection),U.push(w.depthPacking)}function P(U,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),U.push(d.mask)}function N(U){const w=T[U.type];let H;if(w){const lt=na[w];H=UT.clone(lt.uniforms)}else H=U.uniforms;return H}function q(U,w){let H;for(let lt=0,it=v.length;lt<it;lt++){const dt=v[lt];if(dt.cacheKey===w){H=dt,++H.usedTimes;break}}return H===void 0&&(H=new r2(o,w,U,f),v.push(H)),H}function I(U){if(--U.usedTimes===0){const w=v.indexOf(U);v[w]=v[v.length-1],v.pop(),U.destroy()}}function A(U){p.remove(U)}function X(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:N,acquireProgram:q,releaseProgram:I,releaseShaderCache:A,programs:v,dispose:X}}function f2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:f}}function h2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function By(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Iy(){const o=[];let e=0;const i=[],r=[],l=[];function f(){e=0,i.length=0,r.length=0,l.length=0}function h(m,x,M,T,C,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:M,groupOrder:T,renderOrder:m.renderOrder,z:C,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=M,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=C,y.group=S),e++,y}function d(m,x,M,T,C,S){const y=h(m,x,M,T,C,S);M.transmission>0?r.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,x,M,T,C,S){const y=h(m,x,M,T,C,S);M.transmission>0?r.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function g(m,x){i.length>1&&i.sort(m||h2),r.length>1&&r.sort(x||By),l.length>1&&l.sort(x||By)}function v(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:l,init:f,push:d,unshift:p,finish:v,sort:g}}function d2(){let o=new WeakMap;function e(r,l){const f=o.get(r);let h;return f===void 0?(h=new Iy,o.set(r,[h])):l>=f.length?(h=new Iy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function p2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new J,color:new oe};break;case"SpotLight":i={position:new J,direction:new J,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new oe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":i={color:new oe,position:new J,halfWidth:new J,halfHeight:new J};break}return o[e.id]=i,i}}}function m2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let g2=0;function _2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function v2(o){const e=new p2,i=m2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new J);const l=new J,f=new qe,h=new qe;function d(g){let v=0,m=0,x=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let M=0,T=0,C=0,S=0,y=0,L=0,P=0,N=0,q=0,I=0,A=0;g.sort(_2);for(let U=0,w=g.length;U<w;U++){const H=g[U],lt=H.color,it=H.intensity,dt=H.distance,Y=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=lt.r*it,m+=lt.g*it,x+=lt.b*it;else if(H.isLightProbe){for(let B=0;B<9;B++)r.probe[B].addScaledVector(H.sh.coefficients[B],it);A++}else if(H.isDirectionalLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const $=H.shadow,V=i.get(H);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,r.directionalShadow[M]=V,r.directionalShadowMap[M]=Y,r.directionalShadowMatrix[M]=H.shadow.matrix,L++}r.directional[M]=B,M++}else if(H.isSpotLight){const B=e.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(lt).multiplyScalar(it),B.distance=dt,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,r.spot[C]=B;const $=H.shadow;if(H.map&&(r.spotLightMap[q]=H.map,q++,$.updateMatrices(H),H.castShadow&&I++),r.spotLightMatrix[C]=$.matrix,H.castShadow){const V=i.get(H);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,r.spotShadow[C]=V,r.spotShadowMap[C]=Y,N++}C++}else if(H.isRectAreaLight){const B=e.get(H);B.color.copy(lt).multiplyScalar(it),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),r.rectArea[S]=B,S++}else if(H.isPointLight){const B=e.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const $=H.shadow,V=i.get(H);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,r.pointShadow[T]=V,r.pointShadowMap[T]=Y,r.pointShadowMatrix[T]=H.shadow.matrix,P++}r.point[T]=B,T++}else if(H.isHemisphereLight){const B=e.get(H);B.skyColor.copy(H.color).multiplyScalar(it),B.groundColor.copy(H.groundColor).multiplyScalar(it),r.hemi[y]=B,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Lt.LTC_FLOAT_1,r.rectAreaLTC2=Lt.LTC_FLOAT_2):(r.rectAreaLTC1=Lt.LTC_HALF_1,r.rectAreaLTC2=Lt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=x;const X=r.hash;(X.directionalLength!==M||X.pointLength!==T||X.spotLength!==C||X.rectAreaLength!==S||X.hemiLength!==y||X.numDirectionalShadows!==L||X.numPointShadows!==P||X.numSpotShadows!==N||X.numSpotMaps!==q||X.numLightProbes!==A)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=S,r.point.length=T,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=N+q-I,r.spotLightMap.length=q,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=A,X.directionalLength=M,X.pointLength=T,X.spotLength=C,X.rectAreaLength=S,X.hemiLength=y,X.numDirectionalShadows=L,X.numPointShadows=P,X.numSpotShadows=N,X.numSpotMaps=q,X.numLightProbes=A,r.version=g2++)}function p(g,v){let m=0,x=0,M=0,T=0,C=0;const S=v.matrixWorldInverse;for(let y=0,L=g.length;y<L;y++){const P=g[y];if(P.isDirectionalLight){const N=r.directional[m];N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),m++}else if(P.isSpotLight){const N=r.spot[M];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const N=r.rectArea[T];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),h.identity(),f.copy(P.matrixWorld),f.premultiply(S),h.extractRotation(f),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),T++}else if(P.isPointLight){const N=r.point[x];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){const N=r.hemi[C];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(S),C++}}}return{setup:d,setupView:p,state:r}}function Fy(o){const e=new v2(o),i=[],r=[];function l(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function y2(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Fy(o),e.set(l,[d])):f>=h.length?(d=new Fy(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M2(o,e,i){let r=new xx;const l=new re,f=new re,h=new on,d=new WT({depthPacking:KE}),p=new jT,g={},v=i.maxTextureSize,m={[bs]:ai,[ai]:bs,[ia]:ia},x=new ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:x2,fragmentShader:S2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new oa;T.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Vi(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zy;let y=this.type;this.render=function(I,A,X){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const U=o.getRenderTarget(),w=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(Ms),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const it=y!==Ua&&this.type===Ua,dt=y===Ua&&this.type!==Ua;for(let Y=0,B=I.length;Y<B;Y++){const $=I[Y],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ht=V.getFrameExtents();if(l.multiply(ht),f.copy(V.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/ht.x),l.x=f.x*ht.x,V.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/ht.y),l.y=f.y*ht.y,V.mapSize.y=f.y)),V.map===null||it===!0||dt===!0){const At=this.type!==Ua?{minFilter:mi,magFilter:mi}:{};V.map!==null&&V.map.dispose(),V.map=new cr(l.x,l.y,At),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const gt=V.getViewportCount();for(let At=0;At<gt;At++){const kt=V.getViewport(At);h.set(f.x*kt.x,f.y*kt.y,f.x*kt.z,f.y*kt.w),lt.viewport(h),V.updateMatrices($,At),r=V.getFrustum(),N(A,X,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Ua&&L(V,X),V.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(U,w,H)};function L(I,A){const X=e.update(C);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new cr(l.x,l.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(A,null,X,x,C,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(A,null,X,M,C,null)}function P(I,A,X,U){let w=null;const H=X.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)w=H;else if(w=X.isPointLight===!0?p:d,o.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const lt=w.uuid,it=A.uuid;let dt=g[lt];dt===void 0&&(dt={},g[lt]=dt);let Y=dt[it];Y===void 0&&(Y=w.clone(),dt[it]=Y,A.addEventListener("dispose",q)),w=Y}if(w.visible=A.visible,w.wireframe=A.wireframe,U===Ua?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:m[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,X.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const lt=o.properties.get(w);lt.light=X}return w}function N(I,A,X,U,w){if(I.visible===!1)return;if(I.layers.test(A.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===Ua)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld);const it=e.update(I),dt=I.material;if(Array.isArray(dt)){const Y=it.groups;for(let B=0,$=Y.length;B<$;B++){const V=Y[B],ht=dt[V.materialIndex];if(ht&&ht.visible){const gt=P(I,ht,U,w);I.onBeforeShadow(o,I,A,X,it,gt,V),o.renderBufferDirect(X,null,it,gt,I,V),I.onAfterShadow(o,I,A,X,it,gt,V)}}}else if(dt.visible){const Y=P(I,dt,U,w);I.onBeforeShadow(o,I,A,X,it,Y,null),o.renderBufferDirect(X,null,it,Y,I,null),I.onAfterShadow(o,I,A,X,it,Y,null)}}const lt=I.children;for(let it=0,dt=lt.length;it<dt;it++)N(lt[it],A,X,U,w)}function q(I){I.target.removeEventListener("dispose",q);for(const X in g){const U=g[X],w=I.target.uuid;w in U&&(U[w].dispose(),delete U[w])}}}const E2={[Tp]:bp,[Ap]:wp,[Rp]:Dp,[Co]:Cp,[bp]:Tp,[wp]:Ap,[Dp]:Rp,[Cp]:Co};function T2(o,e){function i(){let k=!1;const Pt=new on;let ft=null;const xt=new on(0,0,0,0);return{setMask:function(zt){ft!==zt&&!k&&(o.colorMask(zt,zt,zt,zt),ft=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Ft,le,Je,yn){yn===!0&&(zt*=Je,Ft*=Je,le*=Je),Pt.set(zt,Ft,le,Je),xt.equals(Pt)===!1&&(o.clearColor(zt,Ft,le,Je),xt.copy(Pt))},reset:function(){k=!1,ft=null,xt.set(-1,0,0,0)}}}function r(){let k=!1,Pt=!1,ft=null,xt=null,zt=null;return{setReversed:function(Ft){if(Pt!==Ft){const le=e.get("EXT_clip_control");Pt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);const Je=zt;zt=null,this.setClear(Je)}Pt=Ft},getReversed:function(){return Pt},setTest:function(Ft){Ft?ut(o.DEPTH_TEST):vt(o.DEPTH_TEST)},setMask:function(Ft){ft!==Ft&&!k&&(o.depthMask(Ft),ft=Ft)},setFunc:function(Ft){if(Pt&&(Ft=E2[Ft]),xt!==Ft){switch(Ft){case Tp:o.depthFunc(o.NEVER);break;case bp:o.depthFunc(o.ALWAYS);break;case Ap:o.depthFunc(o.LESS);break;case Co:o.depthFunc(o.LEQUAL);break;case Rp:o.depthFunc(o.EQUAL);break;case Cp:o.depthFunc(o.GEQUAL);break;case wp:o.depthFunc(o.GREATER);break;case Dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Ft}},setLocked:function(Ft){k=Ft},setClear:function(Ft){zt!==Ft&&(Pt&&(Ft=1-Ft),o.clearDepth(Ft),zt=Ft)},reset:function(){k=!1,ft=null,xt=null,zt=null,Pt=!1}}}function l(){let k=!1,Pt=null,ft=null,xt=null,zt=null,Ft=null,le=null,Je=null,yn=null;return{setTest:function(Ae){k||(Ae?ut(o.STENCIL_TEST):vt(o.STENCIL_TEST))},setMask:function(Ae){Pt!==Ae&&!k&&(o.stencilMask(Ae),Pt=Ae)},setFunc:function(Ae,Qe,xn){(ft!==Ae||xt!==Qe||zt!==xn)&&(o.stencilFunc(Ae,Qe,xn),ft=Ae,xt=Qe,zt=xn)},setOp:function(Ae,Qe,xn){(Ft!==Ae||le!==Qe||Je!==xn)&&(o.stencilOp(Ae,Qe,xn),Ft=Ae,le=Qe,Je=xn)},setLocked:function(Ae){k=Ae},setClear:function(Ae){yn!==Ae&&(o.clearStencil(Ae),yn=Ae)},reset:function(){k=!1,Pt=null,ft=null,xt=null,zt=null,Ft=null,le=null,Je=null,yn=null}}}const f=new i,h=new r,d=new l,p=new WeakMap,g=new WeakMap;let v={},m={},x=new WeakMap,M=[],T=null,C=!1,S=null,y=null,L=null,P=null,N=null,q=null,I=null,A=new oe(0,0,0),X=0,U=!1,w=null,H=null,lt=null,it=null,dt=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=$>=2);let ht=null,gt={};const At=o.getParameter(o.SCISSOR_BOX),kt=o.getParameter(o.VIEWPORT),Jt=new on().fromArray(At),D=new on().fromArray(kt);function j(k,Pt,ft,xt){const zt=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(k,Ft),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<ft;le++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Pt+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Ft}const ct={};ct[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),ct[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ct[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(Co),Yt(!1),Gt(Hv),ut(o.CULL_FACE),F(Ms);function ut(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function vt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function Bt(k,Pt){return m[k]!==Pt?(o.bindFramebuffer(k,Pt),m[k]=Pt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Pt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Tt(k,Pt){let ft=M,xt=!1;if(k){ft=x.get(Pt),ft===void 0&&(ft=[],x.set(Pt,ft));const zt=k.textures;if(ft.length!==zt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,le=zt.length;Ft<le;Ft++)ft[Ft]=o.COLOR_ATTACHMENT0+Ft;ft.length=zt.length,xt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ft)}function Et(k){return T!==k?(o.useProgram(k),T=k,!0):!1}const Nt={[ar]:o.FUNC_ADD,[EE]:o.FUNC_SUBTRACT,[TE]:o.FUNC_REVERSE_SUBTRACT};Nt[bE]=o.MIN,Nt[AE]=o.MAX;const ne={[RE]:o.ZERO,[CE]:o.ONE,[wE]:o.SRC_COLOR,[Mp]:o.SRC_ALPHA,[PE]:o.SRC_ALPHA_SATURATE,[LE]:o.DST_COLOR,[UE]:o.DST_ALPHA,[DE]:o.ONE_MINUS_SRC_COLOR,[Ep]:o.ONE_MINUS_SRC_ALPHA,[OE]:o.ONE_MINUS_DST_COLOR,[NE]:o.ONE_MINUS_DST_ALPHA,[zE]:o.CONSTANT_COLOR,[BE]:o.ONE_MINUS_CONSTANT_COLOR,[IE]:o.CONSTANT_ALPHA,[FE]:o.ONE_MINUS_CONSTANT_ALPHA};function F(k,Pt,ft,xt,zt,Ft,le,Je,yn,Ae){if(k===Ms){C===!0&&(vt(o.BLEND),C=!1);return}if(C===!1&&(ut(o.BLEND),C=!0),k!==ME){if(k!==S||Ae!==U){if((y!==ar||N!==ar)&&(o.blendEquation(o.FUNC_ADD),y=ar,N=ar),Ae)switch(k){case rr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sf:o.blendFunc(o.ONE,o.ONE);break;case Gv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Vv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case rr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sf:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Gv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Vv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}L=null,P=null,q=null,I=null,A.set(0,0,0),X=0,S=k,U=Ae}return}zt=zt||Pt,Ft=Ft||ft,le=le||xt,(Pt!==y||zt!==N)&&(o.blendEquationSeparate(Nt[Pt],Nt[zt]),y=Pt,N=zt),(ft!==L||xt!==P||Ft!==q||le!==I)&&(o.blendFuncSeparate(ne[ft],ne[xt],ne[Ft],ne[le]),L=ft,P=xt,q=Ft,I=le),(Je.equals(A)===!1||yn!==X)&&(o.blendColor(Je.r,Je.g,Je.b,yn),A.copy(Je),X=yn),S=k,U=!1}function Ze(k,Pt){k.side===ia?vt(o.CULL_FACE):ut(o.CULL_FACE);let ft=k.side===ai;Pt&&(ft=!ft),Yt(ft),k.blending===rr&&k.transparent===!1?F(Ms):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const xt=k.stencilWrite;d.setTest(xt),xt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Me(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):vt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(k){w!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),w=k)}function Gt(k){k!==yE?(ut(o.CULL_FACE),k!==H&&(k===Hv?o.cullFace(o.BACK):k===xE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):vt(o.CULL_FACE),H=k}function Ct(k){k!==lt&&(B&&o.lineWidth(k),lt=k)}function Me(k,Pt,ft){k?(ut(o.POLYGON_OFFSET_FILL),(it!==Pt||dt!==ft)&&(o.polygonOffset(Pt,ft),it=Pt,dt=ft)):vt(o.POLYGON_OFFSET_FILL)}function Wt(k){k?ut(o.SCISSOR_TEST):vt(o.SCISSOR_TEST)}function O(k){k===void 0&&(k=o.TEXTURE0+Y-1),ht!==k&&(o.activeTexture(k),ht=k)}function b(k,Pt,ft){ft===void 0&&(ht===null?ft=o.TEXTURE0+Y-1:ft=ht);let xt=gt[ft];xt===void 0&&(xt={type:void 0,texture:void 0},gt[ft]=xt),(xt.type!==k||xt.texture!==Pt)&&(ht!==ft&&(o.activeTexture(ft),ht=ft),o.bindTexture(k,Pt||ct[k]),xt.type=k,xt.texture=Pt)}function at(){const k=gt[ht];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function yt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(k){Jt.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),Jt.copy(k))}function Vt(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function ge(k,Pt){let ft=g.get(Pt);ft===void 0&&(ft=new WeakMap,g.set(Pt,ft));let xt=ft.get(k);xt===void 0&&(xt=o.getUniformBlockIndex(Pt,k.name),ft.set(k,xt))}function ue(k,Pt){const xt=g.get(Pt).get(k);p.get(Pt)!==xt&&(o.uniformBlockBinding(Pt,xt,k.__bindingPointIndex),p.set(Pt,xt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ht=null,gt={},m={},x=new WeakMap,M=[],T=null,C=!1,S=null,y=null,L=null,P=null,N=null,q=null,I=null,A=new oe(0,0,0),X=0,U=!1,w=null,H=null,lt=null,it=null,dt=null,Jt.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ut,disable:vt,bindFramebuffer:Bt,drawBuffers:Tt,useProgram:Et,setBlending:F,setMaterial:Ze,setFlipSided:Yt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Me,setScissorTest:Wt,activeTexture:O,bindTexture:b,unbindTexture:at,compressedTexImage2D:yt,compressedTexImage3D:St,texImage2D:Xt,texImage3D:te,updateUBOMapping:ge,uniformBlockBinding:ue,texStorage2D:_e,texStorage3D:bt,texSubImage2D:_t,texSubImage3D:jt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:It,scissor:ie,viewport:Vt,reset:Be}}function b2(o,e,i,r,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new re,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,b){return M?new OffscreenCanvas(O,b):lf("canvas")}function C(O,b,at){let yt=1;const St=Wt(O);if((St.width>at||St.height>at)&&(yt=at/Math.max(St.width,St.height)),yt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const _t=Math.floor(yt*St.width),jt=Math.floor(yt*St.height);m===void 0&&(m=T(_t,jt));const Ot=b?T(_t,jt):m;return Ot.width=_t,Ot.height=jt,Ot.getContext("2d").drawImage(O,0,0,_t,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+_t+"x"+jt+")."),Ot}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),O;return O}function S(O){return O.generateMipmaps}function y(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(O,b,at,yt,St=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _t=b;if(b===o.RED&&(at===o.FLOAT&&(_t=o.R32F),at===o.HALF_FLOAT&&(_t=o.R16F),at===o.UNSIGNED_BYTE&&(_t=o.R8)),b===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.R8UI),at===o.UNSIGNED_SHORT&&(_t=o.R16UI),at===o.UNSIGNED_INT&&(_t=o.R32UI),at===o.BYTE&&(_t=o.R8I),at===o.SHORT&&(_t=o.R16I),at===o.INT&&(_t=o.R32I)),b===o.RG&&(at===o.FLOAT&&(_t=o.RG32F),at===o.HALF_FLOAT&&(_t=o.RG16F),at===o.UNSIGNED_BYTE&&(_t=o.RG8)),b===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RG8UI),at===o.UNSIGNED_SHORT&&(_t=o.RG16UI),at===o.UNSIGNED_INT&&(_t=o.RG32UI),at===o.BYTE&&(_t=o.RG8I),at===o.SHORT&&(_t=o.RG16I),at===o.INT&&(_t=o.RG32I)),b===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),at===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),at===o.UNSIGNED_INT&&(_t=o.RGB32UI),at===o.BYTE&&(_t=o.RGB8I),at===o.SHORT&&(_t=o.RGB16I),at===o.INT&&(_t=o.RGB32I)),b===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),at===o.UNSIGNED_INT&&(_t=o.RGBA32UI),at===o.BYTE&&(_t=o.RGBA8I),at===o.SHORT&&(_t=o.RGBA16I),at===o.INT&&(_t=o.RGBA32I)),b===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),b===o.RGBA){const jt=St?rf:Ue.getTransfer(yt);at===o.FLOAT&&(_t=o.RGBA32F),at===o.HALF_FLOAT&&(_t=o.RGBA16F),at===o.UNSIGNED_BYTE&&(_t=jt===Fe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function N(O,b){let at;return O?b===null||b===ur||b===Uo?at=o.DEPTH24_STENCIL8:b===sa?at=o.DEPTH32F_STENCIL8:b===ql&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ur||b===Uo?at=o.DEPTH_COMPONENT24:b===sa?at=o.DEPTH_COMPONENT32F:b===ql&&(at=o.DEPTH_COMPONENT16),at}function q(O,b){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==mi&&O.minFilter!==Hi?Math.log2(Math.max(b.width,b.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?b.mipmaps.length:1}function I(O){const b=O.target;b.removeEventListener("dispose",I),X(b),b.isVideoTexture&&v.delete(b)}function A(O){const b=O.target;b.removeEventListener("dispose",A),w(b)}function X(O){const b=r.get(O);if(b.__webglInit===void 0)return;const at=O.source,yt=x.get(at);if(yt){const St=yt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&U(O),Object.keys(yt).length===0&&x.delete(at)}r.remove(O)}function U(O){const b=r.get(O);o.deleteTexture(b.__webglTexture);const at=O.source,yt=x.get(at);delete yt[b.__cacheKey],h.memory.textures--}function w(O){const b=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let St=0;St<b.__webglFramebuffer[yt].length;St++)o.deleteFramebuffer(b.__webglFramebuffer[yt][St]);else o.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[yt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const at=O.textures;for(let yt=0,St=at.length;yt<St;yt++){const _t=r.get(at[yt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),r.remove(at[yt])}r.remove(O)}let H=0;function lt(){H=0}function it(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function dt(O){const b=[];return b.push(O.wrapS),b.push(O.wrapT),b.push(O.wrapR||0),b.push(O.magFilter),b.push(O.minFilter),b.push(O.anisotropy),b.push(O.internalFormat),b.push(O.format),b.push(O.type),b.push(O.generateMipmaps),b.push(O.premultiplyAlpha),b.push(O.flipY),b.push(O.unpackAlignment),b.push(O.colorSpace),b.join()}function Y(O,b){const at=r.get(O);if(O.isVideoTexture&&Ct(O),O.isRenderTargetTexture===!1&&O.version>0&&at.__version!==O.version){const yt=O.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(at,O,b);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+b)}function B(O,b){const at=r.get(O);if(O.version>0&&at.__version!==O.version){D(at,O,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+b)}function $(O,b){const at=r.get(O);if(O.version>0&&at.__version!==O.version){D(at,O,b);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+b)}function V(O,b){const at=r.get(O);if(O.version>0&&at.__version!==O.version){j(at,O,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+b)}const ht={[Lp]:o.REPEAT,[La]:o.CLAMP_TO_EDGE,[Op]:o.MIRRORED_REPEAT},gt={[mi]:o.NEAREST,[ZE]:o.NEAREST_MIPMAP_NEAREST,[vc]:o.NEAREST_MIPMAP_LINEAR,[Hi]:o.LINEAR,[kd]:o.LINEAR_MIPMAP_NEAREST,[Ss]:o.LINEAR_MIPMAP_LINEAR},At={[tT]:o.NEVER,[rT]:o.ALWAYS,[eT]:o.LESS,[ox]:o.LEQUAL,[nT]:o.EQUAL,[sT]:o.GEQUAL,[iT]:o.GREATER,[aT]:o.NOTEQUAL};function kt(O,b){if(b.type===sa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Hi||b.magFilter===kd||b.magFilter===vc||b.magFilter===Ss||b.minFilter===Hi||b.minFilter===kd||b.minFilter===vc||b.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,ht[b.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,ht[b.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,ht[b.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,gt[b.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,gt[b.minFilter]),b.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mi||b.minFilter!==vc&&b.minFilter!==Ss||b.type===sa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(O,b){let at=!1;O.__webglInit===void 0&&(O.__webglInit=!0,b.addEventListener("dispose",I));const yt=b.source;let St=x.get(yt);St===void 0&&(St={},x.set(yt,St));const _t=dt(b);if(_t!==O.__cacheKey){St[_t]===void 0&&(St[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),St[_t].usedTimes++;const jt=St[O.__cacheKey];jt!==void 0&&(St[O.__cacheKey].usedTimes--,jt.usedTimes===0&&U(b)),O.__cacheKey=_t,O.__webglTexture=St[_t].texture}return at}function D(O,b,at){let yt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=o.TEXTURE_3D);const St=Jt(O,b),_t=b.source;i.bindTexture(yt,O.__webglTexture,o.TEXTURE0+at);const jt=r.get(_t);if(_t.version!==jt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Ot=Ue.getPrimaries(Ue.workingColorSpace),It=b.colorSpace===Na?null:Ue.getPrimaries(b.colorSpace),_e=b.colorSpace===Na||Ot===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let bt=C(b.image,!1,l.maxTextureSize);bt=Me(b,bt);const Xt=f.convert(b.format,b.colorSpace),te=f.convert(b.type);let ie=P(b.internalFormat,Xt,te,b.colorSpace,b.isVideoTexture);kt(yt,b);let Vt;const ge=b.mipmaps,ue=b.isVideoTexture!==!0,Be=jt.__version===void 0||St===!0,k=_t.dataReady,Pt=q(b,bt);if(b.isDepthTexture)ie=N(b.format===No,b.type),Be&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ie,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ie,bt.width,bt.height,0,Xt,te,null));else if(b.isDataTexture)if(ge.length>0){ue&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Vt=ge[ft],ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,Xt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ie,Vt.width,Vt.height,0,Xt,te,Vt.data);b.generateMipmaps=!1}else ue?(Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,bt.width,bt.height),k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Xt,te,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ie,bt.width,bt.height,0,Xt,te,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ue&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,ge[0].width,ge[0].height,bt.depth);for(let ft=0,xt=ge.length;ft<xt;ft++)if(Vt=ge[ft],b.format!==Gi)if(Xt!==null)if(ue){if(k)if(b.layerUpdates.size>0){const zt=my(Vt.width,Vt.height,b.format,b.type);for(const Ft of b.layerUpdates){const le=Vt.data.subarray(Ft*zt/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*zt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Ft,Vt.width,Vt.height,1,Xt,le)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,bt.depth,Xt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ie,Vt.width,Vt.height,bt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,bt.depth,Xt,te,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ie,Vt.width,Vt.height,bt.depth,0,Xt,te,Vt.data)}else{ue&&Be&&i.texStorage2D(o.TEXTURE_2D,Pt,ie,ge[0].width,ge[0].height);for(let ft=0,xt=ge.length;ft<xt;ft++)Vt=ge[ft],b.format!==Gi?Xt!==null?ue?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,Xt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ie,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,Xt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ie,Vt.width,Vt.height,0,Xt,te,Vt.data)}else if(b.isDataArrayTexture)if(ue){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ie,bt.width,bt.height,bt.depth),k)if(b.layerUpdates.size>0){const ft=my(bt.width,bt.height,b.format,b.type);for(const xt of b.layerUpdates){const zt=bt.data.subarray(xt*ft/bt.data.BYTES_PER_ELEMENT,(xt+1)*ft/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Xt,te,zt)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Xt,te,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ie,bt.width,bt.height,bt.depth,0,Xt,te,bt.data);else if(b.isData3DTexture)ue?(Be&&i.texStorage3D(o.TEXTURE_3D,Pt,ie,bt.width,bt.height,bt.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Xt,te,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ie,bt.width,bt.height,bt.depth,0,Xt,te,bt.data);else if(b.isFramebufferTexture){if(Be)if(ue)i.texStorage2D(o.TEXTURE_2D,Pt,ie,bt.width,bt.height);else{let ft=bt.width,xt=bt.height;for(let zt=0;zt<Pt;zt++)i.texImage2D(o.TEXTURE_2D,zt,ie,ft,xt,0,Xt,te,null),ft>>=1,xt>>=1}}else if(ge.length>0){if(ue&&Be){const ft=Wt(ge[0]);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ft.width,ft.height)}for(let ft=0,xt=ge.length;ft<xt;ft++)Vt=ge[ft],ue?k&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Xt,te,Vt):i.texImage2D(o.TEXTURE_2D,ft,ie,Xt,te,Vt);b.generateMipmaps=!1}else if(ue){if(Be){const ft=Wt(bt);i.texStorage2D(o.TEXTURE_2D,Pt,ie,ft.width,ft.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,te,bt)}else i.texImage2D(o.TEXTURE_2D,0,ie,Xt,te,bt);S(b)&&y(yt),jt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version}function j(O,b,at){if(b.image.length!==6)return;const yt=Jt(O,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+at);const _t=r.get(St);if(St.version!==_t.__version||yt===!0){i.activeTexture(o.TEXTURE0+at);const jt=Ue.getPrimaries(Ue.workingColorSpace),Ot=b.colorSpace===Na?null:Ue.getPrimaries(b.colorSpace),It=b.colorSpace===Na||jt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const _e=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,Xt=[];for(let xt=0;xt<6;xt++)!_e&&!bt?Xt[xt]=C(b.image[xt],!0,l.maxCubemapSize):Xt[xt]=bt?b.image[xt].image:b.image[xt],Xt[xt]=Me(b,Xt[xt]);const te=Xt[0],ie=f.convert(b.format,b.colorSpace),Vt=f.convert(b.type),ge=P(b.internalFormat,ie,Vt,b.colorSpace),ue=b.isVideoTexture!==!0,Be=_t.__version===void 0||yt===!0,k=St.dataReady;let Pt=q(b,te);kt(o.TEXTURE_CUBE_MAP,b);let ft;if(_e){ue&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,ge,te.width,te.height);for(let xt=0;xt<6;xt++){ft=Xt[xt].mipmaps;for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];b.format!==Gi?ie!==null?ue?k&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ie,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ge,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ie,Vt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ge,Ft.width,Ft.height,0,ie,Vt,Ft.data)}}}else{if(ft=b.mipmaps,ue&&Be){ft.length>0&&Pt++;const xt=Wt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,ge,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Xt[xt].width,Xt[xt].height,ie,Vt,Xt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,Xt[xt].width,Xt[xt].height,0,ie,Vt,Xt[xt].data);for(let zt=0;zt<ft.length;zt++){const le=ft[zt].image[xt].image;ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,le.width,le.height,ie,Vt,le.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ge,le.width,le.height,0,ie,Vt,le.data)}}else{ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ie,Vt,Xt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ge,ie,Vt,Xt[xt]);for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];ue?k&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ie,Vt,Ft.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ge,ie,Vt,Ft.image[xt])}}}S(b)&&y(o.TEXTURE_CUBE_MAP),_t.__version=St.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version}function ct(O,b,at,yt,St,_t){const jt=f.convert(at.format,at.colorSpace),Ot=f.convert(at.type),It=P(at.internalFormat,jt,Ot,at.colorSpace),_e=r.get(b),bt=r.get(at);if(bt.__renderTarget=b,!_e.__hasExternalTextures){const Xt=Math.max(1,b.width>>_t),te=Math.max(1,b.height>>_t);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,_t,It,Xt,te,b.depth,0,jt,Ot,null):i.texImage2D(St,_t,It,Xt,te,0,jt,Ot,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Gt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,yt,St,bt.__webglTexture,0,Yt(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,yt,St,bt.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(O,b,at){if(o.bindRenderbuffer(o.RENDERBUFFER,O),b.depthBuffer){const yt=b.depthTexture,St=yt&&yt.isDepthTexture?yt.type:null,_t=N(b.stencilBuffer,St),jt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=Yt(b);Gt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot,_t,b.width,b.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot,_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,O)}else{const yt=b.textures;for(let St=0;St<yt.length;St++){const _t=yt[St],jt=f.convert(_t.format,_t.colorSpace),Ot=f.convert(_t.type),It=P(_t.internalFormat,jt,Ot,_t.colorSpace),_e=Yt(b);at&&Gt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,It,b.width,b.height):Gt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,It,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,It,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function vt(O,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=r.get(b.depthTexture);yt.__renderTarget=b,(!yt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const St=yt.__webglTexture,_t=Yt(b);if(b.depthTexture.format===Ao)Gt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(b.depthTexture.format===No)Gt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Bt(O){const b=r.get(O),at=O.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==O.depthTexture){const yt=O.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",St)};yt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=yt}if(O.depthTexture&&!b.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");vt(b.__webglFramebuffer,O)}else if(at){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=o.createRenderbuffer(),ut(b.__webglDepthbuffer[yt],O,!1);else{const St=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[yt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,_t)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ut(b.__webglDepthbuffer,O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(O,b,at){const yt=r.get(O);b!==void 0&&ct(yt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Bt(O)}function Et(O){const b=O.texture,at=r.get(O),yt=r.get(b);O.addEventListener("dispose",A);const St=O.textures,_t=O.isWebGLCubeRenderTarget===!0,jt=St.length>1;if(jt||(yt.__webglTexture===void 0&&(yt.__webglTexture=o.createTexture()),yt.__version=b.version,h.memory.textures++),_t){at.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0){at.__webglFramebuffer[Ot]=[];for(let It=0;It<b.mipmaps.length;It++)at.__webglFramebuffer[Ot][It]=o.createFramebuffer()}else at.__webglFramebuffer[Ot]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){at.__webglFramebuffer=[];for(let Ot=0;Ot<b.mipmaps.length;Ot++)at.__webglFramebuffer[Ot]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Ot=0,It=St.length;Ot<It;Ot++){const _e=r.get(St[Ot]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Ot=0;Ot<St.length;Ot++){const It=St[Ot];at.__webglColorRenderbuffer[Ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot]);const _e=f.convert(It.format,It.colorSpace),bt=f.convert(It.type),Xt=P(It.internalFormat,_e,bt,It.colorSpace,O.isXRRenderTarget===!0),te=Yt(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Xt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,at.__webglColorRenderbuffer[Ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ut(at.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,yt.__webglTexture),kt(o.TEXTURE_CUBE_MAP,b);for(let Ot=0;Ot<6;Ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)ct(at.__webglFramebuffer[Ot][It],O,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,It);else ct(at.__webglFramebuffer[Ot],O,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Ot=0,It=St.length;Ot<It;Ot++){const _e=St[Ot],bt=r.get(_e);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),kt(o.TEXTURE_2D,_e),ct(at.__webglFramebuffer,O,_e,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,0),S(_e)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Ot=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ot=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ot,yt.__webglTexture),kt(Ot,b),b.mipmaps&&b.mipmaps.length>0)for(let It=0;It<b.mipmaps.length;It++)ct(at.__webglFramebuffer[It],O,b,o.COLOR_ATTACHMENT0,Ot,It);else ct(at.__webglFramebuffer,O,b,o.COLOR_ATTACHMENT0,Ot,0);S(b)&&y(Ot),i.unbindTexture()}O.depthBuffer&&Bt(O)}function Nt(O){const b=O.textures;for(let at=0,yt=b.length;at<yt;at++){const St=b[at];if(S(St)){const _t=L(O),jt=r.get(St).__webglTexture;i.bindTexture(_t,jt),y(_t),i.unbindTexture()}}}const ne=[],F=[];function Ze(O){if(O.samples>0){if(Gt(O)===!1){const b=O.textures,at=O.width,yt=O.height;let St=o.COLOR_BUFFER_BIT;const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=r.get(O),Ot=b.length>1;if(Ot)for(let It=0;It<b.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let It=0;It<b.length;It++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[It]);const _e=r.get(b[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,at,yt,0,0,at,yt,St,o.NEAREST),p===!0&&(ne.length=0,F.length=0,ne.push(o.COLOR_ATTACHMENT0+It),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ne.push(_t),F.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,F)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ne))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ot)for(let It=0;It<b.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,jt.__webglColorRenderbuffer[It]);const _e=r.get(b[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const b=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Yt(O){return Math.min(l.maxSamples,O.samples)}function Gt(O){const b=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ct(O){const b=h.render.frame;v.get(O)!==b&&(v.set(O,b),O.update())}function Me(O,b){const at=O.colorSpace,yt=O.format,St=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||at!==Lo&&at!==Na&&(Ue.getTransfer(at)===Fe?(yt!==Gi||St!==za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),b}function Wt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(g.width=O.naturalWidth||O.width,g.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(g.width=O.displayWidth,g.height=O.displayHeight):(g.width=O.width,g.height=O.height),g}this.allocateTextureUnit=it,this.resetTextureUnits=lt,this.setTexture2D=Y,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Tt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Gt}function A2(o,e){function i(r,l=Na){let f;const h=Ue.getTransfer(l);if(r===za)return o.UNSIGNED_BYTE;if(r===pm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===mm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===tx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Jy)return o.BYTE;if(r===$y)return o.SHORT;if(r===ql)return o.UNSIGNED_SHORT;if(r===dm)return o.INT;if(r===ur)return o.UNSIGNED_INT;if(r===sa)return o.FLOAT;if(r===Yl)return o.HALF_FLOAT;if(r===ex)return o.ALPHA;if(r===nx)return o.RGB;if(r===Gi)return o.RGBA;if(r===ix)return o.LUMINANCE;if(r===ax)return o.LUMINANCE_ALPHA;if(r===Ao)return o.DEPTH_COMPONENT;if(r===No)return o.DEPTH_STENCIL;if(r===gm)return o.RED;if(r===_m)return o.RED_INTEGER;if(r===sx)return o.RG;if(r===vm)return o.RG_INTEGER;if(r===ym)return o.RGBA_INTEGER;if(r===Zc||r===Qc||r===Kc||r===Jc)if(h===Fe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Zc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Zc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pp||r===zp||r===Bp||r===Ip)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Pp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ip)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp||r===Hp||r===Gp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Fp||r===Hp)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Gp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vp||r===Xp||r===kp||r===qp||r===Yp||r===Wp||r===jp||r===Zp||r===Qp||r===Kp||r===Jp||r===$p||r===tm||r===em)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Vp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$p)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===tm)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===em)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$c||r===nm||r===im)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===$c)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===nm)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===im)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rx||r===am||r===sm||r===rm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===$c)return f.COMPRESSED_RED_RGTC1_EXT;if(r===am)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sm)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Uo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class w2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Gn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ra({vertexShader:R2,fragmentShader:C2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Vi(new jl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D2 extends fr{constructor(e,i){super();const r=this;let l=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,m=null,x=null,M=null,T=null;const C=new w2,S=i.getContextAttributes();let y=null,L=null;const P=[],N=[],q=new re;let I=null;const A=new Ai;A.viewport=new on;const X=new Ai;X.viewport=new on;const U=[A,X],w=new QT;let H=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let j=P[D];return j===void 0&&(j=new fp,P[D]=j),j.getTargetRaySpace()},this.getControllerGrip=function(D){let j=P[D];return j===void 0&&(j=new fp,P[D]=j),j.getGripSpace()},this.getHand=function(D){let j=P[D];return j===void 0&&(j=new fp,P[D]=j),j.getHandSpace()};function it(D){const j=N.indexOf(D.inputSource);if(j===-1)return;const ct=P[j];ct!==void 0&&(ct.update(D.inputSource,D.frame,g||h),ct.dispatchEvent({type:D.type,data:D.inputSource}))}function dt(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",Y);for(let D=0;D<P.length;D++){const j=N[D];j!==null&&(N[D]=null,P[D].disconnect(j))}H=null,lt=null,C.reset(),e.setRenderTarget(y),M=null,x=null,m=null,l=null,L=null,Jt.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(q.width,q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(D){g=D},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(q),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ut=null,vt=null;S.depth&&(vt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ct=S.stencil?No:Ao,ut=S.stencil?Uo:ur);const Bt={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:f};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(Bt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new cr(x.textureWidth,x.textureHeight,{format:Gi,type:za,depthTexture:new Mx(x.textureWidth,x.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,ct),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new cr(M.framebufferWidth,M.framebufferHeight,{format:Gi,type:za,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await l.requestReferenceSpace(d),Jt.setContext(l),Jt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function Y(D){for(let j=0;j<D.removed.length;j++){const ct=D.removed[j],ut=N.indexOf(ct);ut>=0&&(N[ut]=null,P[ut].disconnect(ct))}for(let j=0;j<D.added.length;j++){const ct=D.added[j];let ut=N.indexOf(ct);if(ut===-1){for(let Bt=0;Bt<P.length;Bt++)if(Bt>=N.length){N.push(ct),ut=Bt;break}else if(N[Bt]===null){N[Bt]=ct,ut=Bt;break}if(ut===-1)break}const vt=P[ut];vt&&vt.connect(ct)}}const B=new J,$=new J;function V(D,j,ct){B.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(ct.matrixWorld);const ut=B.distanceTo($),vt=j.projectionMatrix.elements,Bt=ct.projectionMatrix.elements,Tt=vt[14]/(vt[10]-1),Et=vt[14]/(vt[10]+1),Nt=(vt[9]+1)/vt[5],ne=(vt[9]-1)/vt[5],F=(vt[8]-1)/vt[0],Ze=(Bt[8]+1)/Bt[0],Yt=Tt*F,Gt=Tt*Ze,Ct=ut/(-F+Ze),Me=Ct*-F;if(j.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Me),D.translateZ(Ct),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),vt[10]===-1)D.projectionMatrix.copy(j.projectionMatrix),D.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Wt=Tt+Ct,O=Et+Ct,b=Yt-Me,at=Gt+(ut-Me),yt=Nt*Et/O*Wt,St=ne*Et/O*Wt;D.projectionMatrix.makePerspective(b,at,yt,St,Wt,O),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ht(D,j){j===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(j.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let j=D.near,ct=D.far;C.texture!==null&&(C.depthNear>0&&(j=C.depthNear),C.depthFar>0&&(ct=C.depthFar)),w.near=X.near=A.near=j,w.far=X.far=A.far=ct,(H!==w.near||lt!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),H=w.near,lt=w.far),A.layers.mask=D.layers.mask|2,X.layers.mask=D.layers.mask|4,w.layers.mask=A.layers.mask|X.layers.mask;const ut=D.parent,vt=w.cameras;ht(w,ut);for(let Bt=0;Bt<vt.length;Bt++)ht(vt[Bt],ut);vt.length===2?V(w,A,X):w.projectionMatrix.copy(A.projectionMatrix),gt(D,w,ut)};function gt(D,j,ct){ct===null?D.matrix.copy(j.matrixWorld):(D.matrix.copy(ct.matrixWorld),D.matrix.invert(),D.matrix.multiply(j.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(j.projectionMatrix),D.projectionMatrixInverse.copy(j.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=lm*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(D){p=D,x!==null&&(x.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(w)};let At=null;function kt(D,j){if(v=j.getViewerPose(g||h),T=j,v!==null){const ct=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let ut=!1;ct.length!==w.cameras.length&&(w.cameras.length=0,ut=!0);for(let Tt=0;Tt<ct.length;Tt++){const Et=ct[Tt];let Nt=null;if(M!==null)Nt=M.getViewport(Et);else{const F=m.getViewSubImage(x,Et);Nt=F.viewport,Tt===0&&(e.setRenderTargetTextures(L,F.colorTexture,x.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(L))}let ne=U[Tt];ne===void 0&&(ne=new Ai,ne.layers.enable(Tt),ne.viewport=new on,U[Tt]=ne),ne.matrix.fromArray(Et.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Et.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Tt===0&&(w.matrix.copy(ne.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ut===!0&&w.cameras.push(ne)}const vt=l.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Tt=m.getDepthInformation(ct[0]);Tt&&Tt.isValid&&Tt.texture&&C.init(e,Tt,l.renderState)}}for(let ct=0;ct<P.length;ct++){const ut=N[ct],vt=P[ct];ut!==null&&vt!==void 0&&vt.update(ut,j,g||h)}At&&At(D,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),T=null}const Jt=new Ex;Jt.setAnimationLoop(kt),this.setAnimationLoop=function(D){At=D},this.dispose=function(){}}}const tr=new Ba,U2=new qe;function N2(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,mx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,L,P,N){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,N)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),C(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,L,P):y.isSpriteMaterial?g(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ai&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ai&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const L=e.get(y),P=L.envMap,N=L.envMapRotation;P&&(S.envMap.value=P,tr.copy(N),tr.x*=-1,tr.y*=-1,tr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),S.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(tr)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,L,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*L,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,L){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ai&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function C(S,y){const L=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function L2(o,e,i,r){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,P){const N=P.program;r.uniformBlockBinding(L,N)}function g(L,P){let N=l[L.id];N===void 0&&(T(L),N=v(L),l[L.id]=N,L.addEventListener("dispose",S));const q=P.program;r.updateUBOMapping(L,q);const I=e.render.frame;f[L.id]!==I&&(x(L),f[L.id]=I)}function v(L){const P=m();L.__bindingPointIndex=P;const N=o.createBuffer(),q=L.__size,I=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,q,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,N),N}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const P=l[L.id],N=L.uniforms,q=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,A=N.length;I<A;I++){const X=Array.isArray(N[I])?N[I]:[N[I]];for(let U=0,w=X.length;U<w;U++){const H=X[U];if(M(H,I,U,q)===!0){const lt=H.__offset,it=Array.isArray(H.value)?H.value:[H.value];let dt=0;for(let Y=0;Y<it.length;Y++){const B=it[Y],$=C(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,lt+dt,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,dt),dt+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,P,N,q){const I=L.value,A=P+"_"+N;if(q[A]===void 0)return typeof I=="number"||typeof I=="boolean"?q[A]=I:q[A]=I.clone(),!0;{const X=q[A];if(typeof I=="number"||typeof I=="boolean"){if(X!==I)return q[A]=I,!0}else if(X.equals(I)===!1)return X.copy(I),!0}return!1}function T(L){const P=L.uniforms;let N=0;const q=16;for(let A=0,X=P.length;A<X;A++){const U=Array.isArray(P[A])?P[A]:[P[A]];for(let w=0,H=U.length;w<H;w++){const lt=U[w],it=Array.isArray(lt.value)?lt.value:[lt.value];for(let dt=0,Y=it.length;dt<Y;dt++){const B=it[dt],$=C(B),V=N%q,ht=V%$.boundary,gt=V+ht;N+=ht,gt!==0&&q-gt<$.storage&&(N+=q-gt),lt.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=N,N+=$.storage}}}const I=N%q;return I>0&&(N+=q-I),L.__size=N,L.__cache={},this}function C(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function S(L){const P=L.target;P.removeEventListener("dispose",S);const N=h.indexOf(P.__bindingPointIndex);h.splice(N,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function y(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},f={}}return{bind:p,update:g,dispose:y}}class O2{constructor(e={}){const{canvas:i=uT(),context:r=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),C=new Int32Array(4);let S=null,y=null;const L=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=Es,this.toneMappingExposure=1;const N=this;let q=!1,I=0,A=0,X=null,U=-1,w=null;const H=new on,lt=new on;let it=null;const dt=new oe(0);let Y=0,B=i.width,$=i.height,V=1,ht=null,gt=null;const At=new on(0,0,B,$),kt=new on(0,0,B,$);let Jt=!1;const D=new xx;let j=!1,ct=!1;this.transmissionResolutionScale=1;const ut=new qe,vt=new qe,Bt=new J,Tt=new on,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function ne(){return X===null?V:1}let F=r;function Ze(R,K){return i.getContext(R,K)}try{const R={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${hm}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),F===null){const K="webgl2";if(F=Ze(K,R),F===null)throw Ze(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Yt,Gt,Ct,Me,Wt,O,b,at,yt,St,_t,jt,Ot,It,_e,bt,Xt,te,ie,Vt,ge,ue,Be,k;function Pt(){Yt=new kA(F),Yt.init(),ue=new A2(F,Yt),Gt=new BA(F,Yt,e,ue),Ct=new T2(F,Yt),Gt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),Me=new WA(F),Wt=new f2,O=new b2(F,Yt,Ct,Wt,Gt,ue,Me),b=new FA(N),at=new XA(N),yt=new $T(F),Be=new PA(F,yt),St=new qA(F,yt,Me,Be),_t=new ZA(F,St,yt,Me),ie=new jA(F,Gt,O),bt=new IA(Wt),jt=new c2(N,b,at,Yt,Gt,Be,bt),Ot=new N2(N,Wt),It=new d2,_e=new y2(Yt),te=new OA(N,b,at,Ct,_t,M,p),Xt=new M2(N,_t,Gt),k=new L2(F,Me,Gt,Ct),Vt=new zA(F,Yt,Me),ge=new YA(F,Yt,Me),Me.programs=jt.programs,N.capabilities=Gt,N.extensions=Yt,N.properties=Wt,N.renderLists=It,N.shadowMap=Xt,N.state=Ct,N.info=Me}Pt();const ft=new D2(N,F);this.xr=ft,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(B,$,!1))},this.getSize=function(R){return R.set(B,$)},this.setSize=function(R,K,rt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,$=K,i.width=Math.floor(R*V),i.height=Math.floor(K*V),rt===!0&&(i.style.width=R+"px",i.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(B*V,$*V).floor()},this.setDrawingBufferSize=function(R,K,rt){B=R,$=K,V=rt,i.width=Math.floor(R*rt),i.height=Math.floor(K*rt),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(At)},this.setViewport=function(R,K,rt,ot){R.isVector4?At.set(R.x,R.y,R.z,R.w):At.set(R,K,rt,ot),Ct.viewport(H.copy(At).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(kt)},this.setScissor=function(R,K,rt,ot){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,K,rt,ot),Ct.scissor(lt.copy(kt).multiplyScalar(V).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(R){Ct.setScissorTest(Jt=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,rt=!0){let ot=0;if(R){let tt=!1;if(X!==null){const Mt=X.texture.format;tt=Mt===ym||Mt===vm||Mt===_m}if(tt){const Mt=X.texture.type,wt=Mt===za||Mt===ur||Mt===ql||Mt===Uo||Mt===pm||Mt===mm,Rt=te.getClearColor(),Ut=te.getClearAlpha(),$t=Rt.r,ae=Rt.g,Kt=Rt.b;wt?(T[0]=$t,T[1]=ae,T[2]=Kt,T[3]=Ut,F.clearBufferuiv(F.COLOR,0,T)):(C[0]=$t,C[1]=ae,C[2]=Kt,C[3]=Ut,F.clearBufferiv(F.COLOR,0,C))}else ot|=F.COLOR_BUFFER_BIT}K&&(ot|=F.DEPTH_BUFFER_BIT),rt&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),te.dispose(),It.dispose(),_e.dispose(),Wt.dispose(),b.dispose(),at.dispose(),_t.dispose(),Be.dispose(),k.dispose(),jt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",zn),ft.removeEventListener("sessionend",Zl),la.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const R=Me.autoReset,K=Xt.enabled,rt=Xt.autoUpdate,ot=Xt.needsUpdate,tt=Xt.type;Pt(),Me.autoReset=R,Xt.enabled=K,Xt.autoUpdate=rt,Xt.needsUpdate=ot,Xt.type=tt}function Ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function le(R){const K=R.target;K.removeEventListener("dispose",le),Je(K)}function Je(R){yn(R),Wt.remove(R)}function yn(R){const K=Wt.get(R).programs;K!==void 0&&(K.forEach(function(rt){jt.releaseProgram(rt)}),R.isShaderMaterial&&jt.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,rt,ot,tt,Mt){K===null&&(K=Et);const wt=tt.isMesh&&tt.matrixWorld.determinant()<0,Rt=hf(R,K,rt,ot,tt);Ct.setMaterial(ot,wt);let Ut=rt.index,$t=1;if(ot.wireframe===!0){if(Ut=St.getWireframeAttribute(rt),Ut===void 0)return;$t=2}const ae=rt.drawRange,Kt=rt.attributes.position;let Re=ae.start*$t,we=(ae.start+ae.count)*$t;Mt!==null&&(Re=Math.max(Re,Mt.start*$t),we=Math.min(we,(Mt.start+Mt.count)*$t)),Ut!==null?(Re=Math.max(Re,0),we=Math.min(we,Ut.count)):Kt!=null&&(Re=Math.max(Re,0),we=Math.min(we,Kt.count));const Ye=we-Re;if(Ye<0||Ye===1/0)return;Be.setup(tt,ot,Rt,rt,Ut);let Ve,ve=Vt;if(Ut!==null&&(Ve=yt.get(Ut),ve=ge,ve.setIndex(Ve)),tt.isMesh)ot.wireframe===!0?(Ct.setLineWidth(ot.wireframeLinewidth*ne()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(tt.isLine){let Zt=ot.linewidth;Zt===void 0&&(Zt=1),Ct.setLineWidth(Zt*ne()),tt.isLineSegments?ve.setMode(F.LINES):tt.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else tt.isPoints?ve.setMode(F.POINTS):tt.isSprite&&ve.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ve.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Zt=tt._multiDrawStarts,$e=tt._multiDrawCounts,Ee=tt._multiDrawCount,Sn=Ut?yt.get(Ut).bytesPerElement:1,Ke=Wt.get(ot).currentProgram.getUniforms();for(let Bn=0;Bn<Ee;Bn++)Ke.setValue(F,"_gl_DrawID",Bn),ve.render(Zt[Bn]/Sn,$e[Bn])}else if(tt.isInstancedMesh)ve.renderInstances(Re,Ye,tt.count);else if(rt.isInstancedBufferGeometry){const Zt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$e=Math.min(rt.instanceCount,Zt);ve.renderInstances(Re,Ye,$e)}else ve.render(Re,Ye)};function Ae(R,K,rt){R.transparent===!0&&R.side===ia&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,ca(R,K,rt),R.side=bs,R.needsUpdate=!0,ca(R,K,rt),R.side=ia):ca(R,K,rt)}this.compile=function(R,K,rt=null){rt===null&&(rt=R),y=_e.get(rt),y.init(K),P.push(y),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),R!==rt&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ot=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Mt=tt.material;if(Mt)if(Array.isArray(Mt))for(let wt=0;wt<Mt.length;wt++){const Rt=Mt[wt];Ae(Rt,rt,tt),ot.add(Rt)}else Ae(Mt,rt,tt),ot.add(Mt)}),y=P.pop(),ot},this.compileAsync=function(R,K,rt=null){const ot=this.compile(R,K,rt);return new Promise(tt=>{function Mt(){if(ot.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&ot.delete(wt)}),ot.size===0){tt(R);return}setTimeout(Mt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Qe=null;function xn(R){Qe&&Qe(R)}function zn(){la.stop()}function Zl(){la.start()}const la=new Ex;la.setAnimationLoop(xn),typeof self<"u"&&la.setContext(self),this.setAnimationLoop=function(R){Qe=R,ft.setAnimationLoop(R),R===null?la.stop():la.start()},ft.addEventListener("sessionstart",zn),ft.addEventListener("sessionend",Zl),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,K,X),y=_e.get(R,P.length),y.init(K),P.push(y),vt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.setFromProjectionMatrix(vt),ct=this.localClippingEnabled,j=bt.init(this.clippingPlanes,ct),S=It.get(R,L.length),S.init(),L.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Mt=N.xr.getDepthSensingMesh();Mt!==null&&Io(Mt,K,-1/0,N.sortObjects)}Io(R,K,0,N.sortObjects),S.finish(),N.sortObjects===!0&&S.sort(ht,gt),Nt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Nt&&te.addToRenderList(S,R),this.info.render.frame++,j===!0&&bt.beginShadows();const rt=y.state.shadowsArray;Xt.render(rt,R,K),j===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=S.opaque,tt=S.transmissive;if(y.setupLights(),K.isArrayCamera){const Mt=K.cameras;if(tt.length>0)for(let wt=0,Rt=Mt.length;wt<Rt;wt++){const Ut=Mt[wt];Rs(ot,tt,R,Ut)}Nt&&te.render(R);for(let wt=0,Rt=Mt.length;wt<Rt;wt++){const Ut=Mt[wt];As(S,R,Ut,Ut.viewport)}}else tt.length>0&&Rs(ot,tt,R,K),Nt&&te.render(R),As(S,R,K);X!==null&&A===0&&(O.updateMultisampleRenderTarget(X),O.updateRenderTargetMipmap(X)),R.isScene===!0&&R.onAfterRender(N,R,K),Be.resetDefaultState(),U=-1,w=null,P.pop(),P.length>0?(y=P[P.length-1],j===!0&&bt.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Io(R,K,rt,ot){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||D.intersectsSprite(R)){ot&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);const wt=_t.update(R),Rt=R.material;Rt.visible&&S.push(R,wt,Rt,rt,Tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||D.intersectsObject(R))){const wt=_t.update(R),Rt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Tt.copy(wt.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){const Ut=wt.groups;for(let $t=0,ae=Ut.length;$t<ae;$t++){const Kt=Ut[$t],Re=Rt[Kt.materialIndex];Re&&Re.visible&&S.push(R,wt,Re,rt,Tt.z,Kt)}}else Rt.visible&&S.push(R,wt,Rt,rt,Tt.z,null)}}const Mt=R.children;for(let wt=0,Rt=Mt.length;wt<Rt;wt++)Io(Mt[wt],K,rt,ot)}function As(R,K,rt,ot){const tt=R.opaque,Mt=R.transmissive,wt=R.transparent;y.setupLightsView(rt),j===!0&&bt.setGlobalState(N.clippingPlanes,rt),ot&&Ct.viewport(H.copy(ot)),tt.length>0&&ua(tt,K,rt),Mt.length>0&&ua(Mt,K,rt),wt.length>0&&ua(wt,K,rt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Rs(R,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ot.id]===void 0&&(y.state.transmissionRenderTarget[ot.id]=new cr(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Yl:za,minFilter:Ss,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Mt=y.state.transmissionRenderTarget[ot.id],wt=ot.viewport||H;Mt.setSize(wt.z*N.transmissionResolutionScale,wt.w*N.transmissionResolutionScale);const Rt=N.getRenderTarget();N.setRenderTarget(Mt),N.getClearColor(dt),Y=N.getClearAlpha(),Y<1&&N.setClearColor(16777215,.5),N.clear(),Nt&&te.render(rt);const Ut=N.toneMapping;N.toneMapping=Es;const $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),y.setupLightsView(ot),j===!0&&bt.setGlobalState(N.clippingPlanes,ot),ua(R,rt,ot),O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Kt=0,Re=K.length;Kt<Re;Kt++){const we=K[Kt],Ye=we.object,Ve=we.geometry,ve=we.material,Zt=we.group;if(ve.side===ia&&Ye.layers.test(ot.layers)){const $e=ve.side;ve.side=ai,ve.needsUpdate=!0,Xi(Ye,rt,ot,Ve,ve,Zt),ve.side=$e,ve.needsUpdate=!0,ae=!0}}ae===!0&&(O.updateMultisampleRenderTarget(Mt),O.updateRenderTargetMipmap(Mt))}N.setRenderTarget(Rt),N.setClearColor(dt,Y),$t!==void 0&&(ot.viewport=$t),N.toneMapping=Ut}function ua(R,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let tt=0,Mt=R.length;tt<Mt;tt++){const wt=R[tt],Rt=wt.object,Ut=wt.geometry,$t=ot===null?wt.material:ot,ae=wt.group;Rt.layers.test(rt.layers)&&Xi(Rt,K,rt,Ut,$t,ae)}}function Xi(R,K,rt,ot,tt,Mt){R.onBeforeRender(N,K,rt,ot,tt,Mt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(N,K,rt,ot,R,Mt),tt.transparent===!0&&tt.side===ia&&tt.forceSinglePass===!1?(tt.side=ai,tt.needsUpdate=!0,N.renderBufferDirect(rt,K,ot,tt,R,Mt),tt.side=bs,tt.needsUpdate=!0,N.renderBufferDirect(rt,K,ot,tt,R,Mt),tt.side=ia):N.renderBufferDirect(rt,K,ot,tt,R,Mt),R.onAfterRender(N,K,rt,ot,tt,Mt)}function ca(R,K,rt){K.isScene!==!0&&(K=Et);const ot=Wt.get(R),tt=y.state.lights,Mt=y.state.shadowsArray,wt=tt.state.version,Rt=jt.getParameters(R,tt.state,Mt,K,rt),Ut=jt.getProgramCacheKey(Rt);let $t=ot.programs;ot.environment=R.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(R.isMeshStandardMaterial?at:b).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",le),$t=new Map,ot.programs=$t);let ae=$t.get(Ut);if(ae!==void 0){if(ot.currentProgram===ae&&ot.lightsStateVersion===wt)return Fo(R,Rt),ae}else Rt.uniforms=jt.getUniforms(R),R.onBeforeCompile(Rt,N),ae=jt.acquireProgram(Rt,Ut),$t.set(Ut,ae),ot.uniforms=Rt.uniforms;const Kt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=bt.uniform),Fo(R,Rt),ot.needsLights=Ho(R),ot.lightsStateVersion=wt,ot.needsLights&&(Kt.ambientLightColor.value=tt.state.ambient,Kt.lightProbe.value=tt.state.probe,Kt.directionalLights.value=tt.state.directional,Kt.directionalLightShadows.value=tt.state.directionalShadow,Kt.spotLights.value=tt.state.spot,Kt.spotLightShadows.value=tt.state.spotShadow,Kt.rectAreaLights.value=tt.state.rectArea,Kt.ltc_1.value=tt.state.rectAreaLTC1,Kt.ltc_2.value=tt.state.rectAreaLTC2,Kt.pointLights.value=tt.state.point,Kt.pointLightShadows.value=tt.state.pointShadow,Kt.hemisphereLights.value=tt.state.hemi,Kt.directionalShadowMap.value=tt.state.directionalShadowMap,Kt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Kt.spotShadowMap.value=tt.state.spotShadowMap,Kt.spotLightMatrix.value=tt.state.spotLightMatrix,Kt.spotLightMap.value=tt.state.spotLightMap,Kt.pointShadowMap.value=tt.state.pointShadowMap,Kt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ot.currentProgram=ae,ot.uniformsList=null,ae}function Ia(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=ef.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Fo(R,K){const rt=Wt.get(R);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function hf(R,K,rt,ot,tt){K.isScene!==!0&&(K=Et),O.resetTextureUnits();const Mt=K.fog,wt=ot.isMeshStandardMaterial?K.environment:null,Rt=X===null?N.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Lo,Ut=(ot.isMeshStandardMaterial?at:b).get(ot.envMap||wt),$t=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Kt=!!rt.morphAttributes.position,Re=!!rt.morphAttributes.normal,we=!!rt.morphAttributes.color;let Ye=Es;ot.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ye=N.toneMapping);const Ve=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ve=Ve!==void 0?Ve.length:0,Zt=Wt.get(ot),$e=y.state.lights;if(j===!0&&(ct===!0||R!==w)){const Rn=R===w&&ot.id===U;bt.setState(ot,R,Rn)}let Ee=!1;ot.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==$e.state.version||Zt.outputColorSpace!==Rt||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==Ut||ot.fog===!0&&Zt.fog!==Mt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==bt.numPlanes||Zt.numIntersection!==bt.numIntersection)||Zt.vertexAlphas!==$t||Zt.vertexTangents!==ae||Zt.morphTargets!==Kt||Zt.morphNormals!==Re||Zt.morphColors!==we||Zt.toneMapping!==Ye||Zt.morphTargetsCount!==ve)&&(Ee=!0):(Ee=!0,Zt.__version=ot.version);let Sn=Zt.currentProgram;Ee===!0&&(Sn=ca(ot,K,tt));let Ke=!1,Bn=!1,Fa=!1;const Xe=Sn.getUniforms(),ln=Zt.uniforms;if(Ct.useProgram(Sn.program)&&(Ke=!0,Bn=!0,Fa=!0),ot.id!==U&&(U=ot.id,Bn=!0),Ke||w!==R){Ct.buffers.depth.getReversed()?(ut.copy(R.projectionMatrix),fT(ut),hT(ut),Xe.setValue(F,"projectionMatrix",ut)):Xe.setValue(F,"projectionMatrix",R.projectionMatrix),Xe.setValue(F,"viewMatrix",R.matrixWorldInverse);const Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(F,Bt.setFromMatrixPosition(R.matrixWorld)),Gt.logarithmicDepthBuffer&&Xe.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Xe.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Bn=!0,Fa=!0)}if(tt.isSkinnedMesh){Xe.setOptional(F,tt,"bindMatrix"),Xe.setOptional(F,tt,"bindMatrixInverse");const Rn=tt.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(F,"boneTexture",Rn.boneTexture,O))}tt.isBatchedMesh&&(Xe.setOptional(F,tt,"batchingTexture"),Xe.setValue(F,"batchingTexture",tt._matricesTexture,O),Xe.setOptional(F,tt,"batchingIdTexture"),Xe.setValue(F,"batchingIdTexture",tt._indirectTexture,O),Xe.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Xe.setValue(F,"batchingColorTexture",tt._colorsTexture,O));const pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ie.update(tt,rt,Sn),(Bn||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,Xe.setValue(F,"receiveShadow",tt.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ln.envMap.value=Ut,ln.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(ln.envMapIntensity.value=K.environmentIntensity),Bn&&(Xe.setValue(F,"toneMappingExposure",N.toneMappingExposure),Zt.needsLights&&Ql(ln,Fa),Mt&&ot.fog===!0&&Ot.refreshFogUniforms(ln,Mt),Ot.refreshMaterialUniforms(ln,ot,V,$,y.state.transmissionRenderTarget[R.id]),ef.upload(F,Ia(Zt),ln,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(ef.upload(F,Ia(Zt),ln,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Xe.setValue(F,"center",tt.center),Xe.setValue(F,"modelViewMatrix",tt.modelViewMatrix),Xe.setValue(F,"normalMatrix",tt.normalMatrix),Xe.setValue(F,"modelMatrix",tt.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Rn=ot.uniformsGroups;for(let Cn=0,dr=Rn.length;Cn<dr;Cn++){const fa=Rn[Cn];k.update(fa,Sn),k.bind(fa,Sn)}}return Sn}function Ql(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Ho(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,K,rt){Wt.get(R.texture).__webglTexture=K,Wt.get(R.depthTexture).__webglTexture=rt;const ot=Wt.get(R);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){const rt=Wt.get(R);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};const Cs=F.createFramebuffer();this.setRenderTarget=function(R,K=0,rt=0){X=R,I=K,A=rt;let ot=!0,tt=null,Mt=!1,wt=!1;if(R){const Ut=Wt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(F.FRAMEBUFFER,null),ot=!1;else if(Ut.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Ut.__hasExternalTextures)O.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Kt=R.depthTexture;if(Ut.__boundDepthTexture!==Kt){if(Kt!==null&&Wt.has(Kt)&&(R.width!==Kt.image.width||R.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(wt=!0);const ae=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ae[K])?tt=ae[K][rt]:tt=ae[K],Mt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?tt=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(ae)?tt=ae[rt]:tt=ae,H.copy(R.viewport),lt.copy(R.scissor),it=R.scissorTest}else H.copy(At).multiplyScalar(V).floor(),lt.copy(kt).multiplyScalar(V).floor(),it=Jt;if(rt!==0&&(tt=Cs),Ct.bindFramebuffer(F.FRAMEBUFFER,tt)&&ot&&Ct.drawBuffers(R,tt),Ct.viewport(H),Ct.scissor(lt),Ct.setScissorTest(it),Mt){const Ut=Wt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ut.__webglTexture,rt)}else if(wt){const Ut=Wt.get(R.texture),$t=K;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,rt,$t)}else if(R!==null&&rt!==0){const Ut=Wt.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,rt)}U=-1},this.readRenderTargetPixels=function(R,K,rt,ot,tt,Mt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){Ct.bindFramebuffer(F.FRAMEBUFFER,Rt);try{const Ut=R.texture,$t=Ut.format,ae=Ut.type;if(!Gt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ot&&rt>=0&&rt<=R.height-tt&&F.readPixels(K,rt,ot,tt,ue.convert($t),ue.convert(ae),Mt)}finally{const Ut=X!==null?Wt.get(X).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,K,rt,ot,tt,Mt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){const Ut=R.texture,$t=Ut.format,ae=Ut.type;if(!Gt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-ot&&rt>=0&&rt<=R.height-tt){Ct.bindFramebuffer(F.FRAMEBUFFER,Rt);const Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(K,rt,ot,tt,ue.convert($t),ue.convert(ae),0);const Re=X!==null?Wt.get(X).__webglFramebuffer:null;Ct.bindFramebuffer(F.FRAMEBUFFER,Re);const we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cT(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.deleteBuffer(Kt),F.deleteSync(we),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,rt=0){R.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);const ot=Math.pow(2,-rt),tt=Math.floor(R.image.width*ot),Mt=Math.floor(R.image.height*ot),wt=K!==null?K.x:0,Rt=K!==null?K.y:0;O.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,rt,0,0,wt,Rt,tt,Mt),Ct.unbindTexture()};const df=F.createFramebuffer(),Kl=F.createFramebuffer();this.copyTextureToTexture=function(R,K,rt=null,ot=null,tt=0,Mt=null){R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,R=arguments[1],K=arguments[2],Mt=arguments[3]||0,rt=null),Mt===null&&(tt!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=tt,tt=0):Mt=0);let wt,Rt,Ut,$t,ae,Kt,Re,we,Ye;const Ve=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(rt!==null)wt=rt.max.x-rt.min.x,Rt=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,ae=rt.min.y,Kt=rt.isBox3?rt.min.z:0;else{const pn=Math.pow(2,-tt);wt=Math.floor(Ve.width*pn),Rt=Math.floor(Ve.height*pn),R.isDataArrayTexture?Ut=Ve.depth:R.isData3DTexture?Ut=Math.floor(Ve.depth*pn):Ut=1,$t=0,ae=0,Kt=0}ot!==null?(Re=ot.x,we=ot.y,Ye=ot.z):(Re=0,we=0,Ye=0);const ve=ue.convert(K.format),Zt=ue.convert(K.type);let $e;K.isData3DTexture?(O.setTexture3D(K,0),$e=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),$e=F.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),$e=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);const Ee=F.getParameter(F.UNPACK_ROW_LENGTH),Sn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ke=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),Fa=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);const Xe=R.isDataArrayTexture||R.isData3DTexture,ln=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const pn=Wt.get(R),Rn=Wt.get(K),Cn=Wt.get(pn.__renderTarget),dr=Wt.get(Rn.__renderTarget);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let fa=0;fa<Ut;fa++)Xe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,tt,Kt+fa),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(K).__webglTexture,Mt,Ye+fa)),F.blitFramebuffer($t,ae,wt,Rt,Re,we,wt,Rt,F.DEPTH_BUFFER_BIT,F.NEAREST);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||Wt.has(R)){const pn=Wt.get(R),Rn=Wt.get(K);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,df),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kl);for(let Cn=0;Cn<Ut;Cn++)Xe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,tt,Kt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,tt),ln?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,Mt,Ye+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,Mt),tt!==0?F.blitFramebuffer($t,ae,wt,Rt,Re,we,wt,Rt,F.COLOR_BUFFER_BIT,F.NEAREST):ln?F.copyTexSubImage3D($e,Mt,Re,we,Ye+Cn,$t,ae,wt,Rt):F.copyTexSubImage2D($e,Mt,Re,we,$t,ae,wt,Rt);Ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ln?R.isDataTexture||R.isData3DTexture?F.texSubImage3D($e,Mt,Re,we,Ye,wt,Rt,Ut,ve,Zt,Ve.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D($e,Mt,Re,we,Ye,wt,Rt,Ut,ve,Ve.data):F.texSubImage3D($e,Mt,Re,we,Ye,wt,Rt,Ut,ve,Zt,Ve):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Re,we,wt,Rt,ve,Zt,Ve.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Re,we,Ve.width,Ve.height,ve,Ve.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Re,we,wt,Rt,ve,Zt,Ve);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ee),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Sn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fa),Mt===0&&K.generateMipmaps&&F.generateMipmap($e),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,K,rt=null,ot=null,tt=0){return R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,R=arguments[2],K=arguments[3],tt=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,rt,ot,tt)},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){I=0,A=0,X=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Hy={type:"change"},Em={type:"start"},Cx={type:"end"},qc=new Sm,Gy=new xs,P2=Math.cos(70*lT.DEG2RAD),gn=new J,ei=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xp=1e-6;class z2 extends KT{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bo.ROTATE,MIDDLE:bo.DOLLY,RIGHT:bo.PAN},this.touches={ONE:Eo.ROTATE,TWO:Eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Ci,this._lastTargetPosition=new J,this._quat=new Ci().setFromUnitVectors(e.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new py,this._sphericalDelta=new py,this._scale=1,this._panOffset=new J,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new J,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I2.bind(this),this._onPointerDown=B2.bind(this),this._onPointerUp=F2.bind(this),this._onContextMenu=Y2.bind(this),this._onMouseWheel=V2.bind(this),this._onKeyDown=X2.bind(this),this._onTouchStart=k2.bind(this),this._onTouchMove=q2.bind(this),this._onMouseDown=H2.bind(this),this._onMouseMove=G2.bind(this),this._interceptControlDown=W2.bind(this),this._interceptControlUp=j2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hy),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(r)&&isFinite(l)&&(r<-Math.PI?r+=ei:r>Math.PI&&(r-=ei),l<-Math.PI?l+=ei:l>Math.PI&&(l-=ei),r<=l?this._spherical.theta=Math.max(r,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+l)/2?Math.max(r,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new J(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new J(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(qc.origin.copy(this.object.position),qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qc.direction))<P2?this.object.lookAt(this.target):(Gy.setFromNormalAndCoplanarPoint(this.object.up,this.target),qc.intersectPlane(Gy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>xp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xp||this._lastTargetPosition.distanceToSquared(this.target)>xp?(this.dispatchEvent(Hy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;gn.copy(l).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),l=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(r,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(r,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),l=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/i.clientHeight),this._rotateUp(ei*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(r,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(r*r+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new re,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function B2(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function I2(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function F2(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cx),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function H2(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case bo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case bo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Em)}function G2(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function V2(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(Em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Cx))}function X2(o){this.enabled!==!1&&this._handleKeyDown(o)}function k2(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Eo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case Eo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case Eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case Eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Em)}function q2(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function Y2(o){this.enabled!==!1&&o.preventDefault()}function W2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function j2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Tm=[{lang:"English",text:"I Love You"},{lang:"French",text:"Je t'aime"},{lang:"Spanish",text:"Te quiero"},{lang:"German",text:"Ich liebe dich"},{lang:"Italian",text:"Ti amo"},{lang:"Portuguese",text:"Eu te amo"},{lang:"Russian",text:"Я тебя люблю"},{lang:"Japanese",text:"愛してる"},{lang:"Korean",text:"사랑해"},{lang:"Mandarin Chinese",text:"我爱你"},{lang:"Cantonese",text:"我愛你"},{lang:"Arabic",text:"أحبك"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Czech",text:"Miluji tě"},{lang:"Polish",text:"Kocham cię"},{lang:"Dutch",text:"Ik hou van jou"},{lang:"Swedish",text:"Jag älskar dig"},{lang:"Norwegian",text:"Jeg elsker deg"},{lang:"Danish",text:"Jeg elsker dig"},{lang:"Finnish",text:"Minä rakastan sinua"},{lang:"Icelandic",text:"Ég elska þig"},{lang:"Greek",text:"Σ' αγαπώ"},{lang:"Turkish",text:"Seni seviyorum"},{lang:"Hebrew",text:"אני אוהב אותך"},{lang:"Persian",text:"دوستت دارم"},{lang:"Urdu",text:"میں تم سے پیار کرتا ہوں"},{lang:"Bengali",text:"আমি তোমায় ভালোবাসি"},{lang:"Punjabi",text:"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"},{lang:"Tamil",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Telugu",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Marathi",text:"मी तुझ्यावर प्रेम करतो"},{lang:"Gujarati",text:"હું તને પ્રેમ કરું છું"},{lang:"Kannada",text:"ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ"},{lang:"Malayalam",text:"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"},{lang:"Nepali",text:"म तिमीलाई माया गर्छु"},{lang:"Sinhala",text:"මම ඔයාට ආදරෙයි"},{lang:"Thai",text:"ฉันรักคุณ"},{lang:"Vietnamese",text:"Anh yêu em"},{lang:"Indonesian",text:"Aku cinta kamu"},{lang:"Malay",text:"Saya cinta padamu"},{lang:"Tagalog",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma ko ikaw"},{lang:"Javanese",text:"Aku tresna marang sliramu"},{lang:"Sundanese",text:"Abdi bogoh ka anjeun"},{lang:"Burmese",text:"ချစ်တယ်"},{lang:"Khmer",text:"បងស្រលាញ់អូន"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Mongolian",text:"Би чамд хайртай"},{lang:"Tibetan",text:"ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད"},{lang:"Kazakh",text:"Мен сені жақсы көремін"},{lang:"Uzbek",text:"Men seni sevaman"},{lang:"Kyrgyz",text:"Мен сени сүйөм"},{lang:"Tajik",text:"Ман туро дӯст медорам"},{lang:"Turkmen",text:"Men seni söýýärin"},{lang:"Azerbaijani",text:"Mən səni sevirəm"},{lang:"Georgian",text:"მიყვარხარ"},{lang:"Armenian",text:"Ես քեզ սիրում եմ"},{lang:"Ukrainian",text:"Я тебе кохаю"},{lang:"Belarusian",text:"Я цябе кахаю"},{lang:"Slovak",text:"Ľúbim ťa"},{lang:"Slovenian",text:"Ljubim te"},{lang:"Croatian",text:"Volim te"},{lang:"Serbian",text:"Волим те"},{lang:"Bosnian",text:"Volim te"},{lang:"Bulgarian",text:"Обичам те"},{lang:"Macedonian",text:"Те сакам"},{lang:"Romanian",text:"Te iubesc"},{lang:"Hungarian",text:"Szeretlek"},{lang:"Estonian",text:"Ma armastan sind"},{lang:"Latvian",text:"Es tevi mīlu"},{lang:"Lithuanian",text:"Aš tave myliu"},{lang:"Albanian",text:"Të dua"},{lang:"Irish",text:"Tá grá agam duit"},{lang:"Scottish Gaelic",text:"Tha gaol agam ort"},{lang:"Welsh",text:"Rwy'n dy garu di"},{lang:"Breton",text:"Da garout a ran"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T'estimo"},{lang:"Galician",text:"Quérote"},{lang:"Maltese",text:"Inħobbok"},{lang:"Luxembourgish",text:"Ech hunn dech gär"},{lang:"Afrikaans",text:"Ek het jou lief"},{lang:"Swahili",text:"Nakupenda"},{lang:"Zulu",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Yoruba",text:"Mo ni ife re"},{lang:"Igbo",text:"A hụrụ m gị n'anya"},{lang:"Hausa",text:"Ina son ki"},{lang:"Amharic",text:"እወድሻለሁ"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Malagasy",text:"Tiako ianao"},{lang:"Shona",text:"Ndinokuda"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Luganda",text:"Nkwagala"},{lang:"Chichewa",text:"Ndikukonda"},{lang:"Wolof",text:"Nopp naa la"},{lang:"Maori",text:"Aroha ahau ki a koe"},{lang:"Hawaiian",text:"Aloha wau iā ʻoe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tongan",text:"ʻOku ou ʻofa kiate koe"},{lang:"Tahitian",text:"Ua here vau ia oe"},{lang:"Fijian",text:"Au domoni iko"},{lang:"Navajo",text:"Ayóóʼánííníshní"},{lang:"Cherokee",text:"ᎬᎨᏳᎢ"},{lang:"Quechua",text:"Kuyayki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Nahuatl",text:"Nimitztlazohtla"},{lang:"Esperanto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Kurdish",text:"Ez ji te hez dikim"},{lang:"Pashto",text:"زه تا سره مینه لرم"},{lang:"Assamese",text:"মই তোমাক ভাল পাওঁ"},{lang:"Odia",text:"ମୁଁ ତୁମକୁ ଭଲ ପାଏ"},{lang:"Haitian Creole",text:"Mwen renmen ou"},{lang:"Papiamento",text:"Mi stima bo"},{lang:"Frisian",text:"Ik hâld fan dy"}],yo=4096,xo=2048,Z2=9;function Q2(o=Tm,e=8){const i=o.length,r=Z2,l=Math.ceil(i/r),f=Math.floor(yo/r),h=Math.floor(xo/l),d=document.createElement("canvas");d.width=yo,d.height=xo;const p=d.getContext("2d",{alpha:!0});p.clearRect(0,0,yo,xo),p.fillStyle="#ffffff",p.textAlign="center",p.textBaseline="alphabetic";const g='"Cormorant Garamond", "Georgia", "Noto Serif", "Nirmala UI", "Microsoft YaHei", "Meiryo", "Malgun Gothic", "Leelawadee UI", "Gadugi", "Nyala", "Sylfaen", "Segoe UI", sans-serif',v=58,m=f-30,x=h-14,M=x-18,T=o.map((S,y)=>{const L=y%r,P=Math.floor(y/r),N=L*f+f*.5,q=P*h+h*.5;let I=v;p.font=`600 ${I}px ${g}`;let A=p.measureText(S.text);A.width>m&&(I=Math.max(24,Math.floor(I*(m/A.width))),p.font=`600 ${I}px ${g}`,A=p.measureText(S.text));const X=A.actualBoundingBoxAscent??I*.72,U=A.actualBoundingBoxDescent??I*.22,w=X+U;w>M&&w>0&&(I=Math.max(22,Math.floor(I*(M/w))),p.font=`600 ${I}px ${g}`,A=p.measureText(S.text));const H=A.actualBoundingBoxAscent??I*.72,lt=A.actualBoundingBoxDescent??I*.22,it=q+(H-lt)*.5;p.fillText(S.text,N,it,m);const dt=12,Y=Math.min(A.width,m),B=Math.min(f-12,Math.max(52,Math.ceil(Y+dt*2))),$=N-B*.5,V=q-x*.5,ht=$/yo,gt=B/yo,At=1-(V+x)/xo,kt=x/xo,Jt=B/x;return{lang:S.lang,text:S.text,uOffset:ht,vOffset:At,uScale:gt,vScale:kt,aspect:Jt}}),C=new Sx(d);return C.flipY=!0,C.wrapS=La,C.wrapT=La,C.minFilter=Ss,C.magFilter=Hi,C.generateMipmaps=!0,C.anisotropy=Math.max(1,Math.min(8,e||8)),C.colorSpace=Na,C.needsUpdate=!0,{texture:C,regions:T,width:yo,height:xo}}const Fi=22186,Vy=19500,K2=2686,J2=Math.PI*(3-Math.sqrt(5)),ys=42,$2=11200;function tC(o=20260417){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function en(o,e,i){return Math.max(e,Math.min(i,o))}function ir(o,e,i){return o+(e-o)*i}function Xy(o,e,i,r,l){const f=1-l,h=l*l,d=f*f;return d*f*o+3*d*l*e+3*f*h*i+h*l*r}function Hl(o,e,i,r,l){const f=o/(ys-1),h=o*J2+Math.sin(o*1.37)*.055,d=.055+.58*Math.pow(f,1.18),p=.44*(1-f)+.02,g=1.32+2.75*Math.pow(f,.74),v=.46+1.16*Math.pow(f,.68),m=en(i,0,1),x=Math.sin(Math.pow(m,.72)*Math.PI)*(.62+.48*m)+.045*(1-m),M=.04+.3*Math.pow(f,.92),T=.12+1.16*Math.pow(f,.85),C=ir(M,T,r),S=C*ir(.45,.6,r),y=C+ir(-.22*(1-f*.4),.12*f,r),L=C+ir(-.44*(1-f*.25),.24*(.35+.65*f),r),P=d+g*.38*Math.sin(S),N=p+g*.38*Math.cos(S),q=d+g*.75*Math.sin(y),I=p+g*.75*Math.cos(y),A=g*(.94+.12*r*f),X=d+A*Math.sin(L),U=p+A*Math.cos(L)-.04*r*f,w=Xy(d,P,q,X,m),H=Xy(p,N,I,U,m),lt=Math.max(.42,w+.45),it=ir(1.38,.95,f),dt=Math.min(it,x*v/lt),Y=(1-f)*m*ir(.42,.26,r),B=h+e*dt+Y,$=(.11+.16*Math.sin(m*Math.PI))*(.5+.5*f),V=(1-e*e)*$,ht=Math.pow(m,1.8)*r*(.35+.65*f),gt=.05*Math.sin(e*Math.PI*2.4+o*1.9)*ht,At=.04*Math.cos(e*Math.PI*2+o*1.3)*ht,kt=Math.max(.02,w+V+At);return l.set(kt*Math.cos(B),H+gt,kt*Math.sin(B)),l}const Yc=new J,Wc=new J,An=new J,ni=new J,Gl=new J,ky=new qe;function nf(o,e,i){return An.copy(o),An.lengthSq()<1e-8&&An.set(1,0,0),An.normalize(),ni.copy(e).addScaledVector(An,-e.dot(An)),ni.lengthSq()<1e-8&&(ni.set(0,1,0),ni.addScaledVector(An,-ni.dot(An))),ni.normalize(),Gl.crossVectors(An,ni),Gl.lengthSq()<1e-8&&Gl.set(0,0,1),Gl.normalize(),ky.makeBasis(An,ni,Gl),i.setFromRotationMatrix(ky),i}function qy(o,e,i,r,l,f){Hl(o,e,i,r,l);const h=.02,d=.015,p=en(e-h,-1,1),g=en(e+h,-1,1),v=en(i-d,0,1),m=en(i+d,0,1);Hl(o,p,i,r,Yc),Hl(o,g,i,r,Wc),An.subVectors(Wc,Yc),Hl(o,e,v,r,Yc),Hl(o,e,m,r,Wc),ni.subVectors(Wc,Yc),nf(An,ni,f)}function af(o,e){const i=-6.8*o,r=.34*Math.sin(o*Math.PI*1.22)-.14*o,l=.19*Math.sin(o*Math.PI*1.75+.55);return e.set(r,i,l)}function Vl(o,e,i,r,l,f,h){const d=af(o,new J),p=Math.cos(e),g=Math.sin(e),v=-g,m=p,x=en(f,0,1),M=Math.sin(Math.pow(x,.65)*Math.PI)*(.88+.25*(1-x)),T=l*r*M,C=x*i,S=.28*Math.sin(x*Math.PI*.85)-.58*Math.pow(x,1.85)+Math.abs(l)*.14*Math.sin(x*Math.PI),y=.028*Math.sin(x*Math.PI*8)*Math.abs(l);return h.set(d.x+p*C+v*(T+y*Math.sign(l||1)),d.y+S,d.z+g*C+m*(T+y*Math.sign(l||1))),h}function So(o,e,i,r,l){const f=o/5*Math.PI*2+.35,h=en(i,0,1),d=1.15,p=.28,g=Math.sin(Math.pow(h,.6)*Math.PI)*(1-.35*h),v=ir(.55,1.68,r),m=.28+h*d*Math.sin(v),x=.08+h*d*Math.cos(v)-.24*Math.pow(h,2)*r,M=Math.cos(f),T=Math.sin(f),C=-T,S=M,y=e*p*g;return l.set(M*m+C*y,x,T*m+S*y),l}function eC(o,e,i,r,l){const f=new oe(9177908),h=new oe(14031971),d=new oe(16143252),p=new oe(16757970),g=new oe(16773623),v=1-o*.55,m=en(i*1.15-v*.18,0,1);m<.36?l.copy(f).lerp(h,m/.36):m<.72?l.copy(h).lerp(d,(m-.36)/.36):l.copy(d).lerp(p,(m-.72)/.28);const x=en((Math.abs(e)-.45)/.55,0,1),M=en((i-.72)/.28,0,1),T=en(M*.78+x*M*.45,0,1);l.lerp(g,T*(.45+.55*o));const C=.94+r*.18;l.multiplyScalar(C)}function nC(o){const e=tC(11722186),i=o.length,r=o.findIndex(Y=>Y.lang.toLowerCase()==="czech");let l=null;const f=new Float32Array(Fi*3),h=new Float32Array(Fi*3),d=new Float32Array(Fi*3),p=new Float32Array(Fi*4),g=new Float32Array(Fi*4),v=new Float32Array(Fi*3),m=new Float32Array(Fi*4),x=new Float32Array(Fi*4),M=[];let T=0;for(let Y=0;Y<ys;Y++){const B=Y/(ys-1),$=.44+1.18*Math.pow(B,.85);M.push($),T+=$}const C=M.map(Y=>Math.floor(Y/T*Vy));let S=C.reduce((Y,B)=>Y+B,0);for(let Y=ys-1;S<Vy;Y=(Y-1+ys)%ys)C[Y]++,S++;const y=new J,L=new Ci,P=new oe,N=new oe(752971),q=new oe(1889406),I=new oe(8978384);let A=0;const X=(Y,B,$,V,ht)=>{const gt=e()*Math.PI*2,At=5.5+Math.pow(e(),.72)*14.5,kt=(e()-.5)*12+(B?-2.2:1);f[Y*3+0]=Math.cos(gt)*At,f[Y*3+1]=kt,f[Y*3+2]=Math.sin(gt)*At;const Jt=o[ht];m[Y*4+0]=Jt.uOffset,m[Y*4+1]=Jt.vOffset,m[Y*4+2]=Jt.uScale,m[Y*4+3]=Jt.vScale,x[Y*4+0]=V,x[Y*4+1]=Jt.aspect,x[Y*4+2]=e(),x[Y*4+3]=B?2+en($,0,.999):en($,0,.999)};for(let Y=0;Y<ys;Y++){const B=C[Y],$=Y/(ys-1),V=Math.max(10,Math.round(Math.sqrt(B*1.45)));let ht=0;for(let gt=0;gt<V&&ht<B;gt++){const At=(gt+.5)/V,kt=.25+.95*Math.sin(Math.pow(At,.72)*Math.PI),Jt=V-gt,D=gt===V-1?B-ht:Math.max(1,Math.round((B-ht)/Jt*(.55+.75*kt))),j=Math.min(B-ht,D);for(let ct=0;ct<j;ct++){const ut=(e()-.5)*(1.5/Math.max(2,j)),vt=(e()-.5)*(.85/V),Bt=en(-.96+2*.96*(ct+.5)/j+ut,-.98,.98),Tt=en(At+vt,.04,.99);qy(Y,Bt,Tt,.03,y,L),h[A*3+0]=y.x,h[A*3+1]=y.y,h[A*3+2]=y.z,p[A*4+0]=L.x,p[A*4+1]=L.y,p[A*4+2]=L.z,p[A*4+3]=L.w,qy(Y,Bt,Tt,1,y,L),d[A*3+0]=y.x,d[A*3+1]=y.y,d[A*3+2]=y.z,g[A*4+0]=L.x,g[A*4+1]=L.y,g[A*4+2]=L.z,g[A*4+3]=L.w,eC($,Bt,Tt,e(),P);const Et=A===$2;Et&&P.lerp(new oe(16774906),.58).multiplyScalar(1.14),v[A*3+0]=P.r,v[A*3+1]=P.g,v[A*3+2]=P.b;const Nt=(A+Math.floor(e()*13))%i,ne=Et&&r>=0?r:Nt,F=.9+e()*.24,Ze=Et?.132:(.072+.042*$)*F;if(X(A,!1,$,Ze,ne),Et){const Yt=A*3,Gt=A*4;l={index:A,order:x[Gt+3],budPos:new J(h[Yt],h[Yt+1],h[Yt+2]),targetPos:new J(d[Yt],d[Yt+1],d[Yt+2]),budQuat:new Ci(p[Gt],p[Gt+1],p[Gt+2],p[Gt+3]),targetQuat:new Ci(g[Gt],g[Gt+1],g[Gt+2],g[Gt+3])}}A++,ht++}}}const U=180,w=500,H=K2-U-w*2,lt=new J,it=new J;for(let Y=0;Y<U;Y++){const B=Y%5,$=(e()-.5)*1.9,V=.08+e()*.9;So(B,$,V,.05,y),h[A*3+0]=y.x,h[A*3+1]=y.y,h[A*3+2]=y.z,So(B,$,V,1,y),d[A*3+0]=y.x,d[A*3+1]=y.y,d[A*3+2]=y.z,So(B,en($+.03,-1,1),V,1,it),So(B,en($-.03,-1,1),V,1,lt),An.subVectors(it,lt),So(B,$,en(V+.03,0,1),1,it),So(B,$,en(V-.03,0,1),1,lt),ni.subVectors(it,lt),nf(An,ni,L),p[A*4+0]=L.x,p[A*4+1]=L.y,p[A*4+2]=L.z,p[A*4+3]=L.w,g[A*4+0]=L.x,g[A*4+1]=L.y,g[A*4+2]=L.z,g[A*4+3]=L.w,P.copy(N).lerp(q,.35+.65*V),P.lerp(I,Math.pow(V,2.2)*.45),v[A*3+0]=P.r,v[A*3+1]=P.g,v[A*3+2]=P.b;const ht=Math.floor(e()*i);X(A,!0,V*.14,.075+e()*.025,ht),A++}for(let Y=0;Y<H;Y++){const B=(Y+e())/H,$=af(B,new J),V=af(Math.min(1,B+.01),new J),ht=lt.subVectors($,V).normalize(),gt=.21-.07*Math.sin(B*Math.PI*.65),At=e()*Math.PI*2,kt=gt*(.72+.34*e()),Jt=Math.cos(At)*kt,D=Math.sin(At)*kt,j=e()*Math.PI*2,ct=.12+e()*.28;h[A*3+0]=Math.cos(j)*ct,h[A*3+1]=-.15-e()*.35,h[A*3+2]=Math.sin(j)*ct,d[A*3+0]=$.x+Jt,d[A*3+1]=$.y,d[A*3+2]=$.z+D,An.set(-Math.sin(At),0,Math.cos(At)),nf(An,ht,L),p[A*4+0]=L.x,p[A*4+1]=L.y,p[A*4+2]=L.z,p[A*4+3]=L.w,g[A*4+0]=L.x,g[A*4+1]=L.y,g[A*4+2]=L.z,g[A*4+3]=L.w;const ut=.5+.5*Math.sin(At*2+B*6);P.copy(N).lerp(q,.45+.45*ut),P.lerp(I,Math.pow(ut,3)*.35),v[A*3+0]=P.r,v[A*3+1]=P.g,v[A*3+2]=P.b;const vt=Math.floor(e()*i);X(A,!0,.08+B*.88,.068+e()*.025,vt),A++}const dt=[{attachS:.34,azimuth:.52,length:2.35,width:.78},{attachS:.55,azimuth:2.88,length:2.15,width:.72}];for(const Y of dt){const B=af(Y.attachS,new J);for(let $=0;$<w;$++){const V=(e()-.5)*1.94,ht=.04+Math.pow(e(),.88)*.94;Vl(Y.attachS,Y.azimuth,Y.length,Y.width,V,ht,y),d[A*3+0]=y.x,d[A*3+1]=y.y,d[A*3+2]=y.z,h[A*3+0]=B.x*.3+(e()-.5)*.25,h[A*3+1]=-.2-e()*.35,h[A*3+2]=B.z*.3+(e()-.5)*.25,Vl(Y.attachS,Y.azimuth,Y.length,Y.width,en(V+.03,-1,1),ht,it),Vl(Y.attachS,Y.azimuth,Y.length,Y.width,en(V-.03,-1,1),ht,lt),An.subVectors(it,lt),Vl(Y.attachS,Y.azimuth,Y.length,Y.width,V,en(ht+.03,0,1),it),Vl(Y.attachS,Y.azimuth,Y.length,Y.width,V,en(ht-.03,0,1),lt),ni.subVectors(it,lt),nf(An,ni,L),p[A*4+0]=L.x,p[A*4+1]=L.y,p[A*4+2]=L.z,p[A*4+3]=L.w,g[A*4+0]=L.x,g[A*4+1]=L.y,g[A*4+2]=L.z,g[A*4+3]=L.w;const gt=Math.exp(-Math.abs(V)*5),At=Math.pow(Math.abs(V),2.4)*.65+Math.pow(ht,1.8)*.45;P.copy(N).lerp(q,.35+.55*ht),P.lerp(I,en(gt*.45+At*.55,0,.92)),v[A*3+0]=P.r,v[A*3+1]=P.g,v[A*3+2]=P.b;const kt=Y.attachS*.85+ht*.25,Jt=Math.floor(e()*i);X(A,!0,kt,.072+e()*.03,Jt),A++}}return{count:A,cloudPos:f,budPos:h,targetPos:d,budQuat:p,targetQuat:g,colors:v,uvBounds:m,meta:x,heroWord:l}}const iC=`
  attribute vec3 aCloudPos;
  attribute vec3 aBudPos;
  attribute vec3 aTargetPos;
  attribute vec4 aBudQuat;
  attribute vec4 aTargetQuat;
  attribute vec3 aColor;
  attribute vec4 aUvBounds;
  attribute vec4 aMeta; // x: quadHeight, y: aspect, z: seed, w: kindAndOrder

  uniform float uTime;
  uniform float uBudProgress;
  uniform float uStemProgress;
  uniform float uBloomProgress;
  uniform float uFade;

  varying vec2 vUv;
  varying vec2 vLocalUv;
  varying vec4 vCellBounds;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vGlow;

  vec3 rotateByQuat(vec3 v, vec4 q) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  vec4 nlerpQuat(vec4 q1, vec4 q2, float t) {
    float dotVal = dot(q1, q2);
    vec4 q2Aligned = dotVal < 0.0 ? -q2 : q2;
    return normalize(mix(q1, q2Aligned, t));
  }

  vec4 axisAngleQuat(vec3 axis, float angle) {
    float halfA = angle * 0.5;
    return vec4(normalize(axis) * sin(halfA), cos(halfA));
  }

  void main() {
    float quadHeight = aMeta.x;
    float aspect = aMeta.y;
    float seed = aMeta.z;
    float kindAndOrder = aMeta.w;

    float isStem = step(1.5, kindAndOrder);
    float order = isStem > 0.5 ? (kindAndOrder - 2.0) : kindAndOrder;

    // 1. Staggered nebula-to-bud convergence (0s -> 5s)
    float gatherDelay = seed * 0.36 + order * 0.14;
    float gather = smoothstep(gatherDelay, min(1.0, gatherDelay + 0.52), uBudProgress);
    // Smooth cubic ease
    float gatherEase = gather * gather * (3.0 - 2.0 * gather);

    // Swirling vortex nebula position when gather < 1
    float swirlSpeed = 0.45 + seed * 0.65;
    float swirlAngle = (1.0 - gatherEase) * (uTime * swirlSpeed * 0.5 + 2.8 * (1.0 - gatherEase));
    float cs = cos(swirlAngle);
    float sn = sin(swirlAngle);
    vec3 swirledCloud = vec3(
      aCloudPos.x * cs - aCloudPos.z * sn,
      aCloudPos.y + sin(uTime * 0.8 + seed * 6.2831) * 0.35 * (1.0 - gatherEase),
      aCloudPos.x * sn + aCloudPos.z * cs
    );

    vec3 centerPos;
    vec4 finalQuat;
    float particleAlpha = 1.0;
    float cascadeGlow = 0.0;

    if (isStem < 0.5) {
      // Petal particles: cloud -> closed bud -> unfurling bloom
      float outerLead = (1.0 - order) * 0.16;
      float bloomLocal = smoothstep(outerLead, min(1.0, outerLead + 0.84), uBloomProgress);
      float bloomEase = bloomLocal * bloomLocal * (3.0 - 2.0 * bloomLocal);

      vec3 settledFlowerPos = mix(aBudPos, aTargetPos, bloomEase);
      // Slight arc upward during cloud->bud transit
      float arcLift = sin(gatherEase * 3.14159265) * (0.45 + seed * 0.5);
      centerPos = mix(swirledCloud, settledFlowerPos, gatherEase) + vec3(0.0, arcLift, 0.0);

      // Gentle organic breathing wave once in bud/bloom
      float radialDist = length(settledFlowerPos.xz);
      float breath = sin(uTime * 1.15 - radialDist * 0.7 + order * 3.0) * 0.022 * gatherEase;
      centerPos += vec3(settledFlowerPos.x, 0.35, settledFlowerPos.z) * breath * 0.25;

      vec4 flowerQuat = nlerpQuat(aBudQuat, aTargetQuat, bloomEase);
      vec4 cloudQuat = axisAngleQuat(
        vec3(0.3 + seed, 1.0, 0.2 - seed * 0.5),
        uTime * (0.5 + seed * 0.8) + seed * 6.2831
      );
      finalQuat = nlerpQuat(cloudQuat, flowerQuat, smoothstep(0.15, 0.92, gatherEase));

      particleAlpha = mix(0.45, 1.0, smoothstep(0.0, 0.65, gatherEase));
    } else {
      // Stem & Leaf particles: gather faintly at receptacle in bud, then cascade downward (5s -> 9s)
      float cascadeDelay = order * 0.62 + seed * 0.12;
      float cascade = smoothstep(cascadeDelay, min(1.0, cascadeDelay + 0.36), uStemProgress);
      float cascadeEase = cascade * cascade * (3.0 - 2.0 * cascade);

      vec3 settledStemPos = mix(aBudPos, aTargetPos, cascadeEase);
      // Subtle outward spray arc while cascading down
      float spray = sin(cascadeEase * 3.14159265) * 0.26 * (0.3 + seed);
      float xzLen = length(aTargetPos.xz);
      vec2 radialDir = xzLen > 0.0001 ? (aTargetPos.xz / xzLen) : vec2(1.0, 0.0);
      settledStemPos.xz += radialDir * spray;

      centerPos = mix(swirledCloud, settledStemPos, gatherEase);

      // Subtle sway in stem & leaves
      float sway = sin(uTime * 1.1 + aTargetPos.y * 0.55) * 0.025 * cascadeEase;
      centerPos.x += sway * clamp(-aTargetPos.y * 0.15, 0.0, 1.0);

      vec4 stemQuat = nlerpQuat(aBudQuat, aTargetQuat, cascadeEase);
      vec4 cloudQuat = axisAngleQuat(vec3(0.2, 1.0, 0.4), uTime * 0.6 + seed * 6.2831);
      finalQuat = nlerpQuat(cloudQuat, stemQuat, smoothstep(0.15, 0.9, gatherEase));

      // Keep stem subtle until cascade activates, brightening smoothly as words lock into stem/leaves
      particleAlpha = mix(0.18, 0.32, gatherEase) + 0.68 * cascadeEase;
      cascadeGlow = sin(cascadeEase * 3.14159265) * 0.45;
    }

    // Scale quad according to phrase aspect ratio
    vec3 localQuad = vec3(position.x * quadHeight * aspect, position.y * quadHeight, 0.0);
    vec3 rotatedQuad = rotateByQuat(localQuad, finalQuat);
    vec3 worldPos = centerPos + rotatedQuad;

    vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float viewDist = -mvPosition.z;
    // Gentle depth attenuation (keeps close words crisp & luminous, far words softly receding)
    vDepthFade = clamp(1.18 - smoothstep(6.5, 22.0, viewDist) * 0.58, 0.35, 1.0);

    // Subtle shimmer per phrase
    float shimmer = 0.94 + 0.14 * sin(uTime * 1.8 + seed * 18.0 + order * 5.0);
    vColor = aColor * (shimmer + cascadeGlow);
    vAlpha = particleAlpha * uFade;
    vGlow = 1.08 + cascadeGlow * 0.55;

    vLocalUv = uv;
    vCellBounds = aUvBounds;
    vUv = vec2(
      aUvBounds.x + uv.x * aUvBounds.z,
      aUvBounds.y + uv.y * aUvBounds.w
    );
  }
`,aC=`
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying vec2 vLocalUv;
  varying vec4 vCellBounds;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepthFade;
  varying float vGlow;

  void main() {
    vec2 sampleUv = vUv;

    // Flip U inside this word's atlas cell when viewed from behind so text is never mirrored
    if (!gl_FrontFacing) {
      sampleUv.x = vCellBounds.x + (1.0 - vLocalUv.x) * vCellBounds.z;
    }

    vec4 tex = texture2D(uAtlas, sampleUv);
    float mask = tex.a;

    if (mask < 0.12) {
      discard;
    }

    float finalAlpha = mask * vAlpha;
    if (finalAlpha < 0.05) {
      discard;
    }

    // Attenuate distant words gently into the #050505 dark background
    vec3 bgDark = vec3(0.0196, 0.0196, 0.0196);
    vec3 finalColor = mix(bgDark, vColor * vGlow, vDepthFade);

    gl_FragColor = vec4(finalColor, finalAlpha);
  }
`;function sC(o){return new ra({uniforms:{uAtlas:{value:o},uTime:{value:0},uBudProgress:{value:0},uStemProgress:{value:0},uBloomProgress:{value:0},uFade:{value:1}},vertexShader:iC,fragmentShader:aC,transparent:!0,depthWrite:!0,depthTest:!0,side:ia,blending:rr})}const lr=25,vs=[{t:0,pos:[0,3.6,13.8],target:[0,1.3,0]},{t:2.6,pos:[3.2,3,9],target:[0,1.6,0]},{t:5,pos:[3.8,2.5,6.2],target:[0,1.75,0]},{t:7,pos:[-2.8,.6,9.6],target:[0,-1.2,0]},{t:9,pos:[-3.9,.7,9.2],target:[0,-1.4,0]},{t:11.4,pos:[-4.4,3.8,7.6],target:[0,.2,0]},{t:13.8,pos:[-4,3.9,5.4],target:[-.8,1,.5]},{t:16.5,pos:[-2.83,1.77,2.63],target:[-2.69,1.53,1.8]},{t:18.8,pos:[-1.4,3.4,5.2],target:[-.5,.4,.4]},{t:20.6,pos:[3.8,5.4,9.2],target:[0,-1.35,0]},{t:22,pos:[6,6,10.2],target:[0,-1.75,0]},{t:25,pos:[6.8,5.8,9.6],target:[0,-1.75,0]}],Yy=new Ci,Sp=new Ci,Wy=new J,jc=new J,rC=new J(0,1,0);function oC(o,e,i,r,l){if(!o)return!1;const f=(1-o.order)*.16,h=Ii(f,Math.min(1,f+.84),e),d=h*h*(3-2*h);l.lerpVectors(o.budPos,o.targetPos,d);const p=o.budQuat,g=o.targetQuat,v=p.dot(g)<0?-1:1;return Yy.set(p.x+(g.x*v-p.x)*d,p.y+(g.y*v-p.y)*d,p.z+(g.z*v-p.z)*d,p.w+(g.w*v-p.w)*d).normalize(),Sp.setFromAxisAngle(rC,i),l.applyQuaternion(Sp),Wy.set(0,0,1).applyQuaternion(Yy).applyQuaternion(Sp).normalize(),jc.copy(Wy).negate().multiplyScalar(.88),jc.y+=.24,jc.normalize(),r.copy(l).addScaledVector(jc,.88),!0}function Ii(o,e,i){const r=Math.max(0,Math.min(1,(i-o)/(e-o)));return r*r*(3-2*r)}function Mo(o,e,i,r,l){const f=l*l,h=f*l;return .5*(2*e+(-o+i)*l+(2*o-5*e+4*i-r)*f+(-o+3*e-3*i+r)*h)}function jy(o,e,i){const r=Math.max(0,Math.min(lr,o));let l=0;for(let m=0;m<vs.length-1;m++)r>=vs[m].t&&(l=m);const f=vs[Math.max(0,l-1)],h=vs[l],d=vs[Math.min(vs.length-1,l+1)],p=vs[Math.min(vs.length-1,l+2)],g=Math.max(1e-4,d.t-h.t),v=Math.max(0,Math.min(1,(r-h.t)/g));e.set(Mo(f.pos[0],h.pos[0],d.pos[0],p.pos[0],v),Mo(f.pos[1],h.pos[1],d.pos[1],p.pos[1],v),Mo(f.pos[2],h.pos[2],d.pos[2],p.pos[2],v)),i.set(Mo(f.target[0],h.target[0],d.target[0],p.target[0],v),Mo(f.target[1],h.target[1],d.target[1],p.target[1],v),Mo(f.target[2],h.target[2],d.target[2],p.target[2],v))}function lC(){const e=new Float32Array(3450),i=new Float32Array(1150*3),r=new Float32Array(1150),l=[new oe(16774392),new oe(16758996),new oe(15096982),new oe(10485728)];let f=918273;const h=()=>(f=f*1664525+1013904223>>>0,f/4294967296);for(let g=0;g<1150;g++){const v=h()*Math.PI*2,m=Math.acos(2*h()-1),x=14+Math.pow(h(),.7)*28;e[g*3+0]=x*Math.sin(m)*Math.cos(v),e[g*3+1]=x*Math.cos(m)-1,e[g*3+2]=x*Math.sin(m)*Math.sin(v);const M=l[Math.floor(h()*l.length)],T=.35+h()*.65;i[g*3+0]=M.r*T,i[g*3+1]=M.g*T,i[g*3+2]=M.b*T,r[g]=h()*Math.PI*2}const d=new oa;d.setAttribute("position",new Zn(e,3)),d.setAttribute("aColor",new Zn(i,3)),d.setAttribute("aPhase",new Zn(r,1));const p=new ra({uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute vec3 aColor;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        vColor = aColor;
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.15 + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((18.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 5.5);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vTwinkle;

      void main() {
        float dist = length(gl_PointCoord - vec2(0.5));
        if (dist > 0.5) discard;
        float glow = 1.0 - smoothstep(0.05, 0.5, dist);
        gl_FragColor = vec4(vColor, glow * 0.52 * vTwinkle);
      }
    `,transparent:!0,depthWrite:!1,blending:sf});return new YT(d,p)}function uC(){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d"),r=i.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);r.addColorStop(0,"rgba(255, 110, 175, 0.55)"),r.addColorStop(.35,"rgba(215, 28, 98, 0.25)"),r.addColorStop(.7,"rgba(130, 10, 55, 0.06)"),r.addColorStop(1,"rgba(0, 0, 0, 0.0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const l=new Sx(e);return l.colorSpace=ii,l}function cC({timelineRef:o,isPlaying:e,orbitEnabled:i,onTimelineUpdate:r}){const l=Pn.useRef(null),[f,h]=Pn.useState(null),d=Pn.useRef(e),p=Pn.useRef(i),g=Pn.useRef(r);return Pn.useEffect(()=>{d.current=e},[e]),Pn.useEffect(()=>{p.current=i},[i]),Pn.useEffect(()=>{g.current=r},[r]),Pn.useEffect(()=>{const v=l.current;if(!v)return;let m=!1,x=null;const M=v.clientWidth||window.innerWidth,T=v.clientHeight||window.innerHeight,C=new BT;C.background=new oe(328965);const S=new Ai(45,M/T,.08,120),y=new J,L=new J,P=new J,N=new J;jy(o.current,y,L),S.position.copy(y),S.lookAt(L);let q;try{q=new O2({antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(ct){h((ct==null?void 0:ct.message)||"Unable to initialize WebGL context.");return}const I=Math.min(window.devicePixelRatio||1,2);q.setPixelRatio(I),q.setSize(M,T),q.setClearColor(328965,1),q.outputColorSpace=ii,v.appendChild(q.domElement);const A=new z2(S,q.domElement);A.enableDamping=!0,A.dampingFactor=.06,A.minDistance=1,A.maxDistance=30,A.target.copy(L),A.enabled=p.current;const X=lC();C.add(X);const U=new Xl;C.add(U);const w=uC(),H=new vx({map:w,transparent:!0,depthWrite:!1,blending:sf,opacity:0}),lt=new FT(H);lt.position.set(0,1.15,0),lt.scale.set(5.5,5.5,1),U.add(lt);let it=null,dt=null,Y=null,B=null,$=null;(async()=>{try{if(document.fonts&&document.fonts.ready&&await Promise.race([document.fonts.ready.catch(()=>{}),new Promise(Tt=>setTimeout(Tt,800))]),m)return;const ct=q.capabilities.getMaxAnisotropy(),ut=Q2(Tm,ct);Y=ut.texture;const vt=nC(ut.regions);$=vt.heroWord,B=new jl(1,1),B.setAttribute("aCloudPos",new ea(vt.cloudPos,3)),B.setAttribute("aBudPos",new ea(vt.budPos,3)),B.setAttribute("aTargetPos",new ea(vt.targetPos,3)),B.setAttribute("aBudQuat",new ea(vt.budQuat,4)),B.setAttribute("aTargetQuat",new ea(vt.targetQuat,4)),B.setAttribute("aColor",new ea(vt.colors,3)),B.setAttribute("aUvBounds",new ea(vt.uvBounds,4)),B.setAttribute("aMeta",new ea(vt.meta,4)),dt=sC(Y),it=new VT(B,dt,vt.count),it.frustumCulled=!1;const Bt=new qe;for(let Tt=0;Tt<vt.count;Tt++)it.setMatrixAt(Tt,Bt);it.instanceMatrix.needsUpdate=!0,U.add(it)}catch(ct){m||h((ct==null?void 0:ct.message)||"Failed to build 3D flower scene.")}})();let ht=performance.now(),gt=0,At=0,kt=p.current,Jt=0;const D=ct=>{if(m)return;x=requestAnimationFrame(D);const ut=Math.min(.05,(ct-ht)/1e3);if(ht=ct,gt+=ut,d.current){let Yt=o.current+ut;Yt>=lr&&(Yt=Yt%lr),o.current=Yt}const vt=o.current,Bt=Ii(0,4.85,vt),Tt=Ii(5,8.85,vt),Et=Ii(5.6,9,vt)*.24+Ii(9,13.8,vt)*.76,Nt=d.current?Ii(0,.55,vt)*(1-Ii(24.45,25,vt)):1;dt&&(dt.uniforms.uTime.value=gt,dt.uniforms.uBudProgress.value=Bt,dt.uniforms.uStemProgress.value=Tt,dt.uniforms.uBloomProgress.value=Et,dt.uniforms.uFade.value=Nt),H.opacity=(.12*Bt+.22*Et)*Nt;const ne=3.2+3.2*Et;lt.scale.set(ne,ne,1);const F=vt*.11;U.rotation.y=F,X.material.uniforms.uTime.value=gt,X.rotation.y=gt*.012;const Ze=p.current;if(kt&&!Ze&&(Jt=1),kt=Ze,Ze)A.enabled=!0,A.update();else{A.enabled=!1,jy(vt,y,L);const Yt=Ii(14,15.3,vt)*(1-Ii(17.5,18.8,vt));if(Yt>.001&&oC($,Et,F,P,N)&&(y.lerp(P,Yt),L.lerp(N,Yt)),Jt>.001){const Gt=1-Math.exp(-5*ut);S.position.lerp(y,Gt),A.target.lerp(L,Gt),Jt*=Math.exp(-4*ut)}else S.position.copy(y),A.target.copy(L);S.lookAt(A.target)}if(q.render(C,S),ct-At>=32){At=ct;const Yt=Ii(0,4.9,vt),Gt=Math.round(Fi*(1-Math.pow(1-Yt,2.2))),Ct=Ii(22,23.4,vt)*Nt;g.current({time:vt,sentenceCount:Gt,quoteOpacity:Ct})}};x=requestAnimationFrame(D);const j=()=>{if(!v)return;const ct=v.clientWidth||window.innerWidth,ut=v.clientHeight||window.innerHeight,vt=Math.min(window.devicePixelRatio||1,2);S.aspect=ct/ut,S.updateProjectionMatrix(),q.setPixelRatio(vt),q.setSize(ct,ut),X.material.uniforms.uPixelRatio.value=vt};return window.addEventListener("resize",j),()=>{m=!0,x&&cancelAnimationFrame(x),window.removeEventListener("resize",j),A.dispose(),B&&B.dispose(),dt&&dt.dispose(),Y&&Y.dispose(),X.geometry.dispose(),X.material.dispose(),w.dispose(),H.dispose(),q.dispose(),q.domElement.parentNode===v&&v.removeChild(q.domElement)}},[o]),he.jsx("div",{ref:l,className:"canvas-stage",style:{cursor:i?"grab":"default"},children:f&&he.jsxs("div",{className:"webgl-error",children:["WebGL error: ",f]})})}const fC=[{id:"bud",label:"bud",start:0,end:5,jumpTo:0},{id:"stem",label:"stem",start:5,end:9,jumpTo:5},{id:"bloom",label:"bloom",start:9,end:22,jumpTo:9.2},{id:"quote",label:"quote",start:22,end:25,jumpTo:22.8}];function hC(o){const e=Math.max(0,Math.min(lr,Math.floor(o))),i=String(Math.floor(e/60)).padStart(2,"0"),r=String(e%60).padStart(2,"0");return`${i}:${r}`}function dC(o){return o<5?"bud":o<9?"stem":o<22?"bloom":"quote"}function pC(){const o=Pn.useRef(0),[e,i]=Pn.useState(!0),[r,l]=Pn.useState(!1),[f,h]=Pn.useState({time:0,sentenceCount:0,quoteOpacity:0}),d=Pn.useCallback(y=>{h(y)},[]),p=Pn.useCallback(y=>{const L=Math.max(0,Math.min(lr,y));o.current=L;const P=Math.max(0,Math.min(1,L/4.9)),N=P*P*(3-2*P),q=Math.round(Fi*(1-Math.pow(1-N,2.2))),I=Math.max(0,Math.min(1,(L-22)/1.4)),A=I*I*(3-2*I);h({time:L,sentenceCount:q,quoteOpacity:A})},[]),g=Pn.useCallback(y=>{p(parseFloat(y.target.value))},[p]),v=dC(f.time),m=f.time>=14.8&&f.time<=18,x=f.time/lr*100,M=Tm.length,T=Math.max(0,Math.min(1,(f.time-22.4)/1.5)),C=T*T*(3-2*T),S=Math.min(f.quoteOpacity,C);return he.jsxs("main",{className:"app-root",children:[he.jsx(cC,{timelineRef:o,isPlaying:e,orbitEnabled:r,onTimelineUpdate:d}),he.jsxs("aside",{className:"hud-counters","aria-label":"Particle and language counters",children:[he.jsxs("div",{className:"counter-row",children:[he.jsx("span",{className:"counter-label",children:"sentences"}),he.jsxs("span",{className:"counter-value",children:[f.sentenceCount.toLocaleString("en-US")," /"," ",Fi.toLocaleString("en-US")]})]}),he.jsxs("div",{className:"counter-row",children:[he.jsx("span",{className:"counter-label",children:"languages"}),he.jsxs("span",{className:"counter-value",children:[M," / ",M]})]})]}),r&&he.jsx("div",{className:"orbit-hint",children:"Drag to orbit · Scroll to zoom · Right-drag to pan"}),he.jsxs("div",{className:"flower-quote-group","aria-hidden":f.quoteOpacity<.05,children:[he.jsx("blockquote",{className:"flower-quote",style:{opacity:f.quoteOpacity,transform:`translateY(${(1-f.quoteOpacity)*10}px)`},children:"“Love has no language, yet every language knows how to express it.”"}),he.jsx("span",{className:"flower-signature",style:{opacity:S,transform:`translateY(${(1-S)*6}px)`},children:"Helenka"})]}),he.jsxs("footer",{className:"hud-controls",children:[he.jsxs("div",{className:"controls-top-row",children:[he.jsx("button",{type:"button",className:"icon-btn",onClick:()=>i(y=>!y),"aria-label":e?"Pause animation":"Play animation",title:e?"Pause":"Play",children:e?he.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"currentColor",children:[he.jsx("rect",{x:"2",y:"1.5",width:"3",height:"9",rx:"0.6"}),he.jsx("rect",{x:"7",y:"1.5",width:"3",height:"9",rx:"0.6"})]}):he.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"currentColor",children:he.jsx("path",{d:"M2.5 1.5L10.5 6L2.5 10.5V1.5Z"})})}),he.jsx("nav",{className:"phase-list","aria-label":"Animation phases",children:fC.map(y=>{const L=v===y.id;return he.jsxs("button",{type:"button",className:`phase-btn ${L?"is-active":""}`,onClick:()=>p(y.jumpTo),children:[he.jsx("span",{className:"phase-dot","aria-hidden":"true",children:"•"}),he.jsx("span",{children:y.label})]},y.id)})}),he.jsxs("div",{className:"controls-right-group",children:[he.jsxs("span",{className:"timer-readout",children:[hC(f.time)," ",he.jsx("span",{className:"timer-sep",children:"/"})," 00:25"]}),he.jsx("button",{type:"button",className:`detail-btn ${m?"is-active":""}`,onClick:()=>{l(!1),p(16.4)},title:"Macro close-up on Czech phrase: Miluji tě",children:he.jsx("span",{children:"Miluji tě"})}),he.jsxs("button",{type:"button",className:`orbit-btn ${r?"is-active":""}`,onClick:()=>l(y=>!y),"aria-pressed":r,title:"Toggle free 3D mouse orbit and zoom",children:[he.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[he.jsx("circle",{cx:"12",cy:"12",r:"9"}),he.jsx("ellipse",{cx:"12",cy:"12",rx:"9",ry:"3.5"}),he.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"21"})]}),he.jsx("span",{children:"Orbit"})]})]})]}),he.jsx("div",{className:"scrubber-wrap",children:he.jsx("input",{type:"range",min:"0",max:lr,step:"0.02",value:f.time,onChange:g,className:"timeline-scrubber","aria-label":"Animation timeline scrubber",style:{background:`linear-gradient(to right, #f65394 0%, #ff85b5 ${x}%, rgba(255, 255, 255, 0.14) ${x}%, rgba(255, 255, 255, 0.14) 100%)`}})})]})]})}vE.createRoot(document.getElementById("root")).render(he.jsx(Pn.StrictMode,{children:he.jsx(pC,{})}));
