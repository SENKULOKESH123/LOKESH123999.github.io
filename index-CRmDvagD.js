(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Fx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var vd={exports:{}},Sa={},xd={exports:{}},Ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function Ox(){if(km)return Ct;km=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function y(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function _(z,re,Be){this.props=z,this.context=re,this.refs=w,this.updater=Be||E}_.prototype.isReactComponent={},_.prototype.setState=function(z,re){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,re,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function S(){}S.prototype=_.prototype;function U(z,re,Be){this.props=z,this.context=re,this.refs=w,this.updater=Be||E}var b=U.prototype=new S;b.constructor=U,M(b,_.prototype),b.isPureReactComponent=!0;var A=Array.isArray,V=Object.prototype.hasOwnProperty,C={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function H(z,re,Be){var ee,he={},ye=null,ge=null;if(re!=null)for(ee in re.ref!==void 0&&(ge=re.ref),re.key!==void 0&&(ye=""+re.key),re)V.call(re,ee)&&!D.hasOwnProperty(ee)&&(he[ee]=re[ee]);var Le=arguments.length-2;if(Le===1)he.children=Be;else if(1<Le){for(var He=Array(Le),ve=0;ve<Le;ve++)He[ve]=arguments[ve+2];he.children=He}if(z&&z.defaultProps)for(ee in Le=z.defaultProps,Le)he[ee]===void 0&&(he[ee]=Le[ee]);return{$$typeof:s,type:z,key:ye,ref:ge,props:he,_owner:C.current}}function L(z,re){return{$$typeof:s,type:z.type,key:re,ref:z.ref,props:z.props,_owner:z._owner}}function P(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function B(z){var re={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Be){return re[Be]})}var Z=/\/+/g;function k(z,re){return typeof z=="object"&&z!==null&&z.key!=null?B(""+z.key):re.toString(36)}function j(z,re,Be,ee,he){var ye=typeof z;(ye==="undefined"||ye==="boolean")&&(z=null);var ge=!1;if(z===null)ge=!0;else switch(ye){case"string":case"number":ge=!0;break;case"object":switch(z.$$typeof){case s:case e:ge=!0}}if(ge)return ge=z,he=he(ge),z=ee===""?"."+k(ge,0):ee,A(he)?(Be="",z!=null&&(Be=z.replace(Z,"$&/")+"/"),j(he,re,Be,"",function(ve){return ve})):he!=null&&(P(he)&&(he=L(he,Be+(!he.key||ge&&ge.key===he.key?"":(""+he.key).replace(Z,"$&/")+"/")+z)),re.push(he)),1;if(ge=0,ee=ee===""?".":ee+":",A(z))for(var Le=0;Le<z.length;Le++){ye=z[Le];var He=ee+k(ye,Le);ge+=j(ye,re,Be,He,he)}else if(He=y(z),typeof He=="function")for(z=He.call(z),Le=0;!(ye=z.next()).done;)ye=ye.value,He=ee+k(ye,Le++),ge+=j(ye,re,Be,He,he);else if(ye==="object")throw re=String(z),Error("Objects are not valid as a React child (found: "+(re==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":re)+"). If you meant to render a collection of children, use an array instead.");return ge}function te(z,re,Be){if(z==null)return z;var ee=[],he=0;return j(z,ee,"","",function(ye){return re.call(Be,ye,he++)}),ee}function ie(z){if(z._status===-1){var re=z._result;re=re(),re.then(function(Be){(z._status===0||z._status===-1)&&(z._status=1,z._result=Be)},function(Be){(z._status===0||z._status===-1)&&(z._status=2,z._result=Be)}),z._status===-1&&(z._status=0,z._result=re)}if(z._status===1)return z._result.default;throw z._result}var le={current:null},W={transition:null},de={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:W,ReactCurrentOwner:C};function ce(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:te,forEach:function(z,re,Be){te(z,function(){re.apply(this,arguments)},Be)},count:function(z){var re=0;return te(z,function(){re++}),re},toArray:function(z){return te(z,function(re){return re})||[]},only:function(z){if(!P(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Ct.Component=_,Ct.Fragment=t,Ct.Profiler=o,Ct.PureComponent=U,Ct.StrictMode=r,Ct.Suspense=h,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,Ct.act=ce,Ct.cloneElement=function(z,re,Be){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ee=M({},z.props),he=z.key,ye=z.ref,ge=z._owner;if(re!=null){if(re.ref!==void 0&&(ye=re.ref,ge=C.current),re.key!==void 0&&(he=""+re.key),z.type&&z.type.defaultProps)var Le=z.type.defaultProps;for(He in re)V.call(re,He)&&!D.hasOwnProperty(He)&&(ee[He]=re[He]===void 0&&Le!==void 0?Le[He]:re[He])}var He=arguments.length-2;if(He===1)ee.children=Be;else if(1<He){Le=Array(He);for(var ve=0;ve<He;ve++)Le[ve]=arguments[ve+2];ee.children=Le}return{$$typeof:s,type:z.type,key:he,ref:ye,props:ee,_owner:ge}},Ct.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},Ct.createElement=H,Ct.createFactory=function(z){var re=H.bind(null,z);return re.type=z,re},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(z){return{$$typeof:d,render:z}},Ct.isValidElement=P,Ct.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:ie}},Ct.memo=function(z,re){return{$$typeof:m,type:z,compare:re===void 0?null:re}},Ct.startTransition=function(z){var re=W.transition;W.transition={};try{z()}finally{W.transition=re}},Ct.unstable_act=ce,Ct.useCallback=function(z,re){return le.current.useCallback(z,re)},Ct.useContext=function(z){return le.current.useContext(z)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(z){return le.current.useDeferredValue(z)},Ct.useEffect=function(z,re){return le.current.useEffect(z,re)},Ct.useId=function(){return le.current.useId()},Ct.useImperativeHandle=function(z,re,Be){return le.current.useImperativeHandle(z,re,Be)},Ct.useInsertionEffect=function(z,re){return le.current.useInsertionEffect(z,re)},Ct.useLayoutEffect=function(z,re){return le.current.useLayoutEffect(z,re)},Ct.useMemo=function(z,re){return le.current.useMemo(z,re)},Ct.useReducer=function(z,re,Be){return le.current.useReducer(z,re,Be)},Ct.useRef=function(z){return le.current.useRef(z)},Ct.useState=function(z){return le.current.useState(z)},Ct.useSyncExternalStore=function(z,re,Be){return le.current.useSyncExternalStore(z,re,Be)},Ct.useTransition=function(){return le.current.useTransition()},Ct.version="18.3.1",Ct}var Um;function tf(){return Um||(Um=1,xd.exports=Ox()),xd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fm;function zx(){if(Fm)return Sa;Fm=1;var s=tf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,m){var g,v={},y=null,E=null;m!==void 0&&(y=""+m),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(E=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(v[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)v[g]===void 0&&(v[g]=h[g]);return{$$typeof:e,type:d,key:y,ref:E,props:v,_owner:o.current}}return Sa.Fragment=t,Sa.jsx=u,Sa.jsxs=u,Sa}var Om;function Bx(){return Om||(Om=1,vd.exports=zx()),vd.exports}var f=Bx(),Ie=tf();const Hx=Fx(Ie);var Wl={},_d={exports:{}},ri={},yd={exports:{}},Sd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function Vx(){return zm||(zm=1,(function(s){function e(W,de){var ce=W.length;W.push(de);e:for(;0<ce;){var z=ce-1>>>1,re=W[z];if(0<o(re,de))W[z]=de,W[ce]=re,ce=z;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var de=W[0],ce=W.pop();if(ce!==de){W[0]=ce;e:for(var z=0,re=W.length,Be=re>>>1;z<Be;){var ee=2*(z+1)-1,he=W[ee],ye=ee+1,ge=W[ye];if(0>o(he,ce))ye<re&&0>o(ge,he)?(W[z]=ge,W[ye]=ce,z=ye):(W[z]=he,W[ee]=ce,z=ee);else if(ye<re&&0>o(ge,ce))W[z]=ge,W[ye]=ce,z=ye;else break e}}return de}function o(W,de){var ce=W.sortIndex-de.sortIndex;return ce!==0?ce:W.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],m=[],g=1,v=null,y=3,E=!1,M=!1,w=!1,_=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(W){for(var de=t(m);de!==null;){if(de.callback===null)r(m);else if(de.startTime<=W)r(m),de.sortIndex=de.expirationTime,e(h,de);else break;de=t(m)}}function A(W){if(w=!1,b(W),!M)if(t(h)!==null)M=!0,ie(V);else{var de=t(m);de!==null&&le(A,de.startTime-W)}}function V(W,de){M=!1,w&&(w=!1,S(H),H=-1),E=!0;var ce=y;try{for(b(de),v=t(h);v!==null&&(!(v.expirationTime>de)||W&&!B());){var z=v.callback;if(typeof z=="function"){v.callback=null,y=v.priorityLevel;var re=z(v.expirationTime<=de);de=s.unstable_now(),typeof re=="function"?v.callback=re:v===t(h)&&r(h),b(de)}else r(h);v=t(h)}if(v!==null)var Be=!0;else{var ee=t(m);ee!==null&&le(A,ee.startTime-de),Be=!1}return Be}finally{v=null,y=ce,E=!1}}var C=!1,D=null,H=-1,L=5,P=-1;function B(){return!(s.unstable_now()-P<L)}function Z(){if(D!==null){var W=s.unstable_now();P=W;var de=!0;try{de=D(!0,W)}finally{de?k():(C=!1,D=null)}}else C=!1}var k;if(typeof U=="function")k=function(){U(Z)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,te=j.port2;j.port1.onmessage=Z,k=function(){te.postMessage(null)}}else k=function(){_(Z,0)};function ie(W){D=W,C||(C=!0,k())}function le(W,de){H=_(function(){W(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(W){W.callback=null},s.unstable_continueExecution=function(){M||E||(M=!0,ie(V))},s.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<W?Math.floor(1e3/W):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(W){switch(y){case 1:case 2:case 3:var de=3;break;default:de=y}var ce=y;y=de;try{return W()}finally{y=ce}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(W,de){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var ce=y;y=W;try{return de()}finally{y=ce}},s.unstable_scheduleCallback=function(W,de,ce){var z=s.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?z+ce:z):ce=z,W){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=ce+re,W={id:g++,callback:de,priorityLevel:W,startTime:ce,expirationTime:re,sortIndex:-1},ce>z?(W.sortIndex=ce,e(m,W),t(h)===null&&W===t(m)&&(w?(S(H),H=-1):w=!0,le(A,ce-z))):(W.sortIndex=re,e(h,W),M||E||(M=!0,ie(V))),W},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(W){var de=y;return function(){var ce=y;y=de;try{return W.apply(this,arguments)}finally{y=ce}}}})(Sd)),Sd}var Bm;function jx(){return Bm||(Bm=1,yd.exports=Vx()),yd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hm;function Gx(){if(Hm)return ri;Hm=1;var s=tf(),e=jx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function y(n){return h.call(v,n)?!0:h.call(g,n)?!1:m.test(n)?v[n]=!0:(g[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,a,c,p,x,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=x,this.removeEmptyString=T}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function U(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,U);_[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,U);_[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,U);_[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function b(n,i,a,c){var p=_.hasOwnProperty(i)?_[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,c)&&(a=null),c||p===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),C=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),L=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),B=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),W=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var ce=Object.assign,z;function re(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Be=!1;function ee(n,i){if(!n||Be)return"";Be=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var c=oe}Reflect.construct(n,[],i)}else{try{i.call()}catch(oe){c=oe}n.call(i.prototype)}else{try{throw Error()}catch(oe){c=oe}n()}}catch(oe){if(oe&&c&&typeof oe.stack=="string"){for(var p=oe.stack.split(`
`),x=c.stack.split(`
`),T=p.length-1,O=x.length-1;1<=T&&0<=O&&p[T]!==x[O];)O--;for(;1<=T&&0<=O;T--,O--)if(p[T]!==x[O]){if(T!==1||O!==1)do if(T--,O--,0>O||p[T]!==x[O]){var G=`
`+p[T].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=T&&0<=O);break}}}finally{Be=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?re(n):""}function he(n){switch(n.tag){case 5:return re(n.type);case 16:return re("Lazy");case 13:return re("Suspense");case 19:return re("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case C:return"Portal";case L:return"Profiler";case H:return"StrictMode";case k:return"Suspense";case j:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case P:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:ye(n.type)||"Memo";case ie:i=n._payload,n=n._init;try{return ye(n(i))}catch{}}return null}function ge(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Le(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function He(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ve(n){var i=He(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,x=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){c=""+T,x.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function De(n){n._valueTracker||(n._valueTracker=ve(n))}function fe(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=He(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Se(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function F(n,i){var a=i.checked;return ce({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Ve(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Le(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Te(n,i){i=i.checked,i!=null&&b(n,"checked",i,!1)}function ke(n,i){Te(n,i);var a=Le(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?at(n,i.type,a):i.hasOwnProperty("defaultValue")&&at(n,i.type,Le(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Me(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function at(n,i,a){(i!=="number"||Se(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ge=Array.isArray;function I(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Le(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function R(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ce({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ge(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Le(a)}}function me(n,i){var a=Le(i.value),c=Le(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Je(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Fe,Oe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Fe=Fe||document.createElement("div"),Fe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Fe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function xt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ke=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(n){Ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ce[i]=Ce[n]})});function ot(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ce.hasOwnProperty(n)&&Ce[n]?(""+i).trim():i+"px"}function lt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=ot(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var Ye=ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _t(n,i){if(i){if(Ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function gt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ze=null,ue=null,xe=null;function We(n){if(n=oa(n)){if(typeof ze!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ol(i),ze(n.stateNode,n.type,i))}}function qe(n){ue?xe?xe.push(n):xe=[n]:ue=n}function ht(){if(ue){var n=ue,i=xe;if(xe=ue=null,We(n),i)for(n=0;n<i.length;n++)We(i[n])}}function kt(n,i){return n(i)}function Zt(){}var yt=!1;function Ln(n,i,a){if(yt)return n(i,a);yt=!0;try{return kt(n,i,a)}finally{yt=!1,(ue!==null||xe!==null)&&(Zt(),ht())}}function cn(n,i){var a=n.stateNode;if(a===null)return null;var c=ol(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var oi=!1;if(d)try{var Kn={};Object.defineProperty(Kn,"passive",{get:function(){oi=!0}}),window.addEventListener("test",Kn,Kn),window.removeEventListener("test",Kn,Kn)}catch{oi=!1}function Pi(n,i,a,c,p,x,T,O,G){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(a,oe)}catch(Ae){this.onError(Ae)}}var mi=!1,ir=null,gi=!1,Wi=null,Rr={onError:function(n){mi=!0,ir=n}};function Ni(n,i,a,c,p,x,T,O,G){mi=!1,ir=null,Pi.apply(Rr,arguments)}function Xi(n,i,a,c,p,x,T,O,G){if(Ni.apply(this,arguments),mi){if(mi){var oe=ir;mi=!1,ir=null}else throw Error(t(198));gi||(gi=!0,Wi=oe)}}function Cn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function rs(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function rr(n){if(Cn(n)!==n)throw Error(t(188))}function Us(n){var i=n.alternate;if(!i){if(i=Cn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var x=p.alternate;if(x===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===x.child){for(x=p.child;x;){if(x===a)return rr(p),n;if(x===c)return rr(p),i;x=x.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=x;else{for(var T=!1,O=p.child;O;){if(O===a){T=!0,a=p,c=x;break}if(O===c){T=!0,c=p,a=x;break}O=O.sibling}if(!T){for(O=x.child;O;){if(O===a){T=!0,a=x,c=p;break}if(O===c){T=!0,c=x,a=p;break}O=O.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function N(n){return n=Us(n),n!==null?$(n):null}function $(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=$(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,K=e.unstable_shouldYield,Pe=e.unstable_requestPaint,be=e.unstable_now,tt=e.unstable_getCurrentPriorityLevel,Ze=e.unstable_ImmediatePriority,ft=e.unstable_UserBlockingPriority,pt=e.unstable_NormalPriority,et=e.unstable_LowPriority,Tt=e.unstable_IdlePriority,Nt=null,At=null;function mn(n){if(At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var ct=Math.clz32?Math.clz32:Rt,it=Math.log,Hn=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(it(n)/Hn|0)|0}var gn=64,Jn=4194304;function rn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ai(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,x=n.pingedLanes,T=a&268435455;if(T!==0){var O=T&~p;O!==0?c=rn(O):(x&=T,x!==0&&(c=rn(x)))}else T=a&~p,T!==0?c=rn(T):x!==0&&(c=rn(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,x=i&-i,p>=x||p===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ct(i),p=1<<a,c|=n[a],i&=~p;return c}function Mt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-ct(x),O=1<<T,G=p[T];G===-1?((O&a)===0||(O&c)!==0)&&(p[T]=Mt(O,i)):G<=i&&(n.expiredLanes|=O),x&=~O}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Sn(){var n=gn;return gn<<=1,(gn&4194240)===0&&(gn=64),n}function un(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Mn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ct(i),n[i]=a}function qi(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-ct(a),x=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~x}}function Fs(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ct(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var Ut=0;function Go(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Wo,Os,Xo,sr,qo,zs=!1,ss=[],Li=null,we=null,je=null,Xt=new Map,dn=new Map,on=[],In="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function bn(n,i){switch(n){case"focusin":case"focusout":Li=null;break;case"dragenter":case"dragleave":we=null;break;case"mouseover":case"mouseout":je=null;break;case"pointerover":case"pointerout":Xt.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":dn.delete(i.pointerId)}}function or(n,i,a,c,p,x){return n===null||n.nativeEvent!==x?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[p]},i!==null&&(i=oa(i),i!==null&&Os(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Yo(n,i,a,c,p){switch(i){case"focusin":return Li=or(Li,n,i,a,c,p),!0;case"dragenter":return we=or(we,n,i,a,c,p),!0;case"mouseover":return je=or(je,n,i,a,c,p),!0;case"pointerover":var x=p.pointerId;return Xt.set(x,or(Xt.get(x)||null,n,i,a,c,p)),!0;case"gotpointercapture":return x=p.pointerId,dn.set(x,or(dn.get(x)||null,n,i,a,c,p)),!0}return!1}function os(n){var i=as(n.target);if(i!==null){var a=Cn(i);if(a!==null){if(i=a.tag,i===13){if(i=rs(a),i!==null){n.blockedOn=i,qo(n.priority,function(){Xo(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ar(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Gc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Lt=c,a.target.dispatchEvent(c),Lt=null}else return i=oa(a),i!==null&&Os(i),n.blockedOn=a,!1;i.shift()}return!0}function Et(n,i,a){ar(n)&&a.delete(i)}function Zn(){zs=!1,Li!==null&&ar(Li)&&(Li=null),we!==null&&ar(we)&&(we=null),je!==null&&ar(je)&&(je=null),Xt.forEach(Et),dn.forEach(Et)}function Ii(n,i){n.blockedOn===i&&(n.blockedOn=null,zs||(zs=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Zn)))}function Pr(n){function i(p){return Ii(p,n)}if(0<ss.length){Ii(ss[0],n);for(var a=1;a<ss.length;a++){var c=ss[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Li!==null&&Ii(Li,n),we!==null&&Ii(we,n),je!==null&&Ii(je,n),Xt.forEach(i),dn.forEach(i),a=0;a<on.length;a++)c=on[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<on.length&&(a=on[0],a.blockedOn===null);)os(a),a.blockedOn===null&&on.shift()}var Bs=A.ReactCurrentBatchConfig,qa=!0;function lv(n,i,a,c){var p=Ut,x=Bs.transition;Bs.transition=null;try{Ut=1,jc(n,i,a,c)}finally{Ut=p,Bs.transition=x}}function cv(n,i,a,c){var p=Ut,x=Bs.transition;Bs.transition=null;try{Ut=4,jc(n,i,a,c)}finally{Ut=p,Bs.transition=x}}function jc(n,i,a,c){if(qa){var p=Gc(n,i,a,c);if(p===null)au(n,i,c,Ya,a),bn(n,c);else if(Yo(p,n,i,a,c))c.stopPropagation();else if(bn(n,c),i&4&&-1<In.indexOf(n)){for(;p!==null;){var x=oa(p);if(x!==null&&Wo(x),x=Gc(n,i,a,c),x===null&&au(n,i,c,Ya,a),x===p)break;p=x}p!==null&&c.stopPropagation()}else au(n,i,c,null,a)}}var Ya=null;function Gc(n,i,a,c){if(Ya=null,n=Y(c),n=as(n),n!==null)if(i=Cn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=rs(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ya=n,null}function Sf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tt()){case Ze:return 1;case ft:return 4;case pt:case et:return 16;case Tt:return 536870912;default:return 16}default:return 16}}var Nr=null,Wc=null,$a=null;function Mf(){if($a)return $a;var n,i=Wc,a=i.length,c,p="value"in Nr?Nr.value:Nr.textContent,x=p.length;for(n=0;n<a&&i[n]===p[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===p[x-c];c++);return $a=p.slice(n,1<c?1-c:void 0)}function Ka(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ja(){return!0}function Ef(){return!1}function li(n){function i(a,c,p,x,T){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(x):x[O]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Ja:Ef,this.isPropagationStopped=Ef,this}return ce(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),i}var Hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xc=li(Hs),$o=ce({},Hs,{view:0,detail:0}),uv=li($o),qc,Yc,Ko,Za=ce({},$o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ko&&(Ko&&n.type==="mousemove"?(qc=n.screenX-Ko.screenX,Yc=n.screenY-Ko.screenY):Yc=qc=0,Ko=n),qc)},movementY:function(n){return"movementY"in n?n.movementY:Yc}}),wf=li(Za),dv=ce({},Za,{dataTransfer:0}),hv=li(dv),fv=ce({},$o,{relatedTarget:0}),$c=li(fv),pv=ce({},Hs,{animationName:0,elapsedTime:0,pseudoElement:0}),mv=li(pv),gv=ce({},Hs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),vv=li(gv),xv=ce({},Hs,{data:0}),Tf=li(xv),_v={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Mv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Sv[n])?!!i[n]:!1}function Kc(){return Mv}var Ev=ce({},$o,{key:function(n){if(n.key){var i=_v[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ka(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?yv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(n){return n.type==="keypress"?Ka(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ka(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),wv=li(Ev),Tv=ce({},Za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Af=li(Tv),Av=ce({},$o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),Cv=li(Av),bv=ce({},Hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rv=li(bv),Pv=ce({},Za,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Nv=li(Pv),Lv=[9,13,27,32],Jc=d&&"CompositionEvent"in window,Jo=null;d&&"documentMode"in document&&(Jo=document.documentMode);var Iv=d&&"TextEvent"in window&&!Jo,Cf=d&&(!Jc||Jo&&8<Jo&&11>=Jo),bf=" ",Rf=!1;function Pf(n,i){switch(n){case"keyup":return Lv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Vs=!1;function Dv(n,i){switch(n){case"compositionend":return Nf(i);case"keypress":return i.which!==32?null:(Rf=!0,bf);case"textInput":return n=i.data,n===bf&&Rf?null:n;default:return null}}function kv(n,i){if(Vs)return n==="compositionend"||!Jc&&Pf(n,i)?(n=Mf(),$a=Wc=Nr=null,Vs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Cf&&i.locale!=="ko"?null:i.data;default:return null}}var Uv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Lf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Uv[n.type]:i==="textarea"}function If(n,i,a,c){qe(c),i=il(i,"onChange"),0<i.length&&(a=new Xc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Zo=null,Qo=null;function Fv(n){Jf(n,0)}function Qa(n){var i=qs(n);if(fe(i))return n}function Ov(n,i){if(n==="change")return i}var Df=!1;if(d){var Zc;if(d){var Qc="oninput"in document;if(!Qc){var kf=document.createElement("div");kf.setAttribute("oninput","return;"),Qc=typeof kf.oninput=="function"}Zc=Qc}else Zc=!1;Df=Zc&&(!document.documentMode||9<document.documentMode)}function Uf(){Zo&&(Zo.detachEvent("onpropertychange",Ff),Qo=Zo=null)}function Ff(n){if(n.propertyName==="value"&&Qa(Qo)){var i=[];If(i,Qo,n,Y(n)),Ln(Fv,i)}}function zv(n,i,a){n==="focusin"?(Uf(),Zo=i,Qo=a,Zo.attachEvent("onpropertychange",Ff)):n==="focusout"&&Uf()}function Bv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qa(Qo)}function Hv(n,i){if(n==="click")return Qa(i)}function Vv(n,i){if(n==="input"||n==="change")return Qa(i)}function jv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Di=typeof Object.is=="function"?Object.is:jv;function ea(n,i){if(Di(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(i,p)||!Di(n[p],i[p]))return!1}return!0}function Of(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function zf(n,i){var a=Of(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Of(a)}}function Bf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Bf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Hf(){for(var n=window,i=Se();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Se(n.document)}return i}function eu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Gv(n){var i=Hf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Bf(a.ownerDocument.documentElement,a)){if(c!==null&&eu(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,x=Math.min(c.start,p);c=c.end===void 0?x:Math.min(c.end,p),!n.extend&&x>c&&(p=c,c=x,x=p),p=zf(a,x);var T=zf(a,c);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),x>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Wv=d&&"documentMode"in document&&11>=document.documentMode,js=null,tu=null,ta=null,nu=!1;function Vf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nu||js==null||js!==Se(c)||(c=js,"selectionStart"in c&&eu(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ta&&ea(ta,c)||(ta=c,c=il(tu,"onSelect"),0<c.length&&(i=new Xc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=js)))}function el(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Gs={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionend:el("Transition","TransitionEnd")},iu={},jf={};d&&(jf=document.createElement("div").style,"AnimationEvent"in window||(delete Gs.animationend.animation,delete Gs.animationiteration.animation,delete Gs.animationstart.animation),"TransitionEvent"in window||delete Gs.transitionend.transition);function tl(n){if(iu[n])return iu[n];if(!Gs[n])return n;var i=Gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in jf)return iu[n]=i[a];return n}var Gf=tl("animationend"),Wf=tl("animationiteration"),Xf=tl("animationstart"),qf=tl("transitionend"),Yf=new Map,$f="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Lr(n,i){Yf.set(n,i),l(i,[n])}for(var ru=0;ru<$f.length;ru++){var su=$f[ru],Xv=su.toLowerCase(),qv=su[0].toUpperCase()+su.slice(1);Lr(Xv,"on"+qv)}Lr(Gf,"onAnimationEnd"),Lr(Wf,"onAnimationIteration"),Lr(Xf,"onAnimationStart"),Lr("dblclick","onDoubleClick"),Lr("focusin","onFocus"),Lr("focusout","onBlur"),Lr(qf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yv=new Set("cancel close invalid load scroll toggle".split(" ").concat(na));function Kf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Xi(c,i,void 0,n),n.currentTarget=null}function Jf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var T=c.length-1;0<=T;T--){var O=c[T],G=O.instance,oe=O.currentTarget;if(O=O.listener,G!==x&&p.isPropagationStopped())break e;Kf(p,O,oe),x=G}else for(T=0;T<c.length;T++){if(O=c[T],G=O.instance,oe=O.currentTarget,O=O.listener,G!==x&&p.isPropagationStopped())break e;Kf(p,O,oe),x=G}}}if(gi)throw n=Wi,gi=!1,Wi=null,n}function Yt(n,i){var a=i[fu];a===void 0&&(a=i[fu]=new Set);var c=n+"__bubble";a.has(c)||(Zf(i,n,2,!1),a.add(c))}function ou(n,i,a){var c=0;i&&(c|=4),Zf(a,n,c,i)}var nl="_reactListening"+Math.random().toString(36).slice(2);function ia(n){if(!n[nl]){n[nl]=!0,r.forEach(function(a){a!=="selectionchange"&&(Yv.has(a)||ou(a,!1,n),ou(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[nl]||(i[nl]=!0,ou("selectionchange",!1,i))}}function Zf(n,i,a,c){switch(Sf(i)){case 1:var p=lv;break;case 4:p=cv;break;default:p=jc}a=p.bind(null,i,a,n),p=void 0,!oi||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function au(n,i,a,c,p){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var O=c.stateNode.containerInfo;if(O===p||O.nodeType===8&&O.parentNode===p)break;if(T===4)for(T=c.return;T!==null;){var G=T.tag;if((G===3||G===4)&&(G=T.stateNode.containerInfo,G===p||G.nodeType===8&&G.parentNode===p))return;T=T.return}for(;O!==null;){if(T=as(O),T===null)return;if(G=T.tag,G===5||G===6){c=x=T;continue e}O=O.parentNode}}c=c.return}Ln(function(){var oe=x,Ae=Y(a),Re=[];e:{var Ee=Yf.get(n);if(Ee!==void 0){var $e=Xc,nt=n;switch(n){case"keypress":if(Ka(a)===0)break e;case"keydown":case"keyup":$e=wv;break;case"focusin":nt="focus",$e=$c;break;case"focusout":nt="blur",$e=$c;break;case"beforeblur":case"afterblur":$e=$c;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$e=wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$e=hv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$e=Cv;break;case Gf:case Wf:case Xf:$e=mv;break;case qf:$e=Rv;break;case"scroll":$e=uv;break;case"wheel":$e=Nv;break;case"copy":case"cut":case"paste":$e=vv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$e=Af}var rt=(i&4)!==0,an=!rt&&n==="scroll",J=rt?Ee!==null?Ee+"Capture":null:Ee;rt=[];for(var q=oe,ne;q!==null;){ne=q;var Ne=ne.stateNode;if(ne.tag===5&&Ne!==null&&(ne=Ne,J!==null&&(Ne=cn(q,J),Ne!=null&&rt.push(ra(q,Ne,ne)))),an)break;q=q.return}0<rt.length&&(Ee=new $e(Ee,nt,null,a,Ae),Re.push({event:Ee,listeners:rt}))}}if((i&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",$e=n==="mouseout"||n==="pointerout",Ee&&a!==Lt&&(nt=a.relatedTarget||a.fromElement)&&(as(nt)||nt[lr]))break e;if(($e||Ee)&&(Ee=Ae.window===Ae?Ae:(Ee=Ae.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,$e?(nt=a.relatedTarget||a.toElement,$e=oe,nt=nt?as(nt):null,nt!==null&&(an=Cn(nt),nt!==an||nt.tag!==5&&nt.tag!==6)&&(nt=null)):($e=null,nt=oe),$e!==nt)){if(rt=wf,Ne="onMouseLeave",J="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Af,Ne="onPointerLeave",J="onPointerEnter",q="pointer"),an=$e==null?Ee:qs($e),ne=nt==null?Ee:qs(nt),Ee=new rt(Ne,q+"leave",$e,a,Ae),Ee.target=an,Ee.relatedTarget=ne,Ne=null,as(Ae)===oe&&(rt=new rt(J,q+"enter",nt,a,Ae),rt.target=ne,rt.relatedTarget=an,Ne=rt),an=Ne,$e&&nt)t:{for(rt=$e,J=nt,q=0,ne=rt;ne;ne=Ws(ne))q++;for(ne=0,Ne=J;Ne;Ne=Ws(Ne))ne++;for(;0<q-ne;)rt=Ws(rt),q--;for(;0<ne-q;)J=Ws(J),ne--;for(;q--;){if(rt===J||J!==null&&rt===J.alternate)break t;rt=Ws(rt),J=Ws(J)}rt=null}else rt=null;$e!==null&&Qf(Re,Ee,$e,rt,!1),nt!==null&&an!==null&&Qf(Re,an,nt,rt,!0)}}e:{if(Ee=oe?qs(oe):window,$e=Ee.nodeName&&Ee.nodeName.toLowerCase(),$e==="select"||$e==="input"&&Ee.type==="file")var st=Ov;else if(Lf(Ee))if(Df)st=Vv;else{st=Bv;var ut=zv}else($e=Ee.nodeName)&&$e.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(st=Hv);if(st&&(st=st(n,oe))){If(Re,st,a,Ae);break e}ut&&ut(n,Ee,oe),n==="focusout"&&(ut=Ee._wrapperState)&&ut.controlled&&Ee.type==="number"&&at(Ee,"number",Ee.value)}switch(ut=oe?qs(oe):window,n){case"focusin":(Lf(ut)||ut.contentEditable==="true")&&(js=ut,tu=oe,ta=null);break;case"focusout":ta=tu=js=null;break;case"mousedown":nu=!0;break;case"contextmenu":case"mouseup":case"dragend":nu=!1,Vf(Re,a,Ae);break;case"selectionchange":if(Wv)break;case"keydown":case"keyup":Vf(Re,a,Ae)}var dt;if(Jc)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else Vs?Pf(n,a)&&(vt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(vt="onCompositionStart");vt&&(Cf&&a.locale!=="ko"&&(Vs||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&Vs&&(dt=Mf()):(Nr=Ae,Wc="value"in Nr?Nr.value:Nr.textContent,Vs=!0)),ut=il(oe,vt),0<ut.length&&(vt=new Tf(vt,n,null,a,Ae),Re.push({event:vt,listeners:ut}),dt?vt.data=dt:(dt=Nf(a),dt!==null&&(vt.data=dt)))),(dt=Iv?Dv(n,a):kv(n,a))&&(oe=il(oe,"onBeforeInput"),0<oe.length&&(Ae=new Tf("onBeforeInput","beforeinput",null,a,Ae),Re.push({event:Ae,listeners:oe}),Ae.data=dt))}Jf(Re,i)})}function ra(n,i,a){return{instance:n,listener:i,currentTarget:a}}function il(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,x=p.stateNode;p.tag===5&&x!==null&&(p=x,x=cn(n,a),x!=null&&c.unshift(ra(n,x,p)),x=cn(n,i),x!=null&&c.push(ra(n,x,p))),n=n.return}return c}function Ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Qf(n,i,a,c,p){for(var x=i._reactName,T=[];a!==null&&a!==c;){var O=a,G=O.alternate,oe=O.stateNode;if(G!==null&&G===c)break;O.tag===5&&oe!==null&&(O=oe,p?(G=cn(a,x),G!=null&&T.unshift(ra(a,G,O))):p||(G=cn(a,x),G!=null&&T.push(ra(a,G,O)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var $v=/\r\n?/g,Kv=/\u0000|\uFFFD/g;function ep(n){return(typeof n=="string"?n:""+n).replace($v,`
`).replace(Kv,"")}function rl(n,i,a){if(i=ep(i),ep(n)!==i&&a)throw Error(t(425))}function sl(){}var lu=null,cu=null;function uu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var du=typeof setTimeout=="function"?setTimeout:void 0,Jv=typeof clearTimeout=="function"?clearTimeout:void 0,tp=typeof Promise=="function"?Promise:void 0,Zv=typeof queueMicrotask=="function"?queueMicrotask:typeof tp<"u"?function(n){return tp.resolve(null).then(n).catch(Qv)}:du;function Qv(n){setTimeout(function(){throw n})}function hu(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Pr(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Pr(i)}function Ir(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function np(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Xs=Math.random().toString(36).slice(2),Yi="__reactFiber$"+Xs,sa="__reactProps$"+Xs,lr="__reactContainer$"+Xs,fu="__reactEvents$"+Xs,ex="__reactListeners$"+Xs,tx="__reactHandles$"+Xs;function as(n){var i=n[Yi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[lr]||a[Yi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=np(n);n!==null;){if(a=n[Yi])return a;n=np(n)}return i}n=a,a=n.parentNode}return null}function oa(n){return n=n[Yi]||n[lr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function qs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ol(n){return n[sa]||null}var pu=[],Ys=-1;function Dr(n){return{current:n}}function $t(n){0>Ys||(n.current=pu[Ys],pu[Ys]=null,Ys--)}function qt(n,i){Ys++,pu[Ys]=n.current,n.current=i}var kr={},Dn=Dr(kr),Qn=Dr(!1),ls=kr;function $s(n,i){var a=n.type.contextTypes;if(!a)return kr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},x;for(x in a)p[x]=i[x];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function ei(n){return n=n.childContextTypes,n!=null}function al(){$t(Qn),$t(Dn)}function ip(n,i,a){if(Dn.current!==kr)throw Error(t(168));qt(Dn,i),qt(Qn,a)}function rp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,ge(n)||"Unknown",p));return ce({},a,c)}function ll(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||kr,ls=Dn.current,qt(Dn,n),qt(Qn,Qn.current),!0}function sp(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=rp(n,i,ls),c.__reactInternalMemoizedMergedChildContext=n,$t(Qn),$t(Dn),qt(Dn,n)):$t(Qn),qt(Qn,a)}var cr=null,cl=!1,mu=!1;function op(n){cr===null?cr=[n]:cr.push(n)}function nx(n){cl=!0,op(n)}function Ur(){if(!mu&&cr!==null){mu=!0;var n=0,i=Ut;try{var a=cr;for(Ut=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}cr=null,cl=!1}catch(p){throw cr!==null&&(cr=cr.slice(n+1)),se(Ze,Ur),p}finally{Ut=i,mu=!1}}return null}var Ks=[],Js=0,ul=null,dl=0,vi=[],xi=0,cs=null,ur=1,dr="";function us(n,i){Ks[Js++]=dl,Ks[Js++]=ul,ul=n,dl=i}function ap(n,i,a){vi[xi++]=ur,vi[xi++]=dr,vi[xi++]=cs,cs=n;var c=ur;n=dr;var p=32-ct(c)-1;c&=~(1<<p),a+=1;var x=32-ct(i)+p;if(30<x){var T=p-p%5;x=(c&(1<<T)-1).toString(32),c>>=T,p-=T,ur=1<<32-ct(i)+p|a<<p|c,dr=x+n}else ur=1<<x|a<<p|c,dr=n}function gu(n){n.return!==null&&(us(n,1),ap(n,1,0))}function vu(n){for(;n===ul;)ul=Ks[--Js],Ks[Js]=null,dl=Ks[--Js],Ks[Js]=null;for(;n===cs;)cs=vi[--xi],vi[xi]=null,dr=vi[--xi],vi[xi]=null,ur=vi[--xi],vi[xi]=null}var ci=null,ui=null,Jt=!1,ki=null;function lp(n,i){var a=Mi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function cp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ci=n,ui=Ir(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ci=n,ui=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=cs!==null?{id:ur,overflow:dr}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Mi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ci=n,ui=null,!0):!1;default:return!1}}function xu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function _u(n){if(Jt){var i=ui;if(i){var a=i;if(!cp(n,i)){if(xu(n))throw Error(t(418));i=Ir(a.nextSibling);var c=ci;i&&cp(n,i)?lp(c,a):(n.flags=n.flags&-4097|2,Jt=!1,ci=n)}}else{if(xu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Jt=!1,ci=n}}}function up(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ci=n}function hl(n){if(n!==ci)return!1;if(!Jt)return up(n),Jt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!uu(n.type,n.memoizedProps)),i&&(i=ui)){if(xu(n))throw dp(),Error(t(418));for(;i;)lp(n,i),i=Ir(i.nextSibling)}if(up(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){ui=Ir(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}ui=null}}else ui=ci?Ir(n.stateNode.nextSibling):null;return!0}function dp(){for(var n=ui;n;)n=Ir(n.nextSibling)}function Zs(){ui=ci=null,Jt=!1}function yu(n){ki===null?ki=[n]:ki.push(n)}var ix=A.ReactCurrentBatchConfig;function aa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,x=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(T){var O=p.refs;T===null?delete O[x]:O[x]=T},i._stringRef=x,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function fl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function hp(n){var i=n._init;return i(n._payload)}function fp(n){function i(J,q){if(n){var ne=J.deletions;ne===null?(J.deletions=[q],J.flags|=16):ne.push(q)}}function a(J,q){if(!n)return null;for(;q!==null;)i(J,q),q=q.sibling;return null}function c(J,q){for(J=new Map;q!==null;)q.key!==null?J.set(q.key,q):J.set(q.index,q),q=q.sibling;return J}function p(J,q){return J=Gr(J,q),J.index=0,J.sibling=null,J}function x(J,q,ne){return J.index=ne,n?(ne=J.alternate,ne!==null?(ne=ne.index,ne<q?(J.flags|=2,q):ne):(J.flags|=2,q)):(J.flags|=1048576,q)}function T(J){return n&&J.alternate===null&&(J.flags|=2),J}function O(J,q,ne,Ne){return q===null||q.tag!==6?(q=dd(ne,J.mode,Ne),q.return=J,q):(q=p(q,ne),q.return=J,q)}function G(J,q,ne,Ne){var st=ne.type;return st===D?Ae(J,q,ne.props.children,Ne,ne.key):q!==null&&(q.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===ie&&hp(st)===q.type)?(Ne=p(q,ne.props),Ne.ref=aa(J,q,ne),Ne.return=J,Ne):(Ne=Fl(ne.type,ne.key,ne.props,null,J.mode,Ne),Ne.ref=aa(J,q,ne),Ne.return=J,Ne)}function oe(J,q,ne,Ne){return q===null||q.tag!==4||q.stateNode.containerInfo!==ne.containerInfo||q.stateNode.implementation!==ne.implementation?(q=hd(ne,J.mode,Ne),q.return=J,q):(q=p(q,ne.children||[]),q.return=J,q)}function Ae(J,q,ne,Ne,st){return q===null||q.tag!==7?(q=xs(ne,J.mode,Ne,st),q.return=J,q):(q=p(q,ne),q.return=J,q)}function Re(J,q,ne){if(typeof q=="string"&&q!==""||typeof q=="number")return q=dd(""+q,J.mode,ne),q.return=J,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case V:return ne=Fl(q.type,q.key,q.props,null,J.mode,ne),ne.ref=aa(J,null,q),ne.return=J,ne;case C:return q=hd(q,J.mode,ne),q.return=J,q;case ie:var Ne=q._init;return Re(J,Ne(q._payload),ne)}if(Ge(q)||de(q))return q=xs(q,J.mode,ne,null),q.return=J,q;fl(J,q)}return null}function Ee(J,q,ne,Ne){var st=q!==null?q.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return st!==null?null:O(J,q,""+ne,Ne);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case V:return ne.key===st?G(J,q,ne,Ne):null;case C:return ne.key===st?oe(J,q,ne,Ne):null;case ie:return st=ne._init,Ee(J,q,st(ne._payload),Ne)}if(Ge(ne)||de(ne))return st!==null?null:Ae(J,q,ne,Ne,null);fl(J,ne)}return null}function $e(J,q,ne,Ne,st){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return J=J.get(ne)||null,O(q,J,""+Ne,st);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case V:return J=J.get(Ne.key===null?ne:Ne.key)||null,G(q,J,Ne,st);case C:return J=J.get(Ne.key===null?ne:Ne.key)||null,oe(q,J,Ne,st);case ie:var ut=Ne._init;return $e(J,q,ne,ut(Ne._payload),st)}if(Ge(Ne)||de(Ne))return J=J.get(ne)||null,Ae(q,J,Ne,st,null);fl(q,Ne)}return null}function nt(J,q,ne,Ne){for(var st=null,ut=null,dt=q,vt=q=0,Tn=null;dt!==null&&vt<ne.length;vt++){dt.index>vt?(Tn=dt,dt=null):Tn=dt.sibling;var Ft=Ee(J,dt,ne[vt],Ne);if(Ft===null){dt===null&&(dt=Tn);break}n&&dt&&Ft.alternate===null&&i(J,dt),q=x(Ft,q,vt),ut===null?st=Ft:ut.sibling=Ft,ut=Ft,dt=Tn}if(vt===ne.length)return a(J,dt),Jt&&us(J,vt),st;if(dt===null){for(;vt<ne.length;vt++)dt=Re(J,ne[vt],Ne),dt!==null&&(q=x(dt,q,vt),ut===null?st=dt:ut.sibling=dt,ut=dt);return Jt&&us(J,vt),st}for(dt=c(J,dt);vt<ne.length;vt++)Tn=$e(dt,J,vt,ne[vt],Ne),Tn!==null&&(n&&Tn.alternate!==null&&dt.delete(Tn.key===null?vt:Tn.key),q=x(Tn,q,vt),ut===null?st=Tn:ut.sibling=Tn,ut=Tn);return n&&dt.forEach(function(Wr){return i(J,Wr)}),Jt&&us(J,vt),st}function rt(J,q,ne,Ne){var st=de(ne);if(typeof st!="function")throw Error(t(150));if(ne=st.call(ne),ne==null)throw Error(t(151));for(var ut=st=null,dt=q,vt=q=0,Tn=null,Ft=ne.next();dt!==null&&!Ft.done;vt++,Ft=ne.next()){dt.index>vt?(Tn=dt,dt=null):Tn=dt.sibling;var Wr=Ee(J,dt,Ft.value,Ne);if(Wr===null){dt===null&&(dt=Tn);break}n&&dt&&Wr.alternate===null&&i(J,dt),q=x(Wr,q,vt),ut===null?st=Wr:ut.sibling=Wr,ut=Wr,dt=Tn}if(Ft.done)return a(J,dt),Jt&&us(J,vt),st;if(dt===null){for(;!Ft.done;vt++,Ft=ne.next())Ft=Re(J,Ft.value,Ne),Ft!==null&&(q=x(Ft,q,vt),ut===null?st=Ft:ut.sibling=Ft,ut=Ft);return Jt&&us(J,vt),st}for(dt=c(J,dt);!Ft.done;vt++,Ft=ne.next())Ft=$e(dt,J,vt,Ft.value,Ne),Ft!==null&&(n&&Ft.alternate!==null&&dt.delete(Ft.key===null?vt:Ft.key),q=x(Ft,q,vt),ut===null?st=Ft:ut.sibling=Ft,ut=Ft);return n&&dt.forEach(function(Ux){return i(J,Ux)}),Jt&&us(J,vt),st}function an(J,q,ne,Ne){if(typeof ne=="object"&&ne!==null&&ne.type===D&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case V:e:{for(var st=ne.key,ut=q;ut!==null;){if(ut.key===st){if(st=ne.type,st===D){if(ut.tag===7){a(J,ut.sibling),q=p(ut,ne.props.children),q.return=J,J=q;break e}}else if(ut.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===ie&&hp(st)===ut.type){a(J,ut.sibling),q=p(ut,ne.props),q.ref=aa(J,ut,ne),q.return=J,J=q;break e}a(J,ut);break}else i(J,ut);ut=ut.sibling}ne.type===D?(q=xs(ne.props.children,J.mode,Ne,ne.key),q.return=J,J=q):(Ne=Fl(ne.type,ne.key,ne.props,null,J.mode,Ne),Ne.ref=aa(J,q,ne),Ne.return=J,J=Ne)}return T(J);case C:e:{for(ut=ne.key;q!==null;){if(q.key===ut)if(q.tag===4&&q.stateNode.containerInfo===ne.containerInfo&&q.stateNode.implementation===ne.implementation){a(J,q.sibling),q=p(q,ne.children||[]),q.return=J,J=q;break e}else{a(J,q);break}else i(J,q);q=q.sibling}q=hd(ne,J.mode,Ne),q.return=J,J=q}return T(J);case ie:return ut=ne._init,an(J,q,ut(ne._payload),Ne)}if(Ge(ne))return nt(J,q,ne,Ne);if(de(ne))return rt(J,q,ne,Ne);fl(J,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,q!==null&&q.tag===6?(a(J,q.sibling),q=p(q,ne),q.return=J,J=q):(a(J,q),q=dd(ne,J.mode,Ne),q.return=J,J=q),T(J)):a(J,q)}return an}var Qs=fp(!0),pp=fp(!1),pl=Dr(null),ml=null,eo=null,Su=null;function Mu(){Su=eo=ml=null}function Eu(n){var i=pl.current;$t(pl),n._currentValue=i}function wu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function to(n,i){ml=n,Su=eo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ti=!0),n.firstContext=null)}function _i(n){var i=n._currentValue;if(Su!==n)if(n={context:n,memoizedValue:i,next:null},eo===null){if(ml===null)throw Error(t(308));eo=n,ml.dependencies={lanes:0,firstContext:n}}else eo=eo.next=n;return i}var ds=null;function Tu(n){ds===null?ds=[n]:ds.push(n)}function mp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,Tu(i)):(a.next=p.next,p.next=a),i.interleaved=a,hr(n,c)}function hr(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Fr=!1;function Au(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Or(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(It&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,hr(n,a)}return p=c.interleaved,p===null?(i.next=i,Tu(c)):(i.next=p.next,p.next=i),c.interleaved=i,hr(n,a)}function gl(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Fs(n,a)}}function vp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?p=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?p=x=i:x=x.next=i}else p=x=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:x,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function vl(n,i,a,c){var p=n.updateQueue;Fr=!1;var x=p.firstBaseUpdate,T=p.lastBaseUpdate,O=p.shared.pending;if(O!==null){p.shared.pending=null;var G=O,oe=G.next;G.next=null,T===null?x=oe:T.next=oe,T=G;var Ae=n.alternate;Ae!==null&&(Ae=Ae.updateQueue,O=Ae.lastBaseUpdate,O!==T&&(O===null?Ae.firstBaseUpdate=oe:O.next=oe,Ae.lastBaseUpdate=G))}if(x!==null){var Re=p.baseState;T=0,Ae=oe=G=null,O=x;do{var Ee=O.lane,$e=O.eventTime;if((c&Ee)===Ee){Ae!==null&&(Ae=Ae.next={eventTime:$e,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var nt=n,rt=O;switch(Ee=i,$e=a,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Re=nt.call($e,Re,Ee);break e}Re=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ee=typeof nt=="function"?nt.call($e,Re,Ee):nt,Ee==null)break e;Re=ce({},Re,Ee);break e;case 2:Fr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,Ee=p.effects,Ee===null?p.effects=[O]:Ee.push(O))}else $e={eventTime:$e,lane:Ee,tag:O.tag,payload:O.payload,callback:O.callback,next:null},Ae===null?(oe=Ae=$e,G=Re):Ae=Ae.next=$e,T|=Ee;if(O=O.next,O===null){if(O=p.shared.pending,O===null)break;Ee=O,O=Ee.next,Ee.next=null,p.lastBaseUpdate=Ee,p.shared.pending=null}}while(!0);if(Ae===null&&(G=Re),p.baseState=G,p.firstBaseUpdate=oe,p.lastBaseUpdate=Ae,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else x===null&&(p.shared.lanes=0);ps|=T,n.lanes=T,n.memoizedState=Re}}function xp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var la={},$i=Dr(la),ca=Dr(la),ua=Dr(la);function hs(n){if(n===la)throw Error(t(174));return n}function Cu(n,i){switch(qt(ua,i),qt(ca,n),qt($i,la),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Je(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Je(i,n)}$t($i),qt($i,i)}function no(){$t($i),$t(ca),$t(ua)}function _p(n){hs(ua.current);var i=hs($i.current),a=Je(i,n.type);i!==a&&(qt(ca,n),qt($i,a))}function bu(n){ca.current===n&&($t($i),$t(ca))}var Qt=Dr(0);function xl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ru=[];function Pu(){for(var n=0;n<Ru.length;n++)Ru[n]._workInProgressVersionPrimary=null;Ru.length=0}var _l=A.ReactCurrentDispatcher,Nu=A.ReactCurrentBatchConfig,fs=0,en=null,vn=null,En=null,yl=!1,da=!1,ha=0,rx=0;function kn(){throw Error(t(321))}function Lu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Di(n[a],i[a]))return!1;return!0}function Iu(n,i,a,c,p,x){if(fs=x,en=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,_l.current=n===null||n.memoizedState===null?lx:cx,n=a(c,p),da){x=0;do{if(da=!1,ha=0,25<=x)throw Error(t(301));x+=1,En=vn=null,i.updateQueue=null,_l.current=ux,n=a(c,p)}while(da)}if(_l.current=El,i=vn!==null&&vn.next!==null,fs=0,En=vn=en=null,yl=!1,i)throw Error(t(300));return n}function Du(){var n=ha!==0;return ha=0,n}function Ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?en.memoizedState=En=n:En=En.next=n,En}function yi(){if(vn===null){var n=en.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var i=En===null?en.memoizedState:En.next;if(i!==null)En=i,vn=n;else{if(n===null)throw Error(t(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},En===null?en.memoizedState=En=n:En=En.next=n}return En}function fa(n,i){return typeof i=="function"?i(n):i}function ku(n){var i=yi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=vn,p=c.baseQueue,x=a.pending;if(x!==null){if(p!==null){var T=p.next;p.next=x.next,x.next=T}c.baseQueue=p=x,a.pending=null}if(p!==null){x=p.next,c=c.baseState;var O=T=null,G=null,oe=x;do{var Ae=oe.lane;if((fs&Ae)===Ae)G!==null&&(G=G.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),c=oe.hasEagerState?oe.eagerState:n(c,oe.action);else{var Re={lane:Ae,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};G===null?(O=G=Re,T=c):G=G.next=Re,en.lanes|=Ae,ps|=Ae}oe=oe.next}while(oe!==null&&oe!==x);G===null?T=c:G.next=O,Di(c,i.memoizedState)||(ti=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do x=p.lane,en.lanes|=x,ps|=x,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Uu(n){var i=yi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,x=i.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do x=n(x,T.action),T=T.next;while(T!==p);Di(x,i.memoizedState)||(ti=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,c]}function yp(){}function Sp(n,i){var a=en,c=yi(),p=i(),x=!Di(c.memoizedState,p);if(x&&(c.memoizedState=p,ti=!0),c=c.queue,Fu(wp.bind(null,a,c,n),[n]),c.getSnapshot!==i||x||En!==null&&En.memoizedState.tag&1){if(a.flags|=2048,pa(9,Ep.bind(null,a,c,p,i),void 0,null),wn===null)throw Error(t(349));(fs&30)!==0||Mp(a,i,p)}return p}function Mp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=en.updateQueue,i===null?(i={lastEffect:null,stores:null},en.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Ep(n,i,a,c){i.value=a,i.getSnapshot=c,Tp(i)&&Ap(n)}function wp(n,i,a){return a(function(){Tp(i)&&Ap(n)})}function Tp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Di(n,a)}catch{return!0}}function Ap(n){var i=hr(n,1);i!==null&&zi(i,n,1,-1)}function Cp(n){var i=Ki();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:n},i.queue=n,n=n.dispatch=ax.bind(null,en,n),[i.memoizedState,n]}function pa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=en.updateQueue,i===null?(i={lastEffect:null,stores:null},en.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function bp(){return yi().memoizedState}function Sl(n,i,a,c){var p=Ki();en.flags|=n,p.memoizedState=pa(1|i,a,void 0,c===void 0?null:c)}function Ml(n,i,a,c){var p=yi();c=c===void 0?null:c;var x=void 0;if(vn!==null){var T=vn.memoizedState;if(x=T.destroy,c!==null&&Lu(c,T.deps)){p.memoizedState=pa(i,a,x,c);return}}en.flags|=n,p.memoizedState=pa(1|i,a,x,c)}function Rp(n,i){return Sl(8390656,8,n,i)}function Fu(n,i){return Ml(2048,8,n,i)}function Pp(n,i){return Ml(4,2,n,i)}function Np(n,i){return Ml(4,4,n,i)}function Lp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ip(n,i,a){return a=a!=null?a.concat([n]):null,Ml(4,4,Lp.bind(null,i,n),a)}function Ou(){}function Dp(n,i){var a=yi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Lu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function kp(n,i){var a=yi();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Lu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Up(n,i,a){return(fs&21)===0?(n.baseState&&(n.baseState=!1,ti=!0),n.memoizedState=a):(Di(a,i)||(a=Sn(),en.lanes|=a,ps|=a,n.baseState=!0),i)}function sx(n,i){var a=Ut;Ut=a!==0&&4>a?a:4,n(!0);var c=Nu.transition;Nu.transition={};try{n(!1),i()}finally{Ut=a,Nu.transition=c}}function Fp(){return yi().memoizedState}function ox(n,i,a){var c=Vr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Op(n))zp(i,a);else if(a=mp(n,i,a,c),a!==null){var p=jn();zi(a,n,c,p),Bp(a,i,c)}}function ax(n,i,a){var c=Vr(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Op(n))zp(i,p);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var T=i.lastRenderedState,O=x(T,a);if(p.hasEagerState=!0,p.eagerState=O,Di(O,T)){var G=i.interleaved;G===null?(p.next=p,Tu(i)):(p.next=G.next,G.next=p),i.interleaved=p;return}}catch{}finally{}a=mp(n,i,p,c),a!==null&&(p=jn(),zi(a,n,c,p),Bp(a,i,c))}}function Op(n){var i=n.alternate;return n===en||i!==null&&i===en}function zp(n,i){da=yl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Bp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Fs(n,a)}}var El={readContext:_i,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},lx={readContext:_i,useCallback:function(n,i){return Ki().memoizedState=[n,i===void 0?null:i],n},useContext:_i,useEffect:Rp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Sl(4194308,4,Lp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Sl(4194308,4,n,i)},useInsertionEffect:function(n,i){return Sl(4,2,n,i)},useMemo:function(n,i){var a=Ki();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ki();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=ox.bind(null,en,n),[c.memoizedState,n]},useRef:function(n){var i=Ki();return n={current:n},i.memoizedState=n},useState:Cp,useDebugValue:Ou,useDeferredValue:function(n){return Ki().memoizedState=n},useTransition:function(){var n=Cp(!1),i=n[0];return n=sx.bind(null,n[1]),Ki().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=en,p=Ki();if(Jt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),wn===null)throw Error(t(349));(fs&30)!==0||Mp(c,i,a)}p.memoizedState=a;var x={value:a,getSnapshot:i};return p.queue=x,Rp(wp.bind(null,c,x,n),[n]),c.flags|=2048,pa(9,Ep.bind(null,c,x,a,i),void 0,null),a},useId:function(){var n=Ki(),i=wn.identifierPrefix;if(Jt){var a=dr,c=ur;a=(c&~(1<<32-ct(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ha++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=rx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},cx={readContext:_i,useCallback:Dp,useContext:_i,useEffect:Fu,useImperativeHandle:Ip,useInsertionEffect:Pp,useLayoutEffect:Np,useMemo:kp,useReducer:ku,useRef:bp,useState:function(){return ku(fa)},useDebugValue:Ou,useDeferredValue:function(n){var i=yi();return Up(i,vn.memoizedState,n)},useTransition:function(){var n=ku(fa)[0],i=yi().memoizedState;return[n,i]},useMutableSource:yp,useSyncExternalStore:Sp,useId:Fp,unstable_isNewReconciler:!1},ux={readContext:_i,useCallback:Dp,useContext:_i,useEffect:Fu,useImperativeHandle:Ip,useInsertionEffect:Pp,useLayoutEffect:Np,useMemo:kp,useReducer:Uu,useRef:bp,useState:function(){return Uu(fa)},useDebugValue:Ou,useDeferredValue:function(n){var i=yi();return vn===null?i.memoizedState=n:Up(i,vn.memoizedState,n)},useTransition:function(){var n=Uu(fa)[0],i=yi().memoizedState;return[n,i]},useMutableSource:yp,useSyncExternalStore:Sp,useId:Fp,unstable_isNewReconciler:!1};function Ui(n,i){if(n&&n.defaultProps){i=ce({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function zu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ce({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var wl={isMounted:function(n){return(n=n._reactInternals)?Cn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=jn(),p=Vr(n),x=fr(c,p);x.payload=i,a!=null&&(x.callback=a),i=Or(n,x,p),i!==null&&(zi(i,n,p,c),gl(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=jn(),p=Vr(n),x=fr(c,p);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=Or(n,x,p),i!==null&&(zi(i,n,p,c),gl(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=jn(),c=Vr(n),p=fr(a,c);p.tag=2,i!=null&&(p.callback=i),i=Or(n,p,c),i!==null&&(zi(i,n,c,a),gl(i,n,c))}};function Hp(n,i,a,c,p,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,x,T):i.prototype&&i.prototype.isPureReactComponent?!ea(a,c)||!ea(p,x):!0}function Vp(n,i,a){var c=!1,p=kr,x=i.contextType;return typeof x=="object"&&x!==null?x=_i(x):(p=ei(i)?ls:Dn.current,c=i.contextTypes,x=(c=c!=null)?$s(n,p):kr),i=new i(a,x),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=wl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=x),i}function jp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&wl.enqueueReplaceState(i,i.state,null)}function Bu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Au(n);var x=i.contextType;typeof x=="object"&&x!==null?p.context=_i(x):(x=ei(i)?ls:Dn.current,p.context=$s(n,x)),p.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(zu(n,i,x,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&wl.enqueueReplaceState(p,p.state,null),vl(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function io(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var p=a}catch(x){p=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:i,stack:p,digest:null}}function Hu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Vu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var dx=typeof WeakMap=="function"?WeakMap:Map;function Gp(n,i,a){a=fr(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Nl||(Nl=!0,id=c),Vu(n,i)},a}function Wp(n,i,a){a=fr(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){Vu(n,i)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){Vu(n,i),typeof c!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Xp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new dx;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=Tx.bind(null,n,i,a),i.then(n,n))}function qp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Yp(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=fr(-1,1),i.tag=2,Or(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var hx=A.ReactCurrentOwner,ti=!1;function Vn(n,i,a,c){i.child=n===null?pp(i,null,a,c):Qs(i,n.child,a,c)}function $p(n,i,a,c,p){a=a.render;var x=i.ref;return to(i,p),c=Iu(n,i,a,c,x,p),a=Du(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,pr(n,i,p)):(Jt&&a&&gu(i),i.flags|=1,Vn(n,i,c,p),i.child)}function Kp(n,i,a,c,p){if(n===null){var x=a.type;return typeof x=="function"&&!ud(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Jp(n,i,x,c,p)):(n=Fl(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(x=n.child,(n.lanes&p)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:ea,a(T,c)&&n.ref===i.ref)return pr(n,i,p)}return i.flags|=1,n=Gr(x,c),n.ref=i.ref,n.return=i,i.child=n}function Jp(n,i,a,c,p){if(n!==null){var x=n.memoizedProps;if(ea(x,c)&&n.ref===i.ref)if(ti=!1,i.pendingProps=c=x,(n.lanes&p)!==0)(n.flags&131072)!==0&&(ti=!0);else return i.lanes=n.lanes,pr(n,i,p)}return ju(n,i,a,c,p)}function Zp(n,i,a){var c=i.pendingProps,p=c.children,x=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},qt(so,di),di|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,qt(so,di),di|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,qt(so,di),di|=c}else x!==null?(c=x.baseLanes|a,i.memoizedState=null):c=a,qt(so,di),di|=c;return Vn(n,i,p,a),i.child}function Qp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function ju(n,i,a,c,p){var x=ei(a)?ls:Dn.current;return x=$s(i,x),to(i,p),a=Iu(n,i,a,c,x,p),c=Du(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,pr(n,i,p)):(Jt&&c&&gu(i),i.flags|=1,Vn(n,i,a,p),i.child)}function em(n,i,a,c,p){if(ei(a)){var x=!0;ll(i)}else x=!1;if(to(i,p),i.stateNode===null)Al(n,i),Vp(i,a,c),Bu(i,a,c,p),c=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var G=T.context,oe=a.contextType;typeof oe=="object"&&oe!==null?oe=_i(oe):(oe=ei(a)?ls:Dn.current,oe=$s(i,oe));var Ae=a.getDerivedStateFromProps,Re=typeof Ae=="function"||typeof T.getSnapshotBeforeUpdate=="function";Re||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==c||G!==oe)&&jp(i,T,c,oe),Fr=!1;var Ee=i.memoizedState;T.state=Ee,vl(i,c,T,p),G=i.memoizedState,O!==c||Ee!==G||Qn.current||Fr?(typeof Ae=="function"&&(zu(i,a,Ae,c),G=i.memoizedState),(O=Fr||Hp(i,a,O,c,Ee,G,oe))?(Re||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),T.props=c,T.state=G,T.context=oe,c=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,gp(n,i),O=i.memoizedProps,oe=i.type===i.elementType?O:Ui(i.type,O),T.props=oe,Re=i.pendingProps,Ee=T.context,G=a.contextType,typeof G=="object"&&G!==null?G=_i(G):(G=ei(a)?ls:Dn.current,G=$s(i,G));var $e=a.getDerivedStateFromProps;(Ae=typeof $e=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==Re||Ee!==G)&&jp(i,T,c,G),Fr=!1,Ee=i.memoizedState,T.state=Ee,vl(i,c,T,p);var nt=i.memoizedState;O!==Re||Ee!==nt||Qn.current||Fr?(typeof $e=="function"&&(zu(i,a,$e,c),nt=i.memoizedState),(oe=Fr||Hp(i,a,oe,c,Ee,nt,G)||!1)?(Ae||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,nt,G),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,nt,G)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=nt),T.props=c,T.state=nt,T.context=G,c=oe):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),c=!1)}return Gu(n,i,a,c,x,p)}function Gu(n,i,a,c,p,x){Qp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return p&&sp(i,a,!1),pr(n,i,x);c=i.stateNode,hx.current=i;var O=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Qs(i,n.child,null,x),i.child=Qs(i,null,O,x)):Vn(n,i,O,x),i.memoizedState=c.state,p&&sp(i,a,!0),i.child}function tm(n){var i=n.stateNode;i.pendingContext?ip(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ip(n,i.context,!1),Cu(n,i.containerInfo)}function nm(n,i,a,c,p){return Zs(),yu(p),i.flags|=256,Vn(n,i,a,c),i.child}var Wu={dehydrated:null,treeContext:null,retryLane:0};function Xu(n){return{baseLanes:n,cachePool:null,transitions:null}}function im(n,i,a){var c=i.pendingProps,p=Qt.current,x=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(p&2)!==0),O?(x=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),qt(Qt,p&1),n===null)return _u(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,x?(c=i.mode,x=i.child,T={mode:"hidden",children:T},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=Ol(T,c,0,null),n=xs(n,c,a,null),x.return=i,n.return=i,x.sibling=n,i.child=x,i.child.memoizedState=Xu(a),i.memoizedState=Wu,n):qu(i,T));if(p=n.memoizedState,p!==null&&(O=p.dehydrated,O!==null))return fx(n,i,T,c,O,p,a);if(x){x=c.fallback,T=i.mode,p=n.child,O=p.sibling;var G={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Gr(p,G),c.subtreeFlags=p.subtreeFlags&14680064),O!==null?x=Gr(O,x):(x=xs(x,T,a,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,T=n.child.memoizedState,T=T===null?Xu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~a,i.memoizedState=Wu,c}return x=n.child,n=x.sibling,c=Gr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function qu(n,i){return i=Ol({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Tl(n,i,a,c){return c!==null&&yu(c),Qs(i,n.child,null,a),n=qu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function fx(n,i,a,c,p,x,T){if(a)return i.flags&256?(i.flags&=-257,c=Hu(Error(t(422))),Tl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(x=c.fallback,p=i.mode,c=Ol({mode:"visible",children:c.children},p,0,null),x=xs(x,p,T,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&Qs(i,n.child,null,T),i.child.memoizedState=Xu(T),i.memoizedState=Wu,x);if((i.mode&1)===0)return Tl(n,i,T,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var O=c.dgst;return c=O,x=Error(t(419)),c=Hu(x,c,void 0),Tl(n,i,T,c)}if(O=(T&n.childLanes)!==0,ti||O){if(c=wn,c!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|T))!==0?0:p,p!==0&&p!==x.retryLane&&(x.retryLane=p,hr(n,p),zi(c,n,p,-1))}return cd(),c=Hu(Error(t(421))),Tl(n,i,T,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Ax.bind(null,n),p._reactRetry=i,null):(n=x.treeContext,ui=Ir(p.nextSibling),ci=i,Jt=!0,ki=null,n!==null&&(vi[xi++]=ur,vi[xi++]=dr,vi[xi++]=cs,ur=n.id,dr=n.overflow,cs=i),i=qu(i,c.children),i.flags|=4096,i)}function rm(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),wu(n.return,i,a)}function Yu(n,i,a,c,p){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=p)}function sm(n,i,a){var c=i.pendingProps,p=c.revealOrder,x=c.tail;if(Vn(n,i,c.children,a),c=Qt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&rm(n,a,i);else if(n.tag===19)rm(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(qt(Qt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&xl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Yu(i,!1,p,a,x);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&xl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Yu(i,!0,a,null,x);break;case"together":Yu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Al(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function pr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ps|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Gr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Gr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function px(n,i,a){switch(i.tag){case 3:tm(i),Zs();break;case 5:_p(i);break;case 1:ei(i.type)&&ll(i);break;case 4:Cu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;qt(pl,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(qt(Qt,Qt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?im(n,i,a):(qt(Qt,Qt.current&1),n=pr(n,i,a),n!==null?n.sibling:null);qt(Qt,Qt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return sm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),qt(Qt,Qt.current),c)break;return null;case 22:case 23:return i.lanes=0,Zp(n,i,a)}return pr(n,i,a)}var om,$u,am,lm;om=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},$u=function(){},am=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,hs($i.current);var x=null;switch(a){case"input":p=F(n,p),c=F(n,c),x=[];break;case"select":p=ce({},p,{value:void 0}),c=ce({},c,{value:void 0}),x=[];break;case"textarea":p=R(n,p),c=R(n,c),x=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=sl)}_t(a,c);var T;a=null;for(oe in p)if(!c.hasOwnProperty(oe)&&p.hasOwnProperty(oe)&&p[oe]!=null)if(oe==="style"){var O=p[oe];for(T in O)O.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(o.hasOwnProperty(oe)?x||(x=[]):(x=x||[]).push(oe,null));for(oe in c){var G=c[oe];if(O=p!=null?p[oe]:void 0,c.hasOwnProperty(oe)&&G!==O&&(G!=null||O!=null))if(oe==="style")if(O){for(T in O)!O.hasOwnProperty(T)||G&&G.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in G)G.hasOwnProperty(T)&&O[T]!==G[T]&&(a||(a={}),a[T]=G[T])}else a||(x||(x=[]),x.push(oe,a)),a=G;else oe==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,O=O?O.__html:void 0,G!=null&&O!==G&&(x=x||[]).push(oe,G)):oe==="children"?typeof G!="string"&&typeof G!="number"||(x=x||[]).push(oe,""+G):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(o.hasOwnProperty(oe)?(G!=null&&oe==="onScroll"&&Yt("scroll",n),x||O===G||(x=[])):(x=x||[]).push(oe,G))}a&&(x=x||[]).push("style",a);var oe=x;(i.updateQueue=oe)&&(i.flags|=4)}},lm=function(n,i,a,c){a!==c&&(i.flags|=4)};function ma(n,i){if(!Jt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Un(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function mx(n,i,a){var c=i.pendingProps;switch(vu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(i),null;case 1:return ei(i.type)&&al(),Un(i),null;case 3:return c=i.stateNode,no(),$t(Qn),$t(Dn),Pu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(hl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ki!==null&&(od(ki),ki=null))),$u(n,i),Un(i),null;case 5:bu(i);var p=hs(ua.current);if(a=i.type,n!==null&&i.stateNode!=null)am(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Un(i),null}if(n=hs($i.current),hl(i)){c=i.stateNode,a=i.type;var x=i.memoizedProps;switch(c[Yi]=i,c[sa]=x,n=(i.mode&1)!==0,a){case"dialog":Yt("cancel",c),Yt("close",c);break;case"iframe":case"object":case"embed":Yt("load",c);break;case"video":case"audio":for(p=0;p<na.length;p++)Yt(na[p],c);break;case"source":Yt("error",c);break;case"img":case"image":case"link":Yt("error",c),Yt("load",c);break;case"details":Yt("toggle",c);break;case"input":Ve(c,x),Yt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Yt("invalid",c);break;case"textarea":Q(c,x),Yt("invalid",c)}_t(a,x),p=null;for(var T in x)if(x.hasOwnProperty(T)){var O=x[T];T==="children"?typeof O=="string"?c.textContent!==O&&(x.suppressHydrationWarning!==!0&&rl(c.textContent,O,n),p=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(x.suppressHydrationWarning!==!0&&rl(c.textContent,O,n),p=["children",""+O]):o.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&Yt("scroll",c)}switch(a){case"input":De(c),Me(c,x,!0);break;case"textarea":De(c),_e(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=sl)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Yi]=i,n[sa]=c,om(n,i,!1,!1),i.stateNode=n;e:{switch(T=gt(a,c),a){case"dialog":Yt("cancel",n),Yt("close",n),p=c;break;case"iframe":case"object":case"embed":Yt("load",n),p=c;break;case"video":case"audio":for(p=0;p<na.length;p++)Yt(na[p],n);p=c;break;case"source":Yt("error",n),p=c;break;case"img":case"image":case"link":Yt("error",n),Yt("load",n),p=c;break;case"details":Yt("toggle",n),p=c;break;case"input":Ve(n,c),p=F(n,c),Yt("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=ce({},c,{value:void 0}),Yt("invalid",n);break;case"textarea":Q(n,c),p=R(n,c),Yt("invalid",n);break;default:p=c}_t(a,p),O=p;for(x in O)if(O.hasOwnProperty(x)){var G=O[x];x==="style"?lt(n,G):x==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Oe(n,G)):x==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&xt(n,G):typeof G=="number"&&xt(n,""+G):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?G!=null&&x==="onScroll"&&Yt("scroll",n):G!=null&&b(n,x,G,T))}switch(a){case"input":De(n),Me(n,c,!1);break;case"textarea":De(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Le(c.value));break;case"select":n.multiple=!!c.multiple,x=c.value,x!=null?I(n,!!c.multiple,x,!1):c.defaultValue!=null&&I(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=sl)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Un(i),null;case 6:if(n&&i.stateNode!=null)lm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=hs(ua.current),hs($i.current),hl(i)){if(c=i.stateNode,a=i.memoizedProps,c[Yi]=i,(x=c.nodeValue!==a)&&(n=ci,n!==null))switch(n.tag){case 3:rl(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&rl(c.nodeValue,a,(n.mode&1)!==0)}x&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Yi]=i,i.stateNode=c}return Un(i),null;case 13:if($t(Qt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Jt&&ui!==null&&(i.mode&1)!==0&&(i.flags&128)===0)dp(),Zs(),i.flags|=98560,x=!1;else if(x=hl(i),c!==null&&c.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Yi]=i}else Zs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Un(i),x=!1}else ki!==null&&(od(ki),ki=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Qt.current&1)!==0?xn===0&&(xn=3):cd())),i.updateQueue!==null&&(i.flags|=4),Un(i),null);case 4:return no(),$u(n,i),n===null&&ia(i.stateNode.containerInfo),Un(i),null;case 10:return Eu(i.type._context),Un(i),null;case 17:return ei(i.type)&&al(),Un(i),null;case 19:if($t(Qt),x=i.memoizedState,x===null)return Un(i),null;if(c=(i.flags&128)!==0,T=x.rendering,T===null)if(c)ma(x,!1);else{if(xn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=xl(n),T!==null){for(i.flags|=128,ma(x,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)x=a,n=c,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return qt(Qt,Qt.current&1|2),i.child}n=n.sibling}x.tail!==null&&be()>oo&&(i.flags|=128,c=!0,ma(x,!1),i.lanes=4194304)}else{if(!c)if(n=xl(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ma(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Jt)return Un(i),null}else 2*be()-x.renderingStartTime>oo&&a!==1073741824&&(i.flags|=128,c=!0,ma(x,!1),i.lanes=4194304);x.isBackwards?(T.sibling=i.child,i.child=T):(a=x.last,a!==null?a.sibling=T:i.child=T,x.last=T)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=be(),i.sibling=null,a=Qt.current,qt(Qt,c?a&1|2:a&1),i):(Un(i),null);case 22:case 23:return ld(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(di&1073741824)!==0&&(Un(i),i.subtreeFlags&6&&(i.flags|=8192)):Un(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function gx(n,i){switch(vu(i),i.tag){case 1:return ei(i.type)&&al(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return no(),$t(Qn),$t(Dn),Pu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return bu(i),null;case 13:if($t(Qt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Zs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return $t(Qt),null;case 4:return no(),null;case 10:return Eu(i.type._context),null;case 22:case 23:return ld(),null;case 24:return null;default:return null}}var Cl=!1,Fn=!1,vx=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function ro(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){sn(n,i,c)}else a.current=null}function Ku(n,i,a){try{a()}catch(c){sn(n,i,c)}}var cm=!1;function xx(n,i){if(lu=qa,n=Hf(),eu(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,O=-1,G=-1,oe=0,Ae=0,Re=n,Ee=null;t:for(;;){for(var $e;Re!==a||p!==0&&Re.nodeType!==3||(O=T+p),Re!==x||c!==0&&Re.nodeType!==3||(G=T+c),Re.nodeType===3&&(T+=Re.nodeValue.length),($e=Re.firstChild)!==null;)Ee=Re,Re=$e;for(;;){if(Re===n)break t;if(Ee===a&&++oe===p&&(O=T),Ee===x&&++Ae===c&&(G=T),($e=Re.nextSibling)!==null)break;Re=Ee,Ee=Re.parentNode}Re=$e}a=O===-1||G===-1?null:{start:O,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(cu={focusedElem:n,selectionRange:a},qa=!1,Qe=i;Qe!==null;)if(i=Qe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Qe=n;else for(;Qe!==null;){i=Qe;try{var nt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,an=nt.memoizedState,J=i.stateNode,q=J.getSnapshotBeforeUpdate(i.elementType===i.type?rt:Ui(i.type,rt),an);J.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var ne=i.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){sn(i,i.return,Ne)}if(n=i.sibling,n!==null){n.return=i.return,Qe=n;break}Qe=i.return}return nt=cm,cm=!1,nt}function ga(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var x=p.destroy;p.destroy=void 0,x!==void 0&&Ku(i,a,x)}p=p.next}while(p!==c)}}function bl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Ju(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function um(n){var i=n.alternate;i!==null&&(n.alternate=null,um(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Yi],delete i[sa],delete i[fu],delete i[ex],delete i[tx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function dm(n){return n.tag===5||n.tag===3||n.tag===4}function hm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||dm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Zu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=sl));else if(c!==4&&(n=n.child,n!==null))for(Zu(n,i,a),n=n.sibling;n!==null;)Zu(n,i,a),n=n.sibling}function Qu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Qu(n,i,a),n=n.sibling;n!==null;)Qu(n,i,a),n=n.sibling}var Rn=null,Fi=!1;function zr(n,i,a){for(a=a.child;a!==null;)fm(n,i,a),a=a.sibling}function fm(n,i,a){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:Fn||ro(a,i);case 6:var c=Rn,p=Fi;Rn=null,zr(n,i,a),Rn=c,Fi=p,Rn!==null&&(Fi?(n=Rn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Rn.removeChild(a.stateNode));break;case 18:Rn!==null&&(Fi?(n=Rn,a=a.stateNode,n.nodeType===8?hu(n.parentNode,a):n.nodeType===1&&hu(n,a),Pr(n)):hu(Rn,a.stateNode));break;case 4:c=Rn,p=Fi,Rn=a.stateNode.containerInfo,Fi=!0,zr(n,i,a),Rn=c,Fi=p;break;case 0:case 11:case 14:case 15:if(!Fn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var x=p,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Ku(a,i,T),p=p.next}while(p!==c)}zr(n,i,a);break;case 1:if(!Fn&&(ro(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){sn(a,i,O)}zr(n,i,a);break;case 21:zr(n,i,a);break;case 22:a.mode&1?(Fn=(c=Fn)||a.memoizedState!==null,zr(n,i,a),Fn=c):zr(n,i,a);break;default:zr(n,i,a)}}function pm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new vx),i.forEach(function(c){var p=Cx.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function Oi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var x=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:Rn=O.stateNode,Fi=!1;break e;case 3:Rn=O.stateNode.containerInfo,Fi=!0;break e;case 4:Rn=O.stateNode.containerInfo,Fi=!0;break e}O=O.return}if(Rn===null)throw Error(t(160));fm(x,T,p),Rn=null,Fi=!1;var G=p.alternate;G!==null&&(G.return=null),p.return=null}catch(oe){sn(p,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)mm(i,n),i=i.sibling}function mm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Oi(i,n),Ji(n),c&4){try{ga(3,n,n.return),bl(3,n)}catch(rt){sn(n,n.return,rt)}try{ga(5,n,n.return)}catch(rt){sn(n,n.return,rt)}}break;case 1:Oi(i,n),Ji(n),c&512&&a!==null&&ro(a,a.return);break;case 5:if(Oi(i,n),Ji(n),c&512&&a!==null&&ro(a,a.return),n.flags&32){var p=n.stateNode;try{xt(p,"")}catch(rt){sn(n,n.return,rt)}}if(c&4&&(p=n.stateNode,p!=null)){var x=n.memoizedProps,T=a!==null?a.memoizedProps:x,O=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{O==="input"&&x.type==="radio"&&x.name!=null&&Te(p,x),gt(O,T);var oe=gt(O,x);for(T=0;T<G.length;T+=2){var Ae=G[T],Re=G[T+1];Ae==="style"?lt(p,Re):Ae==="dangerouslySetInnerHTML"?Oe(p,Re):Ae==="children"?xt(p,Re):b(p,Ae,Re,oe)}switch(O){case"input":ke(p,x);break;case"textarea":me(p,x);break;case"select":var Ee=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!x.multiple;var $e=x.value;$e!=null?I(p,!!x.multiple,$e,!1):Ee!==!!x.multiple&&(x.defaultValue!=null?I(p,!!x.multiple,x.defaultValue,!0):I(p,!!x.multiple,x.multiple?[]:"",!1))}p[sa]=x}catch(rt){sn(n,n.return,rt)}}break;case 6:if(Oi(i,n),Ji(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,x=n.memoizedProps;try{p.nodeValue=x}catch(rt){sn(n,n.return,rt)}}break;case 3:if(Oi(i,n),Ji(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Pr(i.containerInfo)}catch(rt){sn(n,n.return,rt)}break;case 4:Oi(i,n),Ji(n);break;case 13:Oi(i,n),Ji(n),p=n.child,p.flags&8192&&(x=p.memoizedState!==null,p.stateNode.isHidden=x,!x||p.alternate!==null&&p.alternate.memoizedState!==null||(nd=be())),c&4&&pm(n);break;case 22:if(Ae=a!==null&&a.memoizedState!==null,n.mode&1?(Fn=(oe=Fn)||Ae,Oi(i,n),Fn=oe):Oi(i,n),Ji(n),c&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!Ae&&(n.mode&1)!==0)for(Qe=n,Ae=n.child;Ae!==null;){for(Re=Qe=Ae;Qe!==null;){switch(Ee=Qe,$e=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:ga(4,Ee,Ee.return);break;case 1:ro(Ee,Ee.return);var nt=Ee.stateNode;if(typeof nt.componentWillUnmount=="function"){c=Ee,a=Ee.return;try{i=c,nt.props=i.memoizedProps,nt.state=i.memoizedState,nt.componentWillUnmount()}catch(rt){sn(c,a,rt)}}break;case 5:ro(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){xm(Re);continue}}$e!==null?($e.return=Ee,Qe=$e):xm(Re)}Ae=Ae.sibling}e:for(Ae=null,Re=n;;){if(Re.tag===5){if(Ae===null){Ae=Re;try{p=Re.stateNode,oe?(x=p.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(O=Re.stateNode,G=Re.memoizedProps.style,T=G!=null&&G.hasOwnProperty("display")?G.display:null,O.style.display=ot("display",T))}catch(rt){sn(n,n.return,rt)}}}else if(Re.tag===6){if(Ae===null)try{Re.stateNode.nodeValue=oe?"":Re.memoizedProps}catch(rt){sn(n,n.return,rt)}}else if((Re.tag!==22&&Re.tag!==23||Re.memoizedState===null||Re===n)&&Re.child!==null){Re.child.return=Re,Re=Re.child;continue}if(Re===n)break e;for(;Re.sibling===null;){if(Re.return===null||Re.return===n)break e;Ae===Re&&(Ae=null),Re=Re.return}Ae===Re&&(Ae=null),Re.sibling.return=Re.return,Re=Re.sibling}}break;case 19:Oi(i,n),Ji(n),c&4&&pm(n);break;case 21:break;default:Oi(i,n),Ji(n)}}function Ji(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(dm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(xt(p,""),c.flags&=-33);var x=hm(n);Qu(n,x,p);break;case 3:case 4:var T=c.stateNode.containerInfo,O=hm(n);Zu(n,O,T);break;default:throw Error(t(161))}}catch(G){sn(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function _x(n,i,a){Qe=n,gm(n)}function gm(n,i,a){for(var c=(n.mode&1)!==0;Qe!==null;){var p=Qe,x=p.child;if(p.tag===22&&c){var T=p.memoizedState!==null||Cl;if(!T){var O=p.alternate,G=O!==null&&O.memoizedState!==null||Fn;O=Cl;var oe=Fn;if(Cl=T,(Fn=G)&&!oe)for(Qe=p;Qe!==null;)T=Qe,G=T.child,T.tag===22&&T.memoizedState!==null?_m(p):G!==null?(G.return=T,Qe=G):_m(p);for(;x!==null;)Qe=x,gm(x),x=x.sibling;Qe=p,Cl=O,Fn=oe}vm(n)}else(p.subtreeFlags&8772)!==0&&x!==null?(x.return=p,Qe=x):vm(n)}}function vm(n){for(;Qe!==null;){var i=Qe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Fn||bl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Fn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:Ui(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&xp(i,x,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}xp(i,T,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var Ae=oe.memoizedState;if(Ae!==null){var Re=Ae.dehydrated;Re!==null&&Pr(Re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Fn||i.flags&512&&Ju(i)}catch(Ee){sn(i,i.return,Ee)}}if(i===n){Qe=null;break}if(a=i.sibling,a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function xm(n){for(;Qe!==null;){var i=Qe;if(i===n){Qe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Qe=a;break}Qe=i.return}}function _m(n){for(;Qe!==null;){var i=Qe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{bl(4,i)}catch(G){sn(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(G){sn(i,p,G)}}var x=i.return;try{Ju(i)}catch(G){sn(i,x,G)}break;case 5:var T=i.return;try{Ju(i)}catch(G){sn(i,T,G)}}}catch(G){sn(i,i.return,G)}if(i===n){Qe=null;break}var O=i.sibling;if(O!==null){O.return=i.return,Qe=O;break}Qe=i.return}}var yx=Math.ceil,Rl=A.ReactCurrentDispatcher,ed=A.ReactCurrentOwner,Si=A.ReactCurrentBatchConfig,It=0,wn=null,hn=null,Pn=0,di=0,so=Dr(0),xn=0,va=null,ps=0,Pl=0,td=0,xa=null,ni=null,nd=0,oo=1/0,mr=null,Nl=!1,id=null,Br=null,Ll=!1,Hr=null,Il=0,_a=0,rd=null,Dl=-1,kl=0;function jn(){return(It&6)!==0?be():Dl!==-1?Dl:Dl=be()}function Vr(n){return(n.mode&1)===0?1:(It&2)!==0&&Pn!==0?Pn&-Pn:ix.transition!==null?(kl===0&&(kl=Sn()),kl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:Sf(n.type)),n)}function zi(n,i,a,c){if(50<_a)throw _a=0,rd=null,Error(t(185));Mn(n,a,c),((It&2)===0||n!==wn)&&(n===wn&&((It&2)===0&&(Pl|=a),xn===4&&jr(n,Pn)),ii(n,c),a===1&&It===0&&(i.mode&1)===0&&(oo=be()+500,cl&&Ur()))}function ii(n,i){var a=n.callbackNode;Bt(n,i);var c=ai(n,n===wn?Pn:0);if(c===0)a!==null&&ae(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ae(a),i===1)n.tag===0?nx(Sm.bind(null,n)):op(Sm.bind(null,n)),Zv(function(){(It&6)===0&&Ur()}),a=null;else{switch(Go(c)){case 1:a=Ze;break;case 4:a=ft;break;case 16:a=pt;break;case 536870912:a=Tt;break;default:a=pt}a=Rm(a,ym.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function ym(n,i){if(Dl=-1,kl=0,(It&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ao()&&n.callbackNode!==a)return null;var c=ai(n,n===wn?Pn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Ul(n,c);else{i=c;var p=It;It|=2;var x=Em();(wn!==n||Pn!==i)&&(mr=null,oo=be()+500,gs(n,i));do try{Ex();break}catch(O){Mm(n,O)}while(!0);Mu(),Rl.current=x,It=p,hn!==null?i=0:(wn=null,Pn=0,i=xn)}if(i!==0){if(i===2&&(p=Ht(n),p!==0&&(c=p,i=sd(n,p))),i===1)throw a=va,gs(n,0),jr(n,c),ii(n,be()),a;if(i===6)jr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!Sx(p)&&(i=Ul(n,c),i===2&&(x=Ht(n),x!==0&&(c=x,i=sd(n,x))),i===1))throw a=va,gs(n,0),jr(n,c),ii(n,be()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:vs(n,ni,mr);break;case 3:if(jr(n,c),(c&130023424)===c&&(i=nd+500-be(),10<i)){if(ai(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){jn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=du(vs.bind(null,n,ni,mr),i);break}vs(n,ni,mr);break;case 4:if(jr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var T=31-ct(c);x=1<<T,T=i[T],T>p&&(p=T),c&=~x}if(c=p,c=be()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*yx(c/1960))-c,10<c){n.timeoutHandle=du(vs.bind(null,n,ni,mr),c);break}vs(n,ni,mr);break;case 5:vs(n,ni,mr);break;default:throw Error(t(329))}}}return ii(n,be()),n.callbackNode===a?ym.bind(null,n):null}function sd(n,i){var a=xa;return n.current.memoizedState.isDehydrated&&(gs(n,i).flags|=256),n=Ul(n,i),n!==2&&(i=ni,ni=a,i!==null&&od(i)),n}function od(n){ni===null?ni=n:ni.push.apply(ni,n)}function Sx(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],x=p.getSnapshot;p=p.value;try{if(!Di(x(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function jr(n,i){for(i&=~td,i&=~Pl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ct(i),c=1<<a;n[a]=-1,i&=~c}}function Sm(n){if((It&6)!==0)throw Error(t(327));ao();var i=ai(n,0);if((i&1)===0)return ii(n,be()),null;var a=Ul(n,i);if(n.tag!==0&&a===2){var c=Ht(n);c!==0&&(i=c,a=sd(n,c))}if(a===1)throw a=va,gs(n,0),jr(n,i),ii(n,be()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,vs(n,ni,mr),ii(n,be()),null}function ad(n,i){var a=It;It|=1;try{return n(i)}finally{It=a,It===0&&(oo=be()+500,cl&&Ur())}}function ms(n){Hr!==null&&Hr.tag===0&&(It&6)===0&&ao();var i=It;It|=1;var a=Si.transition,c=Ut;try{if(Si.transition=null,Ut=1,n)return n()}finally{Ut=c,Si.transition=a,It=i,(It&6)===0&&Ur()}}function ld(){di=so.current,$t(so)}function gs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Jv(a)),hn!==null)for(a=hn.return;a!==null;){var c=a;switch(vu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&al();break;case 3:no(),$t(Qn),$t(Dn),Pu();break;case 5:bu(c);break;case 4:no();break;case 13:$t(Qt);break;case 19:$t(Qt);break;case 10:Eu(c.type._context);break;case 22:case 23:ld()}a=a.return}if(wn=n,hn=n=Gr(n.current,null),Pn=di=i,xn=0,va=null,td=Pl=ps=0,ni=xa=null,ds!==null){for(i=0;i<ds.length;i++)if(a=ds[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,x=a.pending;if(x!==null){var T=x.next;x.next=p,c.next=T}a.pending=c}ds=null}return n}function Mm(n,i){do{var a=hn;try{if(Mu(),_l.current=El,yl){for(var c=en.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}yl=!1}if(fs=0,En=vn=en=null,da=!1,ha=0,ed.current=null,a===null||a.return===null){xn=1,va=i,hn=null;break}e:{var x=n,T=a.return,O=a,G=i;if(i=Pn,O.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var oe=G,Ae=O,Re=Ae.tag;if((Ae.mode&1)===0&&(Re===0||Re===11||Re===15)){var Ee=Ae.alternate;Ee?(Ae.updateQueue=Ee.updateQueue,Ae.memoizedState=Ee.memoizedState,Ae.lanes=Ee.lanes):(Ae.updateQueue=null,Ae.memoizedState=null)}var $e=qp(T);if($e!==null){$e.flags&=-257,Yp($e,T,O,x,i),$e.mode&1&&Xp(x,oe,i),i=$e,G=oe;var nt=i.updateQueue;if(nt===null){var rt=new Set;rt.add(G),i.updateQueue=rt}else nt.add(G);break e}else{if((i&1)===0){Xp(x,oe,i),cd();break e}G=Error(t(426))}}else if(Jt&&O.mode&1){var an=qp(T);if(an!==null){(an.flags&65536)===0&&(an.flags|=256),Yp(an,T,O,x,i),yu(io(G,O));break e}}x=G=io(G,O),xn!==4&&(xn=2),xa===null?xa=[x]:xa.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var J=Gp(x,G,i);vp(x,J);break e;case 1:O=G;var q=x.type,ne=x.stateNode;if((x.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(Br===null||!Br.has(ne)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ne=Wp(x,O,i);vp(x,Ne);break e}}x=x.return}while(x!==null)}Tm(a)}catch(st){i=st,hn===a&&a!==null&&(hn=a=a.return);continue}break}while(!0)}function Em(){var n=Rl.current;return Rl.current=El,n===null?El:n}function cd(){(xn===0||xn===3||xn===2)&&(xn=4),wn===null||(ps&268435455)===0&&(Pl&268435455)===0||jr(wn,Pn)}function Ul(n,i){var a=It;It|=2;var c=Em();(wn!==n||Pn!==i)&&(mr=null,gs(n,i));do try{Mx();break}catch(p){Mm(n,p)}while(!0);if(Mu(),It=a,Rl.current=c,hn!==null)throw Error(t(261));return wn=null,Pn=0,xn}function Mx(){for(;hn!==null;)wm(hn)}function Ex(){for(;hn!==null&&!K();)wm(hn)}function wm(n){var i=bm(n.alternate,n,di);n.memoizedProps=n.pendingProps,i===null?Tm(n):hn=i,ed.current=null}function Tm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=mx(a,i,di),a!==null){hn=a;return}}else{if(a=gx(a,i),a!==null){a.flags&=32767,hn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{xn=6,hn=null;return}}if(i=i.sibling,i!==null){hn=i;return}hn=i=n}while(i!==null);xn===0&&(xn=5)}function vs(n,i,a){var c=Ut,p=Si.transition;try{Si.transition=null,Ut=1,wx(n,i,a,c)}finally{Si.transition=p,Ut=c}return null}function wx(n,i,a,c){do ao();while(Hr!==null);if((It&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(qi(n,x),n===wn&&(hn=wn=null,Pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ll||(Ll=!0,Rm(pt,function(){return ao(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=Si.transition,Si.transition=null;var T=Ut;Ut=1;var O=It;It|=4,ed.current=null,xx(n,a),mm(a,n),Gv(cu),qa=!!lu,cu=lu=null,n.current=a,_x(a),Pe(),It=O,Ut=T,Si.transition=x}else n.current=a;if(Ll&&(Ll=!1,Hr=n,Il=p),x=n.pendingLanes,x===0&&(Br=null),mn(a.stateNode),ii(n,be()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(Nl)throw Nl=!1,n=id,id=null,n;return(Il&1)!==0&&n.tag!==0&&ao(),x=n.pendingLanes,(x&1)!==0?n===rd?_a++:(_a=0,rd=n):_a=0,Ur(),null}function ao(){if(Hr!==null){var n=Go(Il),i=Si.transition,a=Ut;try{if(Si.transition=null,Ut=16>n?16:n,Hr===null)var c=!1;else{if(n=Hr,Hr=null,Il=0,(It&6)!==0)throw Error(t(331));var p=It;for(It|=4,Qe=n.current;Qe!==null;){var x=Qe,T=x.child;if((Qe.flags&16)!==0){var O=x.deletions;if(O!==null){for(var G=0;G<O.length;G++){var oe=O[G];for(Qe=oe;Qe!==null;){var Ae=Qe;switch(Ae.tag){case 0:case 11:case 15:ga(8,Ae,x)}var Re=Ae.child;if(Re!==null)Re.return=Ae,Qe=Re;else for(;Qe!==null;){Ae=Qe;var Ee=Ae.sibling,$e=Ae.return;if(um(Ae),Ae===oe){Qe=null;break}if(Ee!==null){Ee.return=$e,Qe=Ee;break}Qe=$e}}}var nt=x.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var an=rt.sibling;rt.sibling=null,rt=an}while(rt!==null)}}Qe=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,Qe=T;else e:for(;Qe!==null;){if(x=Qe,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ga(9,x,x.return)}var J=x.sibling;if(J!==null){J.return=x.return,Qe=J;break e}Qe=x.return}}var q=n.current;for(Qe=q;Qe!==null;){T=Qe;var ne=T.child;if((T.subtreeFlags&2064)!==0&&ne!==null)ne.return=T,Qe=ne;else e:for(T=q;Qe!==null;){if(O=Qe,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:bl(9,O)}}catch(st){sn(O,O.return,st)}if(O===T){Qe=null;break e}var Ne=O.sibling;if(Ne!==null){Ne.return=O.return,Qe=Ne;break e}Qe=O.return}}if(It=p,Ur(),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{Ut=a,Si.transition=i}}return!1}function Am(n,i,a){i=io(a,i),i=Gp(n,i,1),n=Or(n,i,1),i=jn(),n!==null&&(Mn(n,1,i),ii(n,i))}function sn(n,i,a){if(n.tag===3)Am(n,n,a);else for(;i!==null;){if(i.tag===3){Am(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Br===null||!Br.has(c))){n=io(a,n),n=Wp(i,n,1),i=Or(i,n,1),n=jn(),i!==null&&(Mn(i,1,n),ii(i,n));break}}i=i.return}}function Tx(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=jn(),n.pingedLanes|=n.suspendedLanes&a,wn===n&&(Pn&a)===a&&(xn===4||xn===3&&(Pn&130023424)===Pn&&500>be()-nd?gs(n,0):td|=a),ii(n,i)}function Cm(n,i){i===0&&((n.mode&1)===0?i=1:(i=Jn,Jn<<=1,(Jn&130023424)===0&&(Jn=4194304)));var a=jn();n=hr(n,i),n!==null&&(Mn(n,i,a),ii(n,a))}function Ax(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Cm(n,a)}function Cx(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Cm(n,a)}var bm;bm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Qn.current)ti=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return ti=!1,px(n,i,a);ti=(n.flags&131072)!==0}else ti=!1,Jt&&(i.flags&1048576)!==0&&ap(i,dl,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Al(n,i),n=i.pendingProps;var p=$s(i,Dn.current);to(i,a),p=Iu(null,i,c,n,p,a);var x=Du();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ei(c)?(x=!0,ll(i)):x=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Au(i),p.updater=wl,i.stateNode=p,p._reactInternals=i,Bu(i,c,n,a),i=Gu(null,i,c,!0,x,a)):(i.tag=0,Jt&&x&&gu(i),Vn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Al(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=Rx(c),n=Ui(c,n),p){case 0:i=ju(null,i,c,n,a);break e;case 1:i=em(null,i,c,n,a);break e;case 11:i=$p(null,i,c,n,a);break e;case 14:i=Kp(null,i,c,Ui(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Ui(c,p),ju(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Ui(c,p),em(n,i,c,p,a);case 3:e:{if(tm(i),n===null)throw Error(t(387));c=i.pendingProps,x=i.memoizedState,p=x.element,gp(n,i),vl(i,c,null,a);var T=i.memoizedState;if(c=T.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){p=io(Error(t(423)),i),i=nm(n,i,c,a,p);break e}else if(c!==p){p=io(Error(t(424)),i),i=nm(n,i,c,a,p);break e}else for(ui=Ir(i.stateNode.containerInfo.firstChild),ci=i,Jt=!0,ki=null,a=pp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Zs(),c===p){i=pr(n,i,a);break e}Vn(n,i,c,a)}i=i.child}return i;case 5:return _p(i),n===null&&_u(i),c=i.type,p=i.pendingProps,x=n!==null?n.memoizedProps:null,T=p.children,uu(c,p)?T=null:x!==null&&uu(c,x)&&(i.flags|=32),Qp(n,i),Vn(n,i,T,a),i.child;case 6:return n===null&&_u(i),null;case 13:return im(n,i,a);case 4:return Cu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Qs(i,null,c,a):Vn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Ui(c,p),$p(n,i,c,p,a);case 7:return Vn(n,i,i.pendingProps,a),i.child;case 8:return Vn(n,i,i.pendingProps.children,a),i.child;case 12:return Vn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,x=i.memoizedProps,T=p.value,qt(pl,c._currentValue),c._currentValue=T,x!==null)if(Di(x.value,T)){if(x.children===p.children&&!Qn.current){i=pr(n,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var O=x.dependencies;if(O!==null){T=x.child;for(var G=O.firstContext;G!==null;){if(G.context===c){if(x.tag===1){G=fr(-1,a&-a),G.tag=2;var oe=x.updateQueue;if(oe!==null){oe=oe.shared;var Ae=oe.pending;Ae===null?G.next=G:(G.next=Ae.next,Ae.next=G),oe.pending=G}}x.lanes|=a,G=x.alternate,G!==null&&(G.lanes|=a),wu(x.return,a,i),O.lanes|=a;break}G=G.next}}else if(x.tag===10)T=x.type===i.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,O=T.alternate,O!==null&&(O.lanes|=a),wu(T,a,i),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===i){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Vn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,to(i,a),p=_i(p),c=c(p),i.flags|=1,Vn(n,i,c,a),i.child;case 14:return c=i.type,p=Ui(c,i.pendingProps),p=Ui(c.type,p),Kp(n,i,c,p,a);case 15:return Jp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Ui(c,p),Al(n,i),i.tag=1,ei(c)?(n=!0,ll(i)):n=!1,to(i,a),Vp(i,c,p),Bu(i,c,p,a),Gu(null,i,c,!0,n,a);case 19:return sm(n,i,a);case 22:return Zp(n,i,a)}throw Error(t(156,i.tag))};function Rm(n,i){return se(n,i)}function bx(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,i,a,c){return new bx(n,i,a,c)}function ud(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Rx(n){if(typeof n=="function")return ud(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===te)return 14}return 2}function Gr(n,i){var a=n.alternate;return a===null?(a=Mi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Fl(n,i,a,c,p,x){var T=2;if(c=n,typeof n=="function")ud(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case D:return xs(a.children,p,x,i);case H:T=8,p|=8;break;case L:return n=Mi(12,a,i,p|2),n.elementType=L,n.lanes=x,n;case k:return n=Mi(13,a,i,p),n.elementType=k,n.lanes=x,n;case j:return n=Mi(19,a,i,p),n.elementType=j,n.lanes=x,n;case le:return Ol(a,p,x,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case P:T=10;break e;case B:T=9;break e;case Z:T=11;break e;case te:T=14;break e;case ie:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Mi(T,a,i,p),i.elementType=n,i.type=c,i.lanes=x,i}function xs(n,i,a,c){return n=Mi(7,n,c,i),n.lanes=a,n}function Ol(n,i,a,c){return n=Mi(22,n,c,i),n.elementType=le,n.lanes=a,n.stateNode={isHidden:!1},n}function dd(n,i,a){return n=Mi(6,n,null,i),n.lanes=a,n}function hd(n,i,a){return i=Mi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Px(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=un(0),this.expirationTimes=un(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=un(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function fd(n,i,a,c,p,x,T,O,G){return n=new Px(n,i,a,O,G),i===1?(i=1,x===!0&&(i|=8)):i=0,x=Mi(3,null,null,i),n.current=x,x.stateNode=n,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Au(x),n}function Nx(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Pm(n){if(!n)return kr;n=n._reactInternals;e:{if(Cn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ei(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(ei(a))return rp(n,a,i)}return i}function Nm(n,i,a,c,p,x,T,O,G){return n=fd(a,c,!0,n,p,x,T,O,G),n.context=Pm(null),a=n.current,c=jn(),p=Vr(a),x=fr(c,p),x.callback=i??null,Or(a,x,p),n.current.lanes=p,Mn(n,p,c),ii(n,c),n}function zl(n,i,a,c){var p=i.current,x=jn(),T=Vr(p);return a=Pm(a),i.context===null?i.context=a:i.pendingContext=a,i=fr(x,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Or(p,i,T),n!==null&&(zi(n,p,T,x),gl(n,p,T)),T}function Bl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Lm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function pd(n,i){Lm(n,i),(n=n.alternate)&&Lm(n,i)}function Lx(){return null}var Im=typeof reportError=="function"?reportError:function(n){console.error(n)};function md(n){this._internalRoot=n}Hl.prototype.render=md.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));zl(n,i,null,null)},Hl.prototype.unmount=md.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ms(function(){zl(null,n,null,null)}),i[lr]=null}};function Hl(n){this._internalRoot=n}Hl.prototype.unstable_scheduleHydration=function(n){if(n){var i=sr();n={blockedOn:null,target:n,priority:i};for(var a=0;a<on.length&&i!==0&&i<on[a].priority;a++);on.splice(a,0,n),a===0&&os(n)}};function gd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Dm(){}function Ix(n,i,a,c,p){if(p){if(typeof c=="function"){var x=c;c=function(){var oe=Bl(T);x.call(oe)}}var T=Nm(i,c,n,0,null,!1,!1,"",Dm);return n._reactRootContainer=T,n[lr]=T.current,ia(n.nodeType===8?n.parentNode:n),ms(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var O=c;c=function(){var oe=Bl(G);O.call(oe)}}var G=fd(n,0,!1,null,null,!1,!1,"",Dm);return n._reactRootContainer=G,n[lr]=G.current,ia(n.nodeType===8?n.parentNode:n),ms(function(){zl(i,G,a,c)}),G}function jl(n,i,a,c,p){var x=a._reactRootContainer;if(x){var T=x;if(typeof p=="function"){var O=p;p=function(){var G=Bl(T);O.call(G)}}zl(i,T,n,p)}else T=Ix(a,i,n,p,c);return Bl(T)}Wo=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rn(i.pendingLanes);a!==0&&(Fs(i,a|1),ii(i,be()),(It&6)===0&&(oo=be()+500,Ur()))}break;case 13:ms(function(){var c=hr(n,1);if(c!==null){var p=jn();zi(c,n,1,p)}}),pd(n,1)}},Os=function(n){if(n.tag===13){var i=hr(n,134217728);if(i!==null){var a=jn();zi(i,n,134217728,a)}pd(n,134217728)}},Xo=function(n){if(n.tag===13){var i=Vr(n),a=hr(n,i);if(a!==null){var c=jn();zi(a,n,i,c)}pd(n,i)}},sr=function(){return Ut},qo=function(n,i){var a=Ut;try{return Ut=n,i()}finally{Ut=a}},ze=function(n,i,a){switch(i){case"input":if(ke(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=ol(c);if(!p)throw Error(t(90));fe(c),ke(c,p)}}}break;case"textarea":me(n,a);break;case"select":i=a.value,i!=null&&I(n,!!a.multiple,i,!1)}},kt=ad,Zt=ms;var Dx={usingClientEntryPoint:!1,Events:[oa,qs,ol,qe,ht,ad]},ya={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},kx={bundleType:ya.bundleType,version:ya.version,rendererPackageName:ya.rendererPackageName,rendererConfig:ya.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=N(n),n===null?null:n.stateNode},findFiberByHostInstance:ya.findFiberByHostInstance||Lx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{Nt=Gl.inject(kx),At=Gl}catch{}}return ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dx,ri.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gd(i))throw Error(t(200));return Nx(n,i,null,a)},ri.createRoot=function(n,i){if(!gd(n))throw Error(t(299));var a=!1,c="",p=Im;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=fd(n,1,!1,null,null,a,!1,c,p),n[lr]=i.current,ia(n.nodeType===8?n.parentNode:n),new md(i)},ri.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=N(i),n=n===null?null:n.stateNode,n},ri.flushSync=function(n){return ms(n)},ri.hydrate=function(n,i,a){if(!Vl(i))throw Error(t(200));return jl(null,n,i,!0,a)},ri.hydrateRoot=function(n,i,a){if(!gd(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,x="",T=Im;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Nm(i,null,n,1,a??null,p,!1,x,T),n[lr]=i.current,ia(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Hl(i)},ri.render=function(n,i,a){if(!Vl(i))throw Error(t(200));return jl(null,n,i,!1,a)},ri.unmountComponentAtNode=function(n){if(!Vl(n))throw Error(t(40));return n._reactRootContainer?(ms(function(){jl(null,null,n,!1,function(){n._reactRootContainer=null,n[lr]=null})}),!0):!1},ri.unstable_batchedUpdates=ad,ri.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Vl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return jl(n,i,a,!1,c)},ri.version="18.3.1-next-f1338f8080-20240426",ri}var Vm;function Wx(){if(Vm)return _d.exports;Vm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),_d.exports=Gx(),_d.exports}var jm;function Xx(){if(jm)return Wl;jm=1;var s=Wx();return Wl.createRoot=s.createRoot,Wl.hydrateRoot=s.hydrateRoot,Wl}var qx=Xx();const bt={firstName:"Senku",fullName:"Senku Lokesh",role:"Full-Stack & AI Engineer",location:"Raipur, India",statusShort:"Open to work",headline:"I build the backends & AI systems behind practical web products.",summary:"Final-year B.Tech CSE undergraduate (9.80 CGPA) at The ICFAI University, Raipur. I engineer Python & FastAPI services, React interfaces, relational schemas, and voice-first AI tools.",email:"lokeshsenku@gmail.com",universityEmail:"lokeshs.btech2023@iuraipur.edu.in",phone:"+91 6303645747",githubHandle:"LOKESH123999",githubUrl:"https://github.com/LOKESH123999",linkedinHandle:"in/senkulokesh2004",linkedinUrl:"https://linkedin.com/in/senkulokesh2004",canvaUrl:"https://www.canva.com/d/VgnIOa-FfMDCtFj",resumeFile:"./SenkuLokesh_Resume.pdf",portraitFile:"./senku-portrait.jpg",coreStack:["Python","FastAPI","React","PostgreSQL","Docker"]},Ai=[{text:"# senku_lokesh/engineer.py",kind:"comment"},{text:"",kind:"blank"},{text:"class Engineer:",kind:"def"},{text:'    name = "Senku Lokesh"',kind:"prop"},{text:'    role = "Full-Stack & AI Engineer"',kind:"prop"},{text:"    cgpa = 9.80  # ICFAI University, Raipur",kind:"num"},{text:'    stack = ["Python", "FastAPI", "React", "PostgreSQL"]',kind:"arr"},{text:"    shipped = {",kind:"prop"},{text:'        "campuscare": "4-lang Voice AI · Round 2",',kind:"kv"},{text:'        "infosys_ai": "11+ modules · JWT & RBAC",',kind:"kv"},{text:'        "blood_api":  "Top 14 · Startup CG",',kind:"kv"},{text:"    }",kind:"brace"},{text:'    status = "Open for Jan 2027 SWE Intern"',kind:"prop"}],Yx=[{id:"campuscare",number:"01",eyebrow:"VOICE AI · HEALTHCARE",title:"Voice-first healthcare routing for noisy college hostels.",summary:"CampusCare — a React and FastAPI prototype helping hostel students locate affordable nearby clinics using natural speech in Hinglish, English, Telugu, and Odia.",metrics:[{value:"4 langs",label:"Hinglish, EN, TE & OR"},{value:"Round 2",label:"India Runs on Voice"}],tags:["React","Tailwind CSS","FastAPI","Docker Compose","Voice AI"],pipeline:[{label:"Voice capture",detail:"Browser mic stream capturing colloquial student speech in 4 regional languages."},{label:"Noise fallback",detail:"One-tap text & quick-symptom chips kick in when hostel background noise spikes."},{label:"Intent & triage",detail:"FastAPI normalizes Hinglish/Telugu/Odia phrases and scans urgency terms."},{label:"Emergency gate",detail:"High-risk keyword detection routes straight to emergency contacts & ER numbers."},{label:"Verified clinics",detail:"Returns affordable, distance-sorted clinics with directions and hours."}],problem:"Students away from home struggle to describe symptoms in formal English during late-night emergencies, while noisy hostel corridors break naive voice-only demos.",whatIDid:"Built a resilient voice + fallback interface in React & Tailwind backed by containerized FastAPI endpoints. Added automated emergency keyword routing, multilingual prompt parsing, and Docker Compose setup for one-command deployment during the Scaler × Wispr Flow hackathon.",outcome:"Selected for Round 2 of India Runs on Voice (Scaler × Wispr Flow). Clean separation between speech fallback UI and FastAPI triage service.",linkLabel:"View portfolio deck",linkUrl:"https://www.canva.com/d/VgnIOa-FfMDCtFj"},{id:"infosys-platform",number:"02",eyebrow:"INFOSYS SPRINGBOARD · AI PLATFORM",title:"Multi-module AI research & funding discovery.",summary:"Intelligent Research & Innovation Intelligence Platform built during Infosys Springboard Virtual Internship 7.0 (Batch 3) for paper insights, funding discovery, and patent clustering.",metrics:[{value:"11+",label:"integrated modules"},{value:"JWT / RBAC",label:"role-scoped access"}],tags:["Python","FastAPI","React 18","PostgreSQL","NLP","Docker"],pipeline:[{label:"Paper ingest",detail:"Parses research abstracts, grant feeds, and patent metadata into normalized records."},{label:"NLP embeddings",detail:"Extracts semantic vectors and domain keywords for similarity retrieval."},{label:"Patent clustering",detail:"Groups related filings to surface whitespace and competing innovations."},{label:"TRL scoring",detail:"Estimates Technology Readiness Levels across active project submissions."},{label:"Funding match",detail:"Pairs research teams with high-fit grants behind JWT & RBAC policies."}],problem:"Early-stage researchers spend weeks cross-referencing scattered grant portals, literature repositories, and patent databases before knowing whether an idea is fundable.",whatIDid:"Collaborated within Team 2 (Aug – Oct 2026) to design and deliver module components across FastAPI backends, React 18 views, and PostgreSQL schemas. Enforced Git/GitHub PR workflows, participated in daily agile standups, and presented the final live architecture.",outcome:"Delivered an end-to-end 11-module prototype spanning paper intelligence, patent landscape analysis, TRL scoring, and role-based access control.",linkLabel:"GitHub profile",linkUrl:"https://github.com/LOKESH123999"},{id:"blood-donation",number:"03",eyebrow:"CIVIC TECH · STARTUP CHHATTISGARH",title:"Emergency blood donor matching with instant SMS.",summary:"Full-stack emergency matching engine connecting hospitals and families with verified nearby donors via blood-group filtering, request tracking, and automated Twilio SMS alerts.",metrics:[{value:"Top 14",label:"Startup Chhattisgarh"},{value:"Team of 5",label:"end-to-end delivery"}],tags:["Python","REST APIs","MySQL","Bootstrap 5","Twilio SMS"],pipeline:[{label:"Urgent request",detail:"Hospital or requester submits blood group, units needed, and location."},{label:"Schema query",detail:"Indexed relational lookup matches compatible blood groups & eligibility."},{label:"Proximity filter",detail:"Ranks available student & verified community donors by location."},{label:"Twilio dispatch",detail:"Triggers automated SMS notifications with hospital details and contact."},{label:"Request tracked",detail:"Updates live fulfillment status so duplicate alerts stop automatically."}],problem:"During urgent blood shortages, families rely on chaotic WhatsApp forwards that reach donors too late or lack blood-group and availability filtering.",whatIDid:"Engineered relational donor matching queries, clean REST endpoints, responsive Bootstrap 5 UI flows, and automated Twilio SMS dispatch. Later prototyped an expanded TypeScript iteration (lifesaver-110).",outcome:"Recognized among the Top 14 Finalist projects at Startup Chhattisgarh for practical civic impact and clean full-stack execution.",linkLabel:"View source on GitHub",linkUrl:"https://github.com/LOKESH123999/Blood-Donor-Platform"}],Gm=[{id:"proj-campuscare",category:"AI & Voice",eyebrow:"FEATURED · VOICE AI",title:"CampusCare",description:"Voice-first healthcare assistant built for hostel students. Understands Hinglish, English, Telugu & Odia with instant noisy-room fallback chips and emergency triage.",tags:["React","FastAPI","Tailwind","Docker"],url:"https://www.canva.com/d/VgnIOa-FfMDCtFj",linkText:"Canva deck",preview:"campuscare"},{id:"proj-research",category:"AI & Voice",eyebrow:"INFOSYS 7.0 · INTELLIGENCE",title:"AI Research & Patent Hub",description:"11-module intelligence workspace combining research paper summaries, grant discovery, patent clustering, and TRL readiness scoring with JWT/RBAC.",tags:["React 18","Python","FastAPI","PostgreSQL"],url:"https://github.com/LOKESH123999",linkText:"GitHub",preview:"research"},{id:"proj-lifesaver",category:"Full-Stack",eyebrow:"TOP 14 · CIVIC TECH",title:"BloodConnect / LifeSaver",description:"Emergency blood donor matching platform using relational blood-group queries, request tracking, and automated Twilio SMS alerts for nearby verified donors.",tags:["Python","TypeScript","MySQL","Twilio SMS"],url:"https://github.com/LOKESH123999/Blood-Donor-Platform",linkText:"Repository",preview:"blood"},{id:"proj-career",category:"AI & Voice",eyebrow:"OPEN SOURCE · NLP & RAG",title:"AI Career & JD Matcher",description:"Suite of NLP and RAG-powered tools for B.Tech students — scores resume alignment against job descriptions with vector embeddings and actionable gap notes.",tags:["Python","Streamlit","NLP","RAG"],url:"https://github.com/LOKESH123999/resume-jd-matcher",linkText:"Repository",preview:"jd"},{id:"proj-eventx",category:"Full-Stack",eyebrow:"INTERNSHIP · FRONTEND",title:"Event X Management",description:"Responsive cross-browser event management web application engineered during my Shripriti IT Hub internship, with dynamic REST API data fetching.",tags:["HTML5","CSS3","JavaScript","Bootstrap"],url:"https://github.com/LOKESH123999/EVENT-X-",linkText:"Repository",preview:"eventx"}],pi=[{year:"2023",shortLabel:"2023",eyebrow:"FOUNDATION",title:"Started B.Tech CSE",org:"The ICFAI University, Raipur",description:"Joined Computer Science & Engineering and locked in fundamentals across Python, C/C++, data structures, OOP, and relational SQL — maintaining a 9.80 / 10 CGPA.",x:42,y:162},{year:"2024",shortLabel:"2024",eyebrow:"COMMUNITY & LEADERSHIP",title:"Workshop Lead",org:"Tech Talks Club · ICFAI Raipur",description:"Led peer workshops and career-development sessions with the student club, discovering that clear systems and communication multiply team output.",x:132,y:86},{year:"Jun ’25",shortLabel:"Jun ’25",eyebrow:"FIRST INTERNSHIP",title:"Frontend Web Dev Intern",org:"Shripriti Educational & IT Hub",description:"Built responsive, cross-browser interfaces for the Event X Management platform using HTML5, CSS3, JavaScript, and Bootstrap; integrated REST APIs and fixed UI bugs.",x:230,y:66},{year:"Nov ’25",shortLabel:"Nov ’25",eyebrow:"RECOGNITION",title:"Top 14 · Startup CG",org:"Blood Donation & Matching API",description:"Shipped a real-time emergency blood donor matching engine with a team of 5 using Python, MySQL, REST APIs, and automated Twilio SMS alerts.",x:325,y:148},{year:"Mar ’26",shortLabel:"Mar ’26",eyebrow:"OPEN SOURCE & AI",title:"Shipped AI Career Tools",org:"GitHub · FOSSASIA Explorer",description:"Published ai-career-assistant, resume-jd-matcher, studenthub_mvp, and lifesaver-110 while exploring open-source codebases in Python, TypeScript, and RAG.",x:422,y:112},{year:"Aug ’26",shortLabel:"Aug ’26",eyebrow:"INTERNSHIP & HACKATHON",title:"Infosys & Voice AI",org:"Springboard 7.0 · India Runs on Voice",description:"Completed AI Internship (Aug–Oct 2026) building an 11-module research & patent intelligence platform, and reached Round 2 with CampusCare across 4 Indian languages.",x:518,y:56},{year:"2027",shortLabel:"Next",eyebrow:"NEXT CHAPTER",title:"6-Month SWE Intern",org:"Starting January 2027",description:"Ready to join a high-velocity software engineering, backend, or AI product team — writing reliable Python/FastAPI services, crisp React UIs, and solid tests.",x:618,y:126}],Wm=[{id:"about",left:{header:"ABOUT ME",pageNum:"01",title:"Curious by nature. Practical by choice.",blocks:[{heading:"WHO I AM",body:"Senku Lokesh — 4th-year B.Tech Computer Science undergraduate at The ICFAI University, Raipur, originally from Srikakulam, Andhra Pradesh."},{heading:"ACADEMICS",body:"9.80 / 10.0 CGPA · Expected graduation May 2027. Coursework spanning Data Structures & Algorithms, OOP, DBMS, Software Engineering, and Web Architecture."},{heading:"LANGUAGES SPOKEN",body:"English (Professional) · Telugu (Native) · Hindi (Conversational)"}]},right:{header:"SNAPSHOT",pageNum:"02",stats:[{value:"9.80",label:"Current CGPA out of 10"},{value:"2",label:"Industry internships completed"},{value:"Top 14",label:"Startup Chhattisgarh finalist"},{value:"11+",label:"Modules in Infosys AI platform"}],notes:[{tag:"INTERNSHIP · JAN 2027",text:"Actively interviewing for 6-month Software Engineering, Backend, AI, or QA/Testing internships."},{tag:"HACKATHON · ROUND 2",text:"Built CampusCare for India Runs on Voice (Scaler × Wispr Flow) supporting 4 regional languages."}]}},{id:"skills",left:{header:"SKILLS",pageNum:"03",blocks:[{heading:"LANGUAGES",body:"Python · JavaScript (ES6+) · SQL · HTML5 · CSS3 · TypeScript (basics)"},{heading:"BACKEND & APIS",body:"FastAPI · Node.js · REST APIs · JWT / RBAC Auth · Twilio SMS Integration"},{heading:"FRONTEND",body:"React.js · Tailwind CSS · Bootstrap 5 · Responsive Cross-Browser UI · Streamlit"},{heading:"DATABASES",body:"PostgreSQL · MySQL · SQLite · Relational Schema Design"},{heading:"AI, CLOUD & DEVOPS",body:"NLP · RAG · Vector Embeddings · Voice AI · Docker & Docker Compose · Git & GitHub · Postman · Railway · Netlify · AWS Builder"}]},right:{header:"CORE IMPACT",pageNum:"04",stats:[{value:"4 langs",label:"Voice triage in CampusCare"},{value:"11+",label:"FastAPI + React modules"},{value:"100%",label:"SMS automated donor alerts"},{value:"2027",label:"Graduating B.Tech CSE"}],notes:[{tag:"VOICE AI · HEALTHCARE",text:"Noisy-environment fallback controls + emergency keyword routing for hostel students."},{tag:"RESEARCH INTELLIGENCE",text:"Funding match, research trend summaries, patent clustering, and TRL readiness scoring."},{tag:"CIVIC MATCHING ENGINE",text:"Fast blood-group & location lookup paired with Twilio SMS notifications."}]}},{id:"experience",left:{header:"EXPERIENCE",pageNum:"05",blocks:[{heading:"INFOSYS SPRINGBOARD 7.0 · AUG – OCT 2026",body:"Artificial Intelligence Intern (Virtual, Batch 3). Contributed modules for the Intelligent Research & Innovation Intelligence Platform; daily agile syncs, Git workflows, and final demo."},{heading:"SHRIPRITI EDUCATIONAL & IT HUB · JUN – AUG 2025",body:"Frontend Web Development Intern. Built, tested, and maintained responsive UIs for Event X Management using HTML5, CSS3, JavaScript, and Bootstrap; integrated REST APIs and resolved UI bugs."},{heading:"TECH TALKS CLUB · LEADERSHIP",body:"Workshop Lead. Organized technical workshops and student career events on campus."}]},right:{header:"LINKS & CREDENTIALS",pageNum:"06",blocks:[{heading:"EMAIL",body:`lokeshsenku@gmail.com
lokeshs.btech2023@iuraipur.edu.in`},{heading:"PHONE",body:"+91 6303645747"},{heading:"ONLINE PROFILES",body:`github.com/LOKESH123999
linkedin.com/in/senkulokesh2004`},{heading:"DIRECT RÉSUMÉ PDF",body:"Use the button below to download the full ATS-ready SenkuLokesh_Resume.pdf."}]}}],Mr=[{id:"hero",label:"Welcome Desk",duration:4.5},{id:"code",label:"Live Editor",duration:4.8},{id:"lights",label:"Pull-Cord Menu",duration:4},{id:"book",label:"Skills Book",duration:5.5},{id:"game",label:"Bug Runner",duration:5.2},{id:"resume",label:"Résumé Viewer",duration:4.5},{id:"work",label:"Selected Work",duration:5.5},{id:"projects",label:"Side Projects",duration:5},{id:"roadmap",label:"The Roadmap",duration:5.8},{id:"contact",label:"Contact Desk",duration:5}];/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),c0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Kx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=Ie.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>Ie.createElement("svg",{ref:h,...Kx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:c0("lucide",o),...d},[...u.map(([m,g])=>Ie.createElement(m,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=(s,e)=>{const t=Ie.forwardRef(({className:r,...o},l)=>Ie.createElement(Jx,{ref:l,iconNode:e,className:c0(`lucide-${$x(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=zt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=zt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=zt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Md=zt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=zt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=zt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=zt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t_=zt("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ed=zt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=zt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah=zt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0=zt("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=zt("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_=zt("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i_=zt("HeartPulse",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"1uw2ng"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=zt("Mic",[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=zt("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=zt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=zt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=zt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=zt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=zt("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=zt("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=zt("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=zt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=zt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=zt("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=zt("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=zt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=zt("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=zt("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);function za({className:s="",size:e="md",color:t="currentColor"}){const r={sm:{fontSize:"1.15rem",width:108},md:{fontSize:"1.48rem",width:132},lg:{fontSize:"2.1rem",width:184}},o=r[e]||r.md;return f.jsxs("span",{className:`sig-wrap ${s}`,style:{color:t,display:"inline-flex",flexDirection:"column",alignItems:"flex-start",lineHeight:1},children:[f.jsx("span",{style:{fontFamily:"'Caveat', cursive",fontWeight:600,fontSize:o.fontSize,letterSpacing:"0.01em",transform:"rotate(-2.2deg)",display:"inline-block",whiteSpace:"nowrap"},children:"Senku Lokesh"}),f.jsx("svg",{width:o.width,height:"8",viewBox:"0 0 140 10",fill:"none","aria-hidden":"true",style:{marginTop:"-2px",opacity:.72},children:f.jsx("path",{d:"M2 7.2C36 2.6 92 1.8 136 4.8",stroke:t,strokeWidth:"1.25",strokeLinecap:"round"})})]})}let Ma=null,rf=!1;function Uc(){if(rf||typeof window>"u")return null;try{const s=window.AudioContext||window.webkitAudioContext;return s?(Ma||(Ma=new s),Ma.state==="suspended"&&Ma.resume().catch(()=>{}),Ma):null}catch{return null}}function g_(s){rf=!!s}function v_(){return rf}function Pc(s=!0){const e=Uc();if(!e)return;const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.type="triangle",r.frequency.setValueAtTime(s?520:340,t),r.frequency.exponentialRampToValueAtTime(s?920:180,t+.045),o.gain.setValueAtTime(.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.055),r.connect(o),o.connect(e.destination),r.start(t),r.stop(t+.06)}function Qr(){const s=Uc();if(!s)return;const e=s.currentTime,t=s.createOscillator(),r=s.createGain();t.type="sine",t.frequency.setValueAtTime(420+Math.random()*140,e),t.frequency.exponentialRampToValueAtTime(140,e+.03),r.gain.setValueAtTime(.05,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.035),t.connect(r),r.connect(s.destination),t.start(e),t.stop(e+.04)}function x0(){const s=Uc();if(!s)return;const e=s.currentTime,t=Math.floor(s.sampleRate*.12),r=s.createBuffer(1,t,s.sampleRate),o=r.getChannelData(0);for(let h=0;h<t;h++){const m=Math.sin(h/t*Math.PI);o[h]=(Math.random()*2-1)*m*.25}const l=s.createBufferSource();l.buffer=r;const u=s.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1600,e),u.frequency.exponentialRampToValueAtTime(900,e+.12),u.Q.value=.8;const d=s.createGain();d.gain.setValueAtTime(.08,e),d.gain.exponentialRampToValueAtTime(.001,e+.12),l.connect(u),u.connect(d),d.connect(s.destination),l.start(e)}function lo(s){const e=Uc();if(!e)return;const t=e.currentTime,r=e.createOscillator(),o=e.createGain();r.connect(o),o.connect(e.destination),s==="jump"?(r.type="square",r.frequency.setValueAtTime(220,t),r.frequency.exponentialRampToValueAtTime(490,t+.11),o.gain.setValueAtTime(.035,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.12),r.start(t),r.stop(t+.125)):s==="gem"?(r.type="triangle",r.frequency.setValueAtTime(660,t),r.frequency.setValueAtTime(990,t+.055),o.gain.setValueAtTime(.06,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.16),r.start(t),r.stop(t+.17)):s==="stomp"?(r.type="sawtooth",r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(110,t+.12),o.gain.setValueAtTime(.05,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.13),r.start(t),r.stop(t+.14)):s==="hurt"?(r.type="sawtooth",r.frequency.setValueAtTime(180,t),r.frequency.linearRampToValueAtTime(75,t+.22),o.gain.setValueAtTime(.055,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.24),r.start(t),r.stop(t+.25)):s==="win"&&[523,659,784,1046].forEach((u,d)=>{const h=e.createOscillator(),m=e.createGain();h.type="triangle",h.frequency.setValueAtTime(u,t+d*.09),m.gain.setValueAtTime(.055,t+d*.09),m.gain.exponentialRampToValueAtTime(1e-4,t+d*.09+.24),h.connect(m),m.connect(e.destination),h.start(t+d*.09),h.stop(t+d*.09+.25)})}const x_=[{num:"01",id:"home",label:"Home"},{num:"02",id:"work",label:"Work"},{num:"03",id:"projects",label:"Projects"},{num:"04",id:"journey",label:"Journey"},{num:"05",id:"contact",label:"Contact"},{num:"06",id:"resume",label:"Résumé"}];function __({menuOpen:s,lampOn:e,tourActive:t,onToggleMenu:r,onNavigate:o,onOpenResume:l,onToggleTour:u,onGoHome:d}){const[h,m]=Ie.useState(!1),g=()=>{m(!0),Pc(s),r(),window.setTimeout(()=>m(!1),420)};return f.jsxs(f.Fragment,{children:[f.jsxs("header",{className:"topbar",children:[f.jsxs("div",{className:"topbar-left",children:[f.jsx("button",{type:"button",className:"brand-sig-btn",onClick:d,"aria-label":"Senku Lokesh — Return to top",children:f.jsx(za,{size:"md",color:"#f5f3ee"})}),f.jsx("button",{type:"button",className:`tour-pill-btn ${t?"is-active":""}`,onClick:u,children:t?f.jsxs(f.Fragment,{children:[f.jsx(h_,{size:10,fill:"currentColor"}),f.jsx("span",{children:"Stop"})]}):f.jsxs(f.Fragment,{children:[f.jsx(m0,{size:10,fill:"currentColor"}),f.jsx("span",{children:"Tour"})]})})]}),f.jsxs("div",{className:"topbar-right",children:[!s&&f.jsxs("button",{type:"button",className:`pull-cord-btn ${h?"is-pulling":""} ${e?"":"is-off"}`,onClick:g,"aria-label":"Pull cord to switch off lamp and open navigation menu",title:"Pull cord for menu",children:[f.jsx("span",{className:"pull-cord-string"}),f.jsx("span",{className:"pull-cord-bead"}),f.jsx("span",{className:"pull-cord-label",children:"PULL"})]}),f.jsxs("button",{type:"button",className:"resume-top-btn",onClick:l,children:[f.jsx(p0,{size:12,className:"resume-top-icon"}),f.jsx("span",{children:"Résumé"})]})]})]}),f.jsx("div",{className:`lights-off-overlay ${s?"is-open":""}`,"aria-hidden":!s,onClick:v=>{v.target===v.currentTarget&&g()},children:f.jsxs("aside",{className:"lights-off-card",role:"dialog","aria-label":"Lights Off Navigation Menu",children:[f.jsxs("button",{type:"button",className:`pull-cord-btn inside-menu ${h?"is-pulling":""}`,onClick:g,"aria-label":"Pull cord again to switch lamp back on",children:[f.jsx("span",{className:"pull-cord-string"}),f.jsx("span",{className:"pull-cord-bead off-bead"}),f.jsx("span",{className:"pull-cord-label",children:"PULL AGAIN"})]}),f.jsx("p",{className:"lights-off-eyebrow",children:"LIGHTS OFF  ·  MENU"}),f.jsx("nav",{className:"lights-off-nav",children:x_.map(v=>f.jsxs("button",{type:"button",className:`lights-off-link ${v.id==="resume"?"is-muted":""}`,onClick:()=>{Pc(!0),v.id==="resume"?(r(!1),l()):(r(!1),o(v.id))},children:[f.jsx("span",{className:"lights-off-num",children:v.num}),f.jsx("span",{className:"lights-off-text",children:v.label})]},v.id))}),f.jsx("p",{className:"lights-off-hint",children:"Pull the cord again to switch the lamp back on."})]})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sf="170",y_=0,qm=1,S_=2,_0=1,y0=2,Sr=3,is=0,qn=1,Ci=2,ts=0,No=1,Ia=2,Ym=3,$m=4,M_=5,Cs=100,E_=101,w_=102,T_=103,A_=104,C_=200,b_=201,R_=202,P_=203,lh=204,ch=205,N_=206,L_=207,I_=208,D_=209,k_=210,U_=211,F_=212,O_=213,z_=214,uh=0,dh=1,hh=2,Do=3,fh=4,ph=5,mh=6,gh=7,S0=0,B_=1,H_=2,ns=0,V_=1,j_=2,G_=3,M0=4,W_=5,X_=6,q_=7,E0=300,ko=301,Uo=302,vh=303,xh=304,Fc=306,_h=1e3,Ps=1001,yh=1002,Gi=1003,Y_=1004,Xl=1005,er=1006,wd=1007,Ns=1008,Cr=1009,w0=1010,T0=1011,Ba=1012,of=1013,Ls=1014,Er=1015,Ga=1016,af=1017,lf=1018,Fo=1020,A0=35902,C0=1021,b0=1022,ji=1023,R0=1024,P0=1025,Lo=1026,Oo=1027,N0=1028,cf=1029,L0=1030,uf=1031,df=1033,Ec=33776,wc=33777,Tc=33778,Ac=33779,Sh=35840,Mh=35841,Eh=35842,wh=35843,Th=36196,Ah=37492,Ch=37496,bh=37808,Rh=37809,Ph=37810,Nh=37811,Lh=37812,Ih=37813,Dh=37814,kh=37815,Uh=37816,Fh=37817,Oh=37818,zh=37819,Bh=37820,Hh=37821,Cc=36492,Vh=36494,jh=36495,I0=36283,Gh=36284,Wh=36285,Xh=36286,$_=3200,K_=3201,D0=0,J_=1,Zr="",Nn="srgb",Bo="srgb-linear",Oc="linear",Vt="srgb",co=7680,Km=519,Z_=512,Q_=513,ey=514,k0=515,ty=516,ny=517,iy=518,ry=519,qh=35044,Jm="300 es",wr=2e3,Nc=2001;class Ho{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=Math.PI/180,Lc=180/Math.PI;function Tr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function Bn(s,e,t){return Math.max(e,Math.min(t,s))}function sy(s,e){return(s%e+e)%e}function Ad(s,e,t){return(1-t)*s+t*e}function Qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Bn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class St{constructor(e,t,r,o,l,u,d,h,m){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,m)}set(e,t,r,o,l,u,d,h,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],m=r[1],g=r[4],v=r[7],y=r[2],E=r[5],M=r[8],w=o[0],_=o[3],S=o[6],U=o[1],b=o[4],A=o[7],V=o[2],C=o[5],D=o[8];return l[0]=u*w+d*U+h*V,l[3]=u*_+d*b+h*C,l[6]=u*S+d*A+h*D,l[1]=m*w+g*U+v*V,l[4]=m*_+g*b+v*C,l[7]=m*S+g*A+v*D,l[2]=y*w+E*U+M*V,l[5]=y*_+E*b+M*C,l[8]=y*S+E*A+M*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8];return t*u*g-t*d*m-r*l*g+r*d*h+o*l*m-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8],v=g*u-d*m,y=d*h-g*l,E=m*l-u*h,M=t*v+r*y+o*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=v*w,e[1]=(o*m-g*r)*w,e[2]=(d*r-o*u)*w,e[3]=y*w,e[4]=(g*t-o*h)*w,e[5]=(o*l-d*t)*w,e[6]=E*w,e[7]=(r*h-m*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*u+m*d)+u+e,-o*m,o*h,-o*(-m*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Cd.makeScale(e,t)),this}rotate(e){return this.premultiply(Cd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cd=new St;function U0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ic(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function oy(){const s=Ic("canvas");return s.style.display="block",s}const Zm={};function Na(s){s in Zm||(Zm[s]=!0,console.warn(s))}function ay(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function ly(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Dt={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zr?Oc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ar(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Io(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qm=[.64,.33,.3,.6,.15,.06],eg=[.2126,.7152,.0722],tg=[.3127,.329],ng=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ig=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Dt.define({[Bo]:{primaries:Qm,whitePoint:tg,transfer:Oc,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:eg,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:Qm,whitePoint:tg,transfer:Vt,toXYZ:ng,fromXYZ:ig,luminanceCoefficients:eg,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});let uo;class uy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{uo===void 0&&(uo=Ic("canvas")),uo.width=e.width,uo.height=e.height;const r=uo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=uo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ic("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Ar(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ar(t[r]/255)*255):t[r]=Ar(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dy=0;class F0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(bd(o[u].image)):l.push(bd(o[u]))}else l=bd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function bd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hy=0;class Yn extends Ho{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,r=Ps,o=Ps,l=er,u=Ns,d=ji,h=Cr,m=Yn.DEFAULT_ANISOTROPY,g=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Tr(),this.name="",this.source=new F0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==E0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _h:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case yh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _h:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case yh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=E0;Yn.DEFAULT_ANISOTROPY=1;class Gt{constructor(e=0,t=0,r=0,o=1){Gt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,m=h[0],g=h[4],v=h[8],y=h[1],E=h[5],M=h[9],w=h[2],_=h[6],S=h[10];if(Math.abs(g-y)<.01&&Math.abs(v-w)<.01&&Math.abs(M-_)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+w)<.1&&Math.abs(M+_)<.1&&Math.abs(m+E+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(m+1)/2,A=(E+1)/2,V=(S+1)/2,C=(g+y)/4,D=(v+w)/4,H=(M+_)/4;return b>A&&b>V?b<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(b),o=C/r,l=D/r):A>V?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=C/o,l=H/o):V<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(V),r=D/l,o=H/l),this.set(r,o,l,t),this}let U=Math.sqrt((_-M)*(_-M)+(v-w)*(v-w)+(y-g)*(y-g));return Math.abs(U)<.001&&(U=1),this.x=(_-M)/U,this.y=(v-w)/U,this.z=(y-g)/U,this.w=Math.acos((m+E+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fy extends Ho{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:er,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Yn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new F0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Is extends fy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class O0 extends Yn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class py extends Yn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wa{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];const y=l[u+0],E=l[u+1],M=l[u+2],w=l[u+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(d===1){e[t+0]=y,e[t+1]=E,e[t+2]=M,e[t+3]=w;return}if(v!==w||h!==y||m!==E||g!==M){let _=1-d;const S=h*y+m*E+g*M+v*w,U=S>=0?1:-1,b=1-S*S;if(b>Number.EPSILON){const V=Math.sqrt(b),C=Math.atan2(V,S*U);_=Math.sin(_*C)/V,d=Math.sin(d*C)/V}const A=d*U;if(h=h*_+y*A,m=m*_+E*A,g=g*_+M*A,v=v*_+w*A,_===1-d){const V=1/Math.sqrt(h*h+m*m+g*g+v*v);h*=V,m*=V,g*=V,v*=V}}e[t]=h,e[t+1]=m,e[t+2]=g,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],m=r[o+2],g=r[o+3],v=l[u],y=l[u+1],E=l[u+2],M=l[u+3];return e[t]=d*M+g*v+h*E-m*y,e[t+1]=h*M+g*y+m*v-d*E,e[t+2]=m*M+g*E+d*y-h*v,e[t+3]=g*M-d*v-h*y-m*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,m=d(r/2),g=d(o/2),v=d(l/2),y=h(r/2),E=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=y*g*v+m*E*M,this._y=m*E*v-y*g*M,this._z=m*g*M+y*E*v,this._w=m*g*v-y*E*M;break;case"YXZ":this._x=y*g*v+m*E*M,this._y=m*E*v-y*g*M,this._z=m*g*M-y*E*v,this._w=m*g*v+y*E*M;break;case"ZXY":this._x=y*g*v-m*E*M,this._y=m*E*v+y*g*M,this._z=m*g*M+y*E*v,this._w=m*g*v-y*E*M;break;case"ZYX":this._x=y*g*v-m*E*M,this._y=m*E*v+y*g*M,this._z=m*g*M-y*E*v,this._w=m*g*v+y*E*M;break;case"YZX":this._x=y*g*v+m*E*M,this._y=m*E*v+y*g*M,this._z=m*g*M-y*E*v,this._w=m*g*v-y*E*M;break;case"XZY":this._x=y*g*v-m*E*M,this._y=m*E*v-y*g*M,this._z=m*g*M+y*E*v,this._w=m*g*v+y*E*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],g=t[6],v=t[10],y=r+d+v;if(y>0){const E=.5/Math.sqrt(y+1);this._w=.25/E,this._x=(g-h)*E,this._y=(l-m)*E,this._z=(u-o)*E}else if(r>d&&r>v){const E=2*Math.sqrt(1+r-d-v);this._w=(g-h)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+m)/E}else if(d>v){const E=2*Math.sqrt(1+d-r-v);this._w=(l-m)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(h+g)/E}else{const E=2*Math.sqrt(1+v-r-d);this._w=(u-o)/E,this._x=(l+m)/E,this._y=(h+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,m=t._z,g=t._w;return this._x=r*g+u*d+o*m-l*h,this._y=o*g+u*h+l*d-r*m,this._z=l*g+u*m+r*h-o*d,this._w=u*g-r*d-o*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const E=1-t;return this._w=E*u+t*this._w,this._x=E*r+t*this._x,this._y=E*o+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),g=Math.atan2(m,d),v=Math.sin((1-t)*g)/m,y=Math.sin(t*g)/m;return this._w=u*v+this._w*y,this._x=r*v+this._x*y,this._y=o*v+this._y*y,this._z=l*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,r=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,m=2*(u*o-d*r),g=2*(d*t-l*o),v=2*(l*r-u*t);return this.x=t+h*m+u*v-d*g,this.y=r+h*g+d*m-l*v,this.z=o+h*v+l*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Rd.copy(this).projectOnVector(e),this.sub(Rd)}reflect(e){return this.sub(Rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Bn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rd=new X,rg=new Wa;class Xa{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,Bi):Bi.fromBufferAttribute(l,u),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ql.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ql.copy(r.boundingBox)),ql.applyMatrix4(e.matrixWorld),this.union(ql)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Yl.subVectors(this.max,Ea),ho.subVectors(e.a,Ea),fo.subVectors(e.b,Ea),po.subVectors(e.c,Ea),Xr.subVectors(fo,ho),qr.subVectors(po,fo),_s.subVectors(ho,po);let t=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-_s.z,_s.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,_s.z,0,-_s.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-_s.y,_s.x,0];return!Pd(t,ho,fo,po,Yl)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,ho,fo,po,Yl))?!1:($l.crossVectors(Xr,qr),t=[$l.x,$l.y,$l.z],Pd(t,ho,fo,po,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gr=[new X,new X,new X,new X,new X,new X,new X,new X],Bi=new X,ql=new Xa,ho=new X,fo=new X,po=new X,Xr=new X,qr=new X,_s=new X,Ea=new X,Yl=new X,$l=new X,ys=new X;function Pd(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ys.fromArray(s,l);const d=o.x*Math.abs(ys.x)+o.y*Math.abs(ys.y)+o.z*Math.abs(ys.z),h=e.dot(ys),m=t.dot(ys),g=r.dot(ys);if(Math.max(-Math.max(h,m,g),Math.min(h,m,g))>d)return!1}return!0}const my=new Xa,wa=new X,Nd=new X;class zc{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):my.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(wa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Nd)),this.expandByPoint(wa.copy(e.center).sub(Nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vr=new X,Ld=new X,Kl=new X,Yr=new X,Id=new X,Jl=new X,Dd=new X;class hf{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Ld.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Yr.copy(this.origin).sub(Ld);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Kl),d=Yr.dot(this.direction),h=-Yr.dot(Kl),m=Yr.lengthSq(),g=Math.abs(1-u*u);let v,y,E,M;if(g>0)if(v=u*h-d,y=u*d-h,M=l*g,v>=0)if(y>=-M)if(y<=M){const w=1/g;v*=w,y*=w,E=v*(v+u*y+2*d)+y*(u*v+y+2*h)+m}else y=l,v=Math.max(0,-(u*y+d)),E=-v*v+y*(y+2*h)+m;else y=-l,v=Math.max(0,-(u*y+d)),E=-v*v+y*(y+2*h)+m;else y<=-M?(v=Math.max(0,-(-u*l+d)),y=v>0?-l:Math.min(Math.max(-l,-h),l),E=-v*v+y*(y+2*h)+m):y<=M?(v=0,y=Math.min(Math.max(-l,-h),l),E=y*(y+2*h)+m):(v=Math.max(0,-(u*l+d)),y=v>0?l:Math.min(Math.max(-l,-h),l),E=-v*v+y*(y+2*h)+m);else y=u>0?-l:l,v=Math.max(0,-(u*y+d)),E=-v*v+y*(y+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Ld).addScaledVector(Kl,y),E}intersectSphere(e,t){vr.subVectors(e.center,this.origin);const r=vr.dot(this.direction),o=vr.dot(vr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,o=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,o=(e.min.x-y.x)*m),g>=0?(l=(e.min.y-y.y)*g,u=(e.max.y-y.y)*g):(l=(e.max.y-y.y)*g,u=(e.min.y-y.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(d=(e.min.z-y.z)*v,h=(e.max.z-y.z)*v):(d=(e.max.z-y.z)*v,h=(e.min.z-y.z)*v),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,r,o,l){Id.subVectors(t,e),Jl.subVectors(r,e),Dd.crossVectors(Id,Jl);let u=this.direction.dot(Dd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Yr.subVectors(this.origin,e);const h=d*this.direction.dot(Jl.crossVectors(Yr,Jl));if(h<0)return null;const m=d*this.direction.dot(Id.cross(Yr));if(m<0||h+m>u)return null;const g=-d*Yr.dot(Dd);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(e,t,r,o,l,u,d,h,m,g,v,y,E,M,w,_){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,m,g,v,y,E,M,w,_)}set(e,t,r,o,l,u,d,h,m,g,v,y,E,M,w,_){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=d,S[13]=h,S[2]=m,S[6]=g,S[10]=v,S[14]=y,S[3]=E,S[7]=M,S[11]=w,S[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/mo.setFromMatrixColumn(e,0).length(),l=1/mo.setFromMatrixColumn(e,1).length(),u=1/mo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),m=Math.sin(o),g=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const y=u*g,E=u*v,M=d*g,w=d*v;t[0]=h*g,t[4]=-h*v,t[8]=m,t[1]=E+M*m,t[5]=y-w*m,t[9]=-d*h,t[2]=w-y*m,t[6]=M+E*m,t[10]=u*h}else if(e.order==="YXZ"){const y=h*g,E=h*v,M=m*g,w=m*v;t[0]=y+w*d,t[4]=M*d-E,t[8]=u*m,t[1]=u*v,t[5]=u*g,t[9]=-d,t[2]=E*d-M,t[6]=w+y*d,t[10]=u*h}else if(e.order==="ZXY"){const y=h*g,E=h*v,M=m*g,w=m*v;t[0]=y-w*d,t[4]=-u*v,t[8]=M+E*d,t[1]=E+M*d,t[5]=u*g,t[9]=w-y*d,t[2]=-u*m,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const y=u*g,E=u*v,M=d*g,w=d*v;t[0]=h*g,t[4]=M*m-E,t[8]=y*m+w,t[1]=h*v,t[5]=w*m+y,t[9]=E*m-M,t[2]=-m,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const y=u*h,E=u*m,M=d*h,w=d*m;t[0]=h*g,t[4]=w-y*v,t[8]=M*v+E,t[1]=v,t[5]=u*g,t[9]=-d*g,t[2]=-m*g,t[6]=E*v+M,t[10]=y-w*v}else if(e.order==="XZY"){const y=u*h,E=u*m,M=d*h,w=d*m;t[0]=h*g,t[4]=-v,t[8]=m*g,t[1]=y*v+w,t[5]=u*g,t[9]=E*v-M,t[2]=M*v-E,t[6]=d*g,t[10]=w*v+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gy,e,vy)}lookAt(e,t,r){const o=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),$r.crossVectors(r,hi),$r.lengthSq()===0&&(Math.abs(r.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),$r.crossVectors(r,hi)),$r.normalize(),Zl.crossVectors(hi,$r),o[0]=$r.x,o[4]=Zl.x,o[8]=hi.x,o[1]=$r.y,o[5]=Zl.y,o[9]=hi.y,o[2]=$r.z,o[6]=Zl.z,o[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],m=r[12],g=r[1],v=r[5],y=r[9],E=r[13],M=r[2],w=r[6],_=r[10],S=r[14],U=r[3],b=r[7],A=r[11],V=r[15],C=o[0],D=o[4],H=o[8],L=o[12],P=o[1],B=o[5],Z=o[9],k=o[13],j=o[2],te=o[6],ie=o[10],le=o[14],W=o[3],de=o[7],ce=o[11],z=o[15];return l[0]=u*C+d*P+h*j+m*W,l[4]=u*D+d*B+h*te+m*de,l[8]=u*H+d*Z+h*ie+m*ce,l[12]=u*L+d*k+h*le+m*z,l[1]=g*C+v*P+y*j+E*W,l[5]=g*D+v*B+y*te+E*de,l[9]=g*H+v*Z+y*ie+E*ce,l[13]=g*L+v*k+y*le+E*z,l[2]=M*C+w*P+_*j+S*W,l[6]=M*D+w*B+_*te+S*de,l[10]=M*H+w*Z+_*ie+S*ce,l[14]=M*L+w*k+_*le+S*z,l[3]=U*C+b*P+A*j+V*W,l[7]=U*D+b*B+A*te+V*de,l[11]=U*H+b*Z+A*ie+V*ce,l[15]=U*L+b*k+A*le+V*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],m=e[13],g=e[2],v=e[6],y=e[10],E=e[14],M=e[3],w=e[7],_=e[11],S=e[15];return M*(+l*h*v-o*m*v-l*d*y+r*m*y+o*d*E-r*h*E)+w*(+t*h*E-t*m*y+l*u*y-o*u*E+o*m*g-l*h*g)+_*(+t*m*v-t*d*E-l*u*v+r*u*E+l*d*g-r*m*g)+S*(-o*d*g-t*h*v+t*d*y+o*u*v-r*u*y+r*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],m=e[7],g=e[8],v=e[9],y=e[10],E=e[11],M=e[12],w=e[13],_=e[14],S=e[15],U=v*_*m-w*y*m+w*h*E-d*_*E-v*h*S+d*y*S,b=M*y*m-g*_*m-M*h*E+u*_*E+g*h*S-u*y*S,A=g*w*m-M*v*m+M*d*E-u*w*E-g*d*S+u*v*S,V=M*v*h-g*w*h-M*d*y+u*w*y+g*d*_-u*v*_,C=t*U+r*b+o*A+l*V;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/C;return e[0]=U*D,e[1]=(w*y*l-v*_*l-w*o*E+r*_*E+v*o*S-r*y*S)*D,e[2]=(d*_*l-w*h*l+w*o*m-r*_*m-d*o*S+r*h*S)*D,e[3]=(v*h*l-d*y*l-v*o*m+r*y*m+d*o*E-r*h*E)*D,e[4]=b*D,e[5]=(g*_*l-M*y*l+M*o*E-t*_*E-g*o*S+t*y*S)*D,e[6]=(M*h*l-u*_*l-M*o*m+t*_*m+u*o*S-t*h*S)*D,e[7]=(u*y*l-g*h*l+g*o*m-t*y*m-u*o*E+t*h*E)*D,e[8]=A*D,e[9]=(M*v*l-g*w*l-M*r*E+t*w*E+g*r*S-t*v*S)*D,e[10]=(u*w*l-M*d*l+M*r*m-t*w*m-u*r*S+t*d*S)*D,e[11]=(g*d*l-u*v*l-g*r*m+t*v*m+u*r*E-t*d*E)*D,e[12]=V*D,e[13]=(g*w*o-M*v*o+M*r*y-t*w*y-g*r*_+t*v*_)*D,e[14]=(M*d*o-u*w*o-M*r*h+t*w*h+u*r*_-t*d*_)*D,e[15]=(u*v*o-g*d*o+g*r*h-t*v*h-u*r*y+t*d*y)*D,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,m=l*u,g=l*d;return this.set(m*u+r,m*d-o*h,m*h+o*d,0,m*d+o*h,g*d+r,g*h-o*u,0,m*h-o*d,g*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,m=l+l,g=u+u,v=d+d,y=l*m,E=l*g,M=l*v,w=u*g,_=u*v,S=d*v,U=h*m,b=h*g,A=h*v,V=r.x,C=r.y,D=r.z;return o[0]=(1-(w+S))*V,o[1]=(E+A)*V,o[2]=(M-b)*V,o[3]=0,o[4]=(E-A)*C,o[5]=(1-(y+S))*C,o[6]=(_+U)*C,o[7]=0,o[8]=(M+b)*D,o[9]=(_-U)*D,o[10]=(1-(y+w))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=mo.set(o[0],o[1],o[2]).length();const u=mo.set(o[4],o[5],o[6]).length(),d=mo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Hi.copy(this);const m=1/l,g=1/u,v=1/d;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=g,Hi.elements[5]*=g,Hi.elements[6]*=g,Hi.elements[8]*=v,Hi.elements[9]*=v,Hi.elements[10]*=v,t.setFromRotationMatrix(Hi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=wr){const h=this.elements,m=2*l/(t-e),g=2*l/(r-o),v=(t+e)/(t-e),y=(r+o)/(r-o);let E,M;if(d===wr)E=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(d===Nc)E=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=wr){const h=this.elements,m=1/(t-e),g=1/(r-o),v=1/(u-l),y=(t+e)*m,E=(r+o)*g;let M,w;if(d===wr)M=(u+l)*v,w=-2*v;else if(d===Nc)M=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-E,h[2]=0,h[6]=0,h[10]=w,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const mo=new X,Hi=new Wt,gy=new X(0,0,0),vy=new X(1,1,1),$r=new X,Zl=new X,hi=new X,sg=new Wt,og=new Wa;class tr{constructor(e=0,t=0,r=0,o=tr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],m=o[5],g=o[9],v=o[2],y=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Bn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Bn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,E),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Bn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return sg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return og.setFromEuler(this),this.setFromQuaternion(og,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tr.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xy=0;const ag=new X,go=new Wa,xr=new Wt,Ql=new X,Ta=new X,_y=new X,yy=new Wa,lg=new X(1,0,0),cg=new X(0,1,0),ug=new X(0,0,1),dg={type:"added"},Sy={type:"removed"},vo={type:"childadded",child:null},kd={type:"childremoved",child:null};class pn extends Ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new X,t=new tr,r=new Wa,o=new X(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new St}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(lg,e)}rotateY(e){return this.rotateOnAxis(cg,e)}rotateZ(e){return this.rotateOnAxis(ug,e)}translateOnAxis(e,t){return ag.copy(e).applyQuaternion(this.quaternion),this.position.add(ag.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lg,e)}translateY(e){return this.translateOnAxis(cg,e)}translateZ(e){return this.translateOnAxis(ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ql.copy(e):Ql.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Ta,Ql,this.up):xr.lookAt(Ql,Ta,this.up),this.quaternion.setFromRotationMatrix(xr),o&&(xr.extractRotation(o.matrixWorld),go.setFromRotationMatrix(xr),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dg),vo.child=e,this.dispatchEvent(vo),vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sy),kd.child=e,this.dispatchEvent(kd),kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dg),vo.child=e,this.dispatchEvent(vo),vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,_y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,g=h.length;m<g;m++){const v=h[m];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),m=u(e.textures),g=u(e.images),v=u(e.shapes),y=u(e.skeletons),E=u(e.animations),M=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(d){const h=[];for(const m in d){const g=d[m];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}pn.DEFAULT_UP=new X(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new X,_r=new X,Ud=new X,yr=new X,xo=new X,_o=new X,hg=new X,Fd=new X,Od=new X,zd=new X,Bd=new Gt,Hd=new Gt,Vd=new Gt;class bi{constructor(e=new X,t=new X,r=new X){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Vi.subVectors(e,t),o.cross(Vi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Vi.subVectors(o,t),_r.subVectors(r,t),Ud.subVectors(e,t);const u=Vi.dot(Vi),d=Vi.dot(_r),h=Vi.dot(Ud),m=_r.dot(_r),g=_r.dot(Ud),v=u*m-d*d;if(v===0)return l.set(0,0,0),null;const y=1/v,E=(m*h-d*g)*y,M=(u*g-d*h)*y;return l.set(1-E-M,M,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,yr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,yr.x),h.addScaledVector(u,yr.y),h.addScaledVector(d,yr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Bd.setScalar(0),Hd.setScalar(0),Vd.setScalar(0),Bd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,r),Vd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Bd,l.x),u.addScaledVector(Hd,l.y),u.addScaledVector(Vd,l.z),u}static isFrontFacing(e,t,r,o){return Vi.subVectors(r,t),_r.subVectors(e,t),Vi.cross(_r).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Vi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return bi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;xo.subVectors(o,r),_o.subVectors(l,r),Fd.subVectors(e,r);const h=xo.dot(Fd),m=_o.dot(Fd);if(h<=0&&m<=0)return t.copy(r);Od.subVectors(e,o);const g=xo.dot(Od),v=_o.dot(Od);if(g>=0&&v<=g)return t.copy(o);const y=h*v-g*m;if(y<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(xo,u);zd.subVectors(e,l);const E=xo.dot(zd),M=_o.dot(zd);if(M>=0&&E<=M)return t.copy(l);const w=E*m-h*M;if(w<=0&&m>=0&&M<=0)return d=m/(m-M),t.copy(r).addScaledVector(_o,d);const _=g*M-E*v;if(_<=0&&v-g>=0&&E-M>=0)return hg.subVectors(l,o),d=(v-g)/(v-g+(E-M)),t.copy(o).addScaledVector(hg,d);const S=1/(_+w+y);return u=w*S,d=y*S,t.copy(r).addScaledVector(xo,u).addScaledVector(_o,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},ec={h:0,s:0,l:0};function jd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Pt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Dt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Dt.workingColorSpace){if(e=sy(e,1),t=Bn(t,0,1),r=Bn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=jd(u,l,e+1/3),this.g=jd(u,l,e),this.b=jd(u,l,e-1/3)}return Dt.toWorkingColorSpace(this,o),this}setStyle(e,t=Nn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){const r=z0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Dt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Bn(zn.r*255,0,255))*65536+Math.round(Bn(zn.g*255,0,255))*256+Math.round(Bn(zn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(zn.copy(this),t);const r=zn.r,o=zn.g,l=zn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,m;const g=(d+u)/2;if(d===u)h=0,m=0;else{const v=u-d;switch(m=g<=.5?v/(u+d):v/(2-u-d),u){case r:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-r)/v+2;break;case l:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=m,e.l=g,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Nn){Dt.fromWorkingColorSpace(zn.copy(this),e);const t=zn.r,r=zn.g,o=zn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(ec);const r=Ad(Kr.h,ec.h,t),o=Ad(Kr.s,ec.s,t),l=Ad(Kr.l,ec.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Pt;Pt.NAMES=z0;let My=0;class ks extends Ho{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Tr(),this.name="",this.blending=No,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==No&&(r.blending=this.blending),this.side!==is&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==lh&&(r.blendSrc=this.blendSrc),this.blendDst!==ch&&(r.blendDst=this.blendDst),this.blendEquation!==Cs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==co&&(r.stencilFail=this.stencilFail),this.stencilZFail!==co&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==co&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bs extends ks{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.combine=S0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new X,tc=new Ue;class Ri{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=qh,this.updateRanges=[],this.gpuType=Er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Qi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=jt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),o=jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),o=jt(o,this.array),l=jt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}}class B0 extends Ri{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class H0 extends Ri{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class ln extends Ri{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Ey=0;const Ei=new Wt,Gd=new pn,yo=new X,fi=new Xa,Aa=new Xa,An=new X;class $n extends Ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U0(e)?H0:B0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new St().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,r){return Ei.makeTranslation(e,t,r),this.applyMatrix4(Ei),this}scale(e,t,r){return Ei.makeScale(e,t,r),this.applyMatrix4(Ei),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new ln(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];fi.setFromBufferAttribute(l),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Aa.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,Aa.min),fi.expandByPoint(An),An.addVectors(fi.max,Aa.max),fi.expandByPoint(An)):(fi.expandByPoint(Aa.min),fi.expandByPoint(Aa.max))}fi.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)An.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(An));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)An.fromBufferAttribute(d,m),h&&(yo.fromBufferAttribute(e,m),An.add(yo)),o=Math.max(o,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let H=0;H<r.count;H++)d[H]=new X,h[H]=new X;const m=new X,g=new X,v=new X,y=new Ue,E=new Ue,M=new Ue,w=new X,_=new X;function S(H,L,P){m.fromBufferAttribute(r,H),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,P),y.fromBufferAttribute(l,H),E.fromBufferAttribute(l,L),M.fromBufferAttribute(l,P),g.sub(m),v.sub(m),E.sub(y),M.sub(y);const B=1/(E.x*M.y-M.x*E.y);isFinite(B)&&(w.copy(g).multiplyScalar(M.y).addScaledVector(v,-E.y).multiplyScalar(B),_.copy(v).multiplyScalar(E.x).addScaledVector(g,-M.x).multiplyScalar(B),d[H].add(w),d[L].add(w),d[P].add(w),h[H].add(_),h[L].add(_),h[P].add(_))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let H=0,L=U.length;H<L;++H){const P=U[H],B=P.start,Z=P.count;for(let k=B,j=B+Z;k<j;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new X,A=new X,V=new X,C=new X;function D(H){V.fromBufferAttribute(o,H),C.copy(V);const L=d[H];b.copy(L),b.sub(V.multiplyScalar(V.dot(L))).normalize(),A.crossVectors(C,L);const B=A.dot(h[H])<0?-1:1;u.setXYZW(H,b.x,b.y,b.z,B)}for(let H=0,L=U.length;H<L;++H){const P=U[H],B=P.start,Z=P.count;for(let k=B,j=B+Z;k<j;k+=3)D(e.getX(k+0)),D(e.getX(k+1)),D(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,E=r.count;y<E;y++)r.setXYZ(y,0,0,0);const o=new X,l=new X,u=new X,d=new X,h=new X,m=new X,g=new X,v=new X;if(e)for(let y=0,E=e.count;y<E;y+=3){const M=e.getX(y+0),w=e.getX(y+1),_=e.getX(y+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,_),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),d.fromBufferAttribute(r,M),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,_),d.add(g),h.add(g),m.add(g),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(_,m.x,m.y,m.z)}else for(let y=0,E=t.count;y<E;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),u.fromBufferAttribute(t,y+2),g.subVectors(u,l),v.subVectors(o,l),g.cross(v),r.setXYZ(y+0,g.x,g.y,g.z),r.setXYZ(y+1,g.x,g.y,g.z),r.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(d,h){const m=d.array,g=d.itemSize,v=d.normalized,y=new m.constructor(h.length*g);let E=0,M=0;for(let w=0,_=h.length;w<_;w++){d.isInterleavedBufferAttribute?E=h[w]*d.data.stride+d.offset:E=h[w]*g;for(let S=0;S<g;S++)y[M++]=m[E++]}return new Ri(y,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $n,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],m=e(h,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let g=0,v=m.length;g<v;g++){const y=m[g],E=e(y,r);h.push(E)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],g=[];for(let v=0,y=m.length;v<y;v++){const E=m[v];g.push(E.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(t))}const l=e.morphAttributes;for(const m in l){const g=[],v=l[m];for(let y=0,E=v.length;y<E;y++)g.push(v[y].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const v=u[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fg=new Wt,Ss=new hf,nc=new zc,pg=new X,ic=new X,rc=new X,sc=new X,Wd=new X,oc=new X,mg=new X,ac=new X;class mt extends pn{constructor(e=new $n,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){oc.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const g=d[h],v=l[h];g!==0&&(Wd.fromBufferAttribute(v,e),u?oc.addScaledVector(Wd,g):oc.addScaledVector(Wd.sub(t),g))}t.add(oc)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nc.copy(r.boundingSphere),nc.applyMatrix4(l),Ss.copy(e.ray).recast(e.near),!(nc.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(nc,pg)===null||Ss.origin.distanceToSquared(pg)>(e.far-e.near)**2))&&(fg.copy(l).invert(),Ss.copy(e.ray).applyMatrix4(fg),!(r.boundingBox!==null&&Ss.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,y=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(u))for(let M=0,w=y.length;M<w;M++){const _=y[M],S=u[_.materialIndex],U=Math.max(_.start,E.start),b=Math.min(d.count,Math.min(_.start+_.count,E.start+E.count));for(let A=U,V=b;A<V;A+=3){const C=d.getX(A),D=d.getX(A+1),H=d.getX(A+2);o=lc(this,S,e,r,m,g,v,C,D,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),w=Math.min(d.count,E.start+E.count);for(let _=M,S=w;_<S;_+=3){const U=d.getX(_),b=d.getX(_+1),A=d.getX(_+2);o=lc(this,u,e,r,m,g,v,U,b,A),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,w=y.length;M<w;M++){const _=y[M],S=u[_.materialIndex],U=Math.max(_.start,E.start),b=Math.min(h.count,Math.min(_.start+_.count,E.start+E.count));for(let A=U,V=b;A<V;A+=3){const C=A,D=A+1,H=A+2;o=lc(this,S,e,r,m,g,v,C,D,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),w=Math.min(h.count,E.start+E.count);for(let _=M,S=w;_<S;_+=3){const U=_,b=_+1,A=_+2;o=lc(this,u,e,r,m,g,v,U,b,A),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function wy(s,e,t,r,o,l,u,d){let h;if(e.side===qn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===is,d),h===null)return null;ac.copy(d),ac.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(ac);return m<t.near||m>t.far?null:{distance:m,point:ac.clone(),object:s}}function lc(s,e,t,r,o,l,u,d,h,m){s.getVertexPosition(d,ic),s.getVertexPosition(h,rc),s.getVertexPosition(m,sc);const g=wy(s,e,t,r,ic,rc,sc,mg);if(g){const v=new X;bi.getBarycoord(mg,ic,rc,sc,v),o&&(g.uv=bi.getInterpolatedAttribute(o,d,h,m,v,new Ue)),l&&(g.uv1=bi.getInterpolatedAttribute(l,d,h,m,v,new Ue)),u&&(g.normal=bi.getInterpolatedAttribute(u,d,h,m,v,new X),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const y={a:d,b:h,c:m,normal:new X,materialIndex:0};bi.getNormal(ic,rc,sc,y.normal),g.face=y,g.barycoord=v}return g}class tn extends $n{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],m=[],g=[],v=[];let y=0,E=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(g,3)),this.setAttribute("uv",new ln(v,2));function M(w,_,S,U,b,A,V,C,D,H,L){const P=A/D,B=V/H,Z=A/2,k=V/2,j=C/2,te=D+1,ie=H+1;let le=0,W=0;const de=new X;for(let ce=0;ce<ie;ce++){const z=ce*B-k;for(let re=0;re<te;re++){const Be=re*P-Z;de[w]=Be*U,de[_]=z*b,de[S]=j,m.push(de.x,de.y,de.z),de[w]=0,de[_]=0,de[S]=C>0?1:-1,g.push(de.x,de.y,de.z),v.push(re/D),v.push(1-ce/H),le+=1}}for(let ce=0;ce<H;ce++)for(let z=0;z<D;z++){const re=y+z+te*ce,Be=y+z+te*(ce+1),ee=y+(z+1)+te*(ce+1),he=y+(z+1)+te*ce;h.push(re,Be,he),h.push(Be,ee,he),W+=6}d.addGroup(E,W,L),E+=W,y+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Wn(s){const e={};for(let t=0;t<s.length;t++){const r=zo(s[t]);for(const o in r)e[o]=r[o]}return e}function Ty(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function V0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Ay={clone:zo,merge:Wn};var Cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,by=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class br extends ks{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cy,this.fragmentShader=by,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=Ty(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class j0 extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=wr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jr=new X,gg=new Ue,vg=new Ue;class si extends j0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z)}getViewSize(e,t){return this.getViewBounds(e,gg,vg),t.subVectors(vg,gg)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Td*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/m,o*=u.width/h,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const So=-90,Mo=1;class Ry extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new si(So,Mo,e,t);o.layers=this.layers,this.add(o);const l=new si(So,Mo,e,t);l.layers=this.layers,this.add(l);const u=new si(So,Mo,e,t);u.layers=this.layers,this.add(u);const d=new si(So,Mo,e,t);d.layers=this.layers,this.add(d);const h=new si(So,Mo,e,t);h.layers=this.layers,this.add(h);const m=new si(So,Mo,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const m of t)this.remove(m);if(e===wr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,m,g]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(t,g),e.setRenderTarget(v,y,E),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class G0 extends Yn{constructor(e,t,r,o,l,u,d,h,m,g){e=e!==void 0?e:[],t=t!==void 0?t:ko,super(e,t,r,o,l,u,d,h,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Py extends Is{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new G0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:er}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new tn(5,5,5),l=new br({name:"CubemapFromEquirect",uniforms:zo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:qn,blending:ts});l.uniforms.tEquirect.value=t;const u=new mt(o,l),d=t.minFilter;return t.minFilter===Ns&&(t.minFilter=er),new Ry(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Xd=new X,Ny=new X,Ly=new St;class Ts{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Xd.subVectors(r,t).cross(Ny.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Xd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Ly.getNormalMatrix(e),o=this.coplanarPoint(Xd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new zc,cc=new X;class pf{constructor(e=new Ts,t=new Ts,r=new Ts,o=new Ts,l=new Ts,u=new Ts){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=wr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],m=o[4],g=o[5],v=o[6],y=o[7],E=o[8],M=o[9],w=o[10],_=o[11],S=o[12],U=o[13],b=o[14],A=o[15];if(r[0].setComponents(h-l,y-m,_-E,A-S).normalize(),r[1].setComponents(h+l,y+m,_+E,A+S).normalize(),r[2].setComponents(h+u,y+g,_+M,A+U).normalize(),r[3].setComponents(h-u,y-g,_-M,A-U).normalize(),r[4].setComponents(h-d,y-v,_-w,A-b).normalize(),t===wr)r[5].setComponents(h+d,y+v,_+w,A+b).normalize();else if(t===Nc)r[5].setComponents(d,v,w,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(cc.x=o.normal.x>0?e.max.x:e.min.x,cc.y=o.normal.y>0?e.max.y:e.min.y,cc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function W0(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Iy(s){const e=new WeakMap;function t(d,h){const m=d.array,g=d.usage,v=m.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,m,g),d.onUploadCallback();let E;if(m instanceof Float32Array)E=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=s.SHORT;else if(m instanceof Uint32Array)E=s.UNSIGNED_INT;else if(m instanceof Int32Array)E=s.INT;else if(m instanceof Int8Array)E=s.BYTE;else if(m instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,h,m){const g=h.array,v=h.updateRanges;if(s.bindBuffer(m,d),v.length===0)s.bufferSubData(m,0,g);else{v.sort((E,M)=>E.start-M.start);let y=0;for(let E=1;E<v.length;E++){const M=v[y],w=v[E];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++y,v[y]=w)}v.length=y+1;for(let E=0,M=v.length;E<M;E++){const w=v[E];s.bufferSubData(m,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:o,remove:l,update:u}}class es extends $n{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),m=d+1,g=h+1,v=e/d,y=t/h,E=[],M=[],w=[],_=[];for(let S=0;S<g;S++){const U=S*y-u;for(let b=0;b<m;b++){const A=b*v-l;M.push(A,-U,0),w.push(0,0,1),_.push(b/d),_.push(1-S/h)}}for(let S=0;S<h;S++)for(let U=0;U<d;U++){const b=U+m*S,A=U+m*(S+1),V=U+1+m*(S+1),C=U+1+m*S;E.push(b,A,C),E.push(A,V,C)}this.setIndex(E),this.setAttribute("position",new ln(M,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.width,e.height,e.widthSegments,e.heightSegments)}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ky=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,By=`#ifdef USE_AOMAP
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
#endif`,Hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vy=`#ifdef USE_BATCHING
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
#endif`,jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qy=`#ifdef USE_IRIDESCENCE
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
#endif`,Yy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iS=`#define PI 3.141592653589793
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
} // validated`,rS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sS=`vec3 transformedNormal = objectNormal;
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
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uS="gl_FragColor = linearToOutputTexel( gl_FragColor );",dS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hS=`#ifdef USE_ENVMAP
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
#endif`,fS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gS=`#ifdef USE_ENVMAP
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
#endif`,vS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_S=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,SS=`#ifdef USE_GRADIENTMAP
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
}`,MS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ES=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TS=`uniform bool receiveShadow;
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
#endif`,AS=`#ifdef USE_ENVMAP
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
#endif`,CS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NS=`PhysicalMaterial material;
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
#endif`,LS=`struct PhysicalMaterial {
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
}`,IS=`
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
#endif`,DS=`#if defined( RE_IndirectDiffuse )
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
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,US=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jS=`#if defined( USE_POINTS_UV )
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
#endif`,GS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,YS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$S=`#ifdef USE_MORPHTARGETS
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
#endif`,KS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,QS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,Z1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,eM=`#define NORMAL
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
}`,tM=`#define PHONG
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
}`,nM=`#define PHONG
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
}`,iM=`#define STANDARD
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
}`,rM=`#define STANDARD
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
}`,sM=`#define TOON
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
}`,oM=`#define TOON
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
}`,aM=`uniform float size;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 color;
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
}`,dM=`uniform float rotation;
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
}`,hM=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Dy,alphahash_pars_fragment:ky,alphamap_fragment:Uy,alphamap_pars_fragment:Fy,alphatest_fragment:Oy,alphatest_pars_fragment:zy,aomap_fragment:By,aomap_pars_fragment:Hy,batching_pars_vertex:Vy,batching_vertex:jy,begin_vertex:Gy,beginnormal_vertex:Wy,bsdfs:Xy,iridescence_fragment:qy,bumpmap_pars_fragment:Yy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:Ky,clipping_planes_pars_vertex:Jy,clipping_planes_vertex:Zy,color_fragment:Qy,color_pars_fragment:eS,color_pars_vertex:tS,color_vertex:nS,common:iS,cube_uv_reflection_fragment:rS,defaultnormal_vertex:sS,displacementmap_pars_vertex:oS,displacementmap_vertex:aS,emissivemap_fragment:lS,emissivemap_pars_fragment:cS,colorspace_fragment:uS,colorspace_pars_fragment:dS,envmap_fragment:hS,envmap_common_pars_fragment:fS,envmap_pars_fragment:pS,envmap_pars_vertex:mS,envmap_physical_pars_fragment:AS,envmap_vertex:gS,fog_vertex:vS,fog_pars_vertex:xS,fog_fragment:_S,fog_pars_fragment:yS,gradientmap_pars_fragment:SS,lightmap_pars_fragment:MS,lights_lambert_fragment:ES,lights_lambert_pars_fragment:wS,lights_pars_begin:TS,lights_toon_fragment:CS,lights_toon_pars_fragment:bS,lights_phong_fragment:RS,lights_phong_pars_fragment:PS,lights_physical_fragment:NS,lights_physical_pars_fragment:LS,lights_fragment_begin:IS,lights_fragment_maps:DS,lights_fragment_end:kS,logdepthbuf_fragment:US,logdepthbuf_pars_fragment:FS,logdepthbuf_pars_vertex:OS,logdepthbuf_vertex:zS,map_fragment:BS,map_pars_fragment:HS,map_particle_fragment:VS,map_particle_pars_fragment:jS,metalnessmap_fragment:GS,metalnessmap_pars_fragment:WS,morphinstance_vertex:XS,morphcolor_vertex:qS,morphnormal_vertex:YS,morphtarget_pars_vertex:$S,morphtarget_vertex:KS,normal_fragment_begin:JS,normal_fragment_maps:ZS,normal_pars_fragment:QS,normal_pars_vertex:e1,normal_vertex:t1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:u1,dithering_fragment:d1,dithering_pars_fragment:h1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:v1,shadowmask_pars_fragment:x1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:S1,skinnormal_vertex:M1,specularmap_fragment:E1,specularmap_pars_fragment:w1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:C1,transmission_pars_fragment:b1,uv_pars_fragment:R1,uv_pars_vertex:P1,uv_vertex:N1,worldpos_vertex:L1,background_vert:I1,background_frag:D1,backgroundCube_vert:k1,backgroundCube_frag:U1,cube_vert:F1,cube_frag:O1,depth_vert:z1,depth_frag:B1,distanceRGBA_vert:H1,distanceRGBA_frag:V1,equirect_vert:j1,equirect_frag:G1,linedashed_vert:W1,linedashed_frag:X1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:$1,meshlambert_frag:K1,meshmatcap_vert:J1,meshmatcap_frag:Z1,meshnormal_vert:Q1,meshnormal_frag:eM,meshphong_vert:tM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:rM,meshtoon_vert:sM,meshtoon_frag:oM,points_vert:aM,points_frag:lM,shadow_vert:cM,shadow_frag:uM,sprite_vert:dM,sprite_frag:hM},Xe={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Pt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Wn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Wn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Wn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Pt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Wn([Xe.points,Xe.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Wn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Wn([Xe.common,Xe.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Wn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Wn([Xe.sprite,Xe.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Wn([Xe.common,Xe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Wn([Xe.lights,Xe.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const uc={r:0,b:0,g:0},Es=new tr,fM=new Wt;function pM(s,e,t,r,o,l,u){const d=new Pt(0);let h=l===!0?0:1,m,g,v=null,y=0,E=null;function M(U){let b=U.isScene===!0?U.background:null;return b&&b.isTexture&&(b=(U.backgroundBlurriness>0?t:e).get(b)),b}function w(U){let b=!1;const A=M(U);A===null?S(d,h):A&&A.isColor&&(S(A,1),b=!0);const V=s.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,u):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(U,b){const A=M(b);A&&(A.isCubeTexture||A.mapping===Fc)?(g===void 0&&(g=new mt(new tn(1,1,1),new br({name:"BackgroundCubeMaterial",uniforms:zo(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(V,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Es.copy(b.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.material.uniforms.envMap.value=A,g.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Es)),g.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Vt,(v!==A||y!==A.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,v=A,y=A.version,E=s.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new mt(new es(2,2),new br({name:"BackgroundMaterial",uniforms:zo(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.toneMapped=Dt.getTransfer(A.colorSpace)!==Vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||y!==A.version||E!==s.toneMapping)&&(m.material.needsUpdate=!0,v=A,y=A.version,E=s.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function S(U,b){U.getRGB(uc,V0(s)),r.buffers.color.setClear(uc.r,uc.g,uc.b,b,u)}return{getClearColor:function(){return d},setClearColor:function(U,b=1){d.set(U),h=b,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,S(d,h)},render:w,addToRenderList:_}}function mM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,u=!1;function d(P,B,Z,k,j){let te=!1;const ie=v(k,Z,B);l!==ie&&(l=ie,m(l.object)),te=E(P,k,Z,j),te&&M(P,k,Z,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(te||u)&&(u=!1,A(P,B,Z,k),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function h(){return s.createVertexArray()}function m(P){return s.bindVertexArray(P)}function g(P){return s.deleteVertexArray(P)}function v(P,B,Z){const k=Z.wireframe===!0;let j=r[P.id];j===void 0&&(j={},r[P.id]=j);let te=j[B.id];te===void 0&&(te={},j[B.id]=te);let ie=te[k];return ie===void 0&&(ie=y(h()),te[k]=ie),ie}function y(P){const B=[],Z=[],k=[];for(let j=0;j<t;j++)B[j]=0,Z[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:k,object:P,attributes:{},index:null}}function E(P,B,Z,k){const j=l.attributes,te=B.attributes;let ie=0;const le=Z.getAttributes();for(const W in le)if(le[W].location>=0){const ce=j[W];let z=te[W];if(z===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),ce===void 0||ce.attribute!==z||z&&ce.data!==z.data)return!0;ie++}return l.attributesNum!==ie||l.index!==k}function M(P,B,Z,k){const j={},te=B.attributes;let ie=0;const le=Z.getAttributes();for(const W in le)if(le[W].location>=0){let ce=te[W];ce===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ce=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ce=P.instanceColor));const z={};z.attribute=ce,ce&&ce.data&&(z.data=ce.data),j[W]=z,ie++}l.attributes=j,l.attributesNum=ie,l.index=k}function w(){const P=l.newAttributes;for(let B=0,Z=P.length;B<Z;B++)P[B]=0}function _(P){S(P,0)}function S(P,B){const Z=l.newAttributes,k=l.enabledAttributes,j=l.attributeDivisors;Z[P]=1,k[P]===0&&(s.enableVertexAttribArray(P),k[P]=1),j[P]!==B&&(s.vertexAttribDivisor(P,B),j[P]=B)}function U(){const P=l.newAttributes,B=l.enabledAttributes;for(let Z=0,k=B.length;Z<k;Z++)B[Z]!==P[Z]&&(s.disableVertexAttribArray(Z),B[Z]=0)}function b(P,B,Z,k,j,te,ie){ie===!0?s.vertexAttribIPointer(P,B,Z,j,te):s.vertexAttribPointer(P,B,Z,k,j,te)}function A(P,B,Z,k){w();const j=k.attributes,te=Z.getAttributes(),ie=B.defaultAttributeValues;for(const le in te){const W=te[le];if(W.location>=0){let de=j[le];if(de===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),de!==void 0){const ce=de.normalized,z=de.itemSize,re=e.get(de);if(re===void 0)continue;const Be=re.buffer,ee=re.type,he=re.bytesPerElement,ye=ee===s.INT||ee===s.UNSIGNED_INT||de.gpuType===of;if(de.isInterleavedBufferAttribute){const ge=de.data,Le=ge.stride,He=de.offset;if(ge.isInstancedInterleavedBuffer){for(let ve=0;ve<W.locationSize;ve++)S(W.location+ve,ge.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ve=0;ve<W.locationSize;ve++)_(W.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ve=0;ve<W.locationSize;ve++)b(W.location+ve,z/W.locationSize,ee,ce,Le*he,(He+z/W.locationSize*ve)*he,ye)}else{if(de.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)S(W.location+ge,de.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ge=0;ge<W.locationSize;ge++)_(W.location+ge);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ge=0;ge<W.locationSize;ge++)b(W.location+ge,z/W.locationSize,ee,ce,z*he,z/W.locationSize*ge*he,ye)}}else if(ie!==void 0){const ce=ie[le];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(W.location,ce);break;case 3:s.vertexAttrib3fv(W.location,ce);break;case 4:s.vertexAttrib4fv(W.location,ce);break;default:s.vertexAttrib1fv(W.location,ce)}}}}U()}function V(){H();for(const P in r){const B=r[P];for(const Z in B){const k=B[Z];for(const j in k)g(k[j].object),delete k[j];delete B[Z]}delete r[P]}}function C(P){if(r[P.id]===void 0)return;const B=r[P.id];for(const Z in B){const k=B[Z];for(const j in k)g(k[j].object),delete k[j];delete B[Z]}delete r[P.id]}function D(P){for(const B in r){const Z=r[B];if(Z[P.id]===void 0)continue;const k=Z[P.id];for(const j in k)g(k[j].object),delete k[j];delete Z[P.id]}}function H(){L(),u=!0,l!==o&&(l=o,m(l.object))}function L(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:L,dispose:V,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:_,disableUnusedAttributes:U}}function gM(s,e,t){let r;function o(m){r=m}function l(m,g){s.drawArrays(r,m,g),t.update(g,r,1)}function u(m,g,v){v!==0&&(s.drawArraysInstanced(r,m,g,v),t.update(g,r,v))}function d(m,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,g,0,v);let E=0;for(let M=0;M<v;M++)E+=g[M];t.update(E,r,1)}function h(m,g,v,y){if(v===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<m.length;M++)u(m[M],g[M],y[M]);else{E.multiDrawArraysInstancedWEBGL(r,m,0,g,0,y,0,v);let M=0;for(let w=0;w<v;w++)M+=g[w]*y[w];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function vM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(D){return!(D!==ji&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(D){const H=D===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Cr&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Er&&!H)}function h(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const g=h(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=M>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:E,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:_,maxAttributes:S,maxVertexUniforms:U,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:V,maxSamples:C}}function xM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Ts,d=new St,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const E=v.length!==0||y||r!==0||o;return o=y,r=v.length,E},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,y){t=g(v,y,0)},this.setState=function(v,y,E){const M=v.clippingPlanes,w=v.clipIntersection,_=v.clipShadows,S=s.get(v);if(!o||M===null||M.length===0||l&&!_)l?g(null):m();else{const U=l?0:r,b=U*4;let A=S.clippingState||null;h.value=A,A=g(M,y,b,E);for(let V=0;V!==b;++V)A[V]=t[V];S.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,y,E,M){const w=v!==null?v.length:0;let _=null;if(w!==0){if(_=h.value,M!==!0||_===null){const S=E+w*4,U=y.matrixWorldInverse;d.getNormalMatrix(U),(_===null||_.length<S)&&(_=new Float32Array(S));for(let b=0,A=E;b!==w;++b,A+=4)u.copy(v[b]).applyMatrix4(U,d),u.normal.toArray(_,A),_[A+3]=u.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,_}}function _M(s){let e=new WeakMap;function t(u,d){return d===vh?u.mapping=ko:d===xh&&(u.mapping=Uo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===vh||d===xh)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const m=new Py(h.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",o),t(m.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class X0 extends j0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ro=4,xg=[.125,.215,.35,.446,.526,.582],Rs=20,qd=new X0,_g=new Pt;let Yd=null,$d=0,Kd=0,Jd=!1;const As=(1+Math.sqrt(5))/2,Eo=1/As,yg=[new X(-As,Eo,0),new X(As,Eo,0),new X(-Eo,0,As),new X(Eo,0,As),new X(0,As,-Eo),new X(0,As,Eo),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Sg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Yd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yd,$d,Kd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ko||e.mapping===Uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yd=this._renderer.getRenderTarget(),$d=this._renderer.getActiveCubeFace(),Kd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:er,minFilter:er,generateMipmaps:!1,type:Ga,format:ji,colorSpace:Bo,depthBuffer:!1},o=Mg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mg(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yM(l)),this._blurMaterial=SM(l,e,t)}return o}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,qd)}_sceneToCubeUV(e,t,r,o){const d=new si(90,1,t,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(_g),g.toneMapping=ns,g.autoClear=!1;const E=new bs({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),M=new mt(new tn,E);let w=!1;const _=e.background;_?_.isColor&&(E.color.copy(_),e.background=null,w=!0):(E.color.copy(_g),w=!0);for(let S=0;S<6;S++){const U=S%3;U===0?(d.up.set(0,h[S],0),d.lookAt(m[S],0,0)):U===1?(d.up.set(0,0,h[S]),d.lookAt(0,m[S],0)):(d.up.set(0,h[S],0),d.lookAt(0,0,m[S]));const b=this._cubeSize;dc(o,U*b,S>2?b:0,b,b),g.setRenderTarget(o),w&&g.render(M,d),g.render(e,d)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=y,g.autoClear=v,e.background=_}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ko||e.mapping===Uo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new mt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;dc(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,qd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=yg[(o-l-1)%yg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new mt(this._lodPlanes[o],m),y=m.uniforms,E=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*Rs-1),w=l/M,_=isFinite(l)?1+Math.floor(g*w):Rs;_>Rs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Rs}`);const S=[];let U=0;for(let D=0;D<Rs;++D){const H=D/w,L=Math.exp(-H*H/2);S.push(L),D===0?U+=L:D<_&&(U+=2*L)}for(let D=0;D<S.length;D++)S[D]=S[D]/U;y.envMap.value=e.texture,y.samples.value=_,y.weights.value=S,y.latitudinal.value=u==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:b}=this;y.dTheta.value=M,y.mipInt.value=b-r;const A=this._sizeLods[o],V=3*A*(o>b-Ro?o-b+Ro:0),C=4*(this._cubeSize-A);dc(t,V,C,3*A,2*A),h.setRenderTarget(t),h.render(v,qd)}}function yM(s){const e=[],t=[],r=[];let o=s;const l=s-Ro+1+xg.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>s-Ro?h=xg[u-s+Ro-1]:u===0&&(h=0),r.push(h);const m=1/(d-2),g=-m,v=1+m,y=[g,g,v,g,v,v,g,g,v,v,g,v],E=6,M=6,w=3,_=2,S=1,U=new Float32Array(w*M*E),b=new Float32Array(_*M*E),A=new Float32Array(S*M*E);for(let C=0;C<E;C++){const D=C%3*2/3-1,H=C>2?0:-1,L=[D,H,0,D+2/3,H,0,D+2/3,H+1,0,D,H,0,D+2/3,H+1,0,D,H+1,0];U.set(L,w*M*C),b.set(y,_*M*C);const P=[C,C,C,C,C,C];A.set(P,S*M*C)}const V=new $n;V.setAttribute("position",new Ri(U,w)),V.setAttribute("uv",new Ri(b,_)),V.setAttribute("faceIndex",new Ri(A,S)),e.push(V),o>Ro&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Mg(s,e,t){const r=new Is(s,e,t);return r.texture.mapping=Fc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function dc(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function SM(s,e,t){const r=new Float32Array(Rs),o=new X(0,1,0);return new br({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:mf(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Eg(){return new br({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function wg(){return new br({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function MM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===vh||h===xh,g=h===ko||h===Uo;if(m||g){let v=e.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new Sg(s)),v=m?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const E=d.image;return m&&E&&E.height>0||g&&E&&o(E)?(t===null&&(t=new Sg(s)),v=m?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function o(d){let h=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function EM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Na("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function wM(s,e,t,r){const o={},l=new WeakMap;function u(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const M in y.attributes)e.remove(y.attributes[M]);for(const M in y.morphAttributes){const w=y.morphAttributes[M];for(let _=0,S=w.length;_<S;_++)e.remove(w[_])}y.removeEventListener("dispose",u),delete o[y.id];const E=l.get(y);E&&(e.remove(E),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(v,y){return o[y.id]===!0||(y.addEventListener("dispose",u),o[y.id]=!0,t.memory.geometries++),y}function h(v){const y=v.attributes;for(const M in y)e.update(y[M],s.ARRAY_BUFFER);const E=v.morphAttributes;for(const M in E){const w=E[M];for(let _=0,S=w.length;_<S;_++)e.update(w[_],s.ARRAY_BUFFER)}}function m(v){const y=[],E=v.index,M=v.attributes.position;let w=0;if(E!==null){const U=E.array;w=E.version;for(let b=0,A=U.length;b<A;b+=3){const V=U[b+0],C=U[b+1],D=U[b+2];y.push(V,C,C,D,D,V)}}else if(M!==void 0){const U=M.array;w=M.version;for(let b=0,A=U.length/3-1;b<A;b+=3){const V=b+0,C=b+1,D=b+2;y.push(V,C,C,D,D,V)}}else return;const _=new(U0(y)?H0:B0)(y,1);_.version=w;const S=l.get(v);S&&e.remove(S),l.set(v,_)}function g(v){const y=l.get(v);if(y){const E=v.index;E!==null&&y.version<E.version&&m(v)}else m(v);return l.get(v)}return{get:d,update:h,getWireframeAttribute:g}}function TM(s,e,t){let r;function o(y){r=y}let l,u;function d(y){l=y.type,u=y.bytesPerElement}function h(y,E){s.drawElements(r,E,l,y*u),t.update(E,r,1)}function m(y,E,M){M!==0&&(s.drawElementsInstanced(r,E,l,y*u,M),t.update(E,r,M))}function g(y,E,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,l,y,0,M);let _=0;for(let S=0;S<M;S++)_+=E[S];t.update(_,r,1)}function v(y,E,M,w){if(M===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let S=0;S<y.length;S++)m(y[S]/u,E[S],w[S]);else{_.multiDrawElementsInstancedWEBGL(r,E,0,l,y,0,w,0,M);let S=0;for(let U=0;U<M;U++)S+=E[U]*w[U];t.update(S,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function AM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function CM(s,e,t){const r=new WeakMap,o=new Gt;function l(u,d,h){const m=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let y=r.get(d);if(y===void 0||y.count!==v){let P=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",P)};var E=P;y!==void 0&&y.texture.dispose();const M=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,_=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],b=d.morphAttributes.color||[];let A=0;M===!0&&(A=1),w===!0&&(A=2),_===!0&&(A=3);let V=d.attributes.position.count*A,C=1;V>e.maxTextureSize&&(C=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const D=new Float32Array(V*C*4*v),H=new O0(D,V,C,v);H.type=Er,H.needsUpdate=!0;const L=A*4;for(let B=0;B<v;B++){const Z=S[B],k=U[B],j=b[B],te=V*C*4*B;for(let ie=0;ie<Z.count;ie++){const le=ie*L;M===!0&&(o.fromBufferAttribute(Z,ie),D[te+le+0]=o.x,D[te+le+1]=o.y,D[te+le+2]=o.z,D[te+le+3]=0),w===!0&&(o.fromBufferAttribute(k,ie),D[te+le+4]=o.x,D[te+le+5]=o.y,D[te+le+6]=o.z,D[te+le+7]=0),_===!0&&(o.fromBufferAttribute(j,ie),D[te+le+8]=o.x,D[te+le+9]=o.y,D[te+le+10]=o.z,D[te+le+11]=j.itemSize===4?o.w:1)}}y={count:v,texture:H,size:new Ue(V,C)},r.set(d,y),d.addEventListener("dispose",P)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let _=0;_<m.length;_++)M+=m[_];const w=d.morphTargetsRelative?1:1-M;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function bM(s,e,t,r){let o=new WeakMap;function l(h){const m=r.render.frame,g=h.geometry,v=e.get(h,g);if(o.get(v)!==m&&(e.update(v),o.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,m))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return v}function u(){o=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class q0 extends Yn{constructor(e,t,r,o,l,u,d,h,m,g=Lo){if(g!==Lo&&g!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Lo&&(r=Ls),r===void 0&&g===Oo&&(r=Fo),super(null,o,l,u,d,h,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Gi,this.minFilter=h!==void 0?h:Gi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Y0=new Yn,Tg=new q0(1,1),$0=new O0,K0=new py,J0=new G0,Ag=[],Cg=[],bg=new Float32Array(16),Rg=new Float32Array(9),Pg=new Float32Array(4);function Vo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Ag[o];if(l===void 0&&(l=new Float32Array(o),Ag[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function _n(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function yn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Bc(s,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function RM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function PM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2fv(this.addr,e),yn(t,e)}}function NM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;s.uniform3fv(this.addr,e),yn(t,e)}}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4fv(this.addr,e),yn(t,e)}}function IM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(_n(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,r))return;Pg.set(r),s.uniformMatrix2fv(this.addr,!1,Pg),yn(t,r)}}function DM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(_n(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,r))return;Rg.set(r),s.uniformMatrix3fv(this.addr,!1,Rg),yn(t,r)}}function kM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(_n(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,r))return;bg.set(r),s.uniformMatrix4fv(this.addr,!1,bg),yn(t,r)}}function UM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function FM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2iv(this.addr,e),yn(t,e)}}function OM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3iv(this.addr,e),yn(t,e)}}function zM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4iv(this.addr,e),yn(t,e)}}function BM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function HM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2uiv(this.addr,e),yn(t,e)}}function VM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3uiv(this.addr,e),yn(t,e)}}function jM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4uiv(this.addr,e),yn(t,e)}}function GM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Tg.compareFunction=k0,l=Tg):l=Y0,t.setTexture2D(e||l,o)}function WM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||K0,o)}function XM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||J0,o)}function qM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||$0,o)}function YM(s){switch(s){case 5126:return RM;case 35664:return PM;case 35665:return NM;case 35666:return LM;case 35674:return IM;case 35675:return DM;case 35676:return kM;case 5124:case 35670:return UM;case 35667:case 35671:return FM;case 35668:case 35672:return OM;case 35669:case 35673:return zM;case 5125:return BM;case 36294:return HM;case 36295:return VM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}function $M(s,e){s.uniform1fv(this.addr,e)}function KM(s,e){const t=Vo(e,this.size,2);s.uniform2fv(this.addr,t)}function JM(s,e){const t=Vo(e,this.size,3);s.uniform3fv(this.addr,t)}function ZM(s,e){const t=Vo(e,this.size,4);s.uniform4fv(this.addr,t)}function QM(s,e){const t=Vo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function eE(s,e){const t=Vo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tE(s,e){const t=Vo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nE(s,e){s.uniform1iv(this.addr,e)}function iE(s,e){s.uniform2iv(this.addr,e)}function rE(s,e){s.uniform3iv(this.addr,e)}function sE(s,e){s.uniform4iv(this.addr,e)}function oE(s,e){s.uniform1uiv(this.addr,e)}function aE(s,e){s.uniform2uiv(this.addr,e)}function lE(s,e){s.uniform3uiv(this.addr,e)}function cE(s,e){s.uniform4uiv(this.addr,e)}function uE(s,e,t){const r=this.cache,o=e.length,l=Bc(t,o);_n(r,l)||(s.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Y0,l[u])}function dE(s,e,t){const r=this.cache,o=e.length,l=Bc(t,o);_n(r,l)||(s.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||K0,l[u])}function hE(s,e,t){const r=this.cache,o=e.length,l=Bc(t,o);_n(r,l)||(s.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||J0,l[u])}function fE(s,e,t){const r=this.cache,o=e.length,l=Bc(t,o);_n(r,l)||(s.uniform1iv(this.addr,l),yn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||$0,l[u])}function pE(s){switch(s){case 5126:return $M;case 35664:return KM;case 35665:return JM;case 35666:return ZM;case 35674:return QM;case 35675:return eE;case 35676:return tE;case 5124:case 35670:return nE;case 35667:case 35671:return iE;case 35668:case 35672:return rE;case 35669:case 35673:return sE;case 5125:return oE;case 36294:return aE;case 36295:return lE;case 36296:return cE;case 35678:case 36198:case 36298:case 36306:case 35682:return uE;case 35679:case 36299:case 36307:return dE;case 35680:case 36300:case 36308:case 36293:return hE;case 36289:case 36303:case 36311:case 36292:return fE}}class mE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}}class gE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pE(t.type)}}class vE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Zd=/(\w+)(\])?(\[|\.)?/g;function Ng(s,e){s.seq.push(e),s.map[e.id]=e}function xE(s,e,t){const r=s.name,o=r.length;for(Zd.lastIndex=0;;){const l=Zd.exec(r),u=Zd.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&u+2===o){Ng(t,m===void 0?new mE(d,s,e):new gE(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new vE(d),Ng(t,v)),t=v}}}class bc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);xE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Lg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const _E=37297;let yE=0;function SE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Ig=new St;function ME(s){Dt._getMatrix(Ig,Dt.workingColorSpace,s);const e=`mat3( ${Ig.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(s)){case Oc:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+SE(s.getShaderSource(e),u)}else return o}function EE(s,e){const t=ME(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wE(s,e){let t;switch(e){case V_:t="Linear";break;case j_:t="Reinhard";break;case G_:t="Cineon";break;case M0:t="ACESFilmic";break;case X_:t="AgX";break;case q_:t="Neutral";break;case W_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hc=new X;function TE(){Dt.getLuminanceCoefficients(hc);const s=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function CE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function bE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function La(s){return s!==""}function kg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ug(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(s){return s.replace(RE,NE)}const PE=new Map;function NE(s,e){let t=wt[e];if(t===void 0){const r=PE.get(e);if(r!==void 0)t=wt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}const LE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fg(s){return s.replace(LE,IE)}function IE(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Og(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function DE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===y0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sr&&(e="SHADOWMAP_TYPE_VSM"),e}function kE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ko:case Uo:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function UE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Uo:e="ENVMAP_MODE_REFRACTION";break}return e}function FE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case S0:e="ENVMAP_BLENDING_MULTIPLY";break;case B_:e="ENVMAP_BLENDING_MIX";break;case H_:e="ENVMAP_BLENDING_ADD";break}return e}function OE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function zE(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=DE(t),m=kE(t),g=UE(t),v=FE(t),y=OE(t),E=AE(t),M=CE(l),w=o.createProgram();let _,S,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(La).join(`
`),_.length>0&&(_+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(La).join(`
`),S.length>0&&(S+=`
`)):(_=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),S=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?wt.tonemapping_pars_fragment:"",t.toneMapping!==ns?wE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,EE("linearToOutputTexel",t.outputColorSpace),TE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),u=Yh(u),u=kg(u,t),u=Ug(u,t),d=Yh(d),d=kg(d,t),d=Ug(d,t),u=Fg(u),d=Fg(d),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,_=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,S=["#define varying in",t.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const b=U+_+u,A=U+S+d,V=Lg(o,o.VERTEX_SHADER,b),C=Lg(o,o.FRAGMENT_SHADER,A);o.attachShader(w,V),o.attachShader(w,C),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function D(B){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(w).trim(),k=o.getShaderInfoLog(V).trim(),j=o.getShaderInfoLog(C).trim();let te=!0,ie=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,V,C);else{const le=Dg(o,V,"vertex"),W=Dg(o,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+le+`
`+W)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(k===""||j==="")&&(ie=!1);ie&&(B.diagnostics={runnable:te,programLog:Z,vertexShader:{log:k,prefix:_},fragmentShader:{log:j,prefix:S}})}o.deleteShader(V),o.deleteShader(C),H=new bc(o,w),L=bE(o,w)}let H;this.getUniforms=function(){return H===void 0&&D(this),H};let L;this.getAttributes=function(){return L===void 0&&D(this),L};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=o.getProgramParameter(w,_E)),P},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=V,this.fragmentShader=C,this}let BE=0;class HE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new VE(e),t.set(e,r)),r}}class VE{constructor(e){this.id=BE++,this.code=e,this.usedTimes=0}}function jE(s,e,t,r,o,l,u){const d=new ff,h=new HE,m=new Set,g=[],v=o.logarithmicDepthBuffer,y=o.vertexTextures;let E=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(L){return m.add(L),L===0?"uv":`uv${L}`}function _(L,P,B,Z,k){const j=Z.fog,te=k.geometry,ie=L.isMeshStandardMaterial?Z.environment:null,le=(L.isMeshStandardMaterial?t:e).get(L.envMap||ie),W=le&&le.mapping===Fc?le.image.height:null,de=M[L.type];L.precision!==null&&(E=o.getMaxPrecision(L.precision),E!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",E,"instead."));const ce=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,z=ce!==void 0?ce.length:0;let re=0;te.morphAttributes.position!==void 0&&(re=1),te.morphAttributes.normal!==void 0&&(re=2),te.morphAttributes.color!==void 0&&(re=3);let Be,ee,he,ye;if(de){const yt=Zi[de];Be=yt.vertexShader,ee=yt.fragmentShader}else Be=L.vertexShader,ee=L.fragmentShader,h.update(L),he=h.getVertexShaderID(L),ye=h.getFragmentShaderID(L);const ge=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,ve=k.isBatchedMesh===!0,De=!!L.map,fe=!!L.matcap,Se=!!le,F=!!L.aoMap,Ve=!!L.lightMap,Te=!!L.bumpMap,ke=!!L.normalMap,Me=!!L.displacementMap,at=!!L.emissiveMap,Ge=!!L.metalnessMap,I=!!L.roughnessMap,R=L.anisotropy>0,Q=L.clearcoat>0,me=L.dispersion>0,_e=L.iridescence>0,pe=L.sheen>0,Je=L.transmission>0,Fe=R&&!!L.anisotropyMap,Oe=Q&&!!L.clearcoatMap,xt=Q&&!!L.clearcoatNormalMap,Ce=Q&&!!L.clearcoatRoughnessMap,Ke=_e&&!!L.iridescenceMap,ot=_e&&!!L.iridescenceThicknessMap,lt=pe&&!!L.sheenColorMap,Ye=pe&&!!L.sheenRoughnessMap,_t=!!L.specularMap,gt=!!L.specularColorMap,Lt=!!L.specularIntensityMap,Y=Je&&!!L.transmissionMap,ze=Je&&!!L.thicknessMap,ue=!!L.gradientMap,xe=!!L.alphaMap,We=L.alphaTest>0,qe=!!L.alphaHash,ht=!!L.extensions;let kt=ns;L.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(kt=s.toneMapping);const Zt={shaderID:de,shaderType:L.type,shaderName:L.name,vertexShader:Be,fragmentShader:ee,defines:L.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:E,batching:ve,batchingColor:ve&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ge===null?s.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Bo,alphaToCoverage:!!L.alphaToCoverage,map:De,matcap:fe,envMap:Se,envMapMode:Se&&le.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Ve,bumpMap:Te,normalMap:ke,displacementMap:y&&Me,emissiveMap:at,normalMapObjectSpace:ke&&L.normalMapType===J_,normalMapTangentSpace:ke&&L.normalMapType===D0,metalnessMap:Ge,roughnessMap:I,anisotropy:R,anisotropyMap:Fe,clearcoat:Q,clearcoatMap:Oe,clearcoatNormalMap:xt,clearcoatRoughnessMap:Ce,dispersion:me,iridescence:_e,iridescenceMap:Ke,iridescenceThicknessMap:ot,sheen:pe,sheenColorMap:lt,sheenRoughnessMap:Ye,specularMap:_t,specularColorMap:gt,specularIntensityMap:Lt,transmission:Je,transmissionMap:Y,thicknessMap:ze,gradientMap:ue,opaque:L.transparent===!1&&L.blending===No&&L.alphaToCoverage===!1,alphaMap:xe,alphaTest:We,alphaHash:qe,combine:L.combine,mapUv:De&&w(L.map.channel),aoMapUv:F&&w(L.aoMap.channel),lightMapUv:Ve&&w(L.lightMap.channel),bumpMapUv:Te&&w(L.bumpMap.channel),normalMapUv:ke&&w(L.normalMap.channel),displacementMapUv:Me&&w(L.displacementMap.channel),emissiveMapUv:at&&w(L.emissiveMap.channel),metalnessMapUv:Ge&&w(L.metalnessMap.channel),roughnessMapUv:I&&w(L.roughnessMap.channel),anisotropyMapUv:Fe&&w(L.anisotropyMap.channel),clearcoatMapUv:Oe&&w(L.clearcoatMap.channel),clearcoatNormalMapUv:xt&&w(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&w(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&w(L.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&w(L.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&w(L.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&w(L.sheenRoughnessMap.channel),specularMapUv:_t&&w(L.specularMap.channel),specularColorMapUv:gt&&w(L.specularColorMap.channel),specularIntensityMapUv:Lt&&w(L.specularIntensityMap.channel),transmissionMapUv:Y&&w(L.transmissionMap.channel),thicknessMapUv:ze&&w(L.thicknessMap.channel),alphaMapUv:xe&&w(L.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ke||R),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!te.attributes.uv&&(De||xe),fog:!!j,useFog:L.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Le,skinning:k.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:re,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:L.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:De&&L.map.isVideoTexture===!0&&Dt.getTransfer(L.map.colorSpace)===Vt,decodeVideoTextureEmissive:at&&L.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(L.emissiveMap.colorSpace)===Vt,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Ci,flipSided:L.side===qn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ht&&L.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&L.extensions.multiDraw===!0||ve)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return Zt.vertexUv1s=m.has(1),Zt.vertexUv2s=m.has(2),Zt.vertexUv3s=m.has(3),m.clear(),Zt}function S(L){const P=[];if(L.shaderID?P.push(L.shaderID):(P.push(L.customVertexShaderID),P.push(L.customFragmentShaderID)),L.defines!==void 0)for(const B in L.defines)P.push(B),P.push(L.defines[B]);return L.isRawShaderMaterial===!1&&(U(P,L),b(P,L),P.push(s.outputColorSpace)),P.push(L.customProgramCacheKey),P.join()}function U(L,P){L.push(P.precision),L.push(P.outputColorSpace),L.push(P.envMapMode),L.push(P.envMapCubeUVHeight),L.push(P.mapUv),L.push(P.alphaMapUv),L.push(P.lightMapUv),L.push(P.aoMapUv),L.push(P.bumpMapUv),L.push(P.normalMapUv),L.push(P.displacementMapUv),L.push(P.emissiveMapUv),L.push(P.metalnessMapUv),L.push(P.roughnessMapUv),L.push(P.anisotropyMapUv),L.push(P.clearcoatMapUv),L.push(P.clearcoatNormalMapUv),L.push(P.clearcoatRoughnessMapUv),L.push(P.iridescenceMapUv),L.push(P.iridescenceThicknessMapUv),L.push(P.sheenColorMapUv),L.push(P.sheenRoughnessMapUv),L.push(P.specularMapUv),L.push(P.specularColorMapUv),L.push(P.specularIntensityMapUv),L.push(P.transmissionMapUv),L.push(P.thicknessMapUv),L.push(P.combine),L.push(P.fogExp2),L.push(P.sizeAttenuation),L.push(P.morphTargetsCount),L.push(P.morphAttributeCount),L.push(P.numDirLights),L.push(P.numPointLights),L.push(P.numSpotLights),L.push(P.numSpotLightMaps),L.push(P.numHemiLights),L.push(P.numRectAreaLights),L.push(P.numDirLightShadows),L.push(P.numPointLightShadows),L.push(P.numSpotLightShadows),L.push(P.numSpotLightShadowsWithMaps),L.push(P.numLightProbes),L.push(P.shadowMapType),L.push(P.toneMapping),L.push(P.numClippingPlanes),L.push(P.numClipIntersection),L.push(P.depthPacking)}function b(L,P){d.disableAll(),P.supportsVertexTextures&&d.enable(0),P.instancing&&d.enable(1),P.instancingColor&&d.enable(2),P.instancingMorph&&d.enable(3),P.matcap&&d.enable(4),P.envMap&&d.enable(5),P.normalMapObjectSpace&&d.enable(6),P.normalMapTangentSpace&&d.enable(7),P.clearcoat&&d.enable(8),P.iridescence&&d.enable(9),P.alphaTest&&d.enable(10),P.vertexColors&&d.enable(11),P.vertexAlphas&&d.enable(12),P.vertexUv1s&&d.enable(13),P.vertexUv2s&&d.enable(14),P.vertexUv3s&&d.enable(15),P.vertexTangents&&d.enable(16),P.anisotropy&&d.enable(17),P.alphaHash&&d.enable(18),P.batching&&d.enable(19),P.dispersion&&d.enable(20),P.batchingColor&&d.enable(21),L.push(d.mask),d.disableAll(),P.fog&&d.enable(0),P.useFog&&d.enable(1),P.flatShading&&d.enable(2),P.logarithmicDepthBuffer&&d.enable(3),P.reverseDepthBuffer&&d.enable(4),P.skinning&&d.enable(5),P.morphTargets&&d.enable(6),P.morphNormals&&d.enable(7),P.morphColors&&d.enable(8),P.premultipliedAlpha&&d.enable(9),P.shadowMapEnabled&&d.enable(10),P.doubleSided&&d.enable(11),P.flipSided&&d.enable(12),P.useDepthPacking&&d.enable(13),P.dithering&&d.enable(14),P.transmission&&d.enable(15),P.sheen&&d.enable(16),P.opaque&&d.enable(17),P.pointsUvs&&d.enable(18),P.decodeVideoTexture&&d.enable(19),P.decodeVideoTextureEmissive&&d.enable(20),P.alphaToCoverage&&d.enable(21),L.push(d.mask)}function A(L){const P=M[L.type];let B;if(P){const Z=Zi[P];B=Ay.clone(Z.uniforms)}else B=L.uniforms;return B}function V(L,P){let B;for(let Z=0,k=g.length;Z<k;Z++){const j=g[Z];if(j.cacheKey===P){B=j,++B.usedTimes;break}}return B===void 0&&(B=new zE(s,P,L,l),g.push(B)),B}function C(L){if(--L.usedTimes===0){const P=g.indexOf(L);g[P]=g[g.length-1],g.pop(),L.destroy()}}function D(L){h.remove(L)}function H(){h.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:A,acquireProgram:V,releaseProgram:C,releaseShaderCache:D,programs:g,dispose:H}}function GE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function WE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v,y,E,M,w,_){let S=s[e];return S===void 0?(S={id:v.id,object:v,geometry:y,material:E,groupOrder:M,renderOrder:v.renderOrder,z:w,group:_},s[e]=S):(S.id=v.id,S.object=v,S.geometry=y,S.material=E,S.groupOrder=M,S.renderOrder=v.renderOrder,S.z=w,S.group=_),e++,S}function d(v,y,E,M,w,_){const S=u(v,y,E,M,w,_);E.transmission>0?r.push(S):E.transparent===!0?o.push(S):t.push(S)}function h(v,y,E,M,w,_){const S=u(v,y,E,M,w,_);E.transmission>0?r.unshift(S):E.transparent===!0?o.unshift(S):t.unshift(S)}function m(v,y){t.length>1&&t.sort(v||WE),r.length>1&&r.sort(y||zg),o.length>1&&o.sort(y||zg)}function g(){for(let v=e,y=s.length;v<y;v++){const E=s[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:g,sort:m}}function XE(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Bg,s.set(r,[u])):o>=l.length?(u=new Bg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function qE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Pt};break;case"SpotLight":t={position:new X,direction:new X,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function YE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $E=0;function KE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function JE(s){const e=new qE,t=YE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new X);const o=new X,l=new Wt,u=new Wt;function d(m){let g=0,v=0,y=0;for(let L=0;L<9;L++)r.probe[L].set(0,0,0);let E=0,M=0,w=0,_=0,S=0,U=0,b=0,A=0,V=0,C=0,D=0;m.sort(KE);for(let L=0,P=m.length;L<P;L++){const B=m[L],Z=B.color,k=B.intensity,j=B.distance,te=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)g+=Z.r*k,v+=Z.g*k,y+=Z.b*k;else if(B.isLightProbe){for(let ie=0;ie<9;ie++)r.probe[ie].addScaledVector(B.sh.coefficients[ie],k);D++}else if(B.isDirectionalLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const le=B.shadow,W=t.get(B);W.shadowIntensity=le.intensity,W.shadowBias=le.bias,W.shadowNormalBias=le.normalBias,W.shadowRadius=le.radius,W.shadowMapSize=le.mapSize,r.directionalShadow[E]=W,r.directionalShadowMap[E]=te,r.directionalShadowMatrix[E]=B.shadow.matrix,U++}r.directional[E]=ie,E++}else if(B.isSpotLight){const ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(Z).multiplyScalar(k),ie.distance=j,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,r.spot[w]=ie;const le=B.shadow;if(B.map&&(r.spotLightMap[V]=B.map,V++,le.updateMatrices(B),B.castShadow&&C++),r.spotLightMatrix[w]=le.matrix,B.castShadow){const W=t.get(B);W.shadowIntensity=le.intensity,W.shadowBias=le.bias,W.shadowNormalBias=le.normalBias,W.shadowRadius=le.radius,W.shadowMapSize=le.mapSize,r.spotShadow[w]=W,r.spotShadowMap[w]=te,A++}w++}else if(B.isRectAreaLight){const ie=e.get(B);ie.color.copy(Z).multiplyScalar(k),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),r.rectArea[_]=ie,_++}else if(B.isPointLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){const le=B.shadow,W=t.get(B);W.shadowIntensity=le.intensity,W.shadowBias=le.bias,W.shadowNormalBias=le.normalBias,W.shadowRadius=le.radius,W.shadowMapSize=le.mapSize,W.shadowCameraNear=le.camera.near,W.shadowCameraFar=le.camera.far,r.pointShadow[M]=W,r.pointShadowMap[M]=te,r.pointShadowMatrix[M]=B.shadow.matrix,b++}r.point[M]=ie,M++}else if(B.isHemisphereLight){const ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar(k),ie.groundColor.copy(B.groundColor).multiplyScalar(k),r.hemi[S]=ie,S++}}_>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xe.LTC_FLOAT_1,r.rectAreaLTC2=Xe.LTC_FLOAT_2):(r.rectAreaLTC1=Xe.LTC_HALF_1,r.rectAreaLTC2=Xe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=y;const H=r.hash;(H.directionalLength!==E||H.pointLength!==M||H.spotLength!==w||H.rectAreaLength!==_||H.hemiLength!==S||H.numDirectionalShadows!==U||H.numPointShadows!==b||H.numSpotShadows!==A||H.numSpotMaps!==V||H.numLightProbes!==D)&&(r.directional.length=E,r.spot.length=w,r.rectArea.length=_,r.point.length=M,r.hemi.length=S,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=b,r.pointShadowMap.length=b,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=b,r.spotLightMatrix.length=A+V-C,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=D,H.directionalLength=E,H.pointLength=M,H.spotLength=w,H.rectAreaLength=_,H.hemiLength=S,H.numDirectionalShadows=U,H.numPointShadows=b,H.numSpotShadows=A,H.numSpotMaps=V,H.numLightProbes=D,r.version=$E++)}function h(m,g){let v=0,y=0,E=0,M=0,w=0;const _=g.matrixWorldInverse;for(let S=0,U=m.length;S<U;S++){const b=m[S];if(b.isDirectionalLight){const A=r.directional[v];A.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(_),v++}else if(b.isSpotLight){const A=r.spot[E];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(_),E++}else if(b.isRectAreaLight){const A=r.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),u.identity(),l.copy(b.matrixWorld),l.premultiply(_),u.extractRotation(l),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),M++}else if(b.isPointLight){const A=r.point[y];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(_),y++}else if(b.isHemisphereLight){const A=r.hemi[w];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(_),w++}}}return{setup:d,setupView:h,state:r}}function Hg(s){const e=new JE(s),t=[],r=[];function o(g){m.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function h(g){e.setupView(t,g)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function ZE(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new Hg(s),e.set(o,[d])):l>=u.length?(d=new Hg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class QE extends ks{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ew extends ks{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const tw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nw=`uniform sampler2D shadow_pass;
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
}`;function iw(s,e,t){let r=new pf;const o=new Ue,l=new Ue,u=new Gt,d=new QE({depthPacking:K_}),h=new ew,m={},g=t.maxTextureSize,v={[is]:qn,[qn]:is,[Ci]:Ci},y=new br({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:tw,fragmentShader:nw}),E=y.clone();E.defines.HORIZONTAL_PASS=1;const M=new $n;M.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new mt(M,y),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_0;let S=this.type;this.render=function(C,D,H){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;const L=s.getRenderTarget(),P=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(ts),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const k=S!==Sr&&this.type===Sr,j=S===Sr&&this.type!==Sr;for(let te=0,ie=C.length;te<ie;te++){const le=C[te],W=le.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const de=W.getFrameExtents();if(o.multiply(de),l.copy(W.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/de.x),o.x=l.x*de.x,W.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/de.y),o.y=l.y*de.y,W.mapSize.y=l.y)),W.map===null||k===!0||j===!0){const z=this.type!==Sr?{minFilter:Gi,magFilter:Gi}:{};W.map!==null&&W.map.dispose(),W.map=new Is(o.x,o.y,z),W.map.texture.name=le.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const ce=W.getViewportCount();for(let z=0;z<ce;z++){const re=W.getViewport(z);u.set(l.x*re.x,l.y*re.y,l.x*re.z,l.y*re.w),Z.viewport(u),W.updateMatrices(le,z),r=W.getFrustum(),A(D,H,W.camera,le,this.type)}W.isPointLightShadow!==!0&&this.type===Sr&&U(W,H),W.needsUpdate=!1}S=this.type,_.needsUpdate=!1,s.setRenderTarget(L,P,B)};function U(C,D){const H=e.update(w);y.defines.VSM_SAMPLES!==C.blurSamples&&(y.defines.VSM_SAMPLES=C.blurSamples,E.defines.VSM_SAMPLES=C.blurSamples,y.needsUpdate=!0,E.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Is(o.x,o.y)),y.uniforms.shadow_pass.value=C.map.texture,y.uniforms.resolution.value=C.mapSize,y.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(D,null,H,y,w,null),E.uniforms.shadow_pass.value=C.mapPass.texture,E.uniforms.resolution.value=C.mapSize,E.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(D,null,H,E,w,null)}function b(C,D,H,L){let P=null;const B=H.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)P=B;else if(P=H.isPointLight===!0?h:d,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const Z=P.uuid,k=D.uuid;let j=m[Z];j===void 0&&(j={},m[Z]=j);let te=j[k];te===void 0&&(te=P.clone(),j[k]=te,D.addEventListener("dispose",V)),P=te}if(P.visible=D.visible,P.wireframe=D.wireframe,L===Sr?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:v[D.side],P.alphaMap=D.alphaMap,P.alphaTest=D.alphaTest,P.map=D.map,P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.displacementMap=D.displacementMap,P.displacementScale=D.displacementScale,P.displacementBias=D.displacementBias,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,H.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const Z=s.properties.get(P);Z.light=H}return P}function A(C,D,H,L,P){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===Sr)&&(!C.frustumCulled||r.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld);const k=e.update(C),j=C.material;if(Array.isArray(j)){const te=k.groups;for(let ie=0,le=te.length;ie<le;ie++){const W=te[ie],de=j[W.materialIndex];if(de&&de.visible){const ce=b(C,de,L,P);C.onBeforeShadow(s,C,D,H,k,ce,W),s.renderBufferDirect(H,null,k,ce,C,W),C.onAfterShadow(s,C,D,H,k,ce,W)}}}else if(j.visible){const te=b(C,j,L,P);C.onBeforeShadow(s,C,D,H,k,te,null),s.renderBufferDirect(H,null,k,te,C,null),C.onAfterShadow(s,C,D,H,k,te,null)}}const Z=C.children;for(let k=0,j=Z.length;k<j;k++)A(Z[k],D,H,L,P)}function V(C){C.target.removeEventListener("dispose",V);for(const H in m){const L=m[H],P=C.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}const rw={[uh]:dh,[hh]:mh,[fh]:gh,[Do]:ph,[dh]:uh,[mh]:hh,[gh]:fh,[ph]:Do};function sw(s,e){function t(){let Y=!1;const ze=new Gt;let ue=null;const xe=new Gt(0,0,0,0);return{setMask:function(We){ue!==We&&!Y&&(s.colorMask(We,We,We,We),ue=We)},setLocked:function(We){Y=We},setClear:function(We,qe,ht,kt,Zt){Zt===!0&&(We*=kt,qe*=kt,ht*=kt),ze.set(We,qe,ht,kt),xe.equals(ze)===!1&&(s.clearColor(We,qe,ht,kt),xe.copy(ze))},reset:function(){Y=!1,ue=null,xe.set(-1,0,0,0)}}}function r(){let Y=!1,ze=!1,ue=null,xe=null,We=null;return{setReversed:function(qe){if(ze!==qe){const ht=e.get("EXT_clip_control");ze?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const kt=We;We=null,this.setClear(kt)}ze=qe},getReversed:function(){return ze},setTest:function(qe){qe?ge(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(qe){ue!==qe&&!Y&&(s.depthMask(qe),ue=qe)},setFunc:function(qe){if(ze&&(qe=rw[qe]),xe!==qe){switch(qe){case uh:s.depthFunc(s.NEVER);break;case dh:s.depthFunc(s.ALWAYS);break;case hh:s.depthFunc(s.LESS);break;case Do:s.depthFunc(s.LEQUAL);break;case fh:s.depthFunc(s.EQUAL);break;case ph:s.depthFunc(s.GEQUAL);break;case mh:s.depthFunc(s.GREATER);break;case gh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=qe}},setLocked:function(qe){Y=qe},setClear:function(qe){We!==qe&&(ze&&(qe=1-qe),s.clearDepth(qe),We=qe)},reset:function(){Y=!1,ue=null,xe=null,We=null,ze=!1}}}function o(){let Y=!1,ze=null,ue=null,xe=null,We=null,qe=null,ht=null,kt=null,Zt=null;return{setTest:function(yt){Y||(yt?ge(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(yt){ze!==yt&&!Y&&(s.stencilMask(yt),ze=yt)},setFunc:function(yt,Ln,cn){(ue!==yt||xe!==Ln||We!==cn)&&(s.stencilFunc(yt,Ln,cn),ue=yt,xe=Ln,We=cn)},setOp:function(yt,Ln,cn){(qe!==yt||ht!==Ln||kt!==cn)&&(s.stencilOp(yt,Ln,cn),qe=yt,ht=Ln,kt=cn)},setLocked:function(yt){Y=yt},setClear:function(yt){Zt!==yt&&(s.clearStencil(yt),Zt=yt)},reset:function(){Y=!1,ze=null,ue=null,xe=null,We=null,qe=null,ht=null,kt=null,Zt=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,m=new WeakMap;let g={},v={},y=new WeakMap,E=[],M=null,w=!1,_=null,S=null,U=null,b=null,A=null,V=null,C=null,D=new Pt(0,0,0),H=0,L=!1,P=null,B=null,Z=null,k=null,j=null;const te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,le=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(W)[1]),ie=le>=1):W.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ie=le>=2);let de=null,ce={};const z=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),Be=new Gt().fromArray(z),ee=new Gt().fromArray(re);function he(Y,ze,ue,xe){const We=new Uint8Array(4),qe=s.createTexture();s.bindTexture(Y,qe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<ue;ht++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(ze,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,We):s.texImage2D(ze+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,We);return qe}const ye={};ye[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ge(s.DEPTH_TEST),u.setFunc(Do),Te(!1),ke(qm),ge(s.CULL_FACE),F(ts);function ge(Y){g[Y]!==!0&&(s.enable(Y),g[Y]=!0)}function Le(Y){g[Y]!==!1&&(s.disable(Y),g[Y]=!1)}function He(Y,ze){return v[Y]!==ze?(s.bindFramebuffer(Y,ze),v[Y]=ze,Y===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=ze),Y===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=ze),!0):!1}function ve(Y,ze){let ue=E,xe=!1;if(Y){ue=y.get(ze),ue===void 0&&(ue=[],y.set(ze,ue));const We=Y.textures;if(ue.length!==We.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,ht=We.length;qe<ht;qe++)ue[qe]=s.COLOR_ATTACHMENT0+qe;ue.length=We.length,xe=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ue)}function De(Y){return M!==Y?(s.useProgram(Y),M=Y,!0):!1}const fe={[Cs]:s.FUNC_ADD,[E_]:s.FUNC_SUBTRACT,[w_]:s.FUNC_REVERSE_SUBTRACT};fe[T_]=s.MIN,fe[A_]=s.MAX;const Se={[C_]:s.ZERO,[b_]:s.ONE,[R_]:s.SRC_COLOR,[lh]:s.SRC_ALPHA,[k_]:s.SRC_ALPHA_SATURATE,[I_]:s.DST_COLOR,[N_]:s.DST_ALPHA,[P_]:s.ONE_MINUS_SRC_COLOR,[ch]:s.ONE_MINUS_SRC_ALPHA,[D_]:s.ONE_MINUS_DST_COLOR,[L_]:s.ONE_MINUS_DST_ALPHA,[U_]:s.CONSTANT_COLOR,[F_]:s.ONE_MINUS_CONSTANT_COLOR,[O_]:s.CONSTANT_ALPHA,[z_]:s.ONE_MINUS_CONSTANT_ALPHA};function F(Y,ze,ue,xe,We,qe,ht,kt,Zt,yt){if(Y===ts){w===!0&&(Le(s.BLEND),w=!1);return}if(w===!1&&(ge(s.BLEND),w=!0),Y!==M_){if(Y!==_||yt!==L){if((S!==Cs||A!==Cs)&&(s.blendEquation(s.FUNC_ADD),S=Cs,A=Cs),yt)switch(Y){case No:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ia:s.blendFunc(s.ONE,s.ONE);break;case Ym:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case No:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ia:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ym:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}U=null,b=null,V=null,C=null,D.set(0,0,0),H=0,_=Y,L=yt}return}We=We||ze,qe=qe||ue,ht=ht||xe,(ze!==S||We!==A)&&(s.blendEquationSeparate(fe[ze],fe[We]),S=ze,A=We),(ue!==U||xe!==b||qe!==V||ht!==C)&&(s.blendFuncSeparate(Se[ue],Se[xe],Se[qe],Se[ht]),U=ue,b=xe,V=qe,C=ht),(kt.equals(D)===!1||Zt!==H)&&(s.blendColor(kt.r,kt.g,kt.b,Zt),D.copy(kt),H=Zt),_=Y,L=!1}function Ve(Y,ze){Y.side===Ci?Le(s.CULL_FACE):ge(s.CULL_FACE);let ue=Y.side===qn;ze&&(ue=!ue),Te(ue),Y.blending===No&&Y.transparent===!1?F(ts):F(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const xe=Y.stencilWrite;d.setTest(xe),xe&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),at(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(Y){P!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),P=Y)}function ke(Y){Y!==y_?(ge(s.CULL_FACE),Y!==B&&(Y===qm?s.cullFace(s.BACK):Y===S_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),B=Y}function Me(Y){Y!==Z&&(ie&&s.lineWidth(Y),Z=Y)}function at(Y,ze,ue){Y?(ge(s.POLYGON_OFFSET_FILL),(k!==ze||j!==ue)&&(s.polygonOffset(ze,ue),k=ze,j=ue)):Le(s.POLYGON_OFFSET_FILL)}function Ge(Y){Y?ge(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=s.TEXTURE0+te-1),de!==Y&&(s.activeTexture(Y),de=Y)}function R(Y,ze,ue){ue===void 0&&(de===null?ue=s.TEXTURE0+te-1:ue=de);let xe=ce[ue];xe===void 0&&(xe={type:void 0,texture:void 0},ce[ue]=xe),(xe.type!==Y||xe.texture!==ze)&&(de!==ue&&(s.activeTexture(ue),de=ue),s.bindTexture(Y,ze||ye[Y]),xe.type=Y,xe.texture=ze)}function Q(){const Y=ce[de];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ce(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(Y){Be.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function Ye(Y){ee.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function _t(Y,ze){let ue=m.get(ze);ue===void 0&&(ue=new WeakMap,m.set(ze,ue));let xe=ue.get(Y);xe===void 0&&(xe=s.getUniformBlockIndex(ze,Y.name),ue.set(Y,xe))}function gt(Y,ze){const xe=m.get(ze).get(Y);h.get(ze)!==xe&&(s.uniformBlockBinding(ze,xe,Y.__bindingPointIndex),h.set(ze,xe))}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},de=null,ce={},v={},y=new WeakMap,E=[],M=null,w=!1,_=null,S=null,U=null,b=null,A=null,V=null,C=null,D=new Pt(0,0,0),H=0,L=!1,P=null,B=null,Z=null,k=null,j=null,Be.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:ge,disable:Le,bindFramebuffer:He,drawBuffers:ve,useProgram:De,setBlending:F,setMaterial:Ve,setFlipSided:Te,setCullFace:ke,setLineWidth:Me,setPolygonOffset:at,setScissorTest:Ge,activeTexture:I,bindTexture:R,unbindTexture:Q,compressedTexImage2D:me,compressedTexImage3D:_e,texImage2D:Ke,texImage3D:ot,updateUBOMapping:_t,uniformBlockBinding:gt,texStorage2D:xt,texStorage3D:Ce,texSubImage2D:pe,texSubImage3D:Je,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Oe,scissor:lt,viewport:Ye,reset:Lt}}function Vg(s,e,t,r){const o=ow(r);switch(t){case C0:return s*e;case R0:return s*e;case P0:return s*e*2;case N0:return s*e/o.components*o.byteLength;case cf:return s*e/o.components*o.byteLength;case L0:return s*e*2/o.components*o.byteLength;case uf:return s*e*2/o.components*o.byteLength;case b0:return s*e*3/o.components*o.byteLength;case ji:return s*e*4/o.components*o.byteLength;case df:return s*e*4/o.components*o.byteLength;case Ec:case wc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mh:case wh:return Math.max(s,16)*Math.max(e,8)/4;case Sh:case Eh:return Math.max(s,8)*Math.max(e,8)/2;case Th:case Ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ch:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case zh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Vh:case jh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case I0:case Gh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wh:case Xh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ow(s){switch(s){case Cr:case w0:return{byteLength:1,components:1};case Ba:case T0:case Ga:return{byteLength:2,components:1};case af:case lf:return{byteLength:2,components:4};case Ls:case of:case Er:return{byteLength:4,components:1};case A0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function aw(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ue,g=new WeakMap;let v;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,R){return E?new OffscreenCanvas(I,R):Ic("canvas")}function w(I,R,Q){let me=1;const _e=Ge(I);if((_e.width>Q||_e.height>Q)&&(me=Q/Math.max(_e.width,_e.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(me*_e.width),Je=Math.floor(me*_e.height);v===void 0&&(v=M(pe,Je));const Fe=R?M(pe,Je):v;return Fe.width=pe,Fe.height=Je,Fe.getContext("2d").drawImage(I,0,0,pe,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Je+")."),Fe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),I;return I}function _(I){return I.generateMipmaps}function S(I){s.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,R,Q,me,_e=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe=R;if(R===s.RED&&(Q===s.FLOAT&&(pe=s.R32F),Q===s.HALF_FLOAT&&(pe=s.R16F),Q===s.UNSIGNED_BYTE&&(pe=s.R8)),R===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(pe=s.R8UI),Q===s.UNSIGNED_SHORT&&(pe=s.R16UI),Q===s.UNSIGNED_INT&&(pe=s.R32UI),Q===s.BYTE&&(pe=s.R8I),Q===s.SHORT&&(pe=s.R16I),Q===s.INT&&(pe=s.R32I)),R===s.RG&&(Q===s.FLOAT&&(pe=s.RG32F),Q===s.HALF_FLOAT&&(pe=s.RG16F),Q===s.UNSIGNED_BYTE&&(pe=s.RG8)),R===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(pe=s.RG8UI),Q===s.UNSIGNED_SHORT&&(pe=s.RG16UI),Q===s.UNSIGNED_INT&&(pe=s.RG32UI),Q===s.BYTE&&(pe=s.RG8I),Q===s.SHORT&&(pe=s.RG16I),Q===s.INT&&(pe=s.RG32I)),R===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),Q===s.UNSIGNED_INT&&(pe=s.RGB32UI),Q===s.BYTE&&(pe=s.RGB8I),Q===s.SHORT&&(pe=s.RGB16I),Q===s.INT&&(pe=s.RGB32I)),R===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),Q===s.UNSIGNED_INT&&(pe=s.RGBA32UI),Q===s.BYTE&&(pe=s.RGBA8I),Q===s.SHORT&&(pe=s.RGBA16I),Q===s.INT&&(pe=s.RGBA32I)),R===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),R===s.RGBA){const Je=_e?Oc:Dt.getTransfer(me);Q===s.FLOAT&&(pe=s.RGBA32F),Q===s.HALF_FLOAT&&(pe=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(pe=Je===Vt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(I,R){let Q;return I?R===null||R===Ls||R===Fo?Q=s.DEPTH24_STENCIL8:R===Er?Q=s.DEPTH32F_STENCIL8:R===Ba&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ls||R===Fo?Q=s.DEPTH_COMPONENT24:R===Er?Q=s.DEPTH_COMPONENT32F:R===Ba&&(Q=s.DEPTH_COMPONENT16),Q}function V(I,R){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gi&&I.minFilter!==er?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function C(I){const R=I.target;R.removeEventListener("dispose",C),H(R),R.isVideoTexture&&g.delete(R)}function D(I){const R=I.target;R.removeEventListener("dispose",D),P(R)}function H(I){const R=r.get(I);if(R.__webglInit===void 0)return;const Q=I.source,me=y.get(Q);if(me){const _e=me[R.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&L(I),Object.keys(me).length===0&&y.delete(Q)}r.remove(I)}function L(I){const R=r.get(I);s.deleteTexture(R.__webglTexture);const Q=I.source,me=y.get(Q);delete me[R.__cacheKey],u.memory.textures--}function P(I){const R=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let _e=0;_e<R.__webglFramebuffer[me].length;_e++)s.deleteFramebuffer(R.__webglFramebuffer[me][_e]);else s.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)s.deleteFramebuffer(R.__webglFramebuffer[me]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Q=I.textures;for(let me=0,_e=Q.length;me<_e;me++){const pe=r.get(Q[me]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(Q[me])}r.remove(I)}let B=0;function Z(){B=0}function k(){const I=B;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),B+=1,I}function j(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function te(I,R){const Q=r.get(I);if(I.isVideoTexture&&Me(I),I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){const me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Q,I,R);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+R)}function ie(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){ee(Q,I,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+R)}function le(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){ee(Q,I,R);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+R)}function W(I,R){const Q=r.get(I);if(I.version>0&&Q.__version!==I.version){he(Q,I,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+R)}const de={[_h]:s.REPEAT,[Ps]:s.CLAMP_TO_EDGE,[yh]:s.MIRRORED_REPEAT},ce={[Gi]:s.NEAREST,[Y_]:s.NEAREST_MIPMAP_NEAREST,[Xl]:s.NEAREST_MIPMAP_LINEAR,[er]:s.LINEAR,[wd]:s.LINEAR_MIPMAP_NEAREST,[Ns]:s.LINEAR_MIPMAP_LINEAR},z={[Z_]:s.NEVER,[ry]:s.ALWAYS,[Q_]:s.LESS,[k0]:s.LEQUAL,[ey]:s.EQUAL,[iy]:s.GEQUAL,[ty]:s.GREATER,[ny]:s.NOTEQUAL};function re(I,R){if(R.type===Er&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===er||R.magFilter===wd||R.magFilter===Xl||R.magFilter===Ns||R.minFilter===er||R.minFilter===wd||R.minFilter===Xl||R.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,de[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,de[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,de[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gi||R.minFilter!==Xl&&R.minFilter!==Ns||R.type===Er&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Be(I,R){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",C));const me=R.source;let _e=y.get(me);_e===void 0&&(_e={},y.set(me,_e));const pe=j(R);if(pe!==I.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),_e[pe].usedTimes++;const Je=_e[I.__cacheKey];Je!==void 0&&(_e[I.__cacheKey].usedTimes--,Je.usedTimes===0&&L(R)),I.__cacheKey=pe,I.__webglTexture=_e[pe].texture}return Q}function ee(I,R,Q){let me=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=s.TEXTURE_3D);const _e=Be(I,R),pe=R.source;t.bindTexture(me,I.__webglTexture,s.TEXTURE0+Q);const Je=r.get(pe);if(pe.version!==Je.__version||_e===!0){t.activeTexture(s.TEXTURE0+Q);const Fe=Dt.getPrimaries(Dt.workingColorSpace),Oe=R.colorSpace===Zr?null:Dt.getPrimaries(R.colorSpace),xt=R.colorSpace===Zr||Fe===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ce=w(R.image,!1,o.maxTextureSize);Ce=at(R,Ce);const Ke=l.convert(R.format,R.colorSpace),ot=l.convert(R.type);let lt=b(R.internalFormat,Ke,ot,R.colorSpace,R.isVideoTexture);re(me,R);let Ye;const _t=R.mipmaps,gt=R.isVideoTexture!==!0,Lt=Je.__version===void 0||_e===!0,Y=pe.dataReady,ze=V(R,Ce);if(R.isDepthTexture)lt=A(R.format===Oo,R.type),Lt&&(gt?t.texStorage2D(s.TEXTURE_2D,1,lt,Ce.width,Ce.height):t.texImage2D(s.TEXTURE_2D,0,lt,Ce.width,Ce.height,0,Ke,ot,null));else if(R.isDataTexture)if(_t.length>0){gt&&Lt&&t.texStorage2D(s.TEXTURE_2D,ze,lt,_t[0].width,_t[0].height);for(let ue=0,xe=_t.length;ue<xe;ue++)Ye=_t[ue],gt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,Ke,ot,Ye.data):t.texImage2D(s.TEXTURE_2D,ue,lt,Ye.width,Ye.height,0,Ke,ot,Ye.data);R.generateMipmaps=!1}else gt?(Lt&&t.texStorage2D(s.TEXTURE_2D,ze,lt,Ce.width,Ce.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ce.width,Ce.height,Ke,ot,Ce.data)):t.texImage2D(s.TEXTURE_2D,0,lt,Ce.width,Ce.height,0,Ke,ot,Ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){gt&&Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,lt,_t[0].width,_t[0].height,Ce.depth);for(let ue=0,xe=_t.length;ue<xe;ue++)if(Ye=_t[ue],R.format!==ji)if(Ke!==null)if(gt){if(Y)if(R.layerUpdates.size>0){const We=Vg(Ye.width,Ye.height,R.format,R.type);for(const qe of R.layerUpdates){const ht=Ye.data.subarray(qe*We/Ye.data.BYTES_PER_ELEMENT,(qe+1)*We/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,qe,Ye.width,Ye.height,1,Ke,ht)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Ye.width,Ye.height,Ce.depth,Ke,Ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,lt,Ye.width,Ye.height,Ce.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Ye.width,Ye.height,Ce.depth,Ke,ot,Ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,lt,Ye.width,Ye.height,Ce.depth,0,Ke,ot,Ye.data)}else{gt&&Lt&&t.texStorage2D(s.TEXTURE_2D,ze,lt,_t[0].width,_t[0].height);for(let ue=0,xe=_t.length;ue<xe;ue++)Ye=_t[ue],R.format!==ji?Ke!==null?gt?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,Ke,Ye.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,lt,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ye.width,Ye.height,Ke,ot,Ye.data):t.texImage2D(s.TEXTURE_2D,ue,lt,Ye.width,Ye.height,0,Ke,ot,Ye.data)}else if(R.isDataArrayTexture)if(gt){if(Lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,lt,Ce.width,Ce.height,Ce.depth),Y)if(R.layerUpdates.size>0){const ue=Vg(Ce.width,Ce.height,R.format,R.type);for(const xe of R.layerUpdates){const We=Ce.data.subarray(xe*ue/Ce.data.BYTES_PER_ELEMENT,(xe+1)*ue/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,Ce.width,Ce.height,1,Ke,ot,We)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ke,ot,Ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,lt,Ce.width,Ce.height,Ce.depth,0,Ke,ot,Ce.data);else if(R.isData3DTexture)gt?(Lt&&t.texStorage3D(s.TEXTURE_3D,ze,lt,Ce.width,Ce.height,Ce.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Ke,ot,Ce.data)):t.texImage3D(s.TEXTURE_3D,0,lt,Ce.width,Ce.height,Ce.depth,0,Ke,ot,Ce.data);else if(R.isFramebufferTexture){if(Lt)if(gt)t.texStorage2D(s.TEXTURE_2D,ze,lt,Ce.width,Ce.height);else{let ue=Ce.width,xe=Ce.height;for(let We=0;We<ze;We++)t.texImage2D(s.TEXTURE_2D,We,lt,ue,xe,0,Ke,ot,null),ue>>=1,xe>>=1}}else if(_t.length>0){if(gt&&Lt){const ue=Ge(_t[0]);t.texStorage2D(s.TEXTURE_2D,ze,lt,ue.width,ue.height)}for(let ue=0,xe=_t.length;ue<xe;ue++)Ye=_t[ue],gt?Y&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Ke,ot,Ye):t.texImage2D(s.TEXTURE_2D,ue,lt,Ke,ot,Ye);R.generateMipmaps=!1}else if(gt){if(Lt){const ue=Ge(Ce);t.texStorage2D(s.TEXTURE_2D,ze,lt,ue.width,ue.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ke,ot,Ce)}else t.texImage2D(s.TEXTURE_2D,0,lt,Ke,ot,Ce);_(R)&&S(me),Je.__version=pe.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function he(I,R,Q){if(R.image.length!==6)return;const me=Be(I,R),_e=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Q);const pe=r.get(_e);if(_e.version!==pe.__version||me===!0){t.activeTexture(s.TEXTURE0+Q);const Je=Dt.getPrimaries(Dt.workingColorSpace),Fe=R.colorSpace===Zr?null:Dt.getPrimaries(R.colorSpace),Oe=R.colorSpace===Zr||Je===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const xt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ce=R.image[0]&&R.image[0].isDataTexture,Ke=[];for(let xe=0;xe<6;xe++)!xt&&!Ce?Ke[xe]=w(R.image[xe],!0,o.maxCubemapSize):Ke[xe]=Ce?R.image[xe].image:R.image[xe],Ke[xe]=at(R,Ke[xe]);const ot=Ke[0],lt=l.convert(R.format,R.colorSpace),Ye=l.convert(R.type),_t=b(R.internalFormat,lt,Ye,R.colorSpace),gt=R.isVideoTexture!==!0,Lt=pe.__version===void 0||me===!0,Y=_e.dataReady;let ze=V(R,ot);re(s.TEXTURE_CUBE_MAP,R);let ue;if(xt){gt&&Lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,_t,ot.width,ot.height);for(let xe=0;xe<6;xe++){ue=Ke[xe].mipmaps;for(let We=0;We<ue.length;We++){const qe=ue[We];R.format!==ji?lt!==null?gt?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,qe.width,qe.height,lt,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,_t,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,qe.width,qe.height,lt,Ye,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,_t,qe.width,qe.height,0,lt,Ye,qe.data)}}}else{if(ue=R.mipmaps,gt&&Lt){ue.length>0&&ze++;const xe=Ge(Ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,_t,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ce){gt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ke[xe].width,Ke[xe].height,lt,Ye,Ke[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_t,Ke[xe].width,Ke[xe].height,0,lt,Ye,Ke[xe].data);for(let We=0;We<ue.length;We++){const ht=ue[We].image[xe].image;gt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,ht.width,ht.height,lt,Ye,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,_t,ht.width,ht.height,0,lt,Ye,ht.data)}}else{gt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,lt,Ye,Ke[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_t,lt,Ye,Ke[xe]);for(let We=0;We<ue.length;We++){const qe=ue[We];gt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,lt,Ye,qe.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,_t,lt,Ye,qe.image[xe])}}}_(R)&&S(s.TEXTURE_CUBE_MAP),pe.__version=_e.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ye(I,R,Q,me,_e,pe){const Je=l.convert(Q.format,Q.colorSpace),Fe=l.convert(Q.type),Oe=b(Q.internalFormat,Je,Fe,Q.colorSpace),xt=r.get(R),Ce=r.get(Q);if(Ce.__renderTarget=R,!xt.__hasExternalTextures){const Ke=Math.max(1,R.width>>pe),ot=Math.max(1,R.height>>pe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Oe,Ke,ot,R.depth,0,Je,Fe,null):t.texImage2D(_e,pe,Oe,Ke,ot,0,Je,Fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ke(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,_e,Ce.__webglTexture,0,Te(R)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,_e,Ce.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(I,R,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){const me=R.depthTexture,_e=me&&me.isDepthTexture?me.type:null,pe=A(R.stencilBuffer,_e),Je=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=Te(R);ke(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,pe,R.width,R.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,I)}else{const me=R.textures;for(let _e=0;_e<me.length;_e++){const pe=me[_e],Je=l.convert(pe.format,pe.colorSpace),Fe=l.convert(pe.type),Oe=b(pe.internalFormat,Je,Fe,pe.colorSpace),xt=Te(R);Q&&ke(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Oe,R.width,R.height):ke(R)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Oe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Oe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(R.depthTexture);me.__renderTarget=R,(!me.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),te(R.depthTexture,0);const _e=me.__webglTexture,pe=Te(R);if(R.depthTexture.format===Lo)ke(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(R.depthTexture.format===Oo)ke(R)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function He(I){const R=r.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){const _e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",_e)};me.addEventListener("dispose",_e),R.__depthDisposeCallback=_e}R.__boundDepthTexture=me}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Le(R.__webglFramebuffer,I)}else if(Q){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=s.createRenderbuffer(),ge(R.__webglDepthbuffer[me],I,!1);else{const _e=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ge(R.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(I,R,Q){const me=r.get(I);R!==void 0&&ye(me.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&He(I)}function De(I){const R=I.texture,Q=r.get(I),me=r.get(R);I.addEventListener("dispose",D);const _e=I.textures,pe=I.isWebGLCubeRenderTarget===!0,Je=_e.length>1;if(Je||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=R.version,u.memory.textures++),pe){Q.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer[Fe]=[];for(let Oe=0;Oe<R.mipmaps.length;Oe++)Q.__webglFramebuffer[Fe][Oe]=s.createFramebuffer()}else Q.__webglFramebuffer[Fe]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)Q.__webglFramebuffer[Fe]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Je)for(let Fe=0,Oe=_e.length;Fe<Oe;Fe++){const xt=r.get(_e[Fe]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&ke(I)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Fe=0;Fe<_e.length;Fe++){const Oe=_e[Fe];Q.__webglColorRenderbuffer[Fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe]);const xt=l.convert(Oe.format,Oe.colorSpace),Ce=l.convert(Oe.type),Ke=b(Oe.internalFormat,xt,Ce,Oe.colorSpace,I.isXRRenderTarget===!0),ot=Te(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Ke,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),re(s.TEXTURE_CUBE_MAP,R);for(let Fe=0;Fe<6;Fe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)ye(Q.__webglFramebuffer[Fe][Oe],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Oe);else ye(Q.__webglFramebuffer[Fe],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);_(R)&&S(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Fe=0,Oe=_e.length;Fe<Oe;Fe++){const xt=_e[Fe],Ce=r.get(xt);t.bindTexture(s.TEXTURE_2D,Ce.__webglTexture),re(s.TEXTURE_2D,xt),ye(Q.__webglFramebuffer,I,xt,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,0),_(xt)&&S(s.TEXTURE_2D)}t.unbindTexture()}else{let Fe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Fe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Fe,me.__webglTexture),re(Fe,R),R.mipmaps&&R.mipmaps.length>0)for(let Oe=0;Oe<R.mipmaps.length;Oe++)ye(Q.__webglFramebuffer[Oe],I,R,s.COLOR_ATTACHMENT0,Fe,Oe);else ye(Q.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,Fe,0);_(R)&&S(Fe),t.unbindTexture()}I.depthBuffer&&He(I)}function fe(I){const R=I.textures;for(let Q=0,me=R.length;Q<me;Q++){const _e=R[Q];if(_(_e)){const pe=U(I),Je=r.get(_e).__webglTexture;t.bindTexture(pe,Je),S(pe),t.unbindTexture()}}}const Se=[],F=[];function Ve(I){if(I.samples>0){if(ke(I)===!1){const R=I.textures,Q=I.width,me=I.height;let _e=s.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=r.get(I),Fe=R.length>1;if(Fe)for(let Oe=0;Oe<R.length;Oe++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Oe]);const xt=r.get(R[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,Q,me,0,0,Q,me,_e,s.NEAREST),h===!0&&(Se.length=0,F.length=0,Se.push(s.COLOR_ATTACHMENT0+Oe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(pe),F.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Fe)for(let Oe=0;Oe<R.length;Oe++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Oe]);const xt=r.get(R[Oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,xt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Te(I){return Math.min(o.maxSamples,I.samples)}function ke(I){const R=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Me(I){const R=u.render.frame;g.get(I)!==R&&(g.set(I,R),I.update())}function at(I,R){const Q=I.colorSpace,me=I.format,_e=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==Bo&&Q!==Zr&&(Dt.getTransfer(Q)===Vt?(me!==ji||_e!==Cr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),R}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=k,this.resetTextureUnits=Z,this.setTexture2D=te,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=W,this.rebindTextures=ve,this.setupRenderTarget=De,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ke}function lw(s,e){function t(r,o=Zr){let l;const u=Dt.getTransfer(o);if(r===Cr)return s.UNSIGNED_BYTE;if(r===af)return s.UNSIGNED_SHORT_4_4_4_4;if(r===lf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===A0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===w0)return s.BYTE;if(r===T0)return s.SHORT;if(r===Ba)return s.UNSIGNED_SHORT;if(r===of)return s.INT;if(r===Ls)return s.UNSIGNED_INT;if(r===Er)return s.FLOAT;if(r===Ga)return s.HALF_FLOAT;if(r===C0)return s.ALPHA;if(r===b0)return s.RGB;if(r===ji)return s.RGBA;if(r===R0)return s.LUMINANCE;if(r===P0)return s.LUMINANCE_ALPHA;if(r===Lo)return s.DEPTH_COMPONENT;if(r===Oo)return s.DEPTH_STENCIL;if(r===N0)return s.RED;if(r===cf)return s.RED_INTEGER;if(r===L0)return s.RG;if(r===uf)return s.RG_INTEGER;if(r===df)return s.RGBA_INTEGER;if(r===Ec||r===wc||r===Tc||r===Ac)if(u===Vt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Ec)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Ec)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sh||r===Mh||r===Eh||r===wh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Sh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Eh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Th||r===Ah||r===Ch)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Th||r===Ah)return u===Vt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Ch)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bh||r===Rh||r===Ph||r===Nh||r===Lh||r===Ih||r===Dh||r===kh||r===Uh||r===Fh||r===Oh||r===zh||r===Bh||r===Hh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===bh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ph)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ih)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===kh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Oh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cc||r===Vh||r===jh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Cc)return u===Vt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===jh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===I0||r===Gh||r===Wh||r===Xh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Cc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Gh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class cw extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xn extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uw={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const w of e.hand.values()){const _=t.getJointPose(w,r),S=this._getHandJoint(m,w);_!==null&&(S.matrix.fromArray(_.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=_.radius),S.visible=_!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=g.position.distanceTo(v.position),E=.02,M=.005;m.inputState.pinching&&y>E+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=E-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(uw)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Xn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hw=`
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

}`;class fw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Yn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new br({vertexShader:dw,fragmentShader:hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new es(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pw extends Ho{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,m=null,g=null,v=null,y=null,E=null,M=null;const w=new fw,_=t.getContextAttributes();let S=null,U=null;const b=[],A=[],V=new Ue;let C=null;const D=new si;D.viewport=new Gt;const H=new si;H.viewport=new Gt;const L=[D,H],P=new cw;let B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let he=b[ee];return he===void 0&&(he=new Qd,b[ee]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ee){let he=b[ee];return he===void 0&&(he=new Qd,b[ee]=he),he.getGripSpace()},this.getHand=function(ee){let he=b[ee];return he===void 0&&(he=new Qd,b[ee]=he),he.getHandSpace()};function k(ee){const he=A.indexOf(ee.inputSource);if(he===-1)return;const ye=b[he];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,m||u),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function j(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",te);for(let ee=0;ee<b.length;ee++){const he=A[ee];he!==null&&(A[ee]=null,b[ee].disconnect(he))}B=null,Z=null,w.reset(),e.setRenderTarget(S),E=null,y=null,v=null,o=null,U=null,Be.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(ee){m=ee},this.getBaseLayer=function(){return y!==null?y:E},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(S=e.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",j),o.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(V),o.renderState.layers===void 0){const he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),U=new Is(E.framebufferWidth,E.framebufferHeight,{format:ji,type:Cr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let he=null,ye=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?Oo:Lo,ye=_.stencil?Fo:Ls);const Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:l};v=new XRWebGLBinding(o,t),y=v.createProjectionLayer(Le),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),U=new Is(y.textureWidth,y.textureHeight,{format:ji,type:Cr,depthTexture:new q0(y.textureWidth,y.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),m=null,u=await o.requestReferenceSpace(d),Be.setContext(o),Be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function te(ee){for(let he=0;he<ee.removed.length;he++){const ye=ee.removed[he],ge=A.indexOf(ye);ge>=0&&(A[ge]=null,b[ge].disconnect(ye))}for(let he=0;he<ee.added.length;he++){const ye=ee.added[he];let ge=A.indexOf(ye);if(ge===-1){for(let He=0;He<b.length;He++)if(He>=A.length){A.push(ye),ge=He;break}else if(A[He]===null){A[He]=ye,ge=He;break}if(ge===-1)break}const Le=b[ge];Le&&Le.connect(ye)}}const ie=new X,le=new X;function W(ee,he,ye){ie.setFromMatrixPosition(he.matrixWorld),le.setFromMatrixPosition(ye.matrixWorld);const ge=ie.distanceTo(le),Le=he.projectionMatrix.elements,He=ye.projectionMatrix.elements,ve=Le[14]/(Le[10]-1),De=Le[14]/(Le[10]+1),fe=(Le[9]+1)/Le[5],Se=(Le[9]-1)/Le[5],F=(Le[8]-1)/Le[0],Ve=(He[8]+1)/He[0],Te=ve*F,ke=ve*Ve,Me=ge/(-F+Ve),at=Me*-F;if(he.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(at),ee.translateZ(Me),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Le[10]===-1)ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ge=ve+Me,I=De+Me,R=Te-at,Q=ke+(ge-at),me=fe*De/I*Ge,_e=Se*De/I*Ge;ee.projectionMatrix.makePerspective(R,Q,me,_e,Ge,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function de(ee,he){he===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(he.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let he=ee.near,ye=ee.far;w.texture!==null&&(w.depthNear>0&&(he=w.depthNear),w.depthFar>0&&(ye=w.depthFar)),P.near=H.near=D.near=he,P.far=H.far=D.far=ye,(B!==P.near||Z!==P.far)&&(o.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,Z=P.far),D.layers.mask=ee.layers.mask|2,H.layers.mask=ee.layers.mask|4,P.layers.mask=D.layers.mask|H.layers.mask;const ge=ee.parent,Le=P.cameras;de(P,ge);for(let He=0;He<Le.length;He++)de(Le[He],ge);Le.length===2?W(P,D,H):P.projectionMatrix.copy(D.projectionMatrix),ce(ee,P,ge)};function ce(ee,he,ye){ye===null?ee.matrix.copy(he.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(he.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(he.projectionMatrix),ee.projectionMatrixInverse.copy(he.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Lc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(y===null&&E===null))return h},this.setFoveation=function(ee){h=ee,y!==null&&(y.fixedFoveation=ee),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ee)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(P)};let z=null;function re(ee,he){if(g=he.getViewerPose(m||u),M=he,g!==null){const ye=g.views;E!==null&&(e.setRenderTargetFramebuffer(U,E.framebuffer),e.setRenderTarget(U));let ge=!1;ye.length!==P.cameras.length&&(P.cameras.length=0,ge=!0);for(let He=0;He<ye.length;He++){const ve=ye[He];let De=null;if(E!==null)De=E.getViewport(ve);else{const Se=v.getViewSubImage(y,ve);De=Se.viewport,He===0&&(e.setRenderTargetTextures(U,Se.colorTexture,y.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(U))}let fe=L[He];fe===void 0&&(fe=new si,fe.layers.enable(He),fe.viewport=new Gt,L[He]=fe),fe.matrix.fromArray(ve.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ve.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(De.x,De.y,De.width,De.height),He===0&&(P.matrix.copy(fe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ge===!0&&P.cameras.push(fe)}const Le=o.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const He=v.getDepthInformation(ye[0]);He&&He.isValid&&He.texture&&w.init(e,He,o.renderState)}}for(let ye=0;ye<b.length;ye++){const ge=A[ye],Le=b[ye];ge!==null&&Le!==void 0&&Le.update(ge,he,m||u)}z&&z(ee,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),M=null}const Be=new W0;Be.setAnimationLoop(re),this.setAnimationLoop=function(ee){z=ee},this.dispose=function(){}}}const ws=new tr,mw=new Wt;function gw(s,e){function t(_,S){_.matrixAutoUpdate===!0&&_.updateMatrix(),S.value.copy(_.matrix)}function r(_,S){S.color.getRGB(_.fogColor.value,V0(s)),S.isFog?(_.fogNear.value=S.near,_.fogFar.value=S.far):S.isFogExp2&&(_.fogDensity.value=S.density)}function o(_,S,U,b,A){S.isMeshBasicMaterial||S.isMeshLambertMaterial?l(_,S):S.isMeshToonMaterial?(l(_,S),v(_,S)):S.isMeshPhongMaterial?(l(_,S),g(_,S)):S.isMeshStandardMaterial?(l(_,S),y(_,S),S.isMeshPhysicalMaterial&&E(_,S,A)):S.isMeshMatcapMaterial?(l(_,S),M(_,S)):S.isMeshDepthMaterial?l(_,S):S.isMeshDistanceMaterial?(l(_,S),w(_,S)):S.isMeshNormalMaterial?l(_,S):S.isLineBasicMaterial?(u(_,S),S.isLineDashedMaterial&&d(_,S)):S.isPointsMaterial?h(_,S,U,b):S.isSpriteMaterial?m(_,S):S.isShadowMaterial?(_.color.value.copy(S.color),_.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(_,S){_.opacity.value=S.opacity,S.color&&_.diffuse.value.copy(S.color),S.emissive&&_.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(_.map.value=S.map,t(S.map,_.mapTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,t(S.alphaMap,_.alphaMapTransform)),S.bumpMap&&(_.bumpMap.value=S.bumpMap,t(S.bumpMap,_.bumpMapTransform),_.bumpScale.value=S.bumpScale,S.side===qn&&(_.bumpScale.value*=-1)),S.normalMap&&(_.normalMap.value=S.normalMap,t(S.normalMap,_.normalMapTransform),_.normalScale.value.copy(S.normalScale),S.side===qn&&_.normalScale.value.negate()),S.displacementMap&&(_.displacementMap.value=S.displacementMap,t(S.displacementMap,_.displacementMapTransform),_.displacementScale.value=S.displacementScale,_.displacementBias.value=S.displacementBias),S.emissiveMap&&(_.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,_.emissiveMapTransform)),S.specularMap&&(_.specularMap.value=S.specularMap,t(S.specularMap,_.specularMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest);const U=e.get(S),b=U.envMap,A=U.envMapRotation;b&&(_.envMap.value=b,ws.copy(A),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),_.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(ws)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=S.reflectivity,_.ior.value=S.ior,_.refractionRatio.value=S.refractionRatio),S.lightMap&&(_.lightMap.value=S.lightMap,_.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,_.lightMapTransform)),S.aoMap&&(_.aoMap.value=S.aoMap,_.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,_.aoMapTransform))}function u(_,S){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,S.map&&(_.map.value=S.map,t(S.map,_.mapTransform))}function d(_,S){_.dashSize.value=S.dashSize,_.totalSize.value=S.dashSize+S.gapSize,_.scale.value=S.scale}function h(_,S,U,b){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,_.size.value=S.size*U,_.scale.value=b*.5,S.map&&(_.map.value=S.map,t(S.map,_.uvTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,t(S.alphaMap,_.alphaMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest)}function m(_,S){_.diffuse.value.copy(S.color),_.opacity.value=S.opacity,_.rotation.value=S.rotation,S.map&&(_.map.value=S.map,t(S.map,_.mapTransform)),S.alphaMap&&(_.alphaMap.value=S.alphaMap,t(S.alphaMap,_.alphaMapTransform)),S.alphaTest>0&&(_.alphaTest.value=S.alphaTest)}function g(_,S){_.specular.value.copy(S.specular),_.shininess.value=Math.max(S.shininess,1e-4)}function v(_,S){S.gradientMap&&(_.gradientMap.value=S.gradientMap)}function y(_,S){_.metalness.value=S.metalness,S.metalnessMap&&(_.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,_.metalnessMapTransform)),_.roughness.value=S.roughness,S.roughnessMap&&(_.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,_.roughnessMapTransform)),S.envMap&&(_.envMapIntensity.value=S.envMapIntensity)}function E(_,S,U){_.ior.value=S.ior,S.sheen>0&&(_.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),_.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(_.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,_.sheenColorMapTransform)),S.sheenRoughnessMap&&(_.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,_.sheenRoughnessMapTransform))),S.clearcoat>0&&(_.clearcoat.value=S.clearcoat,_.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(_.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,_.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(_.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===qn&&_.clearcoatNormalScale.value.negate())),S.dispersion>0&&(_.dispersion.value=S.dispersion),S.iridescence>0&&(_.iridescence.value=S.iridescence,_.iridescenceIOR.value=S.iridescenceIOR,_.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(_.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,_.iridescenceMapTransform)),S.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),S.transmission>0&&(_.transmission.value=S.transmission,_.transmissionSamplerMap.value=U.texture,_.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(_.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,_.transmissionMapTransform)),_.thickness.value=S.thickness,S.thicknessMap&&(_.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=S.attenuationDistance,_.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(_.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(_.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=S.specularIntensity,_.specularColor.value.copy(S.specularColor),S.specularColorMap&&(_.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,_.specularColorMapTransform)),S.specularIntensityMap&&(_.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,S){S.matcap&&(_.matcap.value=S.matcap)}function w(_,S){const U=e.get(S).light;_.referencePosition.value.setFromMatrixPosition(U.matrixWorld),_.nearDistance.value=U.shadow.camera.near,_.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function vw(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(U,b){const A=b.program;r.uniformBlockBinding(U,A)}function m(U,b){let A=o[U.id];A===void 0&&(M(U),A=g(U),o[U.id]=A,U.addEventListener("dispose",_));const V=b.program;r.updateUBOMapping(U,V);const C=e.render.frame;l[U.id]!==C&&(y(U),l[U.id]=C)}function g(U){const b=v();U.__bindingPointIndex=b;const A=s.createBuffer(),V=U.__size,C=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,V,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,A),A}function v(){for(let U=0;U<d;U++)if(u.indexOf(U)===-1)return u.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(U){const b=o[U.id],A=U.uniforms,V=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let C=0,D=A.length;C<D;C++){const H=Array.isArray(A[C])?A[C]:[A[C]];for(let L=0,P=H.length;L<P;L++){const B=H[L];if(E(B,C,L,V)===!0){const Z=B.__offset,k=Array.isArray(B.value)?B.value:[B.value];let j=0;for(let te=0;te<k.length;te++){const ie=k[te],le=w(ie);typeof ie=="number"||typeof ie=="boolean"?(B.__data[0]=ie,s.bufferSubData(s.UNIFORM_BUFFER,Z+j,B.__data)):ie.isMatrix3?(B.__data[0]=ie.elements[0],B.__data[1]=ie.elements[1],B.__data[2]=ie.elements[2],B.__data[3]=0,B.__data[4]=ie.elements[3],B.__data[5]=ie.elements[4],B.__data[6]=ie.elements[5],B.__data[7]=0,B.__data[8]=ie.elements[6],B.__data[9]=ie.elements[7],B.__data[10]=ie.elements[8],B.__data[11]=0):(ie.toArray(B.__data,j),j+=le.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(U,b,A,V){const C=U.value,D=b+"_"+A;if(V[D]===void 0)return typeof C=="number"||typeof C=="boolean"?V[D]=C:V[D]=C.clone(),!0;{const H=V[D];if(typeof C=="number"||typeof C=="boolean"){if(H!==C)return V[D]=C,!0}else if(H.equals(C)===!1)return H.copy(C),!0}return!1}function M(U){const b=U.uniforms;let A=0;const V=16;for(let D=0,H=b.length;D<H;D++){const L=Array.isArray(b[D])?b[D]:[b[D]];for(let P=0,B=L.length;P<B;P++){const Z=L[P],k=Array.isArray(Z.value)?Z.value:[Z.value];for(let j=0,te=k.length;j<te;j++){const ie=k[j],le=w(ie),W=A%V,de=W%le.boundary,ce=W+de;A+=de,ce!==0&&V-ce<le.storage&&(A+=V-ce),Z.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=A,A+=le.storage}}}const C=A%V;return C>0&&(A+=V-C),U.__size=A,U.__cache={},this}function w(U){const b={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(b.boundary=4,b.storage=4):U.isVector2?(b.boundary=8,b.storage=8):U.isVector3||U.isColor?(b.boundary=16,b.storage=12):U.isVector4?(b.boundary=16,b.storage=16):U.isMatrix3?(b.boundary=48,b.storage=48):U.isMatrix4?(b.boundary=64,b.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),b}function _(U){const b=U.target;b.removeEventListener("dispose",_);const A=u.indexOf(b.__bindingPointIndex);u.splice(A,1),s.deleteBuffer(o[b.id]),delete o[b.id],delete l[b.id]}function S(){for(const U in o)s.deleteBuffer(o[U]);u=[],o={},l={}}return{bind:h,update:m,dispose:S}}class xw{constructor(e={}){const{canvas:t=oy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const M=new Uint32Array(4),w=new Int32Array(4);let _=null,S=null;const U=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=ns,this.toneMappingExposure=1;const A=this;let V=!1,C=0,D=0,H=null,L=-1,P=null;const B=new Gt,Z=new Gt;let k=null;const j=new Pt(0);let te=0,ie=t.width,le=t.height,W=1,de=null,ce=null;const z=new Gt(0,0,ie,le),re=new Gt(0,0,ie,le);let Be=!1;const ee=new pf;let he=!1,ye=!1;const ge=new Wt,Le=new Wt,He=new X,ve=new Gt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function Se(){return H===null?W:1}let F=r;function Ve(N,$){return t.getContext(N,$)}try{const N={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sf}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",qe,!1),F===null){const $="webgl2";if(F=Ve($,N),F===null)throw Ve($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Te,ke,Me,at,Ge,I,R,Q,me,_e,pe,Je,Fe,Oe,xt,Ce,Ke,ot,lt,Ye,_t,gt,Lt,Y;function ze(){Te=new EM(F),Te.init(),gt=new lw(F,Te),ke=new vM(F,Te,e,gt),Me=new sw(F,Te),ke.reverseDepthBuffer&&y&&Me.buffers.depth.setReversed(!0),at=new AM(F),Ge=new GE,I=new aw(F,Te,Me,Ge,ke,gt,at),R=new _M(A),Q=new MM(A),me=new Iy(F),Lt=new mM(F,me),_e=new wM(F,me,at,Lt),pe=new bM(F,_e,me,at),lt=new CM(F,ke,I),Ce=new xM(Ge),Je=new jE(A,R,Q,Te,ke,Lt,Ce),Fe=new gw(A,Ge),Oe=new XE,xt=new ZE(Te),ot=new pM(A,R,Q,Me,pe,E,h),Ke=new iw(A,pe,ke),Y=new vw(F,at,ke,Me),Ye=new gM(F,Te,at),_t=new TM(F,Te,at),at.programs=Je.programs,A.capabilities=ke,A.extensions=Te,A.properties=Ge,A.renderLists=Oe,A.shadowMap=Ke,A.state=Me,A.info=at}ze();const ue=new pw(A,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const N=Te.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Te.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(N){N!==void 0&&(W=N,this.setSize(ie,le,!1))},this.getSize=function(N){return N.set(ie,le)},this.setSize=function(N,$,se=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=N,le=$,t.width=Math.floor(N*W),t.height=Math.floor($*W),se===!0&&(t.style.width=N+"px",t.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(ie*W,le*W).floor()},this.setDrawingBufferSize=function(N,$,se){ie=N,le=$,W=se,t.width=Math.floor(N*se),t.height=Math.floor($*se),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(B)},this.getViewport=function(N){return N.copy(z)},this.setViewport=function(N,$,se,ae){N.isVector4?z.set(N.x,N.y,N.z,N.w):z.set(N,$,se,ae),Me.viewport(B.copy(z).multiplyScalar(W).round())},this.getScissor=function(N){return N.copy(re)},this.setScissor=function(N,$,se,ae){N.isVector4?re.set(N.x,N.y,N.z,N.w):re.set(N,$,se,ae),Me.scissor(Z.copy(re).multiplyScalar(W).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(N){Me.setScissorTest(Be=N)},this.setOpaqueSort=function(N){de=N},this.setTransparentSort=function(N){ce=N},this.getClearColor=function(N){return N.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(N=!0,$=!0,se=!0){let ae=0;if(N){let K=!1;if(H!==null){const Pe=H.texture.format;K=Pe===df||Pe===uf||Pe===cf}if(K){const Pe=H.texture.type,be=Pe===Cr||Pe===Ls||Pe===Ba||Pe===Fo||Pe===af||Pe===lf,tt=ot.getClearColor(),Ze=ot.getClearAlpha(),ft=tt.r,pt=tt.g,et=tt.b;be?(M[0]=ft,M[1]=pt,M[2]=et,M[3]=Ze,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=ft,w[1]=pt,w[2]=et,w[3]=Ze,F.clearBufferiv(F.COLOR,0,w))}else ae|=F.COLOR_BUFFER_BIT}$&&(ae|=F.DEPTH_BUFFER_BIT),se&&(ae|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Oe.dispose(),xt.dispose(),Ge.dispose(),R.dispose(),Q.dispose(),pe.dispose(),Lt.dispose(),Y.dispose(),Je.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",oi),ue.removeEventListener("sessionend",Kn),Pi.stop()};function xe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const N=at.autoReset,$=Ke.enabled,se=Ke.autoUpdate,ae=Ke.needsUpdate,K=Ke.type;ze(),at.autoReset=N,Ke.enabled=$,Ke.autoUpdate=se,Ke.needsUpdate=ae,Ke.type=K}function qe(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ht(N){const $=N.target;$.removeEventListener("dispose",ht),kt($)}function kt(N){Zt(N),Ge.remove(N)}function Zt(N){const $=Ge.get(N).programs;$!==void 0&&($.forEach(function(se){Je.releaseProgram(se)}),N.isShaderMaterial&&Je.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,se,ae,K,Pe){$===null&&($=De);const be=K.isMesh&&K.matrixWorld.determinant()<0,tt=rs(N,$,se,ae,K);Me.setMaterial(ae,be);let Ze=se.index,ft=1;if(ae.wireframe===!0){if(Ze=_e.getWireframeAttribute(se),Ze===void 0)return;ft=2}const pt=se.drawRange,et=se.attributes.position;let Tt=pt.start*ft,Nt=(pt.start+pt.count)*ft;Pe!==null&&(Tt=Math.max(Tt,Pe.start*ft),Nt=Math.min(Nt,(Pe.start+Pe.count)*ft)),Ze!==null?(Tt=Math.max(Tt,0),Nt=Math.min(Nt,Ze.count)):et!=null&&(Tt=Math.max(Tt,0),Nt=Math.min(Nt,et.count));const At=Nt-Tt;if(At<0||At===1/0)return;Lt.setup(K,ae,tt,se,Ze);let mn,ct=Ye;if(Ze!==null&&(mn=me.get(Ze),ct=_t,ct.setIndex(mn)),K.isMesh)ae.wireframe===!0?(Me.setLineWidth(ae.wireframeLinewidth*Se()),ct.setMode(F.LINES)):ct.setMode(F.TRIANGLES);else if(K.isLine){let it=ae.linewidth;it===void 0&&(it=1),Me.setLineWidth(it*Se()),K.isLineSegments?ct.setMode(F.LINES):K.isLineLoop?ct.setMode(F.LINE_LOOP):ct.setMode(F.LINE_STRIP)}else K.isPoints?ct.setMode(F.POINTS):K.isSprite&&ct.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ct.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const it=K._multiDrawStarts,Hn=K._multiDrawCounts,Rt=K._multiDrawCount,gn=Ze?me.get(Ze).bytesPerElement:1,Jn=Ge.get(ae).currentProgram.getUniforms();for(let rn=0;rn<Rt;rn++)Jn.setValue(F,"_gl_DrawID",rn),ct.render(it[rn]/gn,Hn[rn])}else if(K.isInstancedMesh)ct.renderInstances(Tt,At,K.count);else if(se.isInstancedBufferGeometry){const it=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Hn=Math.min(se.instanceCount,it);ct.renderInstances(Tt,At,Hn)}else ct.render(Tt,At)};function yt(N,$,se){N.transparent===!0&&N.side===Ci&&N.forceSinglePass===!1?(N.side=qn,N.needsUpdate=!0,Ni(N,$,se),N.side=is,N.needsUpdate=!0,Ni(N,$,se),N.side=Ci):Ni(N,$,se)}this.compile=function(N,$,se=null){se===null&&(se=N),S=xt.get(se),S.init($),b.push(S),se.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),N!==se&&N.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const ae=new Set;return N.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let be=0;be<Pe.length;be++){const tt=Pe[be];yt(tt,se,K),ae.add(tt)}else yt(Pe,se,K),ae.add(Pe)}),b.pop(),S=null,ae},this.compileAsync=function(N,$,se=null){const ae=this.compile(N,$,se);return new Promise(K=>{function Pe(){if(ae.forEach(function(be){Ge.get(be).currentProgram.isReady()&&ae.delete(be)}),ae.size===0){K(N);return}setTimeout(Pe,10)}Te.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ln=null;function cn(N){Ln&&Ln(N)}function oi(){Pi.stop()}function Kn(){Pi.start()}const Pi=new W0;Pi.setAnimationLoop(cn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(N){Ln=N,ue.setAnimationLoop(N),N===null?Pi.stop():Pi.start()},ue.addEventListener("sessionstart",oi),ue.addEventListener("sessionend",Kn),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera($),$=ue.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,$,H),S=xt.get(N,b.length),S.init($),b.push(S),Le.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ee.setFromProjectionMatrix(Le),ye=this.localClippingEnabled,he=Ce.init(this.clippingPlanes,ye),_=Oe.get(N,U.length),_.init(),U.push(_),ue.enabled===!0&&ue.isPresenting===!0){const Pe=A.xr.getDepthSensingMesh();Pe!==null&&mi(Pe,$,-1/0,A.sortObjects)}mi(N,$,0,A.sortObjects),_.finish(),A.sortObjects===!0&&_.sort(de,ce),fe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,fe&&ot.addToRenderList(_,N),this.info.render.frame++,he===!0&&Ce.beginShadows();const se=S.state.shadowsArray;Ke.render(se,N,$),he===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=_.opaque,K=_.transmissive;if(S.setupLights(),$.isArrayCamera){const Pe=$.cameras;if(K.length>0)for(let be=0,tt=Pe.length;be<tt;be++){const Ze=Pe[be];gi(ae,K,N,Ze)}fe&&ot.render(N);for(let be=0,tt=Pe.length;be<tt;be++){const Ze=Pe[be];ir(_,N,Ze,Ze.viewport)}}else K.length>0&&gi(ae,K,N,$),fe&&ot.render(N),ir(_,N,$);H!==null&&(I.updateMultisampleRenderTarget(H),I.updateRenderTargetMipmap(H)),N.isScene===!0&&N.onAfterRender(A,N,$),Lt.resetDefaultState(),L=-1,P=null,b.pop(),b.length>0?(S=b[b.length-1],he===!0&&Ce.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,U.pop(),U.length>0?_=U[U.length-1]:_=null};function mi(N,$,se,ae){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)S.pushLight(N),N.castShadow&&S.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||ee.intersectsSprite(N)){ae&&ve.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Le);const be=pe.update(N),tt=N.material;tt.visible&&_.push(N,be,tt,se,ve.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||ee.intersectsObject(N))){const be=pe.update(N),tt=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ve.copy(N.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ve.copy(be.boundingSphere.center)),ve.applyMatrix4(N.matrixWorld).applyMatrix4(Le)),Array.isArray(tt)){const Ze=be.groups;for(let ft=0,pt=Ze.length;ft<pt;ft++){const et=Ze[ft],Tt=tt[et.materialIndex];Tt&&Tt.visible&&_.push(N,be,Tt,se,ve.z,et)}}else tt.visible&&_.push(N,be,tt,se,ve.z,null)}}const Pe=N.children;for(let be=0,tt=Pe.length;be<tt;be++)mi(Pe[be],$,se,ae)}function ir(N,$,se,ae){const K=N.opaque,Pe=N.transmissive,be=N.transparent;S.setupLightsView(se),he===!0&&Ce.setGlobalState(A.clippingPlanes,se),ae&&Me.viewport(B.copy(ae)),K.length>0&&Wi(K,$,se),Pe.length>0&&Wi(Pe,$,se),be.length>0&&Wi(be,$,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function gi(N,$,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ae.id]===void 0&&(S.state.transmissionRenderTarget[ae.id]=new Is(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Ga:Cr,minFilter:Ns,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));const Pe=S.state.transmissionRenderTarget[ae.id],be=ae.viewport||B;Pe.setSize(be.z,be.w);const tt=A.getRenderTarget();A.setRenderTarget(Pe),A.getClearColor(j),te=A.getClearAlpha(),te<1&&A.setClearColor(16777215,.5),A.clear(),fe&&ot.render(se);const Ze=A.toneMapping;A.toneMapping=ns;const ft=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),he===!0&&Ce.setGlobalState(A.clippingPlanes,ae),Wi(N,se,ae),I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe),Te.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let et=0,Tt=$.length;et<Tt;et++){const Nt=$[et],At=Nt.object,mn=Nt.geometry,ct=Nt.material,it=Nt.group;if(ct.side===Ci&&At.layers.test(ae.layers)){const Hn=ct.side;ct.side=qn,ct.needsUpdate=!0,Rr(At,se,ae,mn,ct,it),ct.side=Hn,ct.needsUpdate=!0,pt=!0}}pt===!0&&(I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe))}A.setRenderTarget(tt),A.setClearColor(j,te),ft!==void 0&&(ae.viewport=ft),A.toneMapping=Ze}function Wi(N,$,se){const ae=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Pe=N.length;K<Pe;K++){const be=N[K],tt=be.object,Ze=be.geometry,ft=ae===null?be.material:ae,pt=be.group;tt.layers.test(se.layers)&&Rr(tt,$,se,Ze,ft,pt)}}function Rr(N,$,se,ae,K,Pe){N.onBeforeRender(A,$,se,ae,K,Pe),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),K.onBeforeRender(A,$,se,ae,N,Pe),K.transparent===!0&&K.side===Ci&&K.forceSinglePass===!1?(K.side=qn,K.needsUpdate=!0,A.renderBufferDirect(se,$,ae,K,N,Pe),K.side=is,K.needsUpdate=!0,A.renderBufferDirect(se,$,ae,K,N,Pe),K.side=Ci):A.renderBufferDirect(se,$,ae,K,N,Pe),N.onAfterRender(A,$,se,ae,K,Pe)}function Ni(N,$,se){$.isScene!==!0&&($=De);const ae=Ge.get(N),K=S.state.lights,Pe=S.state.shadowsArray,be=K.state.version,tt=Je.getParameters(N,K.state,Pe,$,se),Ze=Je.getProgramCacheKey(tt);let ft=ae.programs;ae.environment=N.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(N.isMeshStandardMaterial?Q:R).get(N.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,ft===void 0&&(N.addEventListener("dispose",ht),ft=new Map,ae.programs=ft);let pt=ft.get(Ze);if(pt!==void 0){if(ae.currentProgram===pt&&ae.lightsStateVersion===be)return Cn(N,tt),pt}else tt.uniforms=Je.getUniforms(N),N.onBeforeCompile(tt,A),pt=Je.acquireProgram(tt,Ze),ft.set(Ze,pt),ae.uniforms=tt.uniforms;const et=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(et.clippingPlanes=Ce.uniform),Cn(N,tt),ae.needsLights=Us(N),ae.lightsStateVersion=be,ae.needsLights&&(et.ambientLightColor.value=K.state.ambient,et.lightProbe.value=K.state.probe,et.directionalLights.value=K.state.directional,et.directionalLightShadows.value=K.state.directionalShadow,et.spotLights.value=K.state.spot,et.spotLightShadows.value=K.state.spotShadow,et.rectAreaLights.value=K.state.rectArea,et.ltc_1.value=K.state.rectAreaLTC1,et.ltc_2.value=K.state.rectAreaLTC2,et.pointLights.value=K.state.point,et.pointLightShadows.value=K.state.pointShadow,et.hemisphereLights.value=K.state.hemi,et.directionalShadowMap.value=K.state.directionalShadowMap,et.directionalShadowMatrix.value=K.state.directionalShadowMatrix,et.spotShadowMap.value=K.state.spotShadowMap,et.spotLightMatrix.value=K.state.spotLightMatrix,et.spotLightMap.value=K.state.spotLightMap,et.pointShadowMap.value=K.state.pointShadowMap,et.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=pt,ae.uniformsList=null,pt}function Xi(N){if(N.uniformsList===null){const $=N.currentProgram.getUniforms();N.uniformsList=bc.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function Cn(N,$){const se=Ge.get(N);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function rs(N,$,se,ae,K){$.isScene!==!0&&($=De),I.resetTextureUnits();const Pe=$.fog,be=ae.isMeshStandardMaterial?$.environment:null,tt=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Bo,Ze=(ae.isMeshStandardMaterial?Q:R).get(ae.envMap||be),ft=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pt=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),et=!!se.morphAttributes.position,Tt=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color;let At=ns;ae.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(At=A.toneMapping);const mn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ct=mn!==void 0?mn.length:0,it=Ge.get(ae),Hn=S.state.lights;if(he===!0&&(ye===!0||N!==P)){const Sn=N===P&&ae.id===L;Ce.setState(ae,N,Sn)}let Rt=!1;ae.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Hn.state.version||it.outputColorSpace!==tt||K.isBatchedMesh&&it.batching===!1||!K.isBatchedMesh&&it.batching===!0||K.isBatchedMesh&&it.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&it.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&it.instancing===!1||!K.isInstancedMesh&&it.instancing===!0||K.isSkinnedMesh&&it.skinning===!1||!K.isSkinnedMesh&&it.skinning===!0||K.isInstancedMesh&&it.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&it.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&it.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&it.instancingMorph===!1&&K.morphTexture!==null||it.envMap!==Ze||ae.fog===!0&&it.fog!==Pe||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Ce.numPlanes||it.numIntersection!==Ce.numIntersection)||it.vertexAlphas!==ft||it.vertexTangents!==pt||it.morphTargets!==et||it.morphNormals!==Tt||it.morphColors!==Nt||it.toneMapping!==At||it.morphTargetsCount!==ct)&&(Rt=!0):(Rt=!0,it.__version=ae.version);let gn=it.currentProgram;Rt===!0&&(gn=Ni(ae,$,K));let Jn=!1,rn=!1,ai=!1;const Mt=gn.getUniforms(),Bt=it.uniforms;if(Me.useProgram(gn.program)&&(Jn=!0,rn=!0,ai=!0),ae.id!==L&&(L=ae.id,rn=!0),Jn||P!==N){Me.buffers.depth.getReversed()?(ge.copy(N.projectionMatrix),ly(ge),cy(ge),Mt.setValue(F,"projectionMatrix",ge)):Mt.setValue(F,"projectionMatrix",N.projectionMatrix),Mt.setValue(F,"viewMatrix",N.matrixWorldInverse);const un=Mt.map.cameraPosition;un!==void 0&&un.setValue(F,He.setFromMatrixPosition(N.matrixWorld)),ke.logarithmicDepthBuffer&&Mt.setValue(F,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Mt.setValue(F,"isOrthographic",N.isOrthographicCamera===!0),P!==N&&(P=N,rn=!0,ai=!0)}if(K.isSkinnedMesh){Mt.setOptional(F,K,"bindMatrix"),Mt.setOptional(F,K,"bindMatrixInverse");const Sn=K.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Mt.setValue(F,"boneTexture",Sn.boneTexture,I))}K.isBatchedMesh&&(Mt.setOptional(F,K,"batchingTexture"),Mt.setValue(F,"batchingTexture",K._matricesTexture,I),Mt.setOptional(F,K,"batchingIdTexture"),Mt.setValue(F,"batchingIdTexture",K._indirectTexture,I),Mt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Mt.setValue(F,"batchingColorTexture",K._colorsTexture,I));const Ht=se.morphAttributes;if((Ht.position!==void 0||Ht.normal!==void 0||Ht.color!==void 0)&&lt.update(K,se,gn),(rn||it.receiveShadow!==K.receiveShadow)&&(it.receiveShadow=K.receiveShadow,Mt.setValue(F,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Bt.envMap.value=Ze,Bt.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(Bt.envMapIntensity.value=$.environmentIntensity),rn&&(Mt.setValue(F,"toneMappingExposure",A.toneMappingExposure),it.needsLights&&rr(Bt,ai),Pe&&ae.fog===!0&&Fe.refreshFogUniforms(Bt,Pe),Fe.refreshMaterialUniforms(Bt,ae,W,le,S.state.transmissionRenderTarget[N.id]),bc.upload(F,Xi(it),Bt,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(bc.upload(F,Xi(it),Bt,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Mt.setValue(F,"center",K.center),Mt.setValue(F,"modelViewMatrix",K.modelViewMatrix),Mt.setValue(F,"normalMatrix",K.normalMatrix),Mt.setValue(F,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Sn=ae.uniformsGroups;for(let un=0,Mn=Sn.length;un<Mn;un++){const qi=Sn[un];Y.update(qi,gn),Y.bind(qi,gn)}}return gn}function rr(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function Us(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,$,se){Ge.get(N.texture).__webglTexture=$,Ge.get(N.depthTexture).__webglTexture=se;const ae=Ge.get(N);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){const se=Ge.get(N);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(N,$=0,se=0){H=N,C=$,D=se;let ae=!0,K=null,Pe=!1,be=!1;if(N){const Ze=Ge.get(N);if(Ze.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(F.FRAMEBUFFER,null),ae=!1;else if(Ze.__webglFramebuffer===void 0)I.setupRenderTarget(N);else if(Ze.__hasExternalTextures)I.rebindTextures(N,Ge.get(N.texture).__webglTexture,Ge.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const et=N.depthTexture;if(Ze.__boundDepthTexture!==et){if(et!==null&&Ge.has(et)&&(N.width!==et.image.width||N.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(N)}}const ft=N.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(be=!0);const pt=Ge.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(pt[$])?K=pt[$][se]:K=pt[$],Pe=!0):N.samples>0&&I.useMultisampledRTT(N)===!1?K=Ge.get(N).__webglMultisampledFramebuffer:Array.isArray(pt)?K=pt[se]:K=pt,B.copy(N.viewport),Z.copy(N.scissor),k=N.scissorTest}else B.copy(z).multiplyScalar(W).floor(),Z.copy(re).multiplyScalar(W).floor(),k=Be;if(Me.bindFramebuffer(F.FRAMEBUFFER,K)&&ae&&Me.drawBuffers(N,K),Me.viewport(B),Me.scissor(Z),Me.setScissorTest(k),Pe){const Ze=Ge.get(N.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ze.__webglTexture,se)}else if(be){const Ze=Ge.get(N.texture),ft=$||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ze.__webglTexture,se||0,ft)}L=-1},this.readRenderTargetPixels=function(N,$,se,ae,K,Pe,be){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(tt=tt[be]),tt){Me.bindFramebuffer(F.FRAMEBUFFER,tt);try{const Ze=N.texture,ft=Ze.format,pt=Ze.type;if(!ke.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-ae&&se>=0&&se<=N.height-K&&F.readPixels($,se,ae,K,gt.convert(ft),gt.convert(pt),Pe)}finally{const Ze=H!==null?Ge.get(H).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(N,$,se,ae,K,Pe,be){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Ge.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&be!==void 0&&(tt=tt[be]),tt){const Ze=N.texture,ft=Ze.format,pt=Ze.type;if(!ke.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-ae&&se>=0&&se<=N.height-K){Me.bindFramebuffer(F.FRAMEBUFFER,tt);const et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels($,se,ae,K,gt.convert(ft),gt.convert(pt),0);const Tt=H!==null?Ge.get(H).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Tt);const Nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ay(F,Nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.deleteBuffer(et),F.deleteSync(Nt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,se=0){N.isTexture!==!0&&(Na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);const ae=Math.pow(2,-se),K=Math.floor(N.image.width*ae),Pe=Math.floor(N.image.height*ae),be=$!==null?$.x:0,tt=$!==null?$.y:0;I.setTexture2D(N,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,be,tt,K,Pe),Me.unbindTexture()},this.copyTextureToTexture=function(N,$,se=null,ae=null,K=0){N.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,N=arguments[1],$=arguments[2],K=arguments[3]||0,se=null);let Pe,be,tt,Ze,ft,pt,et,Tt,Nt;const At=N.isCompressedTexture?N.mipmaps[K]:N.image;se!==null?(Pe=se.max.x-se.min.x,be=se.max.y-se.min.y,tt=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,ft=se.min.y,pt=se.isBox3?se.min.z:0):(Pe=At.width,be=At.height,tt=At.depth||1,Ze=0,ft=0,pt=0),ae!==null?(et=ae.x,Tt=ae.y,Nt=ae.z):(et=0,Tt=0,Nt=0);const mn=gt.convert($.format),ct=gt.convert($.type);let it;$.isData3DTexture?(I.setTexture3D($,0),it=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(I.setTexture2DArray($,0),it=F.TEXTURE_2D_ARRAY):(I.setTexture2D($,0),it=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const Hn=F.getParameter(F.UNPACK_ROW_LENGTH),Rt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),gn=F.getParameter(F.UNPACK_SKIP_PIXELS),Jn=F.getParameter(F.UNPACK_SKIP_ROWS),rn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,At.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,ft),F.pixelStorei(F.UNPACK_SKIP_IMAGES,pt);const ai=N.isDataArrayTexture||N.isData3DTexture,Mt=$.isDataArrayTexture||$.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Bt=Ge.get(N),Ht=Ge.get($),Sn=Ge.get(Bt.__renderTarget),un=Ge.get(Ht.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Mn=0;Mn<tt;Mn++)ai&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,K,pt+Mn),N.isDepthTexture?(Mt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.get($).__webglTexture,K,Nt+Mn),F.blitFramebuffer(Ze,ft,Pe,be,et,Tt,Pe,be,F.DEPTH_BUFFER_BIT,F.NEAREST)):Mt?F.copyTexSubImage3D(it,K,et,Tt,Nt+Mn,Ze,ft,Pe,be):F.copyTexSubImage2D(it,K,et,Tt,Nt+Mn,Ze,ft,Pe,be);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Mt?N.isDataTexture||N.isData3DTexture?F.texSubImage3D(it,K,et,Tt,Nt,Pe,be,tt,mn,ct,At.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(it,K,et,Tt,Nt,Pe,be,tt,mn,At.data):F.texSubImage3D(it,K,et,Tt,Nt,Pe,be,tt,mn,ct,At):N.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,K,et,Tt,Pe,be,mn,ct,At.data):N.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,K,et,Tt,At.width,At.height,mn,At.data):F.texSubImage2D(F.TEXTURE_2D,K,et,Tt,Pe,be,mn,ct,At);F.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,gn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,rn),K===0&&$.generateMipmaps&&F.generateMipmap(it),Me.unbindTexture()},this.copyTextureToTexture3D=function(N,$,se=null,ae=null,K=0){return N.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,N=arguments[2],$=arguments[3],K=arguments[4]||0),Na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,se,ae,K)},this.initRenderTarget=function(N){Ge.get(N).__webglFramebuffer===void 0&&I.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?I.setTextureCube(N,0):N.isData3DTexture?I.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?I.setTexture2DArray(N,0):I.setTexture2D(N,0),Me.unbindTexture()},this.resetState=function(){C=0,D=0,H=null,Me.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}class gf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(e),this.density=t}clone(){return new gf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _w extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tr,this.environmentIntensity=1,this.environmentRotation=new tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new X;class Dc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Qi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=jt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),o=jt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),o=jt(o,this.array),l=jt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new Ri(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Dc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $h extends ks{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let wo;const Ca=new X,To=new X,Ao=new X,Co=new Ue,ba=new Ue,Z0=new Wt,fc=new X,Ra=new X,pc=new X,jg=new Ue,eh=new Ue,Gg=new Ue;class Wg extends pn{constructor(e=new $h){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new $n;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new yw(t,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new Dc(r,3,0,!1)),wo.setAttribute("uv",new Dc(r,2,3,!1))}this.geometry=wo,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),To.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&To.multiplyScalar(-Ao.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;mc(fc.set(-.5,-.5,0),Ao,u,To,o,l),mc(Ra.set(.5,-.5,0),Ao,u,To,o,l),mc(pc.set(.5,.5,0),Ao,u,To,o,l),jg.set(0,0),eh.set(1,0),Gg.set(1,1);let d=e.ray.intersectTriangle(fc,Ra,pc,!1,Ca);if(d===null&&(mc(Ra.set(-.5,.5,0),Ao,u,To,o,l),eh.set(0,1),d=e.ray.intersectTriangle(fc,pc,Ra,!1,Ca),d===null))return;const h=e.ray.origin.distanceTo(Ca);h<e.near||h>e.far||t.push({distance:h,point:Ca.clone(),uv:bi.getInterpolation(Ca,fc,Ra,pc,jg,eh,Gg,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mc(s,e,t,r,o,l){Co.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(ba.x=l*Co.x-o*Co.y,ba.y=o*Co.x+l*Co.y):ba.copy(Co),s.copy(e),s.x+=ba.x,s.y+=ba.y,s.applyMatrix4(Z0)}class Q0 extends ks{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xg=new Wt,Kh=new hf,gc=new zc,vc=new X;class Sw extends pn{constructor(e=new $n,t=new Q0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),gc.copy(r.boundingSphere),gc.applyMatrix4(o),gc.radius+=l,e.ray.intersectsSphere(gc)===!1)return;Xg.copy(o).invert(),Kh.copy(e.ray).applyMatrix4(Xg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=r.index,v=r.attributes.position;if(m!==null){const y=Math.max(0,u.start),E=Math.min(m.count,u.start+u.count);for(let M=y,w=E;M<w;M++){const _=m.getX(M);vc.fromBufferAttribute(v,_),qg(vc,_,h,o,e,t,this)}}else{const y=Math.max(0,u.start),E=Math.min(v.count,u.start+u.count);for(let M=y,w=E;M<w;M++)vc.fromBufferAttribute(v,M),qg(vc,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function qg(s,e,t,r,o,l,u){const d=Kh.distanceSqToPoint(s);if(d<t){const h=new X;Kh.closestPointToPoint(s,h),h.applyMatrix4(r);const m=o.ray.origin.distanceTo(h);if(m<o.near||m>o.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class jo extends Yn{constructor(e,t,r,o,l,u,d,h,m){super(e,t,r,o,l,u,d,h,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,h=l-1,m;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),m=r[o]-u,m<0)d=o+1;else if(m>0)h=o-1;else{h=o;break}if(o=h,r[o]===u)return o/(l-1);const g=r[o],y=r[o+1]-g,E=(u-g)/y;return(o+E)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),h=t||(u.isVector2?new Ue:new X);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new X,o=[],l=[],u=[],d=new X,h=new Wt;for(let E=0;E<=e;E++){const M=E/e;o[E]=this.getTangentAt(M,new X)}l[0]=new X,u[0]=new X;let m=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),y=Math.abs(o[0].z);g<=m&&(m=g,r.set(1,0,0)),v<=m&&(m=v,r.set(0,1,0)),y<=m&&r.set(0,0,1),d.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),u[E]=u[E-1].clone(),d.crossVectors(o[E-1],o[E]),d.length()>Number.EPSILON){d.normalize();const M=Math.acos(Bn(o[E-1].dot(o[E]),-1,1));l[E].applyMatrix4(h.makeRotationAxis(d,M))}u[E].crossVectors(o[E],l[E])}if(t===!0){let E=Math.acos(Bn(l[0].dot(l[e]),-1,1));E/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(E=-E);for(let M=1;M<=e;M++)l[M].applyMatrix4(h.makeRotationAxis(o[M],E*M)),u[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vf extends nr{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new Ue){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),y=h-this.aX,E=m-this.aY;h=y*g-E*v+this.aX,m=y*v+E*g+this.aY}return r.set(h,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mw extends vf{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function xf(){let s=0,e=0,t=0,r=0;function o(l,u,d,h){s=l,e=d,t=-3*l+3*u-2*d-h,r=2*l-2*u+d+h}return{initCatmullRom:function(l,u,d,h,m){o(u,d,m*(d-l),m*(h-u))},initNonuniformCatmullRom:function(l,u,d,h,m,g,v){let y=(u-l)/m-(d-l)/(m+g)+(d-u)/g,E=(d-u)/g-(h-u)/(g+v)+(h-d)/v;y*=g,E*=g,o(u,d,y,E)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const xc=new X,th=new xf,nh=new xf,ih=new xf;class Ew extends nr{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new X){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),h=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let m,g;this.closed||d>0?m=o[(d-1)%l]:(xc.subVectors(o[0],o[1]).add(o[0]),m=xc);const v=o[d%l],y=o[(d+1)%l];if(this.closed||d+2<l?g=o[(d+2)%l]:(xc.subVectors(o[l-1],o[l-2]).add(o[l-1]),g=xc),this.curveType==="centripetal"||this.curveType==="chordal"){const E=this.curveType==="chordal"?.5:.25;let M=Math.pow(m.distanceToSquared(v),E),w=Math.pow(v.distanceToSquared(y),E),_=Math.pow(y.distanceToSquared(g),E);w<1e-4&&(w=1),M<1e-4&&(M=w),_<1e-4&&(_=w),th.initNonuniformCatmullRom(m.x,v.x,y.x,g.x,M,w,_),nh.initNonuniformCatmullRom(m.y,v.y,y.y,g.y,M,w,_),ih.initNonuniformCatmullRom(m.z,v.z,y.z,g.z,M,w,_)}else this.curveType==="catmullrom"&&(th.initCatmullRom(m.x,v.x,y.x,g.x,this.tension),nh.initCatmullRom(m.y,v.y,y.y,g.y,this.tension),ih.initCatmullRom(m.z,v.z,y.z,g.z,this.tension));return r.set(th.calc(h),nh.calc(h),ih.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new X().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Yg(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+u)*h+(-3*t+3*r-2*l-u)*d+l*s+t}function ww(s,e){const t=1-s;return t*t*e}function Tw(s,e){return 2*(1-s)*s*e}function Aw(s,e){return s*s*e}function Da(s,e,t,r){return ww(s,e)+Tw(s,t)+Aw(s,r)}function Cw(s,e){const t=1-s;return t*t*t*e}function bw(s,e){const t=1-s;return 3*t*t*s*e}function Rw(s,e){return 3*(1-s)*s*s*e}function Pw(s,e){return s*s*s*e}function ka(s,e,t,r,o){return Cw(s,e)+bw(s,t)+Rw(s,r)+Pw(s,o)}class ev extends nr{constructor(e=new Ue,t=new Ue,r=new Ue,o=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Ue){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ka(e,o.x,l.x,u.x,d.x),ka(e,o.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nw extends nr{constructor(e=new X,t=new X,r=new X,o=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new X){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ka(e,o.x,l.x,u.x,d.x),ka(e,o.y,l.y,u.y,d.y),ka(e,o.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tv extends nr{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lw extends nr{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nv extends nr{constructor(e=new Ue,t=new Ue,r=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ue){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(Da(e,o.x,l.x,u.x),Da(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iw extends nr{constructor(e=new X,t=new X,r=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new X){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(Da(e,o.x,l.x,u.x),Da(e,o.y,l.y,u.y),Da(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iv extends nr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),d=l-u,h=o[u===0?u:u-1],m=o[u],g=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return r.set(Yg(d,h.x,m.x,g.x,v.x),Yg(d,h.y,m.y,g.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Ue().fromArray(o))}return this}}var Jh=Object.freeze({__proto__:null,ArcCurve:Mw,CatmullRomCurve3:Ew,CubicBezierCurve:ev,CubicBezierCurve3:Nw,EllipseCurve:vf,LineCurve:tv,LineCurve3:Lw,QuadraticBezierCurve:nv,QuadraticBezierCurve3:Iw,SplineCurve:iv});class Dw extends nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,d=this.curves[l],h=d.getLength(),m=h===0?0:1-u/h;return d.getPointAt(m,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],d=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,h=u.getPoints(d);for(let m=0;m<h.length;m++){const g=h[m];r&&r.equals(g)||(t.push(g),r=g)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new Jh[o.type]().fromJSON(o))}return this}}class $g extends Dw{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new tv(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new nv(this.currentPoint.clone(),new Ue(e,t),new Ue(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const d=new ev(this.currentPoint.clone(),new Ue(e,t),new Ue(r,o),new Ue(l,u));return this.curves.push(d),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new iv(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,d,h){const m=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(e+m,t+g,r,o,l,u,d,h),this}absellipse(e,t,r,o,l,u,d,h){const m=new vf(e,t,r,o,l,u,d,h);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const g=m.getPoint(1);return this.currentPoint.copy(g),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class kc extends $n{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],d=[],h=[],m=new X,g=new Ue;u.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let v=0,y=3;v<=t;v++,y+=3){const E=r+v/t*o;m.x=e*Math.cos(E),m.y=e*Math.sin(E),u.push(m.x,m.y,m.z),d.push(0,0,1),g.x=(u[y]/e+1)/2,g.y=(u[y+1]/e+1)/2,h.push(g.x,g.y)}for(let v=1;v<=t;v++)l.push(v,v+1,0);this.setIndex(l),this.setAttribute("position",new ln(u,3)),this.setAttribute("normal",new ln(d,3)),this.setAttribute("uv",new ln(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ti extends $n{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const m=this;o=Math.floor(o),l=Math.floor(l);const g=[],v=[],y=[],E=[];let M=0;const w=[],_=r/2;let S=0;U(),u===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(g),this.setAttribute("position",new ln(v,3)),this.setAttribute("normal",new ln(y,3)),this.setAttribute("uv",new ln(E,2));function U(){const A=new X,V=new X;let C=0;const D=(t-e)/r;for(let H=0;H<=l;H++){const L=[],P=H/l,B=P*(t-e)+e;for(let Z=0;Z<=o;Z++){const k=Z/o,j=k*h+d,te=Math.sin(j),ie=Math.cos(j);V.x=B*te,V.y=-P*r+_,V.z=B*ie,v.push(V.x,V.y,V.z),A.set(te,D,ie).normalize(),y.push(A.x,A.y,A.z),E.push(k,1-P),L.push(M++)}w.push(L)}for(let H=0;H<o;H++)for(let L=0;L<l;L++){const P=w[L][H],B=w[L+1][H],Z=w[L+1][H+1],k=w[L][H+1];(e>0||L!==0)&&(g.push(P,B,k),C+=3),(t>0||L!==l-1)&&(g.push(B,Z,k),C+=3)}m.addGroup(S,C,0),S+=C}function b(A){const V=M,C=new Ue,D=new X;let H=0;const L=A===!0?e:t,P=A===!0?1:-1;for(let Z=1;Z<=o;Z++)v.push(0,_*P,0),y.push(0,P,0),E.push(.5,.5),M++;const B=M;for(let Z=0;Z<=o;Z++){const j=Z/o*h+d,te=Math.cos(j),ie=Math.sin(j);D.x=L*ie,D.y=_*P,D.z=L*te,v.push(D.x,D.y,D.z),y.push(0,P,0),C.x=te*.5+.5,C.y=ie*.5*P+.5,E.push(C.x,C.y),M++}for(let Z=0;Z<o;Z++){const k=V+Z,j=B+Z;A===!0?g.push(j,j+1,k):g.push(j+1,j,k),H+=3}m.addGroup(S,H,A===!0?1:2),S+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rv extends $g{constructor(e){super(e),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new $g().fromJSON(o))}return this}}const kw={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=sv(s,0,o,t,!0);const u=[];if(!l||l.next===l.prev)return u;let d,h,m,g,v,y,E;if(r&&(l=Bw(s,e,l,t)),s.length>80*t){d=m=s[0],h=g=s[1];for(let M=t;M<o;M+=t)v=s[M],y=s[M+1],v<d&&(d=v),y<h&&(h=y),v>m&&(m=v),y>g&&(g=y);E=Math.max(m-d,g-h),E=E!==0?32767/E:0}return Ha(l,u,t,d,h,E,0),u}};function sv(s,e,t,r,o){let l,u;if(o===Jw(s,e,t,r)>0)for(l=e;l<t;l+=r)u=Kg(l,s[l],s[l+1],u);else for(l=t-r;l>=e;l-=r)u=Kg(l,s[l],s[l+1],u);return u&&Hc(u,u.next)&&(ja(u),u=u.next),u}function Ds(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(Hc(t,t.next)||nn(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Ha(s,e,t,r,o,l,u){if(!s)return;!u&&l&&Ww(s,r,o,l);let d=s,h,m;for(;s.prev!==s.next;){if(h=s.prev,m=s.next,l?Fw(s,r,o,l):Uw(s)){e.push(h.i/t|0),e.push(s.i/t|0),e.push(m.i/t|0),ja(s),s=m.next,d=m.next;continue}if(s=m,s===d){u?u===1?(s=Ow(Ds(s),e,t),Ha(s,e,t,r,o,l,2)):u===2&&zw(s,e,t,r,o,l):Ha(Ds(s),e,t,r,o,l,1);break}}}function Uw(s){const e=s.prev,t=s,r=s.next;if(nn(e,t,r)>=0)return!1;const o=e.x,l=t.x,u=r.x,d=e.y,h=t.y,m=r.y,g=o<l?o<u?o:u:l<u?l:u,v=d<h?d<m?d:m:h<m?h:m,y=o>l?o>u?o:u:l>u?l:u,E=d>h?d>m?d:m:h>m?h:m;let M=r.next;for(;M!==e;){if(M.x>=g&&M.x<=y&&M.y>=v&&M.y<=E&&Po(o,d,l,h,u,m,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Fw(s,e,t,r){const o=s.prev,l=s,u=s.next;if(nn(o,l,u)>=0)return!1;const d=o.x,h=l.x,m=u.x,g=o.y,v=l.y,y=u.y,E=d<h?d<m?d:m:h<m?h:m,M=g<v?g<y?g:y:v<y?v:y,w=d>h?d>m?d:m:h>m?h:m,_=g>v?g>y?g:y:v>y?v:y,S=Zh(E,M,e,t,r),U=Zh(w,_,e,t,r);let b=s.prevZ,A=s.nextZ;for(;b&&b.z>=S&&A&&A.z<=U;){if(b.x>=E&&b.x<=w&&b.y>=M&&b.y<=_&&b!==o&&b!==u&&Po(d,g,h,v,m,y,b.x,b.y)&&nn(b.prev,b,b.next)>=0||(b=b.prevZ,A.x>=E&&A.x<=w&&A.y>=M&&A.y<=_&&A!==o&&A!==u&&Po(d,g,h,v,m,y,A.x,A.y)&&nn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;b&&b.z>=S;){if(b.x>=E&&b.x<=w&&b.y>=M&&b.y<=_&&b!==o&&b!==u&&Po(d,g,h,v,m,y,b.x,b.y)&&nn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;A&&A.z<=U;){if(A.x>=E&&A.x<=w&&A.y>=M&&A.y<=_&&A!==o&&A!==u&&Po(d,g,h,v,m,y,A.x,A.y)&&nn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Ow(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!Hc(o,l)&&ov(o,r,r.next,l)&&Va(o,l)&&Va(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ja(r),ja(r.next),r=s=l),r=r.next}while(r!==s);return Ds(r)}function zw(s,e,t,r,o,l){let u=s;do{let d=u.next.next;for(;d!==u.prev;){if(u.i!==d.i&&Yw(u,d)){let h=av(u,d);u=Ds(u,u.next),h=Ds(h,h.next),Ha(u,e,t,r,o,l,0),Ha(h,e,t,r,o,l,0);return}d=d.next}u=u.next}while(u!==s)}function Bw(s,e,t,r){const o=[];let l,u,d,h,m;for(l=0,u=e.length;l<u;l++)d=e[l]*r,h=l<u-1?e[l+1]*r:s.length,m=sv(s,d,h,r,!1),m===m.next&&(m.steiner=!0),o.push(qw(m));for(o.sort(Hw),l=0;l<o.length;l++)t=Vw(o[l],t);return t}function Hw(s,e){return s.x-e.x}function Vw(s,e){const t=jw(s,e);if(!t)return e;const r=av(t,s);return Ds(r,r.next),Ds(t,t.next)}function jw(s,e){let t=e,r=-1/0,o;const l=s.x,u=s.y;do{if(u<=t.y&&u>=t.next.y&&t.next.y!==t.y){const y=t.x+(u-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=l&&y>r&&(r=y,o=t.x<t.next.x?t:t.next,y===l))return o}t=t.next}while(t!==e);if(!o)return null;const d=o,h=o.x,m=o.y;let g=1/0,v;t=o;do l>=t.x&&t.x>=h&&l!==t.x&&Po(u<m?l:r,u,h,m,u<m?r:l,u,t.x,t.y)&&(v=Math.abs(u-t.y)/(l-t.x),Va(t,s)&&(v<g||v===g&&(t.x>o.x||t.x===o.x&&Gw(o,t)))&&(o=t,g=v)),t=t.next;while(t!==d);return o}function Gw(s,e){return nn(s.prev,s,e.prev)<0&&nn(e.next,s,s.next)<0}function Ww(s,e,t,r){let o=s;do o.z===0&&(o.z=Zh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Xw(o)}function Xw(s){let e,t,r,o,l,u,d,h,m=1;do{for(t=s,s=null,l=null,u=0;t;){for(u++,r=t,d=0,e=0;e<m&&(d++,r=r.nextZ,!!r);e++);for(h=m;d>0||h>0&&r;)d!==0&&(h===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,d--):(o=r,r=r.nextZ,h--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,m*=2}while(u>1);return s}function Zh(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function qw(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Po(s,e,t,r,o,l,u,d){return(o-u)*(e-d)>=(s-u)*(l-d)&&(s-u)*(r-d)>=(t-u)*(e-d)&&(t-u)*(l-d)>=(o-u)*(r-d)}function Yw(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$w(s,e)&&(Va(s,e)&&Va(e,s)&&Kw(s,e)&&(nn(s.prev,s,e.prev)||nn(s,e.prev,e))||Hc(s,e)&&nn(s.prev,s,s.next)>0&&nn(e.prev,e,e.next)>0)}function nn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Hc(s,e){return s.x===e.x&&s.y===e.y}function ov(s,e,t,r){const o=yc(nn(s,e,t)),l=yc(nn(s,e,r)),u=yc(nn(t,r,s)),d=yc(nn(t,r,e));return!!(o!==l&&u!==d||o===0&&_c(s,t,e)||l===0&&_c(s,r,e)||u===0&&_c(t,s,r)||d===0&&_c(t,e,r))}function _c(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yc(s){return s>0?1:s<0?-1:0}function $w(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ov(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Va(s,e){return nn(s.prev,s,s.next)<0?nn(s,e,s.next)>=0&&nn(s,s.prev,e)>=0:nn(s,e,s.prev)<0||nn(s,s.next,e)<0}function Kw(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function av(s,e){const t=new Qh(s.i,s.x,s.y),r=new Qh(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function Kg(s,e,t,r){const o=new Qh(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jw(s,e,t,r){let o=0;for(let l=e,u=t-r;l<t;l+=r)o+=(s[u]-s[l])*(s[l+1]+s[u+1]),u=l;return o}class Ua{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return Ua.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Jg(e),Zg(r,e);let u=e.length;t.forEach(Jg);for(let h=0;h<t.length;h++)o.push(u),u+=t[h].length,Zg(r,t[h]);const d=kw.triangulate(r,o);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function Jg(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class _f extends $n{constructor(e=new rv([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],l=[];for(let d=0,h=e.length;d<h;d++){const m=e[d];u(m)}this.setAttribute("position",new ln(o,3)),this.setAttribute("uv",new ln(l,2)),this.computeVertexNormals();function u(d){const h=[],m=t.curveSegments!==void 0?t.curveSegments:12,g=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1;let y=t.bevelEnabled!==void 0?t.bevelEnabled:!0,E=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:E-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const S=t.extrudePath,U=t.UVGenerator!==void 0?t.UVGenerator:Zw;let b,A=!1,V,C,D,H;S&&(b=S.getSpacedPoints(g),A=!0,y=!1,V=S.computeFrenetFrames(g,!1),C=new X,D=new X,H=new X),y||(_=0,E=0,M=0,w=0);const L=d.extractPoints(m);let P=L.shape;const B=L.holes;if(!Ua.isClockWise(P)){P=P.reverse();for(let fe=0,Se=B.length;fe<Se;fe++){const F=B[fe];Ua.isClockWise(F)&&(B[fe]=F.reverse())}}const k=Ua.triangulateShape(P,B),j=P;for(let fe=0,Se=B.length;fe<Se;fe++){const F=B[fe];P=P.concat(F)}function te(fe,Se,F){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(Se,F)}const ie=P.length,le=k.length;function W(fe,Se,F){let Ve,Te,ke;const Me=fe.x-Se.x,at=fe.y-Se.y,Ge=F.x-fe.x,I=F.y-fe.y,R=Me*Me+at*at,Q=Me*I-at*Ge;if(Math.abs(Q)>Number.EPSILON){const me=Math.sqrt(R),_e=Math.sqrt(Ge*Ge+I*I),pe=Se.x-at/me,Je=Se.y+Me/me,Fe=F.x-I/_e,Oe=F.y+Ge/_e,xt=((Fe-pe)*I-(Oe-Je)*Ge)/(Me*I-at*Ge);Ve=pe+Me*xt-fe.x,Te=Je+at*xt-fe.y;const Ce=Ve*Ve+Te*Te;if(Ce<=2)return new Ue(Ve,Te);ke=Math.sqrt(Ce/2)}else{let me=!1;Me>Number.EPSILON?Ge>Number.EPSILON&&(me=!0):Me<-Number.EPSILON?Ge<-Number.EPSILON&&(me=!0):Math.sign(at)===Math.sign(I)&&(me=!0),me?(Ve=-at,Te=Me,ke=Math.sqrt(R)):(Ve=Me,Te=at,ke=Math.sqrt(R/2))}return new Ue(Ve/ke,Te/ke)}const de=[];for(let fe=0,Se=j.length,F=Se-1,Ve=fe+1;fe<Se;fe++,F++,Ve++)F===Se&&(F=0),Ve===Se&&(Ve=0),de[fe]=W(j[fe],j[F],j[Ve]);const ce=[];let z,re=de.concat();for(let fe=0,Se=B.length;fe<Se;fe++){const F=B[fe];z=[];for(let Ve=0,Te=F.length,ke=Te-1,Me=Ve+1;Ve<Te;Ve++,ke++,Me++)ke===Te&&(ke=0),Me===Te&&(Me=0),z[Ve]=W(F[Ve],F[ke],F[Me]);ce.push(z),re=re.concat(z)}for(let fe=0;fe<_;fe++){const Se=fe/_,F=E*Math.cos(Se*Math.PI/2),Ve=M*Math.sin(Se*Math.PI/2)+w;for(let Te=0,ke=j.length;Te<ke;Te++){const Me=te(j[Te],de[Te],Ve);ge(Me.x,Me.y,-F)}for(let Te=0,ke=B.length;Te<ke;Te++){const Me=B[Te];z=ce[Te];for(let at=0,Ge=Me.length;at<Ge;at++){const I=te(Me[at],z[at],Ve);ge(I.x,I.y,-F)}}}const Be=M+w;for(let fe=0;fe<ie;fe++){const Se=y?te(P[fe],re[fe],Be):P[fe];A?(D.copy(V.normals[0]).multiplyScalar(Se.x),C.copy(V.binormals[0]).multiplyScalar(Se.y),H.copy(b[0]).add(D).add(C),ge(H.x,H.y,H.z)):ge(Se.x,Se.y,0)}for(let fe=1;fe<=g;fe++)for(let Se=0;Se<ie;Se++){const F=y?te(P[Se],re[Se],Be):P[Se];A?(D.copy(V.normals[fe]).multiplyScalar(F.x),C.copy(V.binormals[fe]).multiplyScalar(F.y),H.copy(b[fe]).add(D).add(C),ge(H.x,H.y,H.z)):ge(F.x,F.y,v/g*fe)}for(let fe=_-1;fe>=0;fe--){const Se=fe/_,F=E*Math.cos(Se*Math.PI/2),Ve=M*Math.sin(Se*Math.PI/2)+w;for(let Te=0,ke=j.length;Te<ke;Te++){const Me=te(j[Te],de[Te],Ve);ge(Me.x,Me.y,v+F)}for(let Te=0,ke=B.length;Te<ke;Te++){const Me=B[Te];z=ce[Te];for(let at=0,Ge=Me.length;at<Ge;at++){const I=te(Me[at],z[at],Ve);A?ge(I.x,I.y+b[g-1].y,b[g-1].x+F):ge(I.x,I.y,v+F)}}}ee(),he();function ee(){const fe=o.length/3;if(y){let Se=0,F=ie*Se;for(let Ve=0;Ve<le;Ve++){const Te=k[Ve];Le(Te[2]+F,Te[1]+F,Te[0]+F)}Se=g+_*2,F=ie*Se;for(let Ve=0;Ve<le;Ve++){const Te=k[Ve];Le(Te[0]+F,Te[1]+F,Te[2]+F)}}else{for(let Se=0;Se<le;Se++){const F=k[Se];Le(F[2],F[1],F[0])}for(let Se=0;Se<le;Se++){const F=k[Se];Le(F[0]+ie*g,F[1]+ie*g,F[2]+ie*g)}}r.addGroup(fe,o.length/3-fe,0)}function he(){const fe=o.length/3;let Se=0;ye(j,Se),Se+=j.length;for(let F=0,Ve=B.length;F<Ve;F++){const Te=B[F];ye(Te,Se),Se+=Te.length}r.addGroup(fe,o.length/3-fe,1)}function ye(fe,Se){let F=fe.length;for(;--F>=0;){const Ve=F;let Te=F-1;Te<0&&(Te=fe.length-1);for(let ke=0,Me=g+_*2;ke<Me;ke++){const at=ie*ke,Ge=ie*(ke+1),I=Se+Ve+at,R=Se+Te+at,Q=Se+Te+Ge,me=Se+Ve+Ge;He(I,R,Q,me)}}}function ge(fe,Se,F){h.push(fe),h.push(Se),h.push(F)}function Le(fe,Se,F){ve(fe),ve(Se),ve(F);const Ve=o.length/3,Te=U.generateTopUV(r,o,Ve-3,Ve-2,Ve-1);De(Te[0]),De(Te[1]),De(Te[2])}function He(fe,Se,F,Ve){ve(fe),ve(Se),ve(Ve),ve(Se),ve(F),ve(Ve);const Te=o.length/3,ke=U.generateSideWallUV(r,o,Te-6,Te-3,Te-2,Te-1);De(ke[0]),De(ke[1]),De(ke[3]),De(ke[1]),De(ke[2]),De(ke[3])}function ve(fe){o.push(h[fe*3+0]),o.push(h[fe*3+1]),o.push(h[fe*3+2])}function De(fe){l.push(fe.x),l.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return Qw(t,r,e)}static fromJSON(e,t){const r=[];for(let l=0,u=e.shapes.length;l<u;l++){const d=t[e.shapes[l]];r.push(d)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new Jh[o.type]().fromJSON(o)),new _f(r,e.options)}}const Zw={generateTopUV:function(s,e,t,r,o){const l=e[t*3],u=e[t*3+1],d=e[r*3],h=e[r*3+1],m=e[o*3],g=e[o*3+1];return[new Ue(l,u),new Ue(d,h),new Ue(m,g)]},generateSideWallUV:function(s,e,t,r,o,l){const u=e[t*3],d=e[t*3+1],h=e[t*3+2],m=e[r*3],g=e[r*3+1],v=e[r*3+2],y=e[o*3],E=e[o*3+1],M=e[o*3+2],w=e[l*3],_=e[l*3+1],S=e[l*3+2];return Math.abs(d-g)<Math.abs(u-m)?[new Ue(u,1-h),new Ue(m,1-v),new Ue(y,1-M),new Ue(w,1-S)]:[new Ue(d,1-h),new Ue(g,1-v),new Ue(E,1-M),new Ue(_,1-S)]}};function Qw(s,e,t){if(t.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const l=s[r];t.shapes.push(l.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fa extends $n{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let m=0;const g=[],v=new X,y=new X,E=[],M=[],w=[],_=[];for(let S=0;S<=r;S++){const U=[],b=S/r;let A=0;S===0&&u===0?A=.5/t:S===r&&h===Math.PI&&(A=-.5/t);for(let V=0;V<=t;V++){const C=V/t;v.x=-e*Math.cos(o+C*l)*Math.sin(u+b*d),v.y=e*Math.cos(u+b*d),v.z=e*Math.sin(o+C*l)*Math.sin(u+b*d),M.push(v.x,v.y,v.z),y.copy(v).normalize(),w.push(y.x,y.y,y.z),_.push(C+A,1-b),U.push(m++)}g.push(U)}for(let S=0;S<r;S++)for(let U=0;U<t;U++){const b=g[S][U+1],A=g[S][U],V=g[S+1][U],C=g[S+1][U+1];(S!==0||u>0)&&E.push(b,A,C),(S!==r-1||h<Math.PI)&&E.push(A,V,C)}this.setIndex(E),this.setAttribute("position",new ln(M,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oa extends $n{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],d=[],h=[],m=[],g=new X,v=new X,y=new X;for(let E=0;E<=r;E++)for(let M=0;M<=o;M++){const w=M/o*l,_=E/r*Math.PI*2;v.x=(e+t*Math.cos(_))*Math.cos(w),v.y=(e+t*Math.cos(_))*Math.sin(w),v.z=t*Math.sin(_),d.push(v.x,v.y,v.z),g.x=e*Math.cos(w),g.y=e*Math.sin(w),y.subVectors(v,g).normalize(),h.push(y.x,y.y,y.z),m.push(M/o),m.push(E/r)}for(let E=1;E<=r;E++)for(let M=1;M<=o;M++){const w=(o+1)*E+M-1,_=(o+1)*(E-1)+M-1,S=(o+1)*(E-1)+M,U=(o+1)*E+M;u.push(w,_,U),u.push(_,S,U)}this.setIndex(u),this.setAttribute("position",new ln(d,3)),this.setAttribute("normal",new ln(h,3)),this.setAttribute("uv",new ln(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ot extends ks{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=D0,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vc extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const rh=new Wt,Qg=new X,e0=new X;class yf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pf,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Qg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qg),e0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e0),t.updateMatrixWorld(),rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class e2 extends yf{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,r=Lc*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height,l=e.distance||t.far;(r!==t.fov||o!==t.aspect||l!==t.far)&&(t.fov=r,t.aspect=o,t.far=l,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class t2 extends Vc{constructor(e,t,r=0,o=Math.PI/3,l=0,u=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=r,this.angle=o,this.penumbra=l,this.decay=u,this.map=null,this.shadow=new e2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const t0=new Wt,Pa=new X,sh=new X;class n2 extends yf{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),Pa.setFromMatrixPosition(e.matrixWorld),r.position.copy(Pa),sh.copy(r.position),sh.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(sh),r.updateMatrixWorld(),o.makeTranslation(-Pa.x,-Pa.y,-Pa.z),t0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t0)}}class Sc extends Vc{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new n2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class i2 extends yf{constructor(){super(new X0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class r2 extends Vc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new i2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class s2 extends Vc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class o2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=n0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=n0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function n0(){return performance.now()}const i0=new Wt;class a2{constructor(e,t,r=0,o=1/0){this.ray=new hf(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new ff,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return i0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(i0),this}intersectObject(e,t=!0,r=[]){return ef(e,this,r,t),r.sort(r0),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)ef(e[o],this,r,t);return r.sort(r0),r}}function r0(s,e){return s.distance-e.distance}function ef(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)ef(l[u],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sf);function l2(){const s=document.createElement("canvas");s.width=1024,s.height=512;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,1024,512);t.addColorStop(0,"#6a462b"),t.addColorStop(.45,"#593922"),t.addColorStop(1,"#442a18"),e.fillStyle=t,e.fillRect(0,0,1024,512);for(let o=0;o<240;o++){const l=o/240*512+(Math.random()-.5)*4,u=1+Math.random()*2.8,d=Math.random()>.45;e.fillStyle=d?`rgba(26, 14, 7, ${.06+Math.random()*.14})`:`rgba(176, 122, 74, ${.04+Math.random()*.08})`,e.beginPath(),e.moveTo(0,l);for(let h=0;h<=1024;h+=128){const m=Math.sin(h*.008+o*.25)*3.2;e.lineTo(h,l+m)}e.lineTo(1024,l+u),e.lineTo(0,l+u),e.closePath(),e.fill()}const r=new jo(s);return r.colorSpace=Nn,r.anisotropy=4,r}function c2(){const s=document.createElement("canvas");s.width=512,s.height=512;const e=s.getContext("2d");e.fillStyle="#26201b",e.fillRect(0,0,512,512);for(let r=0;r<6e3;r++){const o=Math.random()*512,l=Math.random()*512,u=Math.random()*.035;e.fillStyle=Math.random()>.5?`rgba(255,240,220,${u})`:`rgba(0,0,0,${u})`,e.fillRect(o,l,2,2)}const t=new jo(s);return t.colorSpace=Nn,t}function u2(){const s=document.createElement("canvas");s.width=512,s.height=680;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,512,680);t.addColorStop(0,"#6c1836"),t.addColorStop(.5,"#4b0f25"),t.addColorStop(1,"#2f0816"),e.fillStyle=t,e.fillRect(0,0,512,680),e.strokeStyle="rgba(243, 198, 130, 0.72)",e.lineWidth=4,e.strokeRect(36,36,440,608),e.strokeStyle="rgba(243, 198, 130, 0.32)",e.lineWidth=2,e.strokeRect(48,48,416,584),e.fillStyle="rgba(245, 212, 160, 0.8)",e.font='600 18px "JetBrains Mono", monospace',e.textAlign="center",e.fillText("CHAPTER",256,220),e.fillStyle="#fff3e2",e.font='bold 64px "Plus Jakarta Sans", sans-serif',e.fillText("Skills",256,322),e.fillStyle="rgba(248, 220, 178, 0.85)",e.font="italic 30px Georgia, serif",e.fillText("The toolbox",256,376),e.fillStyle="rgba(245, 212, 160, 0.55)",e.font='500 16px "JetBrains Mono", monospace',e.fillText("SENKU LOKESH",256,590);const r=new jo(s);return r.colorSpace=Nn,r.anisotropy=4,r}function oh(s,e,t,r="#332614"){const o=document.createElement("canvas");o.width=256,o.height=256;const l=o.getContext("2d");l.fillStyle=s,l.fillRect(0,0,256,256),l.fillStyle="rgba(0,0,0,0.06)",l.fillRect(0,0,256,32),l.fillStyle=r,l.font='700 34px "Caveat", cursive, sans-serif',l.textAlign="center",l.fillText(e,128,124),l.font='600 28px "Caveat", cursive, sans-serif',l.fillText(t,128,168);const u=new jo(o);return u.colorSpace=Nn,u}function s0(s,e){const t=document.createElement("canvas");t.width=128,t.height=128;const r=t.getContext("2d"),o=r.createRadialGradient(64,64,2,64,64,64);return o.addColorStop(0,s),o.addColorStop(.45,e),o.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,128,128),new jo(t)}function o0(s,e,t,r,o){s.fillStyle="#0c1226",s.fillRect(0,0,e,t);const l=s.createRadialGradient(e*.25,t*.2,10,e*.5,t*.5,e*.8);l.addColorStop(0,"rgba(56, 98, 200, 0.14)"),l.addColorStop(1,"rgba(6, 9, 20, 0.28)"),s.fillStyle=l,s.fillRect(0,0,e,t),s.fillStyle="#090d1c",s.fillRect(0,0,e,44),s.fillStyle="rgba(255,255,255,0.06)",s.fillRect(0,44,e,1),["#ff5f56","#ffbd2e","#27c93f"].forEach((y,E)=>{s.fillStyle=y,s.beginPath(),s.arc(28+E*20,22,6,0,Math.PI*2),s.fill()}),s.fillStyle="#121936",s.fillRect(102,8,168,36),s.fillStyle="#f3b15e",s.fillRect(102,8,168,2),s.fillStyle="#d7e0f8",s.font='500 17px "JetBrains Mono", monospace',s.textAlign="left",s.textBaseline="middle",s.fillText("engineer.py",124,26);let d=r;const h=82,m=34;s.font='500 20px "JetBrains Mono", monospace';let g=88,v=h;for(let y=0;y<Ai.length;y++){const E=Ai[y].text,M=h+y*m;if(s.fillStyle="rgba(130, 148, 186, 0.34)",s.textAlign="right",s.fillText(String(y+1),62,M),s.textAlign="left",d<=0&&y>0)break;const w=d>=E.length?E:E.slice(0,Math.max(0,d));d-=E.length+1;let _="#e4eaf7";if(Ai[y].kind==="comment"?_="#64749a":Ai[y].kind==="def"?_="#f6b868":Ai[y].kind==="kv"?_="#7de8d0":Ai[y].kind==="arr"?_="#a5d6ff":Ai[y].kind==="num"&&(_="#f5c27b"),w.includes("=")&&Ai[y].kind==="prop"){const S=w.indexOf("="),U=w.slice(0,S),b=w.slice(S+1);s.fillStyle="#c8d6f4",s.fillText(U,84,M);const A=s.measureText(U).width;s.fillStyle="#7e90ba",s.fillText("=",84+A,M);const V=s.measureText("=").width;s.fillStyle=b.includes('"')?"#87ebd5":"#e4eaf7",s.fillText(b,84+A+V,M)}else if(w.startsWith("class ")){s.fillStyle="#f3b15e",s.fillText("class ",84,M);const S=s.measureText("class ").width;s.fillStyle="#ffffff",s.fillText(w.slice(6),84+S,M)}else s.fillStyle=_,s.fillText(w,84,M);g=84+s.measureText(w).width+3,v=M}o&&(s.fillStyle="#f3b15e",s.fillRect(g,v-12,10,23)),s.fillStyle="#1b3a7a",s.fillRect(0,t-36,e,36),s.fillStyle="#e6f0ff",s.font='600 15px "JetBrains Mono", monospace',s.textAlign="left",s.fillText("  main   Python 3.12   Ln 13   Raipur, India",12,t-18),s.textAlign="right",s.fillStyle="#fde6b8",s.fillText("▸ click screen to zoom & play Bug Runner  ",e-12,t-18)}function d2({lampOn:s,onToggleLamp:e,onClickMonitor:t,onClickBook:r,onClickMug:o}){return f.jsxs("div",{className:`desk-fallback ${s?"lamp-on":"lamp-off"}`,children:[f.jsx("div",{className:"df-wall-glow"}),f.jsxs("svg",{viewBox:"0 0 960 640",className:"df-svg","aria-label":"Interactive developer desk illustration",children:[f.jsxs("defs",{children:[f.jsxs("radialGradient",{id:"dfLampHalo",cx:"44%",cy:"56%",r:"48%",children:[f.jsx("stop",{offset:"0%",stopColor:"#ffcb80",stopOpacity:s?.58:.03}),f.jsx("stop",{offset:"45%",stopColor:"#b96e2c",stopOpacity:s?.2:.01}),f.jsx("stop",{offset:"100%",stopColor:"#06070a",stopOpacity:"0"})]}),f.jsxs("linearGradient",{id:"dfWood",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[f.jsx("stop",{offset:"0%",stopColor:s?"#7e4e28":"#1b1410"}),f.jsx("stop",{offset:"50%",stopColor:s?"#5d371c":"#16110e"}),f.jsx("stop",{offset:"100%",stopColor:s?"#341e10":"#0e0b09"})]})]}),f.jsx("rect",{width:"960",height:"640",fill:"url(#dfLampHalo)"}),f.jsxs("g",{onClick:r,style:{cursor:"pointer"},children:[f.jsx("rect",{x:"190",y:"136",width:"235",height:"12",rx:"2",fill:s?"#6d4425":"#1e1612"}),f.jsx("rect",{x:"215",y:"74",width:"17",height:"62",rx:"1",fill:"#314161",transform:"rotate(-7 223 136)"}),f.jsx("rect",{x:"236",y:"78",width:"16",height:"58",rx:"1",fill:"#9c6a2c",transform:"rotate(-4 244 136)"}),f.jsx("rect",{x:"255",y:"80",width:"14",height:"56",rx:"1",fill:"#70242c",transform:"rotate(-2 262 136)"}),f.jsx("rect",{x:"280",y:"84",width:"128",height:"52",rx:"2",fill:"#0d0e12"})]}),f.jsxs("g",{stroke:"rgba(130,145,180,0.08)",strokeWidth:"10",fill:"none",children:[f.jsx("rect",{x:"695",y:"55",width:"210",height:"230"}),f.jsx("line",{x1:"800",y1:"55",x2:"800",y2:"285"}),f.jsx("line",{x1:"695",y1:"170",x2:"905",y2:"170"})]}),f.jsx("polygon",{points:"270,400 940,382 960,540 245,568",fill:"url(#dfWood)"}),f.jsx("polygon",{points:"245,568 960,540 960,558 245,588",fill:"#1e120a"}),f.jsx("polygon",{points:"480,418 885,406 898,484 468,498",fill:"#1d2028"}),f.jsxs("g",{onClick:e,style:{cursor:"pointer"},children:[f.jsx("ellipse",{cx:"362",cy:"462",rx:"40",ry:"12",fill:s?"#443225":"#161414"}),f.jsx("line",{x1:"362",y1:"458",x2:"368",y2:"305",stroke:"#a68153",strokeWidth:"7",strokeLinecap:"round"}),f.jsx("line",{x1:"368",y1:"305",x2:"452",y2:"328",stroke:"#a68153",strokeWidth:"6",strokeLinecap:"round"}),f.jsx("polygon",{points:"440,318 474,322 492,380 420,374",fill:"#232022"}),s&&f.jsxs(f.Fragment,{children:[f.jsx("ellipse",{cx:"456",cy:"378",rx:"34",ry:"10",fill:"#ffe7b8"}),f.jsx("polygon",{points:"424,378 488,378 585,515 350,515",fill:"rgba(255,198,110,0.16)"})]})]}),f.jsxs("g",{onClick:t,style:{cursor:"pointer"},children:[f.jsx("rect",{x:"615",y:"388",width:"28",height:"46",fill:"#1b1f29"}),f.jsx("rect",{x:"572",y:"428",width:"114",height:"10",rx:"2",fill:"#12151d"}),f.jsx("rect",{x:"498",y:"210",width:"268",height:"184",rx:"8",fill:"#0d1018",stroke:s?"#f3b15e":"#22283a",strokeOpacity:"0.45",strokeWidth:"2.5"}),f.jsx("rect",{x:"506",y:"218",width:"252",height:"168",rx:"3",fill:"#0c1226"}),f.jsx("text",{x:"524",y:"256",fill:"#f3b15e",fontFamily:"monospace",fontSize:"12",children:"class Engineer:"}),f.jsx("text",{x:"536",y:"278",fill:"#87ebd5",fontFamily:"monospace",fontSize:"11",children:'name = "Senku Lokesh"'}),f.jsx("text",{x:"536",y:"298",fill:"#c8d6f4",fontFamily:"monospace",fontSize:"11",children:"cgpa = 9.80"}),f.jsx("text",{x:"536",y:"318",fill:"#a5d6ff",fontFamily:"monospace",fontSize:"11",children:'stack = ["Python","FastAPI"]'}),f.jsx("text",{x:"536",y:"338",fill:"#87ebd5",fontFamily:"monospace",fontSize:"11",children:'status = "Jan 2027 Intern"'}),f.jsx("rect",{x:"506",y:"371",width:"252",height:"15",fill:"#1b3a7a"}),f.jsx("rect",{x:"488",y:"232",width:"32",height:"32",fill:"#f7e58b",transform:"rotate(-7 504 248)"}),f.jsx("rect",{x:"748",y:"226",width:"28",height:"28",fill:"#d99b38",transform:"rotate(5 762 240)"}),f.jsx("rect",{x:"752",y:"264",width:"28",height:"28",fill:"#b85a44",transform:"rotate(-5 766 278)"})]}),f.jsxs("g",{onClick:r,style:{cursor:"pointer"},children:[f.jsx("polygon",{points:"440,468 525,456 544,492 458,506",fill:"#2d171c"}),f.jsx("polygon",{points:"444,454 522,442 540,476 462,490",fill:"#631632",stroke:"#f0c27b",strokeOpacity:"0.6",strokeWidth:"1.2"})]}),f.jsx("polygon",{points:"548,452 728,444 736,474 554,483",fill:"#2b303c"}),f.jsx("g",{onClick:o,style:{cursor:"pointer"},children:f.jsx("rect",{x:"815",y:"404",width:"36",height:"44",rx:"6",fill:s?"#d8cfc5":"#4a4744"})})]})]})}function h2({lampOn:s,zoomTarget:e,paused:t=!1,onToggleLamp:r,onClickMonitor:o,onClickBook:l,onClickMug:u,onClickShelf:d,onToast:h}){const m=Ie.useRef(null),[g,v]=Ie.useState(!1),[y,E]=Ie.useState(null),M=Ie.useRef({lampOn:s,zoomTarget:e,paused:t,onToggleLamp:r,onClickMonitor:o,onClickBook:l,onClickMug:u,onClickShelf:d,onToast:h});return M.current={lampOn:s,zoomTarget:e,paused:t,onToggleLamp:r,onClickMonitor:o,onClickBook:l,onClickMug:u,onClickShelf:d,onToast:h},Ie.useEffect(()=>{const w=m.current;if(!w)return;let _;try{_=new xw({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{v(!0);return}const S=w.clientWidth||window.innerWidth,U=w.clientHeight||window.innerHeight;_.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_.setSize(S,U),_.shadowMap.enabled=!0,_.shadowMap.type=y0,_.toneMapping=M0,_.toneMappingExposure=1.12,w.innerHTML="",w.appendChild(_.domElement);const b=new _w;b.background=new Pt("#06070a"),b.fog=new gf("#06070a",.055);const A=new si(35,S/U,.1,45),V=we=>we<.85?new X(.55,2.3,8.9):we<1.2?new X(-.3,2,8.1):new X(-1.32,1.88,7.65),C=we=>we<.85?new X(.45,.62,-.25):we<1.2?new X(-.1,.72,-.25):new X(-.48,.78,-.22);A.position.copy(V(S/U));const D=C(S/U).clone();A.lookAt(D);const H=l2(),L=c2(),P=u2(),B=s0("rgba(255,232,185,0.95)","rgba(255,168,74,0.35)"),Z=s0("rgba(255,244,230,0.45)","rgba(255,240,220,0.12)"),k=[],j=(we,je,Xt)=>{we.userData={hitId:je,hitLabel:Xt},k.push(we)},te=new Ot({map:L,color:"#4e3f32",roughness:.92,metalness:.02}),ie=new mt(new es(24,12),te);ie.position.set(0,3.2,-1.65),ie.receiveShadow=!0,b.add(ie);const le=new Xn;le.position.set(2.85,2.25,-1.62);const W=new mt(new es(2.15,2.25),new bs({color:"#090e1d"}));le.add(W);const de=new Ot({color:"#14151a",roughness:.7,metalness:.2});[[2.25,.1,.08,0,1.12,.03],[2.25,.1,.08,0,-1.12,.03],[.1,2.34,.08,-1.08,0,.03],[.1,2.34,.08,1.08,0,.03],[2.16,.06,.05,0,.02,.02],[.06,2.24,.05,-.02,0,.02]].forEach(([we,je,Xt,dn,on,In])=>{const bn=new mt(new tn(we,je,Xt),de);bn.position.set(dn,on,In),le.add(bn)}),b.add(le);const z=new Xn;z.position.set(-1.35,2.38,-1.36);const re=new mt(new tn(2.35,.1,.44),new Ot({map:H,color:"#8a5d3b",roughness:.58,metalness:.04}));re.castShadow=!0,re.receiveShadow=!0,z.add(re);const Be=[];[{x:-.82,h:.62,w:.11,d:.32,col:"#2d3d5e",rot:.14},{x:-.68,h:.58,w:.1,d:.31,col:"#a36b2c",rot:.1},{x:-.55,h:.55,w:.095,d:.3,col:"#78252d",rot:.06}].forEach(we=>{const je=new mt(new tn(we.w,we.h,we.d),new Ot({color:we.col,roughness:.52,metalness:.08}));je.position.set(we.x,.05+we.h/2,.02),je.rotation.z=we.rot,je.castShadow=!0,je.receiveShadow=!0,j(je,"shelf","Open shelf notes · About Senku"),z.add(je),Be.push({mesh:je,baseZ:.02})});const he=new mt(new tn(1.18,.52,.05),new Ot({color:"#0d0e13",roughness:.78,metalness:.18}));he.position.set(.32,.31,-.08),he.rotation.x=-.08,he.castShadow=!0,z.add(he),b.add(z);const ye=new Xn,ge=new mt(new tn(6.1,.15,2.75),new Ot({map:H,color:"#8f603c",roughness:.42,metalness:.06}));ge.position.set(.65,-.075,-.15),ge.receiveShadow=!0,ge.castShadow=!0,ye.add(ge);const Le=new Ot({color:"#141110",roughness:.8});[[-2.15,-1.1,.95],[-2.15,-1.1,-1.25],[3.35,-1.1,.95],[3.35,-1.1,-1.25]].forEach(([we,je,Xt])=>{const dn=new mt(new tn(.14,2,.14),Le);dn.position.set(we,je,Xt),ye.add(dn)});const He=new mt(new tn(3.45,.016,1.32),new Ot({color:"#1d2028",roughness:.86,metalness:.04}));He.position.set(1.08,.008,.2),He.receiveShadow=!0,ye.add(He),b.add(ye);const ve=new Xn;ve.position.set(-1.32,0,.12);const De=new Ot({color:"#b88f5a",roughness:.32,metalness:.78}),fe=new Ot({color:"#201e22",roughness:.44,metalness:.38,side:Ci}),Se=new mt(new Ti(.32,.36,.06,32),fe);Se.position.y=.03,Se.castShadow=!0,Se.receiveShadow=!0,j(Se,"lamp","Click to toggle desk lamp"),ve.add(Se);const F=new mt(new Oa(.33,.014,12,32),De);F.rotation.x=Math.PI/2,F.position.y=.055,ve.add(F);const Ve=new mt(new Ti(.028,.032,1.32,16),De);Ve.position.set(-.02,.71,-.02),Ve.rotation.z=-.03,Ve.castShadow=!0,j(Ve,"lamp","Click to toggle desk lamp"),ve.add(Ve);const Te=new mt(new Fa(.06,18,18),De);Te.position.set(0,1.38,-.02),ve.add(Te);const ke=new mt(new Ti(.024,.026,.84,16),De);ke.position.set(.38,1.25,.02),ke.rotation.z=1.26,ke.castShadow=!0,j(ke,"lamp","Click to toggle desk lamp"),ve.add(ke);const Me=new Xn;Me.position.set(.74,1.16,.06),Me.rotation.z=.56,Me.rotation.x=.16,Me.rotation.y=-.18;const at=new mt(new Ti(.07,.11,.12,20),De);at.position.y=.2,Me.add(at);const Ge=new mt(new Ti(.11,.29,.4,28,1,!0),fe);Ge.castShadow=!0,j(Ge,"lamp","Click to toggle desk lamp"),Me.add(Ge);const I=new bs({color:"#ffe3b2",side:qn}),R=new mt(new Ti(.1,.278,.37,24,1,!0),I);Me.add(R);const Q=new mt(new Oa(.286,.01,10,28),De);Q.rotation.x=Math.PI/2,Q.position.y=-.195,Me.add(Q);const me=new bs({color:"#fff7e6"}),_e=new mt(new Fa(.105,16,16),me);_e.position.y=-.16,Me.add(_e);const pe=new Wg(new $h({map:B,color:"#ffcb7e",transparent:!0,opacity:.96,blending:Ia,depthWrite:!1}));pe.scale.set(1.15,1.15,1),pe.position.y=-.22,Me.add(pe);const Je=new br({transparent:!0,depthWrite:!1,blending:Ia,side:Ci,uniforms:{uIntensity:{value:1},uColor:{value:new Pt("#ffbd6a")}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uIntensity;
        uniform vec3 uColor;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          float fresnel = pow(abs(dot(vNormal, vView)), 1.55);
          float vertical = smoothstep(0.0, 0.88, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
          float alpha = fresnel * vertical * 0.16 * uIntensity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `}),Fe=new mt(new Ti(.24,1.15,1.55,32,1,!0),Je);Fe.position.y=-.94,Me.add(Fe),ve.add(Me),b.add(ve);const Oe=new Xn;Oe.position.set(.82,0,-.44),Oe.rotation.y=-.14;const xt=new Ot({color:"#181b24",roughness:.36,metalness:.65}),Ce=new mt(new tn(.76,.036,.5),xt);Ce.position.set(0,.025,.05),Ce.castShadow=!0,Ce.receiveShadow=!0,Oe.add(Ce);const Ke=new mt(new tn(.14,.56,.07),xt);Ke.position.set(0,.3,-.05),Ke.castShadow=!0,Oe.add(Ke);const ot=2.42,lt=1.48,Ye=1.24,_t=new mt(new tn(ot+.1,lt+.1,.075),xt);_t.position.set(0,Ye,0),_t.castShadow=!0,_t.receiveShadow=!0,j(_t,"monitor","Click monitor · Code, Game & Résumé"),Oe.add(_t);const gt=new bs({color:"#ffce8a",transparent:!0,opacity:.72}),Lt=new mt(new tn(.018,lt+.08,.08),gt);Lt.position.set(-2.52/2,Ye,.002),Oe.add(Lt);const Y=document.createElement("canvas");Y.width=1024,Y.height=624;const ze=Y.getContext("2d"),ue=new jo(Y);ue.colorSpace=Nn,ue.anisotropy=4;const xe=new bs({map:ue}),We=new mt(new es(ot,lt),xe);We.position.set(0,Ye,.041),j(We,"monitor","Click monitor · Code, Game & Résumé"),Oe.add(We),[{tex:oh("#f9ea94","Jan 2027","SWE Intern","#3d2f12"),x:-ot/2-.02,y:Ye+lt/2-.22,rot:.12,size:.27},{tex:oh("#d99a36","9.80","CGPA","#2b1b06"),x:ot/2+.03,y:Ye+lt/2-.24,rot:-.07,size:.24},{tex:oh("#b95843","Top 14","Startup CG","#fff2ea"),x:ot/2+.05,y:Ye+.12,rot:.09,size:.24}].forEach(we=>{const je=new mt(new es(we.size,we.size),new Ot({map:we.tex,roughness:.76,metalness:.02}));je.position.set(we.x,we.y,.049),je.rotation.z=we.rot,j(je,"monitor","Click monitor · Zoom in"),Oe.add(je)}),b.add(Oe);const ht=new Xn;ht.position.set(-.34,0,.36);const kt=new mt(new tn(.74,.1,.56),new Ot({color:"#261817",roughness:.52,metalness:.12}));kt.position.y=.05,kt.rotation.y=.18,kt.castShadow=!0,kt.receiveShadow=!0,j(kt,"book","Open 3D Skills Book"),ht.add(kt);const Zt=new mt(new tn(.7,.075,.53),new Ot({color:"#dcd2c0",roughness:.85}));Zt.position.set(.015,.05,.01),Zt.rotation.y=.18,ht.add(Zt);const yt=new Xn;yt.position.set(.02,.145,-.02),yt.rotation.y=.32;const Ln=[new Ot({color:"#ebe2d0",roughness:.8}),new Ot({color:"#3b0a1b",roughness:.4}),new Ot({map:P,roughness:.34,metalness:.18}),new Ot({color:"#3b0a1b",roughness:.4}),new Ot({color:"#ebe2d0",roughness:.8}),new Ot({color:"#ebe2d0",roughness:.8})],cn=new mt(new tn(.68,.088,.52),Ln);cn.castShadow=!0,cn.receiveShadow=!0,j(cn,"book","Open 3D Skills Book"),yt.add(cn),ht.add(yt),b.add(ht);const oi=new Xn;oi.position.set(.92,.02,.38),oi.rotation.y=-.1;const Kn=new mt(new tn(1.52,.052,.54),new Ot({color:"#262933",roughness:.42,metalness:.45}));Kn.position.y=.026,Kn.castShadow=!0,Kn.receiveShadow=!0,j(Kn,"keyboard","Click to tap mechanical keys"),oi.add(Kn);const Pi=new Ot({color:"#3a3f4d",roughness:.55,metalness:.1}),mi=new Ot({color:"#555c6e",roughness:.52,metalness:.08}),ir=new Ot({color:"#e59a47",roughness:.42,metalness:.12}),gi=[],Wi=4,Rr=13;for(let we=0;we<Wi;we++)for(let je=0;je<Rr;je++){if(we===3&&je>=4&&je<=8){if(je!==4)continue;const bn=new mt(new tn(.5,.028,.082),mi);bn.position.set(-.63+6*.106,.062,-.17+we*.112),bn.castShadow=!0,oi.add(bn),gi.push({mesh:bn,baseY:.062,col:6});continue}const Xt=we===0&&je===0,dn=we===2&&je===Rr-1,on=Xt||dn?ir:je===0||je===Rr-1?Pi:mi,In=new mt(new tn(.088,.028,.082),on);In.position.set(-.635+je*.106,.062,-.17+we*.112),In.castShadow=!0,j(In,"keyboard","Click to tap mechanical keys"),oi.add(In),gi.push({mesh:In,baseY:.062,col:je})}b.add(oi);const Ni=new mt(new tn(.46,.018,.36),new Ot({color:"#ddd8ce",roughness:.85}));Ni.position.set(2.05,.026,.02),Ni.rotation.y=.22,Ni.receiveShadow=!0,b.add(Ni);const Xi=new mt(new Fa(.115,20,14),new Ot({color:"#2b2f3a",roughness:.32,metalness:.25}));Xi.scale.set(.86,.42,1.38),Xi.position.set(2.12,.04,.38),Xi.rotation.y=-.16,Xi.castShadow=!0,b.add(Xi);const Cn=new Xn;Cn.position.set(2.85,0,-.18);const rs=new Ot({color:"#9c5633",roughness:.78,metalness:.02}),rr=new mt(new Ti(.24,.17,.42,24),rs);rr.position.y=.21,rr.castShadow=!0,rr.receiveShadow=!0,Cn.add(rr);const Us=new mt(new Ti(.26,.25,.07,24),rs);Us.position.y=.4,Cn.add(Us);const N=new mt(new kc(.22,18),new Ot({color:"#241811",roughness:1}));N.rotation.x=-Math.PI/2,N.position.y=.42,Cn.add(N);const $=new rv;$.moveTo(-.048,0),$.quadraticCurveTo(-.062,.32,0,.72),$.quadraticCurveTo(.062,.32,.048,0),$.closePath();const se=new _f($,{depth:.012,bevelEnabled:!1});[{ang:.1,tilt:.28,s:1.02,col:"#2d5e37",r:.05},{ang:1,tilt:.35,s:.86,col:"#3a7042",r:.08},{ang:1.9,tilt:.25,s:1.1,col:"#264f2f",r:.04},{ang:2.8,tilt:.42,s:.82,col:"#407846",r:.09},{ang:3.7,tilt:.3,s:.94,col:"#2a5634",r:.06},{ang:4.6,tilt:.38,s:.78,col:"#3a7042",r:.08},{ang:5.5,tilt:.22,s:.98,col:"#306139",r:.05}].forEach(we=>{const je=new mt(se,new Ot({color:we.col,roughness:.56,side:Ci}));je.position.set(Math.cos(we.ang)*we.r,.4,Math.sin(we.ang)*we.r),je.rotation.y=-we.ang+Math.PI/2,je.rotation.x=we.tilt,je.scale.setScalar(we.s),je.castShadow=!0,Cn.add(je)}),b.add(Cn);const K=new Xn;K.position.set(2.72,0,.36);const Pe=new Ot({color:"#d5cdc3",roughness:.32,metalness:.05}),be=new mt(new Ti(.145,.132,.3,24),Pe);be.position.y=.15,be.castShadow=!0,be.receiveShadow=!0,j(be,"mug","Warm chai · Click for steam"),K.add(be);const tt=new mt(new Oa(.082,.022,10,20,Math.PI),Pe);tt.rotation.z=-Math.PI/2,tt.position.set(.135,.155,0),K.add(tt);const Ze=new mt(new kc(.128,20),new Ot({color:"#472814",roughness:.15,metalness:.1}));Ze.rotation.x=-Math.PI/2,Ze.position.y=.285,K.add(Ze);const ft=[];for(let we=0;we<6;we++){const je=new Wg(new $h({map:Z,transparent:!0,opacity:0,depthWrite:!1}));je.position.set(0,.32+we*.14,0),K.add(je),ft.push({sprite:je,phase:we/6,speed:.0055+Math.random()*.002})}b.add(K);const pt=34,et=new Float32Array(pt*3);for(let we=0;we<pt;we++)et[we*3]=-1.6+Math.random()*3.8,et[we*3+1]=.15+Math.random()*2.1,et[we*3+2]=-.8+Math.random()*1.6;const Tt=new $n;Tt.setAttribute("position",new Ri(et,3));const Nt=new Q0({map:B,color:"#ffe0ab",size:.065,transparent:!0,opacity:.42,blending:Ia,depthWrite:!1}),At=new Sw(Tt,Nt);b.add(At);const mn=new s2("#222430",.55);b.add(mn);const ct=new t2("#ffc173",32,16,Math.PI*.4,.72,1.35);ct.position.set(-.52,1.15,.22),ct.target.position.set(-.14,0,.26),ct.castShadow=!0,ct.shadow.mapSize.set(1024,1024),ct.shadow.bias=-6e-4,ct.shadow.radius=4,b.add(ct),b.add(ct.target);const it=new Sc("#ffae57",22,12,1.38);it.position.set(-.68,1.48,-.32),b.add(it);const Hn=new Sc("#ffc078",5.8,7.5,1.5);Hn.position.set(.45,.65,1.05),b.add(Hn);const Rt=new Sc("#ffba6e",3.4,4.8,1.6);Rt.position.set(2.2,.9,.9),b.add(Rt);const gn=new Sc("#4c7be0",2.4,4.2,1.7);gn.position.set(.8,1.15,.22),b.add(gn);const Jn=new r2("#4a66a8",.45);Jn.position.set(4.5,4.2,1.2),b.add(Jn);const rn=new a2,ai=new Ue(-99,-99),Mt={x:0,y:0,tx:0,ty:0};let Bt=null,Ht=M.current.lampOn?1:0,Sn=-10,un=0;const Mn=Ai.reduce((we,je)=>we+je.text.length+1,0);let qi=Math.floor(Mn*.76),Fs=0,Ut=!0;const Go=new IntersectionObserver(we=>{var je;Ut=((je=we[0])==null?void 0:je.isIntersecting)??!0},{threshold:.02});Go.observe(w);const Wo=we=>{const je=_.domElement.getBoundingClientRect(),Xt=(we.clientX-je.left)/je.width*2-1,dn=-((we.clientY-je.top)/je.height)*2+1;if(ai.set(Xt,dn),Mt.tx=Xt,Mt.ty=dn,M.current.zoomTarget){Bt=null,E(null),_.domElement.style.cursor="default";return}rn.setFromCamera(ai,A);const on=rn.intersectObjects(k,!1);if(on.length>0){const{hitId:In,hitLabel:bn}=on[0].object.userData;Bt=In,_.domElement.style.cursor="pointer",E({label:bn,x:we.clientX,y:we.clientY})}else Bt!==null&&(Bt=null,E(null),_.domElement.style.cursor="default")},Os=()=>{Bt=null,E(null),Mt.tx=0,Mt.ty=0},Xo=()=>{var je,Xt,dn,on,In,bn;if(!Bt||M.current.zoomTarget)return;const we=M.current;Bt==="lamp"?(Pc(!we.lampOn),(je=we.onToggleLamp)==null||je.call(we)):Bt==="monitor"?(Qr(),(Xt=we.onClickMonitor)==null||Xt.call(we,"code")):Bt==="book"?(dn=we.onClickBook)==null||dn.call(we,0):Bt==="shelf"?(on=we.onClickShelf)==null||on.call(we):Bt==="keyboard"?(Qr(),Sn=performance.now()*.001,(In=we.onToast)==null||In.call(we,"Mechanical click · Python + FastAPI ready")):Bt==="mug"&&(un=1.6,(bn=we.onClickMug)==null||bn.call(we))},sr=_.domElement;sr.addEventListener("pointermove",Wo),sr.addEventListener("pointerleave",Os),sr.addEventListener("click",Xo);const qo=()=>{const we=w.clientWidth||window.innerWidth,je=w.clientHeight||window.innerHeight;A.aspect=we/je,A.updateProjectionMatrix(),_.setSize(we,je)};window.addEventListener("resize",qo);let zs=0;const ss=new o2;o0(ze,1024,624,qi,!0),ue.needsUpdate=!0;const Li=()=>{zs=window.requestAnimationFrame(Li);const we=M.current;if(!Ut||we.paused){ss.getDelta();return}const je=Math.min(ss.getDelta(),.05),Xt=performance.now()*.001;if(Xt-Fs>.07){Fs=Xt,qi+=1,qi>Mn+64&&(qi=Math.floor(Mn*.32));const Et=Math.floor(Xt*2.1)%2===0;o0(ze,1024,624,qi,Et),ue.needsUpdate=!0}const dn=we.lampOn?1:0;Ht+=(dn-Ht)*Math.min(1,je*7.5);const on=we.lampOn?1+Math.sin(Xt*17)*.004:1;ct.intensity=33*Ht*on,it.intensity=23*Ht*on,Hn.intensity=5.8*Ht,Rt.intensity=3.6*Ht,mn.intensity=.26+.3*Ht,pe.material.opacity=.96*Ht,me.color.setRGB(.18+.82*Ht,.16+.79*Ht,.16+.7*Ht),I.color.setRGB(.14+.86*Ht,.12+.75*Ht,.11+.55*Ht),Je.uniforms.uIntensity.value=Ht,gt.opacity=.08+.68*Ht,Nt.opacity=.42*Ht;const In=Bt==="book"?.24:.145,bn=Bt==="book"?.18:.32;yt.position.y+=(In-yt.position.y)*Math.min(1,je*10),yt.rotation.y+=(bn-yt.rotation.y)*Math.min(1,je*10),Be.forEach((Et,Zn)=>{const Ii=Bt==="shelf"?Et.baseZ+.08+Zn*.015:Et.baseZ;Et.mesh.position.z+=(Ii-Et.mesh.position.z)*Math.min(1,je*9)});const or=Xt-Sn;or>=0&&or<1.2?gi.forEach(Et=>{const Zn=Math.abs(Et.col-or*16),Ii=Zn<2.2?Math.cos(Zn/2.2*(Math.PI/2))*.016:0;Et.mesh.position.y=Et.baseY-Ii}):gi.forEach(Et=>{Et.mesh.position.y!==Et.baseY&&(Et.mesh.position.y=Et.baseY)}),un>0&&(un=Math.max(0,un-je*.55)),ft.forEach((Et,Zn)=>{Et.phase=(Et.phase+Et.speed*(1+un*1.4))%1,Et.sprite.position.y=.32+Et.phase*.72,Et.sprite.position.x=Math.sin(Xt*1.4+Zn*1.7)*.05*Et.phase;const Ii=Math.sin(Et.phase*Math.PI),Pr=.14+Et.phase*(.28+un*.12);Et.sprite.scale.set(Pr,Pr,1),Et.sprite.material.opacity=Ii*(.22+un*.24)*(.35+.65*Ht)});const Yo=Tt.getAttribute("position");for(let Et=0;Et<pt;Et++){let Zn=Yo.getY(Et)+je*.032*(.6+Et%4*.2);Zn>2.25&&(Zn=.15),Yo.setY(Et,Zn)}Yo.needsUpdate=!0,Mt.x+=(Mt.tx-Mt.x)*Math.min(1,je*4),Mt.y+=(Mt.ty-Mt.y)*Math.min(1,je*4);const os=new X,ar=new X;if(we.zoomTarget==="monitor")os.set(.42,1.25,2.02),ar.set(.82,1.24,-.44);else if(we.zoomTarget==="book")os.set(-.34,1.35,1.85),ar.set(-.32,.14,.34);else{const Et=V(A.aspect),Zn=C(A.aspect);os.set(Et.x+Mt.x*.18,Et.y+Mt.y*.09,Et.z),ar.copy(Zn)}A.position.lerp(os,Math.min(1,je*5.2)),D.lerp(ar,Math.min(1,je*5.6)),A.lookAt(D),_.render(b,A)};return Li(),()=>{window.cancelAnimationFrame(zs),Go.disconnect(),window.removeEventListener("resize",qo),sr.removeEventListener("pointermove",Wo),sr.removeEventListener("pointerleave",Os),sr.removeEventListener("click",Xo),H.dispose(),L.dispose(),P.dispose(),ue.dispose(),B.dispose(),Z.dispose(),_.dispose()}},[]),g?f.jsx(d2,{lampOn:s,onToggleLamp:r,onClickMonitor:()=>o==null?void 0:o("code"),onClickBook:()=>l==null?void 0:l(0),onClickMug:u}):f.jsxs(f.Fragment,{children:[f.jsx("div",{ref:m,className:"desk-webgl-mount","aria-hidden":"true"}),y&&!e&&f.jsx("div",{className:"desk-cursor-tip",style:{left:y.x+16,top:y.y-12},children:y.label})]})}const Rc=2800,Kt=398,wi=900,bo=480,f2=.56;function p2(){const s=[{x:640,w:96},{x:1320,w:120},{x:1960,w:110}],e=[{x:300,y:298,count:4},{x:485,y:215,count:3},{x:850,y:304,count:3},{x:1030,y:222,count:4},{x:1520,y:296,count:3},{x:1690,y:210,count:3},{x:2140,y:292,count:4},{x:2350,y:212,count:3}],t=[];e.forEach(g=>{for(let v=0;v<g.count;v++)t.push({x:g.x+v*36,y:g.y,w:36,h:32,symbol:v%2===0?"{}":"</>"})});const r=[{x:615,y:322,w:112,h:12,baseX:615,range:52,speed:.022,phase:0},{x:1295,y:308,w:116,h:12,baseX:1295,range:64,speed:.025,phase:1.2},{x:1940,y:312,w:112,h:12,baseX:1940,range:56,speed:.024,phase:2.3}],l=[[190,355],[235,355],[338,256],[374,256],[522,174],[558,174],[688,272],[886,260],[922,260],[1066,180],[1102,180],[1138,180],[1245,352],[1380,258],[1556,252],[1592,252],[1726,168],[1762,168],[1880,352],[2010,260],[2178,248],[2214,248],[2386,168],[2422,168]].map(([g,v],y)=>({x:g,y:v,collected:!1,phase:y*.45})),u=[{x:470,y:Kt-22,minX:330,maxX:600,vx:1.35,alive:!0,squash:0},{x:960,y:Kt-22,minX:780,maxX:1260,vx:-1.55,alive:!0,squash:0},{x:1100,y:200,minX:1038,maxX:1152,vx:.9,alive:!0,squash:0},{x:1640,y:Kt-22,minX:1475,maxX:1915,vx:1.7,alive:!0,squash:0},{x:2220,y:Kt-22,minX:2100,maxX:2490,vx:-1.65,alive:!0,squash:0}],d=[];let h=-40;for(let g=0;g<36;g++){const v=48+g*37%64,y=70+g*53%140;d.push({x:h,w:v,h:y,shade:g%3}),h+=v+g*13%14}const m=[];for(let g=0;g<55;g++)m.push({x:g*197%(wi+200),y:g*83%(Kt-40),r:g%5===0?1.8:1.1,a:.25+g*29%60/100});return{gaps:s,blocks:t,platforms:r,gems:l,bugs:u,buildings:d,stars:m,flagX:Rc-190}}function m2({onExit:s,autoDemo:e=!1}){const t=Ie.useRef(null),r=Ie.useRef({left:!1,right:!1,jump:!1,jumpQueued:!1}),o=Ie.useRef(null),[l,u]=Ie.useState(v_()),[d,h]=Ie.useState("playing"),[m,g]=Ie.useState({hearts:3,gems:0,totalGems:24,score:0,progress:0}),v=()=>{const E=p2();o.current={level:E,player:{x:110,y:Kt-36,w:24,h:34,vx:0,vy:0,facing:1,onGround:!1,jumpsLeft:2,invuln:0,runFrame:0},cameraX:0,hearts:3,gemsCollected:0,score:0,tick:0,particles:[],status:"playing"},h("playing"),g({hearts:3,gems:0,totalGems:E.gems.length,score:0,progress:0})};Ie.useEffect(()=>{v()},[]),Ie.useEffect(()=>{const E=w=>{var _;if(w.key==="Escape"){s==null||s();return}(w.key==="ArrowLeft"||w.key==="a"||w.key==="A")&&(w.preventDefault(),r.current.left=!0),(w.key==="ArrowRight"||w.key==="d"||w.key==="D")&&(w.preventDefault(),r.current.right=!0),(w.key===" "||w.key==="ArrowUp"||w.key==="w"||w.key==="W")&&(w.preventDefault(),r.current.jump||(r.current.jumpQueued=!0),r.current.jump=!0),(w.key==="r"||w.key==="R")&&((_=o.current)==null?void 0:_.status)!=="playing"&&v()},M=w=>{(w.key==="ArrowLeft"||w.key==="a"||w.key==="A")&&(r.current.left=!1),(w.key==="ArrowRight"||w.key==="d"||w.key==="D")&&(r.current.right=!1),(w.key===" "||w.key==="ArrowUp"||w.key==="w"||w.key==="W")&&(r.current.jump=!1)};return window.addEventListener("keydown",E),window.addEventListener("keyup",M),()=>{window.removeEventListener("keydown",E),window.removeEventListener("keyup",M)}},[s]),Ie.useEffect(()=>{const E=t.current;if(!E)return;const M=E.getContext("2d");let w=0;const _=(V,C,D,H=10)=>{const L=o.current;if(L)for(let P=0;P<H;P++){const B=Math.PI*2*P/H+Math.random()*.4,Z=1.6+Math.random()*2.8;L.particles.push({x:V,y:C,vx:Math.cos(B)*Z,vy:Math.sin(B)*Z-1.2,life:24+Math.random()*14,maxLife:38,color:D,size:3+Math.random()*2.5})}},S=(V,C,D)=>{const H=V+C*.5;return D.some(L=>H>L.x+6&&H<L.x+L.w-6)},U=()=>{const V=o.current;if(!V)return;V.tick+=1;const{player:C,level:D}=V;if(D.platforms.forEach(H=>{const L=H.x;H.x=H.baseX+Math.sin(V.tick*H.speed+H.phase)*H.range,H.dx=H.x-L}),V.status==="playing"){let H=r.current.left,L=r.current.right,P=r.current.jumpQueued;if(r.current.jumpQueued=!1,e&&!H&&!L&&!r.current.jump){L=!0;const j=D.gaps.some(le=>le.x-C.x>0&&le.x-C.x<56),te=D.blocks.some(le=>le.x-C.x>10&&le.x-C.x<68&&C.y>le.y),ie=D.bugs.some(le=>le.alive&&le.x-C.x>14&&le.x-C.x<72);(j||te||ie)&&C.onGround&&(P=!0)}const B=4.1;H?(C.vx=-B,C.facing=-1,C.runFrame+=.22):L?(C.vx=B,C.facing=1,C.runFrame+=.22):(C.vx*=.72,Math.abs(C.vx)<.1&&(C.vx=0)),P&&C.jumpsLeft>0&&(C.vy=C.jumpsLeft===2?-11.4:-10.2,C.onGround=!1,C.jumpsLeft-=1,_(C.x+C.w/2,C.y+C.h,"#49e6c7",5),e||lo("jump")),C.vy=Math.min(C.vy+f2,13);const Z=C.y;C.x+=C.vx,C.y+=C.vy,C.x=Math.max(12,Math.min(Rc-C.w-12,C.x)),C.onGround=!1,S(C.x,C.w,D.gaps)||Z+C.h<=Kt+6&&C.y+C.h>=Kt&&(C.y=Kt-C.h,C.vy=0,C.onGround=!0,C.jumpsLeft=2),D.blocks.forEach(j=>{C.x+C.w-3>j.x&&C.x+3<j.x+j.w&&(C.vy>=0&&Z+C.h<=j.y+8&&C.y+C.h>=j.y?(C.y=j.y-C.h,C.vy=0,C.onGround=!0,C.jumpsLeft=2):C.vy<0&&Z>=j.y+j.h-6&&C.y<=j.y+j.h&&(C.y=j.y+j.h,C.vy=1.2))}),D.platforms.forEach(j=>{C.x+C.w-2>j.x&&C.x+2<j.x+j.w&&C.vy>=0&&Z+C.h<=j.y+8&&C.y+C.h>=j.y&&(C.y=j.y-C.h,C.vy=0,C.x+=j.dx||0,C.onGround=!0,C.jumpsLeft=2)}),C.y>bo+40&&(V.hearts-=1,e||lo("hurt"),V.hearts<=0?(V.status="lost",h("lost")):(C.x=Math.max(80,C.x-160),C.y=Kt-110,C.vy=0,C.invuln=80)),C.invuln>0&&(C.invuln-=1),D.gems.forEach(j=>{if(j.collected)return;const te=C.x+C.w/2-j.x,ie=C.y+C.h/2-j.y;te*te+ie*ie<576&&(j.collected=!0,V.gemsCollected+=1,V.score+=100,_(j.x,j.y,"#59f2d2",8),e||lo("gem"))}),D.bugs.forEach(j=>{if(!j.alive){j.squash>0&&(j.squash-=1);return}j.x+=j.vx,(j.x<j.minX||j.x>j.maxX)&&(j.vx*=-1);const te=C.x+C.w>j.x-12&&C.x<j.x+12,ie=C.y+C.h>j.y&&C.y<j.y+22;te&&ie&&(C.vy>0&&Z+C.h<=j.y+12?(j.alive=!1,j.squash=18,C.vy=-8.6,C.jumpsLeft=2,V.score+=200,_(j.x,j.y+10,"#a855f7",12),e||lo("stomp")):C.invuln===0&&(V.hearts-=1,C.invuln=85,C.vy=-6.5,C.vx=-C.facing*4,_(C.x+C.w/2,C.y+14,"#f87171",10),e||lo("hurt"),V.hearts<=0&&(V.status="lost",h("lost"))))}),C.x+C.w>=D.flagX&&(V.score+=500+V.hearts*150,V.status="won",h("won"),_(D.flagX,Kt-80,"#f3b15e",22),_(D.flagX,Kt-60,"#59f2d2",18),e||lo("win"));const k=Math.max(0,Math.min(Rc-wi,C.x-wi*.34));V.cameraX+=(k-V.cameraX)*.12,V.tick%4===0&&g({hearts:Math.max(0,V.hearts),gems:V.gemsCollected,totalGems:D.gems.length,score:V.score,progress:Math.min(1,C.x/D.flagX)})}V.particles=V.particles.filter(H=>(H.x+=H.vx,H.y+=H.vy,H.vy+=.16,H.life-=1,H.life>0))},b=()=>{const V=o.current;if(!V)return;const{player:C,level:D,cameraX:H,tick:L}=V,P=M.createLinearGradient(0,0,0,bo);P.addColorStop(0,"#0c122e"),P.addColorStop(.65,"#131b42"),P.addColorStop(1,"#1a234f"),M.fillStyle=P,M.fillRect(0,0,wi,bo),D.stars.forEach(k=>{const j=((k.x-H*.08+L*.08)%(wi+40)+wi+40)%(wi+40)-20,te=.65+.35*Math.sin(L*.04+k.x);M.fillStyle=`rgba(210, 224, 255, ${k.a*te})`,M.beginPath(),M.arc(j,k.y,k.r,0,Math.PI*2),M.fill()}),M.fillStyle="rgba(180, 200, 255, 0.18)";for(let k=0;k<4;k++){const j=((k*270-H*.15)%(wi+260)+wi+260)%(wi+260)-80;for(let te=0;te<9;te++)M.fillRect(j+te*12,34+te*21,2,2)}D.buildings.forEach(k=>{const j=k.x-H*.28;j+k.w<-20||j>wi+20||(M.fillStyle=k.shade===0?"#18214b":k.shade===1?"#151d42":"#1b2554",M.fillRect(j,Kt-k.h,k.w,k.h),M.fillStyle="rgba(255, 255, 255, 0.025)",M.fillRect(j+8,Kt-k.h+14,k.w-16,10))}),M.save(),M.translate(-Math.floor(H),0);let B=0;const Z=(k,j)=>{j<=k||(M.fillStyle="#242b47",M.fillRect(k,Kt,j-k,bo-Kt),M.fillStyle="#1b2138",M.fillRect(k,Kt+14,j-k,bo-Kt-14),M.fillStyle="#53f0cf",M.fillRect(k,Kt-2,j-k,4),M.fillStyle="rgba(83, 240, 207, 0.22)",M.fillRect(k,Kt-6,j-k,10))};if(D.gaps.forEach(k=>{Z(B,k.x),B=k.x+k.w}),Z(B,Rc),D.blocks.forEach(k=>{M.fillStyle="rgba(0,0,0,0.28)",M.fillRect(k.x+3,k.y+4,k.w,k.h),M.fillStyle="#d96c27",M.fillRect(k.x,k.y,k.w,k.h),M.fillStyle="#f08a3c",M.fillRect(k.x+2,k.y+2,k.w-4,k.h-6),M.strokeStyle="#7c330d",M.lineWidth=1.5,M.strokeRect(k.x+.75,k.y+.75,k.w-1.5,k.h-1.5),M.fillStyle="#4c1d07",M.font='bold 12px "JetBrains Mono", monospace',M.textAlign="center",M.textBaseline="middle",M.fillText(k.symbol,k.x+k.w/2,k.y+k.h/2)}),D.platforms.forEach(k=>{M.fillStyle="#5664b8",M.fillRect(k.x,k.y,k.w,k.h),M.fillStyle="#9aa8ff",M.fillRect(k.x,k.y,k.w,3)}),D.gems.forEach(k=>{if(k.collected)return;const j=Math.sin(L*.08+k.phase)*3.5,te=Math.max(.32,Math.abs(Math.cos(L*.06+k.phase)));M.save(),M.translate(k.x,k.y+j),M.fillStyle="rgba(89, 242, 210, 0.25)",M.beginPath(),M.arc(0,0,12,0,Math.PI*2),M.fill(),M.fillStyle="#5ef4d4",M.beginPath(),M.moveTo(0,-9),M.lineTo(7.5*te,0),M.lineTo(0,9),M.lineTo(-7.5*te,0),M.closePath(),M.fill(),M.fillStyle="#c8fff3",M.beginPath(),M.moveTo(0,-6),M.lineTo(3*te,-1),M.lineTo(0,2),M.lineTo(-3*te,-1),M.closePath(),M.fill(),M.restore()}),D.bugs.forEach(k=>{if(!k.alive){k.squash>0&&(M.fillStyle="#9333ea",M.fillRect(k.x-14,k.y+16,28,6));return}const j=Math.abs(Math.sin(L*.14+k.x*.02))*2.5;M.save(),M.translate(k.x,k.y+11-j),M.fillStyle="#9333ea",M.beginPath(),M.arc(0,0,11,0,Math.PI*2),M.fill(),M.fillStyle="#c084fc",M.beginPath(),M.arc(-3,-4,3.5,0,Math.PI*2),M.fill();const te=k.vx>=0?1:-1;M.fillStyle="#ffffff",M.fillRect(te*2-4,-3,3,4),M.fillRect(te*2+2,-3,3,4),M.fillStyle="#090d20",M.fillRect(te*3-4,-2,1.8,2.2),M.fillRect(te*3+2,-2,1.8,2.2),M.fillStyle="#6b21a8",M.fillRect(-8,9,5,3),M.fillRect(3,9,5,3),M.restore()}),M.fillStyle="#cbd5e1",M.fillRect(D.flagX,Kt-122,5,122),M.fillStyle="#f3b15e",M.beginPath(),M.arc(D.flagX+2.5,Kt-126,6,0,Math.PI*2),M.fill(),M.fillStyle="#f3b15e",M.fillRect(D.flagX+5,Kt-118,84,34),M.fillStyle="#140e06",M.font='bold 11px "JetBrains Mono", monospace',M.textAlign="center",M.fillText("DEPLOY",D.flagX+47,Kt-105),M.font='bold 10px "JetBrains Mono", monospace',M.fillText("200 OK",D.flagX+47,Kt-92),C.invuln===0||Math.floor(C.invuln/5)%2===0){const k=Math.round(C.x),j=Math.round(C.y);C.onGround&&(M.fillStyle="rgba(0,0,0,0.35)",M.fillRect(k+2,j+C.h-2,C.w-4,4)),M.fillStyle="#f3a447",M.fillRect(k+2,j+12,20,15),M.fillStyle="#d98224",M.fillRect(k+2,j+23,20,4),M.fillStyle="#e7b98f",M.fillRect(k+4,j+3,16,11),M.fillStyle="#1b1412",M.fillRect(k+3,j,18,5),M.fillRect(C.facing===1?k+3:k+18,j+4,3,5),M.fillStyle="#111118",M.fillRect(C.facing===1?k+15:k+7,j+7,2.5,3);const te=Math.abs(C.vx)>.3&&C.onGround?Math.sin(C.runFrame*2)*3:0;M.fillStyle="#1e293b",M.fillRect(k+5+te,j+27,5,7),M.fillRect(k+14-te,j+27,5,7)}V.particles.forEach(k=>{M.globalAlpha=Math.max(0,k.life/k.maxLife),M.fillStyle=k.color,M.fillRect(k.x-k.size/2,k.y-k.size/2,k.size,k.size)}),M.globalAlpha=1,M.restore()},A=()=>{U(),b(),w=window.requestAnimationFrame(A)};return w=window.requestAnimationFrame(A),()=>window.cancelAnimationFrame(w)},[e]);const y=()=>{const E=!l;u(E),g_(E)};return f.jsxs("div",{className:"game-shell",children:[f.jsxs("div",{className:"game-hud",children:[f.jsxs("div",{className:"game-hud-left",children:[f.jsx("span",{className:"game-hearts","aria-label":`${m.hearts} lives left`,children:[0,1,2].map(E=>f.jsx("span",{className:`game-heart ${E<m.hearts?"alive":"dead"}`,children:"♥"},E))}),f.jsxs("span",{className:"game-gems",children:[f.jsx("span",{className:"gem-icon",children:"◆"})," ",m.gems,"/",m.totalGems]}),f.jsx("span",{className:"game-score",children:String(m.score).padStart(5,"0")})]}),f.jsx("div",{className:"game-progress-track","aria-label":"Level progress",children:f.jsx("div",{className:"game-progress-fill",style:{width:`${Math.max(4,m.progress*100)}%`}})}),f.jsxs("div",{className:"game-hud-right",children:[f.jsx("button",{type:"button",className:"game-icon-btn",onClick:y,title:l?"Unmute sounds":"Mute sounds","aria-label":l?"Unmute sounds":"Mute sounds",children:l?f.jsx(f_,{size:14}):f.jsx(v0,{size:14})}),f.jsx("button",{type:"button",className:"game-icon-btn",onClick:v,title:"Restart (R)","aria-label":"Restart game",children:f.jsx(g0,{size:13})}),f.jsx("button",{type:"button",className:"game-esc-btn",onClick:s,children:"Esc to exit"})]})]}),f.jsx("canvas",{ref:t,width:wi,height:bo,className:"game-canvas"}),f.jsxs("div",{className:"game-controls-bar",children:[f.jsx("span",{className:"game-key-hint",children:e?"Auto-demo running · Press keys to take control":"← → / A D to run · Space / W to double-jump · Stomp purple bugs"}),f.jsxs("div",{className:"game-touch-btns",children:[f.jsx("button",{type:"button",onPointerDown:()=>r.current.left=!0,onPointerUp:()=>r.current.left=!1,onPointerLeave:()=>r.current.left=!1,"aria-label":"Move left",children:"◀"}),f.jsx("button",{type:"button",onPointerDown:()=>r.current.right=!0,onPointerUp:()=>r.current.right=!1,onPointerLeave:()=>r.current.right=!1,"aria-label":"Move right",children:"▶"}),f.jsx("button",{type:"button",className:"jump-touch",onPointerDown:()=>{r.current.jumpQueued=!0,r.current.jump=!0},onPointerUp:()=>r.current.jump=!1,onPointerLeave:()=>r.current.jump=!1,children:"JUMP"})]})]}),d!=="playing"&&f.jsx("div",{className:"game-end-overlay",children:f.jsxs("div",{className:"game-end-card",children:[f.jsx("p",{className:"game-end-tag",children:d==="won"?"200 OK · SHIPPED":"RUNTIME ERROR"}),f.jsx("h3",{children:d==="won"?"Production Deployed!":"Caught by a bug!"}),f.jsxs("p",{className:"game-end-stats",children:["Gems: ",f.jsxs("strong",{children:[m.gems,"/",m.totalGems]}),"  ·  Score:"," ",f.jsx("strong",{children:String(m.score).padStart(5,"0")})]}),f.jsxs("div",{className:"game-end-actions",children:[f.jsx("button",{type:"button",className:"btn-amber-sm",onClick:v,children:"Play again"}),f.jsx("button",{type:"button",className:"btn-ghost-sm",onClick:s,children:"Back to desk"})]})]})})]})}function g2(s){if(s.kind==="comment")return f.jsx("span",{className:"tok-comment",children:s.text});if(s.kind==="blank")return f.jsx("span",{children:" "});if(s.kind==="def")return f.jsxs(f.Fragment,{children:[f.jsx("span",{className:"tok-kw",children:"class"})," ",f.jsx("span",{className:"tok-type",children:"Engineer"}),":"]});if(s.kind==="brace")return f.jsx("span",{className:"tok-punct",children:s.text});if(s.kind==="kv"){const[e,t]=s.text.split(":"),r=s.text.slice(e.length+1);return f.jsxs(f.Fragment,{children:[f.jsx("span",{className:"tok-str",children:e}),f.jsx("span",{className:"tok-punct",children:":"}),f.jsx("span",{className:"tok-str",children:r})]})}if(s.kind==="num")return f.jsxs(f.Fragment,{children:["    ",f.jsx("span",{className:"tok-prop",children:"cgpa"})," ",f.jsx("span",{className:"tok-punct",children:"="})," ",f.jsx("span",{className:"tok-num",children:"9.80"})," ",f.jsx("span",{className:"tok-comment",children:"# ICFAI University, Raipur"})]});if(s.kind==="arr")return f.jsxs(f.Fragment,{children:["    ",f.jsx("span",{className:"tok-prop",children:"stack"})," ",f.jsx("span",{className:"tok-punct",children:"="})," ",f.jsx("span",{className:"tok-punct",children:"["}),f.jsx("span",{className:"tok-str",children:'"Python"'}),","," ",f.jsx("span",{className:"tok-str",children:'"FastAPI"'}),","," ",f.jsx("span",{className:"tok-str",children:'"React"'}),","," ",f.jsx("span",{className:"tok-str",children:'"PostgreSQL"'}),f.jsx("span",{className:"tok-punct",children:"]"})]});if(s.text.includes("=")){const e=s.text.indexOf("="),t=s.text.slice(0,e),r=s.text.slice(e+1);return f.jsxs(f.Fragment,{children:[f.jsx("span",{className:"tok-prop",children:t}),f.jsx("span",{className:"tok-punct",children:"="}),f.jsx("span",{className:r.trim().startsWith('"')?"tok-str":"tok-punct",children:r})]})}return s.text}function v2({mode:s,onChangeMode:e,onClose:t,tourAutoDemo:r=!1}){const[o,l]=Ie.useState(Ai.length),[u,d]=Ie.useState(1);return Ie.useEffect(()=>{if(!s)return;const h=m=>{m.key==="Escape"&&s!=="game"&&t()};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[s,t]),Ie.useEffect(()=>{if(s==="code"){l(3);const h=window.setInterval(()=>{l(m=>m>=Ai.length?(window.clearInterval(h),m):m+1)},115);return()=>window.clearInterval(h)}},[s]),s?f.jsxs("div",{className:"monitor-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":"Interactive monitor screen",onClick:h=>{h.target===h.currentTarget&&t()},children:[f.jsxs("div",{className:"monitor-mode-bar",children:[f.jsxs("button",{type:"button",className:s==="code"?"is-active":"",onClick:()=>{Qr(),e("code")},children:[f.jsx(t_,{size:13}),f.jsx("span",{children:"engineer.py"})]}),f.jsxs("button",{type:"button",className:s==="game"?"is-active":"",onClick:()=>{Qr(),e("game")},children:[f.jsx(Xm,{size:13}),f.jsx("span",{children:"Bug Runner"})]}),f.jsxs("button",{type:"button",className:s==="resume"?"is-active":"",onClick:()=>{Qr(),e("resume")},children:[f.jsx(p0,{size:13}),f.jsx("span",{children:"Résumé.pdf"})]}),f.jsxs("button",{type:"button",className:"monitor-close-x",onClick:t,"aria-label":"Zoom back out to desk",children:[f.jsx(nf,{size:14}),f.jsx("span",{children:"Back to desk"})]})]}),f.jsxs("div",{className:"monitor-bezel",children:[f.jsx("div",{className:"monitor-lamp-rim","aria-hidden":"true"}),f.jsxs("div",{className:"bezel-note note-tl","aria-hidden":"true",children:[f.jsx("span",{children:"Jan 2027"}),f.jsx("small",{children:"SWE Intern"})]}),f.jsxs("div",{className:"bezel-note note-tr","aria-hidden":"true",children:[f.jsx("span",{children:"9.80"}),f.jsx("small",{children:"CGPA"})]}),f.jsxs("div",{className:"bezel-note note-mr","aria-hidden":"true",children:[f.jsx("span",{children:"Top 14"}),f.jsx("small",{children:"Startup CG"})]}),f.jsxs("div",{className:"monitor-screen-inner",children:[s==="code"&&f.jsxs("div",{className:"ide-view",onClick:()=>e("game"),title:"Click anywhere to play Bug Runner",children:[f.jsxs("div",{className:"ide-titlebar",onClick:h=>h.stopPropagation(),children:[f.jsxs("div",{className:"ide-dots",children:[f.jsx("span",{className:"dot-r",onClick:t,title:"Close"}),f.jsx("span",{className:"dot-y"}),f.jsx("span",{className:"dot-g"})]}),f.jsx("span",{className:"ide-filename",children:"engineer.py"}),f.jsxs("button",{type:"button",className:"ide-play-btn",onClick:()=>{Qr(),e("game")},children:[f.jsx(Xm,{size:12}),f.jsx("span",{children:"Play Bug Runner"})]})]}),f.jsx("div",{className:"ide-code-body",children:Ai.slice(0,o).map((h,m)=>f.jsxs("div",{className:"ide-line",children:[f.jsx("span",{className:"ide-ln",children:m+1}),f.jsxs("code",{children:[g2(h),m===o-1&&f.jsx("span",{className:"ide-cursor"})]})]},m))}),f.jsxs("div",{className:"ide-statusbar",onClick:h=>h.stopPropagation(),children:[f.jsxs("div",{className:"ide-status-left",children:[f.jsx("span",{className:"status-branch",children:"main"}),f.jsx("span",{children:"Python 3.12"}),f.jsxs("span",{children:["Ln ",o,", Col 38"]}),f.jsx("span",{children:"Raipur, India"})]}),f.jsx("button",{type:"button",className:"ide-status-cta",onClick:()=>e("game"),children:"▸ click the screen to play Bug Runner"})]})]}),s==="game"&&f.jsx(m2,{onExit:()=>e("code"),autoDemo:r}),s==="resume"&&f.jsxs("div",{className:"pdf-viewer",children:[f.jsxs("div",{className:"pdf-toolbar",children:[f.jsxs("div",{className:"pdf-toolbar-left",children:[f.jsxs("span",{className:"ide-dots",children:[f.jsx("span",{className:"dot-r",onClick:t,title:"Close"}),f.jsx("span",{className:"dot-y"}),f.jsx("span",{className:"dot-g"})]}),f.jsx("span",{className:"pdf-doc-name",children:"SenkuLokesh_Resume.pdf"})]}),f.jsxs("div",{className:"pdf-toolbar-right",children:[f.jsx("span",{className:"pdf-page-ind",children:"Page 1 / 1"}),f.jsx("button",{type:"button",className:"pdf-tool-btn",onClick:()=>d(h=>Math.max(.8,+(h-.1).toFixed(1))),"aria-label":"Zoom out",children:f.jsx(m_,{size:13})}),f.jsx("button",{type:"button",className:"pdf-tool-btn",onClick:()=>d(h=>Math.min(1.25,+(h+.1).toFixed(1))),"aria-label":"Zoom in",children:f.jsx(p_,{size:13})}),f.jsxs("a",{href:bt.canvaUrl,target:"_blank",rel:"noreferrer",className:"pdf-tool-link",children:[f.jsx(ah,{size:12}),f.jsx("span",{children:"Canva Deck"})]}),f.jsxs("a",{href:bt.resumeFile,download:"SenkuLokesh_Resume.pdf",className:"pdf-download-btn",children:[f.jsx(f0,{size:12}),f.jsx("span",{children:"Download PDF"})]})]})]}),f.jsx("div",{className:"pdf-canvas-scroll",children:f.jsxs("article",{className:"resume-sheet",style:{transform:`scale(${u})`,transformOrigin:"top center"},children:[f.jsxs("header",{className:"rs-header",children:[f.jsxs("div",{children:[f.jsx("h1",{children:"SENKU LOKESH"}),f.jsx("p",{className:"rs-sub",children:"B.Tech Computer Science & Engineering (4th Year)  ·  Software Development Intern Applicant"})]}),f.jsxs("div",{className:"rs-cgpa-badge",children:[f.jsx("strong",{children:"9.80"}),f.jsx("span",{children:"CGPA / 10"})]})]}),f.jsxs("p",{className:"rs-contact-line",children:["Srikakulam, Andhra Pradesh / Raipur, India  ·  +91 6303645747  · "," ",f.jsx("a",{href:`mailto:${bt.universityEmail}`,children:bt.universityEmail}),"  · "," ",f.jsx("a",{href:`mailto:${bt.email}`,children:bt.email}),f.jsx("br",{}),f.jsx("a",{href:bt.linkedinUrl,target:"_blank",rel:"noreferrer",children:"linkedin.com/in/senkulokesh2004"}),"  · "," ",f.jsx("a",{href:bt.githubUrl,target:"_blank",rel:"noreferrer",children:"github.com/LOKESH123999"})]}),f.jsxs("section",{className:"rs-section",children:[f.jsx("h2",{children:"PROFESSIONAL SUMMARY"}),f.jsx("p",{children:"4th-year B.Tech Computer Science undergraduate (9.80 CGPA) with strong foundations in core CS concepts, data structures, Python, and full-stack web development. Experienced in building responsive web applications, voice-first AI tools, and REST APIs using Python, JavaScript, FastAPI, and React.js — seeking a 6-month Software Engineering or Testing internship starting January 2027."})]}),f.jsxs("section",{className:"rs-section",children:[f.jsx("h2",{children:"TECHNICAL SKILLS"}),f.jsxs("div",{className:"rs-grid",children:[f.jsxs("div",{children:[f.jsx("strong",{children:"Programming Languages:"})," Python, JavaScript, SQL, HTML5, CSS3"]}),f.jsxs("div",{children:[f.jsx("strong",{children:"Frameworks & Web Tech:"})," FastAPI, React.js, Node.js, Tailwind CSS, Bootstrap 5, REST APIs"]}),f.jsxs("div",{children:[f.jsx("strong",{children:"Databases & Tools:"})," PostgreSQL, MySQL, SQLite · Git, GitHub, VS Code, Postman, Railway, Netlify, Docker"]}),f.jsxs("div",{children:[f.jsx("strong",{children:"AI & Core CS:"})," NLP, RAG, Voice AI · DSA, OOP, Software Engineering, Web Architecture · English, Telugu"]})]})]}),f.jsxs("section",{className:"rs-section",children:[f.jsx("h2",{children:"WORK EXPERIENCE"}),f.jsxs("div",{className:"rs-item",children:[f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"Artificial Intelligence Intern — Infosys Springboard Virtual 7.0 (Batch 3)"}),f.jsx("span",{children:"Aug 2026 – Oct 2026"})]}),f.jsxs("ul",{children:[f.jsxs("li",{children:["Worked on the 11-module ",f.jsx("em",{children:"“Intelligent Research and Innovation Intelligence Platform for Funding and Patent Discovery”"})," (paper insights, funding discovery, patent clustering, TRL scoring, JWT/RBAC)."]}),f.jsx("li",{children:"Collaborated across agile daily syncs to deliver backend/frontend module components, version control workflows, and the final project presentation."})]})]}),f.jsxs("div",{className:"rs-item",children:[f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"Frontend Web Development Intern — Shripriti Educational & IT Hub"}),f.jsx("span",{children:"Jun 2025 – Aug 2025"})]}),f.jsxs("ul",{children:[f.jsx("li",{children:"Developed, tested, and maintained responsive, cross-browser UIs for the Event X Management web application using HTML5, CSS3, JavaScript, and Bootstrap."}),f.jsx("li",{children:"Integrated REST APIs for dynamic data fetching, resolved UI bugs, and collaborated via Git/GitHub code reviews."})]})]})]}),f.jsxs("section",{className:"rs-section",children:[f.jsx("h2",{children:"PROJECTS & RECOGNITION"}),f.jsxs("div",{className:"rs-item",children:[f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"Blood Donation & Emergency Matching Platform"}),f.jsx("span",{children:"Python · REST APIs · MySQL · Bootstrap 5 · Twilio"})]}),f.jsxs("ul",{children:[f.jsx("li",{children:"Built a responsive emergency blood donor matching platform with real-time donor search, request tracking, and automated Twilio SMS alerts."}),f.jsxs("li",{children:["Recognized among the ",f.jsx("strong",{children:"Top 14 projects at Startup Chhattisgarh"})," for practical civic impact and clean full-stack implementation."]})]})]}),f.jsxs("div",{className:"rs-item",children:[f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"CampusCare — Voice-First Healthcare Assistant (Round 2, India Runs on Voice)"}),f.jsx("span",{children:"React · Tailwind · FastAPI · Docker Compose"})]}),f.jsx("ul",{children:f.jsx("li",{children:"Voice-first web prototype helping hostel students find affordable clinics in Hinglish, English, Telugu, and Odia, with noisy-room fallback controls and emergency keyword routing."})})]}),f.jsxs("div",{className:"rs-item",children:[f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"AI Career Assistant & Resume–JD Matcher"}),f.jsx("span",{children:"Python · Streamlit · NLP · RAG"})]}),f.jsx("ul",{children:f.jsx("li",{children:"Open-source vector-embedding tools scoring resume alignment against job descriptions for Indian B.Tech students."})})]})]}),f.jsxs("section",{className:"rs-section",children:[f.jsx("h2",{children:"EDUCATION"}),f.jsxs("div",{className:"rs-item-head",children:[f.jsx("strong",{children:"B.Tech in Computer Science & Engineering — The ICFAI University, Raipur, Chhattisgarh"}),f.jsx("span",{children:"Expected May 2027  |  9.80 / 10"})]})]})]})})]})]})]})]}):null}function x2({edition:s,initialStep:e=0,onClose:t}){const r=Wm.length,o=r+1,[l,u]=Ie.useState(e),[d,h]=Ie.useState(null),m=Ie.useRef(null);Ie.useEffect(()=>{u(e)},[s,e]);const g=_=>{_<0||_>o||_===l||(h(_>l?"next":"prev"),x0(),window.setTimeout(()=>{u(_),window.setTimeout(()=>h(null),240)},140))};if(Ie.useEffect(()=>{if(!s)return;const _=S=>{S.key==="Escape"&&t(),(S.key==="ArrowRight"||S.key===" ")&&(S.preventDefault(),g(l+1)),S.key==="ArrowLeft"&&(S.preventDefault(),g(l-1))};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)}),!s)return null;const v=s==="resume",y=l>=1&&l<=r,E=y?Wm[l-1]:null,M=_=>{m.current=_.clientX},w=_=>{if(m.current==null)return;const S=_.clientX-m.current;m.current=null,S<-45?g(l+1):S>45&&g(l-1)};return f.jsxs("div",{className:"book-modal-backdrop",role:"dialog","aria-modal":"true","aria-label":v?"Senku Lokesh Résumé Book":"Senku Lokesh Skills Book",onClick:_=>{_.target===_.currentTarget&&t()},children:[f.jsxs("button",{type:"button",className:"book-close-btn",onClick:t,"aria-label":"Close book",children:[f.jsx(nf,{size:16}),f.jsx("span",{children:"Close"})]}),f.jsxs("div",{className:`book-stage ${y?"is-open":"is-closed"} ${d?`flip-${d}`:""}`,onPointerDown:M,onPointerUp:w,children:[l===0&&f.jsxs("div",{className:`hardcover-panel front ${v?"theme-navy":"theme-burgundy"}`,onClick:()=>g(1),role:"button",tabIndex:0,onKeyDown:_=>_.key==="Enter"&&g(1),children:[f.jsx("div",{className:"hc-spine-crease"}),f.jsx("div",{className:"hc-foil-frame",children:v?f.jsxs(f.Fragment,{children:[f.jsx("span",{className:"hc-kicker",children:"RÉSUMÉ  ·  2026"}),f.jsxs("div",{className:"hc-center-navy",children:[f.jsx(za,{size:"lg",color:"#f2ece0"}),f.jsx("h2",{className:"hc-serif-name",children:bt.fullName}),f.jsx("p",{className:"hc-serif-sub",children:bt.role}),f.jsx("p",{className:"hc-stack-tiny",children:"Python · FastAPI · React · PostgreSQL"})]}),f.jsx("span",{className:"hc-prompt",children:"Click or swipe to open →"})]}):f.jsxs(f.Fragment,{children:[f.jsx("span",{className:"hc-kicker",children:"CHAPTER"}),f.jsxs("div",{className:"hc-center-burgundy",children:[f.jsx("h2",{className:"hc-skills-title",children:"Skills"}),f.jsx("p",{className:"hc-skills-sub",children:"The toolbox"})]}),f.jsx("span",{className:"hc-prompt",children:"Click or swipe to open →"})]})}),f.jsx("div",{className:"hc-page-edge"}),v&&f.jsx("span",{className:"hc-ribbon","aria-hidden":"true"})]}),y&&E&&f.jsxs("div",{className:`book-spread ${v?"theme-navy":"theme-burgundy"}`,children:[f.jsxs("div",{className:"book-page page-left",onClick:()=>g(l-1),title:"Previous page",children:[f.jsxs("div",{className:"page-head",children:[f.jsx("span",{children:E.left.header}),f.jsx("span",{children:E.left.pageNum})]}),E.left.title&&f.jsx("h3",{className:"page-display-title",children:E.left.title}),f.jsx("div",{className:"page-blocks",children:E.left.blocks.map(_=>f.jsxs("div",{className:"page-block",children:[f.jsx("h4",{children:_.heading}),f.jsx("p",{children:_.body})]},_.heading))}),f.jsx("span",{className:"page-corner-hint left",children:"← prev"})]}),f.jsx("div",{className:"book-spine-shadow","aria-hidden":"true"}),f.jsxs("div",{className:"book-page page-right",onClick:()=>g(l+1),title:"Next page",children:[f.jsxs("div",{className:"page-head",children:[f.jsx("span",{children:E.right.header}),f.jsx("span",{children:E.right.pageNum})]}),E.right.stats&&f.jsx("div",{className:"page-stat-grid",children:E.right.stats.map(_=>f.jsxs("div",{className:"page-stat-box",children:[f.jsx("strong",{children:_.value}),f.jsx("span",{children:_.label})]},_.label))}),E.right.notes&&f.jsx("div",{className:"page-notes",children:E.right.notes.map(_=>f.jsxs("div",{className:"page-note-item",children:[f.jsxs("span",{className:"page-note-tag",children:["· ",_.tag]}),f.jsx("p",{children:_.text})]},_.tag))}),E.right.blocks&&f.jsx("div",{className:"page-blocks",children:E.right.blocks.map(_=>f.jsxs("div",{className:"page-block",children:[f.jsx("h4",{children:_.heading}),f.jsx("p",{style:{whiteSpace:"pre-line"},children:_.body})]},_.heading))}),f.jsx("span",{className:"page-corner-hint right",children:"next →"})]})]}),l===o&&f.jsx("div",{className:`hardcover-panel back ${v?"theme-navy":"theme-burgundy"}`,onClick:()=>g(0),role:"button",tabIndex:0,onKeyDown:_=>_.key==="Enter"&&g(0),children:f.jsxs("div",{className:"hc-foil-frame back-frame",children:[f.jsx("span",{className:"hc-kicker",children:bt.fullName.toUpperCase()}),f.jsx("div",{className:"hc-back-sig",children:f.jsx(za,{size:"lg",color:"#f5efe6"})}),f.jsxs("span",{className:"hc-back-url",children:["github.com/",bt.githubHandle]}),f.jsx("span",{className:"hc-prompt",children:"Click to return to cover ↺"})]})})]}),f.jsxs("div",{className:"book-controls",children:[f.jsx("button",{type:"button",className:"book-nav-btn",disabled:l===0,onClick:()=>g(l-1),"aria-label":"Previous spread",children:f.jsx(d0,{size:16})}),f.jsx("div",{className:"book-dots",children:["Cover","01–02","03–04","05–06","Back"].map((_,S)=>f.jsx("button",{type:"button",className:`book-dot-pill ${l===S?"is-active":""}`,onClick:()=>g(S),children:_},_))}),f.jsx("button",{type:"button",className:"book-nav-btn",disabled:l===o,onClick:()=>g(l+1),"aria-label":"Next spread",children:f.jsx(h0,{size:16})}),f.jsxs("a",{href:bt.resumeFile,download:"SenkuLokesh_Resume.pdf",className:"book-pdf-btn",children:[f.jsx(f0,{size:13}),f.jsx("span",{children:"PDF"})]})]})]})}function _2({study:s,forceExpanded:e}){const[t,r]=Ie.useState(!1),[o,l]=Ie.useState(2),[u,d]=Ie.useState(!1);Ie.useEffect(()=>{e!==void 0&&r(e)},[e]),Ie.useEffect(()=>{if(u)return;const m=window.setInterval(()=>{l(g=>(g+1)%s.pipeline.length)},1800);return()=>window.clearInterval(m)},[u,s.pipeline.length]);const h=s.pipeline[o];return f.jsxs("article",{className:`case-card ${t?"is-expanded":""}`,children:[f.jsxs("div",{className:"case-card-main",children:[f.jsxs("div",{className:"case-card-copy",children:[f.jsxs("p",{className:"case-eyebrow",children:[s.number,"  ·  ",s.eyebrow]}),f.jsx("h3",{className:"case-title",children:s.title}),f.jsx("p",{className:"case-summary",children:s.summary}),f.jsx("div",{className:"case-metrics",children:s.metrics.map(m=>f.jsxs("div",{className:"case-metric",children:[f.jsx("strong",{children:m.value}),f.jsx("span",{children:m.label})]},m.value))}),f.jsx("div",{className:"case-tags",children:s.tags.map(m=>f.jsx("span",{children:m},m))}),f.jsxs("div",{className:"case-actions-row",children:[f.jsxs("button",{type:"button",className:"case-toggle-btn",onClick:()=>r(m=>!m),"aria-expanded":t,children:[f.jsx("span",{children:t?"Hide the details":"How I did it"}),t?f.jsx(s_,{size:14}):f.jsx(a_,{size:14})]}),f.jsxs("a",{href:s.linkUrl,target:"_blank",rel:"noreferrer",className:"case-ext-link",children:[f.jsx("span",{children:s.linkLabel}),f.jsx(u0,{size:14})]})]})]}),f.jsxs("div",{className:"case-pipeline-col",onMouseEnter:()=>d(!0),onMouseLeave:()=>d(!1),children:[f.jsx("div",{className:"pipeline-track",role:"list","aria-label":`${s.title} pipeline stages`,children:s.pipeline.map((m,g)=>{const v=g===o,y=g===s.pipeline.length-1;return f.jsxs("div",{className:"pipeline-step-wrap",role:"listitem",children:[f.jsx("button",{type:"button",className:`pipeline-node ${v?"is-active":""} ${y?"is-final":""}`,onMouseEnter:()=>l(g),onFocus:()=>l(g),onClick:()=>l(g),children:m.label}),!y&&f.jsx("span",{className:`pipeline-connector ${g<o?"is-lit":""}`,"aria-hidden":"true"})]},m.label)})}),f.jsx("p",{className:"pipeline-caption",children:h.detail},h.label)]})]}),f.jsx("div",{className:`case-drawer ${t?"open":""}`,children:f.jsxs("div",{className:"case-drawer-inner",children:[f.jsxs("div",{className:"case-drawer-grid",children:[f.jsxs("div",{children:[f.jsx("h4",{children:"THE PROBLEM"}),f.jsx("p",{children:s.problem})]}),f.jsxs("div",{children:[f.jsx("h4",{children:"WHAT I DID"}),f.jsx("p",{children:s.whatIDid})]})]}),f.jsxs("div",{className:"case-outcome-strip",children:[f.jsx("span",{children:"OUTCOME"}),f.jsx("p",{children:s.outcome})]})]})})]})}function y2({tourExpandFirst:s=!1}){return f.jsx("section",{id:"work",className:"section-shell work-section",children:f.jsxs("div",{className:"container",children:[f.jsxs("header",{className:"section-header",children:[f.jsx("p",{className:"section-eyebrow",children:"SELECTED WORK"}),f.jsxs("h2",{className:"section-title",children:["Three systems I",f.jsx("br",{}),"owned end to end."]}),f.jsx("p",{className:"section-lead",children:"Internship builds, hackathon prototypes, and civic APIs. Click any pipeline stage or expand a card to inspect the problem, design, and outcome."})]}),f.jsx("div",{className:"case-list",children:Yx.map((e,t)=>f.jsx(_2,{study:e,forceExpanded:t===0&&s?!0:void 0},e.id))})]})})}function S2({type:s}){return s==="campuscare"?f.jsxs("div",{className:"mock-surface mock-chat",children:[f.jsxs("div",{className:"chat-bubble user",children:[f.jsx("span",{className:"cb-author",children:"Student · Hostel B"}),f.jsx("p",{children:"hostel ke paas sasta clinic open hai abhi?"})]}),f.jsxs("div",{className:"chat-bubble cmd",children:[f.jsxs("span",{className:"cb-author",children:[f.jsx(r_,{size:10})," Voice · Hinglish"]}),f.jsx("p",{children:"/triage --fallback-chips --radius 3km"})]}),f.jsxs("div",{className:"chat-bubble ai",children:[f.jsx("span",{className:"cb-author mint",children:"CampusCare"}),f.jsxs("p",{children:["No emergency flags detected. ",f.jsx("strong",{children:"2 affordable clinics"})," open within 1.8 km — ₹150 OPD consultation."]})]}),f.jsxs("div",{className:"chat-bubble user compact",children:[f.jsx("span",{className:"cb-author",children:"Student"}),f.jsxs("p",{children:["@care translate to Telugu ",f.jsx(v0,{size:11,className:"inline-ico"})]})]}),f.jsxs("div",{className:"chat-typing",children:[f.jsx("span",{children:"CampusCare"}),f.jsx("i",{}),f.jsx("i",{}),f.jsx("i",{})]})]}):s==="research"?f.jsx("div",{className:"mock-surface mock-devices",children:f.jsxs("div",{className:"dev-laptop",children:[f.jsxs("div",{className:"dev-bar",children:[f.jsx("span",{}),f.jsx("span",{}),f.jsx("span",{}),f.jsx("small",{children:"research-intel.app · RBAC"})]}),f.jsxs("div",{className:"dev-body",children:[f.jsxs("div",{className:"dev-stat-row",children:[f.jsxs("div",{className:"dev-kpi",children:[f.jsx(d_,{size:11}),f.jsx("span",{children:"Funding Match"}),f.jsx("strong",{children:"94%"})]}),f.jsxs("div",{className:"dev-kpi",children:[f.jsx(l_,{size:11}),f.jsx("span",{children:"TRL Score"}),f.jsx("strong",{children:"Level 6"})]})]}),f.jsxs("div",{className:"dev-bars",children:[f.jsx("span",{style:{height:"42%"}}),f.jsx("span",{style:{height:"68%"}}),f.jsx("span",{style:{height:"55%"}}),f.jsx("span",{style:{height:"88%"},className:"hot"}),f.jsx("span",{style:{height:"74%"}}),f.jsx("span",{style:{height:"94%"},className:"hot"})]}),f.jsx("div",{className:"dev-footer-tag",children:"11 active modules · FastAPI + PostgreSQL"})]})]})}):s==="blood"?f.jsxs("div",{className:"mock-surface mock-blood",children:[f.jsxs("div",{className:"mb-head",children:[f.jsxs("span",{className:"mb-logo",children:[f.jsx(i_,{size:12})," BloodConnect"]}),f.jsx("span",{className:"mb-pill",children:"TOP 14 · CG"})]}),f.jsxs("div",{className:"mb-row",children:[f.jsx("span",{className:"mb-group",children:"O+"}),f.jsxs("div",{className:"mb-info",children:[f.jsx("strong",{children:"Verified Student Donor"}),f.jsx("small",{children:"2.1 km · Raipur · Available now"})]}),f.jsxs("span",{className:"mb-sms",children:[f.jsx(e_,{size:11})," SMS sent"]})]}),f.jsxs("div",{className:"mb-row",children:[f.jsx("span",{className:"mb-group",children:"B+"}),f.jsxs("div",{className:"mb-info",children:[f.jsx("strong",{children:"Community Volunteer"}),f.jsx("small",{children:"3.6 km · Verified · Ready"})]}),f.jsx("span",{className:"mb-sms pending",children:"Queued"})]}),f.jsx("div",{className:"mb-twilio",children:f.jsx("code",{children:"POST /api/alerts/twilio → 200 OK · 2 donors notified"})})]}):s==="jd"?f.jsxs("div",{className:"mock-surface mock-jd",children:[f.jsxs("div",{className:"jd-top",children:[f.jsxs("div",{children:[f.jsx("span",{className:"jd-k",children:"ALIGNMENT SCORE"}),f.jsx("strong",{className:"jd-score",children:"89%"})]}),f.jsx("span",{className:"jd-badge",children:"RAG · Embeddings"})]}),f.jsx("div",{className:"jd-meter",children:f.jsx("div",{className:"jd-meter-fill",style:{width:"89%"}})}),f.jsxs("div",{className:"jd-chips",children:[f.jsx("span",{className:"ok",children:"✓ Python"}),f.jsx("span",{className:"ok",children:"✓ FastAPI"}),f.jsx("span",{className:"ok",children:"✓ React"}),f.jsx("span",{className:"ok",children:"✓ SQL"}),f.jsx("span",{className:"gap",children:"+ Redis"}),f.jsx("span",{className:"gap",children:"+ CI/CD"})]}),f.jsx("p",{className:"jd-note",children:"Matched 14/16 core backend requirements from target SWE intern JD."})]}):f.jsx("div",{className:"mock-surface mock-eventx",children:f.jsxs("div",{className:"ev-frame-pair",children:[f.jsxs("div",{className:"ev-desktop",children:[f.jsxs("div",{className:"ev-nav",children:[f.jsx("b",{children:"EVENT X"}),f.jsx("span",{children:"Live · REST"})]}),f.jsxs("div",{className:"ev-hero-box",children:[f.jsx("strong",{children:"Annual Tech Summit"}),f.jsx("small",{children:"Responsive cross-browser UI · Bootstrap 5"})]}),f.jsxs("div",{className:"ev-mini-cards",children:[f.jsxs("div",{children:[f.jsx("small",{children:"Sessions"}),f.jsx("b",{children:"24"})]}),f.jsxs("div",{children:[f.jsx("small",{children:"Speakers"}),f.jsx("b",{children:"12"})]}),f.jsxs("div",{children:[f.jsx("small",{children:"Tracks"}),f.jsx("b",{children:"4"})]})]})]}),f.jsxs("div",{className:"ev-phone",children:[f.jsx("div",{className:"ev-phone-notch"}),f.jsxs("div",{className:"ev-phone-card",children:[f.jsx("span",{children:"PASS"}),f.jsx("b",{children:"#EX-2025"})]}),f.jsx("div",{className:"ev-phone-line"}),f.jsx("div",{className:"ev-phone-line short"})]})]})})}const M2=["All","AI & Voice","Full-Stack"];function E2(){const[s,e]=Ie.useState("All"),t=Ie.useRef(null),r=s==="All"?Gm:Gm.filter(l=>l.category===s),o=l=>{const u=t.current;u&&u.scrollBy({left:l*480,behavior:"smooth"})};return f.jsxs("section",{id:"projects",className:"section-shell projects-section",children:[f.jsx("div",{className:"container",children:f.jsxs("div",{className:"projects-header-row",children:[f.jsxs("header",{className:"section-header compact",children:[f.jsx("p",{className:"section-eyebrow amber",children:"SIDE PROJECTS"}),f.jsx("h2",{className:"section-title",children:"Things I build after hours."})]}),f.jsxs("div",{className:"projects-toolbar",children:[f.jsx("div",{className:"filter-pills",role:"tablist","aria-label":"Filter projects",children:M2.map(l=>f.jsx("button",{type:"button",role:"tab","aria-selected":s===l,className:s===l?"is-active":"",onClick:()=>e(l),children:l},l))}),f.jsxs("div",{className:"rail-arrows",children:[f.jsx("button",{type:"button",onClick:()=>o(-1),"aria-label":"Scroll projects left",children:f.jsx(Zx,{size:16})}),f.jsx("button",{type:"button",onClick:()=>o(1),"aria-label":"Scroll projects right",children:f.jsx(Qx,{size:16})})]})]})]})}),f.jsx("div",{className:"projects-rail",ref:t,children:r.map((l,u)=>f.jsxs("article",{className:`proj-card ${u===0&&s==="All"?"is-featured":""}`,children:[f.jsx("a",{href:l.url,target:"_blank",rel:"noreferrer",className:"proj-preview-link","aria-label":`Open ${l.title}`,children:f.jsx(S2,{type:l.preview})}),f.jsxs("div",{className:"proj-card-body",children:[f.jsxs("div",{className:"proj-meta-row",children:[f.jsx("span",{className:"proj-eyebrow",children:l.eyebrow}),f.jsxs("a",{href:l.url,target:"_blank",rel:"noreferrer",className:"proj-ext",children:[f.jsx("span",{children:l.linkText}),f.jsx(u0,{size:13})]})]}),f.jsx("h3",{className:"proj-title",children:l.title}),f.jsx("p",{className:"proj-desc",children:l.description}),f.jsx("div",{className:"proj-tags",children:l.tags.map(d=>f.jsx("span",{children:d},d))})]})]},l.id))})]})}function w2(s){if(!s.length)return"";let e=`M ${s[0].x} ${s[0].y}`;for(let t=0;t<s.length-1;t++){const r=s[Math.max(0,t-1)],o=s[t],l=s[t+1],u=s[Math.min(s.length-1,t+2)],d=o.x+(l.x-r.x)/6,h=o.y+(l.y-r.y)/6,m=l.x-(u.x-o.x)/6,g=l.y-(u.y-o.y)/6;e+=` C ${d.toFixed(1)} ${h.toFixed(1)}, ${m.toFixed(1)} ${g.toFixed(1)}, ${l.x} ${l.y}`}return e}function T2({tourStepIndex:s=null}){const[e,t]=Ie.useState(5),[r,o]=Ie.useState(!1),l=Ie.useRef(null),[u,d]=Ie.useState(800),[h,m]=Ie.useState([]),g=Ie.useRef(null),v=Ie.useMemo(()=>w2(pi),[]);Ie.useEffect(()=>{const w=l.current;if(!w)return;const _=w.getTotalLength();d(_);const S=240,U=[];for(let A=0;A<=S;A++){const V=_*A/S,C=w.getPointAtLength(V);U.push({len:V,x:C.x,y:C.y})}const b=pi.map(A=>{let V=0,C=1/0;for(const D of U){const H=(D.x-A.x)**2+(D.y-A.y)**2;H<C&&(C=H,V=D.len)}return V});m(b)},[v]),Ie.useEffect(()=>{if(s!==null){t(s);return}const w=()=>{const _=g.current;if(!_||r)return;const S=_.getBoundingClientRect(),U=_.offsetHeight-window.innerHeight;if(!(U<=120)&&S.top<=0&&S.bottom>=window.innerHeight){const b=Math.max(0,Math.min(1,-S.top/U)),A=Math.round(b*(pi.length-1));t(A)}};return window.addEventListener("scroll",w,{passive:!0}),()=>window.removeEventListener("scroll",w)},[r,s]);const y=w=>{const _=Math.max(0,Math.min(pi.length-1,w));t(_),o(!0),window.clearTimeout(y._t),y._t=window.setTimeout(()=>o(!1),3200)},E=pi[e],M=h.length===pi.length?h[e]:u*e/(pi.length-1);return f.jsx("section",{id:"journey",className:"roadmap-scroll-wrap",ref:g,children:f.jsx("div",{className:"roadmap-sticky",children:f.jsxs("div",{className:"container roadmap-inner",children:[f.jsxs("header",{className:"section-header compact",children:[f.jsx("p",{className:"section-eyebrow amber",children:"THE ROADMAP"}),f.jsx("h2",{className:"section-title",children:"From curiosity to code."})]}),f.jsxs("div",{className:"roadmap-grid",children:[f.jsxs("div",{className:"roadmap-copy",children:[f.jsx("div",{className:"roadmap-year",children:E.year}),f.jsx("p",{className:"roadmap-step-eyebrow",children:E.eyebrow}),f.jsx("h3",{className:"roadmap-step-title",children:E.title}),f.jsx("p",{className:"roadmap-step-org",children:E.org}),f.jsx("p",{className:"roadmap-step-desc",children:E.description}),f.jsxs("div",{className:"roadmap-counter-row",children:[f.jsx("span",{className:"rc-num",children:String(e+1).padStart(2,"0")}),f.jsx("div",{className:"rc-track",children:f.jsx("div",{className:"rc-fill",style:{width:`${(e+1)/pi.length*100}%`}})}),f.jsx("span",{className:"rc-total",children:String(pi.length).padStart(2,"0")}),f.jsxs("div",{className:"rc-arrows",children:[f.jsx("button",{type:"button",disabled:e===0,onClick:()=>y(e-1),"aria-label":"Previous milestone",children:f.jsx(d0,{size:14})}),f.jsx("button",{type:"button",disabled:e===pi.length-1,onClick:()=>y(e+1),"aria-label":"Next milestone",children:f.jsx(h0,{size:14})})]})]})]},E.year),f.jsx("div",{className:"roadmap-wave-wrap",children:f.jsxs("svg",{viewBox:"0 0 660 220",className:"roadmap-svg",role:"group","aria-label":"Career journey timeline curve",children:[f.jsxs("defs",{children:[f.jsxs("filter",{id:"amberGlow",x:"-30%",y:"-30%",width:"160%",height:"160%",children:[f.jsx("feGaussianBlur",{stdDeviation:"4.5",result:"blur"}),f.jsxs("feMerge",{children:[f.jsx("feMergeNode",{in:"blur"}),f.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),f.jsxs("linearGradient",{id:"roadGrad",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[f.jsx("stop",{offset:"0%",stopColor:"#d99142"}),f.jsx("stop",{offset:"65%",stopColor:"#f4bc74"}),f.jsx("stop",{offset:"100%",stopColor:"#ffe5be"})]})]}),f.jsx("path",{d:v,fill:"none",stroke:"rgba(148, 163, 184, 0.16)",strokeWidth:"8",strokeLinecap:"round"}),f.jsx("path",{ref:l,d:v,fill:"none",stroke:"rgba(148, 163, 184, 0.28)",strokeWidth:"1.6",strokeLinecap:"round"}),f.jsx("path",{d:v,fill:"none",stroke:"url(#roadGrad)",strokeWidth:"2.8",strokeLinecap:"round",filter:"url(#amberGlow)",style:{strokeDasharray:u,strokeDashoffset:Math.max(0,u-M),transition:"stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1)"}}),pi.map((w,_)=>{const S=_<=e,U=_===e,b=_%2===1;return f.jsxs("g",{className:`wave-node ${S?"reached":""} ${U?"current":""}`,onClick:()=>y(_),style:{cursor:"pointer"},children:[f.jsx("circle",{cx:w.x,cy:w.y,r:"22",fill:"transparent"}),U&&f.jsx("circle",{cx:w.x,cy:w.y,r:"13",fill:"rgba(244, 188, 116, 0.22)",className:"wave-pulse"}),f.jsx("circle",{cx:w.x,cy:w.y,r:U?6.2:S?4.4:3.8,fill:U?"#fff4e0":S?"#f3b15e":"#0b0e18",stroke:S?"#f3b15e":"rgba(148, 163, 184, 0.45)",strokeWidth:U?2.5:1.6}),f.jsx("text",{x:w.x,y:b?w.y-16:w.y+24,textAnchor:"middle",className:`wave-label ${U?"is-current":S?"is-reached":""}`,children:w.shortLabel})]},w.year)})]})})]}),f.jsx("p",{className:"roadmap-bottom-hint",children:"KEEP SCROLLING OR CLICK A NODE TO TRAVEL THE ROAD"})]})})})}const a0={book:{x:28,y:42,rot:-7,z:2},polaroid:{x:204,y:18,rot:4,z:3},github:{x:392,y:34,rot:-6,z:2},card:{x:298,y:172,rot:-3,z:4},linkedin:{x:208,y:244,rot:5,z:5},sticky:{x:382,y:246,rot:2.5,z:6}};function A2({onOpenResumeBook:s,onToast:e}){const[t,r]=Ie.useState(a0),[o,l]=Ie.useState(10),[u,d]=Ie.useState(!1),[h,m]=Ie.useState(null),[g,v]=Ie.useState(!1),y=Ie.useRef(null),E=Ie.useRef(null),M=async(b,A,V)=>{try{await navigator.clipboard.writeText(A),m(b),e==null||e(`${V} copied to clipboard`),window.setTimeout(()=>m(null),1800)}catch{e==null||e(A)}},w=(b,A)=>{var L,P;if(A.button!==0&&A.pointerType==="mouse")return;const V=y.current;if(!V)return;const C=V.getBoundingClientRect(),D=t[b],H=o+1;l(H),r(B=>({...B,[b]:{...B[b],z:H}})),E.current={id:b,startX:A.clientX,startY:A.clientY,origX:D.x,origY:D.y,matW:C.width,matH:C.height,didDrag:!1},(P=(L=A.currentTarget).setPointerCapture)==null||P.call(L,A.pointerId)},_=b=>{const A=E.current;if(!A)return;const V=b.clientX-A.startX,C=b.clientY-A.startY;if((Math.abs(V)>4||Math.abs(C)>4)&&(A.didDrag=!0,v(!0)),!A.didDrag)return;const D=530/Math.max(300,A.matW),H=400/Math.max(260,A.matH),L=Math.max(-14,Math.min(410,A.origX+V*D)),P=Math.max(-10,Math.min(295,A.origY+C*H));r(B=>({...B,[A.id]:{...B[A.id],x:L,y:P}}))},S=(b,A)=>{const V=E.current;E.current=null,V&&V.id===b&&!V.didDrag&&A&&A()},U=()=>{Qr(),r(a0),v(!1),d(!1)};return f.jsx("section",{id:"contact",className:"section-shell contact-section",children:f.jsxs("div",{className:"container",children:[f.jsxs("div",{className:"contact-grid",children:[f.jsxs("div",{className:"contact-left",children:[f.jsx("p",{className:"section-eyebrow",children:"ABOUT & CONTACT"}),f.jsxs("h2",{className:"contact-title",children:["Let's ",f.jsx("span",{className:"italic-amber",children:"talk."})]}),f.jsx("p",{className:"contact-lead",children:"Everything about me is on this desk. Drag things around, open the résumé book, flip my card, or stamp your way to LinkedIn."}),f.jsxs("div",{className:"contact-rows",children:[f.jsxs("div",{className:"contact-row",children:[f.jsx("span",{className:"cr-label",children:"EMAIL"}),f.jsxs("button",{type:"button",className:"cr-value copyable",onClick:()=>M("email",bt.email,"Email"),title:"Click to copy email",children:[f.jsx("span",{children:bt.email}),h==="email"?f.jsx(Md,{size:13,className:"mint"}):f.jsx(Ed,{size:13})]})]}),f.jsxs("div",{className:"contact-row",children:[f.jsx("span",{className:"cr-label",children:"CAMPUS"}),f.jsxs("button",{type:"button",className:"cr-value copyable",onClick:()=>M("uni",bt.universityEmail,"University email"),title:"Click to copy university email",children:[f.jsx("span",{children:bt.universityEmail}),h==="uni"?f.jsx(Md,{size:13,className:"mint"}):f.jsx(Ed,{size:13})]})]}),f.jsxs("div",{className:"contact-row",children:[f.jsx("span",{className:"cr-label",children:"PHONE"}),f.jsxs("button",{type:"button",className:"cr-value copyable",onClick:()=>M("phone",bt.phone,"Phone number"),title:"Click to copy phone number",children:[f.jsx("span",{children:bt.phone}),h==="phone"?f.jsx(Md,{size:13,className:"mint"}):f.jsx(Ed,{size:13})]})]}),f.jsxs("div",{className:"contact-row",children:[f.jsx("span",{className:"cr-label",children:"LINKEDIN"}),f.jsxs("a",{href:bt.linkedinUrl,target:"_blank",rel:"noreferrer",className:"cr-value",children:[f.jsx("span",{children:bt.linkedinHandle}),f.jsx(ah,{size:12})]})]}),f.jsxs("div",{className:"contact-row",children:[f.jsx("span",{className:"cr-label",children:"GITHUB"}),f.jsxs("a",{href:bt.githubUrl,target:"_blank",rel:"noreferrer",className:"cr-value",children:[f.jsx("span",{children:bt.githubHandle}),f.jsx(ah,{size:12})]})]})]})]}),f.jsxs("div",{className:"contact-desk-wrap",children:[f.jsxs("div",{className:"desk-mat",ref:y,"aria-label":"Interactive draggable desk",children:[f.jsx("div",{className:"desk-mat-lamp-glow","aria-hidden":"true"}),g&&f.jsxs("button",{type:"button",className:"desk-reset-btn",onClick:U,children:[f.jsx(g0,{size:11}),f.jsx("span",{children:"Reset desk"})]}),f.jsxs("div",{className:"desk-prop prop-resume-book",style:{left:`${t.book.x/530*100}%`,top:`${t.book.y/400*100}%`,transform:`rotate(${t.book.rot}deg)`,zIndex:t.book.z},onPointerDown:b=>w("book",b),onPointerMove:_,onPointerUp:()=>S("book",s),title:"Drag to move · Click to open 3D Résumé Book",role:"button",tabIndex:0,onKeyDown:b=>b.key==="Enter"&&s(),children:[f.jsx("div",{className:"mini-book-spine"}),f.jsxs("div",{className:"mini-book-frame",children:[f.jsx("span",{className:"mini-book-kicker",children:"RÉSUMÉ · 2026"}),f.jsxs("div",{className:"mini-book-mid",children:[f.jsx(za,{size:"sm",color:"#f2ece0"}),f.jsx("small",{children:"Full-Stack & AI"})]}),f.jsx("span",{className:"mini-book-cta",children:"Open the book ↗"})]}),f.jsx("span",{className:"mini-book-ribbon","aria-hidden":"true"})]}),f.jsxs("div",{className:"desk-prop prop-polaroid",style:{left:`${t.polaroid.x/530*100}%`,top:`${t.polaroid.y/400*100}%`,transform:`rotate(${t.polaroid.rot}deg)`,zIndex:t.polaroid.z},onPointerDown:b=>w("polaroid",b),onPointerMove:_,onPointerUp:()=>S("polaroid",()=>e==null?void 0:e("Senku Lokesh · B.Tech CSE (9.80 CGPA) · Raipur")),title:"Drag Polaroid photo",children:[f.jsx("div",{className:"polaroid-img-wrap",children:f.jsx("img",{src:bt.portraitFile,alt:"Senku Lokesh portrait",draggable:"false"})}),f.jsx("span",{className:"polaroid-caption",children:"Raipur, 2026"})]}),f.jsxs("div",{className:"desk-prop prop-github",style:{left:`${t.github.x/530*100}%`,top:`${t.github.y/400*100}%`,transform:`rotate(${t.github.rot}deg)`,zIndex:t.github.z},onPointerDown:b=>w("github",b),onPointerMove:_,onPointerUp:()=>S("github",()=>window.open(bt.githubUrl,"_blank","noopener,noreferrer")),title:"Drag or click to open GitHub",role:"button",tabIndex:0,onKeyDown:b=>b.key==="Enter"&&window.open(bt.githubUrl,"_blank","noopener,noreferrer"),children:[f.jsx(n_,{size:28,strokeWidth:2.1}),f.jsx("span",{children:"GitHub"})]}),f.jsx("div",{className:`desk-prop prop-bizcard ${u?"is-flipped":""}`,style:{left:`${t.card.x/530*100}%`,top:`${t.card.y/400*100}%`,transform:`rotate(${t.card.rot}deg)`,zIndex:t.card.z},onPointerDown:b=>w("card",b),onPointerMove:_,onPointerUp:()=>S("card",()=>{Qr(),d(b=>!b)}),title:"Drag to move · Click to flip card",role:"button",tabIndex:0,onKeyDown:b=>b.key==="Enter"&&d(A=>!A),children:f.jsxs("div",{className:"bizcard-inner",children:[f.jsxs("div",{className:"bizcard-face front",children:[f.jsx(za,{size:"sm",color:"#eef2ff"}),f.jsx("span",{className:"bc-role",children:"FULL-STACK & AI ENGINEER"}),f.jsx("span",{className:"bc-mail",children:bt.email}),f.jsx("span",{className:"bc-hint",children:"flip ↻"})]}),f.jsxs("div",{className:"bizcard-face back",children:[f.jsx("span",{className:"bc-role",children:"DIRECT CONTACT"}),f.jsx("span",{className:"bc-line",children:bt.phone}),f.jsx("span",{className:"bc-line",children:"9.80 CGPA · ICFAI '27"}),f.jsx("a",{href:bt.canvaUrl,target:"_blank",rel:"noreferrer",className:"bc-canva",onPointerDown:b=>b.stopPropagation(),onClick:b=>b.stopPropagation(),children:"Canva Deck ↗"})]})]})}),f.jsx("div",{className:"desk-prop prop-linkedin",style:{left:`${t.linkedin.x/530*100}%`,top:`${t.linkedin.y/400*100}%`,transform:`rotate(${t.linkedin.rot}deg)`,zIndex:t.linkedin.z},onPointerDown:b=>w("linkedin",b),onPointerMove:_,onPointerUp:()=>S("linkedin",()=>window.open(bt.linkedinUrl,"_blank","noopener,noreferrer")),title:"Drag or click to stamp your way to LinkedIn",role:"button",tabIndex:0,onKeyDown:b=>b.key==="Enter"&&window.open(bt.linkedinUrl,"_blank","noopener,noreferrer"),children:f.jsxs("div",{className:"stamp-inner",children:[f.jsx("strong",{children:"in"}),f.jsx("span",{children:"LINKEDIN"})]})}),f.jsxs("div",{className:"desk-prop prop-sticky",style:{left:`${t.sticky.x/530*100}%`,top:`${t.sticky.y/400*100}%`,transform:`rotate(${t.sticky.rot}deg)`,zIndex:t.sticky.z},onPointerDown:b=>w("sticky",b),onPointerMove:_,onPointerUp:()=>S("sticky"),title:"Drag sticky note",children:[f.jsx("p",{children:"Open to 6-month SWE, Backend & AI Internship roles."}),f.jsx("small",{children:"JAN 2027 · REMOTE / INDIA"})]})]}),f.jsx("p",{className:"desk-mat-caption",children:"Drag any item · Click book, card, or stamps to interact"})]})]}),f.jsxs("footer",{className:"site-footer",children:[f.jsxs("span",{children:["© 2026 ",bt.fullName]}),f.jsx("span",{children:"Raipur & Srikakulam, India · Built with React & Three.js"})]})]})})}const C2=[{id:"home",label:"Home"},{id:"work",label:"Work"},{id:"projects",label:"Projects"},{id:"journey",label:"Journey"},{id:"contact",label:"Contact"}];function b2({activeSection:s,visible:e,istTime:t,onNavigate:r}){return f.jsxs("nav",{className:`bottom-pill ${e?"is-visible":""}`,"aria-label":"Quick section navigation",children:[C2.map(o=>{const l=s===o.id;return f.jsx("button",{type:"button",className:`bottom-pill-btn ${l?"is-active":""}`,onClick:()=>r(o.id),children:o.label},o.id)}),f.jsx("span",{className:"bottom-pill-divider","aria-hidden":"true"}),f.jsxs("span",{className:"bottom-pill-clock",title:"Local time in Raipur, India (IST)",children:[f.jsx("span",{className:"status-dot small"}),t]})]})}function l0(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),r=e%60;return`${t}:${String(r).padStart(2,"0")}`}function R2({active:s,playing:e,chapterIdx:t,chapterProgress:r,speed:o,onTogglePlay:l,onPrev:u,onNext:d,onJump:h,onToggleSpeed:m,onStop:g}){if(!s)return null;const v=Mr.reduce((w,_)=>w+_.duration,0),E=Mr.slice(0,t).reduce((w,_)=>w+_.duration,0)+Mr[t].duration*r,M=Mr[t];return f.jsxs("div",{className:"tour-bar",role:"region","aria-label":"Guided portfolio tour controls",children:[f.jsx("div",{className:"tour-segments",children:Mr.map((w,_)=>{const S=_<t?100:_===t?r*100:0;return f.jsx("button",{type:"button",className:`tour-seg ${_===t?"is-current":""}`,style:{flex:w.duration},onClick:()=>h(_),title:`${_+1}. ${w.label}`,"aria-label":`Jump to ${w.label}`,children:f.jsx("span",{className:"tour-seg-fill",style:{width:`${S}%`}})},w.id)})}),f.jsxs("div",{className:"tour-controls-row",children:[f.jsxs("div",{className:"tour-controls-left",children:[f.jsx("button",{type:"button",className:"tour-ico-btn",onClick:l,"aria-label":e?"Pause tour":"Resume tour",children:e?f.jsx(o_,{size:14,fill:"currentColor"}):f.jsx(m0,{size:14,fill:"currentColor"})}),f.jsx("button",{type:"button",className:"tour-ico-btn",onClick:u,"aria-label":"Previous chapter",children:f.jsx(c_,{size:13})}),f.jsx("button",{type:"button",className:"tour-ico-btn",onClick:d,"aria-label":"Next chapter",children:f.jsx(u_,{size:13})}),f.jsxs("span",{className:"tour-time",children:[l0(E)," / ",l0(v)]}),f.jsxs("span",{className:"tour-chapter-pill",children:[String(t+1).padStart(2,"0")," · ",M.label]})]}),f.jsxs("div",{className:"tour-controls-right",children:[f.jsxs("button",{type:"button",className:"tour-speed-btn",onClick:m,title:"Toggle playback speed",children:[o,"×"]}),f.jsx("button",{type:"button",className:"tour-ico-btn",onClick:g,"aria-label":"Exit tour",title:"Exit tour (Esc)",children:f.jsx(nf,{size:15})})]})]})]})}function Mc(s=!0){try{const t=new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:!0}).toLowerCase();return s?`${t} IST`:t}catch{return s?"5:30 pm IST":"5:30 pm"}}function P2(){const[s,e]=Ie.useState(()=>Mc(!0)),[t,r]=Ie.useState(()=>Mc(!1)),[o,l]=Ie.useState(!0),[u,d]=Ie.useState(!1),[h,m]=Ie.useState(null),[g,v]=Ie.useState(null),[y,E]=Ie.useState({edition:null,step:0}),[M,w]=Ie.useState("home"),[_,S]=Ie.useState(!1),[U,b]=Ie.useState(null),A=Ie.useRef(null),[V,C]=Ie.useState(!1),[D,H]=Ie.useState(!0),[L,P]=Ie.useState(0),[B,Z]=Ie.useState(0),[k,j]=Ie.useState(1),[te,ie]=Ie.useState(!1),[le,W]=Ie.useState(null),de=Ie.useRef(null),ce=Ie.useCallback(ve=>{b(ve),window.clearTimeout(A.current),A.current=window.setTimeout(()=>b(null),2400)},[]);Ie.useEffect(()=>{const ve=window.setInterval(()=>{e(Mc(!0)),r(Mc(!1))},15e3);return()=>window.clearInterval(ve)},[]),Ie.useEffect(()=>{const ve=["home","work","projects","journey","contact"],De=()=>{const fe=window.scrollY;S(fe>window.innerHeight*.55);let Se="home";for(const F of ve){const Ve=document.getElementById(F);if(!Ve)continue;Ve.getBoundingClientRect().top<=window.innerHeight*.42&&(Se=F)}w(Se)};return window.addEventListener("scroll",De,{passive:!0}),De(),()=>window.removeEventListener("scroll",De)},[]);const z=Ie.useCallback(()=>{window.clearTimeout(de.current),v(null),E({edition:null,step:0}),m(null)},[]),re=Ie.useCallback((ve="code",De=!1)=>{window.clearTimeout(de.current),d(!1),E({edition:null,step:0}),l(!0),window.scrollY<window.innerHeight*.55&&!De?(m("monitor"),de.current=window.setTimeout(()=>{v(ve)},280)):v(ve)},[]),Be=Ie.useCallback((ve="skills",De=0)=>{window.clearTimeout(de.current),d(!1),v(null),x0(),window.scrollY<window.innerHeight*.55&&ve==="skills"?(m("book"),de.current=window.setTimeout(()=>{E({edition:ve,step:De})},220)):E({edition:ve,step:De})},[]),ee=Ie.useCallback(ve=>{z(),d(!1),l(!0);const De=document.getElementById(ve);De&&De.scrollIntoView({behavior:"smooth",block:"start"})},[z]),he=Ie.useCallback(ve=>{d(De=>{const fe=typeof ve=="boolean"?ve:!De;return l(!fe),fe&&(v(null),E({edition:null,step:0}),m(null)),fe})},[]),ye=Ie.useCallback(()=>{C(!1),H(!1),Z(0),ie(!1),W(null),d(!1),l(!0),z()},[z]),ge=Ie.useCallback(ve=>{var fe,Se,F,Ve;const De=Mr[ve];De&&(window.clearTimeout(de.current),ie(!1),W(null),De.id==="hero"?(d(!1),l(!0),v(null),E({edition:null,step:0}),m(null),window.scrollTo({top:0,behavior:"smooth"})):De.id==="code"?(d(!1),l(!0),E({edition:null,step:0}),window.scrollTo({top:0,behavior:"smooth"}),m("monitor"),de.current=window.setTimeout(()=>v("code"),300)):De.id==="lights"?(v(null),E({edition:null,step:0}),m(null),window.scrollTo({top:0,behavior:"smooth"}),l(!1),d(!0)):De.id==="book"?(d(!1),l(!0),v(null),m("book"),E({edition:"skills",step:0})):De.id==="game"?(d(!1),l(!0),E({edition:null,step:0}),m("monitor"),v("game")):De.id==="resume"?(d(!1),l(!0),E({edition:null,step:0}),m("monitor"),v("resume")):De.id==="work"?(d(!1),l(!0),v(null),E({edition:null,step:0}),m(null),(fe=document.getElementById("work"))==null||fe.scrollIntoView({behavior:"smooth",block:"start"})):De.id==="projects"?(d(!1),v(null),E({edition:null,step:0}),m(null),(Se=document.getElementById("projects"))==null||Se.scrollIntoView({behavior:"smooth",block:"start"})):De.id==="roadmap"?(d(!1),v(null),E({edition:null,step:0}),m(null),W(0),(F=document.getElementById("journey"))==null||F.scrollIntoView({behavior:"smooth",block:"start"})):De.id==="contact"&&(d(!1),v(null),E({edition:null,step:0}),m(null),(Ve=document.getElementById("contact"))==null||Ve.scrollIntoView({behavior:"smooth",block:"start"})))},[]),Le=Ie.useCallback(()=>{C(!0),H(!0),P(0),Z(0),ge(0)},[ge]);Ie.useEffect(()=>{if(!V||!D)return;let ve=performance.now(),De=0;const fe=Se=>{const F=(Se-ve)/1e3*k;ve=Se;const Ve=Mr[L];Z(Te=>{const ke=Te+F/Ve.duration;if(Ve.id==="book"&&(ke>.32&&ke<.72?E(Me=>Me.step===0?{edition:"skills",step:2}:Me):ke>=.72&&E(Me=>Me.step===2?{edition:"skills",step:4}:Me)),Ve.id==="work"&&ke>.42&&ie(!0),Ve.id==="roadmap"){const Me=Math.min(pi.length-1,Math.floor(ke*pi.length));W(Me)}if(ke>=1){if(L+1<Mr.length){const Me=L+1;return P(Me),ge(Me),0}return window.setTimeout(()=>{ye(),window.scrollTo({top:0,behavior:"smooth"}),ce("Tour complete · Explore anything on the desk!")},0),1}return ke}),De=window.requestAnimationFrame(fe)};return De=window.requestAnimationFrame(fe),()=>window.cancelAnimationFrame(De)},[V,D,L,k,ge,ye,ce]),Ie.useEffect(()=>{if(!V)return;const ve=De=>{De.key==="Escape"&&ye()};return window.addEventListener("keydown",ve),()=>window.removeEventListener("keydown",ve)},[V,ye]);const He=ve=>{const De=Math.max(0,Math.min(Mr.length-1,ve));P(De),Z(0),ge(De)};return f.jsxs("div",{className:`portfolio-root ${u?"is-lights-off":""}`,children:[f.jsx(__,{menuOpen:u,lampOn:o,tourActive:V,onToggleMenu:he,onNavigate:ee,onOpenResume:()=>re("resume"),onToggleTour:()=>V?ye():Le(),onGoHome:()=>{V&&ye(),ee("home")}}),f.jsxs("main",{className:`main-canvas ${u?"is-blurred":""}`,children:[f.jsxs("section",{id:"home",className:"hero-section",children:[f.jsxs("div",{className:"hero-scene-layer",children:[f.jsx(h2,{lampOn:o,zoomTarget:h,paused:!!(g||y.edition),onToggleLamp:()=>{l(ve=>{const De=!ve;return ce(De?"Desk lamp on":"Desk lamp dimmed"),De})},onClickMonitor:ve=>re(ve),onClickBook:ve=>Be("skills",ve),onClickShelf:()=>Be("skills",1),onClickMug:()=>ce("Warm chai steam · Fueled by 9.80 CGPA energy"),onToast:ce}),f.jsx("div",{className:`hero-vignette ${o?"lamp-on":"lamp-off"}`,"aria-hidden":"true"})]}),f.jsx("div",{className:`container hero-content-wrap ${h?"is-zooming":""}`,children:f.jsxs("div",{className:"hero-copy",children:[f.jsxs("div",{className:"status-pill",children:[f.jsx("span",{className:"status-dot"}),f.jsxs("span",{children:[bt.statusShort,"  ·  ",bt.location,"  ·  ",s]})]}),f.jsxs("h1",{className:"hero-title",children:["Hi, I'm",f.jsx("br",{}),bt.firstName,"."]}),f.jsx("p",{className:"hero-subtitle",children:bt.headline}),f.jsx("p",{className:"hero-body",children:bt.summary}),f.jsxs("div",{className:"hero-cta-row",children:[f.jsx("button",{type:"button",className:"btn-primary-amber",onClick:()=>ee("work"),children:"See my work"}),f.jsx("button",{type:"button",className:"btn-secondary-dark",onClick:()=>re("resume"),children:"Open my résumé"})]}),f.jsx("ul",{className:"hero-stack-row","aria-label":"Core stack",children:bt.coreStack.map(ve=>f.jsx("li",{children:ve},ve))})]})}),f.jsxs("div",{className:`hero-desk-hints ${h?"is-hidden":""}`,children:[f.jsx("span",{className:"hdh-label",children:"DESK"}),f.jsxs("button",{type:"button",onClick:()=>{Pc(!o),l(ve=>!ve)},children:["Lamp ",o?"on":"off"]}),f.jsx("button",{type:"button",onClick:()=>re("code"),children:"Code"}),f.jsx("button",{type:"button",onClick:()=>re("game"),children:"Bug Runner"}),f.jsx("button",{type:"button",onClick:()=>Be("skills",0),children:"Skills book"})]})]}),f.jsx(y2,{tourExpandFirst:te}),f.jsx(E2,{}),f.jsx(T2,{tourStepIndex:le}),f.jsx(A2,{onOpenResumeBook:()=>Be("resume",0),onToast:ce})]}),f.jsx(b2,{activeSection:M,visible:_&&!V&&!g&&!y.edition&&!u,istTime:t,onNavigate:ee}),f.jsx(v2,{mode:g,onChangeMode:ve=>v(ve),onClose:z,tourAutoDemo:V&&g==="game"}),f.jsx(x2,{edition:y.edition,initialStep:y.step,onClose:z}),f.jsx(R2,{active:V,playing:D,chapterIdx:L,chapterProgress:B,speed:k,onTogglePlay:()=>H(ve=>!ve),onPrev:()=>He(L-1),onNext:()=>He(L+1),onJump:He,onToggleSpeed:()=>j(ve=>ve===1?2:1),onStop:ye}),f.jsx("div",{className:`micro-toast ${U?"is-shown":""}`,role:"status","aria-live":"polite",children:U})]})}qx.createRoot(document.getElementById("root")).render(f.jsx(Hx.StrictMode,{children:f.jsx(P2,{})}));
