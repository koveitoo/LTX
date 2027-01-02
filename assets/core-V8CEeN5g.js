function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,ee=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,te=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),ne=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},re=/-\w/g,w=ne(e=>e.replace(re,e=>e.slice(1).toUpperCase())),ie=/\B([A-Z])/g,ae=ne(e=>e.replace(ie,`-$1`).toLowerCase()),oe=ne(e=>e.charAt(0).toUpperCase()+e.slice(1)),se=ne(e=>e?`on${oe(e)}`:``),T=(e,t)=>!Object.is(e,t),ce=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},le=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ue=e=>{let t=parseFloat(e);return isNaN(t)?e:t},de=e=>{let t=g(e)?Number(e):NaN;return isNaN(t)?e:t},fe,pe=()=>fe||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function me(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?ve(r):me(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var he=/;(?![^(]*\))/g,ge=/:([^]+)/,_e=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ve(e){let t={};return e.replace(_e,e=>e.startsWith(`/*`)?``:e).split(he).forEach(e=>{if(e){let n=e.split(ge);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ye(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=ye(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var be=e(`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);function xe(e){return!!e||e===``}function Se(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=Ee(e[i],t[i],n);return r}function Ce(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&Ee(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function we(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?Ce(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=e.hasOwnProperty(r),a=t.hasOwnProperty(r);if(i&&!a||!i&&a||!Ee(e[r],t[r],n))return!1}return String(e)===String(t)}function Te(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function Ee(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?Te(e,t,n,Se):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:Te(e,t,n,we):String(e)===String(t))))}function De(e,t){return e.findIndex(e=>Ee(e,t))}var Oe=e=>!!(e&&e.__v_isRef===!0),ke=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Oe(e)?ke(e.value):JSON.stringify(e,Ae,2):String(e),Ae=(e,t)=>Oe(t)?Ae(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[je(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>je(e))}:_(t)?je(t):v(t)&&!d(t)&&!C(t)?String(t):t,je=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,Me,Ne=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Me&&(Me.active?(this.parent=Me,this.index=(Me.scopes||(Me.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=Me;try{return Me=this,e()}finally{Me=t}}}on(){++this._on===1&&(this.prevScope=Me,Me=this)}off(){if(this._on>0&&--this._on===0){if(Me===this)Me=this.prevScope;else{let e=Me;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Pe(){return Me}var E,Fe=new WeakSet,Ie=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Me&&(Me.active?Me.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Fe.has(this)&&(Fe.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Be(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,$e(this),Ue(this);let e=E,t=Ye;E=this,Ye=!0;try{return this.fn()}finally{We(this),E=e,Ye=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)qe(e);this.deps=this.depsTail=void 0,$e(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Fe.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ge(this)&&this.run()}get dirty(){return Ge(this)}},Le=0,Re,ze;function Be(e,t=!1){e.flags|=8,t?(e.next=ze,ze=e):(e.next=Re,Re=e)}function Ve(){Le++}function He(){if(--Le>0)return;if(ze){let e=ze;for(ze=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Re;){let t=Re;for(Re=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Ue(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function We(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),qe(r),Je(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ge(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ke(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ke(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===et)||(e.globalVersion=et,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ge(e))))return;e.flags|=2;let t=e.dep,n=E,r=Ye;E=e,Ye=!0;try{Ue(e);let n=e.fn(e._value);(t.version===0||T(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{E=n,Ye=r,We(e),e.flags&=-3}}function qe(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)qe(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Je(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ye=!0,Xe=[];function Ze(){Xe.push(Ye),Ye=!1}function Qe(){let e=Xe.pop();Ye=e===void 0||e}function $e(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=E;E=void 0;try{t()}finally{E=e}}}var et=0,tt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},nt=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!E||!Ye||E===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==E)t=this.activeLink=new tt(E,this),E.deps?(t.prevDep=E.depsTail,E.depsTail.nextDep=t,E.depsTail=t):E.deps=E.depsTail=t,rt(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=E.depsTail,t.nextDep=void 0,E.depsTail.nextDep=t,E.depsTail=t,E.deps===t&&(E.deps=e)}return t}trigger(e){this.version++,et++,this.notify(e)}notify(e){Ve();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{He()}}};function rt(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)rt(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var it=new WeakMap,at=Symbol(``),ot=Symbol(``),st=Symbol(``);function ct(e,t,n){if(Ye&&E){let t=it.get(e);t||it.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new nt),r.map=t,r.key=n),r.track()}}function lt(e,t,n,r,i,a){let o=it.get(e);if(!o){et++;return}let s=e=>{e&&e.trigger()};if(Ve(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&ee(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===st||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(st)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(at)),f(e)&&s(o.get(ot)));break;case`delete`:i||(s(o.get(at)),f(e)&&s(o.get(ot)));break;case`set`:f(e)&&s(o.get(at))}}He()}function ut(e){let t=O(e);return t===e||(ct(t,`iterate`,st),Yt(e))?t:Jt(e)?qt(e)?t.map(e=>$t(Qt(e))):t.map($t):t.map(Qt)}function dt(e){return ct(e=O(e),`iterate`,st),e}function ft(e,t){return Jt(e)?$t(qt(e)?Qt(t):t):Qt(t)}var pt={__proto__:null,[Symbol.iterator](){return mt(this,Symbol.iterator,e=>ft(this,e))},concat(...e){return ut(this).concat(...e.map(e=>d(e)?ut(e):e))},entries(){return mt(this,`entries`,e=>(e[1]=ft(this,e[1]),e))},every(e,t){return _t(this,`every`,e,t,void 0,arguments)},filter(e,t){return _t(this,`filter`,e,t,e=>e.map(e=>ft(this,e)),arguments)},find(e,t){return _t(this,`find`,e,t,e=>ft(this,e),arguments)},findIndex(e,t){return _t(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return _t(this,`findLast`,e,t,e=>ft(this,e),arguments)},findLastIndex(e,t){return _t(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return _t(this,`forEach`,e,t,void 0,arguments)},includes(...e){return yt(this,`includes`,e)},indexOf(...e){return yt(this,`indexOf`,e)},join(e){return ut(this).join(e)},lastIndexOf(...e){return yt(this,`lastIndexOf`,e)},map(e,t){return _t(this,`map`,e,t,void 0,arguments)},pop(){return bt(this,`pop`)},push(...e){return bt(this,`push`,e)},reduce(e,...t){return vt(this,`reduce`,e,t)},reduceRight(e,...t){return vt(this,`reduceRight`,e,t)},shift(){return bt(this,`shift`)},some(e,t){return _t(this,`some`,e,t,void 0,arguments)},splice(...e){return bt(this,`splice`,e)},toReversed(){return ut(this).toReversed()},toSorted(e){return ut(this).toSorted(e)},toSpliced(...e){return ut(this).toSpliced(...e)},unshift(...e){return bt(this,`unshift`,e)},values(){return mt(this,`values`,e=>ft(this,e))}};function mt(e,t,n){let r=dt(e),i=r[t],a=i.call(r);if(r!==e&&!Yt(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>ht(a.next(),n),i!==gt[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>ht(a._next(),n)}return a}function ht(e,t){return e.done||(e.value=t(e.value)),e}var gt=Array.prototype;function _t(e,t,n,r,i,a){let o=dt(e),s=o!==e&&!Yt(e),c=o[t];if(c!==gt[t]){let t=c.apply(e,a);return s?Qt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ft(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function vt(e,t,n,r){let i=dt(e),a=i!==e&&!Yt(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=ft(e,t)),n.call(this,t,ft(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?ft(e,c):c}function yt(e,t,n){let r=O(e);ct(r,`iterate`,st);let i=r[t](...n);return(i===-1||i===!1)&&Xt(n[0])?(n[0]=O(n[0]),r[t](...n)):i}function bt(e,t,n=[]){Ze(),Ve();let r=O(e)[t].apply(e,n);return He(),Qe(),r}var xt=e(`__proto__,__v_isRef,__isVue`),St=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function Ct(e){_(e)||(e=String(e));let t=O(this);return ct(t,`has`,e),t.hasOwnProperty(e)}var wt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Ht:Vt:i?Bt:zt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=pt[t]))return e;if(t===`hasOwnProperty`)return Ct}let o=Reflect.get(e,t,en(e)?e:n);if((_(t)?St.has(t):xt(t))||(r||ct(e,`get`,t),i))return o;if(en(o)){let e=a&&ee(t)?o:o.value;return r&&v(e)?Gt(e):e}return v(o)?r?Gt(o):D(o):o}},Tt=class extends wt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&ee(t);if(!this._isShallow){let e=Jt(i);if(!Yt(n)&&!Jt(n)&&(i=O(i),n=O(n)),!a&&en(i)&&!en(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,en(e)?e:r);return e===O(r)&&s&&(o?T(n,i)&&lt(e,`set`,t,n,i):lt(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&lt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&St.has(t)||ct(e,`has`,t),n}ownKeys(e){return ct(e,`iterate`,d(e)?`length`:at),Reflect.ownKeys(e)}},Et=class extends wt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},Dt=new Tt,Ot=new Et,kt=new Tt(!0),At=e=>e,jt=e=>Reflect.getPrototypeOf(e);function Mt(e,t,n){return function(...r){let i=this.__v_raw,a=O(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?At:t?$t:Qt;return!t&&ct(a,`iterate`,l?ot:at),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Nt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Pt(e,t){let n={get(n){let r=this.__v_raw,i=O(r),a=O(n);e||(T(n,a)&&ct(i,`get`,n),ct(i,`get`,a));let{has:o}=jt(i),s=t?At:e?$t:Qt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&ct(O(t),`iterate`,at),t.size},has(t){let n=this.__v_raw,r=O(n),i=O(t);return e||(T(t,i)&&ct(r,`has`,t),ct(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=O(a),s=t?At:e?$t:Qt;return!e&&ct(o,`iterate`,at),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Nt(`add`),set:Nt(`set`),delete:Nt(`delete`),clear:Nt(`clear`)}:{add(e){let n=O(this),r=jt(n),i=O(e),a=!t&&!Yt(e)&&!Jt(e)?i:e;return r.has.call(n,a)||T(e,a)&&r.has.call(n,e)||T(i,a)&&r.has.call(n,i)||(n.add(a),lt(n,`add`,a,a)),this},set(e,n){t||Yt(n)||Jt(n)||(n=O(n));let r=O(this),{has:i,get:a}=jt(r),o=i.call(r,e);o||=(e=O(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?T(n,s)&&lt(r,`set`,e,n,s):lt(r,`add`,e,n),this},delete(e){let t=O(this),{has:n,get:r}=jt(t),i=n.call(t,e);i||=(e=O(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&lt(t,`delete`,e,void 0,a),o},clear(){let e=O(this),t=e.size!==0,n=e.clear();return t&&lt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Mt(r,e,t)}),n}function Ft(e,t){let n=Pt(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var It={get:Ft(!1,!1)},Lt={get:Ft(!1,!0)},Rt={get:Ft(!0,!1)},zt=new WeakMap,Bt=new WeakMap,Vt=new WeakMap,Ht=new WeakMap;function Ut(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function D(e){return Jt(e)?e:Kt(e,!1,Dt,It,zt)}function Wt(e){return Kt(e,!1,kt,Lt,Bt)}function Gt(e){return Kt(e,!0,Ot,Rt,Vt)}function Kt(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Ut(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function qt(e){return Jt(e)?qt(e.__v_raw):!!(e&&e.__v_isReactive)}function Jt(e){return!!(e&&e.__v_isReadonly)}function Yt(e){return!!(e&&e.__v_isShallow)}function Xt(e){return e?!!e.__v_raw:!1}function O(e){let t=e&&e.__v_raw;return t?O(t):e}function Zt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&le(e,`__v_skip`,!0),e}var Qt=e=>v(e)?D(e):e,$t=e=>v(e)?Gt(e):e;function en(e){return e?e.__v_isRef===!0:!1}function k(e){return nn(e,!1)}function tn(e){return nn(e,!0)}function nn(e,t){return en(e)?e:new rn(e,t)}var rn=class{constructor(e,t){this.dep=new nt,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:O(e),this._value=t?e:Qt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Yt(e)||Jt(e);e=n?e:O(e),T(e,t)&&(this._rawValue=e,this._value=n?e:Qt(e),this.dep.trigger())}};function an(e){return en(e)?e.value:e}var on={get:(e,t,n)=>t===`__v_raw`?e:an(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return en(i)&&!en(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function sn(e){return qt(e)?e:new Proxy(e,on)}var cn=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new nt,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function ln(e){return new cn(e)}var un=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new nt(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=et-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&E!==this)return Be(this,!0),!0}get value(){let e=this.dep.track();return Ke(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function dn(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new un(r,i,n)}var fn={},pn=new WeakMap,mn=void 0;function hn(e,t=!1,n=mn){if(n){let t=pn.get(n);t||pn.set(n,t=[]),t.push(e)}}function gn(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:Yt(e)||o===!1||o===0?_n(e,1):_n(e),m,g,_,v,y=!1,b=!1;if(en(e)?(g=()=>e.value,y=Yt(e)):qt(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>qt(e)||Yt(e)),g=()=>e.map(e=>{if(en(e))return e.value;if(qt(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){Ze();try{_()}finally{Qe()}}let t=mn;mn=m;try{return f?f(e,3,[v]):e(v)}finally{mn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>_n(e(),t)}let x=Pe(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{try{return e(...t)}finally{S()}}}let C=b?Array(e.length).fill(fn):fn,ee=e=>{if(m.flags&1&&(m.dirty||e)){if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>T(e,C[t])):T(t,C))){let e=mn;Ze();try{_&&_(),mn=m;let e=[t,C===fn?void 0:b&&C[0]===fn?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{mn=e,Qe()}}}else m.run()}};return u&&u(ee),m=new Ie(g),m.scheduler=l?()=>l(ee,!1):ee,v=e=>hn(e,!1,m),_=m.onStop=()=>{let e=pn.get(m);if(e){if(f)f(e,4);else for(let t of e)t();pn.delete(m)}},n?a?ee(!0):C=m.run():l?l(ee.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function _n(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,en(e))_n(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)_n(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{_n(e,t,n)});else if(C(e)){for(let r in e)_n(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&_n(e[r],t,n)}return e}function vn(e,t,n,r){try{return r?e(...r):e()}catch(e){bn(e,t,n)}}function yn(e,t,n,r){if(h(e)){let i=vn(e,t,n,r);return i&&y(i)&&i.catch(e=>{bn(e,t,n)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(yn(e[a],t,n,r));return i}}function bn(e,n,r,i=!0){let a=n?n.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,a=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n){for(let t=0;t<n.length;t++)if(n[t](e,i,a)===!1)return}t=t.parent}if(o){Ze(),vn(o,null,10,[e,i,a]),Qe();return}}xn(e,r,a,i,s)}function xn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var Sn=[],Cn=-1,wn=[],Tn=null,En=0,Dn=Promise.resolve(),On=null;function kn(e){let t=On||Dn;return e?t.then(this?e.bind(this):e):t}function An(e){let t=Cn+1,n=Sn.length;for(;t<n;){let r=t+n>>>1,i=Sn[r],a=Rn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function jn(e){if(!(e.flags&1)){let t=Rn(e),n=Sn[Sn.length-1];!n||!(e.flags&2)&&t>=Rn(n)?Sn.push(e):Sn.splice(An(t),0,e),e.flags|=1,Mn()}}function Mn(){On||=Dn.then(zn)}function Nn(e){if(!d(e))Tn&&e.id===-1?Tn.splice(En+1,0,e):e.flags&1||(wn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)wn.push(e[t]);Mn()}function Pn(e,t,n,r=Cn+1){for(;r<Sn.length;r++){let n=Sn[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;Sn.splice(r,1),r=e?r-1:Cn,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function Fn(e,t,n=0){if(wn.length){let e=wn,r=0;if(t){e=[];for(let i=0;i<wn.length;i++){let a=wn[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?wn[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Rn(e)-Rn(t));if(wn.length=r,Tn){for(let e=0;e<i.length;e++)Tn.push(i[e]);return}for(Tn=i,En=0;En<Tn.length;En++){let e=Tn[En];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Tn=null,En=0}}var In=!1;function Ln(e,t){if(In){e();return}let n=t===void 0?void 0:new Set(wn);e(),In=!0;try{Pn(void 0,t),Fn(void 0,n,t)}finally{In=!1}}var Rn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function zn(e){try{for(Cn=0;Cn<Sn.length;Cn++){let e=Sn[Cn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),vn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Cn<Sn.length;Cn++){let e=Sn[Cn];e&&(e.flags&=-2)}Cn=-1,Sn.length=0,Fn(e),On=null,(Sn.length||wn.length)&&zn(e)}}var Bn=null,Vn=null;function Hn(e){let t=Bn;return Bn=e,Vn=e&&e.type.__scopeId||null,t}function Un(e,t=Bn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Ia(-1);let i=Hn(t),a=ja.length,o;try{o=e(...n)}finally{for(let e=ja.length;e>a;e--)Pa();Hn(i),r._d&&Ia(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Wn(e,n){if(Bn===null)return e;let r=xo(Bn),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&_n(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Gn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(Ze(),yn(c,n,8,[e.el,s,e,t]),Qe())}}function Kn(e,t){if(oo){let n=oo.provides,r=oo.parent&&oo.parent.provides;r===n&&(n=oo.provides=Object.create(r)),n[e]=t}}function qn(e,t,n=!1){let r=so();if(r||Fi){let i=Fi?Fi._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Jn=Symbol.for(`v-scx`),Yn=()=>qn(Jn);function Xn(e,t){return Zn(e,null,{flush:`sync`})}function A(e,t,n){return Zn(e,t,n)}function Zn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(mo){if(c===`sync`){let e=Yn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=oo;u.call=(e,t,n)=>yn(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{e.i=p,ma(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():jn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=gn(e,n,u);return mo&&(f?f.push(h):d&&h()),h}function Qn(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?$n(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=uo(this),s=Zn(i,a.bind(r),n);return o(),s}function $n(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var er=new WeakMap,tr=Symbol(`_vte`),nr=e=>e.__isTeleport,rr=e=>e&&(e.disabled||e.disabled===``),ir=e=>e&&(e.defer||e.defer===``),ar=e=>typeof SVGElement<`u`&&e instanceof SVGElement,or=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,sr=(e,t)=>{let n=e&&e.to;return g(n)?t?t(n):null:n},cr={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=rr(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=rr(e.props),r=e.target=sr(e.props,m),a=pr(r,e,h,p);r&&(o!==`svg`&&ar(r)?o=`svg`:o!==`mathml`&&or(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(b(e,r,a),fr(e,!1)))},S=e=>{let t=()=>{if(er.get(e)===t){if(er.delete(e),rr(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),fr(e,!0)}x(e)}};er.set(e,t),ma(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),ir(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),fr(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=er.get(e);if(u){u.flags|=8,er.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=rr(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||ar(p)?o=`svg`:(o===`mathml`||or(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),ba(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):lr(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=sr(t.props,m);e&&(t.target=e,lr(t,e,null,l,0))}else g&&lr(t,p,h,l,1);fr(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=rr(f),m=a||!p,h=er.get(e);if(h&&(h.flags|=8,er.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:lr,hydrate:ur};function lr(e,t,n,{o:{insert:r},m:i},a=2){a===0&&(e.targetStart&&r(e.targetStart,t,n),r(e.targetAnchor,t,n),n=e.targetAnchor);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!er.has(e)&&(!d||rr(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function ur(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=sr(t.props,c),h=rr(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||pr(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||pr(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),fr(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var dr=cr;function fr(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function pr(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[tr]=o,e&&(r(a,e,i),r(o,e,i)),o}var mr=Symbol(`_leaveCb`),hr=Symbol(`_enterCb`);function gr(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Jr(()=>{e.isMounted=!0}),Zr(()=>{e.isUnmounting=!0}),e}var _r=[Function,Array],vr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_r,onEnter:_r,onAfterEnter:_r,onEnterCancelled:_r,onBeforeLeave:_r,onLeave:_r,onAfterLeave:_r,onLeaveCancelled:_r,onBeforeAppear:_r,onAppear:_r,onAfterAppear:_r,onAppearCancelled:_r},yr={name:`BaseTransition`,props:vr,setup(e,{slots:t}){let n=so(),r=gr();return()=>{let i=t.default&&Dr(t.default(),!0),a=i&&i.length?br(i):n.subTree?Xa():void 0;if(!a)return;let o=O(e),{mode:s}=o;if(r.isLeaving)return wr(a);let c=Tr(a);if(!c)return wr(a);let l=Cr(c,o,r,n,e=>l=e);c.type!==ka&&Er(c,l);let u=n.subTree&&Tr(n.subTree);if(u&&u.type!==ka&&!Va(u,c)&&Or(n.subTree)){let e=Cr(u,o,r,n);if(Er(u,e),s===`out-in`&&c.type!==ka)return r.isLeaving=!0,e.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete e.afterLeave,u=void 0},wr(a);s===`in-out`&&c.type!==ka?e.delayLeave=(e,t,n)=>{let i=Sr(r,u);i[String(u.key)]=u,e[mr]=()=>{t(),e[mr]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function br(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==ka){t=n;break}}return t}var xr=yr;function Sr(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function Cr(e,t,n,r,i){let{appear:a,mode:o,persisted:s=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:p,onLeave:m,onAfterLeave:h,onLeaveCancelled:g,onBeforeAppear:_,onAppear:v,onAfterAppear:y,onAppearCancelled:b}=t,x=String(e.key),S=Sr(n,e),C=(e,t)=>{e&&yn(e,r,9,t)},ee=(e,t)=>{let n=t[1];C(e,t),d(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},te={mode:o,persisted:s,beforeEnter(t){let r=c;if(!n.isMounted){if(a)r=_||c;else return}t[mr]&&t[mr](!0);let i=S[x];if(i&&Va(e,i)){let e=i.el[mr];if(!e){let t=Or(i);e=t&&t.el[mr]}e&&e()}C(r,[t])},enter(t){if(S[x]===e)return;let r=l,i=u,o=f;if(!n.isMounted){if(a)r=v||l,i=y||u,o=b||f;else return}let s=!1;t[hr]=e=>{s||(s=!0,C(e?o:i,[t]),te.delayedLeave&&te.delayedLeave(),t[hr]=void 0)};let c=t[hr].bind(null,!1);r?ee(r,[t,c]):c()},leave(t,r){let i=String(e.key);if(t[hr]&&t[hr](!0),n.isUnmounting)return r();C(p,[t]);let a=!1;t[mr]=n=>{a||(a=!0,r(),C(n?g:h,[t]),t[mr]=void 0,S[i]===e&&delete S[i])};let o=t[mr].bind(null,!1);S[i]=e,m?ee(m,[t,o]):o()},clone(e){let a=Cr(e,t,n,r,i);return i&&i(a),a}};return te}function wr(e){if(Br(e))return e=qa(e),e.children=null,e}function Tr(e){if(!Br(e))return nr(e.type)&&e.children?br(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function Er(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;Er(nr(n.type)&&Tr(n)||n,t)}else if(e.shapeFlag&128)e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback);else if(e.transition=t,e.type===Da&&d(e.children)){let n=Ui(e.children,!1);n&&Er(n,t)}}function Dr(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===Da?(o.patchFlag&128&&i++,r=r.concat(Dr(o.children,t,s))):(t||o.type!==ka)&&r.push(s==null?o:qa(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function Or(e){if(e.component)return Or(e.component.subTree);if(e.type===Da){let t=d(e.children)&&Ui(e.children,!1);return t?Or(t):void 0}if(e.type!==ka)return e}function kr(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function Ar(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function jr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Mr=new WeakMap;function Nr(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>Nr(e,n&&(d(n)?n[t]:n),r,a,o));return}if(Lr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Nr(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?xo(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=O(v),b=v===t?i:e=>!jr(_,e)&&u(y,e),x=(e,t)=>!(t&&jr(_,t));if(m!=null&&m!==p){if(Pr(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(en(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))vn(p,f,12,[l,_]);else{let t=g(p),n=en(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Mr.delete(e)};t.id=-1,Mr.set(e,t),ma(t,r)}else Pr(e),i()}}}function Pr(e){let t=Mr.get(e);t&&(t.flags|=8,Mr.delete(e))}var Fr=e=>e.nodeType===8;pe().requestIdleCallback,pe().cancelIdleCallback;function Ir(e,t){if(Fr(e)&&e.data===`[`){let n=1,r=e.nextSibling;for(;r;){if(r.nodeType===1){if(t(r)===!1)break}else if(Fr(r)){if(r.data===`]`){if(--n===0)break}else r.data===`[`&&n++}r=r.nextSibling}}else t(e)}var Lr=e=>!!e.type.__asyncLoader;function Rr(e){h(e)&&(e={loader:e});let{loader:t,loadingComponent:n,errorComponent:r,delay:i=200,hydrate:a,timeout:o,suspensible:s=!0,onError:c}=e,l=null,u,d=0,f=()=>(d++,l=null,p()),p=()=>{let e;return l||(e=l=t().catch(e=>{if(e=e instanceof Error?e:Error(String(e)),c)return new Promise((t,n)=>{c(e,()=>t(f()),()=>n(e),d+1)});throw e}).then(t=>e!==l&&l?l:(t&&(t.__esModule||t[Symbol.toStringTag]===`Module`)&&(t=t.default),u=t,t)))};return kr({name:`AsyncComponentWrapper`,__asyncLoader:p,__asyncHydrate(e,t,n){let r=e.isConnected,i=!1;(t.bu||=[]).push(()=>i=!0);let o=()=>{i||!e.parentNode||r&&!e.isConnected||n()},s=a?()=>{let n=a(o,t=>Ir(e,t));n&&(t.bum||=[]).push(n)}:o;u?s():p().then(()=>!t.isUnmounted&&s())},get __asyncResolved(){return u},setup(){let e=oo;if(Ar(e),u)return()=>zr(u,e);let t=t=>{l=null,bn(t,e,13,!r)};if(s&&e.suspense||mo)return p().then(t=>()=>zr(t,e)).catch(e=>(t(e),()=>r?j(r,{error:e}):null));let a=k(!1),c=k(),d=k(!!i),f,m;return Qr(()=>{f!=null&&clearTimeout(f),m!=null&&clearTimeout(m)}),i&&(m=setTimeout(()=>{e.isUnmounted||(d.value=!1)},i)),o!=null&&(f=setTimeout(()=>{if(!e.isUnmounted&&!a.value&&!c.value){let e=Error(`Async component timed out after ${o}ms.`);t(e),c.value=e}},o)),p().then(()=>{e.isUnmounted||(a.value=!0,e.parent&&Br(e.parent.vnode)&&e.parent.update())}).catch(n=>{e.isUnmounted?l=null:(t(n),c.value=n)}),()=>{if(a.value&&u)return zr(u,e);if(c.value&&r)return j(r,{error:c.value});if(n&&!d.value)return zr(n,e)}}})}function zr(e,t){let{ref:n,props:r,children:i,ce:a}=t.vnode,o=j(e,r,i);return o.ref=n,o.ce=a,delete t.vnode.ce,o}var Br=e=>e.type.__isKeepAlive;function Vr(e,t){Ur(e,`a`,t)}function Hr(e,t){Ur(e,`da`,t)}function Ur(e,t,n=oo){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(Gr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Br(e.parent.vnode)&&Wr(r,t,n,e),e=e.parent}}function Wr(e,t,n,r){let i=Gr(t,e,r,!0);Qr(()=>{c(r[t],i)},n)}function Gr(e,t,n=oo,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Ze();let i=uo(n),a=yn(t,n,e,r);return i(),Qe(),a};return r?i.unshift(a):i.push(a),a}}var Kr=e=>(t,n=oo)=>{mo&&e!==`sp`||Gr(e,(...e)=>t(...e),n)},qr=Kr(`bm`),Jr=Kr(`m`),Yr=Kr(`bu`),Xr=Kr(`u`),Zr=Kr(`bum`),Qr=Kr(`um`),$r=Kr(`sp`),ei=Kr(`rtg`),ti=Kr(`rtc`);function ni(e,t=oo){Gr(`ec`,e,t)}var ri=`components`,ii=Symbol.for(`v-ndc`);function ai(e){return g(e)?oi(ri,e,!1)||e:e||ii}function oi(e,t,n=!0,r=!1){let i=Bn||oo;if(i){let n=i.type;if(e===ri){let e=So(n,!1);if(e&&(e===t||e===w(t)||e===oe(w(t))))return n}let a=si(i[e]||n[e],t)||si(i.appContext[e],t);return!a&&r?n:a}}function si(e,t){return e&&(e[t]||e[w(t)]||e[oe(w(t))])}function ci(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&qt(e),r=!1,s=!1;n&&(r=!Yt(e),s=Jt(e),e=dt(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?$t(Qt(e[n])):Qt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function li(e,t,n,r,i,a){if(n??={},Bn.ce||Bn.parent&&Lr(Bn.parent)&&Bn.parent.ce){let e=a!=null&&n.key==null?s({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),Na(),za(Da,null,[j(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let c=ja.length;Na();let l;try{let i=o&&ui(o(n)),s=n.key||a||i&&i.key;l=za(Da,{key:(s&&!_(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=ja.length;e>c;e--)Pa();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+`-s`]),l}function ui(e){return e.some(e=>!Ba(e)||!(e.type===ka||e.type===Da&&!ui(e.children)))?e:null}var di=e=>e?po(e)?xo(e):di(e.parent):null,fi=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>di(e.parent),$root:e=>di(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Si(e),$forceUpdate:e=>e.f||=()=>{jn(e.update)},$nextTick:e=>e.n||=kn.bind(e.proxy),$watch:e=>Qn.bind(e)}),pi=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),mi={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(pi(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else _i&&(s[n]=0)}let d=fi[n],f,p;if(d)return n===`$attrs`&&ct(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return pi(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||pi(n,c)||u(o,c)||u(i,c)||u(fi,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function hi(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function gi(e,t){return!e||!t?e||t:d(e)&&d(t)?e.concat(t):s({},hi(e),hi(t))}var _i=!0;function vi(e){let t=Si(e),n=e.proxy,i=e.ctx;_i=!1,t.beforeCreate&&bi(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:ee,render:te,renderTracked:ne,renderTriggered:re,errorCaptured:w,serverPrefetch:ie,expose:ae,inheritAttrs:oe,components:se,directives:T,filters:ce}=t;if(u&&yi(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=D(t))}if(_i=!0,o)for(let e in o){let t=o[e],a=M({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)xi(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Kn(t,e[t])})}f&&bi(f,e,`c`);function le(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(le(qr,p),le(Jr,m),le(Yr,g),le(Xr,_),le(Vr,y),le(Hr,b),le(ni,w),le(ti,ne),le(ei,re),le(Zr,S),le(Qr,ee),le($r,ie),d(ae)){if(ae.length){let t=e.exposed||={};ae.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}te&&e.render===r&&(e.render=te),oe!=null&&(e.inheritAttrs=oe),se&&(e.components=se),T&&(e.directives=T),ie&&Ar(e)}function yi(e,t,n=r){d(e)&&(e=Di(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?qn(r.from||n,r.default,!0):qn(r.from||n):qn(r),en(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function bi(e,t,n){yn(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function xi(e,t,n,r){let i=r.includes(`.`)?$n(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&A(i,n)}else if(h(e))A(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>xi(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&A(i,r,e)}}}function Si(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Ci(c,e,o,!0)),Ci(c,t,o)),v(t)&&a.set(t,c),c}function Ci(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Ci(e,a,n,!0),i&&i.forEach(t=>Ci(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=wi[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var wi={data:Ti,props:Ai,emits:Ai,methods:ki,computed:ki,beforeCreate:Oi,created:Oi,beforeMount:Oi,mounted:Oi,beforeUpdate:Oi,updated:Oi,beforeDestroy:Oi,beforeUnmount:Oi,destroyed:Oi,unmounted:Oi,activated:Oi,deactivated:Oi,errorCaptured:Oi,serverPrefetch:Oi,components:ki,directives:ki,watch:ji,provide:Ti,inject:Ei};function Ti(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function Ei(e,t){return ki(Di(e),Di(t))}function Di(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function Oi(e,t){return e?[...new Set([].concat(e,t))]:t}function ki(e,t){return e?s(Object.create(null),e,t):t}function Ai(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),hi(e),hi(t??{})):t}function ji(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=Oi(e[r],t[r]);return n}function Mi(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ni=0;function Pi(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=Mi(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Ni++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:To,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||j(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,xo(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(yn(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Fi;Fi=l;try{return e()}finally{Fi=t}}};return l}}var Fi=null;function Ii(e,n,r=t){let i=so(),a=w(n),o=ae(n),s=Li(e,a),c=ln((s,c)=>{let l,u=t,d;return Xn(()=>{let t=e[a];T(l,t)&&(l=t,c())}),{get(){return s(),r.get?r.get(l):l},set(e){let s=r.set?r.set(e):e;if(!T(s,l)&&!(u!==t&&T(e,u)))return;let f=i.vnode.props,p=!!(f&&(n in f||a in f||o in f)&&(`onUpdate:${n}`in f||`onUpdate:${a}`in f||`onUpdate:${o}`in f));p||(l=e,c()),i.emit(`update:${n}`,s),T(e,u)&&(T(e,s)&&!T(s,d)||p&&u!==t&&!T(s,l))&&c(),u=e,d=s}}});return c[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?s||t:c,done:!1}:{done:!0}}}},c}var Li=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${w(t)}Modifiers`]||e[`${ae(t)}Modifiers`];function Ri(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&Li(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(ue)));let c,l=i[c=se(n)]||i[c=se(w(n))];!l&&o&&(l=i[c=se(ae(n))]),l&&yn(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,yn(u,e,6,a)}}var zi=new WeakMap;function Bi(e,t,n=!1){let r=n?zi:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=Bi(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Vi(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,ae(t))||u(e,t))}function Hi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Hn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=Za(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=Za(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:Wi(c)}}catch(t){ja.length=0,bn(t,e,1),v=j(ka)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Gi(y,a)),b=qa(b,y,!1,!0))}return n.dirs&&(b=qa(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&Er(nr(b.type)&&Tr(b)||b,n.transition),v=b,Hn(_),v}function Ui(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Ba(r)){if(r.type!==ka||r.children===`v-if`){if(n)return;n=r}}else return}return n}var Wi=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},Gi=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function Ki(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?qi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(Ji(o,r,n)&&!Vi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||qi(r,o,l):!!o;return!1}function qi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||Ji(t,e,a)&&!Vi(n,a))return!0}return!1}function Ji(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!Ee(r,i):r!==i}function Yi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var Xi={},Zi=()=>Object.create(Xi),Qi=e=>Object.getPrototypeOf(e)===Xi;function $i(e,t,n,r=!1){let i={},a=Zi();e.propsDefaults=Object.create(null),ta(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:Wt(i):e.type.props?i:a,e.attrs=a}function ea(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=O(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Vi(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=w(o);i[t]=na(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{ta(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=ae(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=na(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&lt(e.attrs,`set`,``)}function ta(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(te(t))continue;let l=n[t],d;a&&u(a,d=w(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:Vi(e.emitsOptions,t)||t in i&&l===i[t]||(i[t]=l,s=!0)}if(o){let n=O(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=na(a,n,s,i[s],e,!u(i,s))}}return s}function na(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=uo(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===ae(n))&&(r=!0))}return r}var ra=new WeakMap;function ia(e,r,i=!1){let a=i?ra:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=ia(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=w(c[e]);aa(n)&&(l[n]=t)}else if(c)for(let e in c){let t=w(e);if(aa(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function aa(e){return e[0]!==`$`&&!te(e)}var oa=e=>e===`_`||e===`_ctx`||e===`$stable`,sa=e=>d(e)?e.map(Za):[Za(e)],ca=(e,t,n)=>{if(t._n)return t;let r=Un((...e)=>sa(t(...e)),n);return r._c=!1,r},la=(e,t,n)=>{let r=e._ctx;for(let n in e){if(oa(n))continue;let i=e[n];if(h(i))t[n]=ca(n,i,r);else if(i!=null){let e=sa(i);t[n]=()=>e}}},ua=(e,t)=>{let n=sa(t);e.slots.default=()=>n},da=(e,t,n)=>{for(let r in t)(n||!oa(r))&&(e[r]=t[r])},fa=(e,t,n)=>{let r=e.slots=Zi();if(e.vnode.shapeFlag&32){let e=t._;e?(da(r,t,n),n&&le(r,`_`,e,!0)):la(t,r)}else t&&ua(e,t)},pa=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:da(a,n,r):(o=!n.$stable,la(n,a)),s=n}else n&&(ua(e,n),s={default:1});if(o)for(let e in a)!oa(e)&&s[e]==null&&delete a[e]},ma=Ea;function ha(e){return ga(e)}function ga(e,i){let a=pe();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!Va(e,t)&&(i=Ce(e),ve(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case Oa:y(e,t,r,i);break;case ka:b(e,t,r,i);break;case Aa:e??x(t,r,i,s);break;case Da:se(e,t,r,i,a,o,s,c,l);break;default:f&1?ee(e,t,r,i,a,o,s,c,l):f&6?T(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,Te)}d!=null&&a?Nr(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&Nr(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},ee=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)ne(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),ie(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},ne=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&w(e.children,d,null,r,i,_a(e,a),s,u),_&&Gn(e,null,r,`created`),re(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!te(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&to(f,r,e)}_&&Gn(e,null,r,`beforeMount`);let v=ya(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&ma(()=>{try{f&&to(f,r,e),v&&g.enter(d),_&&Gn(e,null,r,`mounted`)}finally{}},i)},re=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Ta(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;re(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},w=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?Qa(e[l]):Za(e[l]);v(null,c,t,n,r,i,a,o,s)}},ie=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&va(r,!1),(g=h.onVnodeBeforeUpdate)&&to(g,r,n,e),f&&Gn(n,e,r,`beforeUpdate`),r&&va(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?ae(e.dynamicChildren,d,l,r,i,_a(n,a),o):s||me(e,n,l,null,r,i,_a(n,a),o,!1),u>0){if(u&16)oe(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&oe(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&ma(()=>{g&&to(g,r,n,e),f&&Gn(n,e,r,`updated`)},i)},ae=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||wa(c),d=u&&(c.type===Da||!Va(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},oe=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!te(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(te(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},se=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),w(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(ae(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&ba(e,t,!0)):me(e,t,n,f,i,a,s,c,l)},T=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):le(t,n,r,i,a,o,c):ue(e,t,c)},le=(e,t,n,r,i,a,o)=>{let s=e.component=ao(e,r,i);if(Br(e)&&(s.ctx.renderer=Te),ho(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,de,o,a),!e.el){let r=s.subTree=j(ka);b(null,r,t,n),e.placeholder=r.el}}else de(s,e,t,n,i,a,o)},ue=(e,t,n)=>{let r=t.component=e.component;if(Ki(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,fe(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},de=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Sa(e);if(n){t&&(t.el=c.el,fe(e,t,o)),n.asyncDep.then(()=>{ma(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;va(e,!1),t?(t.el=c.el,fe(e,t,o)):t=c,n&&ce(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&to(d,s,t,c),va(e,!0);let f=Hi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),Ce(p),e,i,a),t.el=f.el,u===null&&Yi(e,f.el),r&&ma(r,i),(d=t.props&&t.props.onVnodeUpdated)&&ma(()=>to(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=Lr(t);if(va(e,!1),l&&ce(l),!m&&(o=c&&c.onVnodeBeforeMount)&&to(o,d,t),va(e,!0),s&&De){let t=()=>{e.subTree=Hi(e),De(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Hi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&ma(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;ma(()=>to(o,d,e),i)}(t.shapeFlag&256||d&&Lr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&ma(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Ie(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>jn(u),va(e,!0),l()},fe=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,ea(e,t.props,r,n),pa(e,t.children,n),Ze(),Pn(e),Qe()},me=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){ge(l,d,n,r,i,a,o,s,c);return}if(f&256){he(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&Se(l,i,a),d!==l&&p(n,d)):u&16?m&16?ge(l,d,n,r,i,a,o,s,c):Se(l,i,a,!0):(u&8&&p(n,``),m&16&&w(d,n,r,i,a,o,s,c))},he=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?Qa(t[p]):Za(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?Se(e,a,o,!0,!1,f):w(t,r,i,a,o,s,c,l,f)},ge=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?Qa(t[u]):Za(t[u]);if(Va(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?Qa(t[p]):Za(t[p]);if(Va(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?Qa(t[u]):Za(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)ve(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?Qa(t[u]):Za(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){ve(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&Va(n,t[_])){i=_;break}i===void 0?ve(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let ee=x?xa(C):n;for(_=ee.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||wa(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==ee[_]?_e(n,r,p,2):_--)}}},_e=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)_e(e.component.subTree,t,n,r);else if(d&128)e.suspense.move(t,n,r);else if(d&64)c.move(e,t,n,Te);else if(c===Da){o(a,t,n);for(let e=0;e<u.length;e++)_e(u[e],t,n,r);o(e.anchor,t,n)}else if(c===Aa)S(e,t,n);else if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[mr]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),ma(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[mr];a._isLeaving&&a[mr](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},ve=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Ze(),Nr(s,null,n,e,!0),Qe()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!Lr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&to(_,t,e),u&6)xe(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Gn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,Te,r):l&&!l.hasOnce&&(a!==Da||d>0&&d&64)?Se(l,t,n,!1,!0):(a===Da&&d&384||!i&&u&16)&&Se(c,t,n),r&&ye(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&ma(()=>{_&&to(_,t,e),h&&Gn(e,null,t,`unmounted`),v&&(e.el=null)},n)},ye=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===Da;if(a&&!i){be(n,r);return}if(t===Aa){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?Or(e):e,c=()=>{a?m(n)&&be(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},be=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},xe=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Ca(c),Ca(l),r&&ce(r),i.stop(),a?(a.flags|=8,ve(o,e,t,n)):e.vnode.el&&o&&(o.transition=e.vnode.transition,ve(o,e,t,n)),s&&ma(s,t),ma(()=>{e.isUnmounted=!0},t)},Se=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)ve(e[o],t,n,r,i)},Ce=e=>{if(e.shapeFlag&6)return Ce(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[tr];return n?h(n):t},we=(e,t,n)=>{Ln(()=>{e==null?t._vnode&&ve(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:io())},Te={p:v,um:ve,m:_e,r:ye,mt:le,mc:w,pc:me,pbc:ae,n:Ce,o:e},Ee,De;return i&&([Ee,De]=i(Te)),{render:we,hydrate:Ee,createApp:Pi(we,Ee)}}function _a({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function va({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function ya(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function ba(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=Qa(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&ba(t,a)),a.type===Oa&&(a.patchFlag===-1&&(a=i[e]=Qa(a)),a.el=t.el),a.type===ka&&!a.el&&(a.el=t.el)}}function xa(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Sa(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Sa(t)}function Ca(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function wa(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?wa(t.subTree):null}var Ta=e=>e.__isSuspense;function Ea(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):Nn(e)}var Da=Symbol.for(`v-fgt`),Oa=Symbol.for(`v-txt`),ka=Symbol.for(`v-cmt`),Aa=Symbol.for(`v-stc`),ja=[],Ma=null;function Na(e=!1){ja.push(Ma=e?null:[])}function Pa(){ja.pop(),Ma=ja[ja.length-1]||null}var Fa=1;function Ia(e,t=!1){Fa+=e,e<0&&Ma&&t&&(Ma.hasOnce=!0)}function La(e){return e.dynamicChildren=Fa>0?Ma||n:null,Pa(),Fa>0&&Ma&&Ma.push(e),e}function Ra(e,t,n,r,i,a){return La(Wa(e,t,n,r,i,a,!0))}function za(e,t,n,r,i){return La(j(e,t,n,r,i,!0))}function Ba(e){return e?e.__v_isVNode===!0:!1}function Va(e,t){return e.type===t.type&&e.key===t.key}var Ha=({key:e})=>e??null,Ua=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||en(e)||h(e)?{i:Bn,r:e,k:t,f:!!n}:e);function Wa(e,t=null,n=null,r=0,i=null,a=e===Da?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&Ha(t),ref:t&&Ua(t),scopeId:Vn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:Bn};return s?($a(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),Fa>0&&!o&&Ma&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&Ma.push(c),c}var j=Ga;function Ga(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==ii||(e=ka),Ba(e)){let r=qa(e,t,!0);return n&&$a(r,n),Fa>0&&!a&&Ma&&(r.shapeFlag&6?Ma[Ma.indexOf(e)]=r:Ma.push(r)),r.patchFlag=-2,r}if(Co(e)&&(e=e.__vccOpts),t){t=Ka(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=ye(e)),v(n)&&(Xt(n)&&!d(n)&&(n=s({},n)),t.style=me(n))}let o=g(e)?1:Ta(e)?128:nr(e)?64:v(e)?4:h(e)?2:0;return Wa(e,t,n,r,i,o,a,!0)}function Ka(e){return e?Xt(e)||Qi(e)?s({},e):e:null}function qa(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?eo(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&Ha(l),ref:t&&t.ref?n&&a?d(a)?a.concat(Ua(t)):[a,Ua(t)]:Ua(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Da?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&qa(e.ssContent),ssFallback:e.ssFallback&&qa(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&Er(u,c.clone(u)),u}function Ja(e=` `,t=0){return j(Oa,null,e,t)}function Ya(e,t){let n=j(Aa,null,e);return n.staticCount=t,n}function Xa(e=``,t=!1){return t?(Na(),za(ka,null,e)):j(ka,null,e)}function Za(e){return e==null||typeof e==`boolean`?j(ka):d(e)?j(Da,null,e.slice()):Ba(e)?Qa(e):j(Oa,null,String(e))}function Qa(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:qa(e)}function $a(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),$a(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!Qi(t)?t._ctx=Bn:r===3&&Bn&&(Bn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){$a(e,{default:t});return}t={default:t,_ctx:Bn},n=32}else t=String(t),r&64?(n=16,t=[Ja(t)]):n=8;e.children=t,e.shapeFlag|=n}function eo(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ye([t.class,r.class]));else if(e===`style`)t.style=me([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function to(e,t,n,r=null){yn(e,t,7,[n,r])}var no=Mi(),ro=0;function io(){return ro}function ao(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||no,o={uid:ro++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ne(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ia(i,a),emitsOptions:Bi(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=Ri.bind(null,o),e.ce&&e.ce(o),o}var oo=null,so=()=>oo||Bn,co,lo;{let e=pe(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};co=t(`__VUE_INSTANCE_SETTERS__`,e=>oo=e),lo=t(`__VUE_SSR_SETTERS__`,e=>mo=e)}var uo=e=>{let t=oo;return co(e),e.scope.on(),()=>{e.scope.off(),co(t)}},fo=()=>{oo&&oo.scope.off(),co(null)};function po(e){return e.vnode.shapeFlag&4}var mo=!1;function ho(e,t=!1,n=!1){t&&lo(t);let{props:r,children:i}=e.vnode,a=po(e);$i(e,r,a,t),fa(e,i,n||t);let o=a?go(e,t):void 0;return t&&lo(!1),o}function go(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,mi);let{setup:r}=n;if(r){Ze();let n=e.setupContext=r.length>1?bo(e):null,i=uo(e),a=vn(r,e,0,[e.props,n]),o=y(a);if(Qe(),i(),(o||e.sp)&&!Lr(e)&&Ar(e),o){if(a.then(fo,fo),t)return a.then(n=>{lo(!0);try{_o(e,n,t)}finally{lo(!1)}}).catch(t=>{bn(t,e,0)});e.asyncDep=a}else _o(e,a,t)}else vo(e,t)}function _o(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=sn(t)),vo(e,n)}function vo(e,t,n){let i=e.type;e.render||=i.render||r;{let t=uo(e);Ze();try{vi(e)}finally{Qe(),t()}}}var yo={get(e,t){return ct(e,`get`,``),e[t]}};function bo(e){return{attrs:new Proxy(e.attrs,yo),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function xo(e){return e.exposed?e.exposeProxy||=new Proxy(sn(Zt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in fi)return fi[n](e)},has(e,t){return t in e||t in fi}}):e.proxy}function So(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function Co(e){return h(e)&&`__vccOpts`in e}var M=(e,t)=>dn(e,t,mo);function wo(e,t,n){try{Ia(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?Ba(t)?j(e,null,[t]):j(e,t):j(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Ba(n)&&(n=[n]),j(e,t,n))}finally{Ia(1)}}var To=`3.5.44`,Eo=void 0,Do=typeof window<`u`&&window.trustedTypes;if(Do)try{Eo=Do.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Oo=Eo?e=>Eo.createHTML(e):e=>e,ko=`http://www.w3.org/2000/svg`,Ao=`http://www.w3.org/1998/Math/MathML`,jo=typeof document<`u`?document:null,Mo=jo&&jo.createElement(`template`),No={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?jo.createElementNS(ko,e):t===`mathml`?jo.createElementNS(Ao,e):n?jo.createElement(e,{is:n}):jo.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>jo.createTextNode(e),createComment:e=>jo.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>jo.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Mo.innerHTML=Oo(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Mo.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Po=`transition`,Fo=`animation`,Io=Symbol(`_vtc`),Lo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},Ro=s({},vr,Lo),zo=(e=>(e.displayName=`Transition`,e.props=Ro,e))((e,{slots:t})=>wo(xr,Ho(e),t)),Bo=(e,t=[])=>{d(e)?e.forEach(e=>e(...t)):e&&e(...t)},Vo=e=>e?d(e)?e.some(e=>e.length>1):e.length>1:!1;function Ho(e){let t={};for(let n in e)n in Lo||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:l=a,appearActiveClass:u=o,appearToClass:d=c,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=Uo(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:ee=y,onAppearCancelled:te=b}=t,ne=(e,t,n,r)=>{e._enterCancelled=r,Ko(e,t?d:c),Ko(e,t?u:o),n&&n()},re=(e,t)=>{e._isLeaving=!1,Ko(e,f),Ko(e,m),Ko(e,p),t&&t()},w=e=>(t,n)=>{let i=e?ee:y,o=()=>ne(t,e,n);Bo(i,[t,o]),qo(()=>{Ko(t,e?l:a),Go(t,e?d:c),Vo(i)||Yo(t,r,g,o)})};return s(t,{onBeforeEnter(e){Bo(v,[e]),Go(e,a),Go(e,o)},onBeforeAppear(e){Bo(C,[e]),Go(e,l),Go(e,u)},onEnter:w(!1),onAppear:w(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>re(e,t);Go(e,f),e._enterCancelled?(Go(e,p),$o(e)):($o(e),Go(e,p)),qo(()=>{e._isLeaving&&(Ko(e,f),Go(e,m),Vo(x)||Yo(e,r,_,n))}),Bo(x,[e,n])},onEnterCancelled(e){ne(e,!1,void 0,!0),Bo(b,[e])},onAppearCancelled(e){ne(e,!0,void 0,!0),Bo(te,[e])},onLeaveCancelled(e){re(e),Bo(S,[e])}})}function Uo(e){if(e==null)return null;if(v(e))return[Wo(e.enter),Wo(e.leave)];{let t=Wo(e);return[t,t]}}function Wo(e){return de(e)}function Go(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Io]||(e[Io]=new Set)).add(t)}function Ko(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[Io];n&&(n.delete(t),n.size||(e[Io]=void 0))}function qo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Jo=0;function Yo(e,t,n,r){let i=e._endId=++Jo,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=Xo(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function Xo(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${Po}Delay`),a=r(`${Po}Duration`),o=Zo(i,a),s=r(`${Fo}Delay`),c=r(`${Fo}Duration`),l=Zo(s,c),u=null,d=0,f=0;t===Po?o>0&&(u=Po,d=o,f=a.length):t===Fo?l>0&&(u=Fo,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?Po:Fo:null,f=u?u===Po?a.length:c.length:0);let p=u===Po&&/\b(?:transform|all)(?:,|$)/.test(r(`${Po}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Zo(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>Qo(t)+Qo(e[n])))}function Qo(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function $o(e){return(e?e.ownerDocument:document).body.offsetHeight}function es(e,t,n){let r=e[Io];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var ts=Symbol(`_vod`),ns=Symbol(`_vsh`),rs={name:`show`,beforeMount(e,{value:t},{transition:n}){e[ts]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):is(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),is(e,!0),r.enter(e)):r.leave(e,()=>{is(e,!1)}):is(e,t))},beforeUnmount(e,{value:t}){is(e,t)}};function is(e,t){e.style.display=t?e[ts]:`none`,e[ns]=!t}var as=Symbol(``),os=/(?:^|;)\s*display\s*:/;function ss(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??ls(r,t,``)}else for(let e in t)n[e]??ls(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?ls(r,i,``):ps(e,i,!g(t)&&t?t[i]:void 0,o)||ls(r,i,o)}}else if(i){if(t!==n){let e=r[as];e&&(n+=`;`+e),r.cssText=n,a=os.test(n)}}else t&&e.removeAttribute(`style`);ts in e&&(i&&t===n||(e[ts]=a?r.display:``),e[ns]&&(r.display=`none`))}var cs=/\s*!important$/;function ls(e,t,n){if(d(n))n.forEach(n=>ls(e,t,n));else if(n??=``,t.startsWith(`--`))cs.test(n)?e.setProperty(t,n.replace(cs,``),`important`):e.setProperty(t,n);else{let r=fs(e,t);cs.test(n)?e.setProperty(ae(r),n.replace(cs,``),`important`):e[r]=n}}var us=[`Webkit`,`Moz`,`ms`],ds={};function fs(e,t){let n=ds[t];if(n)return n;let r=w(t);if(r!==`filter`&&r in e)return ds[t]=r;r=oe(r);for(let n=0;n<us.length;n++){let i=us[n]+r;if(i in e)return ds[t]=i}return t}function ps(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var ms=`http://www.w3.org/1999/xlink`;function hs(e,t,n,r,i,a=be(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(ms,t.slice(6,t.length)):e.setAttributeNS(ms,t,n):n==null||a&&!xe(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function gs(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Oo(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=xe(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function _s(e,t,n,r){e.addEventListener(t,n,r)}function vs(e,t,n,r){e.removeEventListener(t,n,r)}var ys=Symbol(`_vei`);function bs(e,t,n,r,i=null){let a=e[ys]||(e[ys]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Cs(t);r?_s(e,n,a[t]=Ds(r,i),s):o&&(vs(e,n,o,s),a[t]=void 0)}}var xs=/(Once|Passive|Capture)$/,Ss=/^on:?(?:Once|Passive|Capture)$/;function Cs(e){let t,n;for(;(n=e.match(xs))&&!Ss.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):ae(e.slice(2)),t]}var ws=0,Ts=Promise.resolve(),Es=()=>ws||=(Ts.then(()=>ws=0),Date.now());function Ds(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&yn(e,t,5,a)}}else yn(r,t,5,[e])};return n.value=e,n.attached=Es(),n}var Os=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,ks=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?es(e,r,c):t===`style`?ss(e,n,r):a(t)?o(t)||bs(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):As(e,t,r,c))?(gs(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||hs(e,t,r,c,s,t!==`value`)):e._isVueCE&&(js(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?gs(e,w(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),hs(e,t,r,c))};function As(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Os(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Os(t)&&g(n)?!1:t in e}function js(e,t){let n=e._def.props;if(!n)return!1;let r=w(t);return Array.isArray(n)?n.some(e=>w(e)===r):Object.keys(n).some(e=>w(e)===r)}var Ms=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>ce(t,e):t};function Ns(e){e.target.composing=!0}function Ps(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var Fs=Symbol(`_assign`),Is=Symbol(`_initialValue`);function Ls(e,t,n){return t&&(e=e.trim()),n&&(e=ue(e)),e}var Rs={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[Is]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[Is]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Fs]=Ms(i);let a=r||i.props&&i.props.type===`number`;_s(e,t?`change`:`input`,t=>{t.target.composing||e[Fs](Ls(e.value,n,a))}),(n||a)&&_s(e,`change`,()=>{e.value=Ls(e.value,n,a)}),t||(_s(e,`compositionstart`,Ns),_s(e,`compositionend`,Ps),_s(e,`change`,Ps))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[Is];delete e[Is],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[Fs](Ls(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[Fs]=Ms(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?ue(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},zs={deep:!0,created(e,t,n){e[Fs]=Ms(n),_s(e,`change`,()=>{let t=e._modelValue,n=Gs(e),r=e.checked,i=e[Fs];if(d(t)){let e=De(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(p(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(Ks(e,r))})},mounted:Bs,beforeUpdate(e,t,n){e[Fs]=Ms(n),Bs(e,t,n)}};function Bs(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(d(t))i=De(t,r.props.value)>-1;else if(p(t))i=t.has(r.props.value);else{if(t===n)return;i=Ee(t,Ks(e,!0))}e.checked!==i&&(e.checked=i)}var Vs={created(e,{value:t},n){e.checked=Ee(t,n.props.value),e[Fs]=Ms(n),_s(e,`change`,()=>{e[Fs](Gs(e))})},beforeUpdate(e,{value:t,oldValue:n},r){e[Fs]=Ms(r),t!==n&&(e.checked=Ee(t,r.props.value))}},Hs={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,_s(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?ue(Gs(e)):Gs(e)),r=e.multiple,i=r?p(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?d(i)?t.slice():t:i];try{e[Fs](i)}finally{kn(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[Fs]=Ms(r)},mounted(e,{value:t}){Ws(e,t)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[Fs]=Ms(n)},updated(e,{value:t}){let n=e._pendingValue;e._pendingValue=void 0,n&&n[0]===e.multiple&&Us(t,n[1],n[0])||Ws(e,t)}};function Us(e,t,n){if(!n||d(e))return Ee(e,t);if(p(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function Ws(e,t){let n=e.multiple,r=d(t);if(!n||r||p(t)){for(let i=0,a=e.options.length;i<a;i++){let a=e.options[i],o=Gs(a);if(n){if(r){let e=typeof o;a.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(o)):De(t,o)>-1}else a.selected=t.has(o)}else if(Ee(Gs(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function Gs(e){return`_value`in e?e._value:e.value}function Ks(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var qs={created(e,t,n){Ys(e,t,n,null,`created`)},mounted(e,t,n){Ys(e,t,n,null,`mounted`)},beforeUpdate(e,t,n,r){Ys(e,t,n,r,`beforeUpdate`)},updated(e,t,n,r){Ys(e,t,n,r,`updated`)}};function Js(e,t){switch(e){case`SELECT`:return Hs;case`TEXTAREA`:return Rs;default:switch(t){case`checkbox`:return zs;case`radio`:return Vs;default:return Rs}}}function Ys(e,t,n,r,i){let a=Js(e.tagName,n.props&&n.props.type)[i];a&&a(e,t,n,r)}var Xs=[`ctrl`,`shift`,`alt`,`meta`],Zs={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Xs.some(n=>e[`${n}Key`]&&!t.includes(n))},Qs=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Zs[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},$s={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},ec=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=ae(n.key);if(t.some(e=>e===r||$s[e]===r))return e(n)}))},tc=s({patchProp:ks},No),nc;function rc(){return nc||=ha(tc)}var ic=((...e)=>{let t=rc().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=oc(e);if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,ac(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function ac(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function oc(e){return g(e)?document.querySelector(e):e}var sc=`（未知女优）`,cc=[`24h`,`7d`,`30d`],lc=[`24h`,`7d`,`30d`],uc=[`date`,`added`],dc=[`familiar`,`balanced`,`explore`,`new_only`],fc=`/api/crypto/session`,pc=`X-LTX-Session`,mc=`X-LTX-Request`,hc=`X-LTX-Accept-Format`,gc=`bin-v2`,_c=`ltx-api-response-v1`,vc=new TextEncoder;function yc(e){let t=vc.encode(e);return t.buffer instanceof ArrayBuffer?t:new Uint8Array(t)}function bc(e,t,n,r,i,a){return yc(JSON.stringify([_c,e,t,n.toUpperCase(),r,i,a]))}function xc(e){return yc(`${_c}:${e}`)}var Sc=1e4,Cc=15e3,wc=`ltx.transport.v1:`,Tc=new Set([`image/jpeg`,`image/png`,`image/gif`,`image/webp`,`image/avif`,`image/bmp`]),Ec=[`content-length`,`content-encoding`,`transfer-encoding`,`etag`,`content-md5`,`digest`,`content-digest`,`repr-digest`],Dc=new TextDecoder(`utf-8`,{fatal:!0});function Oc(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function kc(e){if(typeof e!=`string`||!/^[A-Za-z0-9_-]+$/.test(e)||e.length%4==1)throw Error(`Invalid encrypted response`);let t=atob(e.replace(/-/g,`+`).replace(/_/g,`/`)+`=`.repeat((4-e.length%4)%4)),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function Ac(e){return e.reason??new DOMException(`The operation was aborted.`,`AbortError`)}function jc(e){if(e.aborted)throw Ac(e)}function Mc(e,t){return t.aborted?Promise.reject(Ac(t)):new Promise((n,r)=>{let i=()=>{t.removeEventListener(`abort`,i),r(Ac(t))};t.addEventListener(`abort`,i,{once:!0}),e.then(e=>{t.removeEventListener(`abort`,i),n(e)},e=>{t.removeEventListener(`abort`,i),r(e)})})}function Nc(e,t){return e.method===`HEAD`||e.method===`OPTIONS`||t.pathname===`/api/crypto/session`||t.pathname===`/api/verify`||t.pathname===`/api/export`||t.pathname===`/api/metrics/rum`||t.pathname===`/health`||t.pathname===`/healthz`}function Pc(e,t,n){return t.pathname!==`/api/evidence`||!Tc.has(n)?!1:(e.headers.get(`accept`)??``).split(`,`).some(e=>{let t=e.split(`;`,1)[0].trim().toLowerCase();return t===n||t.endsWith(`/*`)&&t!==`*/*`&&n.startsWith(t.slice(0,-1))})}function Fc(e){for(let t=Object.getPrototypeOf(e);t&&t!==Object.prototype;t=Object.getPrototypeOf(t)){let n=Object.getOwnPropertyDescriptor(t,`bodyUsed`)?.get;if(n)return!!n.call(e)}return!1}function Ic(e,t,n,r){let i=new Response(e,t),a=!1,o=()=>a||Fc(i),s=()=>{if(o())throw TypeError(`Body is unusable`);a=!0};return Object.defineProperties(i,{json:{configurable:!0,writable:!0,value:async()=>(s(),r)},text:{configurable:!0,writable:!0,value:async()=>(s(),n)},bodyUsed:{configurable:!0,get:o}}),i}async function Lc(e,t,n,r,i,a,o){let s=await e.text();s.length;let c=JSON.parse(s);if(c.v!==1||c.sid!==t.sid||c.rid!==n||c.encoding!==`identity`&&c.encoding!==`gzip`)throw Error(`Invalid encrypted response`);let l=kc(c.iv);if(l.length!==12)throw Error(`Invalid encrypted response`);let u=await crypto.subtle.decrypt({name:`AES-GCM`,iv:l,additionalData:bc(t.sid,n,r.method,i.pathname+i.search,e.status,c.encoding)},t.key,kc(c.body));if(c.encoding===`gzip`){let e=new Blob([u]).stream().pipeThrough(new DecompressionStream(`gzip`));u=await new Response(e).arrayBuffer()}let d=Dc.decode(u),f=JSON.parse(d);if(r.signal.aborted)throw Ac(r.signal);let p=new Headers(e.headers);for(let e of Ec)p.delete(e);return p.set(`Content-Type`,`application/json; charset=utf-8`),Ic(u,{status:e.status,statusText:e.statusText,headers:p},d,f)}async function Rc(e,t,n,r,i,a,o){let s=await e.arrayBuffer(),c=s.byteLength;if(c<18||c>67108864)throw Error(`Invalid encrypted response`);let l=new Uint8Array(s);if(l[0]!==2)throw Error(`Invalid encrypted response`);let u=l[1];if(u!==0&&u!==1)throw Error(`Invalid encrypted response`);let d=u===1?`gzip`:`identity`,f=l.subarray(2,14),p=l[14]<<8|l[15],m=l[16]<<8|l[17];if(p===0||p>128||m<16||m>128)throw Error(`Invalid encrypted response`);let h=18+p+m;if(h+16>c)throw Error(`Invalid encrypted response`);let g=Dc.decode(l.subarray(18,18+p)),_=Dc.decode(l.subarray(18+p,h));if(g!==t.sid||_!==n)throw Error(`Invalid encrypted response`);let v=await crypto.subtle.decrypt({name:`AES-GCM`,iv:f,additionalData:bc(t.sid,n,r.method,i.pathname+i.search,e.status,d)},t.key,l.subarray(h));if(d===`gzip`){let e=new Blob([v]).stream().pipeThrough(new DecompressionStream(`gzip`));v=await new Response(e).arrayBuffer()}let y=Dc.decode(v),b=JSON.parse(y);if(r.signal.aborted)throw Ac(r.signal);let x=new Headers(e.headers);for(let e of Ec)x.delete(e);return x.set(`Content-Type`,`application/json; charset=utf-8`),Ic(v,{status:e.status,statusText:e.statusText,headers:x},y,b)}function zc(e){return e===`/api/items`||e===`/api/items/query`||e===`/api/items/batch`||e===`/api/lists`||e.startsWith(`/api/lists/`)}function Bc(e){return wc+e}function Vc(e){try{globalThis.sessionStorage?.removeItem(Bc(e))}catch{}}function Hc(e,t,n,r,i){try{let a=globalThis.sessionStorage;if(!a)return;let o={v:1,sid:t,key:Oc(n),expiresAt:r,...i?{capabilities:i}:{}};a.setItem(Bc(e),JSON.stringify(o))}catch{}}var Uc=new Map,Wc=new Map;function Gc(e){try{if(e)return new URL(e).origin;if(typeof location<`u`&&location.origin&&location.origin!==`null`)return location.origin}catch{}return``}function Kc(e,t){let n=Array.isArray(t?.catalogResponseModes)?t.catalogResponseModes.filter(e=>typeof e==`string`&&e.length>0):[];Uc.set(e,new Set(n))}function qc(e){if(!Uc.has(e))try{let t=globalThis.sessionStorage;if(!t||!e)return;for(let n of[`include`,`same-origin`]){let r=t.getItem(Bc(`${e}\n${n}`));if(!r)continue;let i=JSON.parse(r);if(i&&i.v===1&&Number.isFinite(i.expiresAt)&&i.expiresAt>Date.now()+Cc&&i.capabilities){Kc(e,i.capabilities);return}}}catch{}}function Jc(e,t){let n=Gc(t);return!Wc.get(n)?.has(e)&&(Uc.has(n)||qc(n),!!Uc.get(n)?.has(e))}function Yc(e,t){let n=Gc(t),r=Wc.get(n);r||(r=new Set,Wc.set(n,r)),r.add(e)}async function Xc(e,t){let n=null;try{n=globalThis.sessionStorage?.getItem(Bc(e))??null}catch{return}if(n)try{let r=JSON.parse(n);if(!r||r.v!==1||typeof r.sid!=`string`||!r.sid||!Number.isFinite(r.expiresAt)||r.expiresAt<=Date.now()+Cc){Vc(e);return}let i=kc(r.key);if(i.length!==32){Vc(e);return}let a=await crypto.subtle.importKey(`raw`,i,{name:`AES-GCM`,length:256},!1,[`decrypt`]);return Kc(t,r.capabilities),{sid:r.sid,key:a,expiresAt:r.expiresAt,capabilities:r.capabilities}}catch{Vc(e);return}}function Zc(e=(e,t)=>globalThis.fetch(e,t),t={}){let n=!!t.persist,r=new Map;async function i(t,r,i,a){let o=await crypto.subtle.generateKey({name:`ECDH`,namedCurve:`P-256`},!1,[`deriveBits`]);jc(a);let s=Oc(new Uint8Array(await crypto.subtle.exportKey(`raw`,o.publicKey)));jc(a);let c=await e(new Request(r+fc,{method:`POST`,credentials:i,signal:a,headers:{"Content-Type":`application/json`},body:JSON.stringify({v:1,publicKey:s})}));if(jc(a),!c.ok)return{response:c};let l=await c.json();if(jc(a),l.v!==1||typeof l.sid!=`string`||!l.sid||!Number.isFinite(l.expiresAt)||l.expiresAt<=Date.now())throw Error(`Invalid session response`);let u=kc(l.publicKey),d=kc(l.salt);if(u.length!==65||d.length!==32)throw Error(`Invalid session response`);let f=await crypto.subtle.importKey(`raw`,u,{name:`ECDH`,namedCurve:`P-256`},!1,[]);jc(a);let p=await crypto.subtle.deriveBits({name:`ECDH`,public:f},o.privateKey,256);jc(a);let m=await crypto.subtle.importKey(`raw`,p,`HKDF`,!1,[`deriveKey`]);jc(a);let h;if(n){let e=await crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:d,info:xc(l.sid)},m,{name:`AES-GCM`,length:256},!0,[`decrypt`]);jc(a);let n=new Uint8Array(await crypto.subtle.exportKey(`raw`,e));jc(a),Hc(t,l.sid,n,l.expiresAt,l.capabilities),h=await crypto.subtle.importKey(`raw`,n,{name:`AES-GCM`,length:256},!1,[`decrypt`]),n.fill(0)}else h=await crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:d,info:xc(l.sid)},m,{name:`AES-GCM`,length:256},!1,[`decrypt`]);return jc(a),Kc(r,l.capabilities),{session:{sid:l.sid,key:h,expiresAt:l.expiresAt,capabilities:l.capabilities}}}function a(e,t,r,a,o){if(jc(o),e.current&&e.current.expiresAt>Date.now())return Promise.resolve({session:e.current});if(!e.pending){let o=new AbortController,s=setTimeout(()=>o.abort(new DOMException(`Session negotiation timed out.`,`TimeoutError`)),Sc),c=Mc((async()=>{if(n){let n=await Xc(t,r.origin);if(jc(o.signal),n)return e.current=n,{session:n}}let s=await i(t,r.origin,a,o.signal);return`session`in s&&(e.current=s.session),s})(),o.signal),l={promise:c,controller:o,waiters:0};e.pending=l,c.finally(()=>{clearTimeout(s),e.pending===l&&(e.pending=void 0)}).catch(()=>{})}let s=e.pending;return s.waiters++,Mc(s.promise,o).finally(()=>{s.waiters--,o.aborted&&s.waiters===0&&e.pending===s&&(e.pending=void 0,s.controller.abort(Ac(o)))})}return async(t,i)=>{let o=new Request(t,i),s=new URL(o.url);if(o.signal.aborted)throw Ac(o.signal);if(Nc(o,s))return e(o);let c=`${s.origin}\n${o.credentials}`,l=r.get(c);l||(l={},r.set(c,l));let u=typeof performance<`u`&&typeof performance.now==`function`?performance.now():Date.now();for(let t=0;t<2;t++){let r=await a(l,c,s,o.credentials,o.signal);if(`response`in r)return r.response.clone();let i=r.session,d=Oc(crypto.getRandomValues(new Uint8Array(16))),f=new Headers(o.headers);f.set(pc,i.sid),f.set(mc,d),zc(s.pathname)&&i.capabilities?.transportFormats?.includes(`bin-v2`)&&f.set(hc,gc);let p=await e(new Request(o.body?o.clone():o,{headers:f})),m=(p.headers.get(`content-type`)??``).split(`;`,1)[0].trim().toLowerCase();if(p.status===428&&t===0&&m===`application/json`&&(await p.clone().json().catch(()=>null))?.reason===`cryptoSession`)l.current===i&&(l.current=void 0),n&&Vc(c);else{if(m===`application/vnd.ltx.encrypted+bin`)return Rc(p,i,d,o,s,u,t>0);if(m===`application/vnd.ltx.encrypted+json`)return Lc(p,i,d,o,s,u,t>0);if(!p.ok||p.status===204||p.status===205||Pc(o,s,m))return p;throw Error(`Expected an encrypted response`)}}throw Error(`Session retry exhausted`)}}var Qc=Zc(void 0,{persist:!0}),$c=20,el=10,tl=15e3,nl=(()=>{try{return!0}catch{return!0}})(),rl=.1,il=``,al=(e,t)=>globalThis.fetch(e,t),ol=()=>Math.random(),sl=()=>typeof performance<`u`&&typeof performance.now==`function`?performance.now():Date.now(),cl=[],ll=new Map,ul,dl=!1;function fl(e){nl=!!e,nl||(cl.length=0,ll.clear(),ul&&=(clearTimeout(ul),void 0))}function pl(e){e.enabled!==void 0&&fl(e.enabled),e.okSampleRate!==void 0&&e.okSampleRate>0&&e.okSampleRate<=1&&(rl=e.okSampleRate),e.apiBase!==void 0&&(il=e.apiBase.replace(/\/+$/,``)),e.fetch&&(al=e.fetch),e.random&&(ol=e.random),e.now&&(sl=e.now)}function ml(){try{if(typeof window<`u`&&(typeof window.matchMedia==`function`&&window.matchMedia(`(max-width: 768px)`).matches||typeof window.innerWidth==`number`&&window.innerWidth>0&&window.innerWidth<=768))return`mobile`}catch{}return`desktop`}function hl(e){if(!e||typeof e!=`object`)return`other`;let t=e;if(t.name===`AbortError`)return`cancelled`;switch(t.reason){case`snapshotExpired`:return`snapshotExpired`;case`requestReplay`:return`requestReplay`;case`versionConflict`:case`editConflict`:case`conflict`:return`editConflict`;case`rate`:return`rateLimited`;case`verify`:return`verifyRequired`;case`origin`:case`bot`:return`denied`;case`cryptoUnavailable`:case`serviceUnavailable`:case`catalogUnavailable`:return`depUnavailable`}if(typeof t.status==`number`){if(t.status===429)return`rateLimited`;if(t.status===403||t.status===451)return`denied`;if(t.status===409)return`editConflict`;if(t.status===502||t.status===503||t.status===504)return`depUnavailable`;if(t.status>=500)return`serverError`;if(t.status>=400)return`clientError`}return t.name===`TypeError`?`network`:`other`}function gl(e,t){return e===`verifyRequired`?`verify`:e===`denied`?`denied`:t===`failed`?`error`:`normal`}function _l(){if(!(dl||typeof document>`u`||typeof window>`u`)){dl=!0;try{document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&yl()}),window.addEventListener(`pagehide`,()=>{yl()})}catch{}}}function vl(){!ul&&nl&&(ul=setTimeout(()=>{ul=void 0,yl()},tl))}async function yl(){if(!nl||!cl.length)return!0;let e=cl.splice(0,$c);ul&&=(clearTimeout(ul),void 0);try{let t=await al(`${il}/api/metrics/rum`,{method:`POST`,credentials:`include`,keepalive:!0,headers:{"Content-Type":`application/json`},body:JSON.stringify({events:e})});return t.ok||t.status===204}catch{return!1}}function bl(e,t){let n=sl(),r=!1,i=0,a=!1,o=!1,s=`none`;return{recordExtraRequest(){i=Math.min(20,i+1),a=!0},markRecovered(e){o=!0,a=!0,e&&e!==`none`&&(s=e)},finish(c,l){if(r||!nl)return;r=!0,_l();let u=t??ml(),d=Math.max(0,Math.min(6e5,Math.round(sl()-n))),f=l?.failureReason??(c===`ok`?o?s:`none`:c===`cancelled_nav`||c===`cancelled_unknown`?`cancelled`:`other`),p=l?.pageClass??gl(f,c),m=c===`ok`&&!o&&!a?rl:1,h=`${e}:${u}`;if(m<1&&ol()>=m){ll.set(h,Math.min(1e4,(ll.get(h)??0)+1));return}let g=ll.get(h)??0;ll.delete(h);let _={op:e,device:u,pageClass:p,outcome:c,failureReason:f,durationMs:d,extraRequests:i,retried:a,recovered:o,sampleRate:m,sampledOut:g};cl.length>=$c&&cl.shift(),cl.push(_),cl.length>=el?yl():vl()}}}var xl=`㑯㑔㑳㑇㑶㐹㓨刾㗲𠵾㘚㘎㜄㚯㜏㛣㜢𡞱㠏㟆㠣𫵷㥮㤘㩜㨫㩳㧐㩵擜㺏𤠋䁪𥇢䁻䀥䃮鿎䊷䌶䋙䌺䋚䌻䋹䌿䋻䌾䍦䍠䎱䎬䓣𬜯䙡䙌䜀䜧䝼䞍䡵𫟦䥇䦂䥑鿏䥕𬭯䥱䥾䦛䦶䦟䦷䧢𨸟䮄𫠊䯀䯅䰾鲃䱷䲣䱽䲝䲁鳚䲘鳤䴉鹮丟丢並并乾干亂乱亙亘亞亚佇伫佈布佔占併并來来侖仑侶侣侷局俁俣係系俔伣俠侠俥伡俬私倀伥倆俩倈俫倉仓個个們们倖幸倫伦倲㑈偉伟偑㐽側侧偵侦偽伪傌㐷傑杰傖伧傘伞備备傢家傭佣傯偬傳传傴伛債债傷伤傾倾僂偻僅仅僉佥僑侨僕仆僞伪僤𫢸僥侥僨偾僱雇價价儀仪儁俊儂侬億亿儈侩儉俭儎傤儐傧儔俦儕侪儘尽償偿優优儲储儷俪儸㑩儺傩儻傥儼俨兇凶兌兑兒儿兗兖內内兩两冊册冑胄冪幂凈净凍冻凜凛凱凯別别刪删剄刭則则剋克剎刹剗刬剛刚剝剥剮剐剴剀創创剷铲劃划劄札劇剧劉刘劊刽劌刿劍剑劏㓥劑剂劚㔉勁劲動动務务勛勋勝胜勞劳勢势勣𪟝勩勚勱劢勳勋勵励勸劝勻匀匭匦匯汇匱匮區区協协卹恤卻却卽即厙厍厠厕厤历厭厌厲厉厴厣參参叄叁叢丛吒咤吳吴吶呐呂吕咼呙員员唄呗唸念問问啓启啞哑啟启啢唡喎㖞喚唤喪丧喫吃喬乔單单喲哟嗆呛嗇啬嗊唝嗎吗嗚呜嗩唢嗰𠮶嗶哔嘆叹嘍喽嘓啯嘔呕嘖啧嘗尝嘜唛嘩哗嘮唠嘯啸嘰叽嘵哓嘸呒嘽啴噁恶噓嘘噚㖊噝咝噠哒噥哝噦哕噯嗳噲哙噴喷噸吨噹当嚀咛嚇吓嚌哜嚐尝嚕噜嚙啮嚥咽嚦呖嚧𠰷嚨咙嚮向嚲亸嚳喾嚴严嚶嘤囀啭囁嗫囂嚣囅冁囈呓囉啰囌苏囑嘱囪囱圇囵國国圍围園园圓圆圖图團团垻坝埡垭埨𫭢埰采執执堅坚堊垩堖垴堝埚堯尧報报場场塊块塋茔塏垲塒埘塗涂塚冢塢坞塤埙塵尘塸𫭟塹堑塿𪣻墊垫墜坠墠𫮃墮堕墰坛墳坟墶垯墻墙墾垦壇坛壋垱壎埙壓压壗𡋤壘垒壙圹壚垆壜坛壞坏壟垄壠垅壢坜壩坝壪塆壯壮壺壶壼壸壽寿夠够夢梦夥伙夾夹奐奂奧奥奩奁奪夺奬奖奮奋奼姹妝妆姍姗姦奸娙𫰛娛娱婁娄婦妇婭娅媧娲媯妫媰㛀媼媪媽妈嫋袅嫗妪嫵妩嫺娴嫻娴嫿婳嬀妫嬃媭嬈娆嬋婵嬌娇嬙嫱嬡嫒嬤嬷嬪嫔嬰婴嬸婶孃娘孋㛤孌娈孫孙學学孻𡥧孿孪宮宫寀采寢寝實实寧宁審审寫写寬宽寵宠寶宝將将專专尋寻對对導导尷尴屆届屍尸屓屃屜屉屢屡層层屨屦屬属岡冈峯峰峴岘島岛峽峡崍崃崑昆崗岗崙仑崢峥崬岽嵐岚嵗岁嵽𫶇嵾㟥嶁嵝嶄崭嶇岖嶔嵚嶗崂嶠峤嶢峣嶧峄嶨峃嶮崄嶸嵘嶺岭嶼屿嶽岳巋岿巒峦巔巅巖岩巘𪩘巰巯巹卺帥帅師师帳帐帶带幀帧幃帏幓㡎幗帼幘帻幟帜幣币幫帮幬帱幷并幹干幾几庫库廁厕廂厢廄厩廈厦廎庼廕荫廚厨廝厮廞𫷷廟庙廠厂廡庑廢废廣广廩廪廬庐廳厅弒弑弔吊弳弪張张強强彄𫸩彆别彈弹彌弥彎弯彔录彙汇彠彟彥彦彫雕彲彨彿佛後后徑径從从徠徕復复徵征徹彻恆恒恥耻悅悦悞悮悵怅悶闷悽凄惡恶惱恼惲恽惻恻愛爱愜惬愨悫愴怆愷恺愾忾慄栗態态慍愠慘惨慚惭慟恸慣惯慤悫慪怄慫怂慮虑慳悭慶庆慺㥪慼戚慾欲憂忧憊惫憐怜憑凭憒愦憖慭憚惮憤愤憫悯憮怃憲宪憶忆懇恳應应懌怿懍懔懞蒙懟怼懣懑懤㤽懨恹懲惩懶懒懷怀懸悬懺忏懼惧懾慑戀恋戇戆戔戋戧戗戩戬戰战戱戯戲戏戶户扞捍拋抛拚拼挩捝挱挲挾挟捨舍捫扪捱挨捲卷掃扫掄抡掆㧏掗挜掙挣掛挂採采揀拣揚扬換换揮挥揯搄損损搖摇搗捣搧扇搵揾搶抢摑掴摜掼摟搂摯挚摳抠摶抟摺折摻掺撈捞撏挦撐撑撓挠撝㧑撟挢撣掸撥拨撫抚撲扑撳揿撻挞撾挝撿捡擁拥擄掳擇择擊击擋挡擓㧟擔担據据擠挤擡抬擣捣擬拟擯摈擰拧擱搁擲掷擴扩擷撷擺摆擻擞擼撸擽㧰擾扰攄摅攆撵攏拢攔拦攖撄攙搀攛撺攜携攝摄攢攒攣挛攤摊攪搅攬揽敎教敓敚敗败敘叙敵敌數数斂敛斃毙斆敩斕斓斬斩斷断於于旂旗旣既昇升時时晉晋晛𬀪晝昼暈晕暉晖暐𬀩暘旸暢畅暫暂曄晔曆历曇昙曉晓曏向曖暧曠旷曥𣆐曨昽曬晒書书會会朥𦛨朧胧朮术東东枴拐柵栅柺拐査查桱𣐕桿杆梔栀梘枧梜𬂩條条梟枭梲棁棄弃棊棋棖枨棗枣棟栋棡㭎棧栈棲栖棶梾椏桠椲㭏楊杨楓枫楨桢業业極极榘矩榦干榪杩榮荣榲榅榿桤構构槍枪槓杠槤梿槧椠槨椁槮椮槳桨槶椢槼椝樁桩樂乐樅枞樑梁樓楼標标樞枢樢㭤樣样樧榝樫㭴樳桪樸朴樹树樺桦樿椫橈桡橋桥機机橢椭橫横橯𣓿檁檩檉柽檔档檜桧檟槚檢检檣樯檮梼檯台檳槟檸柠檻槛櫃柜櫍𬃊櫓橹櫚榈櫛栉櫝椟櫞橼櫟栎櫥橱櫧槠櫨栌櫪枥櫫橥櫬榇櫱蘖櫳栊櫸榉櫻樱欄栏欅榉權权欏椤欒栾欓𣗋欖榄欞棂欽钦歎叹歐欧歟欤歡欢歲岁歷历歸归歿殁殘残殞殒殤殇殨㱮殫殚殭僵殮殓殯殡殰㱩殲歼殺杀殻壳殼壳毀毁毆殴毿毵氂牦氈毡氌氇氣气氫氢氬氩氳氲氾泛汎泛汙污決决沒没沖冲況况泝溯洩泄洶汹浹浃浿𬇙涇泾涗涚涼凉淒凄淚泪淥渌淨净淩凌淪沦淵渊淶涞淺浅渙涣減减渢沨渦涡測测渾浑湊凑湋𣲗湞浈湧涌湯汤溈沩準准溝沟溫温溮浉溳涢溼湿滄沧滅灭滌涤滎荥滙汇滬沪滯滞滲渗滷卤滸浒滻浐滾滚滿满漁渔漊溇漍𬇹漚沤漢汉漣涟漬渍漲涨漵溆漸渐漿浆潁颍潑泼潔洁潕𣲘潙沩潚㴋潛潜潤润潯浔潰溃潷滗潿涠澀涩澆浇澇涝澐沄澗涧澠渑澤泽澦滪澩泶澫𬇕澮浍澱淀澾㳠濁浊濃浓濄㳡濆𣸣濕湿濘泞濚溁濛蒙濜浕濟济濤涛濧㳔濫滥濰潍濱滨濺溅濼泺濾滤瀂澛瀅滢瀆渎瀇㲿瀉泻瀋沈瀏浏瀕濒瀘泸瀝沥瀟潇瀠潆瀦潴瀧泷瀨濑瀰弥瀲潋瀾澜灃沣灄滠灑洒灒𪷽灕漓灘滩灙𣺼灝灏灡㳕灣湾灤滦灧滟灩滟災灾為为烏乌烴烃無无煉炼煒炜煙烟煢茕煥焕煩烦煬炀煱㶽熅煴熒荧熗炝熰𬉼熱热熲颎熾炽燀𬊤燁烨燈灯燉炖燒烧燖𬊈燙烫燜焖營营燦灿燬毁燭烛燴烩燶㶶燻熏燼烬燾焘爍烁爐炉爛烂爭争爲为爺爷爾尔牀床牆墙牘牍牴抵牽牵犖荦犛牦犢犊犧牺狀状狹狭狽狈猙狰猶犹猻狲獁犸獃呆獄狱獅狮獎奖獨独獪狯獫猃獮狝獰狞獱㺍獲获獵猎獷犷獸兽獺獭獻献獼猕玀猡現现琱雕琺珐琿珲瑋玮瑒玚瑣琐瑤瑶瑩莹瑪玛瑲玱璉琏璊𫞩璕𬍤璗𬍡璡琎璣玑璦瑷璫珰璯㻅環环璵玙璸瑸璽玺璿璇瓅𬍛瓊琼瓏珑瓔璎瓚瓒瓛𤩽甌瓯甕瓮產产産产畝亩畢毕畫画異异畵画當当疇畴疊叠痙痉痠酸痾疴瘂痖瘋疯瘍疡瘓痪瘞瘗瘡疮瘧疟瘮瘆瘲疭瘺瘘瘻瘘療疗癆痨癇痫癉瘅癒愈癘疠癟瘪癡痴癢痒癤疖癥症癧疬癩癞癬癣癭瘿癮瘾癰痈癱瘫癲癫發发皁皂皚皑皰疱皸皲皺皱盃杯盜盗盞盏盡尽監监盤盘盧卢盪荡眞真眥眦眾众睍𪾢睏困睜睁睞睐瞘眍瞜䁖瞞瞒瞶瞆瞼睑矇蒙矓眬矚瞩矯矫硃朱硜硁硤硖硨砗硯砚碕埼碩硕碭砀碸砜確确碼码碽䂵磑硙磚砖磠硵磣碜磧碛磯矶磽硗磾䃅礄硚礎础礐𬒈礙碍礦矿礪砺礫砾礬矾礱砻祕秘祿禄禍祸禎祯禕祎禡祃禦御禪禅禮礼禰祢禱祷禿秃秈籼稅税稈秆稏䅉稜棱稟禀種种稱称穀谷穇䅟穌稣積积穎颖穠秾穡穑穢秽穩稳穫获穭穞窩窝窪洼窮穷窯窑窵窎窶窭窺窥竄窜竅窍竇窦竈灶竊窃竪竖競竞筆笔筍笋筧笕筴䇲箇个箋笺箏筝箚札節节範范築筑篋箧篔筼篠筿篢𬕂篤笃篩筛篳筚篸𥮾簀箦簍篓簑蓑簞箪簡简簣篑簫箫簹筜簽签簾帘籃篮籅𥫣籌筹籔䉤籙箓籛篯籜箨籟籁籠笼籤签籩笾籪簖籬篱籮箩籲吁粵粤糉粽糝糁糞粪糧粮糰团糲粝糴籴糶粜糹纟糾纠紀纪紂纣紃𬘓約约紅红紆纡紇纥紈纨紉纫紋纹納纳紐纽紓纾純纯紕纰紖纼紗纱紘纮紙纸級级紛纷紜纭紝纴紞𬘘紡纺紬䌷紮扎細细紱绂紲绁紳绅紵纻紹绍紺绀紼绋紿绐絀绌終终絃弦組组絅䌹絆绊絎绗結结絕绝絛绦絝绔絞绞絡络絢绚給给絨绒絪𬘡絰绖統统絲丝絳绛絶绝絹绢絺𫄨綁绑綃绡綄𬘫綆绠綈绨綉绣綌绤綎𬘩綏绥綐䌼綑捆經经綖𫄧綜综綝𬘭綞缍綠绿綡𫟅綢绸綣绻綧𬘯綪𬘬綫线綬绶維维綯绹綰绾綱纲網网綳绷綴缀綵彩綸纶綹绺綺绮綻绽綽绰綾绫綿绵緄绲緇缁緊紧緋绯緑绿緒绪緓绬緔绱緗缃緘缄緙缂線线緝缉緞缎締缔緡缗緣缘緦缌編编緩缓緬缅緯纬緱缑緲缈練练緶缏緹缇緻致緼缊縈萦縉缙縊缢縋缒縐绉縑缣縕缊縗缞縛缚縝缜縞缟縟缛縣县縧绦縫缝縭缡縮缩縯𬙂縱纵縲缧縳䌸縴纤縵缦縶絷縷缕縹缥總总績绩繃绷繅缫繆缪繒缯織织繕缮繚缭繞绕繡绣繢缋繩绳繪绘繫系繭茧繮缰繯缳繰缲繳缴繶𫄷繸䍁繹绎繻𦈡繼继繽缤繾缱繿䍀纁𫄸纆𬙊纇颣纈缬纊纩續续纍累纏缠纓缨纔才纕𬙋纖纤纘缵纜缆缽钵罃䓨罈坛罌罂罎坛罰罚罵骂罷罢羅罗羆罴羈羁羋芈羣群羥羟羨羡義义羶膻習习翫玩翬翚翹翘翽翙耬耧耮耢聖圣聞闻聯联聰聪聲声聳耸聵聩聶聂職职聹聍聽听聾聋肅肃脅胁脈脉脛胫脣唇脩修脫脱脹胀腎肾腖胨腡脶腦脑腫肿腳脚腸肠膃腽膕腘膚肤膞䏝膠胶膢𦝼膩腻膽胆膾脍膿脓臉脸臍脐臏膑臘腊臚胪臟脏臠脔臢臜臥卧臨临臺台與与興兴舉举舊旧舖铺舘馆艙舱艤舣艦舰艫舻艱艰艷艳芻刍苧苎茲兹荊荆莊庄莖茎莢荚莧苋華华菴庵菸烟萇苌萊莱萬万萴荝萵莴葉叶葒荭葤荮葦苇葯药葷荤蒍𫇭蒐搜蒓莼蒔莳蒕蒀蒞莅蒼苍蓀荪蓆席蓋盖蓮莲蓯苁蓴莼蓽荜蔄𬜬蔔卜蔘参蔞蒌蔣蒋蔥葱蔦茑蔭荫蔯𫈟蔿𫇭蕁荨蕆蒇蕎荞蕒荬蕓芸蕕莸蕘荛蕢蒉蕩荡蕪芜蕭萧蕷蓣薀蕰薈荟薊蓟薌芗薑姜薔蔷薘荙薟莶薦荐薩萨薴苧薵䓓薹苔薺荠藍蓝藎荩藝艺藥药藪薮藭䓖藴蕴藶苈藹蔼藺蔺蘀萚蘄蕲蘆芦蘇苏蘊蕴蘋苹蘚藓蘞蔹蘟𦻕蘢茏蘭兰蘺蓠蘿萝虆蔂虉𬟁處处虛虚虜虏號号虧亏虯虬蛺蛱蛻蜕蜆蚬蝀𬟽蝕蚀蝟猬蝦虾蝨虱蝸蜗螄蛳螞蚂螢萤螮䗖螻蝼螿螀蟄蛰蟈蝈蟎螨蟣虮蟬蝉蟯蛲蟲虫蟳𫊻蟶蛏蟻蚁蠁蚃蠅蝇蠆虿蠍蝎蠐蛴蠑蝾蠔蚝蠟蜡蠣蛎蠨蟏蠱蛊蠶蚕蠻蛮衆众衊蔑術术衕同衚胡衛卫衝冲袞衮袷夹裊袅裏里補补裝装裡里製制複复褌裈褘袆褲裤褳裢褸褛褻亵襀𫌀襇裥襉裥襏袯襖袄襝裣襠裆襤褴襪袜襬摆襯衬襲袭襴襕覈核見见覎觃規规覓觅視视覘觇覡觋覥觍覦觎親亲覬觊覯觏覲觐覷觑覺觉覽览覿觌觀观觴觞觶觯觸触訁讠訂订訃讣計计訊讯訌讧討讨訏𬣙訐讦訒讱訓训訕讪訖讫託托記记訛讹訝讶訟讼訢䜣訣诀訥讷訩讻訪访設设許许訴诉訶诃診诊註注証证詀𧮪詁诂詆诋詎讵詐诈詒诒詔诏評评詖诐詗诇詘诎詛诅詝𬣞詞词詠咏詡诩詢询詣诣試试詩诗詪𬣳詫诧詬诟詭诡詮诠詰诘話话該该詳详詵诜詷𫍣詼诙詿诖誄诔誅诛誆诓誇夸誌志認认誑诳誒诶誕诞誘诱誚诮語语誠诚誡诫誣诬誤误誥诰誦诵誨诲說说説说誰谁課课誶谇誹诽誼谊誾訚調调諂谄諄谆談谈諉诿請请諍诤諏诹諑诼諒谅諓𬣡論论諗谂諛谀諜谍諝谞諞谝諟𬤊諡谥諢诨諤谔諦谛諧谐諫谏諭谕諮咨諱讳諲𬤇諳谙諴𫍯諶谌諷讽諸诸諺谚諼谖諾诺謀谋謁谒謂谓謄誊謅诌謊谎謎谜謏𫍲謐谧謔谑謖谡謗谤謙谦謚谥講讲謝谢謠谣謡谣謨谟謫谪謬谬謭谫謳讴謹谨謾谩譁哗證证譎谲譏讥譓𬤝譖谮識识譙谯譚谭譜谱譞𫍽譟噪譫谵譭毁譯译議议譴谴護护譸诪譽誉譾谫讀读讅谉變变讋詟讌䜩讎雠讒谗讓让讕谰讖谶讚赞讜谠讞谳谿溪豈岂豎竖豐丰豔艳豬猪豶豮貍狸貓猫貙䝙貝贝貞贞貟贠負负財财貢贡貧贫貨货販贩貪贪貫贯責责貯贮貰贳貲赀貳贰貴贵貶贬買买貸贷貺贶費费貼贴貽贻貿贸賀贺賁贲賂赂賃赁賄贿賅赅資资賈贾賊贼賑赈賒赊賓宾賕赇賙赒賚赉賜赐賞赏賠赔賡赓賢贤賣卖賤贱賦赋賧赕質质賫赍賬账賭赌賰䞐賴赖賵赗賺赚賻赙購购賽赛賾赜贄贽贅赘贇赟贈赠贊赞贋赝贍赡贏赢贐赆贓赃贔赑贖赎贗赝贛赣贜赃赬赪趕赶趙赵趨趋趲趱跡迹踐践踰逾踴踊蹌跄蹕跸蹟迹蹠跖蹣蹒蹤踪蹺跷躂跶躉趸躊踌躋跻躍跃躎䟢躑踯躒跞躓踬躕蹰躚跹躡蹑躥蹿躦躜躪躏軀躯車车軋轧軌轨軍军軏𫐄軑轪軒轩軔轫軛轭軝𬨂軟软軤轷軫轸軲轱軸轴軹轵軺轺軻轲軼轶軾轼較较輄𨐈輅辂輇辁輈辀載载輊轾輋𪨶輒辄輓挽輔辅輕轻輗𫐐輛辆輜辎輝辉輞辋輟辍輥辊輦辇輩辈輪轮輬辌輮𫐓輯辑輳辏輶𬨎輸输輻辐輼辒輾辗輿舆轀辒轂毂轄辖轅辕轆辘轉转轍辙轎轿轔辚轟轰轡辔轢轹轤轳辦办辭辞辮辫辯辩農农迴回逕径這这連连週周進进遊游運运過过達达違违遙遥遜逊遞递遠远遡溯適适遲迟遶绕遷迁選选遺遗遼辽邁迈還还邇迩邊边邏逻邐逦郟郏郵邮鄆郓鄉乡鄒邹鄔邬鄖郧鄧邓鄩𬩽鄭郑鄰邻鄲郸鄳𫑡鄴邺鄶郐鄺邝酇酂酈郦醃腌醖酝醜丑醞酝醟蒏醣糖醫医醬酱醱酦醲𬪩釀酿釁衅釃酾釅酽釋释釐厘釒钅釓钆釔钇釕钌釗钊釘钉釙钋針针釣钓釤钐釦扣釧钏釩钒釴𬬩釵钗釷钍釹钕釺钎釾䥺釿𬬱鈀钯鈁钫鈃钘鈄钭鈅钥鈇𫓧鈈钚鈉钠鈍钝鈎钩鈐钤鈑钣鈒钑鈔钞鈕钮鈞钧鈡钟鈣钙鈥钬鈦钛鈧钪鈮铌鈰铈鈳钶鈴铃鈷钴鈸钹鈹铍鈺钰鈽钸鈾铀鈿钿鉀钾鉅巨鉆钻鉈铊鉉铉鉊𬬿鉋铇鉍铋鉑铂鉕钷鉗钳鉚铆鉛铅鉝𫟷鉞钺鉢钵鉤钩鉥𬬸鉦钲鉧𬭁鉬钼鉭钽鉮𬬹鉳锫鉶铏鉷𫟹鉸铰鉺铒鉻铬鉿铪銀银銃铳銅铜銈𫓯銍铚銑铣銓铨銖铢銘铭銚铫銛铦銜衔銠铑銣铷銥铱銦铟銨铵銩铥銪铕銫铯銬铐銱铞銳锐銶𨱇銷销銹锈銻锑銼锉鋁铝鋃锒鋅锌鋇钡鋌铤鋏铗鋐𬭎鋒锋鋗𫓶鋙铻鋝锊鋟锓鋣铘鋤锄鋥锃鋦锔鋨锇鋩铓鋪铺鋭锐鋮铖鋯锆鋰锂鋱铽鋶锍鋸锯鋹𬬮鋼钢錀𬬭錁锞錄录錆锖錇锫錈锩錏铔錐锥錒锕錕锟錘锤錙锱錚铮錛锛錞𬭚錟锬錠锭錡锜錢钱錤𫓹錦锦錨锚錩锠錫锡錮锢錯错録录錳锰錶表錸铼錼镎鍀锝鍁锨鍃锪鍅钫鍆钔鍇锴鍈锳鍊炼鍋锅鍍镀鍔锷鍘铡鍚钖鍛锻鍠锽鍤锸鍥锲鍩锘鍬锹鍭𬭤鍰锾鍵键鍶锶鍺锗鍼针鍾钟鎂镁鎄锿鎇镅鎊镑鎌镰鎓𬭩鎔镕鎖锁鎘镉鎚锤鎛镈鎝𨱏鎡镃鎢钨鎣蓥鎦镏鎧铠鎩铩鎪锼鎬镐鎭镇鎮镇鎰镒鎲镋鎳镍鎵镓鎶鿔鎸镌鎿镎鏃镞鏇旋鏈链鏌镆鏍镙鏏𬭬鏐镠鏑镝鏗铿鏘锵鏜镗鏝镘鏞镛鏟铲鏡镜鏢镖鏤镂鏨錾鏰镚鏵铧鏷镤鏹镪鏺䥽鏻𬭸鏽锈鐃铙鐄𨱑鐇𫔍鐋铴鐍𫔎鐏𨱔鐐镣鐒铹鐓镦鐔镡鐘钟鐙镫鐝镢鐠镨鐥䦅鐦锎鐧锏鐨镄鐩𬭼鐫镌鐮镰鐯䦃鐲镯鐳镭鐵铁鐶镮鐸铎鐺铛鐽𫟼鐿镱鑄铸鑊镬鑌镔鑑鉴鑒鉴鑔镲鑕锧鑞镴鑠铄鑣镳鑥镥鑪𬬻鑭镧鑰钥鑱镵鑲镶鑷镊鑹镩鑼锣鑽钻鑾銮鑿凿钁镢钂镋長长門门閂闩閃闪閆闫閈闬閉闭開开閌闶閎闳閏闰閑闲閒闲間间閔闵閘闸閡阂閣阁閤合閥阀閨闺閩闽閫阃閬阆閭闾閱阅閲阅閶阊閹阉閻阎閼阏閽阍閾阈閿阌闃阒闆板闇暗闈闱闉𬮱闊阔闋阕闌阑闍阇闐阗闑𫔶闒阘闓闿闔阖闕阙闖闯關关闞阚闠阓闡阐闢辟闤阛闥闼陘陉陝陕陞升陣阵陰阴陳陈陸陆陽阳隉陧隊队階阶隑𬮿隕陨際际隤𬯎隨随險险隮𬯀隯陦隱隐隴陇隸隶隻只雋隽雖虽雙双雛雏雜杂雞鸡離离難难雲云電电霑沾霢霡霧雾霽霁靂雳靄霭靆叇靈灵靉叆靚靓靜静靝靔靦腼靨靥鞏巩鞝绱鞦秋鞽鞒韁缰韃鞑韆千韉鞯韋韦韌韧韍韨韓韩韙韪韜韬韝鞲韞韫韻韵響响頁页頂顶頃顷項项順顺頇顸須须頊顼頌颂頍𫠆頎颀頏颃預预頑顽頒颁頓顿頔𬱖頗颇領领頜颌頠𬱟頡颉頤颐頦颏頫𫖯頭头頮颒頰颊頲颋頴颕頵𫖳頷颔頸颈頹颓頻频頽颓顆颗題题額额顎颚顏颜顒颙顓颛顔颜顗𫖮願愿顙颡顛颠類类顢颟顥颢顧顾顫颤顬颥顯显顰颦顱颅顳颞顴颧風风颭飐颮飑颯飒颱台颳刮颶飓颸飔颺飏颻飖颼飕飀飗飄飘飆飙飈飚飛飞飠饣飢饥飣饤飥饦飩饨飪饪飫饫飭饬飯饭飱飧飲饮飴饴飼饲飽饱飾饰飿饳餃饺餄饸餅饼餈糍餉饷養养餌饵餎饹餏饻餑饽餒馁餓饿餕馂餖饾餗𫗧餘余餚肴餛馄餜馃餞饯餡馅館馆餬糊餱糇餳饧餵喂餶馉餷馇餸𩠌餺馎餼饩餾馏餿馊饁馌饃馍饅馒饈馐饉馑饊馓饋馈饌馔饑饥饒饶饗飨饘𫗴饜餍饞馋饢馕馬马馭驭馮冯馱驮馳驰馴驯馹驲馼𫘜駁驳駃𫘝駉𬳶駐驻駑驽駒驹駓𬳵駔驵駕驾駘骀駙驸駛驶駝驼駟驷駡骂駢骈駪𬳽駭骇駰骃駱骆駸骎駼𬳿駿骏騁骋騂骍騄𫘧騅骓騊𫘦騌骔騍骒騎骑騏骐騑𬴂騖骛騙骗騞𬴃騠𫘨騤骙騧䯄騫骞騭骘騮骝騰腾騱𫘬騵𫘪騶驺騷骚騸骟騾骡驀蓦驁骜驂骖驃骠驄骢驅驱驊骅驌骕驍骁驎𬴊驏骣驕骄驗验驚惊驛驿驟骤驢驴驤骧驥骥驦骦驪骊驫骉骯肮髏髅髒脏體体髕髌髖髋髮发鬆松鬍胡鬚须鬢鬓鬥斗鬧闹鬨哄鬩阋鬮阄鬱郁鬹鬶魎魉魘魇魚鱼魛鱽魟𫚉魢鱾魨鲀魯鲁魴鲂魷鱿魺鲄鮀𬶍鮁鲅鮃鲆鮆𫚖鮈𬶋鮊鲌鮋鲉鮍鲏鮎鲇鮐鲐鮑鲍鮒鲋鮓鲊鮚鲒鮜鲘鮝鲞鮞鲕鮟𩽾鮠𬶏鮡𬶐鮣䲟鮦鲖鮪鲔鮫鲛鮭鲑鮮鲜鮳鲓鮶鲪鮸𩾃鮺鲝鯀鲧鯁鲠鯇鲩鯉鲤鯊鲨鯒鲬鯔鲻鯕鲯鯖鲭鯗鲞鯛鲷鯝鲴鯡鲱鯢鲵鯤鲲鯧鲳鯨鲸鯪鲮鯫鲰鯰鲶鯴鲺鯷鳀鯻𬶟鯽鲫鯿鳊鰁鳈鰂鲗鰃鳂鰆䲠鰈鲽鰉鳇鰊𬶠鰌䲡鰍鳅鰏鲾鰐鳄鰒鳆鰓鳃鰛鳁鰜鳒鰟鳑鰠鳋鰣鲥鰤𫚕鰥鳏鰧䲢鰨鳎鰩鳐鰭鳍鰮鳁鰱鲢鰲鳌鰳鳓鰵鳘鰶𬶭鰷鲦鰹鲣鰺鲹鰻鳗鰼鳛鰾鳔鱀𬶨鱂鳉鱅鳙鱇𩾌鱈鳕鱉鳖鱒鳟鱔鳝鱖鳜鱗鳞鱘鲟鱚𬶮鱝鲼鱟鲎鱠鲙鱣鳣鱤鳡鱧鳢鱨鲿鱭鲚鱯鳠鱲𫚭鱷鳄鱸鲈鱺鲡鳥鸟鳧凫鳩鸠鳬凫鳲鸤鳳凤鳴鸣鳶鸢鳾䴓鴆鸩鴇鸨鴉鸦鴒鸰鴕鸵鴛鸳鴝鸲鴞鸮鴟鸱鴣鸪鴦鸯鴨鸭鴯鸸鴰鸹鴴鸻鴷䴕鴻鸿鴿鸽鵁䴔鵂鸺鵃鸼鵏𬷕鵐鹀鵑鹃鵒鹆鵓鹁鵜鹈鵝鹅鵟𫛭鵠鹄鵡鹉鵪鹌鵬鹏鵮鹐鵯鹎鵰雕鵲鹊鵷鹓鵾鹍鶄䴖鶇鸫鶉鹑鶊鹒鶓鹋鶖鹙鶘鹕鶚鹗鶠𬸘鶡鹖鶥鹛鶩鹜鶪䴗鶬鸧鶯莺鶱𬸣鶲鹟鶴鹤鶹鹠鶺鹡鶻鹘鶼鹣鶿鹚鷀鹚鷁鹢鷂鹞鷄鸡鷉䴘鷊鹝鷓鹧鷖鹥鷗鸥鷙鸷鷚鹨鷟𬸦鷥鸶鷦鹪鷫鹔鷭𬸪鷯鹩鷲鹫鷳鹇鷴鹇鷸鹬鷹鹰鷺鹭鷽鸴鸂㶉鸇鹯鸊䴙鸌鹱鸏鹲鸑𬸚鸕鸬鸘鹴鸚鹦鸛鹳鸝鹂鸞鸾鹵卤鹹咸鹺鹾鹼碱鹽盐麗丽麥麦麩麸麪面麫面麬𤿲麯曲麳𪎌麴曲麵面麼么麽么黃黄黌黉點点黨党黲黪黴霉黶黡黷黩黽黾黿鼋鼂鼌鼉鼍鼕冬鼴鼹齊齐齋斋齎赍齏齑齒齿齔龀齕龁齗龂齘𬹼齙龅齜龇齟龃齠龆齡龄齣出齦龈齧啮齪龊齬龉齮𬺈齯𫠜齲龋齶腭齷龌齼𬺓龍龙龎厐龐庞龑䶮龔龚龕龛龜龟鿁䜤鿓鿒𠁞𠀾𠗣㓆𡃕𠴛𡅏𠲥𡑍𫭼𡑭𡋗𡓾𡋀𡔖𡍣𡞵㛟𡠹㛿𡢃㛠𡮉𡭜𡮣𡭬𡳳𡳃𡻕岁𡾱㟜𢣚𢘝𢶫𢫞𢹿𢬦𣈶暅𣙎㭣𣞻𣘓𣠩𣞎𣠲𣑶𣯶毶𣾷㳢𤁣𣺽𤅶𣷷𤓩𤊰𤪺㻘𤫩㻏𤳸𤳄𥊝𥅿𥌃𥅘𥕥𥐰𥖅𥐯𥗽𬒗𥢢䅪𥸠𥮋𥼽𥹥𦘧𡳒𦣎𦟗𦪙䑽𧜗䘞𧜵䙊𧝞䘛𧟀𧝧𧩙䜥𧵳䞌𧶧䞎𨊰䢀𨊸䢁𨋢䢂𨤻𨤰𨦫䦀𨧀𬭊𨧜䦁𨨏𬭛𨭆𬭶𨭎𬭳𨯅䥿𩞯䭪𩠴𩠠𩣑䯃𩶘䲞𰻞𰻝`,Sl=/[^\x00-\x7f]/,Cl=null;function wl(){if(Cl)return Cl;Cl=new Map;for(let e=0;e<6735;){let t=String.fromCodePoint(xl.codePointAt(e));e+=t.length;let n=String.fromCodePoint(xl.codePointAt(e));e+=n.length,Cl.set(t,n)}return Cl}function Tl(e){if(!e||!Sl.test(e))return e;let t=wl(),n=``,r=0;for(let i=0;i<e.length;){let a=e.codePointAt(i),o=a>65535?2:1;if(a>127){let a=e.slice(i,i+o),s=t.get(a);s!==void 0&&(n+=e.slice(r,i)+s,r=i+o)}i+=o}return r===0?e:n+e.slice(r)}var El=[`c1`,`c2`,`c3`,`c4`,`c5`,`c6`,`c7`];function Dl(e){let t=e.indexOf(`=`),n=t>0?e.slice(0,t):``;return El.includes(n)?n:`c7`}var Ol=new Set([`c7=28`,`c7=348`,`c7=83`,`c7=390`]),kl=new WeakMap;function Al(e,t){if(!e)return!1;if(!t)return!0;let n=kl.get(e);n===void 0&&(n=`${e[0]}\n${Tl(e[0])}\n${e[1]}\n${e[2]}\n${Tl(e[2])}`.toLowerCase(),kl.set(e,n));let r=Tl(t);return n.includes(t)||r!==t&&n.includes(r)}var N=(location.protocol===`file:`?`https://ltxlib.dpdns.org`:``).replace(/\/+$/,``);pl({apiBase:N});var jl=D([]),Ml=D(new Map),Nl=D(new Map),Pl=D({}),Fl=D({}),Il=D({updatedAt:null,nyaa:null}),Ll=k(!1),Rl=k(0);function zl(e,t){e.clear();for(let[n,r]of t)e.set(n,r)}function Bl(e,t){for(let t of Object.keys(e))delete e[t];Object.assign(e,t)}function Vl(e){e.actors.length&&!jl.length&&jl.splice(0,jl.length,...e.actors),e.actorTotals.length&&!Ml.size&&zl(Ml,e.actorTotals),e.genreTotals.length&&!Nl.size&&zl(Nl,e.genreTotals.filter(([e])=>!Ol.has(e))),Object.keys(e.avatars).length&&!Object.keys(Pl).length&&Bl(Pl,e.avatars),Object.keys(e.genres).length&&!Object.keys(Fl).length&&Bl(Fl,Object.fromEntries(Object.entries(e.genres).filter(([e])=>!Ol.has(e)))),Il.updatedAt==null&&e.updated_at!=null&&(Il.updatedAt=e.updated_at),!Il.nyaa&&e.nyaa&&(Il.nyaa=e.nyaa)}function Hl(e){e.metadataIncluded!==!1&&(jl.splice(0,jl.length,...e.actors),zl(Ml,e.actorTotals),zl(Nl,e.genreTotals.filter(([e])=>!Ol.has(e))),Bl(Pl,e.avatars),Bl(Fl,Object.fromEntries(Object.entries(e.genres).filter(([e])=>!Ol.has(e)))),Il.updatedAt=e.updated_at,Il.nyaa=e.nyaa,Ll.value=!0,Rl.value+=1)}function Ul(e){if(!e||typeof e!=`object`)return`other`;let t=e;return t.name===`AbortError`?`abort`:t.reason===`snapshotExpired`?`snapshotExpired`:t.reason===`requestReplay`?`requestReplay`:t.reason===`versionConflict`||t.reason===`editConflict`||t.reason===`conflict`?`editConflict`:t.reason===`verify`?`verify`:t.reason===`rate`||t.status===429?`rateLimited`:t.status===409?`editConflict`:t.name===`TypeError`?`network`:`other`}function Wl(e){return Ul(e)===`snapshotExpired`}var Gl=(e,t)=>Object.assign(Error(t?`HTTP ${t}`:`verify`),{status:t,reason:`verify`,sitekey:e});async function Kl(e){if(!e.ok){let t=await e.json().catch(()=>({}));if(t.reason===`verify`&&t.sitekey)throw Gl(t.sitekey,e.status);let n=typeof t.error==`string`&&t.error.trim()?t.error.trim():void 0;throw Object.assign(Error(n||`HTTP ${e.status}`),{status:e.status,reason:t.reason,serverMessage:n})}return e.json()}var ql=32,Jl=128,Yl=3e5,Xl=60,Zl=new Map,Ql=new Map,$l=!0,eu=`anon`,tu=new Map;function nu(e){let t=e||`anon`;t!==eu&&(eu=t,Zl.clear(),Ql.clear())}function ru(e){return!!(!e||e.hasShot&&!e.shot||(e.resourceCount??0)>1&&!(e.resources&&e.resources.length>1)||!Array.isArray(e.genres))}function iu(e,t){return`${eu}\0${t||P||``}\0${e.trim().toUpperCase()}`}function au(e,t){let n=iu(e,t),r=Ql.get(n);return r?r.expiresAt<=Date.now()?(Ql.delete(n),null):(Ql.delete(n),Ql.set(n,r),{...r,item:{...r.item}}):null}function ou(e,t){let n=iu(e.code,t);for(Ql.delete(n),Ql.set(n,{item:{...e},snapshot:t,expiresAt:Date.now()+Yl});Ql.size>Jl;){let e=Ql.keys().next().value;if(e===void 0)break;Ql.delete(e)}}async function su(e,t){let n=e.trim().toUpperCase();if(!n)return{snapshot:P,item:null};if(t?.signal?.aborted)throw cu(t.signal);let r=t?.snapshot||P||void 0;if(!t?.force){let e=au(n,r);if(e)return{snapshot:e.snapshot,item:e.item}}let i=async e=>{let r=e?{code:n,snapshot:e}:{code:n},i=await Qc(`${N}/api/items/detail`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-LTX-Op":`detail`},body:JSON.stringify(r),signal:t?.signal,credentials:`include`});if(i.status===404){if((await i.json().catch(()=>({}))).reason===`notFound`)return{snapshot:e||P,item:null};let r=await Du({wantCodes:[n],status:`all`,metadata:!1,limit:1},t?.signal,`detail`),a=r.items.find(e=>e.code.toUpperCase()===n)??r.items[0]??null;return a&&ou(a,r.snapshot),{snapshot:r.snapshot,item:a}}let a=await Kl(i);return a.snapshot&&(P=a.snapshot),a.item&&(yu([a.item]),ou(a.item,a.snapshot)),{snapshot:a.snapshot,item:a.item??null}};try{return await i(r)}catch(e){if(Wl(e)&&r)return P=``,await i(void 0);throw e}}function cu(e){return e.reason instanceof Error?e.reason:new DOMException(`The operation was aborted.`,`AbortError`)}function lu(e,t){if(!$l||t.randomSeed)return null;let n=t.offset??0,r=t.limit??Xl;return JSON.stringify({id:eu,mode:e,snapshot:t.snapshot??``,metadata:t.metadata!==!1,q:(t.q??``).trim(),actor:t.actor||null,actors:t.actors===void 0?null:[...new Set(t.actors)].sort(),status:t.status??`all`,genres:t.genres?.length?[...new Set(t.genres)].sort():[],maker:t.maker||null,type:t.type||null,sub:!!t.sub,solo:!!t.solo,t98:!!t.t98,fourK:!!t.fourK,downloaded:!!t.downloaded,dateFrom:t.dateFrom||null,dateTo:t.dateTo||null,dateField:t.dateFrom||t.dateTo?t.dateField??`date`:`date`,dateTz:(t.dateFrom||t.dateTo)&&t.dateField===`added`?t.dateTz??0:0,downloadedCodes:t.downloadedCodes===void 0?null:[...new Set(t.downloadedCodes)].sort(),wantCodes:t.wantCodes===void 0?null:t.sort?.field===`list`?[...new Set(t.wantCodes)]:[...new Set(t.wantCodes)].sort(),hideCodes:t.hideCodes?.length?[...new Set(t.hideCodes)].sort():[],hideActors:t.hideActors?.length?[...new Set(t.hideActors)].sort():[],sort:t.sort?{field:t.sort.field,dir:t.sort.dir}:{field:`score`,dir:`desc`},trendWindow:t.trendWindow??null,scoreWindow:t.scoreWindow??null,recommend:t.recommend??null,locate:t.locate??``,offset:n,limit:r})}function uu(e){if(e&&typeof e==`object`&&Array.isArray(e.items)){let t=e;return{...e,items:[...t.items]}}return e}function du(e,t,n){if(t?.aborted)return Promise.reject(cu(t));if(!$l||!e)return n(t);let r=tu.get(e);if(!r){let t=new AbortController;r={promise:n(t.signal).finally(()=>{tu.get(e)===r&&tu.delete(e)}),controller:t,waiters:0},tu.set(e,r)}let i=r;return i.waiters++,new Promise((n,r)=>{let a=!1,o=()=>{a||(a=!0,t?.removeEventListener(`abort`,o),i.waiters--,i.waiters<=0&&tu.get(e)===i&&(tu.delete(e),i.controller.abort(cu(t))),r(cu(t)))};t?.addEventListener(`abort`,o,{once:!0}),i.promise.then(e=>{a||(a=!0,t?.removeEventListener(`abort`,o),i.waiters--,n(uu(e)))},e=>{a||(a=!0,t?.removeEventListener(`abort`,o),i.waiters--,r(e))})})}function fu(e){if(!e.snapshot||e.randomSeed||e.locate||e.sort?.field===`recommend`||e.recommend||(e.wantCodes?.length??0)>64||(e.hideCodes?.length??0)>64||(e.hideActors?.length??0)>64||(e.downloadedCodes?.length??0)>64||(e.actors?.length??0)>64)return null;let t=e.offset??0,n=e.limit??Xl;return!Number.isSafeInteger(t)||t<0||!Number.isSafeInteger(n)||n<=0?null:JSON.stringify({snapshot:e.snapshot,q:(e.q??``).trim(),actor:e.actor||null,actors:e.actors===void 0?null:[...new Set(e.actors)].sort(),status:e.status??`all`,genres:e.genres?.length?[...new Set(e.genres)].sort():[],maker:e.maker||null,type:e.type||null,sub:!!e.sub,solo:!!e.solo,t98:!!e.t98,fourK:!!e.fourK,downloaded:!!e.downloaded,dateFrom:e.dateFrom||null,dateTo:e.dateTo||null,dateField:e.dateFrom||e.dateTo?e.dateField??`date`:`date`,dateTz:(e.dateFrom||e.dateTo)&&e.dateField===`added`?e.dateTz??0:0,downloadedCodes:e.downloadedCodes===void 0?null:[...new Set(e.downloadedCodes)].sort(),wantCodes:e.wantCodes===void 0?null:e.sort?.field===`list`?[...new Set(e.wantCodes)]:[...new Set(e.wantCodes)].sort(),hideCodes:e.hideCodes?.length?[...new Set(e.hideCodes)].sort():[],hideActors:e.hideActors?.length?[...new Set(e.hideActors)].sort():[],sort:e.sort?{field:e.sort.field,dir:e.sort.dir}:{field:`score`,dir:`desc`},trendWindow:e.sort?.field===`trending`?e.trendWindow??`24h`:e.trendWindow??null,scoreWindow:!e.sort||e.sort.field===`score`?e.scoreWindow??`24h`:null,responseMode:e.responseMode&&e.responseMode!==`full`?e.responseMode:`full`,offset:t,limit:n})}function pu(e,t){let n=t.metadataIncluded!==!1,r=Zl.get(e);if(!(r&&r.fullMetadata&&!n&&r.expiresAt>Date.now()))for(Zl.delete(e),Zl.set(e,{response:t,expiresAt:Date.now()+Yl,fullMetadata:n});Zl.size>ql;)Zl.delete(Zl.keys().next().value)}function mu(e,t){let n=Zl.get(e);if(!n)return null;if(n.expiresAt<=Date.now())return Zl.delete(e),null;if(t&&!n.fullMetadata)return null;Zl.delete(e),Zl.set(e,n);let r={...n.response,items:[...n.response.items]};return!t&&n.fullMetadata?{...r,metadataIncluded:!1,actors:[],actorTotals:[],genreTotals:[],avatars:{},genres:{}}:r}var hu=D(new Map),gu=new Set,_u=1e3,vu=2e3,P=``;function yu(e){for(let t of e){if(!t.code)continue;let e=hu.get(t.code),n=t.waiting??e?.waiting??!1,r=n?``:t.cover||e?.cover||``,i=t.title||e?.title||``,a=t.title_zh??e?.title_zh??``;e&&e.cover===r&&e.title===i&&e.title_zh===a&&!!e.waiting===n||(hu.delete(t.code),hu.set(t.code,{code:t.code,cover:r,title:i,title_zh:a,...n?{waiting:!0}:{}}))}for(;hu.size>_u;){let e=hu.keys().next().value;if(e===void 0)break;hu.delete(e)}}async function bu(e){let t=[...new Set(e)].filter(e=>e&&!hu.has(e)&&!gu.has(e));if(!t.length)return;let n=t.slice(0,60);for(let e of n)for(gu.add(e);gu.size>vu;){let e=gu.values().next().value;if(e===void 0)break;gu.delete(e)}try{await Du({wantCodes:n,status:`all`,metadata:!1,snapshot:P||void 0,limit:n.length})}catch(e){if(e?.status===409){P=``;try{await Du({wantCodes:n,status:`all`,metadata:!1,limit:n.length});return}catch{}}for(let e of n)hu.has(e)||gu.delete(e)}}function xu(){return{items:[],total:0,offset:0,limit:Xl,snapshot:``,metadataIncluded:!1,catalogTotal:0,baseTotal:0,hasPending:!1,detailsPending:0,statusCounts:{all:0,ok:0,pending:0},actorCounts:[],genreCounts:[],makerCounts:[],typeCounts:[],subCount:0,soloCount:0,t98Count:0,fourKCount:0,actors:[],actorTotals:[],genreTotals:[],updated_at:null,nyaa:null,avatars:{},genres:{}}}function Su(e,t){P=e.snapshot,yu(e.items),e.metadataIncluded===!1?Vl(e):Hl(e);let n=fu({...t??{},snapshot:e.snapshot,offset:e.offset??0,limit:e.limit??Xl});return n&&pu(n,e),e}async function Cu(){let e=await Kl(await Qc(`${N}/api/items`,{credentials:`include`}));if(!Array.isArray(e.items)||!Array.isArray(e.actors)||typeof e.snapshot!=`string`)throw Error(`Invalid catalogue response`);P=e.snapshot,yu(e.items),Hl(e);let t=fu({snapshot:e.snapshot,offset:e.offset??0,limit:e.limit??Xl});return t&&pu(t,e),e}async function wu(e){let t={...e,metadata:!0,limit:e.limit??Xl,offset:e.offset??0},n=await Qc(`${N}/api/items/query`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t),credentials:`include`}).then(Kl);if(!Array.isArray(n.items)||!Array.isArray(n.actors)||typeof n.snapshot!=`string`)throw Error(`Invalid catalogue response`);P=n.snapshot,yu(n.items),Hl(n);let r=fu({...t,snapshot:n.snapshot,offset:n.offset??0,limit:n.limit??Xl});return r&&pu(r,n),n}async function Tu(e){let[t,n]=await Promise.all([Qc(`${N}/api/items/query`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({wantCodes:[e],status:`all`,metadata:!0,limit:1}),credentials:`include`}).then(Kl),su(e).catch(()=>null)]);if(!Array.isArray(t.items)||!Array.isArray(t.actors)||typeof t.snapshot!=`string`)throw Error(`Invalid catalogue response`);return n?.item&&(t.items=[n.item]),P=t.snapshot,yu(t.items),Hl(t),t}function Eu(e){return e.sort?.field===`recommend`&&e.recommend&&!e.recommend.similarTo&&!e.recommend.omitReasons&&!e.actor&&e.actors===void 0&&e.wantCodes===void 0&&!e.downloaded&&Jc(`omitReasons`,N)?{query:{...e,recommend:{...e.recommend,omitReasons:!0}},addedOmitReasons:!0}:{query:e,addedOmitReasons:!1}}async function Du(e,t,n){if(t?.aborted)throw t.reason instanceof Error?t.reason:new DOMException(`The operation was aborted.`,`AbortError`);let r=fu(e),i=e.metadata!==!1;if(r){let e=mu(r,i);if(e)return P=e.snapshot,yu(e.items),e}let a={"Content-Type":`application/json`};n&&(a[`X-LTX-Op`]=n);let{query:o,addedOmitReasons:s}=Eu(e),c=lu(o.responseMode??`full`,o),l;try{l=await du(c,t,e=>Qc(`${N}/api/items/query`,{method:`POST`,headers:a,body:JSON.stringify(o),signal:e,credentials:`include`}).then(Kl))}catch(n){let r=n;if(s&&r?.status===400&&r?.reason===`invalidQuery`)Yc(`omitReasons`,N),l=await du(lu(e.responseMode??`full`,e),t,t=>Qc(`${N}/api/items/query`,{method:`POST`,headers:a,body:JSON.stringify(e),signal:t,credentials:`include`}).then(Kl));else throw n}return P=l.snapshot,yu(l.items),r&&l.snapshot===e.snapshot&&pu(r,l),l}async function Ou(e,t,n=`recommend`){if(t?.aborted)throw t.reason instanceof Error?t.reason:new DOMException(`The operation was aborted.`,`AbortError`);let r=async()=>{let{responseMode:r,...i}=e,a=await Du({...i,metadata:!1,limit:1},t,n);return{snapshot:a.snapshot,recommendProfile:a.recommendProfile}};if(!Jc(`recommendProfile`,N)||!e.recommend?.includeProfile)return r();let i={...e,metadata:!1,limit:1,responseMode:`recommendProfile`},a={"Content-Type":`application/json`,"X-LTX-Op":n},o=lu(`recommendProfile`,i);try{let e=await du(o,t,e=>Qc(`${N}/api/items/query`,{method:`POST`,headers:a,body:JSON.stringify(i),signal:e,credentials:`include`}).then(Kl));return typeof e.snapshot==`string`?(P=e.snapshot,{snapshot:e.snapshot,recommendProfile:e.recommendProfile}):r()}catch(e){let t=e;if(t?.status===400&&t?.reason===`invalidQuery`)return Yc(`recommendProfile`,N),r();throw e}}async function ku(e,t,n=`filter`){if(t?.aborted)throw t.reason instanceof Error?t.reason:new DOMException(`The operation was aborted.`,`AbortError`);let r=async()=>{let{responseMode:r,...i}=e,a=await Du({...i,metadata:!1,limit:1},t,n);return{snapshot:a.snapshot,downloadedCount:a.downloadedCount??0}};if(!Jc(`downloadedCount`,N))return r();let i={...e,metadata:!1,limit:1,responseMode:`downloadedCount`},a={"Content-Type":`application/json`,"X-LTX-Op":n},o=lu(`downloadedCount`,i);try{let e=await du(o,t,e=>Qc(`${N}/api/items/query`,{method:`POST`,headers:a,body:JSON.stringify(i),signal:e,credentials:`include`}).then(Kl));return typeof e.snapshot==`string`&&typeof e.downloadedCount==`number`&&Number.isFinite(e.downloadedCount)?(P=e.snapshot,{snapshot:e.snapshot,downloadedCount:e.downloadedCount}):r()}catch(e){let t=e;if(t?.status===400&&t?.reason===`invalidQuery`)return Yc(`downloadedCount`,N),r();throw e}}async function Au(e,t,n=`recommend`){if(t?.aborted)throw t.reason instanceof Error?t.reason:new DOMException(`The operation was aborted.`,`AbortError`);let r=async()=>{let{responseMode:r,...i}=e,a=await Du(i,t,n);return{snapshot:a.snapshot,items:a.items}};if(!(Jc(`similar`,N)&&e.recommend?.similarTo&&!e.recommend?.includeProfile&&e.metadata===!1&&!e.locate&&!e.offset&&(e.limit===void 0||e.limit>=1&&e.limit<=25)))return r();let i={...e,metadata:!1,limit:e.limit??25,responseMode:`similar`},a={"Content-Type":`application/json`,"X-LTX-Op":n},o=lu(`similar`,i);try{let e=await du(o,t,e=>Qc(`${N}/api/items/query`,{method:`POST`,headers:a,body:JSON.stringify(i),signal:e,credentials:`include`}).then(Kl));return typeof e.snapshot==`string`&&Array.isArray(e.items)?(P=e.snapshot,yu(e.items),{snapshot:e.snapshot,items:e.items}):r()}catch(e){let t=e;if(t?.status===400&&t?.reason===`invalidQuery`)return Yc(`similar`,N),r();throw e}}async function ju(e,t,n=`page`){if(t?.aborted)throw t.reason instanceof Error?t.reason:new DOMException(`The operation was aborted.`,`AbortError`);let r=fu({...e,responseMode:`full`});if(r){let e=mu(r,!1);if(e)return P=e.snapshot,yu(e.items),e}let i=async()=>{let{responseMode:r,...i}=e;return Du(i,t,n)};if(!(Jc(`page`,N)&&e.snapshot&&e.metadata===!1&&!e.locate))return i();let{query:a,addedOmitReasons:o}=Eu(e),s={...a,metadata:!1,responseMode:`page`},c={"Content-Type":`application/json`,"X-LTX-Op":n},l=lu(`page`,s);try{let e=await du(l,t,e=>Qc(`${N}/api/items/query`,{method:`POST`,headers:c,body:JSON.stringify(s),signal:e,credentials:`include`}).then(Kl));return typeof e.snapshot==`string`&&Array.isArray(e.items)&&typeof e.total==`number`&&typeof e.offset==`number`?(P=e.snapshot,yu(e.items),e):i()}catch(r){let a=r;if(a?.status===400&&a?.reason===`invalidQuery`)return o?(Yc(`omitReasons`,N),ju(e,t,n)):(Yc(`page`,N),i());throw r}}async function Mu(e,t){let n=await Qc(`${N}/api/items/batch`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e),signal:t,credentials:`include`}).then(Kl);return yu(n.items),n}async function Nu(e,t){let n={...e,...t?.addedCodes?.length?{addedCodes:t.addedCodes}:{},...t?.excludeCodes?.length?{excludeCodes:t.excludeCodes}:{},...t?.linksOnly?{linksOnly:!0}:{}},r=await Qc(`${N}/api/items/batch/summary`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-LTX-Op":`export`},body:JSON.stringify(n),signal:t?.signal,credentials:`include`}).then(Kl);return r.snapshot&&(P=r.snapshot),r}async function Pu(e,t){let n={...e,batchToken:t.batchToken,chunkOffset:t.offset,chunkLimit:t.limit??50,...t.excludeCodes?.length?{excludeCodes:t.excludeCodes}:{},...t.linksOnly?{linksOnly:!0}:{}};return Qc(`${N}/api/items/batch/chunk`,{method:`POST`,headers:{"Content-Type":`application/json`,"X-LTX-Op":`export`},body:JSON.stringify(n),signal:t.signal,credentials:`include`}).then(Kl)}async function Fu(e,t){let n=[...new Set(e.map(e=>e.trim().toUpperCase()).filter(Boolean))],r=new Set;if(!n.length)return r;let i={wantCodes:n,status:`all`},a=await Nu(i,{signal:t});if(!a.total)return r;let o=Math.max(1,a.chunkMax||a.chunkDefault||100),s={...i,snapshot:a.snapshot},c=0;for(;!t?.aborted;){let e=await Pu(s,{batchToken:a.batchToken,offset:c,limit:o,linksOnly:!1,signal:t});for(let t of e.items)t.code&&r.add(t.code.trim().toUpperCase());if(!e.hasMore||!e.items.length)break;c+=e.items.length}return r}var Iu=/^(\d{4})-(\d{2})-(\d{2})$/;function Lu(e){if(typeof e!=`string`)return!1;let t=Iu.exec(e);if(!t)return!1;let n=Number(t[1]),r=Number(t[2]),i=Number(t[3]);if(r<1||r>12||i<1||i>31)return!1;let a=new Date(Date.UTC(n,r-1,i));return a.getUTCFullYear()===n&&a.getUTCMonth()===r-1&&a.getUTCDate()===i}function Ru(e,t){return e&&t?e===t?e:`${e} ~ ${t}`:e?`${e} ~`:t?`~ ${t}`:``}var zu=k(!1),Bu=e=>e===`waterfall`||e===`pagination`,Vu=e=>e===`portrait`||e===`landscape`,Hu=`ltx.prefs`,Uu={cleanNames:!0,removeWantedOnDownload:!1,askResourceOnDownload:!0,downloadSubtitle:!1,originalTitle:!1,showAdded:!0,showDetail:!0,showSubtitle:!0,hideDownloaded:!1,hideWanted:!1,dmmCover:!1,cleanCover:!1,browseMode:`waterfall`,coverMode:`portrait`};function Wu(){let e=null;try{e=JSON.parse(localStorage.getItem(Hu)||`{}`)}catch{}let t=e&&typeof e==`object`&&!Array.isArray(e)?e:{},n=typeof t.hideOwned==`boolean`?t.hideOwned:void 0;return{cleanNames:typeof t.cleanNames==`boolean`?t.cleanNames:Uu.cleanNames,removeWantedOnDownload:typeof t.removeWantedOnDownload==`boolean`?t.removeWantedOnDownload:Uu.removeWantedOnDownload,askResourceOnDownload:typeof t.askResourceOnDownload==`boolean`?t.askResourceOnDownload:Uu.askResourceOnDownload,downloadSubtitle:typeof t.downloadSubtitle==`boolean`?t.downloadSubtitle:Uu.downloadSubtitle,originalTitle:typeof t.originalTitle==`boolean`?t.originalTitle:Uu.originalTitle,showAdded:typeof t.showAdded==`boolean`?t.showAdded:Uu.showAdded,showDetail:typeof t.showDetail==`boolean`?t.showDetail:Uu.showDetail,showSubtitle:typeof t.showSubtitle==`boolean`?t.showSubtitle:Uu.showSubtitle,hideDownloaded:typeof t.hideDownloaded==`boolean`?t.hideDownloaded:n??Uu.hideDownloaded,hideWanted:typeof t.hideWanted==`boolean`?t.hideWanted:n??Uu.hideWanted,dmmCover:typeof t.dmmCover==`boolean`?t.dmmCover:Uu.dmmCover,cleanCover:typeof t.cleanCover==`boolean`?t.cleanCover:Uu.cleanCover,browseMode:Bu(t.browseMode)?t.browseMode:Uu.browseMode,coverMode:Vu(t.coverMode)?t.coverMode:Uu.coverMode}}function Gu(e){typeof document<`u`&&document.documentElement?.dataset&&(e===`landscape`?document.documentElement.dataset.cover=`landscape`:delete document.documentElement.dataset.cover)}var F=D(Wu());Gu(F.coverMode),A(F,e=>{Gu(e.coverMode);try{localStorage.setItem(Hu,JSON.stringify(e))}catch{}});function Ku(){let e=Wu();Object.assign(F,e),Gu(F.coverMode)}var qu={"zh-CN":{app:{brand:`资源库`,loadFailed:`加载失败（HTTP {status}）`,offline:`无法连接服务器`,checkNetwork:`{msg}，请检查网络后重试`,retry:`重试`,language:`语言`,close:`关闭`,closeEsc:`关闭（Esc）`,cancel:`取消`,gateFailed:`验证失败，请重试`,gateScript:`验证组件加载失败，请检查网络后重试`},header:{actors:`女优`,home:`全部作品`,search:`搜番号 / 标题 / 女优 / 片商 / 分类`,suggestLabel:`匹配分类`,searchShort:`搜索`,searchLabel:`搜索作品`,searchTip:`支持番号、标题、女优、片商、分类；空格分隔多词（全匹配），番号可省横线（如 ssis573）`,searchClear:`清空搜索`,slashTip:`按 / 聚焦搜索`,want:`收藏`,wantCount:`收藏（{n} 部）`,wantOn:`返回全部`,wantOff:`仅看收藏`,lists:`片单`,listsTip:`浏览片单广场、我的片单与收藏`},mob:{navLabel:`主导航`,navHome:`片库`,navProfile:`我的`,progressWantTitle:`收藏进度`,progressListTitle:`片单进度`,progressCount:`已下载 {done} / {total} 部`,summaryCatalog:`共 {total} 部`,summaryMatched:`当前 {n} / {total} 部`,summaryDownloaded:`已下 {n}`,summaryWanted:`收藏 {n}`,verifiedRatio:`已核对 {done} / {total} 部`,nextUp:`待下 {n} 部`,allDone:`已全部下载`,guestSignInHint:`登录以同步收藏、片单与额度`,backToProfile:`返回我的`},sort:{group:`排序`,score:`评分`,scoreTitle:`综合评分`,scoreDesc:`多维度算法评分排序`,trending:`热门`,trendingTip:`热门`,scoreWindowGroup:`评分时间范围`,scoreWindow_24h:`今日`,scoreWindow_7d:`本周`,scoreWindow_30d:`本月`,scoreDesc_24h:`优先展示近 24 小时入库高分 · 多维度算法评分排序`,scoreDesc_7d:`优先展示近 7 天入库高分 · 多维度算法评分排序`,scoreDesc_30d:`优先展示近 30 天入库高分 · 多维度算法评分排序`,recommend:`推荐`,recommendTip:`个性化推荐`,recommendCurrent:`{by}（已启用）`,date:`日期`,added:`入库`,addedTip:`入库时间`,wantAdded:`添加`,wantAddedTip:`加入收藏的时间`,size:`大小`,code:`番号`,comments:`评论`,commentsTip:`评论数`,manyFew:`多→少`,fewMany:`少→多`,highLow:`高→低`,lowHigh:`低→高`,newOld:`新→旧`,oldNew:`旧→新`,bigSmall:`大→小`,smallBig:`小→大`,za:`Z→A`,az:`A→Z`,by:`按{field}`,current:`{by}（{dir}），再点反序`},status:{group:`确认状态`,all:`全部`,ok:`已确认`,pending:`待确认`,allTip:`全部作品`,okTip:`Jasna 汇总表已收录，信息与链接已核对`,pendingTip:`未收录于 Jasna 汇总表，信息或链接待确认`},list:{skip:`跳至作品`,moreTools:`更多操作`,main:`作品`,heading:`作品列表`,loading:`加载中…`,pageFailed:`加载失败，请重试`,batchFailed:`批量列表加载失败，请重试`,found:`找到 {n} 部`,result:`<b>{n}</b> / {total} 部`,updated:`更新于 {time}`,updatedTip:`最近新增：{time}`,nyaaOk:`nyaa 同步：{time}（+{n}）`,nyaaFail:`nyaa 同步：{time}（失败）`,clearActor:`取消女优：{name}`,noResults:`未找到与「<b>{q}</b>」匹配的作品`,noneHere:`暂无匹配作品`,searchScope:`可搜番号、标题、女优、片商、分类，多词全匹配`,clearSearch:`清除搜索`,anyActor:`全部女优`,anyStatus:`全部状态`,searchAll:`搜全部作品`,pager:`作品分页`,prevPage:`上一页`,nextPage:`下一页`,pageOf:`第 {n} 页`,pageSummary:`第 {page} / {total} 页`,jumpPage:`跳转到页码`,jumpBtn:`跳转`,hiddenFolded:`有 <b>{n}</b> 个隐藏项目被折叠（{scope}）`,hiddenFoldedAll:`搜索结果中共有 <b>{n}</b> 个隐藏项目被折叠（{scope}）`,hiddenScopeDownloaded:`已下载`,hiddenScopeWanted:`收藏`,hiddenScopeDismissed:`不感兴趣`,hiddenScopeBoth:`已下载 / 收藏`,hiddenShow:`显示隐藏项目`,hiddenHide:`收起隐藏项目`,hiddenMore:`加载更多隐藏项目（还有 {n} 个）`,hiddenFailed:`隐藏项目加载失败`},want:{title:`收藏`,stopping:`停止中…`,adding:`批量添加中`,stop:`停止`,progress:`进度`,doneOk:`成功 <b>{n}</b> 部`,doneExisted:`（含存量 {n} 部）`,doneUnknown:`，待确认 <b>{n}</b> 部`,doneFailed:`，失败 <b>{n}</b> 部`,doneSkipped:`，未提交 {n} 部`,retryFailed:`重试失败（{n}）`,markAdded:`标为已下载`,resendUnknown:`未收到，重新发送`,gotIt:`知道了`,empty:`收藏列表为空`,hintBefore:`点封面右上角`,hintAfter:`加入收藏`,hoverOnly:`（悬停封面显示）`,browse:`浏览全部作品`,removed:`已移出：{code}`,cleared:`已移出 {n} 部`,removeAsk:`移出收藏`,cleanRemovedBtn:`清理 {n} 部已下架`,saveSkippedRemoved:`已自動跳過 {n} 部已下架作品`,filterFavBtn:`僅看想看`,undo:`撤销`},resume:{region:`上次浏览`,title:`回到上次浏览的位置`,backTitle:`回到刚才的位置`,go:`回到这里`,dismiss:`不用了`,gone:`{code} 不在当前列表`,search:`搜「{q}」`},card:{scoreTip:`综合分结合人数、入库时间、状态、评论热度与片单收录（待确认降权）。原始 {raw} 分（{n} 人）`,scoreBuzz:`；{people} 人评论、{likers} 人点赞，+{bonus}`,scoreList:`；{lists} 人加入片单，+{bonus}`,addedAt:`{time}入库`,feedback:`反馈`,feedbackTip:`反馈非 LTX 资源`,feedbackOf:`反馈 {code}`,subtitle:`字`,subtitleTip:`下载中文字幕（subtitlecat，多为机翻）`,subtitleOf:`下载 {code} 中文字幕`,add:`添加到下载`,addShort:`添加`,adding:`添加中…`,added:`已添加`,addedHover:`双击取消下载标识`,failed:`失败 · 重试`,unknown:`待确认`,addedTip:`已添加，双击取消已下载标识`,addedDblClickHint:`双击「已添加」取消已下载标识`,failedTip:`失败：{msg}（点击重试）`,unknownTip:`待确认：{msg}（请先到下载工具核对；双击可重发）`,unknownHint:`请先在下载工具确认 {code} 是否已收到；可点击右侧标为已下载，或双击按钮重发`,copyPrompt:`无法自动复制，请手动复制：`,copied:`已复制 {code} 链接`,copiedSingle:`已复制 {code} 链接 · 双击可打开资源弹窗`,viewCover:`查看 {code} 封面`,notFound:`暂无信息`,fetching:`正在抓取中`,noCover:`暂无封面`,wantAdd:`加入收藏`,wantRemove:`移出收藏`,shots:`查看截图`,shotsOf:`查看 {code} 截图`,pending:`待确认`,pendingTip:`未收录于 Jasna 汇总表，待确认`,votes:`{n} 人评价`,score:`评分`,detail:`详情`,detailTip:`打开 {site} 详情`,detailOf:`在 {site} 打开 {code}`,copy:`复制{label}`,copying:`复制中…`,pendingLink:`待确认：{name}`,quarantined:`核查中`,quarantinedLink:`争议核查中：{name}`,copyLinks:`复制链接`,copyCode:`复制番号`,copyCodeOf:`复制番号 {code}`,codeCopied:`已复制`,copyActor:`复制女优名`,copyActorOf:`复制女优名 {name}`,makerOf:`筛选片商：{name}`,magnet:`磁力`},comments:{title:`评论`,openOf:`查看 {code} 评论`,countOf:`{n} 条评论`,placeholder:`发表评论…`,send:`发表`,sending:`发表中…`,wait:`{n} 秒`,hint:`Ctrl + Enter 发表`,rules:`友善交流，禁止发链接`,empty:`暂无评论`,loading:`加载评论中…`,loadFailed:`评论加载失败`,retry:`重试`,me:`我`,guest:`访客 {id}`,tooLong:`最多 {n} 字`,sortLabel:`评论排序`,sortHot:`最热`,sortNew:`最新`,like:`赞`,likeOf:`点赞（{n}）`,likes:`{n} 赞`,dislikeOf:`踩（{n}）`,dislikes:`{n} 踩`,more:`展开`,less:`收起`,delete:`删除`,deleteConfirm:`确认删除？`,deleteCancel:`取消`,deleting:`删除中…`,deleted:`已删除评论`,errCooldown:`发言过快，{n} 秒后重试`,errRate:`操作频繁，请稍后重试`,errPerItem:`该作品今日评论已达上限`,errDup:`请勿重复发表`,errBusy:`评论较多，请稍后重试`,errLinks:`禁止带链接；分享请点「提交资源」`,errJunk:`内容过短`,errTooLong:`最多 {max} 字`,errOrigin:`页面已过期，请刷新`,errGone:`评论已删除`,errOwn:`不能给自己点赞`,errForbidden:`只能删除自己的评论`,errLikeIp:`当前网络点赞已达上限`,pager:`评论分页`,prev:`上一页`,next:`下一页`,pageOf:`第 {n} 页`},viewer:{cover:`封面`,coverOf:`{code} 封面`,coverAlt:`{code} 封面`,shots:`截图`,shotsOf:`{code} 截图`,original:`原图`,originalTip:`新标签页打开原图`,loading:`截图加载中…`,failed:`截图加载失败，试试`,openOriginal:`打开原图`},favs:{title:`收藏`,addTip:`收藏 {name}`,removeTip:`取消收藏 {name}`,newTip:`新增 {n} 部`,viewAllTip:`查看全部已收藏演员的作品`,collapseTip:`折叠收藏列表`,expandTip:`展开收藏列表`,emptyTip:`暂无收藏演员，点击演员旁的星标即可收藏`,viewingAll:`正在查看全部 {n} 位收藏演员的作品`,chip:`收藏演员（{n}）`,clearAll:`退出收藏演员筛选`,filterWantBtn:`仅看收藏女优`,emptyCleared:`已清空收藏演员，返回全部作品`},blacklist:{title:`屏蔽`,addTip:`屏蔽 {name}`,removeTip:`取消屏蔽 {name}`,collapseTip:`折叠屏蔽列表`,expandTip:`展开屏蔽列表`,confirmTitle:`确认屏蔽该女优吗？`,confirmDesc:`屏蔽后其单体作品将从主视图隐藏（多人合演作品不受影响），可随时在左侧「屏蔽」中取消`,confirmWorks:`收录 {n} 部作品`,confirmBtn:`确认屏蔽`,blockedToast:`已屏蔽 {name}，其作品将不再显示在主视图`,unblockedToast:`已取消屏蔽 {name}`},time:{years:`{n} 年前`,months:`{n} 月前`,days:`{n} 天前`,hours:`{n} 小时前`,minutes:`{n} 分钟前`,seconds:`{n} 秒前`},random:{open:`随机`,tip:`随机排序`,again:`再洗一次；选排序恢复`},filter:{open:`筛选`,openTip:`按分类、片商、资源、字幕筛选`,title:`筛选`,genres:`分类`,searchGenres:`搜分类`,clear:`清除筛选`,show:`显示 {n} 部`,noMatch:`无匹配结果`,removeGenre:`取消分类：{name}`,makers:`片商`,searchMakers:`搜片商`,anyMaker:`不限片商`,removeMaker:`取消片商：{name}`,linkType:`资源`,removeType:`取消资源：{name}`,subtitle:`字幕`,hasSubtitle:`有中文字幕`,removeSubtitle:`取消：有中文字幕`,solo:`单体作品`,soloTip:`仅看单个女优参演的作品`,removeSolo:`取消：单体作品`,t98:`98堂`,t98Tip:`仅看 ED2K 包含 98T 关键词的资源`,removeT98:`取消：98堂`,fourK:`4K`,fourKTip:`仅看大于 12GB 的 4K 片源`,removeFourK:`取消：4K`,downloaded:`已下载`,downloadedTip:`仅看已下载的作品`,removeDownloaded:`取消：已下载`,date:`日期`,dateFieldLabel:`日期类型`,dateFieldRelease:`发行日期`,dateFieldAdded:`入库时间`,removeDate:`取消日期：{range}`,datePresets:`快捷日期`,dateLast7:`近 7 天`,dateLast30:`近 30 天`,dateLast90:`近 90 天`,dateThisMonth:`本月`,dateThisYear:`今年`,dateLastYear:`去年`,dateFrom:`开始日期`,dateTo:`结束日期`,dateClear:`清除日期`,datePrev:`上一页`,dateNext:`下一页`,dateToday:`今天`,dateWholeMonth:`选择整月`,dateWholeYear:`选择 {year} 全年`,dateHint:`点选一天可作起始日，再点另一天形成范围；双击同一天筛选单日`,catAll:`全部`,cat_c1:`主题`,cat_c2:`角色`,cat_c3:`服装`,cat_c4:`体型`,cat_c5:`行为`,cat_c6:`玩法`,cat_c7:`其他`,catSelected:`已选 {n}`},batch:{open:`批量操作`,searchTitle:`搜「{q}」`,openTip:`批量复制或下载 {count} 部作品`,title:`批量操作`,summary:`{count} 部作品 · {n} 个链接`,total:`共 {size}`,unknownMagnet:`含 {n} 个磁力链接（大小未知）`,copyTitle:`复制全部链接`,copyReady:`点击复制已备好的链接`,copyTapAgain:`链接已备好，请再点一次复制`,clearsWant:`添加成功自动移出收藏；复制后可选移出`,clearsWantManual:`复制后可选移出收藏`,copyDesc:`{n} 个链接，每行一个，可用于任意下载器`,copied:`已复制 {n} 个链接`,addTitle:`全部添加到下载`,addDesc:`发送 {count} 部（{size}）`,addSkip:`跳过已添加 {n} 部`,addDone:`已全部添加过`,markTitle:`批量设为已下载`,markDesc:`标记 {count} 部为已下载`,markDone:`已全部标记过`,marked:`已标记 {n} 部为已下载`,markedCleared:`已标记 {n} 部为已下载，并从收藏移除 {cleared} 部`,unmarkTitle:`批量取消已下载标识`,unmarkDesc:`取消 {count} 部的已下载标识`,unmarkNone:`所选作品均未标记已下载`,unmarked:`已取消 {n} 部的已下载标识`,removeWantTitle:`批量移除`,removeWantDesc:`从收藏移除当前 {count} 部作品`,scriptOn:`脚本已启用，经 {name} 提交`,scriptOff:`未检测到脚本：复制链接并打开 115 云下载粘贴`},actors:{title:`女优列表`,close:`关闭女优列表`,collapse:`收起女优栏`,expand:`展开女优栏`,filter:`搜女优`,filterLabel:`筛选女优`,all:`全部`,noMatch:`未找到包含「{q}」的女优`,unknown:`（未知女优）`},submit:{open:`提交资源`,short:`提交`,links:`链接`,placeholder:`每行一条 ed2k 或磁力链接，自动识别番号`,lines:`{n} 行`,unrecognized:`{n} 行未识别`,notSubmitted:`未提交`,tooSmall:`{n} 条资源小于 2G`,autoRejected:`已自动拒绝`,submitting:`提交中…`,submit:`提交`,errOffline:`无法连接服务器，请检查网络`,errHttp:`请求失败（HTTP {status}）`,lead:`提交后需审核通过方可入库`,approved:`{n} 条可信链接已直接入库`,sent:`已提交 {n} 条，等待审核`,known:`{n} 条已存在或待通过审核`,tooMany:`每次最多 {n} 行`,errRate:`提交过于频繁，请稍后重试`,errOpenQuota:`待审核提交已达上限，请等待审核后再继续投稿`,bareMagnetTitle:`纯磁力链接请补充对应番号`,codePlaceholder:`番号，如 SSIS-001`,codeInputLabel:`为 {hash} 输入番号`,errMissingCode:`请为纯磁力链接填写对应番号`,errInvalidCode:`番号格式无效，例如 SSIS-001`,tabSubmit:`提交链接`,tabHistory:`提交历史`,viewHistory:`查看提交历史`,refresh:`刷新`,filterAll:`全部`,statusPending:`待审核`,statusApproved:`已通过`,statusAuto:`自动入库`,statusRejected:`未通过`,statusRemoved:`已下架`,statusQuarantined:`争议核查中`,withdraw:`撤回`,withdrawConfirm:`确认撤回？`,withdrawn:`已撤回 {code}`,withdrawFailed:`撤回失败，请稍后重试`,historyEmpty:`暂无提交记录`,historyEmptyHint:`提交的资源会显示在这里，方便随时查看审核进度`,historyFilterEmpty:`当前状态下暂无记录`,goSubmit:`去提交资源`,loadMore:`加载更多`,loading:`加载中…`,retry:`重试`,submittedAt:`提交于 {time}`,reviewedAt:`审核于 {time}`,historyGuestTip:`登录后可跨设备同步查看全部提交历史`},p115:{scriptOn:`已启用油猴脚本`,scriptOff:`未检测到油猴脚本`,step1:`安装 <a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">Tampermonkey</a> 扩展`,step2:`点「下载脚本」在油猴扩展页直接确认安装（若仅下载了 <code>ltx-115.user.js</code>，拖入扩展页或复制代码新建保存；Chrome 需在扩展详情中开启「允许用户脚本」）`,download:`下载脚本`,copyCode:`复制代码`,tip3:`提示“请验证账号”时，请先登录 115 或在网页版云下载手动添加一次完成验证`,copiedScript:`已复制，请在 Tampermonkey 新建脚本并粘贴保存`,copyScriptFailed:`复制失败，请改用「下载脚本」`,noResponse:`脚本未响应，请确认已启用`,copiedOne:`已复制 {code}（{n} 条），请在 115「云下载 → 链接任务」粘贴`,copiedMany:`已复制 {count} 部（{n} 条），请在 115「云下载 → 链接任务」粘贴`,copyFailed:`复制失败，请手动复制`,added:`{code} 已添加（{msg}）`,addedRemovedWant:`{msg} · 已移出收藏`,existed:`{code} 为存量资源，已设为已下载（{msg}）`,addFailed:`{code} 失败：{msg}`,addUnknown:`{code} 待确认：{msg}（请到下载工具核对，未自动重发）`,lateAdded:`已收到 {code} 延迟回执，已更新为已下载`,unmarked:`已取消 {code} 的已下载标识`,allDone:`均已添加过`},dl:{title:`下载设置`,method:`下载方式`,setDefault:`设为默认`,default:`默认`,methodMark:`标记`,noteMark:`仅在本地标记为已下载，不发起下载任务；双击「已添加」可取消标记`,statusMark:`仅标记为已下载`,addTipMark:`标记为已下载`,markedOne:`已标记 {code} 为已下载`,note115:`通过当前浏览器已登录的 115 账号离线下载（支持 ed2k / 磁力）`,dir115:`保存目录 ID（选填）`,dir115Hint:`打开 115 文件夹，填地址栏 cid= 后的数字`,notePikpak:`通过当前浏览器已登录的 PikPak 账号离线下载（支持磁力 / ed2k）`,pikpakDir:`保存目录 ID（选填）`,pikpakDirHint:`留空保存到默认离线目录；或粘贴 PikPak 文件夹链接 / 末尾目录 ID`,pikpakTip:`请先在当前浏览器打开并登录 mypikpak.com（停留片刻或刷新一次）同步登录态；未装脚本时将复制链接并打开 PikPak 网页`,pikpakCopiedOne:`已复制 {code}（{n} 条），请在 PikPak「云下载」粘贴`,pikpakCopiedMany:`已复制 {count} 部（{n} 条），请在 PikPak「云下载」粘贴`,noteAria2:`通过 aria2 下载 bt 任务`,noteQbit:`通过 qBittorrent 下载 bt 任务`,noteCd2:`通过 CloudDrive2 离线下载到已挂载云盘`,rpc:`RPC 地址`,secret:`RPC 密钥（选填）`,dir:`保存目录（选填）`,webui:`Web UI 地址`,username:`用户名`,password:`密码`,category:`分类（选填）`,cd2Url:`服务地址`,cd2Dir:`保存目录`,cd2DirHint:`云盘完整路径，如 /115/云下载（目录不存在将自动创建）`,cd2Token:`API 令牌（推荐，选填）`,cd2TokenHint:`需含离线下载权限（自动建目录/下字幕还需目录与文件写入权限）；留空则用账号密码`,cd2Username:`用户名（未填令牌时）`,cd2Password:`密码（未填令牌时）`,test:`测试连接`,testing:`连接中…`,testOk:`已连接：{msg}`,createDir:`创建目录`,creatingDir:`创建中…`,askResource:`多资源下载前弹出选择`,askResourceTip:`影片有多个资源时，点击下载先弹窗选择版本`,downloadSubtitle:`同时下载字幕到同级目录`,downloadSubtitleTip:`影片有中文字幕时，自动将字幕保存到下载同级目录（支持 115 / PikPak / aria2 / CloudDrive2）`,localOnly:`配置仅保存在本地浏览器`,disclaimer:`下载由个人 115 或自建客户端执行，本站不存储、不传输任何文件；请遵守当地法规，风险自负`,lead:`受浏览器跨域限制，需由油猴脚本本地转发，链接不经第三方`,step3:`登录 115.com 后刷新本页，上方显示「已启用油猴脚本」即配置成功`,step3Pikpak:`在当前浏览器打开并登录 mypikpak.com（或 mypikpak.net）刷新一次同步登录态，再刷新本页显示「已启用油猴脚本」即配置成功`,tip1:`首次发送若弹出跨域授权，请选「总是允许」`,statusOld:`脚本版本过旧，请更新至最新版以支持完整下载功能`,needScript:`{name} 需安装新版油猴脚本`,openSettings:`打开设置`,addTip:`添加到 {name}`,chooseFirst:`请先设置下载方式`,notChosen:`未设置下载方式`,guide:`选择一种下载方式，之后即可直接「添加到下载」`,guideDone:`已保存，关闭后可重新点击「添加到下载」`},prefs:{title:`设置`,groupBrowse:`浏览`,groupCard:`卡片显示`,subCover:`封面`,subMeta:`信息`,subFilter:`过滤与联动`,groupManage:`下载与数据`,cleanNames:`精简文件名`,cleanNamesTip:`仅保留番号与扩展名`,removeWantedOnDownload:`下载后移除`,removeWantedOnDownloadTip:`下载或设为已下载后自动移出收藏`,originalTitle:`原始标题`,originalTitleTip:`显示日文原标题`,showAdded:`入库时间`,showAddedTip:`卡片显示入库时间`,hideDownloaded:`隐藏下载`,hideDownloadedTip:`列表中隐藏已下载作品（下次刷新时隐藏）`,hideWanted:`隐藏收藏`,hideWantedTip:`列表中隐藏收藏作品，收藏页保留（下次刷新时隐藏）`,dmmCover:`DMM 封面`,dmmCoverTip:`始终强制优先使用 DMM 封面`,cleanCover:`纯净封面`,cleanCoverTip:`鼠标未移到封面上时隐藏番号、标记与操作按钮（评分保持显示）`,showDetail:`详情链接`,showDetailTip:`显示 JavDB / JavBus / AVBase 入口`,showSubtitle:`字幕标识`,showSubtitleTip:`有中字时显示「字」角标，点击下载`,browseMode:`翻页方式`,browseModeTip:`瀑布流连续加载，分页逐页浏览`,browseWaterfall:`瀑布流`,browsePagination:`分页`,coverMode:`卡片封面`,coverModeTip:`主视图封面按竖图或横图显示`,coverPortrait:`竖图`,coverLandscape:`横图`,theme:`外观主题`,themeDark:`深色`,themeLight:`浅色`,themeSystem:`跟随系统`,themeSystemShort:`系统`},profile:{title:`个人中心`,blockedBadge:`已拉黑`,blockedNoticeTitle:`当前账号已被拉黑`,blockedNoticeDesc:`该账号因违规操作已被限制提交、反馈、评论、片单、点赞及账号资料修改等功能。`,dataTitle:`当前数据`,statWant:`收藏影片`,statAdded:`已下载`,statFav:`收藏演员`,statMyLists:`我的片单`,statSavedLists:`收藏片单`,contribTitle:`贡献值`,contribScore:`贡献值`,contribSubmissions:`提交资源`,contribFeedback:`资源反馈`,contribApproved:`通过 {n}`,contribAccepted:`采纳 {n}`,contribRule:`提交 +{sub} · 反馈 +{fb}`,level_lv1:`新手`,level_lv2:`探索者`,level_lv3:`协作者`,level_lv4:`资深者`,level_lv5:`守护者`,level_lv6:`传奇`,levelRemain:`再得 {n} 升 Lv.{next}`,levelMax:`已达最高等级`,levelNextTip:`Lv.{level} {name} · 当前 {score} / {next}（再得 {remaining} 升级）`,levelMaxTip:`Lv.6 传奇 · 当前 {score}（已达最高等级）`,levelRulesTitle:`规则`,accountLevel:`账号等级`,levelColLevel:`等级`,levelColName:`称号`,levelColScore:`所需贡献值`,levelEarnTitle:`获取方式`,levelEarnSubDesc:`审核通过或自动入库后计分`,levelEarnFbDesc:`审核采纳有效反馈后计分`,levelTableTitle:`等级`,contribCheckin:`每日签到`,contribDownloads:`投稿被下载`,contribDownloadPts:`下载 +{n}`,contribPublicList:`公开片单`,contribComment:`优质评论`,contribAccount:`完善账号`,checkinBtn:`签到`,checkinTodoTip:`今日未签到，点击前往签到`,checkedInToday:`已签到`,checkinDoneToast:`签到成功，贡献值 +{n}`,checkinAlreadyToast:`今日已签到`,checkinFailed:`签到失败，请重试`,levelEarnListDesc:`满 10 部 · 最多 15 个（每日 2 个）· 有效赞 +0.5`,levelEarnCommentDesc:`满 15 字不重复 · 每日 5 条 · 有效赞 +0.5`,levelEarnCheckinDesc:`每天 1 次 · 连签 7 天 +5 · 30 天 +20`,levelEarnAccountDesc:`绑定邮箱 +3 · 设置昵称 +3`,levelEarnDownloadDesc:`每日凌晨结算 · 日上限 +20 · 月上限 +600`,levelEarnDownloadPts:`≤+20/日`,levelRulesMore:`计分上限与说明`,levelRulesDetailDownload:`入库资源按累计有效独立下载阶梯计分（前 10 次 ×0.5、11–50 次 ×0.25、51 次起 ×0.1，单资源上限 50），每人每日上限 +20、每月上限 +600`,levelRulesDetail2:`优质评论同作品计 1 次、同正文不重复计分、每日最多 5 条`,levelRulesDetail3:`绑定邮箱与设置昵称每账号各计 1 次`,levelRulesDetail4:`未通过、被驳回，或内容删除、隐藏、取消点赞时，对应分数自动扣回`,defaultUser:`用户 {id}`,guestName:`游客`,editName:`修改昵称`,namePlaceholder:`输入用户昵称`,saveName:`保存`,nameSavedToast:`已更新用户昵称`,errNameInvalid:`昵称最多 24 个字且不能包含链接`,errNameTaken:`该昵称已被使用，请换一个`,revokeOthersConfirm:`将下线其他 {n} 台设备，确认继续？`,showAllDevices:`展开全部 {n} 台设备`,collapseDevices:`收起设备列表`},auth:{entryTip:`登录 / 注册`,modeSwitch:`切换登录、注册或恢复码`,loginTab:`登录`,registerTab:`注册`,recoverTab:`恢复码`,emailLabel:`邮箱`,emailHint:`仅支持主流邮箱`,emailPlaceholder:`name@example.com`,passwordLabel:`密码`,passwordHint:`至少 8 位字符`,passwordPlaceholderLogin:`输入密码`,passwordPlaceholderRegister:`设置 8 位以上密码`,confirmPasswordLabel:`确认密码`,confirmPasswordPlaceholder:`再次输入密码`,showPassword:`显示密码`,hidePassword:`隐藏密码`,recoverLabel:`恢复码`,recoverPlaceholder:`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX`,recoverHint:`使用恢复码，自动合并本机或云端数据`,loginBtn:`登录`,loggingIn:`登录中…`,registerBtn:`注册`,registering:`注册中…`,recoverBtn:`使用`,recovering:`恢复中…`,loginSuccessToast:`已登录`,registerSuccessToast:`注册成功`,recoverSuccessToast:`已恢复并合并数据`,bindEmailBtn:`绑定邮箱`,bindEmailSubmit:`确认绑定`,bindingEmail:`绑定中…`,bindEmailSuccessToast:`已绑定邮箱，后续可用邮箱登录`,changePwdBtn:`修改密码`,currentPasswordLabel:`当前密码`,currentPasswordPlaceholder:`输入当前密码`,newPasswordLabel:`新密码`,confirmNewPasswordLabel:`确认新密码`,changePwdRevokeOthers:`同时退出其他设备登录`,changePwdSubmit:`保存新密码`,changingPwd:`保存中…`,changePwdSuccessToast:`密码已修改`,changePwdSuccessRevokedToast:`密码已修改，其他设备已退出登录`,errCurrentPasswordRequired:`请输入当前密码`,errCurrentPasswordInvalid:`当前密码不正确`,errPasswordSame:`新密码不能与当前密码相同`,errNoEmailBound:`请先绑定邮箱后再修改密码`,forgotPasswordBtn:`忘记密码？`,resetPwdTitle:`用恢复码重置密码`,resetPwdHint:`输入账号已保存的恢复码，验证后可直接重设密码并使所有已登录设备下线`,resetPwdSubmit:`重置密码`,resettingPwd:`重置中…`,resetPwdSuccessToast:`密码已重置，请使用新密码登录`,backToLogin:`返回登录`,goLogin:`去登录`,errEmailInvalid:`请输入有效的邮箱地址`,errEmailDomain:`暂不支持该邮箱，请使用主流邮箱`,errEmailPlus:`注册邮箱不支持包含 + 号别名`,errEmailTaken:`该邮箱已注册，请直接登录`,errEmailAlreadyBound:`当前账号已绑定邮箱`,errPasswordEmpty:`请输入密码`,errPasswordLength:`密码需为 8 至 128 位字符`,errPasswordMismatch:`两次输入的密码不一致`,errInvalidCredentials:`邮箱或密码错误`,errSyncCodeInvalid:`恢复码格式无效或不存在，请检查后重试`,errCaptchaRequired:`请先完成人机验证`,errCaptchaFailed:`人机验证未通过，请重试`,errCaptchaScript:`人机验证加载失败，请检查网络后重试`,errCaptchaDown:`验证服务暂时不可用，请稍后重试`},config:{menuTitle:`导入 / 导出配置`,menuTip:`本地 JSON 配置备份与恢复`,title:`导入 / 导出配置`,lead:`上传从旧站导出的 JSON 配置文件，或直接粘贴配置 JSON 内容以恢复本地记录与偏好设置`,importSection:`导入配置`,fileBtn:`选择 .json 文件`,filePicked:`已载入：{name}`,pasteLabel:`配置 JSON 内容`,pastePlaceholder:`粘贴导出的配置 JSON（格式 {"app":"jasna-ltx",...}）`,modeLabel:`导入方式`,modeMerge:`合并保留（推荐）`,modeMergeDesc:`保留当前已有「收藏」「已添加」「收藏演员」，追加导入内容并应用设置`,modeReplace:`完全覆盖`,modeReplaceDesc:`清空当前本地记录，完全按导入配置文件恢复（未含项恢复默认）`,previewTitle:`解析结果预览`,previewFrom:`来源：{source}`,previewTime:`导出时间：{time}`,sourceOrigin:`旧站迁移页`,sourceCurrent:`本地备份`,previewEmpty:`未检测到可导入的配置项`,importBtn:`确认导入`,importedToast:`配置已导入：{summary}`,clearBtn:`清空`,exportSection:`当前配置备份`,exportDesc:`将当前浏览器的偏好、收藏、已添加、收藏演员与下载设置导出为 JSON 文件，便于备份或跨设备迁移`,exportBtn:`导出配置 (.json)`,copyBtn:`复制配置 JSON`,copiedBtn:`已复制`,exportedToast:`已导出配置文件`,copiedToast:`已复制配置 JSON`,partWant:`{n} 项收藏`,partAdded:`{n} 项已添加`,partFav:`{n} 位收藏演员`,partSavedLists:`{n} 个收藏片单`,partOwnedLists:`{n} 个片单编辑密钥`,partFavSeen:`演员已读进度`,partFavOpen:`收藏分组状态`,partPrefs:`界面偏好`,partDownload:`下载设置`,partSort:`排序方式`,partResume:`上次浏览位置`,partLang:`语言 ({lang})`,listSep:`、`,errEmpty:`请先选择配置文件或粘贴 JSON 内容`,errTooLarge:`配置内容过大，请确认文件不超过 2 MB`,errInvalidJson:`JSON 格式无效，请检查内容是否完整`,errInvalidFormat:`不是有效的 Jasna-LTX 配置文件`,errUnsupportedVersion:`不支持的配置文件版本`,errEmptyData:`配置文件中未包含可导入的配置项`,errReadFile:`读取文件失败，请重试`},feedback:{send:`提交反馈`,sending:`提交中…`,reported:`已反馈`,sent:`已提交反馈，待审核`,errGone:`作品或链接已移除，请刷新`,errDup:`已反馈过该作品`,evTitle:`反馈`,evLead:`请选择遇到的问题类型`,evNote:`情况说明`,evTagNotLtx:`非 LTX`,evTagDeadLink:`链接失效`,evTag115:`115 无法下载`,evTagThunder:`迅雷无法下载`,evTagBt:`BT 无法下载`,evTagInfoError:`影片信息错误`,evTagOther:`其他错误`,evSelectLinks:`涉及的资源（至少选 1 个）`},resources:{title:`选择资源`,pickDownloadTitle:`选择要下载的资源`,pickDownloadHint:`该影片包含多个资源，请选择要下载的版本`,dontAskAgain:`下次不再提醒（直接下载默认资源）`,count:`共 {n} 个资源`,openTip:`共 {n} 个资源，点击查看并选择`,openOf:`选择 {code} 的资源（共 {n} 个）`,defaultBadge:`默认`,unknownSize:`大小未知`,copy:`复制`,copying:`复制中…`,copied:`已复制`,add:`下载`,adding:`添加中…`},quota:{guestTier:`访客`,viewRules:`查看规则`,kindFavActors:`收藏女优`,kindBlockActors:`拉黑女优`,kindExpect:`期待作品`,capReached:`{tier} {kind}上限为 {limit} 条`,upgradeCap:`，升至 {nextTier} 可扩容至 {nextLimit}`,dailyReached:`{tier} 今日下载已达上限（{limit} 部）`,dailyReachedShort:`今日下载额度已用完`,accessRestricted:`当前操作暂时不可用，你仍可浏览和管理收藏`,accessRestrictedWithTime:`当前操作暂时不可用，预计 {m} 分钟后恢复。你仍可浏览和管理收藏`,dailyInsufficient:`{tier} 今日剩余额度不足（剩 {remaining}/{limit}，本次需 {requested} 部）`,upgradeDaily:`，升至 {nextTier} 可达 {nextLimit} 部/日`,upgradeDailyUnlimited:`，升至 {nextTier} 可不限`,importExceeded:`导入的{kind}共 {count} 条，超出当前上限（{limit} 条）`,colDaily:`每日下载`,colActorCap:`收藏女优容量`,colExpect:`期待`,unlimited:`不限`,dailyQuotaLabel:`今日下载额度`,resetInDH:`{d} 天 {h} 小时后重置`,resetInD:`{d} 天后重置`,resetInHM:`{h} 小时 {m} 分钟后重置`,resetInH:`{h} 小时后重置`,resetInM:`{m} 分钟后重置`,resetSoon:`不到 1 分钟后重置`,monthlyBonusLabel:`本月额外额度`,monthlyBonusDesc:`复制的资源若后续反馈下架自动补偿 +1，每日额度用完后优先使用，月末清零`,monthlyBonusRule:`已复制/下载的资源若后续经反馈审核下架，系统将为对应账号自动补充本月额外固定额度 +1 次（月末清零），每日额度用完后自动优先使用`,monthlyBonusAvail:`可用 {n}`},expect:{title:`期待`,btnTip:`添加期待上架的番号`,btnWaitingTip:`期待列表（{n} 部等待入库）`,btnArrivedTip:`有 {n} 部期待的影片已入库`,btnArrivedLabel:`期待（{n} 部已入库）`,arrivedBadge:`{n} 已入库`,placeholder:`输入番号，如 SSIS-001（支持空格/逗号批量）`,inputLabel:`添加期待番号`,add:`添加`,checking:`正在检查入库状态…`,summaryArrived:`已入库 {arrived} / 共 {total} 部`,summaryWaiting:`共 {n} 部等待入库`,clearArrived:`清理已入库`,editInputLabel:`修改期待番号`,save:`保存`,arrived:`已入库`,waiting:`等待中`,view:`查看`,viewMovie:`查看影片详情`,edit:`编辑`,editOf:`编辑 {code}`,remove:`取消期待`,removeOf:`取消期待 {code}`,emptyTitle:`还没有期待的番号`,emptyDesc:`添加想等上架的番号，影片入库后会在这里和右上角图标显示提醒`,errInvalid:`请输入有效的番号格式（如 SSIS-001）`,errDup:`{code} 已在期待列表中`,errMax:`最多添加 {n} 个期待番号`,errPartialInvalid:`已添加有效番号，跳过 {n} 个无效格式`,removedToast:`已取消期待：{code}`,clearedArrivedToast:`已清理 {n} 部已入库的期待影片`,quickAdd:`加入期待`,quickAddedToast:`已加入期待：{code}`,inListView:`已在「期待」中 · 查看`},gate:{title:`免责声明`,lead:`本站含成人内容，仅限年满 18 周岁者访问`,i1:`未满 18 岁或当地法律禁止访问者，请立即离开`,i2:`本站不存储任何视频文件，作品信息、截图与链接均整理自公开网络，仅作索引`,i3:`版权归原作者及版权方所有，仅供学习交流，严禁商用；请支持正版`,i4:`使用本站链接及脚本的一切风险与后果由用户自行承担`,i5:`若侵犯您的合法权益，经核实后将第一时间删除`,agree:`已满 18 岁，同意进入`,leave:`离开`},lists:{title:`片单`,newList:`新建`,saveFromWant:`转存收藏 ({n})`,tabPublic:`广场`,tabMine:`我的`,tabSaved:`收藏`,searchPlaceholder:`搜索片单…`,sortHot:`最热`,sortNew:`最新`,sortItems:`最多`,publicBadge:`公开`,unlistedBadge:`仅链接`,itemCount:`{n} 部`,open:`打开`,share:`分享`,sharedCopied:`已复制`,saveBookmark:`收藏`,savedBookmark:`已收藏`,edit:`编辑`,delete:`删除`,deleteConfirm:`确认删除`,deleted:`已删除`,exitList:`返回`,orderBtn:`默认序`,orderTip:`按加入顺序浏览，点击反转`,like:`赞`,batch:`批量`,addCardTip:`添加到片单`,removeCardTip:`从当前片单移除`,removeCardOf:`从当前片单移除 {code}`,pickerTitle:`加入片单`,pickerTitleMany:`加入片单（{n} 部）`,pickerNewName:`新建片单名称`,pickerCreateBtn:`创建`,pickerAdded:`已加入「{name}」`,pickerAddedMany:`已将 {n} 部加入「{name}」`,pickerRemoved:`已移出「{name}」`,pickerRemovedMany:`已从「{name}」移出 {n} 部`,pickerPartial:`已含 {in}/{total}`,pickerEmpty:`暂无片单`,editorCreateTitle:`新建片单`,editorEditTitle:`编辑片单`,editorFromWantTitle:`转存收藏`,fieldTitle:`名称`,fieldTitlePh:`输入片单名称`,fieldDesc:`简介`,fieldDescPh:`简介（选填）`,fieldVisibility:`可见性`,visUnlisted:`仅链接可见`,visPublic:`公开`,fieldItems:`作品（{n}）`,notePh:`推荐语（选填）`,moveUp:`上移`,moveDown:`下移`,removeItem:`移除`,saveBtn:`保存`,createBtn:`创建`,saving:`保存中…`,createdToast:`已创建`,savedToast:`已保存`,emptyPublic:`暂无公开片单`,emptyMine:`暂无片单`,emptySaved:`暂无收藏`,goPlaza:`去广场`,authorAllTip:`查看作者的全部公开片单`,authorFilterLabel:`的公开片单 · {n} 个`,authorFilterClear:`取消作者筛选`,loadMore:`更多`,notFoundTitle:`片单不存在或已删除`,backAll:`返回首页`,emptyItemsInList:`片单为空`,loadFailed:`加载失败`,opFailed:`操作失败`,titleTooShort:`名称至少 {min} 个字`,errCooldown:`操作太快，请稍后再试`,errRate:`操作过于频繁，请稍后重试`,errMaxLists:`最多可创建 {max} 个片单`,errTooManyItems:`单个片单最多收录 {max} 部作品`,errBlocked:`当前账号已被限制此操作`,errBusy:`当前请求人数过多，请稍后重试`,errLinks:`不能包含链接`,errTitleShort:`名称至少 {min} 个字`,errTitleLong:`名称最多 {max} 个字`,errTitleInvalid:`名称需包含有效文字或数字`,errDescLong:`简介最多 {max} 个字`,errNoteLong:`推荐语最多 {max} 个字`,errNotFound:`片单不存在或已删除`,errForbidden:`只有片单创建者才能编辑`,errOwn:`不能点赞自己的片单`,errLikeIp:`当前网络对该片单点赞已达上限`,errCode:`作品不存在或已下架`,errNotInList:`该作品尚未加入此片单`,errOrigin:`请从本站网页上操作`,errVerify:`需要重新完成安全验证`,errConflict:`片单已在其他设备更新，请刷新后重试`,errClient:`客户端标识无效，请刷新页面后重试`},sync:{recoveryTitle:`恢复码`,recoveryAccountLabel:`恢复码账号`,codeStatusEnabled:`已启用`,codeStatusNone:`未生成`,codeOneTimeWarn:`恢复码仅显示这一次，请立即复制并妥善保存`,copyCodeBtn:`复制`,copiedCodeToast:`恢复码已复制`,generateCodeBtn:`生成恢复码`,generatingCode:`生成中…`,rotateCodeBtn:`重新生成`,codeGeneratedToast:`已生成恢复码，请妥善保存`,codeRotatedToast:`恢复码已更新，原恢复码已失效`,rotateConfirmDesc:`重新生成后原恢复码将立即失效，仅新恢复码有效`,rotateRevokeOthers:`同时让其他设备下线`,rotateConfirmBtn:`确认重新生成`,mergeByCodeBtn:`恢复数据`,mergeByCodeDesc:`输入其他恢复码，将其云端数据与当前云端及本机数据合并（原恢复码保留可用）`,mergeConfirmBtn:`合并数据`,mergingCode:`合并中…`,mergedCodeToast:`已合并恢复码数据至当前账号与本机`,mergedSameCodeToast:`已同步当前账号数据`,devicesTitle:`已登录设备`,deviceCurrent:`当前设备`,deviceUnknown:`未知设备`,deviceLastActive:`最近活跃：{time}`,revokeOneBtn:`下线`,revokeOthersBtn:`踢掉其他设备`,revokedOneToast:`已使该设备下线`,revokedOthersToast:`已下线其他 {n} 台设备`,logoutBtn:`退出登录`,logoutConfirmBtn:`确认退出`,logoutConfirmDesc:`退出后将清空本机账号记录以保护共享设备隐私，重新登录可从云端恢复`,logoutUnsyncedWarn:`当前有 {n} 项未同步更改，强制退出将丢弃未同步内容`,logoutForceBtn:`仍要退出并清空`,loggedOutToast:`已退出登录`,logoutFailed:`未能确认退出，请检查网络后重试`,guestMergeTitle:`发现本机游客资料`,guestMergeDesc:`登录前检测到本机有 {n} 条未归属游客记录，是否合并到当前账号？`,guestMergeBtn:`合并到当前账号`,guestMergeMerging:`合并中…`,guestMergeDiscardBtn:`放弃游客资料`,guestMergeDoneToast:`已将本机游客资料合并到当前账号`,guestMergeDiscardedToast:`已放弃本机游客资料，仅保留当前账号云端数据`,errRate:`尝试过于频繁，请稍后再试`,errRateWait:`尝试过于频繁，请 {n} 秒后再试`,errBlocked:`当前账号已被限制，无法执行此操作`,errAuthExpired:`登录状态已失效，请重新登录`,capacityError:`合并后单类会超过 50,000 条。请先减少条目再重试，原数据已保留。`,errGeneric:`操作失败，请稍后重试`},select:{open:`多选`,tip:`多选作品进行批量操作（按住 Shift 可连选）`,done:`退出多选`,count:`已选 <b>{n}</b> 部`,selectPage:`全选本页`,unselectPage:`取消本页`,clear:`清空`,download:`下载`,copy:`复制链接`,mark:`设为已下载`,unmark:`取消已下载`,wantAdd:`加入收藏`,wantRemove:`移出收藏`,wantAdded:`已将 {n} 部加入收藏`,list:`加入片单`,removeFromList:`移出片单`,removingFromList:`移出中…`,noLinks:`所选作品暂无可用链接`,cardSelect:`选择 {code}`,cardSelected:`取消选择 {code}`},recommend:{barPersonalized:`基于你的偏好推荐`,barColdStart:`当前为全站精选兜底，多收藏女优或收藏影片后推荐更精准`,barQuickPicked:`已按所选 {n} 个偏好题材推荐`,signalSummary:`已下载 {added} · 收藏 {want} · 关注女优 {fav} · 片单 {lists}`,refresh:`换一批`,includeWanted:`包含收藏`,includeWantedTip:`开启后，个性化推荐中也会展示已加入「收藏」的作品`,managePrefs:`推荐偏好`,coldGuideText:`尚未积累足够偏好，挑几个喜欢的题材立即生成专属推荐：`,coldGuideClose:`不再提示`,styleTitle:`推荐风格`,styleDefaultBadge:`默认`,style_familiar:`偏爱熟悉`,styleDesc_familiar:`多看看收藏演员的作品`,style_balanced:`均衡推荐`,styleDesc_balanced:`兼顾收藏演员和其他合口味的影片`,style_explore:`探索更多`,styleDesc_explore:`多发现未收藏演员的作品`,style_new_only:`只看新面孔`,styleDesc_new_only:`排除所有已收藏演员参演的作品，仅展示演员信息明确的影片`,styleFallbackNote:`前三档在筛选后片源不足时，收藏演员作品可能超过常态比例；「只看新面孔」始终严格排除。`,scopedViewNotice:`当前按所选范围展示`,scopedViewHint:`退出当前视图后将自动恢复所选推荐风格`,strictUnsupportedToast:`当前服务暂不支持「只看新面孔」，请稍后重试或切换其他风格`,strictEmptyTitle:`「只看新面孔」下暂无符合条件的影片`,strictEmptySub:`可以修改推荐风格或清除筛选条件，系统不会自动切回其他风格`,changeStyleBtn:`修改推荐风格`,reasonFavActor:`你收藏的演员出演 · {actor}`,reasonFavActorGeneric:`你收藏的演员出演`,reasonActor:`偏好记录中的演员：{actor}`,reasonPreferredGenre:`符合你选择的「{genres}」`,reasonGenre:`符合你偏好的「{genres}」`,reasonInferredGenre:`你收藏的演员常演这类题材`,reasonInferredMaker:`收藏演员常合作片商：{maker}`,reasonInferredDirector:`收藏演员常合作导演：{director}`,reasonGenreTag:`「{genres}」`,reasonMaker:`符合你偏好的片商：{maker}`,reasonDirector:`符合你偏好的导演：{director}`,reasonSimilarWant:`与你收藏的影片{dims}相似`,reasonSimilarAdded:`与你已下载的影片{dims}相似`,reasonSimilarList:`与你片单中的影片{dims}相似`,simDim_genre:`题材`,simDim_maker:`片商`,simDim_director:`导演`,simDimSep:`、`,reasonRecentHot:`近期热门新作`,reasonRecentQuality:`近期高分新作`,reasonCurated:`全站精选`,reasonSurprise:`试试相近题材的新演员`,reasonSurpriseNew:`发现未收藏演员的高分作品`,reasonExplore:`高分发现`,reasonCold:`全站精选`,reasonSimilar:`相似：{dims}`,dimActor:`同女优`,dimGenre:`题材相近`,dimMaker:`同片商`,dimDirector:`同导演`,dismiss:`不感兴趣`,dismissOf:`对 {code} 不感兴趣`,dismissConfirmTitle:`确认标记为不感兴趣？`,dismissConfirmBtn:`确认`,dismissedToast:`已标记为不感兴趣（{code}）`,dismissedLabel:`已标记不感兴趣`,undismissOf:`取消对 {code} 的不感兴趣标记`,undismissedToast:`已取消不感兴趣（{code}）`,similar:`相似影片`,similarOf:`查看 {code} 的相似影片`,similarTitle:`与 {code} 相似的影片`,similarChip:`相似：{code}`,clearSimilar:`退出相似影片`,clearSimilarOf:`清除与 {code} 相似的筛选`,similarEmpty:`暂无高相似度的未下载影片`,emptyTitle:`当前筛选下已无未看推荐`,emptySub:`可以开启「包含收藏」、调整推荐偏好或放宽筛选条件`,profileTitle:`推荐偏好`,profileEmpty:`暂无足够偏好信号，切换至「推荐」或收藏女优/影片后将自动生成画像`,profileTryBtn:`去看看个性化推荐`,topGenres:`偏好题材`,topActors:`偏好女优`,topMakers:`偏好片商`,blockedGenres:`屏蔽题材`,blockedActors:`屏蔽女优`,addBlockedGenre:`搜索并屏蔽题材…`,addBlockedActor:`搜索并屏蔽女优…`,removeBlock:`取消屏蔽 {name}`,noBlocked:`暂无屏蔽项`,dismissedCount:`已标记不感兴趣 {n} 部`,clearDismissed:`清空不感兴趣记录`,viewDismissed:`查看列表`,dismissedListTitle:`不感兴趣列表`,dismissedListHint:`以下作品已在浏览和推荐中隐藏，点击「恢复显示」可单独找回`,dismissedSearchPlaceholder:`搜索番号、片名或女优…`,dismissedListEmpty:`当前没有隐藏的作品`,dismissedUnavailable:`该作品已下架或暂不可用`,restoreBtn:`恢复显示`,dismissedCleared:`已清空全部不感兴趣作品`,clearDismissedConfirm:`确定清空全部 {n} 条不感兴趣记录吗？这些作品将重新参与推荐。`,clearedDismissedToast:`已清空不感兴趣记录`},trending:{title:`热门`,desc:`基于社区近期互动热度排序`,windowGroup:`热度时间范围`,window_24h:`今日`,window_7d:`本周`,window_30d:`本月`,statusLive_24h:`基于近 24 小时社区热度 · 更新于 {time}`,statusLive_7d:`基于近 7 天社区热度 · 更新于 {time}`,statusLive_30d:`基于近 30 天社区热度 · 更新于 {time}`,statusLiveNoTime_24h:`基于近 24 小时社区热度`,statusLiveNoTime_7d:`基于近 7 天社区热度`,statusLiveNoTime_30d:`基于近 30 天社区热度`,statusMixed_24h:`近 24 小时数据较稀疏，已融合更长周期热度补位 · 更新于 {time}`,statusMixed_7d:`近 7 天数据较稀疏，已融合本月热度补位 · 更新于 {time}`,statusMixed_30d:`近 30 天数据较稀疏，已融合全站精选补位 · 更新于 {time}`,statusFallback:`近期热门与全站精选`,rankAria:`全站{window}热门第 {n} 名`,badgeRising:`热度飙升`,badgeRisingHeat:`今日 {n} 人关注 · 飙升`,badgeDownloads:`近期高频下载`,badgeDownloadsHeat:`{n} 人近期获取`,badgeDiscussed:`近期热议`,badgeDiscussedHeat:`{n} 人参与讨论`,badgeListed:`片单高频收录`,badgeHot:`近期热门`,badgeHot24hHeat:`近 24 小时 {n} 人关注`,badgeHot7dHeat:`本周 {n} 人关注`,badgeHot30dHeat:`本月 {n} 人关注`,badgeFallback:`全站精选补位`,badgeTip:`热门（{window}）：{label}`,emptyTitle:`当前筛选下暂无热门作品`,emptySub:`可以切换时间范围、关闭「隐藏已下载/收藏」或清除筛选条件`,showOwned:`显示隐藏项目`},detail:{back:`返回`,breadcrumb:`影片详情导航`,home:`资源库`,pageTitle:`影片详情`,openOf:`查看 {code} 详情`,share:`分享`,shareCopied:`已复制详情页链接`,zoomCover:`放大封面`,actors:`演员`,director:`导演`,directorOf:`搜索导演「{name}」`,maker:`片商`,date:`发行日期`,added:`入库时间`,genres:`题材分类`,genreOf:`按题材「{name}」筛选`,resource:`资源链接`,noLink:`暂无可用下载链接`,downloadSubtitle:`下载字幕`,externalPage:`{site} 页面`,shotsTitle:`预览截图`,shotsFullscreen:`全屏查看`,shotsExpand:`点击查看全部截图`,shotsFullSheet:`完整长图`,shotsShowAll:`展开全部 {n} 张`,shotsShowLess:`收起部分截图`,shotsFrameOf:`第 {i} / {n} 张预览图`,addComment:`发表新评论`,commentsJump:`{n} 条评论`,listsCount:`收录于 {n} 个片单`,listsTitle:`收录此片的片单`,similarTitle:`相似影片`,similarAll:`查看全部相似`,notFoundTitle:`未找到番号 {code}`,notFoundDesc:`该作品尚未收录或链接已失效，可以返回资源库继续检索。`,loadFailed:`影片详情加载失败`,seoLoadingDesc:`查看 {code} 的封面、演员、题材分类、预览截图、评论与资源链接。`},guide:{badge:`新功能`,skip:`跳过`,prev:`上一步`,next:`下一步`,done:`知道了`,stepsLabel:`引导步骤`,stepOf:`第 {i} / {n} 步`,stepPrefsTitle:`卡片显示多了新开关`,stepPrefsDesc:`已下载和收藏可分开隐藏，点完不会立刻跳走；还能开启「下载后移除收藏」。`,stepSearchTitle:`藏起来的作品也能搜到`,stepSearchDesc:`搜到已隐藏的作品时，顶部会折起来提醒，点一下就能展开看。`,stepWantTitle:`收藏页更好整理了`,stepWantDesc:`取消收藏不会马上刷新页面；点「批量操作」还能一键批量移除。`,stepFilterTitle:`切换筛选更省心`,stepFilterDesc:`在收藏、片单或详情页点筛选、女优或搜索，会自动清空旧筛选，直接搜全站。`,stepAccountTitle:`用邮箱登录，数据不丢`,stepAccountDesc:`点这里用邮箱注册或登录。登录后收藏影片、收藏演员等数据自动保存到云端，换设备也能看到。`,stepThemeTitle:`外观主题随心切`,stepThemeDesc:`在设置里选深色、浅色或跟随系统，所有页面立即生效。`,stepUnmarkTitle:`标错了也能改回来`,stepUnmarkDesc:`双击「已添加」可取消已下载标识，之后还能再次添加。`,stepListAuthorTitle:`一键查看作者的全部片单`,stepListAuthorDesc:`在片单详情里点作者头像或名字，就能看到他公开的所有片单。`,stepExpectTitle:`期待新片，入库提醒`,stepExpectDesc:`把想等上架的番号记在这里。影片入库后右上角会出现数字提醒，登录后自动同步到云端。`,stepFavAllTitle:`一键看全部收藏女优`,stepFavAllDesc:`点左侧「收藏」可筛选全部收藏女优的作品，右侧箭头单独控制展开或收起。`,stepDismissTitle:`随时标记「不感兴趣」`,stepDismissDesc:`鼠标移到卡片封面上点「不感兴趣」，即可隐藏不想看的作品，设置里随时可以清空记录。`,stepMultiDlTitle:`多资源下载先选再下`,stepMultiDlDesc:`影片有多个资源时，点下载会先弹窗让你挑选；也可以勾选下次不再提醒。`,stepDateFilterTitle:`日期筛选`,stepDateFilterDesc:`点开筛选切换到「日期」分页，可按快捷区间、单日或日期范围查询作品。`,stepMarkModeTitle:`仅标记已下载`,stepMarkModeDesc:`进入下载设置选择「标记」后，点击下载只会记录为已下载。`,stepLevelCheckinTitle:`等级与每日签到`,stepLevelCheckinDesc:`打开个人中心可每天签到获取贡献值，点「账号等级」旁的说明图标可查看等级规则。`},announcement:{label:`系统公告`,badge:`公告`,close:`关闭当前公告`},changelog:{title:`更新日志`,latest:`最新`,typeFeat:`新特性`,typeOpt:`重构优化`,typeFix:`修复问题`,guideTitle:`新功能引导`,guideDesc:`快速带你逛一遍近期新增的实用功能`,replayGuide:`查看引导`,guideDescSteps:`带你看看这个版本的 {n} 个新功能`,guideNone:`这个版本没有新功能引导`,prevRelease:`较新版本`,nextRelease:`较早版本`,r26_i1_d:`「提交资源」新增「提交历史」页签，可随时查看过往投稿的审核状态、按状态筛选并撤回核查中的投稿`,r26_i2_d:`提交的资源被其他用户下载后，每日自动结算额外贡献值奖励（单条最高 50 分，每日上限 20 分）`,r26_i3_d:`评论区新增「踩」与删除自己评论的功能，点踩与点赞互斥且不影响作者贡献值`,r26_i4_d:`多选工具栏与批量操作弹窗新增「取消已下载标识」，可一键批量取消并支持撤销`,r26_i5_d:`手机端界面全新改版：底部「片库 / 女优 / 片单 / 收藏 / 我的」改为独立页面，二级排序折叠收纳，个人中心布局更清晰顺手`,r26_i6_d:`优化在推荐模式下使用搜索的体验，输入关键词后不再受推荐过滤限制，清空搜索自动恢复`,r26_i7_d:`优化筛选后批量复制链接的速度，大批量复制更稳定、不易触发频率限制`,r26_i8_d:`修复 iOS 设备在 115 / PikPak 无脚本粘贴下载、批量复制及多选复制链接时容易复制失败的问题`,r26_i9_d:`修复筛选视频后大批量复制链接偶尔提示「复制失败，请手动复制」的问题`,r26_i10_d:`修复点击「复制链接」偶发无反应的问题`,r25_i1_d:`下载设置新增「PikPak」下载方式，支持离线下载磁力、ed2k 链接及同步保存中文字幕（需升级 Tampermonkey 脚本至最新版）`,r25_i2_d:`筛选「日期」分页新增「发行日期 / 入库时间」切换，支持按入库时间筛选影片`,r25_i3_d:`已复制或下载的资源若后续审核下架，自动补偿本月额外下载额度 +1 次，每日额度用完后优先使用`,r25_i4_d:`在自己创建的片单内多选影片时，新增「从片单移除」按钮并支持撤销`,r25_i5_d:`首页顶部新增公告栏，可查看站点最新通知并支持一键关闭`,r25_i6_d:`在片单页面打开筛选时保留当前片单范围，可直接对片单内影片继续筛选`,r25_i7_d:`优化推荐「换一批」与详情页「相似影片」，减少重复出现并优先展示同题材不同女优的作品`,r25_i8_d:`调整资源弹窗内「异常」反馈按钮位置减少误触，新入库资源满 72 小时后开放异常反馈`,r25_i9_d:`扩充影片资料来源，素人作品及导演、分类等影片信息覆盖更完整`,r25_i10_d:`修复从影片详情页返回列表时偶发黑屏或错位的问题`,r25_i11_d:`修复切回网页窗口时列表无故重新加载卡顿的问题`,r25_i12_d:`修复手机端搜索结果较少时快速滑动导致顶部栏闪烁抖动的问题`,r24_i1_d:`资源链接弹窗新增「异常」反馈按钮与反馈计数，点击可反馈或取消`,r24_i2_d:`顶部搜索框与女优筛选框新增一键清空按钮，有输入时可快速清空`,r24_i3_d:`搜索与筛选支持简繁体互通`,r24_i4_d:`每日下载额度仅统计下载成功的影片且同片每天只计一次，批量下载自动跳过已下载作品不占额度`,r24_i5_d:`单小时资源提交上限提升至 1000 条，一次提交多条链接不易触发限频`,r24_i6_d:`修复开启「隐藏收藏」或「隐藏已下载」后仍有部分作品显示，以及数量较多时旧作品重新出现的问题`,r24_i7_d:`修复「T38-078」这类字母加数字前缀的番号无法识别提交的问题`,r24_i8_d:`修复打开弹窗后文字提示条被挡在弹窗下方的问题`,r23_i1_d:`筛选「资源」页签新增「单体作品」，可一键只看单个女优参演的作品`,r23_i2_d:`搜索未收录的番号时，空结果页可直接一键加入「期待」并随时查看`,r23_i3_d:`贡献值新增公开片单、优质评论、连续签到与完善账号加分项，提升账号等级途径更丰富`,r23_i8_d:`下载设置新增「同时下载字幕到同级目录」，使用 115、aria2 或 CloudDrive2 下载带中文字幕的作品时会自动保存字幕到同一目录（需升级 Tampermonkey 脚本至最新版）`,r23_i4_d:`屏蔽女优现在仅隐藏其单体作品，多人合演作品不再被隐藏`,r23_i5_d:`期待列表数量较多时，检查作品上架状态更稳定顺畅`,r23_i6_d:`修复从影片详情页返回列表时会重新加载或短暂闪烁的问题，现在可直接保留原浏览位置`,r23_i7_d:`修复收藏女优较多时展开列表容易卡顿的问题`,r22_i1_d:`筛选新增「日期」分页，支持快捷区间、日历点选单日或日期范围以及按月按年快速跳转`,r22_i2_d:`下载设置新增「标记」选项并置于首位，设为默认后点击下载仅在本地标记为已下载`,r22_i3_d:`个人中心新增「账号等级」与贡献值统计，可通过提交资源、资源反馈与每日签到累积升级`,r21_i1_d:`新增「期待」功能，可添加想等上架的番号，入库后会显示数字提醒并支持跨设备同步`,r21_i2_d:`左侧点「收藏」可一键查看全部收藏女优的作品，右侧按钮单独控制展开或收起`,r21_i3_d:`收藏页支持按添加顺序排序，默认优先展示最近收藏的作品`,r21_i4_d:`主列表与详情页相似区新增「不感兴趣」，设置里可随时清空记录`,r21_i5_d:`存在多个资源的影片点下载前会弹窗供选择，也可勾选不再提醒`,r21_i6_d:`全站「想看」统一更名为「收藏」，与左侧收藏女优保持一致`,r21_i7_d:`隐藏已下载与隐藏收藏设置现在在片单内同样生效，女优页点筛选会保留当前女优条件`,r21_i8_d:`修复移动端短提示框会把番号换行断开的问题`,r21_i9_d:`修复移动端打开筛选弹窗时自动弹出键盘遮挡选项的问题`,r0_i1_d:`邮箱登录与注册，登录后数据会自动保存到云端，换设备也能看到`,r0_i2_d:`设置里可切换外观主题：深色、浅色或跟随系统`,r0_i3_d:`双击「已添加」可取消已下载标识，之后能再次添加`,r0_i4_d:`刷新页面时，左侧收藏女优栏末尾的头像和名字不再变灰闪一下`,r0_i5_d:`在片单详情里点作者，可查看他的全部公开片单`,r1_i1_d:`设置中新增开关，开启后添加下载或设为已下载会自动从想看移除`,r1_i2_d:`想看页批量操作新增「批量移除」，可一键清理并支持撤销`,r1_i3_d:`开启隐藏开关后，搜到已隐藏作品会在顶部折叠提示，点击即可展开`,r1_i4_d:`顶部新增更新日志入口，随时查看版本变化或重温新功能引导`,r1_i5_d:`「隐藏已下载」与「隐藏想看」分开控制，点下载或取消想看不再马上刷新页面`,r1_i6_d:`优化整体打开、搜索与翻页速度，浏览更顺滑`,r1_i7_d:`在想看、片单或详情页点筛选、女优、片商或搜索时，自动清空旧筛选并搜全站`,r2_i1_d:`评分排序新增今日、本周、本月范围，方便快速发现近期高分作品`,r2_i2_d:`支持下拉手势关闭女优栏，优化滚动时顶部栏收起与详情页底部快捷栏`,r2_i3_d:`合并同一女优的不同写法，按女优查看作品更完整`,r3_i1_d:`支持查看同一作品的多个下载链接，按大小与类型自由选择`,r3_i2_d:`支持创建、收藏和分享片单，凭同步码可在多台设备间同步记录`,r3_i3_d:`详情页可直接浏览预览截图，并一键查看更多相似作品`,r3_i4_d:`精简推荐设置与操作弹窗，日常使用更顺手`,feedbackLabel:`建议反馈`,feedbackPlaceholder:`有功能建议或遇到问题？直接写下来告诉我们…`,feedbackSend:`发送`,feedbackSending:`发送中…`,feedbackWait:`{n}s`,feedbackSent:`已收到，感谢你的建议`,feedbackTooLong:`最多 {max} 字`,feedbackErrEmpty:`请输入建议或反馈内容`,feedbackErrJunk:`请输入具体一点的建议内容`,feedbackErrCooldown:`提交太快了，请 {n} 秒后再试`,feedbackErrRate:`提交过于频繁，请稍后再试`,feedbackErrDup:`已收到相同建议，感谢反馈`,feedbackErrBlocked:`当前无法提交反馈`,feedbackErrFull:`反馈队列暂时已满，请稍后再试`}},"zh-TW":{app:{brand:`資源庫`,loadFailed:`載入失敗（HTTP {status}）`,offline:`無法連線伺服器`,checkNetwork:`{msg}，請檢查網路後重試`,retry:`重試`,language:`語言`,close:`關閉`,closeEsc:`關閉（Esc）`,cancel:`取消`,gateFailed:`驗證失敗，請重試`,gateScript:`驗證元件載入失敗，請檢查網路後重試`},header:{actors:`女優`,home:`全部作品`,search:`搜尋番號 / 標題 / 女優 / 片商 / 分類`,suggestLabel:`符合分類`,searchShort:`搜尋`,searchLabel:`搜尋作品`,searchTip:`支援番號、標題、女優、片商、分類；空格分隔多詞（全符合），番號可省橫線（如 ssis573）`,searchClear:`清空搜尋`,slashTip:`按 / 聚焦搜尋`,want:`收藏`,wantCount:`收藏（{n} 部）`,wantOn:`返回全部`,wantOff:`僅看收藏`,lists:`片單`,listsTip:`瀏覽片單廣場、我的片單與收藏`},mob:{navLabel:`主導覽`,navHome:`片庫`,navProfile:`我的`,progressWantTitle:`收藏進度`,progressListTitle:`片單進度`,progressCount:`已下載 {done} / {total} 部`,summaryCatalog:`共 {total} 部`,summaryMatched:`目前 {n} / {total} 部`,summaryDownloaded:`已下 {n}`,summaryWanted:`收藏 {n}`,verifiedRatio:`已核對 {done} / {total} 部`,nextUp:`待下 {n} 部`,allDone:`已全部下載`,guestSignInHint:`登入以同步收藏、片單與額度`,backToProfile:`返回我的`},sort:{group:`排序`,score:`評分`,scoreTitle:`綜合評分`,scoreDesc:`多維度演算法評分排序`,trending:`熱門`,trendingTip:`熱門`,scoreWindowGroup:`評分時間範圍`,scoreWindow_24h:`今日`,scoreWindow_7d:`本週`,scoreWindow_30d:`本月`,scoreDesc_24h:`優先展示近 24 小時入庫高分 · 多維度演算法評分排序`,scoreDesc_7d:`優先展示近 7 天入庫高分 · 多維度演算法評分排序`,scoreDesc_30d:`優先展示近 30 天入庫高分 · 多維度演算法評分排序`,recommend:`推薦`,recommendTip:`個人化推薦`,recommendCurrent:`{by}（已啟用）`,date:`日期`,added:`入庫`,addedTip:`入庫時間`,wantAdded:`加入`,wantAddedTip:`加入收藏的時間`,size:`大小`,code:`番號`,comments:`評論`,commentsTip:`評論數`,manyFew:`多→少`,fewMany:`少→多`,highLow:`高→低`,lowHigh:`低→高`,newOld:`新→舊`,oldNew:`舊→新`,bigSmall:`大→小`,smallBig:`小→大`,za:`Z→A`,az:`A→Z`,by:`依{field}`,current:`{by}（{dir}），再點反序`},status:{group:`確認狀態`,all:`全部`,ok:`已確認`,pending:`待確認`,allTip:`全部作品`,okTip:`Jasna 彙總表已收錄，資訊與連結已核對`,pendingTip:`未收錄於 Jasna 彙總表，資訊或連結待確認`},list:{skip:`跳至作品`,moreTools:`更多操作`,main:`作品`,heading:`作品列表`,loading:`載入中…`,pageFailed:`載入失敗，請重試`,batchFailed:`批次清單載入失敗，請重試`,found:`找到 {n} 部`,result:`<b>{n}</b> / {total} 部`,updated:`更新於 {time}`,updatedTip:`最近新增：{time}`,nyaaOk:`nyaa 同步：{time}（+{n}）`,nyaaFail:`nyaa 同步：{time}（失敗）`,clearActor:`取消女優：{name}`,noResults:`未找到與「<b>{q}</b>」相符的作品`,noneHere:`暫無符合作品`,searchScope:`可搜番號、標題、女優、片商、分類，多詞全符合`,clearSearch:`清除搜尋`,anyActor:`全部女優`,anyStatus:`全部狀態`,searchAll:`搜全部作品`,pager:`作品分頁`,prevPage:`上一頁`,nextPage:`下一頁`,pageOf:`第 {n} 頁`,pageSummary:`第 {page} / {total} 頁`,jumpPage:`跳轉到頁碼`,jumpBtn:`跳轉`,hiddenFolded:`有 <b>{n}</b> 個隱藏項目被摺疊（{scope}）`,hiddenFoldedAll:`搜尋結果中共有 <b>{n}</b> 個隱藏項目被摺疊（{scope}）`,hiddenScopeDownloaded:`已下載`,hiddenScopeWanted:`收藏`,hiddenScopeDismissed:`不感興趣`,hiddenScopeBoth:`已下載 / 收藏`,hiddenShow:`顯示隱藏項目`,hiddenHide:`收起隱藏項目`,hiddenMore:`載入更多隱藏項目（還有 {n} 個）`,hiddenFailed:`隱藏項目載入失敗`},want:{title:`收藏`,stopping:`停止中…`,adding:`批次加入中`,stop:`停止`,progress:`進度`,doneOk:`成功 <b>{n}</b> 部`,doneExisted:`（含存量 {n} 部）`,doneUnknown:`，待確認 <b>{n}</b> 部`,doneFailed:`，失敗 <b>{n}</b> 部`,doneSkipped:`，未送出 {n} 部`,retryFailed:`重試失敗（{n}）`,markAdded:`標為已下載`,resendUnknown:`未收到，重新送出`,gotIt:`知道了`,empty:`收藏列表為空`,hintBefore:`點封面右上角`,hintAfter:`加入收藏`,hoverOnly:`（游標懸停封面顯示）`,browse:`瀏覽全部作品`,removed:`已移出：{code}`,cleared:`已移出 {n} 部`,removeAsk:`移出收藏`,cleanRemovedBtn:`清理 {n} 部已下架`,saveSkippedRemoved:`已自動跳過 {n} 部已下架作品`,filterFavBtn:`僅看想看`,undo:`復原`},resume:{region:`上次瀏覽`,title:`回到上次瀏覽的位置`,backTitle:`回到剛才的位置`,go:`回到這裡`,dismiss:`不用了`,gone:`{code} 不在目前列表`,search:`搜「{q}」`},card:{scoreTip:`綜合分結合人數、入庫時間、狀態、評論熱度與片單收錄（待確認降權）。原始 {raw} 分（{n} 人）`,scoreBuzz:`；{people} 人評論、{likers} 人按讚，+{bonus}`,scoreList:`；{lists} 人加入片單，+{bonus}`,addedAt:`{time}入庫`,feedback:`回報`,feedbackTip:`回報非 LTX 資源`,feedbackOf:`回報 {code}`,subtitle:`字`,subtitleTip:`下載中文字幕（subtitlecat，多為機翻）`,subtitleOf:`下載 {code} 中文字幕`,add:`加入下載`,addShort:`加入`,adding:`加入中…`,added:`已加入`,addedHover:`雙擊取消下載標記`,failed:`失敗 · 重試`,unknown:`待確認`,addedTip:`已加入，雙擊取消已下載標記`,addedDblClickHint:`雙擊「已加入」取消已下載標記`,failedTip:`失敗：{msg}（點擊重試）`,unknownTip:`待確認：{msg}（請先至下載工具核對；雙擊可重送）`,unknownHint:`請先在下載工具確認 {code} 是否已收到；可點擊右側標為已下載，或雙擊按鈕重送`,copyPrompt:`無法自動複製，請手動複製：`,copied:`已複製 {code} 連結`,copiedSingle:`已複製 {code} 連結 · 雙擊可開啟資源視窗`,viewCover:`查看 {code} 封面`,notFound:`暫無資訊`,fetching:`正在抓取中`,noCover:`暫無封面`,wantAdd:`加入收藏`,wantRemove:`移出收藏`,shots:`查看截圖`,shotsOf:`查看 {code} 截圖`,pending:`待確認`,pendingTip:`未收錄於 Jasna 彙總表，待確認`,votes:`{n} 人評價`,score:`評分`,detail:`詳情`,detailTip:`開啟 {site} 詳情`,detailOf:`在 {site} 開啟 {code}`,copy:`複製{label}`,copying:`複製中…`,pendingLink:`待確認：{name}`,quarantined:`核查中`,quarantinedLink:`爭議核查中：{name}`,copyLinks:`複製連結`,copyCode:`複製番號`,copyCodeOf:`複製番號 {code}`,codeCopied:`已複製`,copyActor:`複製女優名`,copyActorOf:`複製女優名 {name}`,makerOf:`篩選片商：{name}`,magnet:`磁力`},comments:{title:`評論`,openOf:`查看 {code} 評論`,countOf:`{n} 則評論`,placeholder:`發表評論…`,send:`發表`,sending:`發表中…`,wait:`{n} 秒`,hint:`Ctrl + Enter 發表`,rules:`友善交流，禁止貼連結`,empty:`尚無評論`,loading:`載入評論中…`,loadFailed:`評論載入失敗`,retry:`重試`,me:`我`,guest:`訪客 {id}`,tooLong:`最多 {n} 字`,sortLabel:`評論排序`,sortHot:`最熱`,sortNew:`最新`,like:`讚`,likeOf:`按讚（{n}）`,likes:`{n} 讚`,dislikeOf:`倒讚（{n}）`,dislikes:`{n} 倒讚`,more:`展開`,less:`收起`,delete:`刪除`,deleteConfirm:`確認刪除？`,deleteCancel:`取消`,deleting:`刪除中…`,deleted:`已刪除評論`,errCooldown:`發言過快，{n} 秒後重試`,errRate:`操作頻繁，請稍後重試`,errPerItem:`該作品今日評論已達上限`,errDup:`請勿重複發表`,errBusy:`評論較多，請稍後重試`,errLinks:`禁止附帶連結；分享請用「提交資源」`,errJunk:`內容過短`,errTooLong:`最多 {max} 字`,errOrigin:`頁面已過期，請重新整理`,errGone:`評論已刪除`,errOwn:`不能替自己按讚`,errForbidden:`只能刪除自己的評論`,errLikeIp:`目前網路按讚已達上限`,pager:`評論分頁`,prev:`上一頁`,next:`下一頁`,pageOf:`第 {n} 頁`},viewer:{cover:`封面`,coverOf:`{code} 封面`,coverAlt:`{code} 封面`,shots:`截圖`,shotsOf:`{code} 截圖`,original:`原圖`,originalTip:`新分頁開啟原圖`,loading:`截圖載入中…`,failed:`截圖載入失敗，試試`,openOriginal:`開啟原圖`},favs:{title:`收藏`,addTip:`收藏 {name}`,removeTip:`取消收藏 {name}`,newTip:`新增 {n} 部`,viewAllTip:`檢視全部已收藏演員的作品`,collapseTip:`摺疊收藏清單`,expandTip:`展開收藏清單`,emptyTip:`暫無收藏演員，點擊演員旁的星標即可收藏`,viewingAll:`正在檢視全部 {n} 位收藏演員的作品`,chip:`收藏演員（{n}）`,clearAll:`離開收藏演員篩選`,filterWantBtn:`僅看收藏女優`,emptyCleared:`已清空收藏演員，返回全部作品`},blacklist:{title:`屏蔽`,addTip:`屏蔽 {name}`,removeTip:`取消屏蔽 {name}`,collapseTip:`摺疊屏蔽清單`,expandTip:`展開屏蔽清單`,confirmTitle:`確認屏蔽該女優嗎？`,confirmDesc:`屏蔽後其單體作品將從主檢視隱藏（多人合演作品不受影響），可隨時於左側「屏蔽」中取消`,confirmWorks:`收錄 {n} 部作品`,confirmBtn:`確認屏蔽`,blockedToast:`已屏蔽 {name}，其作品將不再顯示於主檢視`,unblockedToast:`已取消屏蔽 {name}`},time:{years:`{n} 年前`,months:`{n} 月前`,days:`{n} 天前`,hours:`{n} 小時前`,minutes:`{n} 分鐘前`,seconds:`{n} 秒前`},random:{open:`隨機`,tip:`隨機排序`,again:`再洗一次；選排序恢復`},filter:{open:`篩選`,openTip:`依分類、片商、資源、字幕篩選`,title:`篩選`,genres:`分類`,searchGenres:`搜分類`,clear:`清除篩選`,show:`顯示 {n} 部`,noMatch:`無符合結果`,removeGenre:`取消分類：{name}`,makers:`片商`,searchMakers:`搜片商`,anyMaker:`不限片商`,removeMaker:`取消片商：{name}`,linkType:`資源`,removeType:`取消資源：{name}`,subtitle:`字幕`,hasSubtitle:`有中文字幕`,removeSubtitle:`取消：有中文字幕`,solo:`單體作品`,soloTip:`僅看單個女優參演的作品`,removeSolo:`取消：單體作品`,t98:`98堂`,t98Tip:`僅看 ED2K 包含 98T 關鍵詞的資源`,removeT98:`取消：98堂`,fourK:`4K`,fourKTip:`僅看大於 12GB 的 4K 片源`,removeFourK:`取消：4K`,downloaded:`已下載`,downloadedTip:`僅看已下載的作品`,removeDownloaded:`取消：已下載`,date:`日期`,dateFieldLabel:`日期類型`,dateFieldRelease:`發行日期`,dateFieldAdded:`入庫時間`,removeDate:`取消日期：{range}`,datePresets:`快捷日期`,dateLast7:`近 7 天`,dateLast30:`近 30 天`,dateLast90:`近 90 天`,dateThisMonth:`本月`,dateThisYear:`今年`,dateLastYear:`去年`,dateFrom:`開始日期`,dateTo:`結束日期`,dateClear:`清除日期`,datePrev:`上一頁`,dateNext:`下一頁`,dateToday:`今天`,dateWholeMonth:`選擇整月`,dateWholeYear:`選擇 {year} 全年`,dateHint:`點選一天作為起始日，再點另一天形成範圍；連點同一天篩選單日`,catAll:`全部`,cat_c1:`主題`,cat_c2:`角色`,cat_c3:`服裝`,cat_c4:`體型`,cat_c5:`行為`,cat_c6:`玩法`,cat_c7:`其他`,catSelected:`已選 {n}`},batch:{open:`批次操作`,searchTitle:`搜「{q}」`,openTip:`批次複製或下載 {count} 部作品`,title:`批次操作`,summary:`{count} 部作品 · {n} 個連結`,total:`共 {size}`,unknownMagnet:`含 {n} 個磁力連結（大小未知）`,copyTitle:`複製全部連結`,copyReady:`點擊複製已備好的連結`,copyTapAgain:`連結已備好，請再點一次複製`,clearsWant:`加入成功自動移出收藏；複製後可選移出`,clearsWantManual:`複製後可選移出收藏`,copyDesc:`{n} 個連結，每行一個，可用於任意下載器`,copied:`已複製 {n} 個連結`,addTitle:`全部加入下載`,addDesc:`送出 {count} 部（{size}）`,addSkip:`跳過已加入 {n} 部`,addDone:`已全部加入過`,markTitle:`批次設為已下載`,markDesc:`標記 {count} 部為已下載`,markDone:`已全部標記過`,marked:`已標記 {n} 部為已下載`,markedCleared:`已標記 {n} 部為已下載，並從收藏移除 {cleared} 部`,unmarkTitle:`批次取消已下載標記`,unmarkDesc:`取消 {count} 部的已下載標記`,unmarkNone:`所選作品均未標記已下載`,unmarked:`已取消 {n} 部的已下載標記`,removeWantTitle:`批次移除`,removeWantDesc:`從收藏移除目前 {count} 部作品`,scriptOn:`腳本已啟用，經 {name} 送出`,scriptOff:`未偵測到腳本：複製連結並開啟 115 雲下載貼上`},actors:{title:`女優列表`,close:`關閉女優列表`,collapse:`收起女優欄`,expand:`展開女優欄`,filter:`搜女優`,filterLabel:`篩選女優`,all:`全部`,noMatch:`未找到包含「{q}」的女優`,unknown:`（未知女優）`},submit:{open:`提交資源`,short:`提交`,links:`連結`,placeholder:`每行一條 ed2k 或磁力連結，自動辨識番號並提示異常行`,lines:`{n} 行`,unrecognized:`{n} 行未辨識`,notSubmitted:`未送出`,tooSmall:`{n} 條資源小於 2G`,autoRejected:`已自動拒絕`,submitting:`送出中…`,submit:`提交`,errOffline:`無法連線伺服器，請檢查網路`,errHttp:`請求失敗（HTTP {status}）`,lead:`送出後須審核通過方可入庫`,approved:`{n} 條可信連結已直接入庫`,sent:`已送出 {n} 條，等待審核`,known:`{n} 條已存在或待通過審核`,tooMany:`每次最多 {n} 行`,errRate:`送出過於頻繁，請稍後重試`,errOpenQuota:`待審核提交已達上限，請等待審核後再繼續投稿`,bareMagnetTitle:`純磁力連結請補充對應番號`,codePlaceholder:`番號，如 SSIS-001`,codeInputLabel:`為 {hash} 輸入番號`,errMissingCode:`請為純磁力連結填寫對應番號`,errInvalidCode:`番號格式無效，例如 SSIS-001`,tabSubmit:`提交連結`,tabHistory:`提交紀錄`,viewHistory:`查看提交紀錄`,refresh:`重新整理`,filterAll:`全部`,statusPending:`待審核`,statusApproved:`已通過`,statusAuto:`自動入庫`,statusRejected:`未通過`,statusRemoved:`已下架`,statusQuarantined:`爭議核查中`,withdraw:`撤回`,withdrawConfirm:`確認撤回？`,withdrawn:`已撤回 {code}`,withdrawFailed:`撤回失敗，請稍後重試`,historyEmpty:`暫無提交紀錄`,historyEmptyHint:`送出的資源會顯示在這裡，方便隨時查看審核進度`,historyFilterEmpty:`目前狀態下暫無紀錄`,goSubmit:`前往提交資源`,loadMore:`載入更多`,loading:`載入中…`,retry:`重試`,submittedAt:`提交於 {time}`,reviewedAt:`審核於 {time}`,historyGuestTip:`登入後可跨裝置同步查看全部提交紀錄`},p115:{scriptOn:`已啟用油猴腳本`,scriptOff:`未偵測到油猴腳本`,step1:`安裝 <a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">Tampermonkey</a> 擴充功能`,step2:`點「下載腳本」於油猴擴充頁直接確認安裝（若僅下載了 <code>ltx-115.user.js</code>，拖入擴充頁或複製程式碼新建儲存；Chrome 需在擴充詳情開啟「允許使用者腳本」）`,download:`下載腳本`,copyCode:`複製程式碼`,tip3:`提示「請驗證帳號」時，請先登入 115 或在網頁版雲下載手動加入一次完成驗證`,copiedScript:`已複製，請在 Tampermonkey 新建腳本並貼上儲存`,copyScriptFailed:`複製失敗，請改用「下載腳本」`,noResponse:`腳本未回應，請確認已啟用`,copiedOne:`已複製 {code}（{n} 條），請在 115「雲下載 → 連結任務」貼上`,copiedMany:`已複製 {count} 部（{n} 條），請在 115「雲下載 → 連結任務」貼上`,copyFailed:`複製失敗，請手動複製`,added:`{code} 已加入（{msg}）`,addedRemovedWant:`{msg} · 已移出收藏`,existed:`{code} 為存量資源，已設為已下載（{msg}）`,addFailed:`{code} 失敗：{msg}`,addUnknown:`{code} 待確認：{msg}（請至下載工具核對，未自動重送）`,lateAdded:`已收到 {code} 延遲回執，已更新為已下載`,unmarked:`已取消 {code} 的已下載標記`,allDone:`均已加入過`},dl:{title:`下載設定`,method:`下載方式`,setDefault:`設為預設`,default:`預設`,methodMark:`標記`,noteMark:`僅在本機標記為已下載，不發起下載任務；雙擊「已加入」可取消標記`,statusMark:`僅標記為已下載`,addTipMark:`標記為已下載`,markedOne:`已標記 {code} 為已下載`,note115:`透過目前瀏覽器已登入的 115 帳號離線下載（支援 ed2k / 磁力）`,dir115:`儲存目錄 ID（選填）`,dir115Hint:`開啟 115 資料夾，填網址列 cid= 後的數字`,notePikpak:`透過目前瀏覽器已登入的 PikPak 帳號離線下載（支援磁力 / ed2k）`,pikpakDir:`儲存目錄 ID（選填）`,pikpakDirHint:`留空儲存到預設離線目錄；或貼上 PikPak 資料夾網址 / 末尾目錄 ID`,pikpakTip:`請先在目前瀏覽器開啟並登入 mypikpak.com（停留片刻或重新整理一次）同步登入態；未裝腳本時將複製連結並開啟 PikPak 網頁`,pikpakCopiedOne:`已複製 {code}（{n} 條），請在 PikPak「雲端下載」貼上`,pikpakCopiedMany:`已複製 {count} 部（{n} 條），請在 PikPak「雲端下載」貼上`,noteAria2:`透過 aria2 下載 bt 任務`,noteQbit:`透過 qBittorrent 下載 bt 任務`,noteCd2:`透過 CloudDrive2 離線下載到已掛載雲端`,rpc:`RPC 位址`,secret:`RPC 金鑰（選填）`,dir:`儲存目錄（選填）`,webui:`Web UI 位址`,username:`使用者名稱`,password:`密碼`,category:`分類（選填）`,cd2Url:`服務位址`,cd2Dir:`儲存目錄`,cd2DirHint:`雲端完整路徑，如 /115/雲下載（目錄不存在將自動建立）`,cd2Token:`API 權杖（推薦，選填）`,cd2TokenHint:`須含離線下載權限（自動建目錄/下字幕另須目錄與檔案寫入權限）；留空則用帳號密碼`,cd2Username:`使用者名稱（未填權杖時）`,cd2Password:`密碼（未填權杖時）`,test:`測試連線`,testing:`連線中…`,testOk:`已連線：{msg}`,createDir:`建立目錄`,creatingDir:`建立中…`,askResource:`多資源下載前彈出選擇`,askResourceTip:`影片有多個資源時，點擊下載先彈窗選擇版本`,downloadSubtitle:`同時下載字幕到同級目錄`,downloadSubtitleTip:`影片有中文字幕時，自動將字幕儲存到下載同級目錄（支援 115 / PikPak / aria2 / CloudDrive2）`,localOnly:`設定僅儲存在本機瀏覽器`,disclaimer:`下載由個人 115 或自建客戶端執行，本站不儲存、不傳輸任何檔案；請遵守當地法規，風險自負`,lead:`受瀏覽器跨網域限制，須由油猴腳本本機轉發，連結不經第三方`,step3:`登入 115.com 後重新整理本頁，上方顯示「已啟用油猴腳本」即設定完成`,step3Pikpak:`在目前瀏覽器開啟並登入 mypikpak.com（或 mypikpak.net）重新整理一次同步登入態，再重新整理本頁顯示「已啟用油猴腳本」即設定完成`,tip1:`首次送出若彈出跨網域授權，請選「總是允許」`,statusOld:`腳本版本過舊，請更新至最新版以支援完整下載功能`,needScript:`{name} 須安裝新版油猴腳本`,openSettings:`開啟設定`,addTip:`加入 {name}`,chooseFirst:`請先設定下載方式`,notChosen:`未設定下載方式`,guide:`選擇一種下載方式，之後即可直接「加入下載」`,guideDone:`已儲存，關閉後可重新點擊「加入下載」`},prefs:{title:`設定`,groupBrowse:`瀏覽`,groupCard:`卡片顯示`,subCover:`封面`,subMeta:`資訊`,subFilter:`過濾與聯動`,groupManage:`下載與資料`,cleanNames:`精簡檔名`,cleanNamesTip:`僅保留番號與副檔名`,removeWantedOnDownload:`下載後移除`,removeWantedOnDownloadTip:`下載或設為已下載後自動移出收藏`,originalTitle:`原始標題`,originalTitleTip:`顯示日文原標題`,showAdded:`入庫時間`,showAddedTip:`卡片顯示入庫時間`,hideDownloaded:`隱藏下載`,hideDownloadedTip:`列表中隱藏已下載作品（下次重新整理時隱藏）`,hideWanted:`隱藏收藏`,hideWantedTip:`列表中隱藏收藏作品，收藏頁保留（下次重新整理時隱藏）`,dmmCover:`DMM 封面`,dmmCoverTip:`始終強制優先使用 DMM 封面`,cleanCover:`純淨封面`,cleanCoverTip:`滑鼠未移至封面時隱藏番號、標記與操作按鈕（評分保持顯示）`,showDetail:`詳情連結`,showDetailTip:`顯示 JavDB / JavBus / AVBase 入口`,showSubtitle:`字幕標誌`,showSubtitleTip:`有中字時顯示「字」角標，點擊下載`,browseMode:`翻頁方式`,browseModeTip:`瀑布流連續載入，分頁逐頁瀏覽`,browseWaterfall:`瀑布流`,browsePagination:`分頁`,coverMode:`卡片封面`,coverModeTip:`主檢視封面依直圖或橫圖顯示`,coverPortrait:`直圖`,coverLandscape:`橫圖`,theme:`外觀主題`,themeDark:`深色`,themeLight:`淺色`,themeSystem:`跟隨系統`,themeSystemShort:`系統`},profile:{title:`個人中心`,blockedBadge:`已封鎖`,blockedNoticeTitle:`目前帳號已被封鎖`,blockedNoticeDesc:`該帳號因違規操作已被限制提交、回饋、評論、片單、按讚及帳號資料修改等功能。`,dataTitle:`目前資料`,statWant:`收藏影片`,statAdded:`已下載`,statFav:`收藏演員`,statMyLists:`我的片單`,statSavedLists:`收藏片單`,contribTitle:`貢獻值`,contribScore:`貢獻值`,contribSubmissions:`提交資源`,contribFeedback:`資源回饋`,contribApproved:`通過 {n}`,contribAccepted:`採納 {n}`,contribRule:`提交 +{sub} · 回饋 +{fb}`,level_lv1:`新手`,level_lv2:`探索者`,level_lv3:`協作者`,level_lv4:`資深者`,level_lv5:`守護者`,level_lv6:`傳奇`,levelRemain:`再得 {n} 升 Lv.{next}`,levelMax:`已達最高等級`,levelNextTip:`Lv.{level} {name} · 目前 {score} / {next}（再得 {remaining} 升級）`,levelMaxTip:`Lv.6 傳奇 · 目前 {score}（已達最高等級）`,levelRulesTitle:`規則`,accountLevel:`帳號等級`,levelColLevel:`等級`,levelColName:`稱號`,levelColScore:`所需貢獻值`,levelEarnTitle:`獲取方式`,levelEarnSubDesc:`審核通過或自動入庫後計分`,levelEarnFbDesc:`審核採納有效回饋後計分`,levelTableTitle:`等級`,contribCheckin:`每日簽到`,contribDownloads:`投稿被下載`,contribDownloadPts:`下載 +{n}`,contribPublicList:`公開片單`,contribComment:`優質評論`,contribAccount:`完善帳號`,checkinBtn:`簽到`,checkinTodoTip:`今日未簽到，點擊前往簽到`,checkedInToday:`已簽到`,checkinDoneToast:`簽到成功，貢獻值 +{n}`,checkinAlreadyToast:`今日已簽到`,checkinFailed:`簽到失敗，請重試`,levelEarnListDesc:`滿 10 部 · 最多 15 個（每日 2 個）· 有效讚 +0.5`,levelEarnCommentDesc:`滿 15 字不重複 · 每日 5 則 · 有效讚 +0.5`,levelEarnCheckinDesc:`每天 1 次 · 連簽 7 天 +5 · 30 天 +20`,levelEarnAccountDesc:`綁定信箱 +3 · 設定暱稱 +3`,levelEarnDownloadDesc:`每日凌晨結算 · 日上限 +20 · 月上限 +600`,levelEarnDownloadPts:`≤+20/日`,levelRulesMore:`計分上限與說明`,levelRulesDetailDownload:`入庫資源依累計有效獨立下載階梯計分（前 10 次 ×0.5、11–50 次 ×0.25、51 次起 ×0.1，單資源上限 50），每人每日上限 +20、每月上限 +600`,levelRulesDetail2:`優質評論同作品計 1 次、同正文不重複計分、每日最多 5 則`,levelRulesDetail3:`綁定信箱與設定暱稱每帳號各計 1 次`,levelRulesDetail4:`未通過、被駁回，或內容刪除、隱藏、取消按讚時，對應分數自動扣回`,defaultUser:`使用者 {id}`,guestName:`訪客`,editName:`修改暱稱`,namePlaceholder:`輸入使用者暱稱`,saveName:`儲存`,nameSavedToast:`已更新使用者暱稱`,errNameInvalid:`暱稱最多 24 個字且不能包含連結`,errNameTaken:`此暱稱已被使用，請換一個`,revokeOthersConfirm:`將登出其他 {n} 台裝置，確認繼續？`,showAllDevices:`展開全部 {n} 台裝置`,collapseDevices:`收合裝置列表`},auth:{entryTip:`登入 / 註冊`,modeSwitch:`切換登入、註冊或恢復碼`,loginTab:`登入`,registerTab:`註冊`,recoverTab:`恢復碼`,emailLabel:`電子信箱`,emailHint:`僅支援主流信箱`,emailPlaceholder:`name@example.com`,passwordLabel:`密碼`,passwordHint:`至少 8 位字元`,passwordPlaceholderLogin:`輸入密碼`,passwordPlaceholderRegister:`設定 8 位以上密碼`,confirmPasswordLabel:`確認密碼`,confirmPasswordPlaceholder:`再次輸入密碼`,showPassword:`顯示密碼`,hidePassword:`隱藏密碼`,recoverLabel:`恢復碼`,recoverPlaceholder:`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX`,recoverHint:`使用恢復碼，自動合併本機或雲端資料`,loginBtn:`登入`,loggingIn:`登入中…`,registerBtn:`註冊`,registering:`註冊中…`,recoverBtn:`使用`,recovering:`還原中…`,loginSuccessToast:`已登入`,registerSuccessToast:`註冊成功`,recoverSuccessToast:`已還原並合併資料`,bindEmailBtn:`綁定信箱`,bindEmailSubmit:`確認綁定`,bindingEmail:`綁定中…`,bindEmailSuccessToast:`已綁定信箱，之後可用信箱登入`,changePwdBtn:`修改密碼`,currentPasswordLabel:`目前密碼`,currentPasswordPlaceholder:`輸入目前密碼`,newPasswordLabel:`新密碼`,confirmNewPasswordLabel:`確認新密碼`,changePwdRevokeOthers:`同時登出其他裝置`,changePwdSubmit:`儲存新密碼`,changingPwd:`儲存中…`,changePwdSuccessToast:`密碼已修改`,changePwdSuccessRevokedToast:`密碼已修改，其他裝置已登出`,errCurrentPasswordRequired:`請輸入目前密碼`,errCurrentPasswordInvalid:`目前密碼不正確`,errPasswordSame:`新密碼不可與目前密碼相同`,errNoEmailBound:`請先綁定信箱後再修改密碼`,forgotPasswordBtn:`忘記密碼？`,resetPwdTitle:`用恢復碼重設密碼`,resetPwdHint:`輸入帳號已儲存的恢復碼，驗證後可直接重設密碼並使所有已登入裝置登出`,resetPwdSubmit:`重設密碼`,resettingPwd:`重設中…`,resetPwdSuccessToast:`密碼已重設，請使用新密碼登入`,backToLogin:`返回登入`,goLogin:`去登入`,errEmailInvalid:`請輸入有效的電子信箱`,errEmailDomain:`暫不支援此信箱，請使用主流信箱`,errEmailPlus:`註冊信箱不支援包含 + 號別名`,errEmailTaken:`此信箱已註冊，請直接登入`,errEmailAlreadyBound:`目前帳號已綁定信箱`,errPasswordEmpty:`請輸入密碼`,errPasswordLength:`密碼須為 8 至 128 位字元`,errPasswordMismatch:`兩次輸入的密碼不一致`,errInvalidCredentials:`信箱或密碼錯誤`,errSyncCodeInvalid:`恢復碼格式無效或不存在，請檢查後重試`,errCaptchaRequired:`請先完成人機驗證`,errCaptchaFailed:`人機驗證未通過，請重試`,errCaptchaScript:`人機驗證載入失敗，請檢查網路後重試`,errCaptchaDown:`驗證服務暫時無法使用，請稍後重試`},config:{menuTitle:`匯入 / 匯出設定`,menuTip:`本機 JSON 設定備份與還原`,title:`匯入 / 匯出設定`,lead:`上傳從舊站匯出的 JSON 設定檔，或直接貼上設定 JSON 內容以還原本地紀錄與偏好設定`,importSection:`匯入設定`,fileBtn:`選擇 .json 檔案`,filePicked:`已載入：{name}`,pasteLabel:`設定 JSON 內容`,pastePlaceholder:`貼上匯出的設定 JSON（格式 {"app":"jasna-ltx",...}）`,modeLabel:`匯入方式`,modeMerge:`合併保留（建議）`,modeMergeDesc:`保留目前已有「收藏」「已加入」「收藏演員」，追加匯入內容並套用設定`,modeReplace:`完全覆蓋`,modeReplaceDesc:`清空目前本地紀錄，完全依匯入設定檔還原（未含項恢復預設）`,previewTitle:`解析結果預覽`,previewFrom:`來源：{source}`,previewTime:`匯出時間：{time}`,sourceOrigin:`舊站遷移頁`,sourceCurrent:`本地備份`,previewEmpty:`未偵測到可匯入的設定項`,importBtn:`確認匯入`,importedToast:`設定已匯入：{summary}`,clearBtn:`清空`,exportSection:`目前設定備份`,exportDesc:`將目前瀏覽器的偏好、收藏、已加入、收藏演員與下載設定匯出為 JSON 檔案，便於備份或跨裝置遷移`,exportBtn:`匯出設定 (.json)`,copyBtn:`複製設定 JSON`,copiedBtn:`已複製`,exportedToast:`已匯出設定檔`,copiedToast:`已複製設定 JSON`,partWant:`{n} 項收藏`,partAdded:`{n} 項已加入`,partFav:`{n} 位收藏演員`,partSavedLists:`{n} 個收藏片單`,partOwnedLists:`{n} 個片單編輯金鑰`,partFavSeen:`演員已讀進度`,partFavOpen:`收藏分組狀態`,partPrefs:`介面偏好`,partDownload:`下載設定`,partSort:`排序方式`,partResume:`上次瀏覽位置`,partLang:`語言 ({lang})`,listSep:`、`,errEmpty:`請先選擇設定檔或貼上 JSON 內容`,errTooLarge:`設定內容過大，請確認檔案不超過 2 MB`,errInvalidJson:`JSON 格式無效，請檢查內容是否完整`,errInvalidFormat:`不是有效的 Jasna-LTX 設定檔`,errUnsupportedVersion:`不支援的設定檔版本`,errEmptyData:`設定檔中未包含可匯入的設定項`,errReadFile:`讀取檔案失敗，請重試`},feedback:{send:`送出回報`,sending:`送出中…`,reported:`已回報`,sent:`已送出回報，待審核`,errGone:`作品或連結已移除，請重新整理`,errDup:`已回報過該作品`,evTitle:`回報`,evLead:`請選擇遇到的問題類型`,evNote:`情況說明`,evTagNotLtx:`非 LTX`,evTagDeadLink:`連結失效`,evTag115:`115 無法下載`,evTagThunder:`迅雷無法下載`,evTagBt:`BT 無法下載`,evTagInfoError:`影片資訊錯誤`,evTagOther:`其他錯誤`,evSelectLinks:`涉及的資源（至少選 1 個）`},resources:{title:`選擇資源`,pickDownloadTitle:`選擇要下載的資源`,pickDownloadHint:`該影片包含多個資源，請選擇要下載的版本`,dontAskAgain:`下次不再提醒（直接下載預設資源）`,count:`共 {n} 個資源`,openTip:`共 {n} 個資源，點擊查看並選擇`,openOf:`選擇 {code} 的資源（共 {n} 個）`,defaultBadge:`預設`,unknownSize:`大小未知`,copy:`複製`,copying:`複製中…`,copied:`已複製`,add:`下載`,adding:`加入中…`},quota:{guestTier:`訪客`,viewRules:`查看規則`,kindFavActors:`收藏女優`,kindBlockActors:`封鎖女優`,kindExpect:`期待作品`,capReached:`{tier} {kind}上限為 {limit} 筆`,upgradeCap:`，升至 {nextTier} 可擴容至 {nextLimit}`,dailyReached:`{tier} 今日下載已達上限（{limit} 部）`,dailyReachedShort:`今日下載額度已用完`,accessRestricted:`目前操作暫時無法使用，你仍可瀏覽與管理收藏`,accessRestrictedWithTime:`目前操作暫時無法使用，預計 {m} 分鐘後恢復。你仍可瀏覽與管理收藏`,dailyInsufficient:`{tier} 今日剩餘額度不足（剩 {remaining}/{limit}，本次需 {requested} 部）`,upgradeDaily:`，升至 {nextTier} 可達 {nextLimit} 部/日`,upgradeDailyUnlimited:`，升至 {nextTier} 可不限`,importExceeded:`匯入的{kind}共 {count} 筆，超出目前上限（{limit} 筆）`,colDaily:`每日下載`,colActorCap:`收藏女優容量`,colExpect:`期待`,unlimited:`不限`,dailyQuotaLabel:`今日下載額度`,resetInDH:`{d} 天 {h} 小時後重置`,resetInD:`{d} 天後重置`,resetInHM:`{h} 小時 {m} 分鐘後重置`,resetInH:`{h} 小時後重置`,resetInM:`{m} 分鐘後重置`,resetSoon:`不到 1 分鐘後重置`,monthlyBonusLabel:`本月額外額度`,monthlyBonusDesc:`複製的資源若後續回報下架自動補償 +1，每日額度用完後優先使用，月末歸零`,monthlyBonusRule:`已複製/下載的資源若後續經回報審核下架，系統將為對應帳號自動補充本月額外固定額度 +1 次（月末歸零），每日額度用完後自動優先使用`,monthlyBonusAvail:`可用 {n}`},expect:{title:`期待`,btnTip:`新增期待上架的番號`,btnWaitingTip:`期待清單（{n} 部等待入庫）`,btnArrivedTip:`有 {n} 部期待的影片已入庫`,btnArrivedLabel:`期待（{n} 部已入庫）`,arrivedBadge:`{n} 已入庫`,placeholder:`輸入番號，如 SSIS-001（支援空格/逗號批次）`,inputLabel:`新增期待番號`,add:`新增`,checking:`正在檢查入庫狀態…`,summaryArrived:`已入庫 {arrived} / 共 {total} 部`,summaryWaiting:`共 {n} 部等待入庫`,clearArrived:`清理已入庫`,editInputLabel:`修改期待番號`,save:`儲存`,arrived:`已入庫`,waiting:`等待中`,view:`查看`,viewMovie:`查看影片詳情`,edit:`編輯`,editOf:`編輯 {code}`,remove:`取消期待`,removeOf:`取消期待 {code}`,emptyTitle:`還沒有期待的番號`,emptyDesc:`新增想等上架的番號，影片入庫後會在這裡與右上角圖示顯示提醒`,errInvalid:`請輸入有效的番號格式（如 SSIS-001）`,errDup:`{code} 已在期待清單中`,errMax:`最多新增 {n} 個期待番號`,errPartialInvalid:`已新增有效番號，略過 {n} 個無效格式`,removedToast:`已取消期待：{code}`,clearedArrivedToast:`已清理 {n} 部已入庫的期待影片`,quickAdd:`加入期待`,quickAddedToast:`已加入期待：{code}`,inListView:`已在「期待」中 · 查看`},gate:{title:`免責聲明`,lead:`本站含成人內容，僅限年滿 18 週歲者造訪`,i1:`未滿 18 歲或當地法律禁止造訪者，請立即離開`,i2:`本站不儲存任何影片檔案，作品資訊、截圖與連結均整理自公開網路，僅作索引`,i3:`版權歸原作者及版權方所有，僅供學習交流，嚴禁商用；請支持正版`,i4:`使用本站連結及腳本的一切風險與後果由使用者自行承擔`,i5:`若侵犯您的合法權益，經核實後將第一時間刪除`,agree:`已滿 18 歲，同意進入`,leave:`離開`},lists:{title:`片單`,newList:`新建`,saveFromWant:`轉存收藏 ({n})`,tabPublic:`廣場`,tabMine:`我的`,tabSaved:`收藏`,searchPlaceholder:`搜尋片單…`,sortHot:`最熱`,sortNew:`最新`,sortItems:`最多`,publicBadge:`公開`,unlistedBadge:`僅連結`,itemCount:`{n} 部`,open:`打開`,share:`分享`,sharedCopied:`已複製`,saveBookmark:`收藏`,savedBookmark:`已收藏`,edit:`編輯`,delete:`刪除`,deleteConfirm:`確認刪除`,deleted:`已刪除`,exitList:`返回`,orderBtn:`預設序`,orderTip:`依加入順序瀏覽，點擊反轉`,like:`讚`,batch:`批次`,addCardTip:`加入片單`,removeCardTip:`從目前片單移除`,removeCardOf:`從目前片單移除 {code}`,pickerTitle:`加入片單`,pickerTitleMany:`加入片單（{n} 部）`,pickerNewName:`新建片單名稱`,pickerCreateBtn:`建立`,pickerAdded:`已加入「{name}」`,pickerAddedMany:`已將 {n} 部加入「{name}」`,pickerRemoved:`已移出「{name}」`,pickerRemovedMany:`已從「{name}」移出 {n} 部`,pickerPartial:`已含 {in}/{total}`,pickerEmpty:`暫無片單`,editorCreateTitle:`新建片單`,editorEditTitle:`編輯片單`,editorFromWantTitle:`轉存收藏`,fieldTitle:`名稱`,fieldTitlePh:`輸入片單名稱`,fieldDesc:`簡介`,fieldDescPh:`簡介（選填）`,fieldVisibility:`可見性`,visUnlisted:`僅連結可見`,visPublic:`公開`,fieldItems:`作品（{n}）`,notePh:`推薦語（選填）`,moveUp:`上移`,moveDown:`下移`,removeItem:`移除`,saveBtn:`儲存`,createBtn:`建立`,saving:`儲存中…`,createdToast:`已建立`,savedToast:`已儲存`,emptyPublic:`暫無公開片單`,emptyMine:`暫無片單`,emptySaved:`暫無收藏`,goPlaza:`去廣場`,authorAllTip:`查看作者的全部公開片單`,authorFilterLabel:`的公開片單 · {n} 個`,authorFilterClear:`取消作者篩選`,loadMore:`更多`,notFoundTitle:`片單不存在或已刪除`,backAll:`返回首頁`,emptyItemsInList:`片單為空`,loadFailed:`載入失敗`,opFailed:`操作失敗`,titleTooShort:`名稱至少 {min} 個字`,errCooldown:`操作太快，請稍後再試`,errRate:`操作過於頻繁，請稍後重試`,errMaxLists:`最多可建立 {max} 個片單`,errTooManyItems:`單個片單最多收錄 {max} 部作品`,errBlocked:`目前帳號已被限制此操作`,errBusy:`目前請求人數過多，請稍後重試`,errLinks:`不能包含連結`,errTitleShort:`名稱至少 {min} 個字`,errTitleLong:`名稱最多 {max} 個字`,errTitleInvalid:`名稱須包含有效文字或數字`,errDescLong:`簡介最多 {max} 個字`,errNoteLong:`推薦語最多 {max} 個字`,errNotFound:`片單不存在或已刪除`,errForbidden:`只有片單建立者才能編輯`,errOwn:`不能對自己的片單按讚`,errLikeIp:`目前網路對此片單按讚已達上限`,errCode:`作品不存在或已下架`,errNotInList:`該作品尚未加入此片單`,errOrigin:`請從本站網頁上操作`,errVerify:`需要重新完成安全驗證`,errConflict:`片單已在其他裝置更新，請重新整理後重試`,errClient:`用戶端識別無效，請重新整理頁面後重試`},sync:{recoveryTitle:`恢復碼`,recoveryAccountLabel:`恢復碼帳號`,codeStatusEnabled:`已啟用`,codeStatusNone:`未產生`,codeOneTimeWarn:`恢復碼僅顯示這一次，請立即複製並妥善保存`,copyCodeBtn:`複製`,copiedCodeToast:`恢復碼已複製`,generateCodeBtn:`產生恢復碼`,generatingCode:`產生中…`,rotateCodeBtn:`重新產生`,codeGeneratedToast:`已產生恢復碼，請妥善保存`,codeRotatedToast:`恢復碼已更新，原恢復碼已失效`,rotateConfirmDesc:`重新產生後原恢復碼將立即失效，僅新恢復碼有效`,rotateRevokeOthers:`同時讓其他裝置下線`,rotateConfirmBtn:`確認重新產生`,mergeByCodeBtn:`恢復資料`,mergeByCodeDesc:`輸入其他恢復碼，將其雲端資料與目前雲端及本機資料合併（原恢復碼保留可用）`,mergeConfirmBtn:`合併資料`,mergingCode:`合併中…`,mergedCodeToast:`已合併恢復碼資料至目前帳號與本機`,mergedSameCodeToast:`已同步目前帳號資料`,devicesTitle:`已登入裝置`,deviceCurrent:`目前裝置`,deviceUnknown:`未知裝置`,deviceLastActive:`最近活躍：{time}`,revokeOneBtn:`下線`,revokeOthersBtn:`踢掉其他裝置`,revokedOneToast:`已使該裝置下線`,revokedOthersToast:`已下線其他 {n} 台裝置`,logoutBtn:`登出`,logoutConfirmBtn:`確認登出`,logoutConfirmDesc:`登出後將清空本機帳號紀錄以保護共用裝置隱私，重新登入可從雲端復原`,logoutUnsyncedWarn:`目前有 {n} 筆未同步變更，強制登出將捨棄未同步內容`,logoutForceBtn:`仍要登出並清空`,loggedOutToast:`已登出帳號`,logoutFailed:`無法確認登出，請檢查網路後重試`,guestMergeTitle:`發現本機訪客資料`,guestMergeDesc:`登入前偵測到本機有 {n} 筆未歸屬訪客紀錄，是否合併至目前帳號？`,guestMergeBtn:`合併至目前帳號`,guestMergeMerging:`合併中…`,guestMergeDiscardBtn:`捨棄訪客資料`,guestMergeDoneToast:`已將本機訪客資料合併至目前帳號`,guestMergeDiscardedToast:`已捨棄本機訪客資料，僅保留目前帳號雲端資料`,errRate:`嘗試過於頻繁，請稍後再試`,errRateWait:`嘗試過於頻繁，請 {n} 秒後再試`,errBlocked:`目前帳號已被限制，無法執行此操作`,errAuthExpired:`登入狀態已失效，請重新登入`,capacityError:`合併後單類會超過 50,000 筆，請先減少項目再重試，原資料已保留。`,errGeneric:`操作失敗，請稍後重試`},select:{open:`多選`,tip:`多選作品進行批次操作（按住 Shift 可連選）`,done:`退出多選`,count:`已選 <b>{n}</b> 部`,selectPage:`全選本頁`,unselectPage:`取消本頁`,clear:`清空`,download:`下載`,copy:`複製連結`,mark:`設為已下載`,unmark:`取消已下載`,wantAdd:`加入收藏`,wantRemove:`移出收藏`,wantAdded:`已將 {n} 部加入收藏`,list:`加入片單`,removeFromList:`移出片單`,removingFromList:`移出中…`,noLinks:`所選作品暫無可用連結`,cardSelect:`選擇 {code}`,cardSelected:`取消選擇 {code}`},recommend:{barPersonalized:`依你的偏好推薦`,barColdStart:`目前為全站精選兜底，多收藏女優或收藏影片後推薦更精準`,barQuickPicked:`已依所選 {n} 個偏好題材推薦`,signalSummary:`已下載 {added} · 收藏 {want} · 關注女優 {fav} · 片單 {lists}`,refresh:`換一批`,includeWanted:`包含收藏`,includeWantedTip:`開啟後，個人化推薦中也會顯示已加入「收藏」的作品`,managePrefs:`推薦偏好`,coldGuideText:`尚未累積足夠偏好，挑選幾個喜歡的題材立即產生專屬推薦：`,coldGuideClose:`不再提示`,styleTitle:`推薦風格`,styleDefaultBadge:`預設`,style_familiar:`偏愛熟悉`,styleDesc_familiar:`多看看收藏演員的作品`,style_balanced:`均衡推薦`,styleDesc_balanced:`兼顧收藏演員和其他合口味的影片`,style_explore:`探索更多`,styleDesc_explore:`多發現未收藏演員的作品`,style_new_only:`只看新面孔`,styleDesc_new_only:`排除所有已收藏演員參演的作品，僅顯示演員資訊明確的影片`,styleFallbackNote:`前三檔在篩選後片源不足時，收藏演員作品可能超過常態比例；「只看新面孔」始終嚴格排除。`,scopedViewNotice:`目前依所選範圍顯示`,scopedViewHint:`退出目前檢視後將自動恢復所選推薦風格`,strictUnsupportedToast:`目前服務暫不支援「只看新面孔」，請稍後重試或切換其他風格`,strictEmptyTitle:`「只看新面孔」下暫無符合條件的影片`,strictEmptySub:`可以修改推薦風格或清除篩選條件，系統不會自動切回其他風格`,changeStyleBtn:`修改推薦風格`,reasonFavActor:`你收藏的演員出演 · {actor}`,reasonFavActorGeneric:`你收藏的演員出演`,reasonActor:`偏好紀錄中的演員：{actor}`,reasonPreferredGenre:`符合你選擇的「{genres}」`,reasonGenre:`符合你偏好的「{genres}」`,reasonInferredGenre:`你收藏的演員常演這類題材`,reasonInferredMaker:`收藏演員常合作片商：{maker}`,reasonInferredDirector:`收藏演員常合作導演：{director}`,reasonGenreTag:`「{genres}」`,reasonMaker:`符合你偏好的片商：{maker}`,reasonDirector:`符合你偏好的導演：{director}`,reasonSimilarWant:`與你收藏的影片{dims}相似`,reasonSimilarAdded:`與你已下載的影片{dims}相似`,reasonSimilarList:`與你片單中的影片{dims}相似`,simDim_genre:`題材`,simDim_maker:`片商`,simDim_director:`導演`,simDimSep:`、`,reasonRecentHot:`近期熱門新作`,reasonRecentQuality:`近期高分新作`,reasonCurated:`全站精選`,reasonSurprise:`試試相近題材的新演員`,reasonSurpriseNew:`發現未收藏演員的高分作品`,reasonExplore:`高分發現`,reasonCold:`全站精選`,reasonSimilar:`相似：{dims}`,dimActor:`同女優`,dimGenre:`題材相近`,dimMaker:`同片商`,dimDirector:`同導演`,dismiss:`不感興趣`,dismissOf:`對 {code} 不感興趣`,dismissConfirmTitle:`確認標記為不感興趣？`,dismissConfirmBtn:`確認`,dismissedToast:`已標記為不感興趣（{code}）`,dismissedLabel:`已標記不感興趣`,undismissOf:`取消對 {code} 的不感興趣標記`,undismissedToast:`已取消不感興趣（{code}）`,similar:`相似影片`,similarOf:`查看 {code} 的相似影片`,similarTitle:`與 {code} 相似的影片`,similarChip:`相似：{code}`,clearSimilar:`退出相似影片`,clearSimilarOf:`清除與 {code} 相似的篩選`,similarEmpty:`暫無高相似度的未下載影片`,emptyTitle:`目前篩選下已無未看推薦`,emptySub:`可以開啟「包含收藏」、調整推薦偏好或放寬篩選條件`,profileTitle:`推薦偏好`,profileEmpty:`暫無足夠偏好訊號，切換至「推薦」或收藏女優/影片後將自動產生畫像`,profileTryBtn:`去看看個人化推薦`,topGenres:`偏好題材`,topActors:`偏好女優`,topMakers:`偏好片商`,blockedGenres:`屏蔽題材`,blockedActors:`屏蔽女優`,addBlockedGenre:`搜尋並屏蔽題材…`,addBlockedActor:`搜尋並屏蔽女優…`,removeBlock:`取消屏蔽 {name}`,noBlocked:`暫無屏蔽項`,dismissedCount:`已標記不感興趣 {n} 部`,clearDismissed:`清空不感興趣記錄`,viewDismissed:`查看列表`,dismissedListTitle:`不感興趣列表`,dismissedListHint:`以下作品已在瀏覽與推薦中隱藏，點擊「恢復顯示」可單獨找回`,dismissedSearchPlaceholder:`搜尋番號、片名或女優…`,dismissedListEmpty:`目前沒有隱藏的作品`,dismissedUnavailable:`該作品已下架或暫不可用`,restoreBtn:`恢復顯示`,dismissedCleared:`已清空全部不感興趣作品`,clearDismissedConfirm:`確定清空全部 {n} 條不感興趣記錄嗎？這些作品將重新參與推薦。`,clearedDismissedToast:`已清空不感興趣記錄`},trending:{title:`熱門`,desc:`依社群近期互動熱度排序`,windowGroup:`熱度時間範圍`,window_24h:`今日`,window_7d:`本週`,window_30d:`本月`,statusLive_24h:`依近 24 小時社群熱度 · 更新於 {time}`,statusLive_7d:`依近 7 天社群熱度 · 更新於 {time}`,statusLive_30d:`依近 30 天社群熱度 · 更新於 {time}`,statusLiveNoTime_24h:`依近 24 小時社群熱度`,statusLiveNoTime_7d:`依近 7 天社群熱度`,statusLiveNoTime_30d:`依近 30 天社群熱度`,statusMixed_24h:`近 24 小時資料較稀疏，已融合更長週期熱度補位 · 更新於 {time}`,statusMixed_7d:`近 7 天資料較稀疏，已融合本月熱度補位 · 更新於 {time}`,statusMixed_30d:`近 30 天資料較稀疏，已融合全站精選補位 · 更新於 {time}`,statusFallback:`近期熱門與全站精選`,rankAria:`全站{window}熱門第 {n} 名`,badgeRising:`熱度飆升`,badgeRisingHeat:`今日 {n} 人關注 · 飆升`,badgeDownloads:`近期高頻下載`,badgeDownloadsHeat:`{n} 人近期取得`,badgeDiscussed:`近期熱議`,badgeDiscussedHeat:`{n} 人參與討論`,badgeListed:`片單高頻收錄`,badgeHot:`近期熱門`,badgeHot24hHeat:`近 24 小時 {n} 人關注`,badgeHot7dHeat:`本週 {n} 人關注`,badgeHot30dHeat:`本月 {n} 人關注`,badgeFallback:`全站精選補位`,badgeTip:`熱門（{window}）：{label}`,emptyTitle:`目前篩選下暫無熱門作品`,emptySub:`可以切換時間範圍、關閉「隱藏已下載/收藏」或清除篩選條件`,showOwned:`顯示隱藏項目`},detail:{back:`返回`,breadcrumb:`影片詳情導覽`,home:`資源庫`,pageTitle:`影片詳情`,openOf:`查看 {code} 詳情`,share:`分享`,shareCopied:`已複製詳情頁連結`,zoomCover:`放大封面`,actors:`演員`,director:`導演`,directorOf:`搜尋導演「{name}」`,maker:`片商`,date:`發行日期`,added:`入庫時間`,genres:`題材分類`,genreOf:`按題材「{name}」篩選`,resource:`資源連結`,noLink:`暫無可用下載連結`,downloadSubtitle:`下載字幕`,externalPage:`{site} 頁面`,shotsTitle:`預覽截圖`,shotsFullscreen:`全螢幕查看`,shotsExpand:`點擊查看全部截圖`,shotsFullSheet:`完整長圖`,shotsShowAll:`展開全部 {n} 張`,shotsShowLess:`收合部分截圖`,shotsFrameOf:`第 {i} / {n} 張預覽圖`,addComment:`發表新評論`,commentsJump:`{n} 則評論`,listsCount:`收錄於 {n} 個片單`,listsTitle:`收錄此片的片單`,similarTitle:`相似影片`,similarAll:`查看全部相似`,notFoundTitle:`找不到番號 {code}`,notFoundDesc:`該作品尚未收錄或連結已失效，可以返回資源庫繼續檢索。`,loadFailed:`影片詳情載入失敗`,seoLoadingDesc:`查看 {code} 的封面、演員、題材分類、預覽截圖、評論與資源連結。`},guide:{badge:`新功能`,skip:`略過`,prev:`上一步`,next:`下一步`,done:`知道了`,stepsLabel:`引導步驟`,stepOf:`第 {i} / {n} 步`,stepPrefsTitle:`卡片顯示多了新開關`,stepPrefsDesc:`已下載與收藏可分開隱藏，點完不會立刻跳走；還能開啟「下載後移除收藏」。`,stepSearchTitle:`藏起來的作品也能搜到`,stepSearchDesc:`搜到已隱藏的作品時，頂部會摺起來提醒，點一下就能展開看。`,stepWantTitle:`收藏頁更好整理了`,stepWantDesc:`取消收藏不會馬上重新整理頁面；點「批次操作」還能一鍵批次移除。`,stepFilterTitle:`切換篩選更省心`,stepFilterDesc:`在收藏、片單或詳情頁點篩選、女優或搜尋，會自動清空舊篩選，直接搜全站。`,stepAccountTitle:`用信箱登入，資料不遺失`,stepAccountDesc:`點這裡用信箱註冊或登入。登入後收藏影片、收藏演員等資料自動儲存到雲端，換裝置也能看到。`,stepThemeTitle:`外觀主題隨心切`,stepThemeDesc:`在設定裡選深色、淺色或跟隨系統，所有頁面立即生效。`,stepUnmarkTitle:`標錯了也能改回來`,stepUnmarkDesc:`雙擊「已加入」可取消已下載標記，之後還能再次加入。`,stepListAuthorTitle:`一鍵查看作者的全部片單`,stepListAuthorDesc:`在片單詳情裡點作者頭像或名字，就能看到他公開的所有片單。`,stepExpectTitle:`期待新片，入庫提醒`,stepExpectDesc:`把想等上架的番號記在這裡。影片入庫後右上角會出現數字提醒，登入後自動同步到雲端。`,stepFavAllTitle:`一鍵看全部收藏女優`,stepFavAllDesc:`點左側「收藏」可篩選全部收藏女優的作品，右側箭頭單獨控制展開或收合。`,stepDismissTitle:`隨時標記「不感興趣」`,stepDismissDesc:`滑鼠移到卡片封面上點「不感興趣」，即可隱藏不想看的作品，設定裡隨時可以清空紀錄。`,stepMultiDlTitle:`多資源下載先選再下`,stepMultiDlDesc:`影片有多個資源時，點下載會先彈窗讓你挑選；也可以勾選下次不再提醒。`,stepDateFilterTitle:`日期篩選`,stepDateFilterDesc:`點開篩選切換到「日期」分頁，可依快捷區間、單日或日期範圍查詢作品。`,stepMarkModeTitle:`僅標記已下載`,stepMarkModeDesc:`進入下載設定選擇「標記」後，點擊下載只會紀錄為已下載。`,stepLevelCheckinTitle:`等級與每日簽到`,stepLevelCheckinDesc:`開啟個人中心可每天簽到取得貢獻值，點「帳號等級」旁的說明圖示可檢視等級規則。`},announcement:{label:`系統公告`,badge:`公告`,close:`關閉目前公告`},changelog:{title:`更新日誌`,latest:`最新`,typeFeat:`新特性`,typeOpt:`重構優化`,typeFix:`修復問題`,guideTitle:`新功能引導`,guideDesc:`快速帶你逛一遍近期新增的實用功能`,replayGuide:`查看引導`,guideDescSteps:`帶你看看這個版本的 {n} 個新功能`,guideNone:`這個版本沒有新功能引導`,prevRelease:`較新版本`,nextRelease:`較早版本`,r26_i1_d:`「提交資源」新增「提交紀錄」分頁，可隨時查看過往投稿的審核狀態、依狀態篩選並撤回核查中的投稿`,r26_i2_d:`提交的資源被其他用戶下載後，每日自動結算額外貢獻值獎勵（單條最高 50 分，每日上限 20 分）`,r26_i3_d:`評論區新增「踩」與刪除自己評論的功能，點踩與點讚互斥且不影響作者貢獻值`,r26_i4_d:`多選工具列與批次操作視窗新增「取消已下載標記」，可一鍵批次取消並支援復原`,r26_i5_d:`手機版介面全新改版：底部「片庫 / 女優 / 片單 / 收藏 / 我的」改為獨立頁面，次級排序折疊收納，個人中心版面更清晰順手`,r26_i6_d:`最佳化在推薦模式下使用搜尋的體驗，輸入關鍵字後不再受推薦過濾限制，清空搜尋自動恢復`,r26_i7_d:`最佳化篩選後批次複製連結的速度，大批次複製更穩定、不易觸發頻率限制`,r26_i8_d:`修復 iOS 裝置在 115 / PikPak 無腳本貼上下載、批次複製及多選複製連結時容易複製失敗的問題`,r26_i9_d:`修復篩選影片後大批次複製連結偶爾提示「複製失敗，請手動複製」的問題`,r26_i10_d:`修復點擊「複製連結」偶發無反應的問題`,r25_i1_d:`下載設定新增「PikPak」下載方式，支援離線下載磁力、ed2k 連結及同步儲存中文字幕（需升級 Tampermonkey 腳本至最新版）`,r25_i2_d:`篩選「日期」分頁新增「發行日期 / 入庫時間」切換，支援按入庫時間篩選影片`,r25_i3_d:`已複製或下載的資源若後續審核下架，自動補償本月額外下載額度 +1 次，每日額度用完後優先使用`,r25_i4_d:`在自己建立的片單內多選影片時，新增「從片單移除」按鈕並支援復原`,r25_i5_d:`首頁頂部新增公告欄，可檢視站點最新通知並支援一鍵關閉`,r25_i6_d:`在片單頁面開啟篩選時保留目前片單範圍，可直接對片單內影片繼續篩選`,r25_i7_d:`最佳化推薦「換一批」與詳情頁「相似影片」，減少重複出現並優先展示同題材不同女優的作品`,r25_i8_d:`調整資源彈窗內「異常」回報按鈕位置減少誤觸，新入庫資源滿 72 小時後開放異常回報`,r25_i9_d:`擴充影片資料來源，素人作品及導演、分類等影片資訊覆蓋更完整`,r25_i10_d:`修復從影片詳情頁返回列表時偶發黑屏或錯位的問題`,r25_i11_d:`修復切回網頁視窗時列表無故重新載入卡頓的問題`,r25_i12_d:`修復手機端搜尋結果較少時快速滑動導致頂部欄閃爍抖動的問題`,r24_i1_d:`資源連結彈窗新增「異常」回報按鈕與回報計數，點擊可回報或取消`,r24_i2_d:`頂部搜尋框與女優篩選框新增一鍵清空按鈕，有輸入時可快速清空`,r24_i3_d:`搜尋與篩選支援簡繁體互通`,r24_i4_d:`每日下載額度僅統計下載成功的影片且同片每天只計一次，批次下載自動跳過已下載作品不佔額度`,r24_i5_d:`單小時資源提交上限提升至 1000 條，一次提交多條連結不易觸發限頻`,r24_i6_d:`修復開啟「隱藏收藏」或「隱藏已下載」後仍有部分作品顯示，以及數量較多時舊作品重新出現的問題`,r24_i7_d:`修復「T38-078」這類字母加數字前綴的番號無法辨識提交的問題`,r24_i8_d:`修復開啟彈窗後文字提示條被擋在彈窗下方的問題`,r23_i1_d:`篩選「資源」分頁新增「單體作品」，可一鍵只看單個女優參演的作品`,r23_i2_d:`搜尋未收錄的番號時，空結果頁可直接一鍵加入「期待」並隨時檢視`,r23_i3_d:`貢獻值新增公開片單、優質評論、連續簽到與完善帳號加分項，提升帳號等級途徑更豐富`,r23_i8_d:`下載設定新增「同時下載字幕到同級目錄」，使用 115、aria2 或 CloudDrive2 下載帶中文字幕的作品時會自動儲存字幕到同一目錄（須升級 Tampermonkey 腳本至最新版）`,r23_i4_d:`屏蔽女優現在僅隱藏其單體作品，多人合演作品不再被隱藏`,r23_i5_d:`期待列表數量較多時，檢查作品上架狀態更穩定順暢`,r23_i6_d:`修復從影片詳情頁返回列表時會重新載入或短暫閃爍的問題，現在可直接保留原瀏覽位置`,r23_i7_d:`修復收藏女優較多時展開列表容易卡頓的問題`,r22_i1_d:`篩選新增「日期」分頁，支援快捷區間、日曆點選單日或日期範圍以及按月按年快速跳轉`,r22_i2_d:`下載設定新增「標記」選項並置於首位，設為預設後點擊下載僅在本機標記為已下載`,r22_i3_d:`個人中心新增「帳號等級」與貢獻值統計，可透過提交資源、資源回饋與每日簽到累積升級`,r21_i1_d:`新增「期待」功能，可加入想等上架的番號，入庫後會顯示數字提醒並支援跨裝置同步`,r21_i2_d:`左側點「收藏」可一鍵檢視全部收藏女優的作品，右側按鈕單獨控制展開或收合`,r21_i3_d:`收藏頁支援依加入順序排序，預設優先顯示最近收藏的作品`,r21_i4_d:`主列表與詳情頁相似區新增「不感興趣」，設定裡可隨時清空紀錄`,r21_i5_d:`有多個資源的影片點下載前會彈窗供選擇，也可勾選不再提醒`,r21_i6_d:`全站「想看」統一更名為「收藏」，與左側收藏女優保持一致`,r21_i7_d:`隱藏已下載與隱藏收藏設定現在於片單內同樣生效，女優頁點篩選會保留目前女優條件`,r21_i8_d:`修復行動版短提示框會把番號換行斷開的問題`,r21_i9_d:`修復行動版開啟篩選彈窗時自動彈出鍵盤遮擋選項的問題`,r0_i1_d:`信箱登入與註冊，登入後資料會自動儲存到雲端，換裝置也能看到`,r0_i2_d:`設定裡可切換外觀主題：深色、淺色或跟隨系統`,r0_i3_d:`雙擊「已加入」可取消已下載標記，之後能再次加入`,r0_i4_d:`重新整理頁面時，左側收藏女優欄末尾的頭像和名字不再變灰閃一下`,r0_i5_d:`在片單詳情裡點作者，可查看他的全部公開片單`,r1_i1_d:`設定中新增開關，開啟後加入下載或設為已下載會自動從想看移除`,r1_i2_d:`想看頁批次操作新增「批次移除」，可一鍵清理並支援撤銷`,r1_i3_d:`開啟隱藏開關後，搜到已隱藏作品會在頂部摺疊提示，點擊即可展開`,r1_i4_d:`頂部新增更新日誌入口，隨時檢視版本變化或重溫新功能引導`,r1_i5_d:`「隱藏已下載」與「隱藏想看」分開控制，點下載或取消想看不必馬上重新整理頁面`,r1_i6_d:`優化整體開啟、搜尋與翻頁速度，瀏覽更順滑`,r1_i7_d:`在想看、片單或詳情頁點篩選、女優、片商或搜尋時，自動清空舊篩選並搜全站`,r2_i1_d:`評分排序新增今日、本週、本月範圍，方便快速發現近期高分作品`,r2_i2_d:`支援下拉手勢關閉女優欄，優化捲動時頂部欄收起與詳情頁底部快捷欄`,r2_i3_d:`合併同一女優的不同寫法，按女優檢視作品更完整`,r3_i1_d:`支援檢視同一作品的多個下載連結，按大小與類型自由選擇`,r3_i2_d:`支援建立、收藏與分享片單，憑同步碼可在多台裝置間同步紀錄`,r3_i3_d:`詳情頁可直接瀏覽預覽截圖，並一鍵查看更多相似作品`,r3_i4_d:`精簡推薦設定與操作彈窗，日常使用更順手`,feedbackLabel:`建議回饋`,feedbackPlaceholder:`有功能建議或遇到問題？直接寫下來告訴我們…`,feedbackSend:`傳送`,feedbackSending:`傳送中…`,feedbackWait:`{n}s`,feedbackSent:`已收到，感謝你的建議`,feedbackTooLong:`最多 {max} 字`,feedbackErrEmpty:`請輸入建議或回饋內容`,feedbackErrJunk:`請輸入具體一點的建議內容`,feedbackErrCooldown:`送出太快了，請 {n} 秒後再試`,feedbackErrRate:`送出過於頻繁，請稍後再試`,feedbackErrDup:`已收到相同建議，感謝回饋`,feedbackErrBlocked:`目前無法提交回饋`,feedbackErrFull:`回饋佇列暫時已滿，請稍後再試`}},en:{app:{brand:`Library`,loadFailed:`Load failed (HTTP {status})`,offline:`Server unreachable`,checkNetwork:`{msg}. Check your connection and retry`,retry:`Retry`,language:`Language`,close:`Close`,closeEsc:`Close (Esc)`,cancel:`Cancel`,gateFailed:`Verification failed. Retry`,gateScript:`Failed to load verification. Check connection and retry`},header:{actors:`Actresses`,home:`All titles`,search:`Code / title / actress / studio / genre`,suggestLabel:`Matching genres`,searchShort:`Search`,searchLabel:`Search titles`,searchTip:`Search code, title, actress, studio, or genre. Space separates terms (match all); hyphens optional (e.g. ssis573)`,searchClear:`Clear search`,slashTip:`Press / to search`,want:`Saved`,wantCount:`Saved ({n})`,wantOn:`All titles`,wantOff:`Saved only`,lists:`Lists`,listsTip:`Browse public lists, my lists, and saved lists`},mob:{navLabel:`Main navigation`,navHome:`Library`,navProfile:`Me`,progressWantTitle:`Saved Progress`,progressListTitle:`List Progress`,progressCount:`{done} of {total} downloaded`,summaryCatalog:`{total} titles`,summaryMatched:`{n} of {total}`,summaryDownloaded:`{n} done`,summaryWanted:`{n} saved`,verifiedRatio:`{done} of {total} verified`,nextUp:`{n} left`,allDone:`All downloaded`,guestSignInHint:`Sign in to sync saves, lists & quota`,backToProfile:`Back`},sort:{group:`Sort`,score:`Rating`,scoreTitle:`Top Rated`,scoreDesc:`Multi-factor algorithmic rating order`,trending:`Trending`,trendingTip:`Trending`,scoreWindowGroup:`Rating time range`,scoreWindow_24h:`Today`,scoreWindow_7d:`This week`,scoreWindow_30d:`This month`,scoreDesc_24h:`Top rated from last 24h first · Multi-factor algorithmic order`,scoreDesc_7d:`Top rated from last 7 days first · Multi-factor algorithmic order`,scoreDesc_30d:`Top rated from last 30 days first · Multi-factor algorithmic order`,recommend:`For You`,recommendTip:`Personalized recommendations`,recommendCurrent:`{by} (active)`,date:`Date`,added:`Added`,addedTip:`date added`,wantAdded:`Saved`,wantAddedTip:`order added to saved`,size:`Size`,code:`Code`,comments:`Comments`,commentsTip:`comment count`,manyFew:`most first`,fewMany:`fewest first`,highLow:`high to low`,lowHigh:`low to high`,newOld:`newest first`,oldNew:`oldest first`,bigSmall:`largest first`,smallBig:`smallest first`,za:`Z to A`,az:`A to Z`,by:`Sort by {field}`,current:`{by} ({dir}). Click to reverse`},status:{group:`Status`,all:`All`,ok:`Confirmed`,pending:`Pending`,allTip:`All titles`,okTip:`In Jasna index; verified`,pendingTip:`Not in Jasna index; pending review`},list:{skip:`Skip to titles`,moreTools:`More tools`,main:`Titles`,heading:`Title list`,loading:`Loading…`,pageFailed:`Load failed. Retry`,batchFailed:`Bulk load failed. Retry`,found:`{n} found`,result:`<b>{n}</b> / {total}`,updated:`Updated {time}`,updatedTip:`Last added: {time}`,nyaaOk:`nyaa sync: {time} (+{n})`,nyaaFail:`nyaa sync: {time} (failed)`,clearActor:`Clear actress: {name}`,noResults:`No titles match “<b>{q}</b>”`,noneHere:`No matching titles`,searchScope:`Matches code, title, actress, studio, or genre (all terms)`,clearSearch:`Clear search`,anyActor:`All actresses`,anyStatus:`All statuses`,searchAll:`Search all`,pager:`Pages`,prevPage:`Previous page`,nextPage:`Next page`,pageOf:`Page {n}`,pageSummary:`Page {page} of {total}`,jumpPage:`Go to page`,jumpBtn:`Go`,hiddenFolded:`<b>{n}</b> hidden items collapsed ({scope})`,hiddenFoldedAll:`<b>{n}</b> matching hidden items collapsed ({scope})`,hiddenScopeDownloaded:`Downloaded`,hiddenScopeWanted:`Saved`,hiddenScopeDismissed:`Not interested`,hiddenScopeBoth:`Downloaded / Saved`,hiddenShow:`Show hidden items`,hiddenHide:`Collapse hidden items`,hiddenMore:`Load more hidden items ({n} left)`,hiddenFailed:`Failed to load hidden items`},want:{title:`Saved`,stopping:`Stopping…`,adding:`Adding…`,stop:`Stop`,progress:`Progress`,doneOk:`Added <b>{n}</b>`,doneExisted:` ({n} already in 115)`,doneUnknown:`, <b>{n}</b> pending check`,doneFailed:`, <b>{n}</b> failed`,doneSkipped:`, {n} skipped`,retryFailed:`Retry failed ({n})`,markAdded:`Mark downloaded`,resendUnknown:`Not received, resend`,gotIt:`OK`,empty:`No saved titles yet`,hintBefore:`Click`,hintAfter:`on a cover to add`,hoverOnly:` (on hover)`,browse:`Browse all`,removed:`Removed: {code}`,cleared:`Removed {n}`,removeAsk:`Remove from Saved`,cleanRemovedBtn:`Clean {n} removed`,saveSkippedRemoved:`Skipped {n} removed title(s)`,filterFavBtn:`Saved only`,undo:`Undo`},resume:{region:`Last visit`,title:`Pick up where you left off`,backTitle:`Back to where you were`,go:`Go there`,dismiss:`Dismiss`,gone:`{code} not in list`,search:`search “{q}”`},card:{scoreTip:`Weighted score (votes, recency, status, buzz, lists; pending penalized). {raw} ({n} votes)`,scoreBuzz:`; {people} comments, {likers} likes: +{bonus}`,scoreList:`; {lists} list curators: +{bonus}`,addedAt:`Added {time}`,feedback:`Report`,feedbackTip:`Report non-LTX release`,feedbackOf:`Report {code}`,subtitle:`Sub`,subtitleTip:`Chinese subtitles (subtitlecat, mostly MT)`,subtitleOf:`Download Chinese subtitles for {code}`,add:`Add to downloads`,addShort:`Add`,adding:`Adding…`,added:`Added`,addedHover:`Double-click to unmark`,failed:`Failed · Retry`,unknown:`Pending check`,addedTip:`Added. Double-click to unmark as downloaded`,addedDblClickHint:`Double-click "Added" to clear the downloaded mark`,failedTip:`Failed: {msg}. Click to retry`,unknownTip:`Pending check: {msg}. Verify in your downloader; double-click to resend`,unknownHint:`Check your downloader for {code} first. Mark downloaded or double-click to resend`,copyPrompt:`Copy manually:`,copied:`Copied {code}`,copiedSingle:`Copied {code} · Double-click to open resources`,viewCover:`View {code} cover`,notFound:`No info`,fetching:`Fetching…`,noCover:`No cover`,wantAdd:`Save`,wantRemove:`Remove from saved`,shots:`Screenshots`,shotsOf:`{code} screenshots`,pending:`Pending`,pendingTip:`Not in Jasna index; pending`,votes:`{n} votes`,score:`Rating`,detail:`Details`,detailTip:`Open on {site}`,detailOf:`Open {code} on {site}`,copy:`Copy{label}`,copying:`Copying…`,pendingLink:`Pending: {name}`,quarantined:`Reviewing`,quarantinedLink:`Under review: {name}`,copyLinks:`Copy links`,copyCode:`Copy code`,copyCodeOf:`Copy {code}`,codeCopied:`Copied`,copyActor:`Copy name`,copyActorOf:`Copy {name}`,makerOf:`Studio: {name}`,magnet:`magnet`},comments:{title:`Comments`,openOf:`{code} comments`,countOf:`{n} comments`,placeholder:`Write a comment…`,send:`Post`,sending:`Posting…`,wait:`{n}s`,hint:`Ctrl + Enter`,rules:`Be civil; no links`,empty:`No comments yet`,loading:`Loading comments…`,loadFailed:`Failed to load`,retry:`Retry`,me:`You`,guest:`Guest {id}`,tooLong:`Max {n} chars`,sortLabel:`Sort comments`,sortHot:`Top`,sortNew:`Newest`,like:`Like`,likeOf:`Like ({n})`,likes:`{n} likes`,dislikeOf:`Dislike ({n})`,dislikes:`{n} dislikes`,more:`More`,less:`Less`,delete:`Delete`,deleteConfirm:`Confirm delete?`,deleteCancel:`Cancel`,deleting:`Deleting…`,deleted:`Comment deleted`,errCooldown:`Wait {n}s before posting`,errRate:`Too fast, try again later`,errPerItem:`Daily comment limit reached`,errDup:`Duplicate comment`,errBusy:`Busy right now, retry later`,errLinks:`No links; use “Submit links”`,errJunk:`Too short`,errTooLong:`Max {max} chars`,errOrigin:`Session expired; reload page`,errGone:`Comment deleted`,errOwn:`Cannot like own comment`,errForbidden:`You can only delete your own comments`,errLikeIp:`Network like limit reached`,pager:`Pages`,prev:`Previous page`,next:`Next page`,pageOf:`Page {n}`},viewer:{cover:`Cover`,coverOf:`{code} cover`,coverAlt:`{code} cover`,shots:`Screenshots`,shotsOf:`{code} screenshots`,original:`Original`,originalTip:`Open original in new tab`,loading:`Loading…`,failed:`Failed to load. Try`,openOriginal:`opening original`},favs:{title:`Favorites`,addTip:`Favorite {name}`,removeTip:`Unfavorite {name}`,newTip:`{n} new`,viewAllTip:`View titles from all favorite actors`,collapseTip:`Collapse favorites list`,expandTip:`Expand favorites list`,emptyTip:`No favorite actors yet — click the star next to an actor to save`,viewingAll:`Showing titles from all {n} favorite actors`,chip:`Favorites ({n})`,clearAll:`Exit favorite actors filter`,filterWantBtn:`Favorite actors`,emptyCleared:`Favorite actors cleared — back to all titles`},blacklist:{title:`Blocked`,addTip:`Block {name}`,removeTip:`Unblock {name}`,collapseTip:`Collapse blocked list`,expandTip:`Expand blocked list`,confirmTitle:`Block this actor?`,confirmDesc:`Their solo works will be hidden from the main view (multi-actress titles remain visible). You can unblock anytime from Blocked in the sidebar.`,confirmWorks:`{n} titles in library`,confirmBtn:`Block actor`,blockedToast:`Blocked {name} — their works are hidden from the main view`,unblockedToast:`Unblocked {name}`},time:{years:`{n}y ago`,months:`{n}mo ago`,days:`{n}d ago`,hours:`{n}h ago`,minutes:`{n}m ago`,seconds:`{n}s ago`},random:{open:`Random`,tip:`Shuffle order`,again:`Shuffle again; pick sort to reset`},filter:{open:`Filters`,openTip:`Filter titles`,title:`Filters`,genres:`Genres`,searchGenres:`Find genre`,clear:`Clear filters`,show:`Show {n}`,noMatch:`No matches`,removeGenre:`Remove: {name}`,makers:`Studios`,searchMakers:`Find studio`,anyMaker:`Any studio`,removeMaker:`Remove: {name}`,linkType:`Links`,removeType:`Remove: {name}`,subtitle:`Subtitles`,hasSubtitle:`Chinese subs`,removeSubtitle:`Remove: Chinese subs`,solo:`Solo`,soloTip:`Show only single-actress works`,removeSolo:`Remove: Solo`,t98:`98Tang (98T)`,t98Tip:`Only show works with ED2K links containing 98T`,removeT98:`Remove: 98Tang (98T)`,fourK:`4K`,fourKTip:`Only show 4K releases over 12 GB`,removeFourK:`Remove: 4K`,downloaded:`Downloaded`,downloadedTip:`Show only downloaded items`,removeDownloaded:`Remove: Downloaded`,date:`Date`,dateFieldLabel:`Date type`,dateFieldRelease:`Release date`,dateFieldAdded:`Date added`,removeDate:`Remove date: {range}`,datePresets:`Quick ranges`,dateLast7:`Last 7 days`,dateLast30:`Last 30 days`,dateLast90:`Last 90 days`,dateThisMonth:`This month`,dateThisYear:`This year`,dateLastYear:`Last year`,dateFrom:`Start date`,dateTo:`End date`,dateClear:`Clear dates`,datePrev:`Previous`,dateNext:`Next`,dateToday:`Today`,dateWholeMonth:`Select whole month`,dateWholeYear:`Select all of {year}`,dateHint:`Click a day to start, click another for a range, or click the same day twice for a single day`,catAll:`All`,cat_c1:`Theme`,cat_c2:`Role`,cat_c3:`Costume`,cat_c4:`Body`,cat_c5:`Act`,cat_c6:`Play`,cat_c7:`Other`,catSelected:`{n} selected`},batch:{open:`Bulk`,searchTitle:`Search “{q}”`,openTip:`Copy or download {count} titles`,title:`Bulk actions`,summary:`{count} titles · {n} links`,total:`{size} total`,unknownMagnet:`{n} magnets (size unknown)`,copyTitle:`Copy all links`,copyReady:`Tap to copy ready links`,copyTapAgain:`Links ready — tap Copy again`,clearsWant:`Added titles leave Saved; optional after copy`,clearsWantManual:`Optional removal from Saved after copy`,copyDesc:`{n} links, one per line`,copied:`Copied {n}`,addTitle:`Add all to downloads`,addDesc:`Send {count} ({size})`,addSkip:`skip {n} added`,addDone:`All already added`,markTitle:`Mark all as downloaded`,markDesc:`Mark {count} as downloaded`,markDone:`All already marked`,marked:`Marked {n} as downloaded`,markedCleared:`Marked {n} as downloaded & removed {cleared} from Saved`,unmarkTitle:`Clear downloaded marks`,unmarkDesc:`Clear downloaded mark for {count}`,unmarkNone:`None marked as downloaded`,unmarked:`Cleared downloaded mark for {n}`,removeWantTitle:`Remove all from Saved`,removeWantDesc:`Remove {count} title(s) from Saved`,scriptOn:`Userscript ready → {name}`,scriptOff:`No userscript: copies links & opens 115 Cloud`},actors:{title:`Actresses`,close:`Close actresses`,collapse:`Collapse actresses`,expand:`Expand actresses`,filter:`Find actress`,filterLabel:`Filter actresses`,all:`All`,noMatch:`No actress matches “{q}”`,unknown:`(Unknown)`},submit:{open:`Submit links`,short:`Submit`,links:`Links`,placeholder:`One ed2k/magnet per line. Codes auto-detected`,lines:`{n} lines`,unrecognized:`{n} unrecognized`,notSubmitted:`skipped`,tooSmall:`{n} under 2G`,autoRejected:`auto-rejected`,submitting:`Submitting…`,submit:`Submit`,errOffline:`Network error. Check connection`,errHttp:`Failed (HTTP {status})`,lead:`Submissions require admin approval`,approved:`{n} trusted link(s) added`,sent:`{n} sent for review`,known:`{n} already exist or pending review`,tooMany:`Max {n} lines`,errRate:`Rate limited. Try later`,errOpenQuota:`Pending review queue limit reached. Please wait for review before submitting more`,bareMagnetTitle:`Enter codes for bare magnet links`,codePlaceholder:`Code, e.g. SSIS-001`,codeInputLabel:`Enter code for {hash}`,errMissingCode:`Please enter a code for each bare magnet link`,errInvalidCode:`Invalid code format, e.g. SSIS-001`,tabSubmit:`Submit`,tabHistory:`History`,viewHistory:`View history`,refresh:`Refresh`,filterAll:`All`,statusPending:`Pending`,statusApproved:`Approved`,statusAuto:`Auto-added`,statusRejected:`Rejected`,statusRemoved:`Removed`,statusQuarantined:`Under review`,withdraw:`Withdraw`,withdrawConfirm:`Confirm?`,withdrawn:`Withdrawn {code}`,withdrawFailed:`Withdraw failed`,historyEmpty:`No submissions yet`,historyEmptyHint:`Links you submit will appear here with their review status`,historyFilterEmpty:`No submissions in this status`,goSubmit:`Submit links`,loadMore:`Load more`,loading:`Loading…`,retry:`Retry`,submittedAt:`Submitted {time}`,reviewedAt:`Reviewed {time}`,historyGuestTip:`Sign in to sync submission history across devices`},p115:{scriptOn:`Userscript active`,scriptOff:`Userscript not installed`,step1:`Install <a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">Tampermonkey</a>`,step2:`Click “Download script” to open the Tampermonkey install prompt (if a file downloads instead, drag <code>ltx-115.user.js</code> into extensions or paste code; on Chrome enable “Allow User Scripts”)`,download:`Download script`,copyCode:`Copy code`,tip3:`If asked to verify, sign in to 115 or add one task manually in 115 Cloud Download first`,copiedScript:`Copied. Paste into a new Tampermonkey script`,copyScriptFailed:`Copy failed; download script instead`,noResponse:`Userscript not responding`,copiedOne:`Copied {n} link(s) for {code}. Paste in 115 Cloud Download`,copiedMany:`Copied {n} links ({count} titles). Paste in 115 Cloud Download`,copyFailed:`Copy failed`,added:`{code} added ({msg})`,addedRemovedWant:`{msg} · Removed from Saved`,existed:`{code} already exists in 115, marked downloaded ({msg})`,addFailed:`{code} failed: {msg}`,addUnknown:`{code} pending check: {msg} (check downloader; not resent)`,lateAdded:`Late receipt for {code} confirmed as downloaded`,unmarked:`Cleared downloaded mark for {code}`,allDone:`All already added`},dl:{title:`Download settings`,method:`Method`,setDefault:`Set default`,default:`Default`,methodMark:`Mark`,noteMark:`Marks titles as downloaded locally without starting a download; double-click “Added” to undo`,statusMark:`Mark as downloaded only`,addTipMark:`Mark as downloaded`,markedOne:`Marked {code} as downloaded`,note115:`Sends ed2k/magnet links via your browser’s signed-in 115 account`,dir115:`Folder ID (optional)`,dir115Hint:`Number after cid= in 115 folder URL`,notePikpak:`Sends magnet/ed2k links via your browser’s signed-in PikPak account`,pikpakDir:`Folder ID (optional)`,pikpakDirHint:`Leave blank for default download folder, or paste a PikPak folder URL / ID`,pikpakTip:`Sign in at mypikpak.com in this browser and refresh once to sync session; without userscript, links are copied and PikPak opens`,pikpakCopiedOne:`Copied {code} ({n} link(s)); paste into PikPak Cloud Download`,pikpakCopiedMany:`Copied {count} title(s) ({n} link(s)); paste into PikPak Cloud Download`,noteAria2:`Downloads BT tasks via aria2`,noteQbit:`Downloads BT tasks via qBittorrent`,noteCd2:`Sends offline download tasks to a mounted cloud via CloudDrive2`,rpc:`RPC URL`,secret:`RPC secret (optional)`,dir:`Save folder (optional)`,webui:`Web UI URL`,username:`Username`,password:`Password`,category:`Category (optional)`,cd2Url:`Server URL`,cd2Dir:`Save folder`,cd2DirHint:`Full cloud path, e.g. /115/Downloads (auto-created if missing)`,cd2Token:`API token (recommended, optional)`,cd2TokenHint:`Requires offline download permission (plus folder/file write for auto-create & subtitles); leave blank for username/password`,cd2Username:`Username (if no token)`,cd2Password:`Password (if no token)`,test:`Test connection`,testing:`Connecting…`,testOk:`Connected: {msg}`,createDir:`Create folder`,creatingDir:`Creating…`,askResource:`Ask before downloading multi-resource titles`,askResourceTip:`Open resource picker before downloading when a title has multiple links`,downloadSubtitle:`Download subtitles to the same folder`,downloadSubtitleTip:`Automatically save Chinese subtitles (when available) to the same download folder (115 / PikPak / aria2 / CloudDrive2)`,localOnly:`Saved locally in this browser only`,disclaimer:`Downloads run on your own 115, aria2, qBittorrent, or CloudDrive2. This site hosts no files. Comply with local laws; use at your own risk`,lead:`Relayed locally via userscript due to browser CORS; links never hit third parties`,step3:`Sign in to 115.com and refresh. “Userscript active” above confirms setup`,step3Pikpak:`Sign in at mypikpak.com (or mypikpak.net) and refresh once to sync session, then refresh this page until “Userscript active” appears`,tip1:`Choose “Always allow” if Tampermonkey prompts for host access`,statusOld:`Userscript outdated; update to the latest version for full download features`,needScript:`{name} requires latest userscript`,openSettings:`Open settings`,addTip:`Add to {name}`,chooseFirst:`Set download method first`,notChosen:`Not configured`,guide:`Select a download method for one-click downloads`,guideDone:`Saved. Close and click “Add to downloads” again`},prefs:{title:`Settings`,groupBrowse:`Browsing`,groupCard:`Card display`,subCover:`Cover`,subMeta:`Details`,subFilter:`Filters & sync`,groupManage:`Downloads & Data`,cleanNames:`Clean filenames`,cleanNamesTip:`Keep code & extension only`,removeWantedOnDownload:`Clear saved on download`,removeWantedOnDownloadTip:`Auto-remove from Saved when downloaded or marked downloaded`,originalTitle:`Original title`,originalTitleTip:`Use Japanese original titles`,showAdded:`Date added`,showAddedTip:`Show added time on cards`,hideDownloaded:`Hide downloaded`,hideDownloadedTip:`Hide downloaded items in list (hidden on next refresh)`,hideWanted:`Hide saved`,hideWantedTip:`Hide saved items in list; kept on Saved page (hidden on next refresh)`,dmmCover:`DMM covers`,dmmCoverTip:`Always use DMM covers`,cleanCover:`Clean cover`,cleanCoverTip:`Hide poster code and action buttons until hovered (rating stays visible)`,showDetail:`Detail links`,showDetailTip:`Show JavDB / JavBus / AVBase links`,showSubtitle:`Subtitle badge`,showSubtitleTip:`Show “Sub” badge to download subs`,browseMode:`Browse mode`,browseModeTip:`Infinite scroll or paged navigation`,browseWaterfall:`Infinite`,browsePagination:`Paged`,coverMode:`Card cover`,coverModeTip:`Display covers in portrait or landscape`,coverPortrait:`Portrait`,coverLandscape:`Landscape`,theme:`Theme`,themeDark:`Dark`,themeLight:`Light`,themeSystem:`System`,themeSystemShort:`Auto`},profile:{title:`Personal Center`,blockedBadge:`Blocked`,blockedNoticeTitle:`Account Blocked`,blockedNoticeDesc:`Due to policy violations, submissions, feedback, comments, lists, likes, and account changes are restricted.`,dataTitle:`Your Data`,statWant:`Saved`,statAdded:`Downloaded`,statFav:`Fav Actresses`,statMyLists:`My Lists`,statSavedLists:`Saved Lists`,contribTitle:`Contribution`,contribScore:`Contribution`,contribSubmissions:`Submitted`,contribFeedback:`Feedback`,contribApproved:`{n} approved`,contribAccepted:`{n} accepted`,contribRule:`Submit +{sub} · Feedback +{fb}`,level_lv1:`Newcomer`,level_lv2:`Explorer`,level_lv3:`Contributor`,level_lv4:`Veteran`,level_lv5:`Guardian`,level_lv6:`Legend`,levelRemain:`{n} to Lv.{next}`,levelMax:`Max level`,levelNextTip:`Lv.{level} {name} · {score} / {next} ({remaining} to next level)`,levelMaxTip:`Lv.6 Legend · {score} (max level reached)`,levelRulesTitle:`Rules`,accountLevel:`Account level`,levelColLevel:`Level`,levelColName:`Title`,levelColScore:`Score required`,levelEarnTitle:`How to earn`,levelEarnSubDesc:`Awarded once approved or auto-added`,levelEarnFbDesc:`Awarded once feedback is accepted`,levelTableTitle:`Levels`,contribCheckin:`Daily check-in`,contribDownloads:`Submission downloads`,contribDownloadPts:`DL +{n}`,contribPublicList:`Public list`,contribComment:`Quality comment`,contribAccount:`Profile setup`,checkinBtn:`Check in`,checkinTodoTip:`Not checked in today — click to check in`,checkedInToday:`Checked in`,checkinDoneToast:`Checked in (+{n} score)`,checkinAlreadyToast:`Already checked in today`,checkinFailed:`Check-in failed, please retry`,levelEarnListDesc:`10+ titles · up to 15 (2/day) · +0.5/valid like`,levelEarnCommentDesc:`15+ unique chars · 5/day · +0.5/valid like`,levelEarnCheckinDesc:`Daily · 7-day +5 · 30-day +20`,levelEarnAccountDesc:`Bind email +3 · Set nickname +3`,levelEarnDownloadDesc:`Settled daily at midnight · Max +20/day · +600/mo`,levelEarnDownloadPts:`≤+20/d`,levelRulesMore:`Caps & notes`,levelRulesDetailDownload:`Approved submissions earn tiered points by unique valid downloads (1–10 ×0.5, 11–50 ×0.25, 51+ ×0.1; cap 50/link), capped at +20/day and +600/month per user`,levelRulesDetail2:`Comments: once per title, unique body only, up to 5 per day`,levelRulesDetail3:`Email binding and nickname bonuses count once per account`,levelRulesDetail4:`Rejected, dismissed, hidden, deleted, or unliked items revert automatically`,defaultUser:`User {id}`,guestName:`Guest`,editName:`Edit nickname`,namePlaceholder:`Enter nickname`,saveName:`Save`,nameSavedToast:`Nickname updated`,errNameInvalid:`Up to 24 characters and no links`,errNameTaken:`This nickname is already taken`,revokeOthersConfirm:`Sign out {n} other device(s)?`,showAllDevices:`Show all {n} devices`,collapseDevices:`Show fewer`},auth:{entryTip:`Sign in / Sign up`,modeSwitch:`Switch between sign in, sign up, or recovery code`,loginTab:`Sign in`,registerTab:`Sign up`,recoverTab:`Recovery code`,emailLabel:`Email`,emailHint:`Mainstream providers only`,emailPlaceholder:`name@example.com`,passwordLabel:`Password`,passwordHint:`At least 8 characters`,passwordPlaceholderLogin:`Enter password`,passwordPlaceholderRegister:`Create a password (8+ chars)`,confirmPasswordLabel:`Confirm password`,confirmPasswordPlaceholder:`Re-enter password`,showPassword:`Show password`,hidePassword:`Hide password`,recoverLabel:`Recovery code`,recoverPlaceholder:`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX`,recoverHint:`Use a recovery code to automatically merge local or cloud data`,loginBtn:`Sign in`,loggingIn:`Signing in…`,registerBtn:`Create account`,registering:`Creating account…`,recoverBtn:`Use`,recovering:`Restoring…`,loginSuccessToast:`Signed in`,registerSuccessToast:`Account created`,recoverSuccessToast:`Data restored and merged`,bindEmailBtn:`Link email`,bindEmailSubmit:`Link email`,bindingEmail:`Linking…`,bindEmailSuccessToast:`Email linked; you can now sign in with email too`,changePwdBtn:`Change password`,currentPasswordLabel:`Current password`,currentPasswordPlaceholder:`Enter current password`,newPasswordLabel:`New password`,confirmNewPasswordLabel:`Confirm new password`,changePwdRevokeOthers:`Sign out other devices`,changePwdSubmit:`Update password`,changingPwd:`Updating…`,changePwdSuccessToast:`Password updated`,changePwdSuccessRevokedToast:`Password updated and other devices signed out`,errCurrentPasswordRequired:`Enter your current password`,errCurrentPasswordInvalid:`Current password is incorrect`,errPasswordSame:`New password must differ from current password`,errNoEmailBound:`Link an email before changing your password`,forgotPasswordBtn:`Forgot password?`,resetPwdTitle:`Reset password with recovery code`,resetPwdHint:`Enter your saved recovery code to set a new password and sign out all existing sessions`,resetPwdSubmit:`Reset password`,resettingPwd:`Resetting…`,resetPwdSuccessToast:`Password reset — sign in with your new password`,backToLogin:`Back to sign in`,goLogin:`Sign in`,errEmailInvalid:`Please enter a valid email address`,errEmailDomain:`This email provider is not supported. Please use a mainstream email`,errEmailPlus:`Email addresses with "+" aliases are not allowed for registration`,errEmailTaken:`This email is already registered. Sign in instead`,errEmailAlreadyBound:`An email is already linked to this account`,errPasswordEmpty:`Please enter your password`,errPasswordLength:`Password must be 8 to 128 characters`,errPasswordMismatch:`Passwords do not match`,errInvalidCredentials:`Incorrect email or password`,errSyncCodeInvalid:`Invalid or unknown recovery code. Please check and try again`,errCaptchaRequired:`Please complete the human verification`,errCaptchaFailed:`Verification failed. Please try again`,errCaptchaScript:`Could not load verification. Check your connection and retry`,errCaptchaDown:`Verification service unavailable. Please try again later`},config:{menuTitle:`Import / Export Config`,menuTip:`Local JSON backup and restore`,title:`Import / Export Config`,lead:`Upload the JSON config exported from the legacy site, or paste the JSON below to restore your local lists and preferences`,importSection:`Import Config`,fileBtn:`Choose .json file`,filePicked:`Loaded: {name}`,pasteLabel:`Config JSON`,pastePlaceholder:`Paste exported JSON here ({"app":"jasna-ltx",...})`,modeLabel:`Import mode`,modeMerge:`Merge & keep existing (Recommended)`,modeMergeDesc:`Keep existing Saved, Added, and Favorite actors while adding imported items and applying settings`,modeReplace:`Replace all`,modeReplaceDesc:`Clear current local records and restore strictly from the imported config (omitted fields reset to defaults)`,previewTitle:`Parsed Config Preview`,previewFrom:`Source: {source}`,previewTime:`Exported at: {time}`,sourceOrigin:`Legacy migration page`,sourceCurrent:`Local backup`,previewEmpty:`No importable settings found`,importBtn:`Import Config`,importedToast:`Config imported: {summary}`,clearBtn:`Clear`,exportSection:`Backup Current Config`,exportDesc:`Export your current browser preferences, Saved list, Added list, favorites, and download settings to a JSON file`,exportBtn:`Export Config (.json)`,copyBtn:`Copy Config JSON`,copiedBtn:`Copied`,exportedToast:`Config file downloaded`,copiedToast:`Config JSON copied`,partWant:`{n} saved`,partAdded:`{n} added`,partFav:`{n} favorite actors`,partSavedLists:`{n} saved lists`,partOwnedLists:`{n} list edit keys`,partFavSeen:`actor read progress`,partFavOpen:`favorites panel state`,partPrefs:`display preferences`,partDownload:`download settings`,partSort:`sort order`,partResume:`last reading position`,partLang:`language ({lang})`,listSep:`, `,errEmpty:`Select a config file or paste JSON first`,errTooLarge:`Config exceeds the 2 MB size limit`,errInvalidJson:`Invalid JSON syntax; please check the input`,errInvalidFormat:`Not a valid Jasna-LTX config file`,errUnsupportedVersion:`Unsupported config schema version`,errEmptyData:`No importable settings found in config`,errReadFile:`Failed to read file; please try again`},feedback:{send:`Send report`,sending:`Sending…`,reported:`Reported`,sent:`Report sent for review`,errGone:`Removed from library; refresh page`,errDup:`Already reported`,evTitle:`Report`,evLead:`Select the issue you encountered`,evNote:`Note`,evTagNotLtx:`Non-LTX`,evTagDeadLink:`Dead link`,evTag115:`115 download failed`,evTagThunder:`Thunder download failed`,evTagBt:`BT download failed`,evTagInfoError:`Wrong movie info`,evTagOther:`Other issue`,evSelectLinks:`Affected links (select at least 1)`},resources:{title:`Choose resource`,pickDownloadTitle:`Choose resource to download`,pickDownloadHint:`This title has multiple links — pick a version to download`,dontAskAgain:`Don't ask again (download default directly)`,count:`{n} resources`,openTip:`{n} resources available — click to choose`,openOf:`Choose resource for {code} ({n} available)`,defaultBadge:`Default`,unknownSize:`Size unknown`,copy:`Copy`,copying:`Copying…`,copied:`Copied`,add:`Download`,adding:`Adding…`},quota:{guestTier:`Guest`,viewRules:`View rules`,kindFavActors:`favorite actresses`,kindBlockActors:`blocked actresses`,kindExpect:`watchlist items`,capReached:`{tier} limit reached: up to {limit} {kind}`,upgradeCap:` — upgrade to {nextTier} for {nextLimit}`,dailyReached:`{tier} daily download limit reached ({limit}/day)`,dailyReachedShort:`Daily download quota reached`,accessRestricted:`This action is temporarily unavailable. You can still browse and manage your favorites`,accessRestrictedWithTime:`This action is temporarily unavailable and should recover in about {m} min. You can still browse and manage your favorites`,dailyInsufficient:`{tier} quota too low ({remaining}/{limit} left, need {requested})`,upgradeDaily:` — {nextTier} unlocks {nextLimit}/day`,upgradeDailyUnlimited:` — {nextTier} unlocks unlimited`,importExceeded:`Imported {kind} ({count}) exceeds your limit ({limit})`,colDaily:`Daily downloads`,colActorCap:`Favorite actresses`,colExpect:`Watchlist`,unlimited:`Unlimited`,dailyQuotaLabel:`Daily download quota`,resetInDH:`Resets in {d}d {h}h`,resetInD:`Resets in {d}d`,resetInHM:`Resets in {h}h {m}m`,resetInH:`Resets in {h}h`,resetInM:`Resets in {m}m`,resetSoon:`Resets in <1m`,monthlyBonusLabel:`Monthly bonus quota`,monthlyBonusDesc:`Auto +1 when a copied resource is later removed; used after daily quota runs out, resets at month end`,monthlyBonusRule:`If a resource you copied or downloaded is later removed via feedback review, your account receives +1 monthly bonus quota (clears at month end), used automatically once your daily quota runs out`,monthlyBonusAvail:`{n} left`},expect:{title:`Watchlist`,btnTip:`Track upcoming codes for release alerts`,btnWaitingTip:`Watchlist ({n} waiting)`,btnArrivedTip:`{n} tracked title(s) now available`,btnArrivedLabel:`Watchlist ({n} arrived)`,arrivedBadge:`{n} arrived`,placeholder:`Enter code, e.g. SSIS-001 (space/comma for multiple)`,inputLabel:`Add code to watchlist`,add:`Add`,checking:`Checking library…`,summaryArrived:`{arrived} arrived / {total} total`,summaryWaiting:`{n} waiting for release`,clearArrived:`Clear arrived`,editInputLabel:`Edit tracked code`,save:`Save`,arrived:`Arrived`,waiting:`Waiting`,view:`View`,viewMovie:`Open movie details`,edit:`Edit`,editOf:`Edit {code}`,remove:`Remove`,removeOf:`Remove {code}`,emptyTitle:`No tracked codes yet`,emptyDesc:`Add codes you are waiting for — a badge appears on the bell icon once they enter the library`,errInvalid:`Enter a valid code (e.g. SSIS-001)`,errDup:`{code} is already in your watchlist`,errMax:`Up to {n} codes allowed`,errPartialInvalid:`Added valid codes; skipped {n} invalid item(s)`,removedToast:`Removed from watchlist: {code}`,clearedArrivedToast:`Cleared {n} arrived title(s)`,quickAdd:`Add to Watchlist`,quickAddedToast:`Added to watchlist: {code}`,inListView:`In Watchlist · View`},gate:{title:`Disclaimer`,lead:`Adults only (18+). Contains explicit content`,i1:`Leave immediately if under 18 or prohibited by local law`,i2:`No video files are hosted here. Metadata, images, and links are indexed from public sources`,i3:`All rights belong to respective owners. Personal use only; no commercial use`,i4:`Use of this site, links, and scripts is strictly at your own risk`,i5:`Verified copyright takedown requests are processed promptly`,agree:`I am 18+ · Enter`,leave:`Leave`},lists:{title:`Lists`,newList:`New`,saveFromWant:`Save as list ({n})`,tabPublic:`Plaza`,tabMine:`Mine`,tabSaved:`Saved`,searchPlaceholder:`Search lists…`,sortHot:`Hot`,sortNew:`New`,sortItems:`Most`,publicBadge:`Public`,unlistedBadge:`Unlisted`,itemCount:`{n}`,open:`Open`,share:`Share`,sharedCopied:`Copied`,saveBookmark:`Save`,savedBookmark:`Saved`,edit:`Edit`,delete:`Delete`,deleteConfirm:`Confirm`,deleted:`Deleted`,exitList:`Back`,orderBtn:`Order`,orderTip:`Curated order; click to reverse`,like:`Like`,batch:`Batch`,addCardTip:`Add to list`,removeCardTip:`Remove from list`,removeCardOf:`Remove {code} from list`,pickerTitle:`Add to list`,pickerTitleMany:`Add {n} to list`,pickerNewName:`New list name`,pickerCreateBtn:`Create`,pickerAdded:`Added to “{name}”`,pickerAddedMany:`Added {n} to “{name}”`,pickerRemoved:`Removed from “{name}”`,pickerRemovedMany:`Removed {n} from “{name}”`,pickerPartial:`{in}/{total} in list`,pickerEmpty:`No lists yet`,editorCreateTitle:`New list`,editorEditTitle:`Edit list`,editorFromWantTitle:`Save collection as list`,fieldTitle:`Title`,fieldTitlePh:`List title`,fieldDesc:`Description`,fieldDescPh:`Optional note`,fieldVisibility:`Visibility`,visUnlisted:`Unlisted`,visPublic:`Public`,fieldItems:`Items ({n})`,notePh:`Note (optional)`,moveUp:`Up`,moveDown:`Down`,removeItem:`Remove`,saveBtn:`Save`,createBtn:`Create`,saving:`Saving…`,createdToast:`Created`,savedToast:`Saved`,emptyPublic:`No public lists`,emptyMine:`No lists yet`,emptySaved:`No saved lists`,goPlaza:`Plaza`,authorAllTip:`See all public lists by this author`,authorFilterLabel:`· {n} public lists`,authorFilterClear:`Clear author filter`,loadMore:`More`,notFoundTitle:`List not found`,backAll:`All titles`,emptyItemsInList:`List is empty`,loadFailed:`Load failed`,opFailed:`Failed`,titleTooShort:`At least {min} chars`,errCooldown:`Too fast, please wait a moment`,errRate:`Too many requests, try again later`,errMaxLists:`Up to {max} lists allowed`,errTooManyItems:`At most {max} items per list`,errBlocked:`This action is restricted for your account`,errBusy:`Server busy, try again later`,errLinks:`Links are not allowed`,errTitleShort:`Title must be at least {min} chars`,errTitleLong:`Title must be at most {max} chars`,errTitleInvalid:`Title must include valid letters or digits`,errDescLong:`Description must be at most {max} chars`,errNoteLong:`Note must be at most {max} chars`,errNotFound:`List not found`,errForbidden:`Only the list creator can edit`,errOwn:`Cannot like your own list`,errLikeIp:`Network like limit reached for this list`,errCode:`Title not found or removed`,errNotInList:`Title is not in this list`,errOrigin:`Please use the website`,errVerify:`Verification required; please reload`,errConflict:`List was updated on another device; please refresh and retry`,errClient:`Invalid client ID; please reload the page`},sync:{recoveryTitle:`Recovery Code`,recoveryAccountLabel:`Recovery code account`,codeStatusEnabled:`Enabled`,codeStatusNone:`Not set`,codeOneTimeWarn:`This code is shown only once. Copy and store it safely now`,copyCodeBtn:`Copy`,copiedCodeToast:`Recovery code copied`,generateCodeBtn:`Generate code`,generatingCode:`Generating…`,rotateCodeBtn:`Regenerate`,codeGeneratedToast:`Recovery code generated. Save it securely`,codeRotatedToast:`Recovery code updated; previous code invalidated`,rotateConfirmDesc:`Your previous recovery code will stop working immediately`,rotateRevokeOthers:`Also sign out other devices`,rotateConfirmBtn:`Confirm regenerate`,mergeByCodeBtn:`Restore data`,mergeByCodeDesc:`Enter another recovery code to merge its cloud data with your current cloud & local data (source code remains valid)`,mergeConfirmBtn:`Merge data`,mergingCode:`Merging…`,mergedCodeToast:`Recovery code data merged into your account and device`,mergedSameCodeToast:`Synced current account data`,devicesTitle:`Active Devices`,deviceCurrent:`This device`,deviceUnknown:`Unknown device`,deviceLastActive:`Active {time}`,revokeOneBtn:`Sign out`,revokeOthersBtn:`Sign out other devices`,revokedOneToast:`Device signed out`,revokedOthersToast:`Signed out {n} other device(s)`,logoutBtn:`Sign out`,logoutConfirmBtn:`Confirm sign out`,logoutConfirmDesc:`Local account data will be cleared from this device for privacy and restored from the cloud when you sign back in`,logoutUnsyncedWarn:`{n} unsynced change(s) pending. Force sign-out will discard them`,logoutForceBtn:`Sign out & clear anyway`,loggedOutToast:`Signed out`,logoutFailed:`Sign-out could not be confirmed. Check your connection and try again`,guestMergeTitle:`Local guest data found`,guestMergeDesc:`Found {n} unowned local guest item(s) before sign-in. Merge them into this account?`,guestMergeBtn:`Merge into account`,guestMergeMerging:`Merging…`,guestMergeDiscardBtn:`Discard guest data`,guestMergeDoneToast:`Merged local guest data into this account`,guestMergeDiscardedToast:`Discarded local guest data; keeping cloud data only`,errRate:`Too many attempts. Please wait and try again later`,errRateWait:`Too many attempts. Please try again in {n}s`,errBlocked:`This account is restricted from performing this action`,errAuthExpired:`Session expired. Please sign in again`,capacityError:`Merging would exceed 50,000 entries in a category. Your data was kept. Remove some entries and try again.`,errGeneric:`Action failed. Please try again later`},select:{open:`Select`,tip:`Select multiple titles for batch actions (Shift+click for range)`,done:`Done`,count:`<b>{n}</b> selected`,selectPage:`Select page`,unselectPage:`Deselect page`,clear:`Clear`,download:`Download`,copy:`Copy links`,mark:`Mark downloaded`,unmark:`Unmark downloaded`,wantAdd:`Save`,wantRemove:`Unsave`,wantAdded:`Added {n} to Saved`,list:`Add to list`,removeFromList:`Remove from list`,removingFromList:`Removing…`,noLinks:`No downloadable links in selection`,cardSelect:`Select {code}`,cardSelected:`Deselect {code}`},recommend:{barPersonalized:`Recommended for you`,barColdStart:`Showing top picks — favorite actresses or save titles for tailored results`,barQuickPicked:`Tailored by {n} selected genres`,signalSummary:`{added} downloaded · {want} saved · {fav} favorite actresses · {lists} in lists`,refresh:`Refresh`,includeWanted:`Include Saved`,includeWantedTip:`Include works already in your Saved list in personalized recommendations`,managePrefs:`Preferences`,coldGuideText:`Pick a few genres you enjoy to personalize your feed right away:`,coldGuideClose:`Dismiss`,styleTitle:`Recommendation Style`,styleDefaultBadge:`Default`,style_familiar:`Familiar`,styleDesc_familiar:`See more titles with your favorite actresses`,style_balanced:`Balanced`,styleDesc_balanced:`Mix favorite actresses with other titles matching your taste`,style_explore:`Explore More`,styleDesc_explore:`Discover more titles from actresses you have not favorited`,style_new_only:`New Faces Only`,styleDesc_new_only:`Exclude all works with favorite actresses; only show titles with identified cast`,styleFallbackNote:`In the first three styles, favorite-actress titles may exceed normal ratios when filtered results are scarce. New Faces Only never relaxes this rule.`,scopedViewNotice:`Showing selected scope`,scopedViewHint:`Your selected recommendation style will resume after leaving this view`,strictUnsupportedToast:`The server does not support New Faces Only yet. Please retry later or choose another style.`,strictEmptyTitle:`No eligible titles under New Faces Only`,strictEmptySub:`Change your recommendation style or clear filters — the style will not auto-switch`,changeStyleBtn:`Change style`,reasonFavActor:`Favorite actress · {actor}`,reasonFavActorGeneric:`Features your favorite actress`,reasonActor:`From your history: {actor}`,reasonPreferredGenre:`Matches your pick: {genres}`,reasonGenre:`Matches your taste: {genres}`,reasonInferredGenre:`Popular genre among your favorite actresses`,reasonInferredMaker:`Common studio of favorite actresses: {maker}`,reasonInferredDirector:`Common director of favorite actresses: {director}`,reasonGenreTag:`{genres}`,reasonMaker:`Matches your preferred studio: {maker}`,reasonDirector:`Matches your preferred director: {director}`,reasonSimilarWant:`Similar {dims} to your saved titles`,reasonSimilarAdded:`Similar {dims} to your downloaded titles`,reasonSimilarList:`Similar {dims} to your list titles`,simDim_genre:`genres`,simDim_maker:`studio`,simDim_director:`director`,simDimSep:` & `,reasonRecentHot:`Recent trending pick`,reasonRecentQuality:`Recent top-rated pick`,reasonCurated:`Featured pick`,reasonSurprise:`Try a new actress in a nearby genre`,reasonSurpriseNew:`Top-rated pick with a new actress`,reasonExplore:`Top discovery`,reasonCold:`Featured pick`,reasonSimilar:`Similar: {dims}`,dimActor:`Actress`,dimGenre:`Genres`,dimMaker:`Studio`,dimDirector:`Director`,dismiss:`Not interested`,dismissOf:`Not interested in {code}`,dismissConfirmTitle:`Mark as not interested?`,dismissConfirmBtn:`Confirm`,dismissedToast:`Marked {code} as not interested`,dismissedLabel:`Dismissed`,undismissOf:`Undo not interested for {code}`,undismissedToast:`Removed not interested mark ({code})`,similar:`Similar`,similarOf:`Find similar to {code}`,similarTitle:`Similar to {code}`,similarChip:`Similar: {code}`,clearSimilar:`Exit similar works`,clearSimilarOf:`Clear similar filter for {code}`,similarEmpty:`No highly similar unseen works found`,emptyTitle:`No unseen recommendations left in this filter`,emptySub:`Try enabling Include Saved, adjusting preferences, or clearing filters`,profileTitle:`Recommendation Preferences`,profileEmpty:`Not enough signals yet. Switch to For You or save titles/favorite actresses to build your profile.`,profileTryBtn:`Browse For You`,topGenres:`Top Genres`,topActors:`Top Actresses`,topMakers:`Top Studios`,blockedGenres:`Blocked Genres`,blockedActors:`Blocked Actresses`,addBlockedGenre:`Search genre to block…`,addBlockedActor:`Search actress to block…`,removeBlock:`Unblock {name}`,noBlocked:`None blocked`,dismissedCount:`{n} marked not interested`,clearDismissed:`Clear dismissed`,viewDismissed:`View list`,dismissedListTitle:`Hidden Works`,dismissedListHint:`These titles are hidden from browsing and recommendations. Restore any title individually.`,dismissedSearchPlaceholder:`Search code, title, or actor…`,dismissedListEmpty:`No hidden works`,dismissedUnavailable:`Removed or unavailable`,restoreBtn:`Restore`,dismissedCleared:`Cleared all hidden works`,clearDismissedConfirm:`Clear all {n} dismissed items? They may appear in recommendations again.`,clearedDismissedToast:`Cleared dismissed history`},trending:{title:`Trending`,desc:`Ranked by recent community activity`,windowGroup:`Trending time window`,window_24h:`Today`,window_7d:`This week`,window_30d:`This month`,statusLive_24h:`Based on 24h community activity · Updated {time}`,statusLive_7d:`Based on 7-day community activity · Updated {time}`,statusLive_30d:`Based on 30-day community activity · Updated {time}`,statusLiveNoTime_24h:`Based on 24h community activity`,statusLiveNoTime_7d:`Based on 7-day community activity`,statusLiveNoTime_30d:`Based on 30-day community activity`,statusMixed_24h:`Sparse 24h activity, blended with longer-window heat · Updated {time}`,statusMixed_7d:`Sparse 7-day activity, blended with 30-day heat · Updated {time}`,statusMixed_30d:`Sparse 30-day activity, blended with top picks · Updated {time}`,statusFallback:`Popular titles & top sitewide picks`,rankAria:`Sitewide {window} trending rank #{n}`,badgeRising:`Rising fast`,badgeRisingHeat:`{n} active today · Rising`,badgeDownloads:`Popular downloads`,badgeDownloadsHeat:`{n} recent downloads`,badgeDiscussed:`Actively discussed`,badgeDiscussedHeat:`{n} in discussion`,badgeListed:`Frequently listed`,badgeHot:`Trending now`,badgeHot24hHeat:`{n} active in 24h`,badgeHot7dHeat:`{n} active this week`,badgeHot30dHeat:`{n} active this month`,badgeFallback:`Top sitewide pick`,badgeTip:`Trending ({window}): {label}`,emptyTitle:`No trending titles match your filters`,emptySub:`Try switching the time window, showing hidden titles, or clearing filters`,showOwned:`Show hidden items`},detail:{back:`Back`,breadcrumb:`Movie detail breadcrumb`,home:`Library`,pageTitle:`Movie Details`,openOf:`View details for {code}`,share:`Share`,shareCopied:`Detail page link copied`,zoomCover:`Zoom cover`,actors:`Cast`,director:`Director`,directorOf:`Search director "{name}"`,maker:`Studio`,date:`Release Date`,added:`Added`,genres:`Genres`,genreOf:`Filter by genre "{name}"`,resource:`Resource Link`,noLink:`No download link available`,downloadSubtitle:`Subtitle`,externalPage:`{site}`,shotsTitle:`Preview Screenshots`,shotsFullscreen:`Fullscreen`,shotsExpand:`Click to view all screenshots`,shotsFullSheet:`Full sheet`,shotsShowAll:`Show all {n} frames`,shotsShowLess:`Show fewer`,shotsFrameOf:`Frame {i} of {n}`,addComment:`New comment`,commentsJump:`{n} comments`,listsCount:`In {n} lists`,listsTitle:`Featured in Lists`,similarTitle:`Similar Works`,similarAll:`View all similar`,notFoundTitle:`Title {code} not found`,notFoundDesc:`This title may not be indexed yet or is no longer available.`,loadFailed:`Failed to load movie details`,seoLoadingDesc:`View cover, cast, genres, screenshots, comments, and download links for {code}.`},guide:{badge:`New`,skip:`Skip`,prev:`Back`,next:`Next`,done:`Got it`,stepsLabel:`Walkthrough steps`,stepOf:`Step {i} of {n}`,stepPrefsTitle:`New switches in Settings`,stepPrefsDesc:`Hide downloaded or saved separately without page jumps, or auto-clear saved after downloading.`,stepSearchTitle:`Hidden titles still show in search`,stepSearchDesc:`When search matches hidden titles, a collapsed bar appears at the top—click to expand.`,stepWantTitle:`Easier Saved cleanup`,stepWantDesc:`Removing an item won’t jump the page right away. Bulk actions now include Remove all.`,stepFilterTitle:`Fresh filters from any page`,stepFilterDesc:`Using Filter, actress, or search from Saved, lists, or detail pages starts a clean full search.`,stepAccountTitle:`Sign in with email, keep your data`,stepAccountDesc:`Sign up or sign in here. Once signed in, your favorites and saved titles sync to the cloud across devices.`,stepThemeTitle:`Pick your appearance`,stepThemeDesc:`Choose dark, light, or follow system in Settings. Every page updates right away.`,stepUnmarkTitle:`Undo a downloaded mark`,stepUnmarkDesc:`Double-click "Added" to clear the downloaded mark. You can add it again any time.`,stepListAuthorTitle:`See every list by an author`,stepListAuthorDesc:`In a list, tap the author’s avatar or name to see all of their public lists.`,stepExpectTitle:`Track upcoming releases`,stepExpectDesc:`Save codes you are waiting for here. A count appears when they arrive, and your list syncs when signed in.`,stepFavAllTitle:`Browse all favorite actors`,stepFavAllDesc:`Click Favorites in the sidebar to see works from every favorite actor; use the arrow button to expand or collapse.`,stepDismissTitle:`Hide what you do not want`,stepDismissDesc:`Hover over a card and click Not Interested to hide it. You can clear hidden items anytime in Settings.`,stepMultiDlTitle:`Choose when multiple downloads exist`,stepMultiDlDesc:`When a video has multiple links, clicking download lets you pick one first, with an option not to ask again.`,stepDateFilterTitle:`Date filter`,stepDateFilterDesc:`Open Filters and switch to the Date tab to browse by quick ranges, single days, or custom date spans.`,stepMarkModeTitle:`Mark as downloaded`,stepMarkModeDesc:`Choose Mark in Download settings so clicking download only marks titles as downloaded locally.`,stepLevelCheckinTitle:`Account level & check-in`,stepLevelCheckinDesc:`Open Personal Center to check in daily for score, and tap the info icon beside Account level to view level rules.`},announcement:{label:`Announcement`,badge:`Notice`,close:`Dismiss announcement`},changelog:{title:`What’s New`,latest:`Latest`,typeFeat:`New`,typeOpt:`Improved`,typeFix:`Fixed`,guideTitle:`Feature walkthrough`,guideDesc:`Take a quick guided tour of the latest additions`,replayGuide:`Start tour`,guideDescSteps:`A quick tour of {n} new features in this release`,guideNone:`No feature tour for this release`,prevRelease:`Newer release`,nextRelease:`Older release`,r26_i1_d:`Added a Submission history tab inside Submit Links so you can track review status, filter past submissions, and withdraw items under review`,r26_i2_d:`Submitted links now earn daily bonus contribution points when downloaded by other users (up to 50 points per link, 20 points per day)`,r26_i3_d:`Added Dislike and delete-own-comment actions to comments; dislikes switch cleanly with likes and never deduct the author’s points`,r26_i4_d:`Added Batch unmark downloaded to the multi-select bar and Batch Actions dialog with quick undo`,r26_i5_d:`Redesigned mobile layout with full-page bottom tabs (Library, Actors, Lists, Saved, Me), collapsible sub-sorts, and a cleaner Profile hub`,r26_i6_d:`Searching while in Recommended mode now shows full search results without recommendation exclusions and restores Recommended when cleared`,r26_i7_d:`Sped up batch link copying for filtered results so large copies finish reliably without hitting rate limits`,r26_i8_d:`Fixed link copy failures on iOS devices during scriptless 115 / PikPak paste downloads, batch copy, and multi-select copy`,r26_i9_d:`Fixed an issue where copying large filtered batches occasionally showed a manual-copy error message`,r26_i10_d:`Fixed an issue where tapping Copy link occasionally produced no response`,r25_i1_d:`Added PikPak to download settings for offline magnet and ed2k downloads with matching Chinese subtitles (requires the latest Tampermonkey script)`,r25_i2_d:`Added a Release date / Date added switch under the Date filter tab so you can filter titles by when they were added`,r25_i3_d:`Copied or downloaded links that are later removed after review now grant +1 monthly bonus download quota, used automatically after daily quota runs out`,r25_i4_d:`Added a Remove from list batch action with undo when multi-selecting titles inside your own lists`,r25_i5_d:`Added a top announcement bar on the home page for site notices with one-click dismiss`,r25_i6_d:`Opening Filters inside a list now keeps the current list scope so you can filter titles directly within that list`,r25_i7_d:`Improved Refresh in Recommendations and Similar titles on detail pages to reduce repeats and surface more same-genre works across different actresses`,r25_i8_d:`Repositioned the Broken report button in the resource dialog to prevent accidental taps, and opened broken-link reports 72 hours after a link is added`,r25_i9_d:`Expanded movie metadata coverage for amateur releases, directors, and genres`,r25_i10_d:`Fixed occasional blank screens or scroll jumps when returning from a movie detail page to the list`,r25_i11_d:`Fixed the list reloading unexpectedly and lagging when switching back to the browser tab`,r25_i12_d:`Fixed the mobile top bar flickering when scrolling quickly on pages with very few search results`,r24_i1_d:`Added a Broken report button with live count in the resource dialog; click to report or cancel`,r24_i2_d:`Added a one-click clear button to the top search box and actor filter input`,r24_i3_d:`Search and filters now match across Simplified and Traditional Chinese`,r24_i4_d:`Daily download quota now counts only successful downloads once per movie per day, and batch downloads skip already-downloaded items without using quota`,r24_i5_d:`Raised the hourly link submission limit to 1,000 so submitting large batches is less likely to hit rate limits`,r24_i6_d:`Fixed some saved or downloaded works still appearing when hidden, and older works resurfacing when your list grows large`,r24_i7_d:`Fixed letter-plus-digit prefix codes like “T38-078” not being recognized when submitting links`,r24_i8_d:`Fixed toast notifications appearing behind open dialogs`,r23_i1_d:`Added a Solo filter under Links to show only single-actress works`,r23_i2_d:`Empty search results for missing codes now include a one-tap Add to Watchlist button`,r23_i3_d:`Contribution score now also rewards public lists, quality comments, check-in streaks, and completing your profile`,r23_i8_d:`Added “Download subtitles to the same folder” in Download settings to automatically save Chinese subtitles alongside downloads on 115, aria2, or CloudDrive2 (requires updating the Tampermonkey script to the latest version)`,r23_i4_d:`Blocking an actor now hides only their solo works, leaving multi-actor releases visible`,r23_i5_d:`Checking release status for large Watchlists is now smoother and more reliable`,r23_i6_d:`Fixed returning from a detail page reloading or flashing the list, preserving your scroll position`,r23_i7_d:`Fixed lag when expanding the sidebar list with many favorite actors`,r22_i1_d:`Added a Date tab in Filters with quick presets, single-day or range selection, and fast month/year jumps`,r22_i2_d:`Added a Mark option first in Download settings to mark titles as downloaded locally without starting downloads`,r22_i3_d:`Added Account level and contribution score in Personal Center, earned from submissions, feedback, and daily check-ins`,r21_i1_d:`New Watchlist lets you track upcoming codes, shows a count when available, and syncs across devices`,r21_i2_d:`Tap Favorites in the sidebar to view works from all favorite actors; the side button expands or collapses the list`,r21_i3_d:`Saved page now sorts by date added, showing the newest saves first by default`,r21_i4_d:`Added Not Interested across main lists and similar items on detail pages, with a quick clear option in Settings`,r21_i5_d:`Videos with multiple downloads now prompt you to pick one before downloading, with a do-not-ask-again option`,r21_i6_d:`Renamed Want to Saved across the app to match the sidebar terminology`,r21_i7_d:`Hide downloaded and Hide saved now apply inside playlists too, and filtering on an actor page keeps the current actor`,r21_i8_d:`Fixed short mobile notifications breaking codes across two lines`,r21_i9_d:`Fixed the mobile filter sheet automatically opening the keyboard and covering options`,r0_i1_d:`Sign up and sign in with email. Once signed in, your data saves to the cloud automatically and shows up on any device`,r0_i2_d:`Switch the appearance theme in Settings: dark, light, or follow system`,r0_i3_d:`Double-click "Added" to clear the downloaded mark and add it again later`,r0_i4_d:`The last avatars and names in the left favorites bar no longer flash gray on refresh`,r0_i5_d:`Tap the author in a list to see all of their public lists`,r1_i1_d:`Enable the new toggle in Settings to remove titles from Wishlist once downloaded`,r1_i2_d:`Remove all titles in the current Wishlist view in one click, with Undo support`,r1_i3_d:`When search hits hidden items, a compact bar appears at the top so you can expand them`,r1_i4_d:`Open What’s New from the top bar anytime to read updates or replay the walkthrough`,r1_i5_d:`Hide downloaded and wishlist separately; toggling download or wishlist no longer jumps the page`,r1_i6_d:`Improved page opening, searching, and paging speed across the site`,r1_i7_d:`Using Filter, actress, studio, or search from Wishlist, lists, or detail pages now clears old filters first`,r2_i1_d:`Switch Score sort between Today, This week, and This month to spot recent top picks`,r2_i2_d:`Swipe down to close the actress drawer, with compact scroll header and quick action dock`,r2_i3_d:`Unified alternate spellings of the same actress so actress pages show complete results`,r3_i1_d:`View all available links for a title and choose by file size or link type`,r3_i2_d:`Create, bookmark, and share lists, and sync records across devices with a sync code`,r3_i3_d:`Browse preview screenshots right on the detail page and jump to similar titles in one tap`,r3_i4_d:`Streamlined recommendation preferences and dialogs for smoother everyday browsing`,feedbackLabel:`Feedback`,feedbackPlaceholder:`Have an idea or spotted an issue? Share it here…`,feedbackSend:`Send`,feedbackSending:`Sending…`,feedbackWait:`{n}s`,feedbackSent:`Thanks — your feedback was received`,feedbackTooLong:`Up to {max} characters`,feedbackErrEmpty:`Please enter a suggestion or note`,feedbackErrJunk:`Please share a bit more detail`,feedbackErrCooldown:`Too fast — retry in {n}s`,feedbackErrRate:`Too many submissions — try again later`,feedbackErrDup:`Already received the same suggestion`,feedbackErrBlocked:`Feedback is unavailable right now`,feedbackErrFull:`Feedback queue is temporarily full`}},ja:{app:{brand:`ライブラリ`,loadFailed:`読み込み失敗（HTTP {status}）`,offline:`サーバー接続不可`,checkNetwork:`{msg}。通信環境を確認して再試行してください`,retry:`再試行`,language:`言語`,close:`閉じる`,closeEsc:`閉じる（Esc）`,cancel:`キャンセル`,gateFailed:`認証に失敗しました。再試行してください`,gateScript:`認証の読み込みに失敗しました。通信を確認して再試行してください`},header:{actors:`女優`,home:`すべての作品`,search:`品番・タイトル・女優・メーカー・ジャンル`,suggestLabel:`一致するジャンル`,searchShort:`検索`,searchLabel:`作品を検索`,searchTip:`品番・タイトル・女優・メーカー・ジャンル検索。スペース区切り（AND）、ハイフン省略可（例：ssis573）`,searchClear:`検索をクリア`,slashTip:`/ で検索`,want:`保存`,wantCount:`保存（{n} 本）`,wantOn:`すべて表示`,wantOff:`保存のみ`,lists:`リスト`,listsTip:`公開リスト・マイリスト・お気に入りを表示`},mob:{navLabel:`メインナビゲーション`,navHome:`作品`,navProfile:`マイ`,progressWantTitle:`保存の進捗`,progressListTitle:`リスト進捗`,progressCount:`{done} / {total} 本取得済み`,summaryCatalog:`全 {total} 本`,summaryMatched:`{n} / {total} 本`,summaryDownloaded:`取得 {n}`,summaryWanted:`保存 {n}`,verifiedRatio:`確認済み {done} / {total} 本`,nextUp:`残り {n} 本`,allDone:`すべて取得済み`,guestSignInHint:`ログインして保存・リスト・枠を同期`,backToProfile:`戻る`},sort:{group:`並べ替え`,score:`評価`,scoreTitle:`総合評価`,scoreDesc:`多要素アルゴリズムによる総合評価順`,trending:`人気`,trendingTip:`人気`,scoreWindowGroup:`評価の期間`,scoreWindow_24h:`今日`,scoreWindow_7d:`今週`,scoreWindow_30d:`今月`,scoreDesc_24h:`直近24時間の高評価を優先 · 多要素アルゴリズム評価順`,scoreDesc_7d:`直近7日間の高評価を優先 · 多要素アルゴリズム評価順`,scoreDesc_30d:`直近30日間の高評価を優先 · 多要素アルゴリズム評価順`,recommend:`おすすめ`,recommendTip:`パーソナライズ推薦`,recommendCurrent:`{by}（有効）`,date:`日付`,added:`登録`,addedTip:`登録日時`,wantAdded:`追加`,wantAddedTip:`保存に追加した順`,size:`サイズ`,code:`品番`,comments:`コメント`,commentsTip:`コメント数`,manyFew:`多い順`,fewMany:`少ない順`,highLow:`高い順`,lowHigh:`低い順`,newOld:`新しい順`,oldNew:`古い順`,bigSmall:`大きい順`,smallBig:`小さい順`,za:`Z→A`,az:`A→Z`,by:`{field}順`,current:`{by}（{dir}）・再クリックで反転`},status:{group:`確認状態`,all:`すべて`,ok:`確認済み`,pending:`未確認`,allTip:`すべて`,okTip:`Jasna 一覧に掲載（情報・リンク確認済）`,pendingTip:`Jasna 一覧未掲載（要確認）`},list:{skip:`作品へ移動`,moreTools:`その他の操作`,main:`作品`,heading:`作品一覧`,loading:`読み込み中…`,pageFailed:`読み込み失敗。再試行してください`,batchFailed:`一括リスト読み込み失敗。再試行してください`,found:`{n} 件`,result:`<b>{n}</b> / {total} 件`,updated:`更新：{time}`,updatedTip:`最終追加：{time}`,nyaaOk:`nyaa 同期：{time}（+{n}）`,nyaaFail:`nyaa 同期：{time}（失敗）`,clearActor:`女優解除：{name}`,noResults:`「<b>{q}</b>」に一致する作品はありません`,noneHere:`該当する作品がありません`,searchScope:`品番・タイトル・女優・メーカー・ジャンルに対応（AND 検索）`,clearSearch:`検索クリア`,anyActor:`すべての女優`,anyStatus:`すべての状態`,searchAll:`すべてから探す`,pager:`ページ切り替え`,prevPage:`前のページ`,nextPage:`次のページ`,pageOf:`{n} ページ`,pageSummary:`{page} / {total} ページ`,jumpPage:`ページ番号へ移動`,jumpBtn:`移動`,hiddenFolded:`非表示の作品が <b>{n}</b> 件折りたたまれています（{scope}）`,hiddenFoldedAll:`検索結果の非表示作品が <b>{n}</b> 件折りたたまれています（{scope}）`,hiddenScopeDownloaded:`追加済`,hiddenScopeWanted:`保存`,hiddenScopeDismissed:`興味なし`,hiddenScopeBoth:`追加済 / 保存`,hiddenShow:`非表示項目を表示`,hiddenHide:`非表示項目を折りたたむ`,hiddenMore:`非表示項目をさらに読み込む（残り {n} 件）`,hiddenFailed:`非表示項目の読み込みに失敗しました`},want:{title:`保存`,stopping:`停止中…`,adding:`追加中`,stop:`停止`,progress:`進捗`,doneOk:`<b>{n}</b> 件追加`,doneExisted:`（うち既存 {n} 件）`,doneUnknown:`・要確認 <b>{n}</b> 件`,doneFailed:`・失敗 <b>{n}</b> 件`,doneSkipped:`・未送信 {n} 件`,retryFailed:`失敗を再試行（{n}）`,markAdded:`済みにする`,resendUnknown:`未受信・再送`,gotIt:`OK`,empty:`保存リストは空です`,hintBefore:`表紙右上の`,hintAfter:`で追加`,hoverOnly:`（ホバーで表示）`,browse:`作品一覧へ`,removed:`削除：{code}`,cleared:`{n} 件を削除`,removeAsk:`「保存」から外す`,cleanRemovedBtn:`削除済み {n} 件を整理`,saveSkippedRemoved:`削除済みの {n} 件をスキップしました`,filterFavBtn:`保存のみ`,undo:`元に戻す`},resume:{region:`前回の閲覧`,title:`前回の位置に戻る`,backTitle:`さっきの位置に戻る`,go:`ここに戻る`,dismiss:`閉じる`,gone:`{code} は一覧にありません`,search:`「{q}」`},card:{scoreTip:`評価数・登録時期・状態・コメント熱量・リスト収録で補正（未確認は減点）。{raw}（{n} 件）`,scoreBuzz:`；コメント {people}・いいね {likers}（+{bonus}）`,scoreList:`；リスト収録 {lists} 人（+{bonus}）`,addedAt:`登録：{time}`,feedback:`報告`,feedbackTip:`非 LTX を報告`,feedbackOf:`{code} を報告`,subtitle:`字`,subtitleTip:`中国語字幕（subtitlecat・機械翻訳中心）`,subtitleOf:`{code} 中国語字幕をダウンロード`,add:`ダウンロードに追加`,addShort:`追加`,adding:`追加中…`,added:`追加済み`,addedHover:`ダブルクリックで解除`,failed:`失敗 · 再試行`,unknown:`要確認`,addedTip:`追加済み・ダブルクリックでダウンロード済み解除`,addedDblClickHint:`「追加済み」をダブルクリックすると解除できます`,failedTip:`失敗：{msg}（クリックで再試行）`,unknownTip:`要確認：{msg}（ダウンローダーで確認後、ダブルクリックで再送）`,unknownHint:`まずダウンローダーで {code} を確認してください。済みにするかダブルクリックで再送できます`,copyPrompt:`手動でコピーしてください：`,copied:`{code} をコピー`,copiedSingle:`{code} をコピー · ダブルクリックでリソース画面を開く`,viewCover:`{code} 表紙`,notFound:`情報なし`,fetching:`取得中`,noCover:`表紙なし`,wantAdd:`保存に追加`,wantRemove:`保存から外す`,shots:`スクリーンショット`,shotsOf:`{code} の画像`,pending:`未確認`,pendingTip:`Jasna 一覧未掲載（要確認）`,votes:`{n} 件`,score:`評価`,detail:`詳細`,detailTip:`{site} で開く`,detailOf:`{code} を {site} で開く`,copy:`コピー{label}`,copying:`コピー中…`,pendingLink:`未確認：{name}`,quarantined:`確認中`,quarantinedLink:`確認中：{name}`,copyLinks:`リンクをコピー`,copyCode:`品番をコピー`,copyCodeOf:`{code} をコピー`,codeCopied:`コピー済`,copyActor:`女優名をコピー`,copyActorOf:`{name} をコピー`,makerOf:`メーカー：{name}`,magnet:`マグネット`},comments:{title:`コメント`,openOf:`{code} のコメント`,countOf:`{n} 件のコメント`,placeholder:`コメントを書く…`,send:`投稿`,sending:`投稿中…`,wait:`{n} 秒`,hint:`Ctrl + Enter`,rules:`マナーを守りリンク投稿禁止`,empty:`コメントはまだありません`,loading:`読み込み中…`,loadFailed:`読み込み失敗`,retry:`再試行`,me:`自分`,guest:`ゲスト {id}`,tooLong:`{n} 文字まで`,sortLabel:`並び順`,sortHot:`人気順`,sortNew:`新着順`,like:`いいね`,likeOf:`いいね（{n}）`,likes:`いいね {n}`,dislikeOf:`よくないね（{n}）`,dislikes:`よくないね {n}`,more:`展開`,less:`閉じる`,delete:`削除`,deleteConfirm:`削除しますか？`,deleteCancel:`キャンセル`,deleting:`削除中…`,deleted:`コメントを削除しました`,errCooldown:`{n} 秒後に再投稿`,errRate:`操作が多すぎます。後でお試しください`,errPerItem:`本日の上限に達しました`,errDup:`重複投稿はできません`,errBusy:`混み合っています。後でお試しください`,errLinks:`リンク禁止（「リンク登録」を使用）`,errJunk:`短すぎます`,errTooLong:`最大 {max} 文字`,errOrigin:`ページを更新してください`,errGone:`削除されました`,errOwn:`自分のコメントは対象外です`,errForbidden:`自分のコメントのみ削除できます`,errLikeIp:`このネットワークの上限に達しました`,pager:`ページ`,prev:`前のページ`,next:`次のページ`,pageOf:`{n} ページ`},viewer:{cover:`表紙`,coverOf:`{code} の表紙`,coverAlt:`{code} の表紙`,shots:`スクリーンショット`,shotsOf:`{code} の画像`,original:`元画像`,originalTip:`元画像を新しいタブで開く`,loading:`読み込み中…`,failed:`読み込み失敗：`,openOriginal:`元画像を開く`},favs:{title:`お気に入り`,addTip:`{name} をお気に入り`,removeTip:`{name} を解除`,newTip:`+{n} 件`,viewAllTip:`お気に入り女優すべての作品を表示`,collapseTip:`お気に入りリストを折りたたむ`,expandTip:`お気に入りリストを展開`,emptyTip:`お気に入り女優がいません。星マークから追加できます`,viewingAll:`お気に入り女優 {n} 名すべての作品を表示中`,chip:`お気に入り女優（{n}）`,clearAll:`お気に入り女優の絞り込みを解除`,filterWantBtn:`お気に入り女優`,emptyCleared:`お気に入り女優が空になったため一覧に戻りました`},blacklist:{title:`非表示`,addTip:`{name} をブロック`,removeTip:`{name} のブロックを解除`,collapseTip:`非表示リストを折りたたむ`,expandTip:`非表示リストを展開`,confirmTitle:`この女優をブロックしますか？`,confirmDesc:`単体作品がメイン一覧から非表示になります（複数女優の共演作は対象外）。左メニューの「非表示」からいつでも解除できます。`,confirmWorks:`{n} 作品を収録`,confirmBtn:`ブロックする`,blockedToast:`{name} をブロックしました（メイン一覧に表示されません）`,unblockedToast:`{name} のブロックを解除しました`},time:{years:`{n} 年前`,months:`{n} か月前`,days:`{n} 日前`,hours:`{n} 時間前`,minutes:`{n} 分前`,seconds:`{n} 秒前`},random:{open:`ランダム`,tip:`ランダム順`,again:`再シャッフル（並べ替えで解除）`},filter:{open:`絞り込み`,openTip:`絞り込み`,title:`絞り込み`,genres:`ジャンル`,searchGenres:`ジャンル検索`,clear:`クリア`,show:`{n} 本表示`,noMatch:`該当なし`,removeGenre:`解除：{name}`,makers:`メーカー`,searchMakers:`メーカー検索`,anyMaker:`すべてのメーカー`,removeMaker:`解除：{name}`,linkType:`リンク`,removeType:`解除：{name}`,subtitle:`字幕`,hasSubtitle:`中国語字幕あり`,removeSubtitle:`解除：中国語字幕あり`,solo:`単体作品`,soloTip:`女優 1 名のみ出演の作品を表示`,removeSolo:`解除：単体作品`,t98:`98堂`,t98Tip:`ED2K に 98T を含むリソースのみ表示`,removeT98:`解除：98堂`,fourK:`4K`,fourKTip:`12GB 超の 4K リソースのみ表示`,removeFourK:`解除：4K`,downloaded:`ダウンロード済み`,downloadedTip:`ダウンロード済みの作品のみ表示`,removeDownloaded:`解除：ダウンロード済み`,date:`日付`,dateFieldLabel:`日付の種類`,dateFieldRelease:`発売日`,dateFieldAdded:`登録日時`,removeDate:`日付解除：{range}`,datePresets:`クイック選択`,dateLast7:`直近 7 日`,dateLast30:`直近 30 日`,dateLast90:`直近 90 日`,dateThisMonth:`今月`,dateThisYear:`今年`,dateLastYear:`昨年`,dateFrom:`開始日`,dateTo:`終了日`,dateClear:`日付をクリア`,datePrev:`前へ`,dateNext:`次へ`,dateToday:`今日`,dateWholeMonth:`月全体を選択`,dateWholeYear:`{year} 年全体を選択`,dateHint:`1 日目で開始日、2 日目で終了日を指定。同じ日を 2 回クリックすると単日絞り込み`,catAll:`すべて`,cat_c1:`テーマ`,cat_c2:`キャラクター`,cat_c3:`コスチューム`,cat_c4:`体型`,cat_c5:`行為`,cat_c6:`プレイ`,cat_c7:`その他`,catSelected:`{n} 選択`},batch:{open:`一括操作`,searchTitle:`「{q}」`,openTip:`{count} 件をコピーまたはダウンロード`,title:`一括操作`,summary:`{count} 本 · リンク {n} 件`,total:`合計 {size}`,unknownMagnet:`マグネット {n} 件（サイズ不明）`,copyTitle:`すべてのリンクをコピー`,copyReady:`準備済みのリンクをコピー`,copyTapAgain:`リンクの準備が完了しました。もう一度タップしてコピー`,clearsWant:`追加済は「保存」から削除（コピー後は選択可）`,clearsWantManual:`コピー後に「保存」から削除可能`,copyDesc:`{n} 件のリンク（1行1件）`,copied:`{n} 件コピー済`,addTitle:`まとめてダウンロードに追加`,addDesc:`{count} 本を送信（{size}）`,addSkip:`{n} 本スキップ`,addDone:`すべて追加済み`,markTitle:`まとめてダウンロード済みにする`,markDesc:`{count} 本をダウンロード済みに記録`,markDone:`すべて記録済み`,marked:`{n} 本をダウンロード済みにしました`,markedCleared:`{n} 本をダウンロード済みにし、保存から {cleared} 本を削除しました`,unmarkTitle:`ダウンロード済みを一括解除`,unmarkDesc:`{count} 本のダウンロード済みを解除`,unmarkNone:`ダウンロード済みの作品がありません`,unmarked:`{n} 本のダウンロード済みを解除しました`,removeWantTitle:`保存から一括削除`,removeWantDesc:`表示中の {count} 本を保存から削除`,scriptOn:`スクリプト検出済 → {name}`,scriptOff:`スクリプトなし：コピー後に 115 を開きます`},actors:{title:`女優`,close:`閉じる`,collapse:`女優一覧を閉じる`,expand:`女優一覧を開く`,filter:`女優を検索`,filterLabel:`女優名で絞り込み`,all:`すべて`,noMatch:`「{q}」に一致する女優なし`,unknown:`（不明）`},submit:{open:`リンクを登録`,short:`登録`,links:`リンク`,placeholder:`1行に1つの ed2k・マグネット（品番を自動認識）`,lines:`{n} 行`,unrecognized:`{n} 行未認識`,notSubmitted:`未登録`,tooSmall:`{n} 件が 2G 未満`,autoRejected:`自動却下`,submitting:`登録中…`,submit:`登録`,errOffline:`接続エラー。通信環境を確認してください`,errHttp:`失敗（HTTP {status}）`,lead:`管理者承認後にライブラリへ追加されます`,approved:`{n} 件を即時登録`,sent:`{n} 件を審査待ちへ送信`,known:`{n} 件は登録済みまたは承認待ち`,tooMany:`最大 {n} 行まで`,errRate:`送信制限中。後でお試しください`,errOpenQuota:`承認待ち投稿の上限に達しました。審査後に再度お試しください`,bareMagnetTitle:`マグネットリンクに対応する品番を入力`,codePlaceholder:`品番（例: SSIS-001）`,codeInputLabel:`{hash} の品番を入力`,errMissingCode:`品番のないマグネットリンクに品番を入力してください`,errInvalidCode:`品番の形式が正しくありません（例: SSIS-001）`,tabSubmit:`リンク登録`,tabHistory:`投稿履歴`,viewHistory:`履歴を見る`,refresh:`更新`,filterAll:`すべて`,statusPending:`審査待ち`,statusApproved:`承認済み`,statusAuto:`自動登録`,statusRejected:`却下`,statusRemoved:`削除済み`,statusQuarantined:`確認中`,withdraw:`取り下げ`,withdrawConfirm:`取り下げますか？`,withdrawn:`{code} を取り下げました`,withdrawFailed:`取り下げに失敗しました`,historyEmpty:`投稿履歴はまだありません`,historyEmptyHint:`投稿したリンクと審査状況がここに表示されます`,historyFilterEmpty:`この状態の履歴はありません`,goSubmit:`リンクを登録`,loadMore:`もっと見る`,loading:`読み込み中…`,retry:`再試行`,submittedAt:`投稿: {time}`,reviewedAt:`審査: {time}`,historyGuestTip:`ログインすると複数端末で履歴を同期できます`},p115:{scriptOn:`スクリプト有効`,scriptOff:`スクリプト未検出`,step1:`<a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">Tampermonkey</a> をインストール`,step2:`「ダウンロード」で Tampermonkey のインストール画面を開いて確定（ファイル保存のみの場合は <code>ltx-115.user.js</code> を拡張画面へドラッグまたはコード貼付。Chrome は「ユーザースクリプトを許可」を有効化）`,download:`ダウンロード`,copyCode:`コードをコピー`,tip3:`認証要求時は 115 にログイン後、Web 版クラウドで1件手動追加してください`,copiedScript:`コピーしました。Tampermonkey で新規保存してください`,copyScriptFailed:`コピー失敗。「ダウンロード」をご利用ください`,noResponse:`スクリプト応答なし`,copiedOne:`{code}（{n}件）をコピーしました。115 クラウドへ貼り付けてください`,copiedMany:`{count}作（{n}件）をコピーしました。115 クラウドへ貼り付けてください`,copyFailed:`コピー失敗`,added:`{code} 追加済（{msg}）`,addedRemovedWant:`{msg} · 保存から削除済`,existed:`{code} は既存リソースのためダウンロード済みに設定（{msg}）`,addFailed:`{code} 失敗：{msg}`,addUnknown:`{code} 要確認：{msg}（ダウンローダーを確認してください）`,lateAdded:`{code} の遅延応答を受信し追加済みに更新しました`,unmarked:`{code} のダウンロード済みを解除しました`,allDone:`すべて追加済み`},dl:{title:`ダウンロード設定`,method:`方法`,setDefault:`デフォルトにする`,default:`デフォルト`,methodMark:`マーク`,noteMark:`ダウンロードを開始せず、ローカルでダウンロード済みとしてマークします。「追加済み」をダブルクリックで解除`,statusMark:`ダウンロード済みとしてマークのみ`,addTipMark:`ダウンロード済みとしてマーク`,markedOne:`{code} をダウンロード済みにしました`,note115:`ログイン中の 115 アカウントへオフライン追加（ed2k / マグネット対応）`,dir115:`保存フォルダ ID（任意）`,dir115Hint:`115 フォルダ URL の cid= 以降の数字`,notePikpak:`ログイン中の PikPak アカウントへオフライン追加（マグネット / ed2k 対応）`,pikpakDir:`保存フォルダ ID（任意）`,pikpakDirHint:`空欄で既定の保存先。PikPak フォルダ URL または末尾の ID を入力可能`,pikpakTip:`このブラウザで mypikpak.com にログインし一度再読み込みして認証を同期してください（スクリプト未導入時はコピーして PikPak を開きます）`,pikpakCopiedOne:`{code}（{n} 件）をコピーしました。PikPak のクラウドダウンロードに貼り付けてください`,pikpakCopiedMany:`{count} 件（{n} リンク）をコピーしました。PikPak のクラウドダウンロードに貼り付けてください`,noteAria2:`aria2 経由で BT タスクをダウンロードします`,noteQbit:`qBittorrent 経由で BT タスクをダウンロードします`,noteCd2:`CloudDrive2 経由でマウント済みクラウドへオフライン追加します`,rpc:`RPC アドレス`,secret:`RPC シークレット（任意）`,dir:`保存フォルダ（任意）`,webui:`Web UI アドレス`,username:`ユーザー名`,password:`パスワード`,category:`カテゴリ（任意）`,cd2Url:`サーバーアドレス`,cd2Dir:`保存フォルダ`,cd2DirHint:`クラウドのフルパス（例：/115/Downloads、未作成なら自動作成）`,cd2Token:`API トークン（推奨・任意）`,cd2TokenHint:`オフライン追加権限が必要（自動作成・字幕保存にはフォルダ/ファイル書込権限も必要）。空欄時はアカウント認証`,cd2Username:`ユーザー名（トークン未入力時）`,cd2Password:`パスワード（トークン未入力時）`,test:`接続テスト`,testing:`接続中…`,testOk:`接続：{msg}`,createDir:`フォルダを作成`,creatingDir:`作成中…`,askResource:`複数リソースのダウンロード前に選択を表示`,askResourceTip:`複数リンクがある作品はダウンロード前に選択ダイアログを開く`,downloadSubtitle:`字幕を同じフォルダに同時ダウンロード`,downloadSubtitleTip:`中国語字幕がある場合、動画と同じ保存フォルダに自動保存します（115 / PikPak / aria2 / CloudDrive2 対応）`,localOnly:`設定はこのブラウザにのみ保存されます`,disclaimer:`ダウンロードはご自身の環境で実行され、当サイトはファイルを保持しません。法令を遵守し自己責任でご利用ください`,lead:`ブラウザ制限のためスクリプト経由でローカル送信します（第三者サーバー不経由）`,step3:`115.com にログイン後に再読み込みし、上に「スクリプト有効」と出れば完了`,step3Pikpak:`このブラウザで mypikpak.com（または mypikpak.net）にログインし一度再読み込みして同期後、本ページを再読み込みして「スクリプト有効」と出れば完了`,tip1:`初回のアクセス許可は「常に許可」を選択`,statusOld:`スクリプトが古いため最新版へ更新してください`,needScript:`{name} には最新スクリプトが必要です`,openSettings:`設定を開く`,addTip:`{name} に追加`,chooseFirst:`先にダウンロード方法を設定してください`,notChosen:`未設定`,guide:`ダウンロード方法を選択してください`,guideDone:`保存しました。閉じてから再度お試しください`},prefs:{title:`設定`,groupBrowse:`閲覧`,groupCard:`カード表示`,subCover:`カバー`,subMeta:`情報`,subFilter:`絞り込み・連動`,groupManage:`ダウンロード・データ`,cleanNames:`ファイル名整理`,cleanNamesTip:`品番と拡張子のみ残す`,removeWantedOnDownload:`追加で保存解除`,removeWantedOnDownloadTip:`ダウンロード追加・済みにすると「保存」から自動削除`,originalTitle:`原題`,originalTitleTip:`日本語の原題を表示`,showAdded:`登録日時`,showAddedTip:`カードに登録日時を表示`,hideDownloaded:`追加済を隠す`,hideDownloadedTip:`追加済作品を一覧から隠す（次回更新で非表示）`,hideWanted:`保存を隠す`,hideWantedTip:`保存作品を一覧から隠す（保存ページでは表示、次回更新で非表示）`,dmmCover:`DMM ジャケット`,dmmCoverTip:`常に DMM ジャケットを使用`,cleanCover:`クリーン表示`,cleanCoverTip:`カバーにカーソルを合わせるまで番号とボタンを非表示（評価は常時表示）`,showDetail:`詳細リンク`,showDetailTip:`JavDB / JavBus / AVBase リンクを表示`,showSubtitle:`字幕マーク`,showSubtitleTip:`中国語字幕バッジを表示`,browseMode:`表示モード`,browseModeTip:`無限スクロールまたはページ切り替え`,browseWaterfall:`無限`,browsePagination:`ページ`,coverMode:`ジャケット表示`,coverModeTip:`縦長または横長で表示`,coverPortrait:`縦長`,coverLandscape:`横長`,theme:`外観テーマ`,themeDark:`ダーク`,themeLight:`ライト`,themeSystem:`システム連動`,themeSystemShort:`自動`},profile:{title:`マイページ`,blockedBadge:`ブロック済み`,blockedNoticeTitle:`このアカウントはブロックされています`,blockedNoticeDesc:`規約違反により、投稿・フィードバック・コメント・リスト・いいね・プロフィール変更が制限されています。`,dataTitle:`現在のデータ`,statWant:`保存作品`,statAdded:`取得済み`,statFav:`お気に入り`,statMyLists:`自分のリスト`,statSavedLists:`保存リスト`,contribTitle:`貢献値`,contribScore:`貢献値`,contribSubmissions:`投稿リソース`,contribFeedback:`フィードバック`,contribApproved:`承認 {n}`,contribAccepted:`採用 {n}`,contribRule:`投稿 +{sub} · 報告 +{fb}`,level_lv1:`ビギナー`,level_lv2:`エクスプローラー`,level_lv3:`コントリビューター`,level_lv4:`ベテラン`,level_lv5:`ガーディアン`,level_lv6:`レジェンド`,levelRemain:`あと {n} で Lv.{next}`,levelMax:`最高レベル`,levelNextTip:`Lv.{level} {name} · 現在 {score} / {next}（あと {remaining} でレベルアップ）`,levelMaxTip:`Lv.6 レジェンド · 現在 {score}（最高レベル）`,levelRulesTitle:`ルール`,accountLevel:`アカウントレベル`,levelColLevel:`レベル`,levelColName:`称号`,levelColScore:`必要貢献値`,levelEarnTitle:`獲得方法`,levelEarnSubDesc:`承認または自動登録後に加算`,levelEarnFbDesc:`報告が採用された後に加算`,levelTableTitle:`レベル`,contribCheckin:`デイリーチェックイン`,contribDownloads:`投稿ダウンロード`,contribDownloadPts:`DL +{n}`,contribPublicList:`公開リスト`,contribComment:`良質コメント`,contribAccount:`アカウント設定`,checkinBtn:`チェックイン`,checkinTodoTip:`本日未チェックイン — クリックしてチェックイン`,checkedInToday:`完了`,checkinDoneToast:`チェックイン完了（貢献値 +{n}）`,checkinAlreadyToast:`本日はチェックイン済みです`,checkinFailed:`チェックインに失敗しました`,levelEarnListDesc:`10 作品以上 · 最大 15 件（1 日 2 件）· 有効いいね +0.5`,levelEarnCommentDesc:`15 文字以上重複不可 · 1 日 5 件 · 有効いいね +0.5`,levelEarnCheckinDesc:`1 日 1 回 · 7 日連続 +5 · 30 日 +20`,levelEarnAccountDesc:`メール連携 +3 · ニックネーム +3`,levelEarnDownloadDesc:`毎日深夜に集計 · 1 日上限 +20 · 月上限 +600`,levelEarnDownloadPts:`≤+20/日`,levelRulesMore:`上限と補足`,levelRulesDetailDownload:`承認済み投稿は累計有効ユニーク DL 数で段階加算（1–10 回 ×0.5・11–50 回 ×0.25・51 回以降 ×0.1、1 件上限 50）。1 日上限 +20・月上限 +600`,levelRulesDetail2:`コメントは 1 作品 1 回・重複本文不可・1 日 5 件まで`,levelRulesDetail3:`メール連携とニックネーム設定は各 1 回のみ`,levelRulesDetail4:`却下・非表示・削除・いいね解除時は対応する貢献値が自動で減算`,defaultUser:`ユーザー {id}`,guestName:`ゲスト`,editName:`ニックネームを変更`,namePlaceholder:`ニックネームを入力`,saveName:`保存`,nameSavedToast:`ニックネームを更新しました`,errNameInvalid:`24文字以内でリンクは入力できません`,errNameTaken:`このニックネームはすでに使われています`,revokeOthersConfirm:`他の {n} 台の端末を解除しますか？`,showAllDevices:`全 {n} 台を表示`,collapseDevices:`折りたたむ`},auth:{entryTip:`ログイン / 新規登録`,modeSwitch:`ログイン、新規登録、復元コードを切替`,loginTab:`ログイン`,registerTab:`新規登録`,recoverTab:`復元コード`,emailLabel:`メールアドレス`,emailHint:`主要メールのみ対応`,emailPlaceholder:`name@example.com`,passwordLabel:`パスワード`,passwordHint:`8文字以上`,passwordPlaceholderLogin:`パスワードを入力`,passwordPlaceholderRegister:`8文字以上で設定`,confirmPasswordLabel:`パスワード（確認）`,confirmPasswordPlaceholder:`パスワードを再入力`,showPassword:`パスワードを表示`,hidePassword:`パスワードを隠す`,recoverLabel:`復元コード`,recoverPlaceholder:`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX`,recoverHint:`復元コードを使って、ローカルまたはクラウドのデータを自動統合します`,loginBtn:`ログイン`,loggingIn:`ログイン中…`,registerBtn:`新規登録`,registering:`登録中…`,recoverBtn:`使用する`,recovering:`復元中…`,loginSuccessToast:`ログインしました`,registerSuccessToast:`登録が完了しました`,recoverSuccessToast:`データを復元・統合しました`,bindEmailBtn:`メールを紐付け`,bindEmailSubmit:`紐付けを確定`,bindingEmail:`紐付け中…`,bindEmailSuccessToast:`メールアドレスを紐付けました`,changePwdBtn:`パスワード変更`,currentPasswordLabel:`現在のパスワード`,currentPasswordPlaceholder:`現在のパスワードを入力`,newPasswordLabel:`新しいパスワード`,confirmNewPasswordLabel:`新しいパスワード（確認）`,changePwdRevokeOthers:`他の端末からもログアウトする`,changePwdSubmit:`パスワードを更新`,changingPwd:`更新中…`,changePwdSuccessToast:`パスワードを変更しました`,changePwdSuccessRevokedToast:`パスワードを変更し、他の端末をログアウトしました`,errCurrentPasswordRequired:`現在のパスワードを入力してください`,errCurrentPasswordInvalid:`現在のパスワードが正しくありません`,errPasswordSame:`現在のパスワードと同じものは設定できません`,errNoEmailBound:`先にメールアドレスを紐付けてください`,forgotPasswordBtn:`パスワードをお忘れですか？`,resetPwdTitle:`リカバリーコードでパスワード再設定`,resetPwdHint:`保存済みのリカバリーコードを入力すると、新しいパスワードを設定し既存セッションをすべてログアウトします`,resetPwdSubmit:`パスワードを再設定`,resettingPwd:`再設定中…`,resetPwdSuccessToast:`パスワードを再設定しました。新しいパスワードでログインしてください`,backToLogin:`ログインに戻る`,goLogin:`ログインへ`,errEmailInvalid:`有効なメールアドレスを入力してください`,errEmailDomain:`このメールは未対応です。主要なメールをご利用ください`,errEmailPlus:`登録用メールアドレスに「+」エイリアスは使用できません`,errEmailTaken:`このメールアドレスはすでに登録されています`,errEmailAlreadyBound:`このアカウントにはすでにメールアドレスが紐付けられています`,errPasswordEmpty:`パスワードを入力してください`,errPasswordLength:`パスワードは 8〜128 文字で入力してください`,errPasswordMismatch:`確認用パスワードが一致しません`,errInvalidCredentials:`メールアドレスまたはパスワードが正しくありません`,errSyncCodeInvalid:`復元コードの形式が正しくないか、見つかりません`,errCaptchaRequired:`人間確認を完了してください`,errCaptchaFailed:`認証に失敗しました。もう一度お試しください`,errCaptchaScript:`認証の読み込みに失敗しました。通信環境を確認してください`,errCaptchaDown:`認証サービスに接続できません。時間をおいて再試行してください`},config:{menuTitle:`設定のインポート / エクスポート`,menuTip:`ローカル JSON 設定の保存と復元`,title:`設定のインポート / エクスポート`,lead:`旧サイトからエクスポートした JSON ファイルを選択するか、設定 JSON を貼り付けてローカルデータと表示設定を復元できます`,importSection:`設定をインポート`,fileBtn:`.json ファイルを選択`,filePicked:`読み込み済み：{name}`,pasteLabel:`設定 JSON`,pastePlaceholder:`エクスポートした設定 JSON を貼り付け（{"app":"jasna-ltx",...}）`,modeLabel:`インポート方法`,modeMerge:`マージして保持（推奨）`,modeMergeDesc:`現在の「保存」「追加済み」「お気に入り俳優」を保持したままインポート項目を追加・設定を反映します`,modeReplace:`完全に上書き`,modeReplaceDesc:`現在のローカル記録を消去し、読み込んだ設定のみで復元します（未記載の項目は初期値に戻ります）`,previewTitle:`解析結果のプレビュー`,previewFrom:`取得元：{source}`,previewTime:`出力日時：{time}`,sourceOrigin:`旧サイト移転ページ`,sourceCurrent:`ローカルバックアップ`,previewEmpty:`インポート可能な設定が見つかりません`,importBtn:`インポートを実行`,importedToast:`設定をインポートしました：{summary}`,clearBtn:`クリア`,exportSection:`現在の設定をバックアップ`,exportDesc:`現在の表示設定・保存リスト・追加済み・お気に入り・ダウンロード設定を JSON として保存できます`,exportBtn:`設定を保存 (.json)`,copyBtn:`設定 JSON をコピー`,copiedBtn:`コピー済み`,exportedToast:`設定ファイルを保存しました`,copiedToast:`設定 JSON をコピーしました`,partWant:`保存 {n} 件`,partAdded:`追加済み {n} 件`,partFav:`お気に入り俳優 {n} 名`,partSavedLists:`保存リスト {n} 件`,partOwnedLists:`リスト編集キー {n} 件`,partFavSeen:`俳優既読数`,partFavOpen:`お気に入り開閉状態`,partPrefs:`表示設定`,partDownload:`ダウンロード設定`,partSort:`並び順`,partResume:`前回の閲覧位置`,partLang:`言語 ({lang})`,listSep:`・`,errEmpty:`設定ファイルを選択するか JSON を貼り付けてください`,errTooLarge:`設定サイズが大きすぎます（上限 2 MB）`,errInvalidJson:`JSON の形式が正しくありません`,errInvalidFormat:`有効な Jasna-LTX 設定ファイルではありません`,errUnsupportedVersion:`未対応の設定ファイルバージョンです`,errEmptyData:`インポート可能な設定項目が含まれていません`,errReadFile:`ファイルの読み込みに失敗しました`},feedback:{send:`報告を送信`,sending:`送信中…`,reported:`報告済み`,sent:`報告を送信しました`,errGone:`対象は削除されました。更新してください`,errDup:`報告済みです`,evTitle:`報告`,evLead:`該当する問題を選択してください`,evNote:`説明`,evTagNotLtx:`非 LTX`,evTagDeadLink:`リンク切れ`,evTag115:`115 でDL不可`,evTagThunder:`Thunder でDL不可`,evTagBt:`BT でDL不可`,evTagInfoError:`作品情報の誤り`,evTagOther:`その他のエラー`,evSelectLinks:`対象リンク（1件以上選択）`},resources:{title:`リソースを選択`,pickDownloadTitle:`ダウンロードするリソースを選択`,pickDownloadHint:`複数のリンクがあります。ダウンロードする版を選んでください`,dontAskAgain:`次回から表示しない（既定リンクを直接ダウンロード）`,count:`全 {n} 件`,openTip:`リソース {n} 件 — クリックして選択`,openOf:`{code} のリソースを選択（全 {n} 件）`,defaultBadge:`既定`,unknownSize:`サイズ不明`,copy:`コピー`,copying:`コピー中…`,copied:`コピー済`,add:`DL追加`,adding:`追加中…`},quota:{guestTier:`ゲスト`,viewRules:`ルールを見る`,kindFavActors:`お気に入り女優`,kindBlockActors:`ブロック女優`,kindExpect:`入荷待ち`,capReached:`{tier} の{kind}上限は {limit} 件です`,upgradeCap:`（{nextTier} で {nextLimit} 件まで拡張）`,dailyReached:`{tier} の本日のDL上限（{limit} 本）に達しました`,dailyReachedShort:`本日のDL上限に達しました`,accessRestricted:`この操作は一時的に利用できません。閲覧やお気に入り管理は引き続き利用できます`,accessRestrictedWithTime:`この操作は一時的に利用できません（約 {m} 分後に回復予定）。閲覧やお気に入り管理は引き続き利用できます`,dailyInsufficient:`{tier} の本日の残枠が不足しています（残 {remaining}/{limit}・今回 {requested} 本）`,upgradeDaily:`（{nextTier} で {nextLimit} 本/日）`,upgradeDailyUnlimited:`（{nextTier} で無制限）`,importExceeded:`インポートする{kind}（{count} 件）が上限（{limit} 件）を超えています`,colDaily:`1日のDL数`,colActorCap:`お気に入り女優枠`,colExpect:`入荷待ち`,unlimited:`無制限`,dailyQuotaLabel:`本日のDL枠`,resetInDH:`あと {d} 日 {h} 時間でリセット`,resetInD:`あと {d} 日でリセット`,resetInHM:`あと {h} 時間 {m} 分でリセット`,resetInH:`あと {h} 時間でリセット`,resetInM:`あと {m} 分でリセット`,resetSoon:`まもなくリセット`,monthlyBonusLabel:`今月の追加枠`,monthlyBonusDesc:`コピー済みリソースが後日削除されると自動で +1、1日枠の消費後に優先使用され、月末にリセット`,monthlyBonusRule:`コピー・ダウンロード済みのリソースが後日報告により削除された場合、今月の追加DL枠を +1 付与します（月末リセット）。1日のDL枠を使い切った後に自動で消費されます`,monthlyBonusAvail:`残 {n}`},expect:{title:`入荷待ち`,btnTip:`入荷待ちの品番を登録`,btnWaitingTip:`入荷待ち（{n} 件）`,btnArrivedTip:`入荷待ちの {n} 本が入荷しました`,btnArrivedLabel:`入荷待ち（{n} 本入荷済）`,arrivedBadge:`{n} 入荷済`,placeholder:`品番を入力（例: SSIS-001、スペース/カンマ区切り可）`,inputLabel:`入荷待ち品番を追加`,add:`追加`,checking:`入荷状況を確認中…`,summaryArrived:`入荷済 {arrived} / 全 {total} 件`,summaryWaiting:`全 {n} 件 入荷待ち`,clearArrived:`入荷済みを整理`,editInputLabel:`品番を編集`,save:`保存`,arrived:`入荷済`,waiting:`待機中`,view:`見る`,viewMovie:`作品詳細を開く`,edit:`編集`,editOf:`{code} を編集`,remove:`解除`,removeOf:`{code} を解除`,emptyTitle:`入荷待ちの品番はありません`,emptyDesc:`気になる品番を登録しておくと、入荷時に右上のベルアイコンに件数が表示されます`,errInvalid:`有効な品番を入力してください（例: SSIS-001）`,errDup:`{code} はすでに登録済みです`,errMax:`最大 {n} 件まで登録できます`,errPartialInvalid:`有効な品番を追加し、無効な {n} 件をスキップしました`,removedToast:`入荷待ちから解除しました：{code}`,clearedArrivedToast:`入荷済みの {n} 件を整理しました`,quickAdd:`入荷待ちに追加`,quickAddedToast:`入荷待ちに追加しました：{code}`,inListView:`入荷待ち登録済 · 見る`},gate:{title:`免責事項`,lead:`本サイトは 18 歳以上対象のアダルトコンテンツを含みます`,i1:`18 歳未満、またはお住まいの地域の法令で禁止されている場合は直ちにご退出ください`,i2:`動画ファイルは一切保存せず、公開情報とリンクの索引のみを提供しています`,i3:`著作権は権利者に帰属します。個人利用に限り商用利用を禁じます`,i4:`本サイト・リンク・スクリプトの利用に伴う責任はすべて利用者に帰属します`,i5:`権利侵害のご連絡は確認次第、速やかに削除対応いたします`,agree:`18 歳以上 · 同意して入る`,leave:`退出`},lists:{title:`リスト`,newList:`新規`,saveFromWant:`保存をリスト化 ({n})`,tabPublic:`広場`,tabMine:`自分の`,tabSaved:`保存済`,searchPlaceholder:`リストを検索…`,sortHot:`人気`,sortNew:`最新`,sortItems:`件数`,publicBadge:`公開`,unlistedBadge:`限定`,itemCount:`{n} 本`,open:`開く`,share:`共有`,sharedCopied:`コピー済`,saveBookmark:`保存`,savedBookmark:`保存済`,edit:`編集`,delete:`削除`,deleteConfirm:`確認削除`,deleted:`削除しました`,exitList:`戻る`,orderBtn:`初期順`,orderTip:`追加順で表示（クリックで反転）`,like:`いいね`,batch:`一括`,addCardTip:`リストに追加`,removeCardTip:`このリストから削除`,removeCardOf:`{code} をこのリストから削除`,pickerTitle:`リストに追加`,pickerTitleMany:`リストに追加（{n} 本）`,pickerNewName:`新規リスト名`,pickerCreateBtn:`作成`,pickerAdded:`「{name}」に追加`,pickerAddedMany:`「{name}」に {n} 本を追加しました`,pickerRemoved:`「{name}」から削除`,pickerRemovedMany:`「{name}」から {n} 本を削除しました`,pickerPartial:`{in}/{total} 収録`,pickerEmpty:`リストがありません`,editorCreateTitle:`新規リスト`,editorEditTitle:`リスト編集`,editorFromWantTitle:`保存をリスト化`,fieldTitle:`タイトル`,fieldTitlePh:`リスト名を入力`,fieldDesc:`説明`,fieldDescPh:`説明（任意）`,fieldVisibility:`公開範囲`,visUnlisted:`限定共有`,visPublic:`公開`,fieldItems:`作品（{n}）`,notePh:`コメント（任意）`,moveUp:`上`,moveDown:`下`,removeItem:`削除`,saveBtn:`保存`,createBtn:`作成`,saving:`保存中…`,createdToast:`作成しました`,savedToast:`保存しました`,emptyPublic:`公開リストはありません`,emptyMine:`リストがありません`,emptySaved:`保存済はありません`,goPlaza:`広場へ`,authorAllTip:`この作成者の公開リストをすべて見る`,authorFilterLabel:`の公開リスト · {n} 件`,authorFilterClear:`作成者の絞り込みを解除`,loadMore:`さらに表示`,notFoundTitle:`リストが見つかりません`,backAll:`すべてに戻る`,emptyItemsInList:`リストは空です`,loadFailed:`読み込み失敗`,opFailed:`操作失敗`,titleTooShort:`{min} 文字以上で入力`,errCooldown:`操作が速すぎます。少し待ってから再試行してください`,errRate:`操作が多すぎます。後でお試しください`,errMaxLists:`リストは最大 {max} 件まで作成できます`,errTooManyItems:`1つのリストには最大 {max} 作品まで登録できます`,errBlocked:`このアカウントは操作が制限されています`,errBusy:`混雑しています。後でお試しください`,errLinks:`リンクは含められません`,errTitleShort:`タイトルは {min} 文字以上で入力してください`,errTitleLong:`タイトルは {max} 文字以内で入力してください`,errTitleInvalid:`有効な文字または数字を入力してください`,errDescLong:`説明は {max} 文字以内で入力してください`,errNoteLong:`コメントは {max} 文字以内で入力してください`,errNotFound:`リストが見つかりません`,errForbidden:`作成者のみ編集できます`,errOwn:`自分のリストにはいいねできません`,errLikeIp:`このネットワークからのいいね上限に達しました`,errCode:`作品が見つかりません`,errNotInList:`この作品はまだリストに含まれていません`,errOrigin:`Web サイトから操作してください`,errVerify:`セキュリティ認証が必要です。ページを再読み込みしてください`,errConflict:`リストが他の端末で更新されました。再読み込みしてからやり直してください`,errClient:`クライアント識別子が無効です。再読み込みしてください`},sync:{recoveryTitle:`復元コード`,recoveryAccountLabel:`復元コードアカウント`,codeStatusEnabled:`有効`,codeStatusNone:`未作成`,codeOneTimeWarn:`復元コードはこの1回のみ表示されます。今すぐコピーして保管してください`,copyCodeBtn:`コピー`,copiedCodeToast:`復元コードをコピーしました`,generateCodeBtn:`復元コードを作成`,generatingCode:`作成中…`,rotateCodeBtn:`再作成`,codeGeneratedToast:`復元コードを作成しました。大切に保管してください`,codeRotatedToast:`復元コードを更新しました。旧コードは無効になります`,rotateConfirmDesc:`再作成すると以前の復元コードは直ちに無効になります`,rotateRevokeOthers:`他の端末も同時にログアウトする`,rotateConfirmBtn:`再作成を確定`,mergeByCodeBtn:`データを復元`,mergeByCodeDesc:`別の復元コードのクラウドデータを現在のアカウントと端末に統合します（元の復元コードはそのまま使えます）`,mergeConfirmBtn:`データを統合`,mergingCode:`統合中…`,mergedCodeToast:`復元コードのデータを現在のアカウントと端末に統合しました`,mergedSameCodeToast:`現在のアカウントデータを同期しました`,devicesTitle:`ログイン中の端末`,deviceCurrent:`この端末`,deviceUnknown:`不明な端末`,deviceLastActive:`最終利用：{time}`,revokeOneBtn:`解除`,revokeOthersBtn:`他の端末をすべて解除`,revokedOneToast:`選択した端末をサインアウトしました`,revokedOthersToast:`他の {n} 台の端末をサインアウトしました`,logoutBtn:`ログアウト`,logoutConfirmBtn:`ログアウト確定`,logoutConfirmDesc:`共有端末のプライバシー保護のため端末内のアカウント記録を消去します。再ログイン時にクラウドから復元されます`,logoutUnsyncedWarn:`未同期の変更が {n} 件あります。強制ログアウトすると破棄されます`,logoutForceBtn:`このままログアウトして消去`,loggedOutToast:`ログアウトしました`,logoutFailed:`ログアウトを確認できません。通信環境を確認して再試行してください`,guestMergeTitle:`端末内のゲストデータが見つかりました`,guestMergeDesc:`ログイン前に未帰属のゲスト記録が {n} 件ありました。現在のアカウントに統合しますか？`,guestMergeBtn:`アカウントに統合`,guestMergeMerging:`統合中…`,guestMergeDiscardBtn:`ゲストデータを破棄`,guestMergeDoneToast:`ゲストデータを現在のアカウントに統合しました`,guestMergeDiscardedToast:`ゲストデータを破棄し、クラウドデータのみ保持しました`,errRate:`試行回数が多すぎます。しばらく待ってから再試行してください`,errRateWait:`試行回数が多すぎます。{n} 秒後に再試行してください`,errBlocked:`このアカウントは操作が制限されています`,errAuthExpired:`セッションの有効期限が切れました。再度ログインしてください`,capacityError:`統合後にカテゴリあたり5万件を超えます。元のデータは保持されています。件数を減らしてください。`,errGeneric:`操作に失敗しました。後でお試しください`},select:{open:`選択`,tip:`複数作品を選択して一括操作（Shift+クリックで範囲選択）`,done:`完了`,count:`<b>{n}</b> 本選択中`,selectPage:`このページを全選択`,unselectPage:`このページを解除`,clear:`クリア`,download:`ダウンロード`,copy:`リンクをコピー`,mark:`取得済みにする`,unmark:`取得済みを解除`,wantAdd:`保存に追加`,wantRemove:`保存から削除`,wantAdded:`{n} 本を保存に追加しました`,list:`リストに追加`,removeFromList:`リストから削除`,removingFromList:`削除中…`,noLinks:`選択した作品に有効なリンクがありません`,cardSelect:`{code} を選択`,cardSelected:`{code} の選択を解除`},recommend:{barPersonalized:`あなたへのおすすめ`,barColdStart:`人気作品を厳選表示中（お気に入り女優や保存リストで精度が向上）`,barQuickPicked:`選択した {n} 件のジャンルで推薦中`,signalSummary:`取得済 {added} · 保存 {want} · お気に入り女優 {fav} · リスト {lists}`,refresh:`入れ替え`,includeWanted:`保存を含む`,includeWantedTip:`オンにすると「保存」に追加済みの作品もおすすめに含めます`,managePrefs:`推薦設定`,coldGuideText:`好みのジャンルを選ぶとすぐにおすすめを最適化できます：`,coldGuideClose:`閉じる`,styleTitle:`おすすめスタイル`,styleDefaultBadge:`標準`,style_familiar:`お気に入り重視`,styleDesc_familiar:`お気に入り女優の作品を多めに表示`,style_balanced:`バランス重視`,styleDesc_balanced:`お気に入り女優と好みに合う他作品をバランスよく表示`,style_explore:`もっと発掘`,styleDesc_explore:`未登録女優の作品を多めに発掘`,style_new_only:`新しい顔ぶれのみ`,styleDesc_new_only:`お気に入り女優の出演作をすべて除外し、出演者が明確な作品のみ表示`,styleFallbackNote:`上位3スタイルでは絞り込み後の作品が少ない場合、お気に入り女優の比率が上限を超えることがあります。「新しい顔ぶれのみ」は常に厳格に除外します。`,scopedViewNotice:`選択中の範囲で表示中`,scopedViewHint:`この範囲を閉じると選択中のおすすめスタイルに戻ります`,strictUnsupportedToast:`現在のサーバーでは「新しい顔ぶれのみ」に対応していません。しばらくしてから再試行するか別のスタイルを選んでください`,strictEmptyTitle:`「新しい顔ぶれのみ」に該当する作品がありません`,strictEmptySub:`スタイルを変更するか絞り込みを解除してください（自動で他スタイルには戻りません）`,changeStyleBtn:`スタイルを変更`,reasonFavActor:`お気に入り女優出演 · {actor}`,reasonFavActorGeneric:`お気に入り女優が出演`,reasonActor:`好み履歴の女優：{actor}`,reasonPreferredGenre:`選択したジャンル「{genres}」`,reasonGenre:`好みに合う「{genres}」`,reasonInferredGenre:`お気に入り女優に多いジャンル`,reasonInferredMaker:`お気に入り女優に多いメーカー：{maker}`,reasonInferredDirector:`お気に入り女優に多い監督：{director}`,reasonGenreTag:`「{genres}」`,reasonMaker:`好みに合うメーカー：{maker}`,reasonDirector:`好みに合う監督：{director}`,reasonSimilarWant:`保存済み作品と{dims}が類似`,reasonSimilarAdded:`取得済み作品と{dims}が類似`,reasonSimilarList:`リストの作品と{dims}が類似`,simDim_genre:`ジャンル`,simDim_maker:`メーカー`,simDim_director:`監督`,simDimSep:`・`,reasonRecentHot:`最近の注目新作`,reasonRecentQuality:`最近の高評価新作`,reasonCurated:`厳選セレクション`,reasonSurprise:`近いジャンルの新しい女優を試す`,reasonSurpriseNew:`未登録女優の高評価作品`,reasonExplore:`高評価発掘`,reasonCold:`厳選セレクション`,reasonSimilar:`類似：{dims}`,dimActor:`同女優`,dimGenre:`ジャンル類似`,dimMaker:`同メーカー`,dimDirector:`同監督`,dismiss:`興味なし`,dismissOf:`{code} を興味なしにする`,dismissConfirmTitle:`「興味なし」にしますか？`,dismissConfirmBtn:`確認`,dismissedToast:`興味なしに設定しました（{code}）`,dismissedLabel:`興味なし済み`,undismissOf:`{code} の「興味なし」を解除`,undismissedToast:`興味なしを解除しました（{code}）`,similar:`類似作品`,similarOf:`{code} に似た作品を見る`,similarTitle:`{code} に似た作品`,similarChip:`類似：{code}`,clearSimilar:`類似作品を閉じる`,clearSimilarOf:`{code} の類似フィルターを解除`,similarEmpty:`類似する未取得の作品が見つかりませんでした`,emptyTitle:`この条件では未視聴のおすすめがありません`,emptySub:`「保存を含む」をオンにするか、推薦設定・絞り込みを見直してください`,profileTitle:`推薦の好み`,profileEmpty:`まだ十分なデータがありません。「おすすめ」や保存・お気に入り追加で自動分析されます`,profileTryBtn:`おすすめを見る`,topGenres:`好みのジャンル`,topActors:`好みの女優`,topMakers:`好みのメーカー`,blockedGenres:`非表示ジャンル`,blockedActors:`非表示女優`,addBlockedGenre:`ジャンルを検索して非表示…`,addBlockedActor:`女優を検索して非表示…`,removeBlock:`{name} の非表示を解除`,noBlocked:`非表示項目なし`,dismissedCount:`興味なし：{n} 本`,clearDismissed:`興味なし履歴をリセット`,viewDismissed:`一覧を見る`,dismissedListTitle:`興味なしリスト`,dismissedListHint:`以下の作品は閲覧とおすすめから非表示です。「再表示」で個別に復元できます`,dismissedSearchPlaceholder:`品番・タイトル・女優を検索…`,dismissedListEmpty:`非表示の作品はありません`,dismissedUnavailable:`削除済みまたは利用不可`,restoreBtn:`再表示`,dismissedCleared:`興味なしリストをすべて解除しました`,clearDismissedConfirm:`{n} 件の「興味なし」履歴をすべて削除しますか？再びおすすめに表示されるようになります。`,clearedDismissedToast:`興味なし履歴をリセットしました`},trending:{title:`人気`,desc:`最近のコミュニティ人気順`,windowGroup:`トレンド期間`,window_24h:`今日`,window_7d:`今週`,window_30d:`今月`,statusLive_24h:`直近24時間のコミュニティ人気 · 更新 {time}`,statusLive_7d:`直近7日間のコミュニティ人気 · 更新 {time}`,statusLive_30d:`直近30日間のコミュニティ人気 · 更新 {time}`,statusLiveNoTime_24h:`直近24時間のコミュニティ人気`,statusLiveNoTime_7d:`直近7日間のコミュニティ人気`,statusLiveNoTime_30d:`直近30日間のコミュニティ人気`,statusMixed_24h:`直近24時間のデータが少ないため長期トレンドで補完中 · 更新 {time}`,statusMixed_7d:`直近7日間のデータが少ないため月間トレンドで補完中 · 更新 {time}`,statusMixed_30d:`直近30日間のデータが少ないため厳選作品で補完中 · 更新 {time}`,statusFallback:`最近の注目作と厳選ピックアップ`,rankAria:`{window}人気ランキング {n} 位`,badgeRising:`急上昇中`,badgeRisingHeat:`今日 {n} 人が注目 · 急上昇`,badgeDownloads:`ダウンロード急増`,badgeDownloadsHeat:`{n} 人が最近取得`,badgeDiscussed:`話題の作品`,badgeDiscussedHeat:`{n} 人がコメント`,badgeListed:`リスト多数収録`,badgeHot:`最近の注目作`,badgeHot24hHeat:`24時間で {n} 人が注目`,badgeHot7dHeat:`今週 {n} 人が注目`,badgeHot30dHeat:`今月 {n} 人が注目`,badgeFallback:`厳選ピックアップ`,badgeTip:`人気（{window}）：{label}`,emptyTitle:`この条件に一致する注目作品がありません`,emptySub:`期間の切り替え、「追加済/保存を隠す」の解除、または絞り込みをクリアしてみてください`,showOwned:`非表示項目を表示`},detail:{back:`戻る`,breadcrumb:`作品詳細パンくず`,home:`ライブラリ`,pageTitle:`作品詳細`,openOf:`{code} の詳細を見る`,share:`共有`,shareCopied:`詳細ページのリンクをコピーしました`,zoomCover:`表紙を拡大`,actors:`出演`,director:`監督`,directorOf:`監督「{name}」を検索`,maker:`メーカー`,date:`発売日`,added:`追加日時`,genres:`ジャンル`,genreOf:`ジャンル「{name}」で絞り込む`,resource:`リソースリンク`,noLink:`ダウンロードリンクがありません`,downloadSubtitle:`字幕`,externalPage:`{site}`,shotsTitle:`プレビュー画像`,shotsFullscreen:`全画面表示`,shotsExpand:`クリックしてすべての画像を見る`,shotsFullSheet:`全体画像`,shotsShowAll:`全 {n} 枚を表示`,shotsShowLess:`折りたたむ`,shotsFrameOf:`{i} / {n} 枚目`,addComment:`コメントを投稿`,commentsJump:`{n} 件のコメント`,listsCount:`{n} 件のリストに収録`,listsTitle:`この作品を含むリスト`,similarTitle:`類似作品`,similarAll:`すべて見る`,notFoundTitle:`品番 {code} が見つかりません`,notFoundDesc:`まだ収録されていないか、削除された可能性があります。`,loadFailed:`作品詳細の読み込みに失敗しました`,seoLoadingDesc:`{code} の表紙・出演・ジャンル・プレビュー画像・コメント・リンクを確認できます。`},guide:{badge:`新機能`,skip:`スキップ`,prev:`戻る`,next:`次へ`,done:`OK`,stepsLabel:`ガイドのステップ`,stepOf:`{i} / {n} ステップ`,stepPrefsTitle:`設定に新しいスイッチ`,stepPrefsDesc:`追加済と保存を別々に非表示にできます。ダウンロード後に保存から自動削除も可能です。`,stepSearchTitle:`隠した作品も検索できます`,stepSearchDesc:`非表示の作品が検索に一致すると上部にまとまり、クリックで開けます。`,stepWantTitle:`保存ページが整理しやすく`,stepWantDesc:`解除してもすぐ再読込せず、一括操作からまとめて削除できるようになりました。`,stepFilterTitle:`どのページからもすぐ絞り込み`,stepFilterDesc:`保存・リスト・詳細から絞り込みや検索をすると、前の条件を消して全作品から探します。`,stepAccountTitle:`メールでログインしてデータを保存`,stepAccountDesc:`ここからメールで登録・ログインできます。ログイン後はお気に入りや保存作品がクラウドに保存され、別の端末でも見られます。`,stepThemeTitle:`外観テーマを選べます`,stepThemeDesc:`設定でダーク、ライト、システム連動を選ぶと、すべてのページにすぐ反映されます。`,stepUnmarkTitle:`ダウンロード済みを取り消せます`,stepUnmarkDesc:`「追加済み」をダブルクリックすると解除でき、あとでまた追加できます。`,stepListAuthorTitle:`作成者のリストをまとめて見る`,stepListAuthorDesc:`リスト詳細で作成者のアイコンか名前をタップすると、その人の公開リストをすべて見られます。`,stepExpectTitle:`入荷待ちの品番を登録`,stepExpectDesc:`待ちたい品番をここに登録すると、入荷時に右上で件数をお知らせします。ログイン時は自動同期されます。`,stepFavAllTitle:`お気に入り女優の作品を一括表示`,stepFavAllDesc:`左の「お気に入り」を押すと全作品を表示でき、右の矢印ボタンで開閉を切り替えられます。`,stepDismissTitle:`いつでも「興味なし」で非表示`,stepDismissDesc:`カードにカーソルを合わせて「興味なし」を押すと非表示にできます。設定から履歴をいつでも消去できます。`,stepMultiDlTitle:`複数リンクは選んでダウンロード`,stepMultiDlDesc:`リンクが複数ある作品はダウンロード前に選択ダイアログが開き、次回から確認しない設定もできます。`,stepDateFilterTitle:`日付絞り込み`,stepDateFilterDesc:`絞り込みの「日付」タブから、クイック期間・単日・日付範囲で作品を検索できます。`,stepMarkModeTitle:`取得済みマークのみ`,stepMarkModeDesc:`ダウンロード設定で「マーク」を選ぶと、クリック時にローカルで取得済みに記録するだけになります。`,stepLevelCheckinTitle:`レベルと毎日チェックイン`,stepLevelCheckinDesc:`マイページで毎日チェックインして貢献値を獲得し、横のアイコンからレベルルールを確認できます。`},announcement:{label:`お知らせ`,badge:`お知らせ`,close:`このお知らせを閉じる`},changelog:{title:`更新履歴`,latest:`最新`,typeFeat:`新機能`,typeOpt:`改善`,typeFix:`修正`,guideTitle:`新機能ガイド`,guideDesc:`最近追加された便利な機能を順番にご案内します`,replayGuide:`ガイドを見る`,guideDescSteps:`この版の新機能 {n} 件をご案内します`,guideNone:`この版にはガイドがありません`,prevRelease:`新しい更新`,nextRelease:`以前の更新`,r26_i1_d:`「リソース投稿」に「投稿履歴」タブを追加し、審査状況の確認・状態別の絞り込み・確認中リンクの取り下げに対応`,r26_i2_d:`投稿したリソースが他のユーザーにダウンロードされると、毎日自動で追加貢献ポイントを付与（1件最大 50 pt、1日上限 20 pt）`,r26_i3_d:`コメント欄に低評価と自分のコメント削除機能を追加（高評価と排他で投稿者の貢献ポイントには影響なし）`,r26_i4_d:`複数選択バーと一括操作ダイアログに「ダウンロード済みをまとめて解除」を追加し、取り消しにも対応`,r26_i5_d:`モバイル UI を刷新し、下部タブの各画面を独立ページ化・サブ並び替えの折りたたみ収納・マイページの整理を実施`,r26_i6_d:`おすすめモード中の検索でおすすめ除外を一時解除し、検索クリア後に自動でおすすめ表示へ復帰`,r26_i7_d:`絞り込み後の一括リンクコピーを高速化し、大量コピーでも制限に引っかかりにくく改善`,r26_i8_d:`iOS 端末での 115 / PikPak 貼り付けダウンロードや一括コピー・複数選択コピーが失敗しやすい問題を修正`,r26_i9_d:`絞り込み後の大量リンク一括コピーで手動コピーのエラー表示が出る問題を修正`,r26_i10_d:`「リンクをコピー」を押してもまれに反応しない問題を修正`,r25_i1_d:`ダウンロード設定に「PikPak」を追加し、マグネット・ed2k と中国語字幕の同時保存に対応（Tampermonkey スクリプトの最新版が必要）`,r25_i2_d:`絞り込みの「日付」タブに「発売日 / 登録日時」の切り替えを追加し、登録日時での絞り込みに対応`,r25_i3_d:`コピー・ダウンロード済みのリソースが後日審査で削除された場合、今月の追加ダウンロード枠を自動で +1 補償し、1日枠の消費後に優先利用`,r25_i4_d:`作成したリストで複数選択した際に「リストから削除」ボタンを追加し、取り消しにも対応`,r25_i5_d:`トップページ上部にお知らせバーを追加し、最新通知の確認とワンクリックでの非表示に対応`,r25_i6_d:`リスト表示中に絞り込みを開いても現在のリスト範囲を保持し、リスト内作品をそのまま絞り込めるよう改善`,r25_i7_d:`おすすめの「別を見る」と詳細ページの「似ている作品」を改善し、重複を減らして同ジャンルで別女優の作品を優先表示`,r25_i8_d:`リソース選択画面の「異常」報告ボタンの位置を調整して誤タップを減らし、追加から 72 時間後に異常報告を受け付けるよう改善`,r25_i9_d:`作品情報の取得元を拡充し、素人作品や監督・ジャンルなどの情報網羅性を向上`,r25_i10_d:`作品詳細ページから一覧へ戻る際にまれに画面が黒くなったり位置がずれたりする不具合を修正`,r25_i11_d:`ブラウザのタブに戻った際に一覧が意図せず再読み込みされて重くなる不具合を修正`,r25_i12_d:`モバイルで検索結果が少ない状態で素早くスクロールすると上部バーがちらつく不具合を修正`,r24_i1_d:`リソース選択画面に「異常」報告ボタンと件数表示を追加し、クリックで報告や取り消しが可能に`,r24_i2_d:`上部検索バーと女優絞り込み欄にワンクリックで消去できるクリアボタンを追加`,r24_i3_d:`検索と絞り込みで簡体字・繁体字の相互一致に対応`,r24_i4_d:`1 日のダウンロード枠は成功分のみを作品ごとに 1 回カウントし、一括ダウンロード時は追加済み作品をスキップして枠を消費しないよう改善`,r24_i5_d:`1 時間あたりのリンク投稿上限を 1000 件に引き上げ、大量投稿時の制限を緩和`,r24_i6_d:`「保存を隠す」「追加済を隠す」を有効にしても一部作品が表示される不具合や、件数が多いと古い作品が再表示される不具合を修正`,r24_i7_d:`「T38-078」のような英字と数字が混在する品番のリンク投稿が認識されない不具合を修正`,r24_i8_d:`ダイアログ表示中に通知メッセージが背面に隠れてしまう不具合を修正`,r23_i1_d:`絞り込みの「リンク」タブに「単体作品」を追加し、女優 1 名のみ出演の作品をワンクリックで絞り込み可能に`,r23_i2_d:`未収録の品番を検索した際、空の結果画面からワンクリックで「入荷待ち」に追加してすぐ確認可能に`,r23_i3_d:`貢献値に公開リスト・良質コメント・連続チェックイン・アカウント設定の加点を追加し、レベルアップ方法が充実`,r23_i8_d:`ダウンロード設定に「字幕を同じフォルダに同時ダウンロード」を追加し、115・aria2・CloudDrive2 で中国語字幕付き作品を保存すると字幕も自動で同じフォルダに保存（Tampermonkey スクリプトの最新版への更新が必要）`,r23_i4_d:`女優を非表示にした際は単体作品のみを隠し、複数出演作は表示されるように調整`,r23_i5_d:`入荷待ち件数が多い場合でも、入荷状況の確認がより安定してスムーズに`,r23_i6_d:`作品詳細から一覧へ戻った際に再読み込みや一瞬のちらつきが起きる不具合を修正し、元の位置を保持`,r23_i7_d:`お気に入り女優が多いときに一覧を展開すると重くなる不具合を修正`,r22_i1_d:`絞り込みに「日付」タブを追加し、クイック選択・単日や範囲指定・年月ジャンプに対応`,r22_i2_d:`ダウンロード設定の先頭に「マーク」を追加し、既定時はダウンロードせず取得済みとして記録`,r22_i3_d:`マイページに「アカウントレベル」と貢献値を追加し、投稿・報告・毎日チェックインで昇格可能に`,r21_i1_d:`「入荷待ち」機能を追加し、待ちたい品番を登録して入荷件数の通知と端末間の同期ができます`,r21_i2_d:`左側の「お気に入り」を押すとお気に入り女優の全作品を表示でき、右のボタンで開閉できます`,r21_i3_d:`保存一覧を追加順で並び替えられるようになり、デフォルトで新しい順に表示されます`,r21_i4_d:`メイン一覧と詳細ページの関連作品に「興味なし」を追加し、設定からいつでも履歴を消去できます`,r21_i5_d:`複数のリンクがある作品はダウンロード前に選択ダイアログが開き、次回から確認しない設定もできます`,r21_i6_d:`サイト全体の「見たい」を「保存」に統一し、表記を分かりやすくしました`,r21_i7_d:`追加済・保存済の非表示設定がプレイリスト内でも有効になり、女優ページの絞り込みで選択中の女優を保持します`,r21_i8_d:`モバイルの通知で品番が途中で改行される不具合を修正しました`,r21_i9_d:`モバイルで絞り込みを開いた際に自動でキーボードが立ち上がり選択肢が隠れる不具合を修正しました`,r0_i1_d:`メールで新規登録・ログインできます。ログイン後はデータが自動でクラウドに保存され、別の端末でも見られます`,r0_i2_d:`設定で外観テーマを切り替えられます：ダーク、ライト、システム連動`,r0_i3_d:`「追加済み」をダブルクリックするとダウンロード済みを解除し、再度追加できます`,r0_i4_d:`再読み込み時、左のお気に入り女優欄の末尾がグレーに点滅しなくなりました`,r0_i5_d:`リスト詳細で作成者をタップすると、その人の公開リストをすべて見られます`,r1_i1_d:`設定のスイッチをオンにすると、ダウンロード追加時に見たいから自動で外れます`,r1_i2_d:`見たいページの一括操作に「一括削除」を追加し、誤操作もすぐ元に戻せます`,r1_i3_d:`非表示設定中に検索へ一致した作品は上部にまとまり、クリックで開けます`,r1_i4_d:`上部バーからいつでも更新内容の確認やガイドの再表示ができます`,r1_i5_d:`「追加済」と「見たい」の非表示を分け、操作時にページがすぐ飛びにくくなりました`,r1_i6_d:`ページ表示、検索、ページ切り替えの応答を全体的に高速化しました`,r1_i7_d:`見たい・リスト・詳細から絞り込みや検索を行う際、前の条件を自動でクリアします`,r2_i1_d:`評価順で今日・今週・今月を切り替え、最近の高評価作品を見つけやすくしました`,r2_i2_d:`女優一覧の下スワイプ閉じ、ヘッダー縮小、詳細ページのクイックバーを改善しました`,r2_i3_d:`表記ゆれで分かれていた同一女優をまとめ、作品一覧を漏れなく表示します`,r3_i1_d:`複数リンクがある作品は容量や種類を見比べて自由に選べます`,r3_i2_d:`リストの作成・保存・共有に対応し、同期コードで複数端末の記録を同期できます`,r3_i3_d:`詳細ページでプレビュー画像を並べて確認し、似た作品へすぐ移動できます`,r3_i4_d:`おすすめ設定や各種ダイアログを見直し、普段の操作をより軽快にしました`,feedbackLabel:`ご意見・ご要望`,feedbackPlaceholder:`機能の要望や不具合があれば、そのままお書きください…`,feedbackSend:`送信`,feedbackSending:`送信中…`,feedbackWait:`{n}秒`,feedbackSent:`受け付けました。ご意見ありがとうございます`,feedbackTooLong:`{max}文字以内にしてください`,feedbackErrEmpty:`ご意見や不具合の内容を入力してください`,feedbackErrJunk:`もう少し具体的な内容を入力してください`,feedbackErrCooldown:`連続送信はできません。{n}秒後にお試しください`,feedbackErrRate:`送信回数が多すぎます。しばらく後でお試しください`,feedbackErrDup:`同じ内容はすでに受け付けています`,feedbackErrBlocked:`現在フィードバックを送信できません`,feedbackErrFull:`受付上限に達しています。しばらく後でお試しください`}},ko:{app:{brand:`라이브러리`,loadFailed:`불러오기 실패 (HTTP {status})`,offline:`서버에 연결할 수 없음`,checkNetwork:`{msg}. 네트워크 상태를 확인한 뒤 다시 시도해 주세요`,retry:`다시 시도`,language:`언어`,close:`닫기`,closeEsc:`닫기 (Esc)`,cancel:`취소`,gateFailed:`인증에 실패했습니다. 다시 시도해 주세요`,gateScript:`인증 스크립트를 불러오지 못했습니다. 네트워크를 확인하고 다시 시도해 주세요`},header:{actors:`배우`,home:`전체 작품`,search:`품번 · 제목 · 배우 · 제작사 · 장르`,suggestLabel:`일치하는 장르`,searchShort:`검색`,searchLabel:`작품 검색`,searchTip:`품번, 제목, 배우, 제작사, 장르 검색. 공백으로 구분(AND), 하이픈 생략 가능(예: ssis573)`,searchClear:`검색어 지우기`,slashTip:`/ 키로 검색`,want:`찜`,wantCount:`찜 ({n}편)`,wantOn:`전체 보기`,wantOff:`찜만 보기`,lists:`리스트`,listsTip:`공개 리스트·내 리스트·저장한 리스트 보기`},mob:{navLabel:`메인 탐색`,navHome:`작품`,navProfile:`내 정보`,progressWantTitle:`찜 진행률`,progressListTitle:`리스트 진행률`,progressCount:`{total}편 중 {done}편 다운로드`,summaryCatalog:`총 {total}편`,summaryMatched:`{n} / {total}편`,summaryDownloaded:`완료 {n}`,summaryWanted:`찜 {n}`,verifiedRatio:`확인됨 {done} / {total}편`,nextUp:`남은 {n}편`,allDone:`모두 다운로드됨`,guestSignInHint:`로그인하여 저장·리스트·할당량 동기화`,backToProfile:`돌아가기`},sort:{group:`정렬`,score:`평점`,scoreTitle:`종합 평점`,scoreDesc:`다차원 알고리즘 평점 순 정렬`,trending:`인기`,trendingTip:`인기`,scoreWindowGroup:`평점 기간`,scoreWindow_24h:`오늘`,scoreWindow_7d:`이번 주`,scoreWindow_30d:`이번 달`,scoreDesc_24h:`최근 24시간 고평점 우선 · 다차원 알고리즘 평점 순 정렬`,scoreDesc_7d:`최근 7일 고평점 우선 · 다차원 알고리즘 평점 순 정렬`,scoreDesc_30d:`최근 30일 고평점 우선 · 다차원 알고리즘 평점 순 정렬`,recommend:`추천`,recommendTip:`맞춤 추천`,recommendCurrent:`{by} (사용 중)`,date:`날짜`,added:`등록`,addedTip:`등록 일시`,wantAdded:`추가`,wantAddedTip:`찜 목록에 추가한 순서`,size:`크기`,code:`품번`,comments:`댓글`,commentsTip:`댓글 수`,manyFew:`많은 순`,fewMany:`적은 순`,highLow:`높은 순`,lowHigh:`낮은 순`,newOld:`최신 순`,oldNew:`오래된 순`,bigSmall:`큰 순`,smallBig:`작은 순`,za:`Z→A`,az:`A→Z`,by:`{field}순`,current:`{by} ({dir}) · 다시 클릭하면 반전`},status:{group:`확인 상태`,all:`전체`,ok:`확인됨`,pending:`미확인`,allTip:`전체`,okTip:`Jasna 목록에 포함됨(정보·링크 확인 완료)`,pendingTip:`Jasna 목록 미포함(확인 필요)`},list:{skip:`작품 목록으로 건너뛰기`,moreTools:`더 많은 도구`,main:`작품`,heading:`작품 목록`,loading:`불러오는 중…`,pageFailed:`불러오기 실패. 다시 시도해 주세요`,batchFailed:`일괄 목록 불러오기 실패. 다시 시도해 주세요`,found:`{n}건`,result:`<b>{n}</b> / {total}건`,updated:`업데이트: {time}`,updatedTip:`마지막 추가: {time}`,nyaaOk:`nyaa 동기화: {time} (+{n})`,nyaaFail:`nyaa 동기화: {time} (실패)`,clearActor:`배우 해제: {name}`,noResults:`“<b>{q}</b>”에 일치하는 작품이 없습니다`,noneHere:`해당하는 작품이 없습니다`,searchScope:`품번, 제목, 배우, 제작사, 장르 지원(AND 검색)`,clearSearch:`검색 초기화`,anyActor:`모든 배우`,anyStatus:`모든 상태`,searchAll:`전체에서 찾기`,pager:`페이지 이동`,prevPage:`이전 페이지`,nextPage:`다음 페이지`,pageOf:`{n}페이지`,pageSummary:`{page} / {total} 페이지`,jumpPage:`페이지 번호로 이동`,jumpBtn:`이동`,hiddenFolded:`숨겨진 항목 <b>{n}</b>개가 접혀 있습니다 ({scope})`,hiddenFoldedAll:`검색 결과 중 숨겨진 항목 <b>{n}</b>개가 접혀 있습니다 ({scope})`,hiddenScopeDownloaded:`다운로드됨`,hiddenScopeWanted:`찜`,hiddenScopeDismissed:`관심 없음`,hiddenScopeBoth:`다운로드됨 / 찜`,hiddenShow:`숨겨진 항목 표시`,hiddenHide:`숨겨진 항목 접기`,hiddenMore:`숨겨진 항목 더 불러오기 ({n}개 남음)`,hiddenFailed:`숨겨진 항목을 불러오지 못했습니다`},want:{title:`찜`,stopping:`중지 중…`,adding:`추가 중`,stop:`중지`,progress:`진행률`,doneOk:`<b>{n}</b>건 추가`,doneExisted:` (기존 보유 {n}건 포함)`,doneUnknown:` · 확인 필요 <b>{n}</b>건`,doneFailed:` · 실패 <b>{n}</b>건`,doneSkipped:` · 미전송 {n}건`,retryFailed:`실패 재시도 ({n})`,markAdded:`다운로드됨 표시`,resendUnknown:`미수신·재전송`,gotIt:`확인`,empty:`찜 목록이 비어 있습니다`,hintBefore:`표지 오른쪽 위의 `,hintAfter:` 버튼으로 추가하세요`,hoverOnly:` (마우스를 올리면 표시)`,browse:`작품 둘러보기`,removed:`제거됨: {code}`,cleared:`{n}건 제거됨`,removeAsk:`찜에서 제거`,cleanRemovedBtn:`삭제된 {n}편 정리`,saveSkippedRemoved:`삭제된 {n}편을 자동으로 건너뛰었습니다`,filterFavBtn:`찜 목록만`,undo:`실행 취소`},resume:{region:`이전 탐색`,title:`이전 위치로 돌아가기`,backTitle:`방금 위치로 돌아가기`,go:`여기로 이동`,dismiss:`닫기`,gone:`{code}는 목록에 없습니다`,search:`“{q}”`},card:{scoreTip:`평점 수, 등록 시기, 상태, 댓글 열기, 리스트 수록으로 보정(미확인 항목 감점). {raw} ({n}건)`,scoreBuzz:`; 댓글 {people} · 좋아요 {likers} (+{bonus})`,scoreList:`; 리스트 수록 {lists}명 (+{bonus})`,addedAt:`등록: {time}`,feedback:`신고`,feedbackTip:`비 LTX 작품 신고`,feedbackOf:`{code} 신고`,subtitle:`자`,subtitleTip:`중국어 자막(subtitlecat · 기계 번역 위주)`,subtitleOf:`{code} 중국어 자막 다운로드`,add:`다운로드에 추가`,addShort:`추가`,adding:`추가 중…`,added:`추가됨`,addedHover:`더블클릭으로 표시 해제`,failed:`실패 · 재시도`,unknown:`확인 필요`,addedTip:`추가됨 · 더블클릭하여 다운로드 표시 해제`,addedDblClickHint:`「추가됨」을 더블클릭하면 다운로드 표시가 해제됩니다`,failedTip:`실패: {msg} (클릭하여 재시도)`,unknownTip:`확인 필요: {msg} (다운로더에서 확인 후 더블클릭하여 재전송)`,unknownHint:`다운로더에서 {code} 수신 여부를 먼저 확인하세요. 다운로드됨 표시 또는 더블클릭으로 재전송할 수 있습니다`,copyPrompt:`수동으로 복사해 주세요:`,copied:`{code} 복사됨`,copiedSingle:`{code} 복사됨 · 더블클릭하여 리소스 창 열기`,viewCover:`{code} 표지`,notFound:`정보 없음`,fetching:`가져오는 중`,noCover:`표지 없음`,wantAdd:`찜 추가`,wantRemove:`찜 해제`,shots:`스크린샷`,shotsOf:`{code} 스크린샷`,pending:`미확인`,pendingTip:`Jasna 목록 미포함(확인 필요)`,votes:`{n}건`,score:`평점`,detail:`상세`,detailTip:`{site}에서 열기`,detailOf:`{code}를 {site}에서 열기`,copy:`복사: {label}`,copying:`복사 중…`,pendingLink:`미확인: {name}`,quarantined:`확인 중`,quarantinedLink:`확인 중: {name}`,copyLinks:`링크 복사`,copyCode:`품번 복사`,copyCodeOf:`{code} 복사`,codeCopied:`복사됨`,copyActor:`배우 이름 복사`,copyActorOf:`{name} 복사`,makerOf:`제작사: {name}`,magnet:`마그넷`},comments:{title:`댓글`,openOf:`{code} 댓글`,countOf:`댓글 {n}개`,placeholder:`댓글을 입력하세요…`,send:`등록`,sending:`등록 중…`,wait:`{n}초`,hint:`Ctrl + Enter`,rules:`예의를 지켜 주세요. 링크 게시는 금지됩니다`,empty:`아직 댓글이 없습니다`,loading:`불러오는 중…`,loadFailed:`불러오기 실패`,retry:`다시 시도`,me:`나`,guest:`게스트 {id}`,tooLong:`최대 {n}자`,sortLabel:`정렬`,sortHot:`인기순`,sortNew:`최신순`,like:`좋아요`,likeOf:`좋아요 ({n})`,likes:`좋아요 {n}`,dislikeOf:`비추천 ({n})`,dislikes:`비추천 {n}`,more:`더 보기`,less:`접기`,delete:`삭제`,deleteConfirm:`삭제할까요?`,deleteCancel:`취소`,deleting:`삭제 중…`,deleted:`댓글을 삭제했습니다`,errCooldown:`{n}초 후에 다시 작성할 수 있습니다`,errRate:`요청이 너무 많습니다. 잠시 후 다시 시도해 주세요`,errPerItem:`오늘 이 작품의 댓글 한도에 도달했습니다`,errDup:`동일한 내용을 연속으로 등록할 수 없습니다`,errBusy:`서버가 혼잡합니다. 잠시 후 다시 시도해 주세요`,errLinks:`댓글에 링크를 포함할 수 없습니다(“링크 제보” 이용)`,errJunk:`내용이 너무 짧습니다`,errTooLong:`최대 {max}자까지 입력 가능합니다`,errOrigin:`페이지를 새로고침한 후 다시 시도해 주세요`,errGone:`이미 삭제되었습니다`,errOwn:`본인의 댓글에는 추천할 수 없습니다`,errForbidden:`본인의 댓글만 삭제할 수 있습니다`,errLikeIp:`이 네트워크의 일일 추천 한도에 도달했습니다`,pager:`페이지`,prev:`이전 페이지`,next:`다음 페이지`,pageOf:`{n}페이지`},viewer:{cover:`표지`,coverOf:`{code} 표지`,coverAlt:`{code} 표지`,shots:`스크린샷`,shotsOf:`{code} 스크린샷`,original:`원본 보기`,originalTip:`새 탭에서 원본 이미지 열기`,loading:`불러오는 중…`,failed:`불러오기 실패:`,openOriginal:`원본 이미지 열기`},favs:{title:`즐겨찾기`,addTip:`{name} 즐겨찾기 추가`,removeTip:`{name} 즐겨찾기 해제`,newTip:`+{n}편`,viewAllTip:`즐겨찾기한 모든 배우의 작품 보기`,collapseTip:`즐겨찾기 목록 접기`,expandTip:`즐겨찾기 목록 펼치기`,emptyTip:`즐겨찾기한 배우가 없습니다. 배우 옆 별표로 추가하세요`,viewingAll:`즐겨찾기한 배우 {n}명의 모든 작품을 보고 있습니다`,chip:`즐겨찾기 배우 ({n})`,clearAll:`즐겨찾기 배우 필터 해제`,filterWantBtn:`즐겨찾기 배우`,emptyCleared:`즐겨찾기 배우가 비어 전체 목록으로 돌아갑니다`},blacklist:{title:`차단`,addTip:`{name} 차단`,removeTip:`{name} 차단 해제`,collapseTip:`차단 목록 접기`,expandTip:`차단 목록 펼치기`,confirmTitle:`이 배우를 차단할까요?`,confirmDesc:`단독 작품이 메인 목록에서 숨겨집니다(다수 배우 출연작은 제외). 왼쪽 사이드바의 「차단」에서 언제든 해제할 수 있습니다.`,confirmWorks:`작품 {n}편 수록`,confirmBtn:`차단하기`,blockedToast:`{name}을(를) 차단했습니다. 메인 목록에 표시되지 않습니다`,unblockedToast:`{name}의 차단을 해제했습니다`},time:{years:`{n}년 전`,months:`{n}개월 전`,days:`{n}일 전`,hours:`{n}시간 전`,minutes:`{n}분 전`,seconds:`{n}초 전`},random:{open:`랜덤`,tip:`랜덤 정렬`,again:`다시 섞기 (다른 정렬 선택 시 해제)`},filter:{open:`필터`,openTip:`필터`,title:`필터`,genres:`장르`,searchGenres:`장르 검색`,clear:`초기화`,show:`{n}편 보기`,noMatch:`일치 항목 없음`,removeGenre:`제거: {name}`,makers:`제작사`,searchMakers:`제작사 검색`,anyMaker:`모든 제작사`,removeMaker:`제거: {name}`,linkType:`링크 유형`,removeType:`제거: {name}`,subtitle:`자막`,hasSubtitle:`중국어 자막 있음`,removeSubtitle:`제거: 중국어 자막 있음`,solo:`단독 작품`,soloTip:`배우 1명만 출연한 작품만 보기`,removeSolo:`제거: 단독 작품`,t98:`98堂`,t98Tip:`ED2K에 98T 키워드가 포함된 리소스만 표시`,removeT98:`제거: 98堂`,fourK:`4K`,fourKTip:`12GB 초과 4K 리소스만 표시`,removeFourK:`제거: 4K`,downloaded:`다운로드됨`,downloadedTip:`다운로드한 작품만 보기`,removeDownloaded:`제거: 다운로드됨`,date:`날짜`,dateFieldLabel:`날짜 기준`,dateFieldRelease:`출시일`,dateFieldAdded:`등록일`,removeDate:`날짜 제거: {range}`,datePresets:`빠른 선택`,dateLast7:`최근 7일`,dateLast30:`최근 30일`,dateLast90:`최근 90일`,dateThisMonth:`이번 달`,dateThisYear:`올해`,dateLastYear:`작년`,dateFrom:`시작일`,dateTo:`종료일`,dateClear:`날짜 지우기`,datePrev:`이전`,dateNext:`다음`,dateToday:`오늘`,dateWholeMonth:`월 전체 선택`,dateWholeYear:`{year}년 전체 선택`,dateHint:`날짜를 한 번 누르면 시작일, 다른 날짜를 누르면 범위가 지정됩니다. 같은 날을 두 번 누르면 하루만 조회합니다`,catAll:`전체`,cat_c1:`테마`,cat_c2:`역할`,cat_c3:`의상`,cat_c4:`체형`,cat_c5:`행위`,cat_c6:`플레이`,cat_c7:`기타`,catSelected:`{n}개 선택`},batch:{open:`일괄 작업`,searchTitle:`“{q}”`,openTip:`{count}편 복사 또는 다운로드`,title:`일괄 작업`,summary:`{count}편 · 링크 {n}개`,total:`총 {size}`,unknownMagnet:`마그넷 {n}개(크기 알 수 없음)`,copyTitle:`모든 링크 복사`,copyReady:`준비된 링크 복사`,copyTapAgain:`링크가 준비되었습니다. 다시 눌러 복사하세요`,clearsWant:`추가된 항목은 “찜”에서 제거됨(복사 후 선택)`,clearsWantManual:`복사 후 “찜”에서 제거 선택 가능`,copyDesc:`링크 {n}개 (한 줄에 하나)`,copied:`{n}개 복사됨`,addTitle:`모두 다운로드에 추가`,addDesc:`{count}편 전송 ({size})`,addSkip:`추가됨 {n}편 건너뜀`,addDone:`모두 이미 추가됨`,markTitle:`일괄 다운로드 완료로 표시`,markDesc:`{count}편을 다운로드 완료로 기록`,markDone:`모두 이미 기록됨`,marked:`{n}편을 다운로드 완료로 표시함`,markedCleared:`{n}편을 다운로드 완료로 표시하고 찜에서 {cleared}편 제거함`,unmarkTitle:`다운로드 표시 일괄 해제`,unmarkDesc:`{count}편의 다운로드 표시 해제`,unmarkNone:`다운로드됨으로 표시된 작품이 없습니다`,unmarked:`{n}편의 다운로드 표시를 해제했습니다`,removeWantTitle:`찜 일괄 제거`,removeWantDesc:`현재 {count}편을 찜 목록에서 제거`,scriptOn:`스크립트 활성화됨 → {name}`,scriptOff:`스크립트 없음: 링크 복사 후 115 클라우드 열기`},actors:{title:`배우`,close:`닫기`,collapse:`배우 목록 접기`,expand:`배우 목록 펼치기`,filter:`배우 검색`,filterLabel:`배우 이름으로 필터`,all:`전체`,noMatch:`“{q}”에 일치하는 배우가 없습니다`,unknown:`(알 수 없음)`},submit:{open:`링크 제보`,short:`제보`,links:`링크`,placeholder:`한 줄에 하나씩 ed2k 또는 마그넷 입력(품번 자동 인식)`,lines:`{n}줄`,unrecognized:`미인식 {n}줄`,notSubmitted:`미제출`,tooSmall:`2G 미만 {n}건`,autoRejected:`자동 거부됨`,submitting:`제출 중…`,submit:`제출`,errOffline:`연결 실패. 네트워크 상태를 확인해 주세요`,errHttp:`실패 (HTTP {status})`,lead:`관리자 승인 후 라이브러리에 반영됩니다`,approved:`{n}건 즉시 등록됨`,sent:`{n}건 검토 대기열로 전송됨`,known:`{n}건은 이미 등록되었거나 승인 대기 중입니다`,tooMany:`최대 {n}줄까지 가능합니다`,errRate:`제출이 너무 빠릅니다. 잠시 후 다시 시도해 주세요`,errOpenQuota:`검토 대기 제출 한도에 도달했습니다. 검토 완료 후 다시 제출해 주세요`,bareMagnetTitle:`순수 마그넷 링크에 품번을 입력해 주세요`,codePlaceholder:`품번 (예: SSIS-001)`,codeInputLabel:`{hash}의 품번 입력`,errMissingCode:`순수 마그넷 링크마다 품번을 입력해 주세요`,errInvalidCode:`품번 형식이 올바르지 않습니다 (예: SSIS-001)`,tabSubmit:`링크 제보`,tabHistory:`제출 내역`,viewHistory:`내역 보기`,refresh:`새로고침`,filterAll:`전체`,statusPending:`검토 중`,statusApproved:`승인됨`,statusAuto:`자동 등록`,statusRejected:`거부됨`,statusRemoved:`내려짐`,statusQuarantined:`확인 중`,withdraw:`철회`,withdrawConfirm:`철회할까요?`,withdrawn:`{code} 철회됨`,withdrawFailed:`철회에 실패했습니다`,historyEmpty:`제출 내역이 없습니다`,historyEmptyHint:`제출한 링크와 검토 상태가 여기에 표시됩니다`,historyFilterEmpty:`이 상태의 내역이 없습니다`,goSubmit:`링크 제보하기`,loadMore:`더 보기`,loading:`불러오는 중…`,retry:`다시 시도`,submittedAt:`제출: {time}`,reviewedAt:`검토: {time}`,historyGuestTip:`로그인하면 여러 기기에서 제출 내역을 동기화할 수 있습니다`},p115:{scriptOn:`스크립트 활성화됨`,scriptOff:`스크립트 미감지`,step1:`<a href="https://www.tampermonkey.net/" target="_blank" rel="noopener noreferrer">Tampermonkey</a> 설치`,step2:`“다운로드”를 눌러 Tampermonkey 설치 화면에서 바로 설치(파일만 저장되면 <code>ltx-115.user.js</code>를 확장 프로그램 창으로 끌어다 놓거나 코드 복사. Chrome은 “사용자 스크립트 허용” 활성화 필요)`,download:`다운로드`,copyCode:`코드 복사`,tip3:`인증 창이 뜨면 115 로그인 후 웹 클라우드에서 1건을 직접 추가해 주세요`,copiedScript:`복사되었습니다. Tampermonkey에 새 스크립트로 저장하세요`,copyScriptFailed:`복사 실패. “다운로드”를 이용해 주세요`,noResponse:`스크립트 응답 없음`,copiedOne:`{code} ({n}개) 복사됨. 115 클라우드에 붙여넣어 주세요`,copiedMany:`{count}편 ({n}개) 복사됨. 115 클라우드에 붙여넣어 주세요`,copyFailed:`복사 실패`,added:`{code} 추가됨 ({msg})`,addedRemovedWant:`{msg} · 찜에서 제거됨`,existed:`{code} 기존 리소스로 확인되어 다운로드됨으로 표시 ({msg})`,addFailed:`{code} 실패: {msg}`,addUnknown:`{code} 확인 필요: {msg} (다운로더 확인 필요, 자동 재전송 안 함)`,lateAdded:`{code} 지연 응답을 수신해 다운로드됨으로 업데이트했습니다`,unmarked:`{code}의 다운로드 표시를 해제했습니다`,allDone:`모두 추가되었습니다`},dl:{title:`다운로드 설정`,method:`방식`,setDefault:`기본값으로 설정`,default:`기본`,methodMark:`표시`,noteMark:`다운로드를 시작하지 않고 로컬에 다운로드됨으로 표시합니다. "추가됨"을 두 번 클릭하면 해제됩니다`,statusMark:`다운로드됨으로 표시만`,addTipMark:`다운로드됨으로 표시`,markedOne:`{code}을(를) 다운로드됨으로 표시했습니다`,note115:`로그인된 115 계정에 오프라인 다운로드 추가(ed2k / 마그넷 지원)`,dir115:`대상 폴더 ID (선택)`,dir115Hint:`115 폴더 URL의 cid= 뒤 숫자`,notePikpak:`로그인된 PikPak 계정에 오프라인 다운로드 추가(마그넷 / ed2k 지원)`,pikpakDir:`대상 폴더 ID (선택)`,pikpakDirHint:`비워두면 기본 저장 폴더 사용. PikPak 폴더 URL 또는 끝부분 ID 입력 가능`,pikpakTip:`이 브라우저에서 mypikpak.com에 로그인 후 한 번 새로고침해 세션을 동기화하세요(스크립트 미설치 시 링크 복사 후 PikPak 열기)`,pikpakCopiedOne:`{code} ({n}개) 복사됨. PikPak 클라우드 다운로드에 붙여넣어 주세요`,pikpakCopiedMany:`{count}편 ({n}개) 복사됨. PikPak 클라우드 다운로드에 붙여넣어 주세요`,noteAria2:`aria2를 통해 BT 작업 다운로드`,noteQbit:`qBittorrent를 통해 BT 작업 다운로드`,noteCd2:`CloudDrive2를 통해 마운트된 클라우드로 오프라인 다운로드 추가`,rpc:`RPC 주소`,secret:`RPC 시크릿 (선택)`,dir:`저장 경로 (선택)`,webui:`웹 UI 주소`,username:`사용자 이름`,password:`비밀번호`,category:`카테고리 (선택)`,cd2Url:`서버 주소`,cd2Dir:`저장 경로`,cd2DirHint:`클라우드 전체 경로 (예: /115/Downloads, 없으면 자동 생성)`,cd2Token:`API 토큰 (권장, 선택)`,cd2TokenHint:`오프라인 다운로드 권한 필요 (폴더 자동 생성·자막 저장 시 폴더/파일 쓰기 권한 추가 필요). 비워두면 계정 로그인`,cd2Username:`사용자 이름 (토큰 미입력 시)`,cd2Password:`비밀번호 (토큰 미입력 시)`,test:`연결 테스트`,testing:`연결 중…`,testOk:`연결됨: {msg}`,createDir:`폴더 생성`,creatingDir:`생성 중…`,askResource:`다중 리소스 다운로드 전 선택 창 표시`,askResourceTip:`리소스가 여러 개인 작품은 다운로드 전 버전을 먼저 선택`,downloadSubtitle:`같은 폴더에 자막 동시 다운로드`,downloadSubtitleTip:`중국어 자막이 있을 때 영상과 같은 저장 폴더에 자동 저장합니다 (115 / PikPak / aria2 / CloudDrive2 지원)`,localOnly:`설정은 이 브라우저에만 저장됩니다`,disclaimer:`다운로드는 사용자 본인의 환경에서 실행되며 본 사이트는 파일을 보관하지 않습니다. 관련 법규를 준수하여 본인 책임하에 이용해 주세요`,lead:`브라우저 제한으로 인해 스크립트를 통해 로컬 클라이언트로 직접 전송합니다(제3자 서버 경유 없음)`,step3:`115.com 로그인 후 페이지를 새로고침하여 위에 “스크립트 활성화됨”이 표시되면 완료됩니다`,step3Pikpak:`이 브라우저에서 mypikpak.com(또는 mypikpak.net)에 로그인해 한 번 새로고침으로 동기화한 뒤 본 페이지를 새로고침하여 “스크립트 활성화됨”이 표시되면 완료됩니다`,tip1:`처음 요청 시 접근 권한 창이 뜨면 “항상 허용”을 선택하세요`,statusOld:`스크립트 버전이 오래되어 최신 버전으로 업데이트가 필요합니다`,needScript:`{name} 사용을 위해 최신 스크립트가 필요합니다`,openSettings:`설정 열기`,addTip:`{name}에 추가`,chooseFirst:`먼저 다운로드 방식을 선택해 주세요`,notChosen:`미설정`,guide:`다운로드 방식을 선택해 주세요`,guideDone:`저장되었습니다. 창을 닫고 다시 시도해 주세요`},prefs:{title:`환경설정`,groupBrowse:`탐색`,groupCard:`카드 표시`,subCover:`커버`,subMeta:`정보`,subFilter:`필터 및 연동`,groupManage:`다운로드 및 데이터`,cleanNames:`파일명 정리`,cleanNamesTip:`품번과 확장자만 남김`,removeWantedOnDownload:`찜 자동 제거`,removeWantedOnDownloadTip:`다운로드 추가 또는 완료 표시 시 찜 목록에서 자동 제거`,originalTitle:`원제`,originalTitleTip:`일본어 원제 표시`,showAdded:`등록 일시`,showAddedTip:`카드에 등록 일시 표시`,hideDownloaded:`다운로드 숨기기`,hideDownloadedTip:`다운로드한 항목을 목록에서 숨김 (다음 새로고침 시 숨김)`,hideWanted:`찜 숨기기`,hideWantedTip:`찜 항목을 목록에서 숨김 (찜 페이지 유지, 다음 새로고침 시 숨김)`,dmmCover:`DMM 커버`,dmmCoverTip:`항상 DMM 커버 사용`,cleanCover:`깔끔한 커버`,cleanCoverTip:`커버에 마우스를 올릴 때만 품번·버튼 표시 (평점은 항상 표시)`,showDetail:`상세 링크`,showDetailTip:`JavDB / JavBus / AVBase 링크 표시`,showSubtitle:`자막 배지`,showSubtitleTip:`중국어 자막 배지 표시`,browseMode:`보기 방식`,browseModeTip:`무한 스크롤 또는 페이지 전환`,browseWaterfall:`무한`,browsePagination:`페이지`,coverMode:`카드 커버`,coverModeTip:`표지를 세로 또는 가로 비율로 표시`,coverPortrait:`세로`,coverLandscape:`가로`,theme:`화면 테마`,themeDark:`다크`,themeLight:`라이트`,themeSystem:`시스템 설정`,themeSystemShort:`자동`},profile:{title:`마이페이지`,blockedBadge:`차단됨`,blockedNoticeTitle:`계정이 차단되었습니다`,blockedNoticeDesc:`정책 위반으로 제출, 피드백, 댓글, 리스트, 좋아요 및 계정 정보 수정 기능이 제한되었습니다.`,dataTitle:`현재 데이터`,statWant:`찜`,statAdded:`다운로드됨`,statFav:`즐겨찾기 배우`,statMyLists:`내 리스트`,statSavedLists:`저장 리스트`,contribTitle:`기여도`,contribScore:`기여도`,contribSubmissions:`제출 리소스`,contribFeedback:`리소스 피드백`,contribApproved:`승인 {n}`,contribAccepted:`채택 {n}`,contribRule:`제출 +{sub} · 피드백 +{fb}`,level_lv1:`신입`,level_lv2:`탐험가`,level_lv3:`기여자`,level_lv4:`베테랑`,level_lv5:`수호자`,level_lv6:`레전드`,levelRemain:`Lv.{next}까지 {n}`,levelMax:`최고 레벨`,levelNextTip:`Lv.{level} {name} · 현재 {score} / {next} (다음 레벨까지 {remaining})`,levelMaxTip:`Lv.6 레전드 · 현재 {score} (최고 레벨)`,levelRulesTitle:`규칙`,accountLevel:`계정 레벨`,levelColLevel:`레벨`,levelColName:`칭호`,levelColScore:`필요 기여도`,levelEarnTitle:`획득 방법`,levelEarnSubDesc:`승인 또는 자동 등록 후 적립`,levelEarnFbDesc:`피드백 채택 후 적립`,levelTableTitle:`레벨`,contribCheckin:`일일 출석`,contribDownloads:`제보 다운로드`,contribDownloadPts:`DL +{n}`,contribPublicList:`공개 리스트`,contribComment:`우수 댓글`,contribAccount:`계정 완성`,checkinBtn:`출석 체크`,checkinTodoTip:`오늘 미출석 — 클릭하여 출석 체크`,checkedInToday:`출석 완료`,checkinDoneToast:`출석 완료 (기여도 +{n})`,checkinAlreadyToast:`오늘은 이미 출석했습니다`,checkinFailed:`출석 체크에 실패했습니다`,levelEarnListDesc:`10편 이상 · 최대 15개(일 2개) · 유효 추천 +0.5`,levelEarnCommentDesc:`15자 이상 중복 불가 · 일 5건 · 유효 추천 +0.5`,levelEarnCheckinDesc:`하루 1회 · 7일 연속 +5 · 30일 +20`,levelEarnAccountDesc:`이메일 연동 +3 · 닉네임 +3`,levelEarnDownloadDesc:`매일 자정 정산 · 일 상한 +20 · 월 상한 +600`,levelEarnDownloadPts:`≤+20/일`,levelRulesMore:`상한 및 안내`,levelRulesDetailDownload:`승인된 제보 리소스는 누적 유효 고유 다운로드 수로 구간 적립(1–10회 ×0.5, 11–50회 ×0.25, 51회~ ×0.1, 건당 최대 50)되며 1일 +20 / 월 +600 상한이 적용됩니다`,levelRulesDetail2:`댓글은 작품당 1회·중복 내용 제외·하루 최대 5건`,levelRulesDetail3:`이메일 연동과 닉네임 설정 보너스는 계정당 각 1회`,levelRulesDetail4:`반려·숨김·삭제·추천 취소 시 해당 점수는 자동으로 차감`,defaultUser:`사용자 {id}`,guestName:`게스트`,editName:`닉네임 변경`,namePlaceholder:`닉네임 입력`,saveName:`저장`,nameSavedToast:`닉네임이 변경되었습니다`,errNameInvalid:`최대 24자까지 입력 가능하며 링크는 불가합니다`,errNameTaken:`이미 사용 중인 닉네임입니다`,revokeOthersConfirm:`다른 기기 {n}대를 로그아웃할까요?`,showAllDevices:`전체 {n}대 보기`,collapseDevices:`접기`},auth:{entryTip:`로그인 / 회원가입`,modeSwitch:`로그인, 회원가입 또는 복구 코드 전환`,loginTab:`로그인`,registerTab:`회원가입`,recoverTab:`복구 코드`,emailLabel:`이메일`,emailHint:`주요 이메일만 지원`,emailPlaceholder:`name@example.com`,passwordLabel:`비밀번호`,passwordHint:`8자 이상`,passwordPlaceholderLogin:`비밀번호 입력`,passwordPlaceholderRegister:`8자 이상 비밀번호 설정`,confirmPasswordLabel:`비밀번호 확인`,confirmPasswordPlaceholder:`비밀번호 다시 입력`,showPassword:`비밀번호 표시`,hidePassword:`비밀번호 숨기기`,recoverLabel:`복구 코드`,recoverPlaceholder:`XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XX`,recoverHint:`복구 코드를 사용해 로컬 또는 클라우드 데이터를 자동으로 병합합니다`,loginBtn:`로그인`,loggingIn:`로그인 중…`,registerBtn:`회원가입`,registering:`가입 중…`,recoverBtn:`사용`,recovering:`복구 중…`,loginSuccessToast:`로그인되었습니다`,registerSuccessToast:`가입이 완료되었습니다`,recoverSuccessToast:`데이터를 복구하고 병합했습니다`,bindEmailBtn:`이메일 연결`,bindEmailSubmit:`이메일 연결 확인`,bindingEmail:`연결 중…`,bindEmailSuccessToast:`이메일이 연결되었습니다`,changePwdBtn:`비밀번호 변경`,currentPasswordLabel:`현재 비밀번호`,currentPasswordPlaceholder:`현재 비밀번호 입력`,newPasswordLabel:`새 비밀번호`,confirmNewPasswordLabel:`새 비밀번호 확인`,changePwdRevokeOthers:`다른 기기에서도 로그아웃`,changePwdSubmit:`비밀번호 변경`,changingPwd:`변경 중…`,changePwdSuccessToast:`비밀번호가 변경되었습니다`,changePwdSuccessRevokedToast:`비밀번호가 변경되고 다른 기기에서 로그아웃되었습니다`,errCurrentPasswordRequired:`현재 비밀번호를 입력해 주세요`,errCurrentPasswordInvalid:`현재 비밀번호가 올바르지 않습니다`,errPasswordSame:`새 비밀번호는 현재 비밀번호와 달라야 합니다`,errNoEmailBound:`먼저 이메일을 연결해 주세요`,forgotPasswordBtn:`비밀번호를 잊으셨나요?`,resetPwdTitle:`복구 코드로 비밀번호 재설정`,resetPwdHint:`저장된 복구 코드를 입력하면 새 비밀번호를 설정하고 기존 세션을 모두 로그아웃합니다`,resetPwdSubmit:`비밀번호 재설정`,resettingPwd:`재설정 중…`,resetPwdSuccessToast:`비밀번호가 재설정되었습니다. 새 비밀번호로 로그인해 주세요`,backToLogin:`로그인으로 돌아가기`,goLogin:`로그인하기`,errEmailInvalid:`올바른 이메일 주소를 입력해 주세요`,errEmailDomain:`지원하지 않는 이메일입니다. 주요 이메일을 사용해 주세요`,errEmailPlus:`가입 시 "+" 별칭이 포함된 이메일은 사용할 수 없습니다`,errEmailTaken:`이미 가입된 이메일입니다. 로그인해 주세요`,errEmailAlreadyBound:`이미 이메일이 연결된 계정입니다`,errPasswordEmpty:`비밀번호를 입력해 주세요`,errPasswordLength:`비밀번호는 8~128자여야 합니다`,errPasswordMismatch:`비밀번호가 일치하지 않습니다`,errInvalidCredentials:`이메일 또는 비밀번호가 올바르지 않습니다`,errSyncCodeInvalid:`복구 코드 형식이 올바르지 않거나 찾을 수 없습니다`,errCaptchaRequired:`사람 확인을 완료해 주세요`,errCaptchaFailed:`인증에 실패했습니다. 다시 시도해 주세요`,errCaptchaScript:`인증을 불러오지 못했습니다. 네트워크를 확인한 뒤 다시 시도해 주세요`,errCaptchaDown:`인증 서비스를 사용할 수 없습니다. 잠시 후 다시 시도해 주세요`},config:{menuTitle:`설정 가져오기 / 내보내기`,menuTip:`로컬 JSON 백업 및 복원`,title:`설정 가져오기 / 내보내기`,lead:`기존 사이트에서 내보낸 JSON 설정 파일을 업로드하거나 아래에 JSON 내용을 붙여넣어 찜 목록과 환경설정을 복원하세요`,importSection:`설정 가져오기`,fileBtn:`.json 파일 선택`,filePicked:`불러옴: {name}`,pasteLabel:`설정 JSON 내용`,pastePlaceholder:`내보낸 JSON 내용을 붙여넣으세요 ({"app":"jasna-ltx",...})`,modeLabel:`가져오기 방식`,modeMerge:`기존 데이터와 병합 (권장)`,modeMergeDesc:`현재 저장된 찜 목록, 추가됨 목록, 즐겨찾기 배우를 유지한 채 가져온 항목을 추가하고 설정을 적용합니다`,modeReplace:`모두 덮어쓰기`,modeReplaceDesc:`현재 로컬 기록을 비우고 가져온 설정 파일 기준으로 복원합니다 (포함되지 않은 항목은 기본값으로 초기화)`,previewTitle:`파싱 결과 미리보기`,previewFrom:`출처: {source}`,previewTime:`내보낸 시간: {time}`,sourceOrigin:`기존 사이트 이전 페이지`,sourceCurrent:`로컬 백업`,previewEmpty:`가져올 수 있는 설정 항목이 없습니다`,importBtn:`가져오기 적용`,importedToast:`설정을 가져왔습니다: {summary}`,clearBtn:`지우기`,exportSection:`현재 설정 백업`,exportDesc:`현재 브라우저의 환경설정, 찜 목록, 추가됨 목록, 즐겨찾기 및 다운로드 설정을 JSON 파일로 저장할 수 있습니다`,exportBtn:`설정 내보내기 (.json)`,copyBtn:`설정 JSON 복사`,copiedBtn:`복사됨`,exportedToast:`설정 파일을 다운로드했습니다`,copiedToast:`설정 JSON을 복사했습니다`,partWant:`찜 {n}개`,partAdded:`추가됨 {n}개`,partFav:`즐겨찾기 배우 {n}명`,partSavedLists:`저장 리스트 {n}개`,partOwnedLists:`리스트 편집 키 {n}개`,partFavSeen:`배우 읽음 기록`,partFavOpen:`즐겨찾기 펼침 상태`,partPrefs:`화면 설정`,partDownload:`다운로드 설정`,partSort:`정렬 기준`,partResume:`마지막 열람 위치`,partLang:`언어 ({lang})`,listSep:`, `,errEmpty:`설정 파일을 선택하거나 JSON 내용을 입력해 주세요`,errTooLarge:`설정 크기가 너무 큽니다 (최대 2 MB)`,errInvalidJson:`JSON 형식이 올바르지 않습니다`,errInvalidFormat:`유효한 Jasna-LTX 설정 파일이 아닙니다`,errUnsupportedVersion:`지원되지 않는 설정 파일 버전입니다`,errEmptyData:`가져올 수 있는 설정 항목이 포함되어 있지 않습니다`,errReadFile:`파일을 읽지 못했습니다. 다시 시도해 주세요`},feedback:{send:`신고 보내기`,sending:`전송 중…`,reported:`신고됨`,sent:`신고가 접수되었습니다`,errGone:`대상이 이미 삭제되었습니다. 새로고침해 주세요`,errDup:`이미 신고하셨습니다`,evTitle:`신고`,evLead:`발생한 문제 유형을 선택해 주세요`,evNote:`설명`,evTagNotLtx:`비 LTX`,evTagDeadLink:`링크 만료`,evTag115:`115 다운로드 불가`,evTagThunder:`Thunder 다운로드 불가`,evTagBt:`BT 다운로드 불가`,evTagInfoError:`작품 정보 오류`,evTagOther:`기타 오류`,evSelectLinks:`해당 링크(1개 이상 선택)`},resources:{title:`리소스 선택`,pickDownloadTitle:`다운로드할 리소스 선택`,pickDownloadHint:`여러 리소스가 있습니다. 다운로드할 버전을 선택하세요`,dontAskAgain:`다시 묻지 않음 (기본 리소스 바로 다운로드)`,count:`총 {n}개`,openTip:`리소스 {n}개 — 클릭하여 선택`,openOf:`{code} 리소스 선택 (총 {n}개)`,defaultBadge:`기본`,unknownSize:`크기 알 수 없음`,copy:`복사`,copying:`복사 중…`,copied:`복사됨`,add:`다운로드`,adding:`추가 중…`},quota:{guestTier:`게스트`,viewRules:`규칙 보기`,kindFavActors:`즐겨찾기 배우`,kindBlockActors:`차단 배우`,kindExpect:`기대작`,capReached:`{tier} {kind} 상한은 {limit}개입니다`,upgradeCap:` ({nextTier} 승급 시 {nextLimit}개)`,dailyReached:`{tier} 오늘 다운로드 한도({limit}편)에 도달했습니다`,dailyReachedShort:`오늘 다운로드 한도에 도달했습니다`,accessRestricted:`현재 작업은 일시적으로 사용할 수 없습니다. 탐색과 즐겨찾기 관리는 계속 이용할 수 있습니다`,accessRestrictedWithTime:`현재 작업은 일시적으로 사용할 수 없으며 약 {m}분 후 복구 예정입니다. 탐색과 즐겨찾기 관리는 계속 이용할 수 있습니다`,dailyInsufficient:`{tier} 오늘 남은 한도가 부족합니다 (남음 {remaining}/{limit}, 요청 {requested}편)`,upgradeDaily:` ({nextTier} 승급 시 {nextLimit}편/일)`,upgradeDailyUnlimited:` ({nextTier} 승급 시 무제한)`,importExceeded:`가져올 {kind}({count}개)가 현재 상한({limit}개)을 초과합니다`,colDaily:`일일 다운로드`,colActorCap:`즐겨찾기 배우`,colExpect:`기대작`,unlimited:`무제한`,dailyQuotaLabel:`오늘 다운로드 한도`,resetInDH:`{d}일 {h}시간 후 초기화`,resetInD:`{d}일 후 초기화`,resetInHM:`{h}시간 {m}분 후 초기화`,resetInH:`{h}시간 후 초기화`,resetInM:`{m}분 후 초기화`,resetSoon:`1분 미만 후 초기화`,monthlyBonusLabel:`이번 달 추가 한도`,monthlyBonusDesc:`복사한 리소스가 추후 삭제되면 자동 +1 지급, 일일 한도 소진 후 우선 사용, 월말 초기화`,monthlyBonusRule:`복사하거나 다운로드한 리소스가 추후 신고 심사로 삭제되면 해당 계정에 이번 달 추가 한도 +1회가 자동 지급되며(월말 초기화), 일일 한도를 모두 사용한 뒤 우선 차감됩니다`,monthlyBonusAvail:`남음 {n}`},expect:{title:`기대작`,btnTip:`입고 알림을 받을 품번 추가`,btnWaitingTip:`기대작 목록 ({n}편 대기 중)`,btnArrivedTip:`기대작 {n}편이 입고되었습니다`,btnArrivedLabel:`기대작 ({n}편 입고됨)`,arrivedBadge:`{n} 입고됨`,placeholder:`품번 입력 (예: SSIS-001, 공백/쉼표로 여러 개)`,inputLabel:`기대작 품번 추가`,add:`추가`,checking:`입고 여부 확인 중…`,summaryArrived:`입고 {arrived} / 전체 {total}편`,summaryWaiting:`전체 {n}편 대기 중`,clearArrived:`입고 항목 정리`,editInputLabel:`기대작 품번 수정`,save:`저장`,arrived:`입고됨`,waiting:`대기 중`,view:`보기`,viewMovie:`작품 상세 보기`,edit:`수정`,editOf:`{code} 수정`,remove:`삭제`,removeOf:`{code} 삭제`,emptyTitle:`등록된 기대작 품번이 없습니다`,emptyDesc:`기다리는 품번을 등록해 두면 입고 시 우측 상단 종 아이콘에 숫자가 표시됩니다`,errInvalid:`올바른 품번 형식을 입력하세요 (예: SSIS-001)`,errDup:`{code}은(는) 이미 목록에 있습니다`,errMax:`최대 {n}개까지 등록할 수 있습니다`,errPartialInvalid:`유효한 품번을 추가하고 잘못된 {n}개는 건너뛰었습니다`,removedToast:`기대작에서 제거됨: {code}`,clearedArrivedToast:`입고된 기대작 {n}편을 정리했습니다`,quickAdd:`기대작에 추가`,quickAddedToast:`기대작에 추가됨: {code}`,inListView:`기대작 등록됨 · 보기`},gate:{title:`이용 안내 및 면책 조항`,lead:`본 사이트는 만 18세 이상 성인을 대상으로 하며 성인용 콘텐츠가 포함되어 있습니다`,i1:`만 18세 미만이거나 거주 지역의 법률로 금지된 경우 즉시 나가 주시기 바랍니다`,i2:`본 사이트는 영상 파일을 호스팅하지 않으며 공개된 정보와 링크 색인만 제공합니다`,i3:`모든 권리는 각 저작권자에게 있으며, 개인적인 용도로만 이용하고 상업적 이용을 금합니다`,i4:`본 사이트, 링크 및 스크립트 이용에 따른 모든 책임은 이용자 본인에게 있습니다`,i5:`적법한 저작권 삭제 요청은 확인 즉시 신속히 처리됩니다`,agree:`만 18세 이상입니다 · 입장하기`,leave:`나가기`},lists:{title:`리스트`,newList:`새로`,saveFromWant:`찜 목록 저장 ({n})`,tabPublic:`광장`,tabMine:`내 것`,tabSaved:`저장됨`,searchPlaceholder:`리스트 검색…`,sortHot:`인기`,sortNew:`최신`,sortItems:`작품수`,publicBadge:`공개`,unlistedBadge:`링크`,itemCount:`{n}편`,open:`열기`,share:`공유`,sharedCopied:`복사됨`,saveBookmark:`저장`,savedBookmark:`저장됨`,edit:`편집`,delete:`삭제`,deleteConfirm:`삭제 확인`,deleted:`삭제됨`,exitList:`뒤로`,orderBtn:`기본순`,orderTip:`추가 순으로 보기 (클릭 시 반전)`,like:`추천`,batch:`일괄`,addCardTip:`리스트에 추가`,removeCardTip:`현재 리스트에서 제거`,removeCardOf:`현재 리스트에서 {code} 제거`,pickerTitle:`리스트에 추가`,pickerTitleMany:`리스트에 추가 ({n}편)`,pickerNewName:`새 리스트 이름`,pickerCreateBtn:`생성`,pickerAdded:`「{name}」에 추가`,pickerAddedMany:`“{name}”에 {n}편 추가됨`,pickerRemoved:`「{name}」에서 제거`,pickerRemovedMany:`“{name}”에서 {n}편 제거됨`,pickerPartial:`{in}/{total} 포함`,pickerEmpty:`리스트 없음`,editorCreateTitle:`새 리스트`,editorEditTitle:`리스트 편집`,editorFromWantTitle:`찜 목록 저장`,fieldTitle:`이름`,fieldTitlePh:`리스트 이름 입력`,fieldDesc:`소개`,fieldDescPh:`소개 (선택)`,fieldVisibility:`공개 범위`,visUnlisted:`링크 전용`,visPublic:`공개`,fieldItems:`작품 ({n})`,notePh:`한줄평 (선택)`,moveUp:`위`,moveDown:`아래`,removeItem:`제거`,saveBtn:`저장`,createBtn:`생성`,saving:`저장 중…`,createdToast:`생성됨`,savedToast:`저장됨`,emptyPublic:`공개 리스트 없음`,emptyMine:`리스트 없음`,emptySaved:`저장한 리스트 없음`,goPlaza:`광장 보기`,authorAllTip:`작성자의 공개 리스트 모두 보기`,authorFilterLabel:`의 공개 리스트 · {n}개`,authorFilterClear:`작성자 필터 해제`,loadMore:`더 보기`,notFoundTitle:`리스트를 찾을 수 없습니다`,backAll:`전체로`,emptyItemsInList:`비어 있음`,loadFailed:`불러오기 실패`,opFailed:`작업 실패`,titleTooShort:`최소 {min}자 입력`,errCooldown:`너무 빠릅니다. 잠시 후 다시 시도해 주세요`,errRate:`요청이 너무 많습니다. 나중에 다시 시도해 주세요`,errMaxLists:`리스트는 최대 {max}개까지 생성할 수 있습니다`,errTooManyItems:`리스트당 최대 {max}편까지 추가할 수 있습니다`,errBlocked:`현재 계정은 이 작업이 제한되어 있습니다`,errBusy:`요청이 많습니다. 잠시 후 다시 시도해 주세요`,errLinks:`링크는 포함할 수 없습니다`,errTitleShort:`제목은 최소 {min}자 이상이어야 합니다`,errTitleLong:`제목은 최대 {max}자까지 입력할 수 있습니다`,errTitleInvalid:`유효한 문자 또는 숫자를 포함해야 합니다`,errDescLong:`소개는 최대 {max}자까지 입력할 수 있습니다`,errNoteLong:`한줄평은 최대 {max}자까지 입력할 수 있습니다`,errNotFound:`리스트를 찾을 수 없거나 삭제되었습니다`,errForbidden:`리스트 작성자만 편집할 수 있습니다`,errOwn:`자신의 리스트에는 추천할 수 없습니다`,errLikeIp:`현재 네트워크의 추천 한도에 도달했습니다`,errCode:`작품을 찾을 수 없습니다`,errNotInList:`해당 작품이 아직 리스트에 없습니다`,errOrigin:`웹페이지에서 실행해 주세요`,errVerify:`보안 인증이 필요합니다. 페이지를 새로고침해 주세요`,errConflict:`다른 기기에서 리스트가 업데이트되었습니다. 새로고침 후 다시 시도해 주세요`,errClient:`클라이언트 식별자가 올바르지 않습니다. 새로고침해 주세요`},sync:{recoveryTitle:`복구 코드`,recoveryAccountLabel:`복구 코드 계정`,codeStatusEnabled:`사용 중`,codeStatusNone:`미생성`,codeOneTimeWarn:`복구 코드는 지금 한 번만 표시됩니다. 바로 복사해 안전하게 보관하세요`,copyCodeBtn:`복사`,copiedCodeToast:`복구 코드가 복사되었습니다`,generateCodeBtn:`복구 코드 생성`,generatingCode:`생성 중…`,rotateCodeBtn:`재생성`,codeGeneratedToast:`복구 코드가 생성되었습니다. 안전하게 보관하세요`,codeRotatedToast:`복구 코드가 변경되었으며 이전 코드는 만료되었습니다`,rotateConfirmDesc:`재생성하면 기존 복구 코드는 즉시 사용할 수 없게 됩니다`,rotateRevokeOthers:`다른 기기도 함께 로그아웃`,rotateConfirmBtn:`재생성 확인`,mergeByCodeBtn:`데이터 복구`,mergeByCodeDesc:`다른 복구 코드의 클라우드 데이터를 현재 계정 및 기기와 병합합니다 (기존 복구 코드는 계속 유지됩니다)`,mergeConfirmBtn:`데이터 병합`,mergingCode:`병합 중…`,mergedCodeToast:`복구 코드 데이터를 현재 계정과 기기에 병합했습니다`,mergedSameCodeToast:`현재 계정 데이터를 동기화했습니다`,devicesTitle:`로그인된 기기`,deviceCurrent:`현재 기기`,deviceUnknown:`알 수 없는 기기`,deviceLastActive:`최근 활동: {time}`,revokeOneBtn:`로그아웃`,revokeOthersBtn:`다른 기기 모두 로그아웃`,revokedOneToast:`선택한 기기를 로그아웃했습니다`,revokedOthersToast:`다른 기기 {n}대를 로그아웃했습니다`,logoutBtn:`로그아웃`,logoutConfirmBtn:`로그아웃 확인`,logoutConfirmDesc:`공용 기기 개인정보 보호를 위해 이 기기의 계정 기록을 삭제하며, 다시 로그인하면 클라우드에서 복원됩니다`,logoutUnsyncedWarn:`동기화되지 않은 변경 {n}건이 있습니다. 강제 로그아웃하면 삭제됩니다`,logoutForceBtn:`그래도 로그아웃 및 삭제`,loggedOutToast:`로그아웃되었습니다`,logoutFailed:`로그아웃을 확인하지 못했습니다. 연결을 확인하고 다시 시도하세요`,guestMergeTitle:`로컬 게스트 데이터 발견`,guestMergeDesc:`로그인 전 소유자 없는 로컬 게스트 항목 {n}건이 있습니다. 현재 계정에 병합할까요?`,guestMergeBtn:`계정에 병합`,guestMergeMerging:`병합 중…`,guestMergeDiscardBtn:`게스트 데이터 버리기`,guestMergeDoneToast:`로컬 게스트 데이터를 현재 계정에 병합했습니다`,guestMergeDiscardedToast:`로컬 게스트 데이터를 버리고 클라우드 데이터만 유지했습니다`,errRate:`시도 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요`,errRateWait:`시도 횟수가 너무 많습니다. {n}초 후 다시 시도해 주세요`,errBlocked:`현재 계정은 이 작업이 제한되어 있습니다`,errAuthExpired:`세션이 만료되었습니다. 다시 로그인해 주세요`,capacityError:`한 항목 유형이 50,000개를 초과합니다. 원본은 유지됩니다. 항목을 줄이고 다시 시도하세요.`,errGeneric:`작업에 실패했습니다. 잠시 후 다시 시도해 주세요`},select:{open:`선택`,tip:`여러 작품을 선택해 일괄 작업 (Shift+클릭으로 범위 선택)`,done:`완료`,count:`<b>{n}</b>편 선택됨`,selectPage:`페이지 전체 선택`,unselectPage:`페이지 선택 해제`,clear:`비우기`,download:`다운로드`,copy:`링크 복사`,mark:`다운로드됨으로 표시`,unmark:`다운로드 표시 해제`,wantAdd:`찜 추가`,wantRemove:`찜 제거`,wantAdded:`{n}편을 찜 목록에 추가함`,list:`리스트에 추가`,removeFromList:`리스트에서 제거`,removingFromList:`제거 중…`,noLinks:`선택한 작품에 사용 가능한 링크가 없습니다`,cardSelect:`{code} 선택`,cardSelected:`{code} 선택 해제`},recommend:{barPersonalized:`취향 맞춤 추천`,barColdStart:`인기 엄선작 표시 중 — 선호 배우나 찜 추가 시 더 정확해집니다`,barQuickPicked:`선택한 {n}개 장르 기준 추천`,signalSummary:`다운로드 {added} · 찜 {want} · 선호 배우 {fav} · 리스트 {lists}`,refresh:`새로고침`,includeWanted:`찜 포함`,includeWantedTip:`켜면 찜 목록에 추가한 작품도 맞춤 추천에 포함됩니다`,managePrefs:`추천 설정`,coldGuideText:`선호 장르를 몇 개 선택해 바로 맞춤 추천을 받아보세요:`,coldGuideClose:`닫기`,styleTitle:`추천 스타일`,styleDefaultBadge:`기본`,style_familiar:`익숙한 배우 중심`,styleDesc_familiar:`선호 배우 작품을 더 많이 표시`,style_balanced:`균형 추천`,styleDesc_balanced:`선호 배우와 취향에 맞는 다른 작품을 균형 있게 표시`,style_explore:`더 많이 탐색`,styleDesc_explore:`미선호 배우 작품을 더 많이 발견`,style_new_only:`새로운 배우만`,styleDesc_new_only:`선호 배우 출연작을 모두 제외하고 출연진 정보가 명확한 작품만 표시`,styleFallbackNote:`앞의 3개 스타일은 필터 후 작품이 부족할 때 선호 배우 비율이 늘 수 있습니다. 「새로운 배우만」은 항상 엄격하게 제외합니다.`,scopedViewNotice:`선택한 범위 기준으로 표시 중`,scopedViewHint:`현재 보기를 나가면 선택한 추천 스타일이 다시 적용됩니다`,strictUnsupportedToast:`현재 서버에서 「새로운 배우만」을 지원하지 않습니다. 잠시 후 다시 시도하거나 다른 스타일을 선택해 주세요`,strictEmptyTitle:`「새로운 배우만」 조건에 맞는 작품이 없습니다`,strictEmptySub:`추천 스타일을 바꾸거나 필터를 초기화해 보세요. 다른 스타일로 자동 전환되지 않습니다`,changeStyleBtn:`추천 스타일 변경`,reasonFavActor:`선호 배우 출연 · {actor}`,reasonFavActorGeneric:`선호 배우 출연`,reasonActor:`취향 기록의 배우: {actor}`,reasonPreferredGenre:`선택한 장르 「{genres}」 일치`,reasonGenre:`취향에 맞는 「{genres}」`,reasonInferredGenre:`선호 배우들이 자주 출연하는 장르`,reasonInferredMaker:`선호 배우와 자주 협업한 제작사: {maker}`,reasonInferredDirector:`선호 배우와 자주 협업한 감독: {director}`,reasonGenreTag:`「{genres}」`,reasonMaker:`취향에 맞는 제작사: {maker}`,reasonDirector:`취향에 맞는 감독: {director}`,reasonSimilarWant:`찜한 작품과 {dims} 유사`,reasonSimilarAdded:`다운로드한 작품과 {dims} 유사`,reasonSimilarList:`리스트 작품과 {dims} 유사`,simDim_genre:`장르`,simDim_maker:`제작사`,simDim_director:`감독`,simDimSep:`·`,reasonRecentHot:`최근 인기 신작`,reasonRecentQuality:`최근 고평점 신작`,reasonCurated:`전체 엄선작`,reasonSurprise:`비슷한 장르의 새로운 배우 탐색`,reasonSurpriseNew:`미선호 배우의 고평점 작품`,reasonExplore:`고평점 발굴`,reasonCold:`전체 엄선작`,reasonSimilar:`유사: {dims}`,dimActor:`같은 배우`,dimGenre:`유사 장르`,dimMaker:`같은 제작사`,dimDirector:`같은 감독`,dismiss:`관심 없음`,dismissOf:`{code} 관심 없음 표시`,dismissConfirmTitle:`관심 없음으로 표시할까요?`,dismissConfirmBtn:`확인`,dismissedToast:`관심 없음으로 표시했습니다 ({code})`,dismissedLabel:`관심 없음 표시됨`,undismissOf:`{code} 관심 없음 해제`,undismissedToast:`관심 없음 표시를 해제했습니다 ({code})`,similar:`비슷한 작품`,similarOf:`{code}와 비슷한 작품 보기`,similarTitle:`{code}와 비슷한 작품`,similarChip:`유사: {code}`,clearSimilar:`비슷한 작품 닫기`,clearSimilarOf:`{code} 비슷한 작품 필터 해제`,similarEmpty:`유사한 미다운로드 작품이 없습니다`,emptyTitle:`현재 필터에 남은 미시청 추천이 없습니다`,emptySub:`찜 포함을 켜거나 추천 설정 및 필터를 조정해 보세요`,profileTitle:`추천 취향`,profileEmpty:`아직 선호 신호가 부족합니다. 추천 탭이나 배우/찜 추가 후 자동 생성됩니다.`,profileTryBtn:`맞춤 추천 보기`,topGenres:`선호 장르`,topActors:`선호 배우`,topMakers:`선호 제작사`,blockedGenres:`차단된 장르`,blockedActors:`차단된 배우`,addBlockedGenre:`차단할 장르 검색…`,addBlockedActor:`차단할 배우 검색…`,removeBlock:`{name} 차단 해제`,noBlocked:`차단된 항목 없음`,dismissedCount:`관심 없음 {n}편`,clearDismissed:`관심 없음 기록 비우기`,viewDismissed:`목록 보기`,dismissedListTitle:`관심 없음 목록`,dismissedListHint:`아래 작품은 탐색 및 추천에서 숨겨져 있습니다. 「복원」으로 개별 복구할 수 있습니다`,dismissedSearchPlaceholder:`품번, 제목 또는 배우 검색…`,dismissedListEmpty:`숨긴 작품이 없습니다`,dismissedUnavailable:`삭제되었거나 이용할 수 없음`,restoreBtn:`복원`,dismissedCleared:`숨긴 작품을 모두 해제했습니다`,clearDismissedConfirm:`관심 없음 기록 {n}건을 모두 삭제할까요? 해당 작품이 다시 추천될 수 있습니다.`,clearedDismissedToast:`관심 없음 기록을 비웠습니다`},trending:{title:`인기`,desc:`최근 커뮤니티 인기 순 정렬`,windowGroup:`인기 집계 기간`,window_24h:`오늘`,window_7d:`이번 주`,window_30d:`이번 달`,statusLive_24h:`최근 24시간 커뮤니티 인기 기준 · 업데이트 {time}`,statusLive_7d:`최근 7일 커뮤니티 인기 기준 · 업데이트 {time}`,statusLive_30d:`최근 30일 커뮤니티 인기 기준 · 업데이트 {time}`,statusLiveNoTime_24h:`최근 24시간 커뮤니티 인기 기준`,statusLiveNoTime_7d:`최근 7일 커뮤니티 인기 기준`,statusLiveNoTime_30d:`최근 30일 커뮤니티 인기 기준`,statusMixed_24h:`최근 24시간 데이터가 적어 장기 인기 순위로 보완 중 · 업데이트 {time}`,statusMixed_7d:`최근 7일 데이터가 적어 월간 인기 순위로 보완 중 · 업데이트 {time}`,statusMixed_30d:`최근 30일 데이터가 적어 전체 엄선작으로 보완 중 · 업데이트 {time}`,statusFallback:`최근 인기작과 전체 엄선작`,rankAria:`전체 {window} 인기 {n}위`,badgeRising:`인기 급상승`,badgeRisingHeat:`오늘 {n}명 주목 · 급상승`,badgeDownloads:`다운로드 인기`,badgeDownloadsHeat:`최근 {n}명 다운로드`,badgeDiscussed:`활발한 토론`,badgeDiscussedHeat:`{n}명 토론 참여`,badgeListed:`리스트 다수 수록`,badgeHot:`최근 인기`,badgeHot24hHeat:`24시간 내 {n}명 주목`,badgeHot7dHeat:`이번 주 {n}명 주목`,badgeHot30dHeat:`이번 달 {n}명 주목`,badgeFallback:`전체 엄선작`,badgeTip:`인기 ({window}): {label}`,emptyTitle:`현재 필터에 해당하는 인기 작품이 없습니다`,emptySub:`기간을 변경하거나 숨기기 설정을 끄고 필터를 초기화해 보세요`,showOwned:`숨겨진 항목 표시`},detail:{back:`뒤로`,breadcrumb:`작품 상세 경로`,home:`라이브러리`,pageTitle:`작품 상세`,openOf:`{code} 상세 보기`,share:`공유`,shareCopied:`상세 페이지 링크를 복사했습니다`,zoomCover:`표지 확대`,actors:`출연`,director:`감독`,directorOf:`감독 "{name}" 검색`,maker:`제작사`,date:`출시일`,added:`등록일`,genres:`장르`,genreOf:`장르 "{name}" 필터링`,resource:`리소스 링크`,noLink:`다운로드 링크가 없습니다`,downloadSubtitle:`자막`,externalPage:`{site}`,shotsTitle:`미리보기 스크린샷`,shotsFullscreen:`전체 화면`,shotsExpand:`클릭하여 모든 스크린샷 보기`,shotsFullSheet:`전체 원본`,shotsShowAll:`전체 {n}장 보기`,shotsShowLess:`접기`,shotsFrameOf:`{i} / {n}번째 미리보기`,addComment:`새 댓글 작성`,commentsJump:`댓글 {n}개`,listsCount:`리스트 {n}개에 수록`,listsTitle:`이 작품이 담긴 리스트`,similarTitle:`비슷한 작품`,similarAll:`전체 보기`,notFoundTitle:`품번 {code}을(를) 찾을 수 없습니다`,notFoundDesc:`아직 등록되지 않았거나 삭제된 작품일 수 있습니다.`,loadFailed:`작품 상세 정보를 불러오지 못했습니다`,seoLoadingDesc:`{code}의 표지, 출연진, 장르, 미리보기, 댓글 및 다운로드 링크를 확인하세요.`},guide:{badge:`새 기능`,skip:`건너뛰기`,prev:`이전`,next:`다음`,done:`확인`,stepsLabel:`안내 단계`,stepOf:`{i} / {n}단계`,stepPrefsTitle:`설정에 새 스위치가 추가됐어요`,stepPrefsDesc:`다운로드와 찜을 따로 숨길 수 있고, 다운로드 후 자동 제거도 켤 수 있어요.`,stepSearchTitle:`숨긴 작품도 검색돼요`,stepSearchDesc:`숨겨진 작품이 검색되면 상단에 접혀 표시되며, 누르면 바로 펼쳐 볼 수 있어요.`,stepWantTitle:`찜 정리가 편해졌어요`,stepWantDesc:`해제해도 화면이 바로 튀지 않고, 일괄 작업에서 한 번에 제거할 수 있어요.`,stepFilterTitle:`어디서든 깔끔하게 새로 필터`,stepFilterDesc:`찜·리스트·상세에서 필터나 검색을 누르면 이전 조건을 비우고 전체에서 찾아요.`,stepAccountTitle:`이메일로 로그인하고 데이터 지키기`,stepAccountDesc:`여기서 이메일로 가입하거나 로그인하세요. 로그인하면 찜 목록 등이 클라우드에 저장돼 다른 기기에서도 볼 수 있어요.`,stepThemeTitle:`외관 테마를 골라 보세요`,stepThemeDesc:`설정에서 다크, 라이트, 시스템 따라가기를 고르면 모든 페이지에 바로 적용돼요.`,stepUnmarkTitle:`다운로드 표시도 되돌릴 수 있어요`,stepUnmarkDesc:`「추가됨」을 더블클릭하면 다운로드 표시가 해제되고, 나중에 다시 추가할 수 있어요.`,stepListAuthorTitle:`작성자의 리스트를 한눈에`,stepListAuthorDesc:`리스트 상세에서 작성자 아바타나 이름을 누르면 그 사람의 공개 리스트를 모두 볼 수 있어요.`,stepExpectTitle:`기대작 입고 알림`,stepExpectDesc:`기다리는 품번을 여기에 등록해 두면 입고 시 오른쪽 위에 숫자로 알려주고, 로그인하면 자동 동기화돼요.`,stepFavAllTitle:`즐겨찾기 배우 작품 한 번에 보기`,stepFavAllDesc:`왼쪽 「즐겨찾기」를 누르면 모든 즐겨찾기 배우의 작품을 보고, 오른쪽 화살표 버튼으로 펼치거나 접어요.`,stepDismissTitle:`언제든 「관심 없음」으로 숨기기`,stepDismissDesc:`카드에 마우스를 올리고 「관심 없음」을 누르면 숨길 수 있어요. 설정에서 기록을 언제든 비울 수 있어요.`,stepMultiDlTitle:`여러 링크는 먼저 고르고 다운로드`,stepMultiDlDesc:`링크가 여러 개인 작품은 다운로드 전에 선택 창이 열리며, 다시 묻지 않기도 선택할 수 있어요.`,stepDateFilterTitle:`날짜 필터`,stepDateFilterDesc:`필터의 날짜 탭에서 빠른 기간, 하루 또는 날짜 범위로 작품을 조회할 수 있어요.`,stepMarkModeTitle:`다운로드됨 표시 전용`,stepMarkModeDesc:`다운로드 설정에서 표시를 선택하면 클릭 시 로컬에 다운로드됨으로만 기록돼요.`,stepLevelCheckinTitle:`레벨과 일일 출석`,stepLevelCheckinDesc:`마이페이지에서 매일 출석해 기여도를 쌓고, 계정 레벨 옆 아이콘에서 규칙을 확인할 수 있어요.`},announcement:{label:`공지사항`,badge:`공지`,close:`현재 공지 닫기`},changelog:{title:`업데이트 내역`,latest:`최신`,typeFeat:`새 기능`,typeOpt:`개선`,typeFix:`수정`,guideTitle:`새 기능 안내`,guideDesc:`최근 추가된 편리한 기능을 한 번에 둘러보세요`,replayGuide:`안내 보기`,guideDescSteps:`이번 버전의 새 기능 {n}가지를 둘러보세요`,guideNone:`이 버전에는 기능 안내가 없어요`,prevRelease:`최신 업데이트`,nextRelease:`이전 업데이트`,r26_i1_d:`「리소스 제보」에 「제보 내역」 탭을 추가해 심사 상태 확인, 상태별 필터링 및 확인 중인 제보 철회를 지원해요`,r26_i2_d:`제보한 리소스를 다른 사용자가 다운로드하면 매일 자동으로 추가 기여도를 정산해요(건당 최대 50점, 일일 한도 20점)`,r26_i3_d:`댓글에 싫어요와 내 댓글 삭제 기능을 추가했어요(좋아요와 상호 배타적이며 작성자 기여도에 영향 없음)`,r26_i4_d:`다중 선택 바와 일괄 작업 창에 「다운로드됨 일괄 해제」를 추가하고 실행 취소도 지원해요`,r26_i5_d:`모바일 화면을 전면 개편해 하단 탭을 독립 페이지로 분리하고 세부 정렬 접기 및 마이 페이지를 깔끔하게 정리했어요`,r26_i6_d:`추천 모드에서 검색할 때 추천 제외 규칙이 적용되지 않도록 개선하고, 검색어를 지우면 자동으로 추천으로 돌아가요`,r26_i7_d:`필터 후 일괄 링크 복사 속도를 개선해 대량 복사 시에도 제한에 걸리지 않고 안정적으로 동작해요`,r26_i8_d:`iOS 기기에서 115 / PikPak 스크립트 없는 붙여넣기 다운로드, 일괄 복사 및 다중 선택 복사가 실패하던 문제를 수정했어요`,r26_i9_d:`필터링 후 대량 링크를 일괄 복사할 때 간헐적으로 수동 복사 안내가 뜨던 문제를 수정했어요`,r26_i10_d:`「링크 복사」를 눌렀을 때 간헐적으로 반응이 없던 문제를 수정했어요`,r25_i1_d:`다운로드 설정에 「PikPak」 방식을 추가해 마그넷·ed2k 오프라인 다운로드와 중국어 자막 동시 저장을 지원해요(최신 Tampermonkey 스크립트 필요)`,r25_i2_d:`필터의 「날짜」 탭에 「출시일 / 등록일」 전환을 추가해 등록일 기준으로 작품을 찾을 수 있어요`,r25_i3_d:`복사하거나 다운로드한 리소스가 이후 심사로 내려가면 이번 달 추가 다운로드 한도를 자동으로 +1 보상하며, 일일 한도 소진 후 우선 사용돼요`,r25_i4_d:`직접 만든 리스트에서 여러 작품을 선택할 때 「리스트에서 제거」 버튼과 실행 취소 기능을 추가했어요`,r25_i5_d:`홈 상단에 공지 바를 추가해 최신 공지를 확인하고 한 번에 닫을 수 있어요`,r25_i6_d:`리스트 화면에서 필터를 열어도 현재 리스트 범위가 유지되어 리스트 안의 작품을 바로 추가 필터링할 수 있어요`,r25_i7_d:`추천 「새로고침」과 상세 페이지 「비슷한 작품」을 개선해 중복 노출을 줄이고 같은 장르의 다양한 배우 작품을 우선 보여줘요`,r25_i8_d:`리소스 팝업의 「오류」 신고 버튼 위치를 조정해 실수 클릭을 줄였고, 신규 등록 리소스는 72시간 후부터 오류 신고가 열려요`,r25_i9_d:`작품 정보 출처를 넓혀 아마추어 작품과 감독, 장르 등의 기본 정보 커버리지를 높였어요`,r25_i10_d:`작품 상세 페이지에서 목록으로 돌아올 때 간헐적으로 검은 화면이 뜨거나 위치가 어긋나던 문제를 수정했어요`,r25_i11_d:`브라우저 창으로 다시 돌아올 때 목록이 불필요하게 새로고침되며 버벅이던 문제를 수정했어요`,r25_i12_d:`모바일에서 검색 결과가 적을 때 빠르게 스크롤하면 상단 바가 깜빡이며 흔들리던 문제를 수정했어요`,r24_i1_d:`리소스 링크 팝업에 「오류」 신고 버튼과 신고 수를 추가해 클릭 한 번으로 신고하거나 취소할 수 있어요`,r24_i2_d:`상단 검색창과 배우 필터 입력란에 한 번에 지우기 버튼을 추가했어요`,r24_i3_d:`검색과 필터에서 간체자와 번체자를 서로 매칭할 수 있어요`,r24_i4_d:`일일 다운로드 한도는 성공한 작품만 하루 1회 집계하며, 일괄 다운로드 시 이미 받은 작품은 건너뛰고 한도를 차감하지 않아요`,r24_i5_d:`시간당 리소스 제출 한도를 1000건으로 높여 많은 링크를 한 번에 제출하기 더 편해졌어요`,r24_i6_d:`「찜 숨기기」나 「다운로드 숨기기」를 켜도 일부 작품이 보이거나 기록이 많을 때 예전 작품이 다시 나타나던 문제를 수정했어요`,r24_i7_d:`「T38-078」처럼 영문과 숫자가 섞인 접두사 품번을 제출할 때 인식되지 않던 문제를 수정했어요`,r24_i8_d:`팝업이 열린 상태에서 알림 메시지가 팝업 뒤로 가려지던 문제를 수정했어요`,r23_i1_d:`필터의 「링크 유형」 탭에 「단독 작품」을 추가해 배우 1명만 출연한 작품을 한 번에 모아볼 수 있어요`,r23_i2_d:`미등록 품번 검색 시 빈 결과 화면에서 한 번에 「기대작」에 추가하고 바로 확인할 수 있어요`,r23_i3_d:`기여도에 공개 리스트, 우수 댓글, 연속 출석, 계정 완성 보너스를 추가해 레벨업 방법이 더 다양해졌어요`,r23_i8_d:`다운로드 설정에 「같은 폴더에 자막 동시 다운로드」를 추가해 115, aria2, CloudDrive2로 중국어 자막이 있는 작품을 받을 때 자막도 같은 폴더에 자동 저장돼요 (Tampermonkey 스크립트를 최신 버전으로 업데이트해야 해요)`,r23_i4_d:`차단한 배우는 이제 단독 작품만 숨겨지며, 여러 배우가 함께 출연한 작품은 그대로 표시돼요`,r23_i5_d:`기대작 목록이 많을 때도 등록 여부 확인이 더 안정적이고 매끄러워졌어요`,r23_i6_d:`상세 페이지에서 목록으로 돌아갈 때 다시 불러오거나 깜빡이던 문제를 수정해 원래 위치를 유지해요`,r23_i7_d:`즐겨찾기 배우가 많을 때 목록을 펼치면 버벅이던 문제를 수정했어요`,r22_i1_d:`필터에 날짜 탭을 추가해 빠른 선택, 단일·범위 지정, 연·월 빠른 이동을 지원`,r22_i2_d:`다운로드 설정 맨 앞에 표시 옵션을 추가해 기본값 선택 시 로컬에 다운로드됨으로만 기록`,r22_i3_d:`마이페이지에 계정 레벨과 기여도 통계를 추가해 제출·피드백·일일 출석으로 레벨업 가능`,r21_i1_d:`「기대작」 기능을 추가해 기다리는 품번을 등록하고, 등록 시 숫자 알림과 기기 간 동기화를 지원해요`,r21_i2_d:`사이드바의 「즐겨찾기」를 누르면 즐겨찾기 배우의 모든 작품을 한 번에 보고, 오른쪽 버튼으로 펼치거나 접을 수 있어요`,r21_i3_d:`찜 목록을 추가 순서로 정렬할 수 있으며, 기본값으로 최근 추가한 작품이 먼저 보여요`,r21_i4_d:`메인 목록과 상세 페이지 유사 작품에 「관심 없음」을 추가했고, 설정에서 기록을 언제든 비울 수 있어요`,r21_i5_d:`다운로드 링크가 여러 개인 작품은 다운로드 전에 선택 창이 뜨며, 다시 묻지 않기를 선택할 수 있어요`,r21_i6_d:`사이트 전체의 「보고 싶음」 명칭을 「찜」으로 통일했어요`,r21_i7_d:`다운로드·찜 숨기기 설정이 재생목록에서도 적용되며, 배우 페이지 필터 시 현재 배우 조건이 유지돼요`,r21_i8_d:`모바일 짧은 알림에서 품번이 두 줄로 끊기던 문제를 수정했어요`,r21_i9_d:`모바일에서 필터 창을 열 때 키보드가 자동으로 올라와 항목을 가리던 문제를 수정했어요`,r0_i1_d:`이메일로 가입·로그인할 수 있어요. 로그인하면 데이터가 자동으로 클라우드에 저장돼 다른 기기에서도 볼 수 있어요`,r0_i2_d:`설정에서 외관 테마를 바꿀 수 있어요: 다크, 라이트, 시스템 따라가기`,r0_i3_d:`「추가됨」을 더블클릭하면 다운로드 표시가 해제되고 다시 추가할 수 있어요`,r0_i4_d:`새로고침할 때 왼쪽 즐겨찾기 배우 목록 끝이 회색으로 깜빡이지 않아요`,r0_i5_d:`리스트 상세에서 작성자를 누르면 그 사람의 공개 리스트를 모두 볼 수 있어요`,r1_i1_d:`설정에서 스위치를 켜면 다운로드 추가 시 보고 싶음에서 자동으로 제거돼요`,r1_i2_d:`보고 싶음 일괄 작업에 한 번에 비우는 기능을 추가했고 실행 취소도 지원해요`,r1_i3_d:`숨기기 설정 중 검색에 걸린 작품은 상단에 접혀 표시되며 눌러서 바로 볼 수 있어요`,r1_i4_d:`상단에서 언제든 업데이트 내역을 확인하고 기능 안내를 다시 볼 수 있어요`,r1_i5_d:`다운로드와 보고 싶음 숨기기를 분리했고 해제해도 화면이 바로 새로고침되지 않아요`,r1_i6_d:`페이지 열기, 검색, 페이지 전환이 더 빠르고 부드러워졌어요`,r1_i7_d:`보고 싶음·리스트·상세에서 필터나 검색을 누르면 이전 조건을 비우고 전체에서 찾아요`,r2_i1_d:`평점순에서 오늘·이번 주·이번 달별로 최근 고평점 작품을 살펴볼 수 있어요`,r2_i2_d:`배우 목록 아래로 스와이프 닫기, 상단바 자동 축소, 상세 하단 빠른 도구바를 개선했어요`,r2_i3_d:`표기가 달라 나뉘어 있던 동일 배우를 합쳐 작품을 빠짐없이 볼 수 있어요`,r3_i1_d:`링크가 여러 개인 작품은 크기와 종류를 보고 원하는 링크를 고를 수 있어요`,r3_i2_d:`리스트 생성·저장·공유와 동기화 코드를 통한 여러 기기 기록 동기화를 지원해요`,r3_i3_d:`상세 페이지에서 미리보기 이미지를 한눈에 보고 비슷한 작품으로 바로 이동할 수 있어요`,r3_i4_d:`추천 설정과 각종 팝업을 깔끔하게 다듬어 평소 사용이 더 가벼워졌어요`,feedbackLabel:`의견 보내기`,feedbackPlaceholder:`원하는 기능이나 불편한 점이 있다면 편하게 남겨 주세요…`,feedbackSend:`보내기`,feedbackSending:`보내는 중…`,feedbackWait:`{n}초`,feedbackSent:`소중한 의견이 접수되었어요`,feedbackTooLong:`최대 {max}자까지 입력할 수 있어요`,feedbackErrEmpty:`의견이나 피드백 내용을 입력해 주세요`,feedbackErrJunk:`조금 더 구체적인 내용을 입력해 주세요`,feedbackErrCooldown:`너무 빠르게 보냈어요. {n}초 뒤 다시 시도해 주세요`,feedbackErrRate:`요청이 너무 많아요. 잠시 후 다시 시도해 주세요`,feedbackErrDup:`이미 같은 의견이 접수되었어요`,feedbackErrBlocked:`현재 피드백을 보낼 수 없어요`,feedbackErrFull:`피드백 대기열이 잠시 가득 찼어요`}}},Ju=[{code:`zh-CN`,label:`简体中文`},{code:`zh-TW`,label:`繁體中文`},{code:`en`,label:`English`},{code:`ja`,label:`日本語`},{code:`ko`,label:`한국어`}],Yu=`ltx.lang`;function Xu(e=navigator.languages?.length?navigator.languages:[navigator.language]){for(let t of e){let e=t.toLowerCase();if(e.startsWith(`zh`))return/hant|-tw|-hk|-mo/.test(e)?`zh-TW`:`zh-CN`;if(e.startsWith(`ja`))return`ja`;if(e.startsWith(`ko`))return`ko`;if(e.startsWith(`en`))return`en`}return`en`}function Zu(){try{let e=localStorage.getItem(Yu);if(Ju.some(t=>t.code===e))return e}catch{}return Xu()}var Qu=k(Zu()),$u={"zh-CN":`Jasna-LTX 资源库：按番号、标题、女优、片商与分类检索作品，查看封面、评分与截图，并推送至 115、PikPak、aria2、qBittorrent 或 CloudDrive2。`,"zh-TW":`Jasna-LTX 資源庫：按番號、標題、女優、片商與分類檢索作品，查看封面、評分與截圖，並推送至 115、PikPak、aria2、qBittorrent 或 CloudDrive2。`,en:`Jasna-LTX Library: search by code, title, actress, studio, or genre. View covers, ratings, and screenshots, or send to 115, PikPak, aria2, qBittorrent, or CloudDrive2.`,ja:`Jasna-LTX ライブラリ：品番・タイトル・女優・メーカー・ジャンルで検索し、表紙・評価・画像を確認して 115・PikPak・aria2・qBittorrent・CloudDrive2 へ送信できます。`,ko:`Jasna-LTX 라이브러리: 품번, 제목, 배우, 제작사, 장르별로 작품을 검색하고 표지, 평점, 스크린샷을 확인하거나 115, PikPak, aria2, qBittorrent, CloudDrive2로 전송하세요.`},ed=null;function td(e){ed=e,e(Qu.value)}function nd(e){if(ed){ed(e);return}let t=`Jasna-LTX ${sd(e,`app.brand`)??`Library`}`,n=$u[e];document.title=t,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,n),document.querySelector(`meta[property="og:title"]`)?.setAttribute(`content`,t),document.querySelector(`meta[property="og:description"]`)?.setAttribute(`content`,n),document.querySelector(`meta[name="twitter:title"]`)?.setAttribute(`content`,t),document.querySelector(`meta[name="twitter:description"]`)?.setAttribute(`content`,n);let r=document.querySelector(`script[type="application/ld+json"]`);if(r)try{let e=JSON.parse(r.textContent||`{}`);e.name=t,e.description=n,r.textContent=JSON.stringify(e)}catch{}}function rd(e){Qu.value=e;try{localStorage.setItem(Yu,e)}catch{}}function id(){try{let e=localStorage.getItem(Yu);e&&Ju.some(t=>t.code===e)&&(Qu.value=e)}catch{}}var ad={};function od(e,t=``,n={}){for(let[r,i]of Object.entries(e)){let e=t?`${t}.${r}`:r;typeof i==`string`?n[e]=i:i&&typeof i==`object`&&od(i,e,n)}return n}function sd(e,t){return(ad[e]??=od(qu[e]))[t]}function I(e,t){let n=sd(Qu.value,e)??sd(`zh-CN`,e)??e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):e):n}var cd={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},ld=e=>e.replace(/[&<>"']/g,e=>cd[e]);function ud(e,t={}){let n={};for(let e in t)n[e]=ld(String(t[e]));return I(e,n)}function dd(e){return F.originalTitle&&e.title?e.title:Qu.value===`zh-TW`?e.title_zh||e.title:Qu.value===`zh-CN`?e.title_zh?Tl(e.title_zh):e.title:e.title||e.title_zh}function fd(e,t=``){if(!e)return t;let[n,r,i]=e;return Qu.value===`zh-TW`?n||i||r||t:Qu.value===`zh-CN`?(n?Tl(n):``)||i||r||t:(Qu.value===`en`||Qu.value===`ko`?r:i)||(n?Tl(n):``)||i||r||t}function pd(e){if(!e||!e.includes(`,`))return e;let t=e.split(`,`).map(e=>e.trim()).filter(Boolean);return t.length<=1?e:Qu.value===`ja`?t.find(e=>/[ぁ-んァ-ヶ一-龯]/.test(e))??t[0]:t.find(e=>/^[\x20-\x7E]+$/.test(e))??t[0]}var md=[`year`,`month`,`day`,`weekday`,`hour`,`minute`,`second`,`dateStyle`,`timeStyle`],hd=new Map;function gd(e,t){let n=Qu.value,r=md.some(e=>e in t)?{hour12:!1,...t}:{year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`2-digit`,second:`2-digit`,hour12:!1,...t},i=[n];for(let e of Object.keys(r).sort())i.push(`${e}=${String(r[e])}`);let a=i.join(`\0`),o=hd.get(a);return o||(hd.size>=32&&hd.clear(),o=new Intl.DateTimeFormat(n,r),hd.set(a,o)),o.format(e)}A(Qu,e=>{document.documentElement.lang=e,nd(e)},{immediate:!0});var _d=256*2**30;function vd(e){return/^ed2k:\/\//i.test(e)?`ed2k`:`magnet`}function yd(e){if(/^ed2k:\/\//i.test(e)){let t=e.indexOf(`|`),n=t<0?-1:e.indexOf(`|`,t+1),r=n<0?-1:e.indexOf(`|`,n+1);if(r<0)return 0;let i=e.indexOf(`|`,r+1),a=(i<0?e.slice(r+1):e.slice(r+1,i)).trim();if(!/^\d+$/.test(a))return 0;let o=Number(a);return Number.isSafeInteger(o)&&o>0&&o<=_d?o:0}if(/^magnet:\?/i.test(e))try{let t=new URLSearchParams(e.slice(8)).get(`xl`)?.trim();if(t&&/^\d+$/.test(t)){let e=Number(t);if(Number.isSafeInteger(e)&&e>0&&e<=_d)return e}}catch{}return 0}function bd(e){return e.resources?.length?[...e.resources]:!e.link&&!e.hasLink?[]:[{...e.linkId?{id:e.linkId}:{},...e.linkName?{name:e.linkName}:{},link:e.link||``,type:e.linkType??(e.link?vd(e.link):`magnet`),size:typeof e.size==`number`&&e.size>0?e.size:e.link?yd(e.link):0,...e.linkPending?{pending:!0}:{},...typeof e.added_at==`number`&&e.added_at>0?{added_at:e.added_at}:{}}]}function xd(e){return e?!!(e.hasLink||e.link||e.resources&&e.resources.length>0):!1}function Sd(e){return e?typeof e.resourceCount==`number`&&e.resourceCount>1||!!(e.resources&&e.resources.length>1):!1}var Cd=1024**3,wd=1024**2,Td=e=>e.startsWith(`ed2k://`)?e.split(`|`):null,Ed=e=>{try{return decodeURIComponent(e)}catch{return e}},Dd=e=>yd(e);function Od(e){if(!Number.isFinite(e)||e<=0)return``;let t=e/Cd;return t>=1024?`${(t/1024).toFixed(2)} TB`:t>=1?`${t.toFixed(2)} GB`:`${Math.max(1,Math.round(e/wd))} MB`}function kd(e){let t=Td(e);if(t)return Ed(t[2]);if(e.startsWith(`magnet:?`))try{let t=new URLSearchParams(e.slice(8)).get(`dn`)?.trim();if(t)return t}catch{}return e}function Ad(e){let t=kd(e);if(!t.startsWith(`magnet:?`))return t;try{let t=new URLSearchParams(e.slice(8)).getAll(`xt`).find(e=>/^urn:btih:/i.test(e));if(t)return`btih:${t.slice(9).toUpperCase()}`}catch{}return t}function jd(e,t){let n=Td(e),r=n&&/\.([0-9a-z]{1,5})\s*$/i.exec(Ed(n[2]))?.[1];return!n||!r?e:(n[2]=`${t}.${r.toLowerCase()}`,n.join(`|`))}var Md=(e,t)=>F.cleanNames?jd(e,t):e;function Nd(e){let t=Dd(e);return e.startsWith(`ed2k://`)?` ed2k · ${(t/Cd).toFixed(1)}G`:t>0?` ${I(`card.magnet`)} · ${(t/Cd).toFixed(1)}G`:` ${I(`card.magnet`)}`}function Pd(e){return e?e.linkName?e.linkName:e.link?kd(e.link):``:``}function Fd(e){if(!e)return``;if(e.link)return Nd(e.link);let t=typeof e.size==`number`&&e.size>0?e.size:0;return e.linkType===`ed2k`?t>0?` ed2k · ${(t/Cd).toFixed(1)}G`:` ed2k`:t>0?` ${I(`card.magnet`)} · ${(t/Cd).toFixed(1)}G`:` ${I(`card.magnet`)}`}function Id(e){return e.id||e.link||``}function Ld(e,t=``){if(e.name)return e.name;if(e.link)return Ad(e.link);let n=Rd(e.type??`magnet`);return t?`${t} · ${n}`:n}var Rd=e=>e===`ed2k`?`ed2k`:I(`card.magnet`),zd=e=>e>=1e3?(e/1e3).toFixed(1)+`k`:String(e||0);function Bd(e){if(!e)return``;try{let t=new URL(e).hostname.replace(/^www[.]/,``);return t===`avbase.net`?`AVBase`:t===`javbus.com`?`JavBus`:t===`javdb.com`?`JavDB`:t}catch{return``}}function Vd(e){let t=typeof e==`string`?e.trim():``;if(!t||/[\u0000-\u001f\u007f]/.test(t))return``;try{let e=new URL(t);return e.protocol!==`https:`&&e.protocol!==`http:`||e.username||e.password?``:e.href}catch{return``}}var Hd=[`want`,`added`,`fav_actor`,`fav_seen`,`block_actor`,`saved_list`,`dismiss`,`dislike_genre`,`dislike_actor`,`expect`],Ud={maxOpsPerRequest:200,maxItemsPerKind:5e4,maxItemKeyLen:128,tombstoneDays:90,maxClockSkewMs:3e5},Wd=`gmail.com,googlemail.com,outlook.com,hotmail.com,live.com,msn.com,icloud.com,me.com,mac.com,yahoo.com,qq.com,foxmail.com,163.com,126.com,yeah.net,sina.com,sina.cn,aliyun.com,139.com,189.cn,yahoo.co.jp,naver.com,daum.net,hanmail.net,kakao.com,yahoo.com.tw,yahoo.com.hk,proton.me,protonmail.com`.split(`,`),Gd={submission:3,feedback:2,publicList:2,listLike:.5,comment:1,commentLike:.5,checkin:5,checkinStreak7:5,checkinStreak30:20,bindEmail:3,setDisplayName:3},Kd=[{level:1,minScore:0,key:`lv1`},{level:2,minScore:50,key:`lv2`},{level:3,minScore:200,key:`lv3`},{level:4,minScore:500,key:`lv4`},{level:5,minScore:1200,key:`lv5`},{level:6,minScore:3e3,key:`lv6`}],qd=[{tier:0,dailyResources:60,favActors:20,blockActors:20,expect:20},{tier:1,dailyResources:120,favActors:60,blockActors:60,expect:60},{tier:2,dailyResources:240,favActors:120,blockActors:120,expect:160},{tier:3,dailyResources:480,favActors:240,blockActors:240,expect:400},{tier:4,dailyResources:960,favActors:480,blockActors:480,expect:800},{tier:5,dailyResources:1920,favActors:1e3,blockActors:1e3,expect:1600},{tier:6,dailyResources:null,favActors:2e3,blockActors:2e3,expect:4e3}];function Jd(e){return qd[Number.isFinite(e)?Math.max(0,Math.min(qd.length-1,Math.floor(e))):0]}function Yd(e,t){let n=Jd(e);if(n.tier>=6)return null;let r=qd[n.tier+1];if(!r)return null;let i=n[t];if(i===null)return null;let a=r[t];return a===null||a>i?r:null}function Xd(e,t=1){let n=Number.isFinite(e)&&e>0?Math.round(e*10)/10:0,r=0;for(let e=Kd.length-1;e>=0;e--)if(n>=Kd[e].minScore){r=e;break}let i=Number.isFinite(t)?Math.max(0,Math.min(Kd.length-1,Math.floor(t)-1)):0;i>r&&(r=i);let a=Kd[r],o=Kd[r+1]??null;if(!o)return{level:a.level,key:a.key,minScore:a.minScore,nextScore:null,progress:100,remaining:0,isMax:!0};let s=o.minScore-a.minScore,c=Math.max(0,Math.min(100,Math.round((n-a.minScore)/s*100)));return{level:a.level,key:a.key,minScore:a.minScore,nextScore:o.minScore,progress:c,remaining:Math.max(0,Math.round((o.minScore-n)*10)/10),isMax:!1}}var Zd=k(!1),Qd=class extends Error{status;reason;retryAfter;sitekey;constructor(e,t,n,r,i){super(e),this.status=t,this.reason=n,this.retryAfter=r,this.sitekey=i}};async function $d(e,t){let n;try{n=await Qc(`${N}${e}`,{...t,credentials:`include`})}catch{throw new Qd(I(`submit.errOffline`),0)}let r=await n.json().catch(()=>({})),i=typeof r.reason==`string`?r.reason:void 0,a=typeof r.retry_after==`number`?r.retry_after:void 0,o=typeof r.sitekey==`string`?r.sitekey:void 0,s=typeof r.error==`string`?r.error.trim():``;if(n.status===401)throw new Qd(I(`submit.errHttp`,{status:401}),401,i,a,o);if(n.status===429)throw new Qd(i===`openQuotaExceeded`?s||I(`submit.errOpenQuota`):s&&i&&i!==`rate`?s:I(`submit.errRate`),429,i,a,o);if(!n.ok)throw new Qd(I(`submit.errHttp`,{status:n.status}),n.status,i,a,o);return r}var ef=`ltx.client`,tf=``,nf=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``);function rf(){try{return localStorage.getItem(ef)?.trim()||null}catch{return tf||null}}function af(){tf=``;try{localStorage.removeItem(ef)}catch{}}function of(){try{let e=localStorage.getItem(ef);return e||localStorage.setItem(ef,e=nf()),e}catch{return tf||=nf()}}var sf=(e,t={})=>$d(e,{headers:{Accept:`application/json`,...t}}),L=(e,t,n)=>{let r=JSON.stringify(t);return $d(e,{method:`POST`,headers:{"Content-Type":`application/json`},body:r,...n?.keepalive&&r.length<48e3?{keepalive:!0}:{}})},cf=/magnet:\?[^\s）)]+/i,lf=/^urn:btih:([0-9a-f]{40}|[a-z2-7]{32})$/i,uf=/[\p{L}\p{N}_.-]+\.(?:com|net|la|cc|tv|org|me|xyz)@|(?:www\.)?98t\.la|\[LTX\]|jasna|zigou|magnet:\?xt=urn:btih:[0-9a-z]+/giu,df=/\.(?:mp4|mkv|avi|wmv)$/i,ff=/(\d{3})4K/gi,pf=/(\d{0,4}[A-Za-z]{2,6})[-_ ](\d{2,5})/g,mf=/(\d{0,4}[A-Za-z][A-Za-z0-9]{1,5})[-_ ](\d{2,5})/g,hf=/\d{0,3}([A-Za-z]{2,6})0{0,2}(\d{3,5})/gi,gf=new Set(`LTX.MP.MP3.MP4.MKV.FPS.HHB.WM.PJ.H264.H265.X264.X265.AV1.VP9.AC3.AAC.HEVC.FHD.UHD.HD.CD1.CD2.CD3.PART1.PART2.DISC1.DISC2.CH1.CH2.V1.V2.P1.P2`.split(`.`)),_f=/^[0-9A-Z]+(?:-[0-9A-Z]+)*$/,vf=/^([A-Z]{2,6})(\d{3,5})$/,yf=/^([A-Z0-9]{2,8})[\s_]+(\d{2,6})$/;function bf(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e>=`0`&&e<=`9`}function xf(e){return e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`}function Sf(e){return e>=`0`&&e<=`9`}function Cf(e){let t=e;try{t=decodeURIComponent(t)}catch{}t=t.replace(uf,` `).replace(df,``).replace(ff,`$1 4K`),t=t.replace(/(^|[^A-Za-z])sJUQ/g,`$1JUQ`);let n;for(let e of[pf,mf])for(e.lastIndex=0;(n=e.exec(t))!==null;){let e=n.index,r=e+n[0].length;if(!(e>0&&bf(t[e-1]))&&!(r<t.length&&Sf(t[r]))&&!gf.has(n[1].toUpperCase()))return!0}for(hf.lastIndex=0;(n=hf.exec(t))!==null;){let e=n.index,r=e+n[0].length;if(e>0&&xf(t[e-1]))continue;let i=t.slice(r);if((!i||i.toLowerCase().startsWith(`hhb`)||i[0]===`_`||i[0]>=`a`&&i[0]<=`z`||!/^[\p{L}\p{N}_]/u.test(i))&&!gf.has(n[1].toUpperCase()))return!0}return!1}function wf(e){let t=cf.exec(e);if(!t)return null;let n=t[0],r;try{r=new URLSearchParams(n.slice(8))}catch{return null}let i=r.getAll(`xt`).filter(e=>/^urn:btih:/i.test(e));if(i.length!==1)return null;let a=lf.exec(i[0]);if(!a||Cf(e))return null;let o=a[1].toUpperCase(),s=`btih:${o.slice(0,8)}…${o.slice(-4)}`,c=!!r.get(`dn`)?.trim(),l=e.replace(n,``).trim();return{btih:o,shortLabel:s,strictlyBare:!c&&!l}}function Tf(e){let t=e.trim().replace(/[\u2010-\u2015\u2212\uFF0D]/g,`-`).replace(/\u3000/g,` `).toUpperCase();if(!t)return null;let n=yf.exec(t);n&&(t=`${n[1]}-${n[2]}`);let r=vf.exec(t);return r&&(t=`${r[1]}-${r[2]}`),t.length>32||!_f.test(t)||!/\d/.test(t)?null:t}var Ef=e=>L(`/api/submissions`,{links:e,client:of()}),Df=e=>L(`/api/submissions/withdraw`,{key:e,client:of()});function Of(e={}){let t=new URLSearchParams;e.status&&e.status!==`all`&&t.set(`status`,e.status),e.limit&&e.limit>0&&t.set(`limit`,String(e.limit)),e.offset&&e.offset>0&&t.set(`offset`,String(e.offset));let n=rf();n&&t.set(`client`,n);let r=t.toString();return sf(r?`/api/submissions/mine?${r}`:`/api/submissions/mine`)}var kf=`ltx.sync.queue`,Af=`ltx.sync.cursor`,jf=`ltx.sync.lastAt`,Mf=`ltx.sync.authTick`,Nf=`ltx.sync.uid`,Pf=260,Ff=150,If=15e3,Lf=new Set(Hd),Rf=new Set([`__proto__`,`constructor`,`prototype`]),zf=class extends Error{pendingCount;constructor(e){super(`Unsynced changes pending before logout`),this.pendingCount=e}},Bf=k(null);function Vf(){try{return localStorage.getItem(Nf)?.trim()||``}catch{return``}}function Hf(e){let t=0;for(let[n,r]of Object.entries(e))n!==`favSeen`&&(Array.isArray(r)?t+=r.length:r&&typeof r==`object`&&(t+=Object.keys(r).length));return t}function Uf(e){try{let t=Number(localStorage.getItem(e)||`0`);return Number.isSafeInteger(t)&&t>=0?t:0}catch{return 0}}function Wf(e,t){try{localStorage.setItem(e,t)}catch{}}function Gf(e){try{localStorage.removeItem(e)}catch{}}function Kf(){Wf(Mf,`${Date.now()}:${Math.random().toString(36).slice(2,8)}`)}function qf(e){let t={};for(let[n,r]of Object.entries(e))Rf.has(n)||(t[n]=r);return t}function Jf(e,t){return`${e}\0${t}`}function Yf(){let e={ops:{},pendingMigrateMode:null};try{let t=JSON.parse(localStorage.getItem(kf)||`null`);if(!t||typeof t!=`object`||Array.isArray(t))return e;let n={};if(t.ops&&typeof t.ops==`object`&&!Array.isArray(t.ops))for(let e of Object.values(t.ops)){if(!e||typeof e!=`object`||Array.isArray(e))continue;let t=e;if(typeof t.kind!=`string`||!Lf.has(t.kind)||typeof t.key!=`string`||!t.key||t.key.length>Ud.maxItemKeyLen||typeof t.deleted!=`boolean`)continue;let r=typeof t.updatedAt==`number`&&Number.isFinite(t.updatedAt)?Math.floor(t.updatedAt):Date.now(),i=typeof t.meta==`string`?t.meta:void 0,a=t.kind;n[Jf(a,t.key)]={kind:a,key:t.key,deleted:t.deleted,...i===void 0?{}:{meta:i},updatedAt:r}}return{ops:n,pendingMigrateMode:t.pendingMigrateMode===`merge`||t.pendingMigrateMode===`replace`?t.pendingMigrateMode:null}}catch{return e}}var Xf=k(!1),Zf=k(null);function Qf(e=`levels`){Xf.value=!0,Zf.value=e}var R=D({initialized:!1,authenticated:!1,userId:``,email:``,displayName:``,blocked:!1,hasSyncCode:!1,recoveryRotatedAt:0,turnstileSitekey:``,authMeFailed:!1,status:typeof navigator<`u`&&!navigator.onLine?`offline`:`idle`,cursor:Uf(Af),lastSyncedAt:Uf(jf),pendingCount:0,lastError:``,sessions:[],contributionLoaded:!1,contribution:{score:0,level:1,levelFloor:0,submissions:0,feedback:0,approvedSubmissions:0,acceptedFeedback:0,submissionDownloads:0,submissionDownloadPoints:0,checkins:0,checkedInToday:!1},resourceQuota:null}),$f=M(()=>R.authenticated&&R.contributionLoaded&&!R.contribution.checkedInToday),ep={},tp=M(()=>R.userId?R.userId.slice(0,12):R.email||`guest`),np=null,rp=0,ip=0,ap=0,z=Yf(),op=!1,sp=null,cp=Promise.resolve(),lp;function up(){let e=Date.now();return ip=e>ip?e:ip+1,ip}function dp(){return rp>0}function fp(e){rp++;try{return e()}finally{rp--}}function pp(e){np=e}function mp(){let e=Object.keys(z.ops).length+ +!!z.pendingMigrateMode;R.pendingCount=R.authenticated?e:0}function hp(){mp(),Object.keys(z.ops).length===0&&!z.pendingMigrateMode?Gf(kf):Wf(kf,JSON.stringify(z))}function gp(e){!Number.isSafeInteger(e)||e<0||(R.cursor=e,Wf(Af,String(e)))}function _p(e){R.lastSyncedAt=e,Wf(jf,String(e))}function vp(){clearTimeout(lp),lp=void 0,z={ops:{},pendingMigrateMode:null},Gf(kf),mp()}function yp(e){vp(),Bf.value=null,R.authenticated=!1,R.userId=``,R.email=``,R.displayName=``,R.blocked=!1,R.hasSyncCode=!1,R.recoveryRotatedAt=0,R.cursor=0,R.lastSyncedAt=0,R.sessions=[],R.contributionLoaded=!1,R.contribution={score:0,level:1,levelFloor:0,submissions:0,feedback:0,approvedSubmissions:0,acceptedFeedback:0,submissionDownloads:0,submissionDownloadPoints:0,checkins:0,checkedInToday:!1},R.resourceQuota=null,Gf(Af),Gf(jf),Gf(Nf),e?.clearLocal&&np?.clearLocalAccountData()}function bp(){R.authenticated&&typeof window<`u`&&(typeof navigator<`u`&&!navigator.onLine?R.status=`offline`:(clearTimeout(lp),lp=window.setTimeout(()=>{lp=void 0,R.authenticated&&Cp(()=>Ap())},Ff)))}function xp(e,t,n){let r=z.ops[Jf(e,t)];return!!(r&&r.updatedAt>n)}function Sp(e,t){let n=!!(t?.replaceAll||e.fullResyncRequired),r=n?Object.values(z.ops):void 0;np?.applyRemoteState(e,{replaceCollections:n,skipOp:t?.replaceAll?void 0:xp,replayLocalOps:r}),typeof e.cursor==`number`&&Number.isSafeInteger(e.cursor)&&gp(n?e.cursor:Math.max(R.cursor,e.cursor)),_p(Date.now())}function Cp(e){let t=cp.then(e,e);return cp=t.then(()=>void 0,()=>void 0),t}function wp(e){if(R.authMeFailed=!1,R.turnstileSitekey=e.turnstileSitekey??``,e.authenticated){let t=Vf(),n=e.userId??``;t&&n&&t!==n&&(vp(),np?.clearLocalAccountData()),n&&Wf(Nf,n),R.authenticated=!0,R.userId=n,R.email=e.email??``,R.displayName=e.displayName??``,R.blocked=!!e.blocked,R.hasSyncCode=!!e.hasSyncCode,R.recoveryRotatedAt=typeof e.recoveryRotatedAt==`number`?e.recoveryRotatedAt:0,R.sessions=Array.isArray(e.sessions)?e.sessions:[],R.contributionLoaded=!!(e.contribution&&typeof e.contribution==`object`),R.contribution=e.contribution&&typeof e.contribution==`object`?{score:Number(e.contribution.score)||0,level:Number(e.contribution.level)||1,levelFloor:Number(e.contribution.levelFloor)||0,submissions:Number(e.contribution.submissions)||0,feedback:Number(e.contribution.feedback)||0,approvedSubmissions:Number(e.contribution.approvedSubmissions)||0,acceptedFeedback:Number(e.contribution.acceptedFeedback)||0,submissionDownloads:Number(e.contribution.submissionDownloads)||0,submissionDownloadPoints:Number(e.contribution.submissionDownloadPoints)||0,checkins:Number(e.contribution.checkins)||0,checkedInToday:!!e.contribution.checkedInToday}:{score:0,level:1,levelFloor:0,submissions:0,feedback:0,approvedSubmissions:0,acceptedFeedback:0,submissionDownloads:0,submissionDownloadPoints:0,checkins:0,checkedInToday:!1},R.resourceQuota=e.resourceQuota??null,R.status===`offline`&&(R.status=`idle`),mp()}else yp({clearLocal:R.authenticated||!!Vf()}),R.resourceQuota=e.resourceQuota??null,R.status!==`offline`&&(R.status=`idle`),R.lastError=``}var Tp=new Set([`fav_actor`,`block_actor`,`expect`]);function Ep(e){if(e instanceof Qd){if(R.lastError=e.message,e.status===0){R.status=`offline`;return}if(e.status===401){yp({clearLocal:!0}),R.status=`error`;return}if(e.status===403&&e.reason===`quotaExceeded`){let e=!1;for(let[t,n]of Object.entries(z.ops))!n.deleted&&Tp.has(n.kind)&&(delete z.ops[t],e=!0);z.pendingMigrateMode&&(z.pendingMigrateMode=null,e=!0),e&&hp(),R.status=`error`;return}R.status=`error`}else R.status=`error`,R.lastError=e instanceof Error?e.message:String(e)}function Dp(e,t,n,r){if(dp()||!R.authenticated)return;let i=t.trim();if(!i||i.length>Ud.maxItemKeyLen)return;let a=Jf(e,i),o=up(),s=r;if(e===`fav_seen`&&!n){let e=z.ops[a],t=Number.parseInt(r??``,10),n=e&&!e.deleted?Number.parseInt(e.meta??``,10):-1;Number.isFinite(t)&&t>=0&&(s=String(Math.max(t,Number.isFinite(n)?n:0)))}z.ops[a]={kind:e,key:i,deleted:n,...s===void 0?{}:{meta:s},updatedAt:o},hp(),bp()}async function Op(e){if(np&&R.authenticated){if(typeof navigator<`u`&&!navigator.onLine)z.pendingMigrateMode=e,hp(),R.status=`offline`;else{R.status=`syncing`,R.lastError=``;try{let t=new Map;for(let[e,n]of Object.entries(z.ops))t.set(e,n.updatedAt);let n=qf(np.exportSafeCloudSnapshot());e===`replace`&&(z.ops={});let r=await L(`/api/me/migrate`,{mode:e,snapshot:n});if(z.pendingMigrateMode=null,e===`merge`)for(let[e,n]of t){let t=z.ops[e];t&&t.updatedAt<=n&&delete z.ops[e]}hp(),R.status=`idle`,R.lastError=``,ap=Date.now(),Sp(r,{replaceAll:!!r.fullResyncRequired}),np.refreshOwnedListsIfLoaded().catch(()=>void 0)}catch(t){z.pendingMigrateMode=e,hp(),Ep(t)}}}}async function kp(){if(R.authenticated){if(typeof navigator<`u`&&!navigator.onLine)R.status=`offline`;else{R.status=`syncing`,R.lastError=``;try{let e=await sf(`/api/me/state?since=${encodeURIComponent(String(R.cursor))}`);ap=Date.now(),Sp(e),R.status=`idle`,R.lastError=``}catch(e){Ep(e)}}}}async function Ap(e){if(!R.authenticated)return;if(typeof navigator<`u`&&!navigator.onLine){R.status=`offline`;return}let t=!1;if(z.pendingMigrateMode){if(e?.keepalive)return;let n=z.pendingMigrateMode;if(await Op(n),!R.authenticated||z.pendingMigrateMode)return;t=!0}if(Object.keys(z.ops).length===0)e?.pullIfIdle&&!t&&await kp();else{R.status=`syncing`,R.lastError=``;try{let t=0;for(;Object.keys(z.ops).length>0&&t<Pf;){t++;let n=Object.values(z.ops).sort((e,t)=>e.updatedAt-t.updatedAt).slice(0,Ud.maxOpsPerRequest),r=await L(`/api/me/sync`,{since:R.cursor,...n.length>0?{ops:n}:{}},{keepalive:e?.keepalive});for(let e of n){let t=Jf(e.kind,e.key),n=z.ops[t];n&&n.updatedAt<=e.updatedAt&&delete z.ops[t]}if(hp(),ap=Date.now(),Sp(r),e?.keepalive)break}R.status=`idle`,R.lastError=``}catch(e){Ep(e)}}}function jp(e){R.authenticated&&(z.pendingMigrateMode=e,hp(),bp())}async function Mp(){try{let e=await sf(`/api/auth/me`);return wp(e),e}catch(e){return e instanceof Qd&&(e.sitekey&&!R.turnstileSitekey&&(R.turnstileSitekey=e.sitekey),e.status===0&&(R.status=`offline`)),R.authMeFailed=!0,null}}function Np(){R.authenticated||Mp()}function Pp(){if(R.authenticated||Vf()||!np||!np.hasNonEmptyLocalData())return null;let e=qf(np.exportSafeCloudSnapshot()),t=Hf(e);return t>0?{snapshot:e,itemCount:t}:null}async function Fp(e,t){return vp(),np?.clearLocalAccountData(),af(),R.authenticated=!0,R.userId=e.userId,R.email=e.email,R.displayName=e.displayName??``,typeof e.hasSyncCode==`boolean`&&(R.hasSyncCode=e.hasSyncCode),typeof e.recoveryRotatedAt==`number`&&(R.recoveryRotatedAt=e.recoveryRotatedAt),R.status=`idle`,R.lastError=``,e.userId&&Wf(Nf,e.userId),Sp(e.state,{replaceAll:!0}),gp(e.cursor),ap=Date.now(),_p(ap),Bf.value=t??null,Kf(),await Mp().catch(()=>null),np?.refreshOwnedListsIfLoaded().catch(()=>void 0),e}async function Ip(){return Cp(async()=>{let e=Bf.value;if(!e||!R.authenticated)return;let t=await L(`/api/me/migrate`,{mode:`merge`,snapshot:e.snapshot});Bf.value=null,Sp(t,{replaceAll:!0}),np?.refreshOwnedListsIfLoaded().catch(()=>void 0)})}function Lp(){Bf.value=null}async function Rp(e,t,n){return Cp(async()=>{let r=Pp();return Fp(await L(`/api/auth/register`,{email:e.trim(),password:t,...n?{turnstileToken:n}:{}}),r)})}async function zp(e,t,n){return Cp(async()=>{let r=Pp();return Fp(await L(`/api/auth/login`,{email:e.trim(),password:t,...n?{turnstileToken:n}:{}}),r)})}async function Bp(e,t){return Cp(async()=>{R.authenticated&&(Object.keys(z.ops).length>0||z.pendingMigrateMode)&&await Ap();let n=Pp(),r=await L(`/api/auth/recover`,{syncCode:e.trim(),...t?{turnstileToken:t}:{}});return Fp(r,r.mergedIntoCurrent?null:n)})}async function Vp(e=!1){return Cp(async()=>{let t=await L(`/api/auth/sync-code/rotate`,{revokeOthers:e});return R.hasSyncCode=!0,R.recoveryRotatedAt=t.rotatedAt,Kf(),Mp().catch(()=>null),t})}async function Hp(e,t,n){return Cp(async()=>{let r=await L(`/api/auth/bind-email`,{email:e.trim(),password:t,...n?{turnstileToken:n}:{}});return R.email=r.email,Kf(),Mp().catch(()=>null),r})}async function Up(e,t,n=!1){return Cp(async()=>{let r=await L(`/api/auth/password`,{currentPassword:e,newPassword:t,...n?{revokeOthers:!0}:{}});return n&&(Kf(),Mp().catch(()=>null)),r})}async function Wp(e,t,n){return Cp(async()=>L(`/api/auth/password/reset`,{syncCode:e.trim(),newPassword:t,...n?{turnstileToken:n}:{}}))}async function Gp(){return Cp(async()=>{let e=await L(`/api/auth/checkin`,{});return e.contribution&&typeof e.contribution==`object`&&(R.contributionLoaded=!0,R.contribution={score:Number(e.contribution.score)||0,level:Number(e.contribution.level)||1,levelFloor:Number(e.contribution.levelFloor)||0,submissions:Number(e.contribution.submissions)||0,feedback:Number(e.contribution.feedback)||0,approvedSubmissions:Number(e.contribution.approvedSubmissions)||0,acceptedFeedback:Number(e.contribution.acceptedFeedback)||0,submissionDownloads:Number(e.contribution.submissionDownloads)||0,submissionDownloadPoints:Number(e.contribution.submissionDownloadPoints)||0,checkins:Number(e.contribution.checkins)||0,checkedInToday:!!e.contribution.checkedInToday},e.resourceQuota&&(R.resourceQuota=e.resourceQuota),Kf()),e})}async function Kp(e){return Cp(async()=>{let t=await L(`/api/auth/profile`,{displayName:e});return R.userId=t.userId,R.displayName=t.displayName,Kf(),Mp().catch(()=>null),t})}async function qp(e){let t=await L(`/api/auth/sessions/revoke`,{...e});return e.sessionId&&R.sessions.some(t=>t.id===e.sessionId&&t.current)?(yp({clearLocal:!0}),R.lastError=``,R.status=typeof navigator<`u`&&!navigator.onLine?`offline`:`idle`,Kf()):await Mp().catch(()=>null),t}async function Jp(e){return Cp(async()=>{let t=Object.keys(z.ops).length+ +!!z.pendingMigrateMode;if(!e?.force&&t>0){await Ap();let e=Object.keys(z.ops).length+ +!!z.pendingMigrateMode;if(e>0)throw new zf(e)}if(!(await L(`/api/auth/logout`,{})).ok)throw Error(`Logout not confirmed`);yp({clearLocal:!0}),R.lastError=``,R.status=typeof navigator<`u`&&!navigator.onLine?`offline`:`idle`,Kf()})}function Yp(){op||typeof window>`u`||(op=!0,window.addEventListener(`online`,()=>{R.status===`offline`&&(R.status=`idle`),R.authenticated&&Cp(()=>Ap({pullIfIdle:!0}))}),window.addEventListener(`offline`,()=>{R.status=`offline`}),document.addEventListener(`visibilitychange`,()=>{if(!R.authenticated)return;if(document.visibilityState===`hidden`){(Object.keys(z.ops).length>0||z.pendingMigrateMode)&&Ap({keepalive:!0});return}let e=Date.now();e-ap>=If&&(ap=e,Cp(()=>Ap({pullIfIdle:!0})))}),window.addEventListener(`pagehide`,()=>{R.authenticated&&(Object.keys(z.ops).length>0||z.pendingMigrateMode)&&Ap({keepalive:!0})}),window.addEventListener(`storage`,e=>{let t=e.key;t&&(t===Af?R.cursor=Uf(Af):t===jf?R.lastSyncedAt=Uf(jf):t===kf?(z=Yf(),mp()):t===Mf?Mp().then(e=>{e?.authenticated&&Cp(()=>Ap({pullIfIdle:!0}))}):np?.handleStorageEvent(t))}))}async function Xp(){return Yp(),mp(),sp||(sp=Cp(async()=>{if(typeof navigator<`u`&&!navigator.onLine)R.status=`offline`,R.initialized=!0;else try{(await Mp())?.authenticated&&await Ap({pullIfIdle:!0})}finally{R.initialized=!0}}).finally(()=>{sp=null}),sp)}mp();var Zp=D({msg:``,show:!1,action:null,seq:0}),Qp;function B(e,t=1600,n=null){Zp.msg=e,Zp.action=n,Zp.show=!0,Zp.seq++,clearTimeout(Qp),Qp=window.setTimeout(()=>{Zp.show=!1},t)}function $p(){Zp.show&&Zp.seq++}function em(){clearTimeout(Qp),Zp.show=!1}var tm=M(()=>R.authenticated?Xd(R.contribution.score,R.contribution.levelFloor||R.contribution.level||1).level:0),nm=M(()=>Jd(tm.value)),rm=M(()=>R.resourceQuota),im=M(()=>R.resourceQuota?.monthlyBonus??null),am=288e5,om=864e5;function sm(e=Date.now()){return(Math.floor((e+am)/om)+1)*om-am}function cm(e=Date.now()){let t=new Date(e+am);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,1,0,0,0,0)-am}function lm(e,t=Date.now()){let n=typeof e==`number`&&Number.isFinite(e)&&e>t?e:sm(t),r=Math.max(0,n-t),i=Math.floor(r/6e4),a=Math.floor(i/60),o=i%60;return a>0&&o>0?I(`quota.resetInHM`,{h:a,m:o}):a>0?I(`quota.resetInH`,{h:a}):o>0?I(`quota.resetInM`,{m:o}):I(`quota.resetSoon`)}function um(e,t=Date.now()){let n=typeof e==`number`&&Number.isFinite(e)&&e>t?e:cm(t),r=Math.max(0,n-t);if(r>=om){let e=Math.floor(r/om),t=Math.floor(r%om/36e5);return t>0?I(`quota.resetInDH`,{d:e,h:t}):I(`quota.resetInD`,{d:e})}return lm(n,t)}var dm=``,fm=new Map,pm=new Map;function mm(){dm=``,fm.clear(),pm.clear()}function hm(e){if(!e.length)return;let t=new Set(e.map(e=>e.trim().toUpperCase()).filter(Boolean));if(t.size)for(let e of[...fm.keys()]){let n=e.indexOf(`\0`),r=(n>=0?e.slice(0,n):e).trim().toUpperCase();t.has(r)&&fm.delete(e)}}A(()=>[R.authenticated,R.userId],()=>{mm()});function gm(e){e&&(dm&&dm!==e&&fm.clear(),dm=e)}function _m(e){e&&typeof e==`object`&&(gm(e.day),R.resourceQuota=e)}function vm(e){return e===0?I(`quota.guestTier`):`Lv.${e}`}function ym(e,t){let n=tm.value,r=nm.value,i=Yd(n,e),a=vm(n);if(e===`dailyResources`){let e=t?.limit??r.dailyResources??0,n=Math.max(0,t?.remaining??0),o=t?.requested??1;B(`${o>1&&n>0?I(`quota.dailyInsufficient`,{tier:a,remaining:n,limit:e,requested:o}):I(`quota.dailyReached`,{tier:a,limit:e})}${i?i.dailyResources===null?I(`quota.upgradeDailyUnlimited`,{nextTier:vm(i.tier)}):I(`quota.upgradeDaily`,{nextTier:vm(i.tier),nextLimit:i.dailyResources}):``}`,5500,{label:I(`quota.viewRules`),run:()=>Qf(`levels`)});return}let o=t?.limit??r[e];if(o===null)return;let s=I(`quota.capReached`,{tier:a,kind:I(e===`favActors`?`quota.kindFavActors`:e===`blockActors`?`quota.kindBlockActors`:`quota.kindExpect`),limit:o}),c=i?i[e]:null;B(`${s}${i&&c!==null?I(`quota.upgradeCap`,{nextTier:vm(i.tier),nextLimit:c}):``}`,5200,{label:I(`quota.viewRules`),run:()=>Qf(`levels`)})}var bm=class extends Error{reason;quota;constructor(e,t,n){super(e),this.reason=t,this.quota=n}};function xm(e,t){return`${e.trim().toUpperCase()}\0${t??``}`}function Sm(e,t){return fm.get(xm(e,t))}async function Cm(e){let t=new Map;if(!e.length)return{links:t,newlyClaimed:[]};let n=[],r=new Set;for(let i of e){let e=i.code.trim().toUpperCase();if(!e)continue;let a=xm(e,i.resourceId),o=fm.get(a);o?t.set(a,o):r.has(a)||(r.add(a),n.push(i.resourceId?{code:e,resourceId:i.resourceId}:{code:e}))}if(!n.length)return{links:t,newlyClaimed:[]};let i;try{i=await Qc(`${N}/api/resources/claim`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({items:n})})}catch{let e=I(`submit.errOffline`);throw B(e,3500),new bm(e,`offline`)}let a=await i.json().catch(()=>({}));if(a.quota&&_m(a.quota),i.status===429&&a.reason===`dailyQuotaExceeded`){let e=Math.max(0,a.quota?.monthlyBonus?.remaining??0);throw ym(`dailyResources`,{limit:a.quota?.limit,remaining:a.quota?.remaining==null?void 0:a.quota.remaining+e,requested:a.quota?.requested}),new bm(a.error||I(`quota.dailyReachedShort`),`dailyQuotaExceeded`,a.quota)}if(i.status===403&&a.reason===`accessRestricted`){let e=typeof a.restoreAt==`number`&&a.restoreAt>Date.now()?Math.max(1,Math.ceil((a.restoreAt-Date.now())/6e4)):0,t=a.canBrowse!==!1&&a.canManageFav!==!1?e>0?I(`quota.accessRestrictedWithTime`,{m:e}):I(`quota.accessRestricted`):a.error||I(`submit.errHttp`,{status:i.status});throw B(t,5e3),new bm(t,`accessRestricted`,a.quota)}if(!i.ok){let e=a.error||I(`submit.errHttp`,{status:i.status});throw B(e,3500),new bm(e,a.reason||`httpError`,a.quota)}for(let e of a.results??[]){if(!e?.code||!e?.link)continue;let n=xm(e.code,e.resourceId);fm.set(n,e.link),t.set(n,e.link);let i=xm(e.code);r.has(i)&&(fm.set(i,e.link),t.set(i,e.link))}return{links:t,newlyClaimed:Array.isArray(a.newlyClaimed)?a.newlyClaimed.filter(e=>typeof e==`string`&&e.length>0):[],releaseToken:typeof a.releaseToken==`string`&&a.releaseToken?a.releaseToken:void 0}}async function wm(e){return(await Cm(e)).links}async function Tm(e,t){let n=[...new Set(t.map(e=>e.trim().toUpperCase()).filter(Boolean))];if(n.length&&(hm(n),e))try{let t=await(await Qc(`${N}/api/resources/release`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({token:e,codes:n})})).json().catch(()=>({}));t.quota&&_m(t.quota)}catch{}}async function Em(e,t){let n=e.trim().toUpperCase(),r=xm(n,t),i=fm.get(r);if(i)return{link:i,newlyClaimed:!1};let a=pm.get(r);if(a)return a;let o=(async()=>{try{let e=await Cm([t?{code:n,resourceId:t}:{code:n}]),i=e.links.get(r)??e.links.get(xm(n))??null;if(!i)return B(I(`feedback.errGone`),3500),null;let a=e.newlyClaimed.includes(n);return{link:i,newlyClaimed:a,...a&&e.releaseToken?{releaseToken:e.releaseToken}:{}}}catch(e){return e instanceof bm&&e.reason,null}})();return pm.set(r,o),o.finally(()=>{pm.get(r)===o&&pm.delete(r)}),o}async function Dm(e,t){return(await Em(e,t))?.link??null}var Om=32,km=3e4,Am=new Map,jm=e=>({...e,likes:e.likes??0,liked:!!e.liked,dislikes:e.dislikes??0,disliked:!!e.disliked}),Mm=e=>e.map(jm);function Nm(){Am.clear()}function Pm(e){let t=`${e}:`;for(let e of Am.keys())e.startsWith(t)&&Am.delete(e)}async function Fm(e){let t=of(),n=`${e}:${t}`,r=Am.get(n);if(r&&r.expiresAt>Date.now())return Am.delete(n),Am.set(n,r),{items:Mm(r.items)};Am.delete(n);let i=Mm((await sf(`/api/comments?code=${encodeURIComponent(e)}&client=${encodeURIComponent(t)}`)).items);for(Am.set(n,{items:Mm(i),expiresAt:Date.now()+km});Am.size>Om;)Am.delete(Am.keys().next().value);return{items:i}}async function Im(e,t,n,r){let i=await L(`/api/comments`,{code:e,body:t,typing:n,hp:r,client:of()});return Pm(e),jm(i)}async function Lm(e,t){let n=await L(`/api/comments/like`,{id:e,like:t,client:of()});return Am.clear(),{likes:n.likes??0,liked:!!n.liked,dislikes:n.dislikes??0,disliked:!!n.disliked}}async function Rm(e,t){let n=await L(`/api/comments/dislike`,{id:e,dislike:t,client:of()});return Am.clear(),{likes:n.likes??0,liked:!!n.liked,dislikes:n.dislikes??0,disliked:!!n.disliked}}async function zm(e){let t=await L(`/api/comments/remove`,{id:e,client:of()});return Am.clear(),t}var Bm=e=>e.slice(0,4).toUpperCase();function Vm(e,t){let n=(e,t)=>t.id-e.id;return[...e].sort(t===`hot`?(e,t)=>t.likes-(t.dislikes||0)-(e.likes-(e.dislikes||0))||t.likes-e.likes||n(e,t):n)}var Hm=new Map,Um={cooldown:`comments.errCooldown`,rate:`comments.errRate`,perItem:`comments.errPerItem`,dup:`comments.errDup`,busy:`comments.errBusy`,links:`comments.errLinks`,junk:`comments.errJunk`,tooLong:`comments.errTooLong`,origin:`comments.errOrigin`,gone:`comments.errGone`,own:`comments.errOwn`,forbidden:`comments.errForbidden`,likeIp:`comments.errLikeIp`};function Wm(e){return e instanceof Qd&&e.reason&&Um[e.reason]?I(Um[e.reason],{n:e.retryAfter??0,max:500}):e.message}var Gm=`ltx.sort`,Km=`ltx.scoreWindow`,qm=[`score`,`trending`,`recommend`,`date`,`added`,`size`,`code`,`comments`],Jm=new Set([`score`,`trending`,`recommend`]),Ym=e=>typeof e==`string`&&lc.includes(e);function Xm(){try{let e=localStorage.getItem(Km);if(Ym(e))return e}catch{}return`24h`}var Zm=k(Xm());A(Zm,e=>{if(Ym(e))try{localStorage.setItem(Km,e)}catch{}});function Qm(e){return`${e.field}:${e.dir}`}function $m(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return typeof t.field==`string`&&qm.includes(t.field)&&(t.dir===`asc`||t.dir===`desc`)?{field:t.field,dir:Jm.has(t.field)?`desc`:t.dir}:null}function eh(){try{let e=$m(JSON.parse(localStorage.getItem(Gm)||`null`));if(e)return e}catch{}return{field:`score`,dir:`desc`}}var th=Qm(eh());function nh(e){try{localStorage.setItem(Gm,JSON.stringify(e))}catch{}th=Qm(e)}function rh(){let e=eh(),t=Qm(e);t!==th&&(th=t,ep.onSort?.(e))}var ih=new WeakMap,ah=k(0);function oh(e){(e===`ltx.want`||e===`ltx.added115`)&&ah.value++}function sh(e,t){let n=[];try{n=JSON.parse(localStorage.getItem(e)||`[]`)}catch{}let r=Array.isArray(n)?n.filter(e=>typeof e==`string`&&e.length>0):[],i=D(new Set(r)),a={key:e,prev:new Set(r)};return ih.set(i,a),A(()=>[...i],n=>{try{localStorage.setItem(e,JSON.stringify(n))}catch{}let r=new Set(n);if(dp())a.prev=r;else{if(t){for(let e of r)a.prev.has(e)||Dp(t,e,!1);for(let e of a.prev)r.has(e)||Dp(t,e,!0)}a.prev=r}}),i}function V(e,t,n){let r=ih.get(e);fp(()=>{let i=!1;if(n){let n=new Set;for(let e of t)!e.deleted&&e.key&&n.add(e.key);for(let t of[...e])n.has(t)||(e.delete(t),i=!0);for(let t of n)e.has(t)||(e.add(t),i=!0);r&&i&&(r.prev=new Set(e))}else for(let n of t)n.key&&(n.deleted?(e.delete(n.key)&&(i=!0),r?.prev.delete(n.key)):(e.has(n.key)||(e.add(n.key),i=!0),r?.prev.add(n.key)));if(i&&r){try{localStorage.setItem(r.key,JSON.stringify([...e]))}catch{}oh(r.key)}})}function ch(e){let t=ih.get(e);if(t){t.prev=new Set(e);try{localStorage.setItem(t.key,JSON.stringify([...e]))}catch{}oh(t.key)}}function lh(e){let t=ih.get(e);if(!t)return;let n=[];try{let e=JSON.parse(localStorage.getItem(t.key)||`[]`);Array.isArray(e)&&(n=e.filter(e=>typeof e==`string`&&e.length>0))}catch{}let r=new Set(n),i=!1;fp(()=>{for(let t of[...e])r.has(t)||(e.delete(t),i=!0);for(let t of r)e.has(t)||(e.add(t),i=!0);i&&(t.prev=new Set(e))}),i&&oh(t.key)}var uh=e=>e===`24h`||e===`7d`||e===`30d`,dh=`ltx.trendWindow`,fh=3e3,ph=20,mh=5e3;function hh(){try{let e=localStorage.getItem(dh);if(uh(e))return e}catch{}return`24h`}var gh=k(hh());A(gh,e=>{if(uh(e))try{localStorage.setItem(dh,e)}catch{}});var _h=new Set,vh=[],yh;function bh(){yh!==void 0&&clearTimeout(yh),yh=setTimeout(()=>{yh=void 0,Sh(!1)},fh)}function xh(e,t){if(e.length)try{Qc(`${N}/api/trending/pulse`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({events:e}),...t?{keepalive:!0}:{}}).catch(()=>{})}catch{}}function Sh(e=!1){if(yh!==void 0&&(clearTimeout(yh),yh=void 0),vh.length){if(e){let e=0;for(;vh.length>0&&e<3;)xh(vh.splice(0,ph),!0),e++}else xh(vh.splice(0,ph),!1),vh.length>0&&bh()}}function Ch(e,t){let n=typeof e==`string`?e.trim():``;if(!n||n.length>32)return;let r=`${n}:${t}`;if(!_h.has(r)){if(_h.size>=mh){let e=_h.values().next().value;e!==void 0&&_h.delete(e)}_h.add(r),vh.push({code:n,action:t}),vh.length>=ph?Sh(!1):bh()}}typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&Sh(!0)});var H=sh(`ltx.want`,`want`);function wh(e,t){let n=e.filter(e=>H.has(e));n.length&&(n.forEach(e=>H.delete(e)),t?.(),B(I(`want.cleared`,{n:n.length}),6e3,{label:I(`want.undo`),run:()=>{n.forEach(e=>H.add(e)),t?.()}}))}function Th(e,t,n){B(e,8e3,t.some(e=>H.has(e))?{label:I(`want.removeAsk`),run:()=>wh(t,n)}:null)}function Eh(e){H.has(e)?(H.delete(e),B(I(`want.removed`,{code:e}),4e3,{label:I(`want.undo`),run:()=>H.add(e)})):(H.add(e),Ch(e,`want`))}var Dh=M(()=>nm.value.expect),Oh=/^[0-9A-Z][0-9A-Z._-]{1,63}$/,kh=/[\s,，、;；]+/,Ah=/^([A-Z]{2,6})(\d{3,5})$/,jh=/^([A-Z0-9]{2,8})[\s_]+(\d{2,6})$/,Mh=5e3,Nh=100,U=sh(`ltx.expect`,`expect`),Ph=k(!1),Fh=D(new Map),Ih=k(!1),Lh=M(()=>{let e=0;for(let t of U)Fh.has(t)&&e++;return e});function Rh(e){let t=e.trim().replace(/[\u2010-\u2015\u2212\uFF0D]/g,`-`).replace(/\u3000/g,` `).toUpperCase();if(!t)return null;let n=jh.exec(t);n&&(t=`${n[1]}-${n[2]}`);let r=Ah.exec(t);return r&&(t=`${r[1]}-${r[2]}`),Oh.test(t)?t:null}function zh(e){let t=Rh(e);return!t||!/\d.*\d/.test(t)||!/[A-Z]/.test(t)&&!/[-_.]/.test(t)?null:t}function Bh(e,t){let n=Hh(e);if(n.added.length){let e=n.added[0];return Yh(t,!0),B(I(`expect.quickAddedToast`,{code:e}),4e3,{label:I(`want.undo`),run:()=>{U.delete(e),Fh.delete(e)}}),`added`}return n.capped?(ym(`expect`),`capped`):n.duplicates.length?`dup`:`invalid`}function Vh(e){let t=e.trim().split(kh).filter(Boolean),n=[],r=[],i=new Set;for(let e of t){let t=Rh(e);t?i.has(t)||(i.add(t),n.push(t)):r.push(e)}return{valid:n,invalid:r}}function Hh(e){let{valid:t,invalid:n}=Vh(e),r=[],i=[],a=!1,o=Dh.value;for(let e of t)if(U.has(e))i.push(e);else{if(U.size>=o){a=!0;break}U.add(e),r.push(e)}return{added:r,duplicates:i,invalid:n,capped:a}}function Uh(e,t){if(!U.has(e))return{ok:!1,reason:`missing`};let n=Rh(t);if(!n)return{ok:!1,reason:`invalid`};if(n===e)return{ok:!1,reason:`same`};if(U.has(n))return{ok:!1,reason:`dup`};let r=[...U].map(t=>t===e?n:t);U.clear();for(let e of r)U.add(e);return Fh.delete(e),{ok:!0,code:n}}function Wh(e){if(!U.has(e))return;let t=Fh.get(e);U.delete(e),Fh.delete(e),B(I(`expect.removedToast`,{code:e}),4e3,{label:I(`want.undo`),run:()=>{U.size<4e3&&(U.add(e),t&&Fh.set(e,t))}})}function Gh(){let e=[...U].filter(e=>Fh.has(e));if(!e.length)return 0;let t=new Map;for(let n of e){let e=Fh.get(n);e&&t.set(n,e),U.delete(n),Fh.delete(n)}return B(I(`expect.clearedArrivedToast`,{n:e.length}),5e3,{label:I(`want.undo`),run:()=>{for(let n of e)if(U.size<4e3){U.add(n);let e=t.get(n);e&&Fh.set(n,e)}}}),e.length}var Kh=0,qh=``,Jh=0;async function Yh(e,t=!1){let n=[...U];if(!n.length){Fh.clear(),qh=``;return}let r=`${e||``}|${[...n].sort().join(`,`)}`;if(!t&&r===qh&&Date.now()-Jh<3e4)return;let i=++Kh;Ih.value=!0;try{let t=new Map,a=e||void 0;for(let e=0;e<n.length;e+=Mh){let r=n.slice(e,e+Mh),o=new Map,s=0,c=!1;for(;;){let e;try{e=await ju({wantCodes:r,sort:{field:`list`,dir:`asc`},status:`all`,metadata:!1,offset:s,limit:Nh,...a?{snapshot:a}:{}})}catch(e){if(e?.reason===`snapshotExpired`&&!c){c=!0,a=void 0,s=0,o.clear();continue}throw e}if(i!==Kh)return;e.snapshot&&(a=e.snapshot);for(let t of e.items)o.set(t.code.toUpperCase(),t);if(s+=e.items.length,e.items.length===0||s>=e.total)break}for(let[e,n]of o)t.set(e,n)}if(i!==Kh)return;for(let e of[...Fh.keys()])U.has(e)&&t.has(e)||Fh.delete(e);for(let e of n){let n=t.get(e);n&&Fh.set(e,n)}qh=r,Jh=Date.now()}catch{}finally{i===Kh&&(Ih.value=!1)}}function Xh(){return typeof navigator>`u`?!1:/iP(?:ad|hone|od)/i.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1}function Zh(e){if(typeof document>`u`)return!1;let t=document.activeElement instanceof HTMLElement?document.activeElement:null,n=document.querySelectorAll(`dialog[open]`),r=(n.length?n[n.length-1]:null)??document.body??document.documentElement;if(!r)return!1;let i=document.createElement(`textarea`);i.value=e,i.setAttribute(`aria-hidden`,`true`),i.setAttribute(`inputmode`,`none`),i.style.cssText=`position:fixed;top:0;left:-9999px;width:2em;height:2em;padding:0;border:0;outline:0;font-size:16px;background:transparent`,r.append(i);let a=!1,o=Xh();try{if(o){i.contentEditable=`true`,i.readOnly=!1,i.focus({preventScroll:!0});let t=document.createRange();t.selectNodeContents(i);let n=window.getSelection();n?.removeAllRanges(),n?.addRange(t),i.setSelectionRange(0,e.length)}else i.readOnly=!0,i.focus({preventScroll:!0}),i.select(),i.setSelectionRange(0,e.length);a=document.execCommand(`copy`)}catch{a=!1}finally{if(o)try{window.getSelection()?.removeAllRanges()}catch{}if(i.remove(),t&&t.isConnected)try{t.focus({preventScroll:!0})}catch{}}return a}async function Qh(e){if(typeof navigator<`u`&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(e),!0}catch{}return Zh(e)}async function $h(e){let t=(async()=>await e()||null)();if(typeof navigator<`u`&&navigator.clipboard?.write&&typeof ClipboardItem<`u`)try{let e=t.then(e=>{if(!e)throw Error(`empty`);return new Blob([e],{type:`text/plain`})});e.catch(()=>{}),await navigator.clipboard.write([new ClipboardItem({"text/plain":e})]);let n=await t;return{text:n,copied:!!n}}catch{let e=await t;return e?{text:e,copied:await Qh(e)}:{text:null,copied:!1}}let n=await t;return n?{text:n,copied:await Qh(n)}:{text:null,copied:!1}}var eg=1e3,tg=/^[A-Za-z0-9_-]{6,16}$/,ng=/^[A-Za-z0-9_-]{16,64}$/,rg=`ltx.lists.keys`,ig=`ltx.lists.ownedIndex`;function ag(e,t){let n={};try{let r=JSON.parse(localStorage.getItem(e)||`{}`);if(!r||typeof r!=`object`||Array.isArray(r))return n;for(let[e,i]of Object.entries(r))e!==`__proto__`&&e!==`constructor`&&e!==`prototype`&&t(e,i)&&(n[e]=i)}catch{}return n}var og=sh(`ltx.lists.saved`,`saved_list`),sg=null;function cg(e){sg=e}function lg(){let e=sg;return sg=null,e}var ug=new Map;function dg(e){e&&typeof e.version==`number`&&Number.isInteger(e.version)&&e.version>0&&ug.set(e.id,e.version)}function fg(e){if(e===rg){let e=ag(rg,(e,t)=>tg.test(e)&&typeof t==`string`&&ng.test(t));for(let t of Object.keys(W))t in e||delete W[t];Object.assign(W,e)}else if(e===ig){let e=ag(ig,(e,t)=>tg.test(e)&&Array.isArray(t)&&t.every(e=>typeof e==`string`));for(let t of Object.keys(pg))t in e||delete pg[t];Object.assign(pg,e)}}var W=D(ag(rg,(e,t)=>tg.test(e)&&typeof t==`string`&&ng.test(t)));A(W,e=>{try{localStorage.setItem(rg,JSON.stringify(e))}catch{}},{deep:!0});var pg=D(ag(ig,(e,t)=>tg.test(e)&&Array.isArray(t)&&t.every(e=>typeof e==`string`)));A(pg,e=>{try{localStorage.setItem(ig,JSON.stringify(e))}catch{}},{deep:!0});var mg=k(!1),hg=k(`public`),gg=k(null),_g=k([]),vg=k(null),yg=k([]),bg=k(!1),xg=k(!1),Sg=k(null),Cg=k(null),wg=k(!1),Tg=k(null),Eg=M(()=>{let e=new Map;for(let t of Cg.value?.items??[])e.set(t.code,t);return e});function Dg(e){return e?e.mine||!!W[e.id]:!1}var Og=3e4,kg=24,Ag=new Map,jg=new Map;function Mg(){Ag.clear(),jg.clear()}function Ng(e){return{...e,items:e.items.map(e=>({...e,mine:Dg(e)}))}}function Pg(){Mg();for(let e of Object.keys(W))delete W[e];for(let e of Object.keys(pg))delete pg[e];ug.clear(),yg.value=[],bg.value=!1;try{localStorage.removeItem(rg),localStorage.removeItem(ig)}catch{}}function Fg(e){return og.has(e)}function Ig(e){return og.has(e)?(og.delete(e),!1):(og.add(e),!0)}function Lg(e){_g.value=[...new Set((typeof e==`string`?[e]:e).filter(Boolean))]}function Rg(e){vg.value=e}function zg(e){let t=new URL(location.href);return t.pathname=`/playlist`,t.search=`?id=${encodeURIComponent(e)}`,t.hash=``,t.toString()}async function Bg(e){return Qh(zg(e))}var Vg={cooldown:`lists.errCooldown`,rate:`lists.errRate`,maxLists:`lists.errMaxLists`,tooManyItems:`lists.errTooManyItems`,blocked:`lists.errBlocked`,busy:`lists.errBusy`,links:`lists.errLinks`,titleShort:`lists.errTitleShort`,titleLong:`lists.errTitleLong`,titleInvalid:`lists.errTitleInvalid`,descLong:`lists.errDescLong`,noteLong:`lists.errNoteLong`,notFound:`lists.errNotFound`,forbidden:`lists.errForbidden`,own:`lists.errOwn`,likeIp:`lists.errLikeIp`,code:`lists.errCode`,notInList:`lists.errNotInList`,origin:`lists.errOrigin`,verify:`lists.errVerify`,conflict:`lists.errConflict`,versionConflict:`lists.errConflict`,client:`lists.errClient`};function Hg(e){if(e===`maxLists`)return{max:50};if(e===`tooManyItems`)return{max:eg};if(e===`titleShort`)return{min:2};if(e===`titleLong`)return{max:60};if(e===`descLong`)return{max:300};if(e===`noteLong`)return{max:160}}function Ug(e,t){if(e instanceof Qd){if(e.reason&&Vg[e.reason])return I(Vg[e.reason],Hg(e.reason));if(e.message)return e.message}return t}function Wg(e){let{items:t,editKey:n,...r}=e;return r}function Gg(e){let t=Wg(e),n=yg.value.findIndex(t=>t.id===e.id);if(n>=0){let e=yg.value.slice();e[n]=t,yg.value=e}else yg.value=[t,...yg.value];pg[e.id]=e.items.map(e=>e.code),Cg.value?.id===e.id&&(Cg.value={...e,mine:Dg(e)})}async function Kg(e){xg.value=!0;try{let t=(await qg({scope:`mine`,limit:50,code:e})).items.map(e=>({...e,mine:Dg(e)}));yg.value=t,bg.value=!0;let n=new Set(t.map(e=>e.id));for(let e of Object.keys(pg))n.has(e)||delete pg[e];return Cg.value&&t.some(e=>e.id===Cg.value?.id)&&(Cg.value={...Cg.value,mine:!0}),t}finally{xg.value=!1}}async function qg(e){let t=new URLSearchParams;t.set(`scope`,e.scope),e.sort&&t.set(`sort`,e.sort),e.q?.trim()&&t.set(`q`,e.q.trim()),e.scope===`public`&&e.author&&t.set(`author`,e.author),e.offset&&t.set(`offset`,String(e.offset)),e.limit&&t.set(`limit`,String(e.limit)),e.scope===`mine`&&e.code?.trim()&&t.set(`code`,e.code.trim());let n=rf();n&&t.set(`client`,n);let r={};if(e.scope===`mine`){let e=Object.entries(t_()).slice(0,60);e.length&&(r[`X-LTX-Edit-Keys`]=JSON.stringify(Object.fromEntries(e)))}else if(e.scope===`saved`){let e=[...og].filter(e=>tg.test(e));if(!e.length)return{items:[],total:0,hasMore:!1};t.set(`ids`,e.slice(0,60).join(`,`))}let i=t.toString();if(e.scope===`public`){let e=Date.now(),t=Ag.get(i);if(t&&t.expiresAt>e)return Ag.delete(i),Ag.set(i,t),Ng(t.res);let n=jg.get(i);if(n)return Ng(await n);let a=sf(`/api/lists?${i}`,r).then(e=>{for(let t of e.items)dg(t);for(Ag.delete(i),Ag.set(i,{res:e,expiresAt:Date.now()+Og});Ag.size>kg;){let e=Ag.keys().next().value;if(e===void 0)break;Ag.delete(e)}return e}).finally(()=>{jg.get(i)===a&&jg.delete(i)});return jg.set(i,a),Ng(await a)}let a=await sf(`/api/lists?${i}`,r);for(let e of a.items)dg(e);return{...a,items:a.items.map(e=>({...e,mine:Dg(e)}))}}async function Jg(e){let t=W[e],n=t&&ng.test(t)?{"X-LTX-Edit-Key":t}:{},r=rf(),i=r?`?client=${encodeURIComponent(r)}`:``,a=await sf(`/api/lists/${encodeURIComponent(e)}${i}`,n);dg(a);let o={...a,mine:Dg(a)};return o.mine&&(pg[o.id]=o.items.map(e=>e.code)),o}async function Yg(e){let t=await L(`/api/lists`,{...e,client:of()});Mg(),t.editKey&&(W[t.id]=t.editKey),dg(t);let n={...t,mine:!0};return Gg(n),Np(),n}async function Xg(e){let t=Cg.value?.id===e.id?Cg.value.version:void 0,n=e.expectedVersion??ug.get(e.id)??t,r=await L(`/api/lists/update`,{...e,...n===void 0?{}:{expectedVersion:n},client:of(),editKey:W[e.id]});Mg(),dg(r);let i={...r,mine:!0};return Gg(i),Np(),i}async function Zg(e){let t=Cg.value?.id===e.id?Cg.value.version:void 0,n=e.expectedVersion??ug.get(e.id)??t,r=await L(`/api/lists/items`,{...e,...n===void 0?{}:{expectedVersion:n},client:of(),editKey:W[e.id]});Mg(),dg(r);let i={...r,mine:!0};return Gg(i),Np(),i}async function Qg(e){await L(`/api/lists/delete`,{id:e,client:of(),editKey:W[e]}),Mg(),ug.delete(e),delete W[e],delete pg[e],og.delete(e),yg.value=yg.value.filter(t=>t.id!==e),Cg.value?.id===e&&(Cg.value=null),Np()}async function $g(e,t){let n=await L(`/api/lists/like`,{id:e,like:t,client:of()});Mg(),Cg.value?.id===e&&(Cg.value={...Cg.value,likes:n.likes,liked:n.liked});let r=yg.value.findIndex(t=>t.id===e);if(r>=0){let e=yg.value.slice();e[r]={...e[r],likes:n.likes,liked:n.liked},yg.value=e}return Np(),n}function e_(){return[...og].filter(e=>tg.test(e))}function t_(){let e={};for(let[t,n]of Object.entries(W))t!==`__proto__`&&t!==`constructor`&&t!==`prototype`&&tg.test(t)&&ng.test(n)&&(e[t]=n);return e}function n_(e,t){t&&og.clear();for(let t of e)tg.test(t)&&og.add(t)}function r_(e,t){if(t)for(let e of Object.keys(W))delete W[e];for(let[t,n]of Object.entries(e))t!==`__proto__`&&t!==`constructor`&&t!==`prototype`&&tg.test(t)&&ng.test(n)&&(W[t]=n)}var i_=`// ==UserScript==
// @name         LTX 破解资源库 · 一键下载
// @namespace    ltx-115
// @version      2.8
// @description  在 Jasna-LTX 资源库将下载任务直接提交到 115 云下载、PikPak、aria2、qBittorrent 或 CloudDrive2（可在「下载设置」配置）
// @match        https://ltxlib.dpdns.org/*
// @match        https://mypikpak.com/*
// @match        https://*.mypikpak.com/*
// @match        https://mypikpak.net/*
// @match        https://*.mypikpak.net/*
// @run-at       document-end
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      115.com
// @connect      mypikpak.com
// @connect      api-drive.mypikpak.com
// @connect      user.mypikpak.com
// @connect      mypikpak.net
// @connect      api-drive.mypikpak.net
// @connect      user.mypikpak.net
// @connect      localhost
// @connect      127.0.0.1
// @connect      *
// ==/UserScript==

(function () {
  'use strict';

  const API = 'https://clouddownload.115.com/web/';
  const PIKPAK_DRIVE = 'https://api-drive.mypikpak.com';
  const PIKPAK_USER = 'https://user.mypikpak.com';
  const PIKPAK_SESSION_KEY = 'pikpakSession';
  const TIMEOUT = 20000;
  const te = new TextEncoder();
  const td = new TextDecoder();

  function capturePikPakSessionFromStorage() {
    try {
      let cred = null;
      let clientId = '';
      let captchaToken = '';
      let captchaExpiresAt = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith('credentials_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            if (parsed && typeof parsed.access_token === 'string' && parsed.access_token) {
              cred = parsed;
              clientId = k.slice('credentials_'.length);
            }
          } catch { }
        } else if (k.startsWith('captcha_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            const tok = typeof parsed === 'string' ? parsed : parsed?.captcha_token;
            const exp = Number(parsed?.expires_in || parsed?.expires_at || 0);
            if (typeof tok === 'string' && tok) {
              const expMs = exp > 1e12 ? exp : exp > 1e9 ? exp * 1000 : 0;
              if (!expMs || expMs > Date.now() + 5000) {
                captchaToken = tok;
                captchaExpiresAt = expMs;
              }
            }
          } catch { }
        }
      }
      if (!cred) return;
      const deviceId = String(localStorage.getItem('deviceid') || '').replace(/^"+|"+$/g, '').trim();
      const prev = GM_getValue(PIKPAK_SESSION_KEY, null);
      const keepPrevCaptcha = prev?.captchaToken && (!prev.captchaExpiresAt || prev.captchaExpiresAt > Date.now() + 5000);
      const next = {
        accessToken: cred.access_token,
        refreshToken: typeof cred.refresh_token === 'string' ? cred.refresh_token : (prev?.refreshToken || ''),
        clientId: clientId || prev?.clientId || '',
        deviceId: deviceId || prev?.deviceId || '',
        captchaToken: captchaToken || (keepPrevCaptcha ? prev.captchaToken : ''),
        captchaExpiresAt: captchaToken ? captchaExpiresAt : (keepPrevCaptcha ? (prev.captchaExpiresAt || 0) : 0),
        updatedAt: Date.now(),
      };
      if (!prev || prev.accessToken !== next.accessToken || prev.refreshToken !== next.refreshToken
        || prev.clientId !== next.clientId || prev.deviceId !== next.deviceId
        || prev.captchaToken !== next.captchaToken) {
        GM_setValue(PIKPAK_SESSION_KEY, next);
      }
    } catch { }
  }

  if (
    location.hostname === 'mypikpak.com' || location.hostname.endsWith('.mypikpak.com')
    || location.hostname === 'mypikpak.net' || location.hostname.endsWith('.mypikpak.net')
  ) {
    capturePikPakSessionFromStorage();
    window.addEventListener('storage', capturePikPakSessionFromStorage);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) capturePikPakSessionFromStorage();
    });
    setInterval(capturePikPakSessionFromStorage, 5000);
    return;
  }

  if (!document.querySelector('meta[name="ltx-app"]')) return;
  document.documentElement.dataset.ltx115 = '7';

  const http = (opts, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(opts.url).origin; } catch { }
    GM_xmlhttpRequest({
      timeout: TIMEOUT,
      redirect: 'error',
      ...opts,
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('目标服务发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('目标服务返回了无效重定向地址')); }
        }
        resolve({ status: r.status, text: r.responseText ?? '', headers: r.responseHeaders ?? '' });
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => {
        const err = new Error('请求超时，请到下载工具确认任务状态');
        err.unknown = true;
        reject(err);
      },
    });
  });

  const MAX_SUBTITLE_BYTES = 10 * 1024 * 1024;
  const httpBytes = (url, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(url).origin; } catch { }
    GM_xmlhttpRequest({
      method: 'GET',
      url,
      timeout: TIMEOUT,
      redirect: 'error',
      responseType: 'arraybuffer',
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('字幕地址发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('字幕地址返回了无效重定向')); }
        }
        if (r.status !== 200) return reject(new Error(\`字幕下载失败（HTTP \${r.status}）\`));
        const buf = r.response instanceof ArrayBuffer ? new Uint8Array(r.response) : te.encode(r.responseText ?? '');
        if (!buf.length) return reject(new Error('字幕文件为空'));
        if (buf.length > MAX_SUBTITLE_BYTES) return reject(new Error('字幕文件过大'));
        const head = td.decode(buf.subarray(0, 256)).trimStart().toLowerCase();
        if (head.startsWith('<!doctype html') || head.startsWith('<html')) {
          return reject(new Error('字幕地址返回了网页而非字幕文件'));
        }
        resolve(buf);
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => reject(new Error('字幕下载超时')),
    });
  });

  const LINK = /^(?:ed2k:\\/\\/\\|file\\|[^|\\r\\n]+\\|\\d+\\|[0-9a-f]{32}\\|(?:h=[a-z2-7]{32}\\|)?(?:s=[^\\s|]+\\|)?\\/?|magnet:\\?[^\\s\\u0000-\\u001f\\u007f]+)$/i;
  function checkLinks(urls) {
    if (!Array.isArray(urls) || !urls.length || urls.length > 500 || !urls.every(u => typeof u === 'string' && !/[\\u0000-\\u001f\\u007f]/.test(u) && LINK.test(u))) {
      throw new Error('仅支持 ed2k 或磁力链接');
    }
    return urls;
  }

  const SUB_EXT_RE = /\\.(?:srt|ass|ssa|vtt|sub)$/i;
  const isLoopback = host => host === 'localhost' || host === '[::1]' || /^127\\.\\d+\\.\\d+\\.\\d+$/.test(host);
  function isPrivateHost(host) {
    const h = String(host ?? '').toLowerCase();
    if (isLoopback(h) || h === '0.0.0.0' || h.endsWith('.local') || h.endsWith('.internal')) return true;
    if (/^10\\.\\d+\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^192\\.168\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^169\\.254\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^172\\.(1[6-9]|2\\d|3[01])\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^\\[(?:fc|fd|fe[89ab])[0-9a-f:]*\\]$/i.test(h)) return true;
    return false;
  }

  function checkSubtitle(sub) {
    if (!sub || typeof sub !== 'object') return null;
    const rawUrl = String(sub.url ?? '').trim();
    if (!rawUrl || /[\\u0000-\\u001f\\u007f]/.test(rawUrl)) return null;
    let u;
    try { u = new URL(rawUrl); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || isPrivateHost(u.hostname)) return null;
    if (!SUB_EXT_RE.test(u.pathname)) return null;
    const rawName = String(sub.name ?? '').trim();
    const cleanName = rawName.replace(/[\\\\/:*?"<>|\\u0000-\\u001f\\u007f]+/g, '_').replace(/^\\.+/, '').slice(0, 200);
    if (!cleanName || cleanName === '.' || cleanName === '..' || !SUB_EXT_RE.test(cleanName)) return null;
    return { url: u.href, name: cleanName };
  }
  const ALLOWED = 'allowedHosts';
  function allowHost(u, name) {
    if (isLoopback(u.hostname)) return;
    const allowed = GM_getValue(ALLOWED, []);
    if (allowed.includes(u.origin) || (u.protocol === 'https:' && allowed.includes(u.host))) return;
    const ok = window.confirm(\`确认将下载任务发送至 \${u.origin}（\${name}）？\\n\\n仅当该服务由你控制时点击「确定」。\`);
    if (!ok) throw new Error(\`用户未授权连接 \${u.origin}\`);
    GM_setValue(ALLOWED, [...allowed, u.origin]);
  }

  function checkUrl(url, name) {
    const raw = String(url ?? '').trim();
    if (!raw || /[\\u0000-\\u001f\\u007f]/.test(raw)) throw new Error(\`\${name} 地址格式无效\`);
    let u;
    try { u = new URL(raw); } catch { throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`); }
    if (!/^https?:$/.test(u.protocol)) throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`);
    if (u.username || u.password || /[?#]/.test(raw)) throw new Error(\`\${name} 地址不能含账号密码、? 或 #\`);
    allowHost(u, name);
    return (u.origin + u.pathname).replace(/\\/+$/, '');
  }

  const safeVersion = v => {
    const s = String(v ?? '').trim();
    return /^v?\\d[\\w.+-]{0,30}$/.test(s) ? s : '';
  };
  const short = s => String(s ?? '').replace(/\\s+/g, ' ').slice(0, 80);

  const DUP_MSG_RE = /无法重复|任务已存在|重复(?:下载|添加)|请勿重复|无需重复|already exists/i;
  const isDup115 = j => {
    const code = Number(j?.errcode ?? j?.errno ?? j?.code);
    if (code === 10008) return true;
    const msg = String(j?.error_msg || j?.error || j?.msg || '');
    return DUP_MSG_RE.test(msg);
  };

  const errMsg = j => {
    const code = j.errcode ?? j.errno ?? j.code;
    const msg = j.error_msg || j.error || j.msg || \`错误码 \${code}\`;
    return code === 911 ? \`\${msg}（请先登录 115.com，或前往 115 云下载手动添加一次任务完成验证）\` : msg;
  };

  async function submit115(urls, target) {
    const form = new URLSearchParams({ ac: 'add_task_urls' });
    urls.forEach((u, i) => form.set(\`url[\${i}]\`, u));
    if (target?.dir) form.set('wp_path_id', target.dir);
    const r = await http({
      method: 'POST',
      url: API,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString(),
    }, '网络异常，请检查 115.com 连通性');
    let j;
    try { j = JSON.parse(r.text); }
    catch { return { ok: false, stop: true, msg: \`HTTP \${r.status}，可能未登录 115\` }; }
    if (!j.state) {
      if (isDup115(j)) return { ok: true, existed: true, msg: errMsg(j) };
      return { ok: false, stop: (j.errcode ?? j.errno ?? j.code) === 911, msg: errMsg(j) };
    }
    const results = Array.isArray(j.result) ? j.result : [];
    const failed = results.filter(x => !x.state);
    const dup = failed.filter(isDup115);
    const realFailed = failed.filter(x => !isDup115(x));
    const addedOk = results.length - failed.length;
    if (!results.length || !realFailed.length) {
      if (dup.length && !addedOk) return { ok: true, existed: true, msg: errMsg(dup[0]) };
      if (dup.length) return { ok: true, msg: \`成功 \${addedOk} 个，存量 \${dup.length} 个\` };
      return { ok: true, msg: \`\${urls.length} 个链接\` };
    }
    const ok = addedOk + dup.length;
    const parts = [\`成功 \${addedOk} 个\`];
    if (dup.length) parts.push(\`存量 \${dup.length} 个\`);
    parts.push(\`失败 \${realFailed.length} 个：\${errMsg(realFailed[0])}\`);
    return { ok: ok > 0, msg: parts.join('，') };
  }

  async function add115(urls, target, subtitle) {
    const res = await submit115(urls, target);
    if (!res.ok || !subtitle) return res;
    try {
      const subRes = await submit115([subtitle.url], target);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function aria2(target, method, params = []) {
    const url = checkUrl(target.rpc, 'aria2 RPC');
    const token = target.secret ? [\`token:\${target.secret}\`] : [];
    const r = await http({
      method: 'POST',
      url,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ jsonrpc: '2.0', id: 'ltx', method, params: [...token, ...params] }),
    }, '无法连接 aria2：请检查 RPC 地址、运行状态及 --enable-rpc');
    let j;
    try { j = JSON.parse(r.text); } catch { throw new Error(\`aria2 返回 HTTP \${r.status}，请检查 RPC 地址\`); }
    if (j.error) throw new Error(j.error.message === 'Unauthorized' ? 'aria2 密钥错误' : \`aria2 错误：\${short(j.error.message)}\`);
    return j.result;
  }

  async function addAria2(urls, target, subtitle) {
    const dir = cleanField(target.dir, '下载目录');
    const options = dir ? { dir } : {};
    let ok = 0, error = '';
    for (const u of urls) {
      try { await aria2(target, 'aria2.addUri', [[u], options]); ok++; }
      catch (e) { error = e.message; }
    }
    const res = ok === urls.length
      ? { ok: true, msg: \`\${ok} 个链接\` }
      : { ok: ok > 0, msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    if (!res.ok || !subtitle) return res;
    try {
      await aria2(target, 'aria2.addUri', [[subtitle.url], { ...options, out: subtitle.name }]);
      return { ...res, msg: \`\${res.msg} · 已含字幕\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  const qbitHeaders = base => ({ Referer: \`\${base}/\`, Origin: base });
  const qbitNet = '无法连接 qBittorrent：请检查 Web UI 地址、运行状态及是否开启 Web UI';

  async function qbitLogin(target, base) {
    const r = await http({
      method: 'POST',
      url: \`\${base}/api/v2/auth/login\`,
      headers: { ...qbitHeaders(base), 'Content-Type': 'application/x-www-form-urlencoded' },
      data: new URLSearchParams({ username: target.username ?? '', password: target.password ?? '' }).toString(),
    }, qbitNet);
    if (r.status === 403) throw new Error('qBittorrent 登录失败过多，IP 已被临时封禁');
    if (r.status !== 200 || r.text.trim() === 'Fails.') throw new Error('qBittorrent 用户名或密码错误');
  }

  async function qbit(target, opts) {
    const base = checkUrl(target.url, 'qBittorrent Web UI');
    const send = () => http({ ...opts, url: base + opts.path, headers: { ...qbitHeaders(base), ...opts.headers } }, qbitNet);
    const r = await send();
    if (r.status !== 403) return r;
    await qbitLogin(target, base);
    return send();
  }

  function randomBoundary() {
    const buf = new Uint8Array(12);
    crypto.getRandomValues(buf);
    return '----ltx' + Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
  }

  function cleanField(value, name) {
    if (value == null || value === '') return '';
    if (typeof value !== 'string' || /[\\r\\n\\u0000]/.test(value)) {
      throw new Error(\`\${name} 包含无效控制字符\`);
    }
    return value;
  }

  async function addQbit(urls, target) {
    const boundary = randomBoundary();
    const fields = {
      urls: urls.join('\\n'),
      savepath: cleanField(target.dir, '保存目录'),
      category: cleanField(target.category, '分类'),
    };
    const data = Object.entries(fields).filter(([, v]) => v)
      .map(([k, v]) => \`--\${boundary}\\r\\nContent-Disposition: form-data; name="\${k}"\\r\\n\\r\\n\${v}\\r\\n\`).join('') + \`--\${boundary}--\\r\\n\`;
    const r = await qbit(target, {
      method: 'POST',
      path: '/api/v2/torrents/add',
      headers: { 'Content-Type': \`multipart/form-data; boundary=\${boundary}\` },
      data,
    });
    if (r.status === 200 && r.text.trim() !== 'Fails.') return { ok: true, msg: \`\${urls.length} 个链接\` };
    return { ok: false, msg: \`qBittorrent 添加失败（HTTP \${r.status}）\` };
  }

  const cd2Net = '无法连接 CloudDrive2：请检查服务地址、运行状态及跨域授权';
  const cd2Cache = new Map();
  const cd2EnsuredDirs = new Set();
  const CD2_WRITE_CHUNK = 512 * 1024;
  const CD2_NOT_FOUND_RE = /not found|no such|does not exist|不存在/i;
  const CD2_EXISTS_RE = /already exists|已存在/i;

  function bytesToB64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(bin);
  }

  function b64ToBytes(text) {
    const compact = String(text ?? '').replace(/\\s+/g, '');
    if (!compact) return new Uint8Array(0);
    const chunks = compact.match(/[A-Za-z0-9+/]+={0,2}/g);
    if (!chunks || chunks.join('') !== compact) throw new Error('CloudDrive2 响应格式无效');
    const parts = chunks.map(c => {
      const bin = atob(c);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return u8;
    });
    if (parts.length === 1) return parts[0];
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let off = 0;
    for (const p of parts) { out.set(p, off); off += p.length; }
    return out;
  }

  function pbVarint(n, out) {
    let v = n >>> 0;
    while (v >= 0x80) { out.push((v & 0x7f) | 0x80); v >>>= 7; }
    out.push(v);
  }

  function pbVarint64(n, out) {
    let v = BigInt.asUintN(64, BigInt(n));
    while (v >= 0x80n) { out.push(Number((v & 0x7fn) | 0x80n)); v >>= 7n; }
    out.push(Number(v));
  }

  function pbWriteFileReq(fileHandle, startPos, chunk, closeFile, uploadImmediately) {
    const head = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, head); pbVarint64(fileHandle, head); }
    if (startPos !== 0n) { pbVarint((2 << 3) | 0, head); pbVarint64(startPos, head); }
    if (chunk.length > 0) {
      pbVarint((3 << 3) | 0, head); pbVarint64(chunk.length, head);
      pbVarint((4 << 3) | 2, head); pbVarint(chunk.length, head);
    }
    const tail = [];
    if (closeFile) { pbVarint((5 << 3) | 0, tail); tail.push(1); }
    if (uploadImmediately) { pbVarint((6 << 3) | 0, tail); tail.push(1); }
    const out = new Uint8Array(head.length + chunk.length + tail.length);
    out.set(head, 0);
    out.set(chunk, head.length);
    out.set(tail, head.length + chunk.length);
    return out;
  }

  function pbCloseFileReq(fileHandle, uploadImmediately = false) {
    const out = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, out); pbVarint64(fileHandle, out); }
    if (uploadImmediately) { pbVarint((2 << 3) | 0, out); out.push(1); }
    return new Uint8Array(out);
  }

  function pbStrings(entries) {
    const out = [];
    for (const [field, value] of entries) {
      if (!value) continue;
      const b = te.encode(String(value));
      pbVarint((field << 3) | 2, out);
      pbVarint(b.length, out);
      for (let i = 0; i < b.length; i++) out.push(b[i]);
    }
    return new Uint8Array(out);
  }

  function pbReadVarint(buf, pos) {
    let val = 0n, shift = 0n;
    while (pos < buf.length && shift <= 63n) {
      const b = buf[pos++];
      val |= BigInt(b & 0x7f) << shift;
      if (!(b & 0x80)) return [val, pos];
      shift += 7n;
    }
    throw new Error('CloudDrive2 响应解析失败');
  }

  function pbDecode(buf) {
    const fields = new Map();
    const push = (k, v) => { const a = fields.get(k); if (a) a.push(v); else fields.set(k, [v]); };
    let pos = 0;
    while (pos < buf.length) {
      const [tag, p1] = pbReadVarint(buf, pos);
      pos = p1;
      const field = Number(tag >> 3n);
      const wire = Number(tag & 7n);
      if (wire === 0) {
        const [v, p2] = pbReadVarint(buf, pos);
        pos = p2;
        push(field, v);
      } else if (wire === 1) {
        if (pos + 8 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 8;
      } else if (wire === 2) {
        const [lenBig, p2] = pbReadVarint(buf, pos);
        const len = Number(lenBig);
        if (len < 0 || p2 + len > buf.length) throw new Error('CloudDrive2 响应解析失败');
        push(field, buf.subarray(p2, p2 + len));
        pos = p2 + len;
      } else if (wire === 5) {
        if (pos + 4 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 4;
      } else {
        throw new Error('CloudDrive2 响应解析失败');
      }
    }
    return fields;
  }

  const pbBool = (m, f) => { const a = m.get(f); return Boolean(a?.length && a[a.length - 1] !== 0n); };
  const pbBigInt = (m, f) => { const a = m.get(f); return a?.length ? BigInt(a[a.length - 1]) : 0n; };
  const pbNum = (m, f) => { const a = m.get(f); return a?.length ? Number(a[a.length - 1]) : 0; };
  const pbBytes = (m, f) => { const a = m.get(f); const v = a?.[a.length - 1]; return v instanceof Uint8Array ? v : null; };
  const pbStr = (m, f) => { const b = pbBytes(m, f); return b ? td.decode(b) : ''; };

  function parseHeaders(raw) {
    const out = {};
    for (const line of String(raw ?? '').split(/\\r?\\n/)) {
      const i = line.indexOf(':');
      if (i > 0) out[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    }
    return out;
  }

  function decodeGrpcMsg(s) {
    if (!s) return '';
    try { return decodeURIComponent(s); } catch { return s; }
  }

  function cd2Error(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function cd2GrpcMessage(code, detail) {
    const d = short(detail);
    if (code === 16) return 'CloudDrive2 认证失败，请检查 API 令牌或账号密码';
    if (code === 7) {
      if (/invalid user plan/i.test(detail)) return 'CloudDrive2 当前会员计划不支持该操作';
      return d ? \`CloudDrive2 权限不足：\${d}\` : 'CloudDrive2 权限不足，请检查 API 令牌权限';
    }
    if (code === 5) return d ? \`CloudDrive2 路径不存在：\${d}\` : 'CloudDrive2 路径不存在，请检查保存目录';
    if (code === 3) return d ? \`CloudDrive2 参数无效：\${d}\` : 'CloudDrive2 参数无效';
    if (code === 4) return 'CloudDrive2 请求超时';
    if (code === 12) return 'CloudDrive2 版本过低或不支持该接口';
    if (code === 14) return 'CloudDrive2 服务暂不可用';
    return d ? \`CloudDrive2 错误：\${d}\` : \`CloudDrive2 gRPC 错误（\${code}）\`;
  }

  class Cd2GrpcError extends Error {
    constructor(code, detail) {
      super(cd2GrpcMessage(code, detail));
      this.grpcCode = code;
      this.detail = detail;
      this.stop = code === 16 || code === 7 || code === 5 || code === 12;
    }
  }

  async function grpcWebCall(base, method, bodyBytes = new Uint8Array(0), token = '') {
    const frame = new Uint8Array(5 + bodyBytes.length);
    new DataView(frame.buffer).setUint32(1, bodyBytes.length, false);
    frame.set(bodyBytes, 5);
    const headers = {
      'Content-Type': 'application/grpc-web-text',
      Accept: 'application/grpc-web-text',
      'X-Grpc-Web': '1',
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
    };
    const r = await http({
      method: 'POST',
      url: \`\${base}/clouddrive.CloudDriveFileSrv/\${method}\`,
      headers,
      data: bytesToB64(frame),
    }, cd2Net);
    if (r.status === 401) throw new Cd2GrpcError(16, '');
    if (r.status === 403) throw new Cd2GrpcError(7, '');
    if (r.status !== 200) throw new Error(\`CloudDrive2 返回 HTTP \${r.status}，请检查服务地址\`);
    const respHeaders = parseHeaders(r.headers);
    let grpcStatus = respHeaders['grpc-status'] !== undefined ? Number(respHeaders['grpc-status']) : undefined;
    let grpcMsg = decodeGrpcMsg(respHeaders['grpc-message'] ?? '');
    const ct = respHeaders['content-type'] ?? '';
    if (grpcStatus === undefined && ct && !/grpc-web/i.test(ct)) {
      throw new Error('CloudDrive2 返回非 gRPC 响应，请检查服务地址');
    }
    const raw = b64ToBytes(r.text);
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    let dataPayload = null;
    let off = 0;
    while (off + 5 <= raw.length) {
      const flag = raw[off];
      const len = view.getUint32(off + 1, false);
      off += 5;
      if (off + len > raw.length) throw new Error('CloudDrive2 响应帧不完整');
      const payload = raw.subarray(off, off + len);
      off += len;
      if (flag & 0x80) {
        const trailers = parseHeaders(td.decode(payload));
        if (trailers['grpc-status'] !== undefined) grpcStatus = Number(trailers['grpc-status']);
        if (trailers['grpc-message']) grpcMsg = decodeGrpcMsg(trailers['grpc-message']);
      } else {
        if (flag & 0x01) throw new Error('不支持压缩的 gRPC-Web 响应');
        dataPayload = payload;
      }
    }
    if (grpcStatus !== undefined && grpcStatus !== 0) throw new Cd2GrpcError(grpcStatus, grpcMsg);
    if (grpcStatus === undefined && dataPayload === null) {
      throw new Error('CloudDrive2 响应异常，请检查服务地址或反向代理配置');
    }
    return dataPayload ?? new Uint8Array(0);
  }

  function cleanCd2Token(raw) {
    const cleaned = cleanField(raw, 'API 令牌').trim().replace(/^Bearer\\s+/i, '');
    if (!cleaned) return '';
    if (/[\\u0000-\\u001f\\u007f\\s]/.test(cleaned)) throw cd2Error('API 令牌包含无效空白或控制字符', true);
    return cleaned;
  }

  function normalizeCd2Dir(raw, allowEmpty = false) {
    const cleaned = cleanField(raw, '保存目录').trim();
    if (!cleaned) {
      if (allowEmpty) return '';
      throw cd2Error('请先在下载设置填写 CloudDrive2 保存目录（如 /115/云下载）', true);
    }
    const collapsed = cleaned.replace(/\\/{2,}/g, '/');
    const withSlash = collapsed.startsWith('/') ? collapsed : \`/\${collapsed}\`;
    const normalized = withSlash.length > 1 ? withSlash.replace(/\\/+$/, '') || '/' : '/';
    if (normalized.split('/').some(seg => seg === '.' || seg === '..')) {
      throw cd2Error('CloudDrive2 保存目录不能包含 . 或 ..', true);
    }
    return normalized;
  }

  async function cd2Login(base, username, password, useCache = true) {
    const key = \`\${base}\\0\${username}\`;
    const cached = useCache ? cd2Cache.get(key) : null;
    if (cached && cached.password === password && (!cached.expMs || Date.now() < cached.expMs - 60000)) {
      return cached.token;
    }
    const resp = pbDecode(await grpcWebCall(base, 'GetToken', pbStrings([[1, username], [2, password]])));
    const ok = pbBool(resp, 1);
    const errText = pbStr(resp, 2);
    const token = pbStr(resp, 3);
    if (!ok || !token) {
      cd2Cache.delete(key);
      throw cd2Error(errText ? \`CloudDrive2 登录失败：\${short(errText)}\` : 'CloudDrive2 用户名或密码错误（启用 2FA 请改用 API 令牌）', true);
    }
    const expBytes = pbBytes(resp, 4);
    const expSecs = expBytes ? pbNum(pbDecode(expBytes), 1) : 0;
    cd2Cache.set(key, { password, token, expMs: expSecs > 0 ? expSecs * 1000 : 0 });
    return token;
  }

  async function cd2Auth(base, target, forceRefresh = false) {
    const apiToken = cleanCd2Token(target.token);
    if (apiToken) return { token: apiToken, mode: 'token' };
    const username = cleanField(target.username, '用户名').trim();
    const password = cleanField(target.password, '密码');
    if (!username || !password) throw cd2Error('请先填写 CloudDrive2 API 令牌，或填写用户名和密码', true);
    return { token: await cd2Login(base, username, password, !forceRefresh), mode: 'login' };
  }

  async function cd2Call(base, target, method, bodyBytes) {
    const auth = await cd2Auth(base, target, false);
    try {
      return await grpcWebCall(base, method, bodyBytes, auth.token);
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16 && auth.mode === 'login') {
        const refreshed = await cd2Auth(base, target, true);
        return grpcWebCall(base, method, bodyBytes, refreshed.token);
      }
      throw err;
    }
  }

  async function cd2CallWithBearer(base, target, method, bodyBytes, bearer = '') {
    return bearer ? grpcWebCall(base, method, bodyBytes, bearer) : cd2Call(base, target, method, bodyBytes);
  }

  async function cd2FindFile(base, target, path, bearer = '') {
    try {
      const file = pbDecode(await cd2CallWithBearer(base, target, 'FindFileByPath', pbStrings([[2, path]]), bearer));
      const id = pbStr(file, 1);
      const fullPath = pbStr(file, 3);
      if (!id && !fullPath) return { exists: false };
      return {
        exists: true,
        file,
        isDir: pbBool(file, 30) || pbNum(file, 5) === 0,
        canOfflineDownload: pbBool(file, 66),
      };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5) return { exists: false };
      throw err;
    }
  }

  async function cd2CreateFolder(base, target, parentPath, folderName, bearer = '') {
    try {
      const resp = pbDecode(await cd2CallWithBearer(
        base, target, 'CreateFolder', pbStrings([[1, parentPath], [2, folderName]]), bearer,
      ));
      const folderBytes = pbBytes(resp, 1);
      const resBytes = pbBytes(resp, 2);
      const res = resBytes ? pbDecode(resBytes) : null;
      const ok = res ? pbBool(res, 1) : Boolean(folderBytes);
      const errText = res ? pbStr(res, 2) : '';
      if (!ok && !CD2_EXISTS_RE.test(errText)) {
        const full = parentPath === '/' ? \`/\${folderName}\` : \`\${parentPath}/\${folderName}\`;
        throw cd2Error(errText ? \`CloudDrive2 创建目录失败：\${short(errText)}\` : \`CloudDrive2 创建目录失败：\${full}\`, true);
      }
      return folderBytes ? pbDecode(folderBytes) : null;
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 6) return null;
      if (err instanceof Cd2GrpcError && err.grpcCode === 7) {
        throw cd2Error('CloudDrive2 保存目录不存在且无权创建，请在 API 令牌开启「创建文件夹」权限', true);
      }
      throw err;
    }
  }

  async function inspectCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '' } = opts;
    const segments = dir.split('/').filter(Boolean);
    if (!segments.length) {
      const rootFile = await cd2FindFile(base, target, '/', bearer);
      return { exists: rootFile.exists, file: rootFile.file ?? null, existingDepth: 0, segments };
    }
    const found = await cd2FindFile(base, target, dir, bearer);
    if (found.exists) {
      if (!found.isDir) throw cd2Error(\`保存路径不是文件夹：\${dir}\`, true);
      return { exists: true, file: found.file, existingDepth: segments.length, segments };
    }
    if (segments.length === 1) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：\${dir}\`, true);
    }
    let existingDepth = 0;
    for (let i = segments.length - 1; i >= 1; i--) {
      const prefix = '/' + segments.slice(0, i).join('/');
      const parent = await cd2FindFile(base, target, prefix, bearer);
      if (parent.exists) {
        if (!parent.isDir) throw cd2Error(\`保存路径的上级不是文件夹：\${prefix}\`, true);
        existingDepth = i;
        break;
      }
    }
    if (!existingDepth) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：/\${segments[0]}\`, true);
    }
    return { exists: false, file: null, existingDepth, segments };
  }

  async function ensureCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '', canCreateFolder = true } = opts;
    const inspected = await inspectCd2Dir(base, target, dir, { bearer });
    if (inspected.exists || !inspected.segments.length) {
      return { created: false, file: inspected.file ?? null };
    }
    if (!canCreateFolder) {
      throw cd2Error(\`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`, true);
    }
    let lastFile = null;
    for (let j = inspected.existingDepth; j < inspected.segments.length; j++) {
      const parentPath = '/' + inspected.segments.slice(0, j).join('/');
      lastFile = await cd2CreateFolder(base, target, parentPath, inspected.segments[j], bearer);
    }
    return { created: true, file: lastFile };
  }

  async function uploadCd2Subtitle(base, target, dir, subtitle) {
    const filePath = dir === '/' ? \`/\${subtitle.name}\` : \`\${dir}/\${subtitle.name}\`;
    try {
      const existing = await cd2FindFile(base, target, filePath);
      if (existing.exists) return { existed: true };
    } catch (err) {
      if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
    }
    const bytes = await httpBytes(subtitle.url, '字幕下载网络异常');
    const cfResp = pbDecode(await cd2Call(base, target, 'CreateFile', pbStrings([[1, dir], [2, subtitle.name]])));
    const fileHandle = pbBigInt(cfResp, 1);
    let closed = false;
    try {
      for (let offset = 0; offset < bytes.length; offset += CD2_WRITE_CHUNK) {
        const end = Math.min(offset + CD2_WRITE_CHUNK, bytes.length);
        const chunk = bytes.subarray(offset, end);
        const isLast = end >= bytes.length;
        await cd2Call(base, target, 'WriteToFile', pbWriteFileReq(fileHandle, BigInt(offset), chunk, isLast, isLast));
        if (isLast) closed = true;
      }
    } finally {
      if (!closed) {
        try { await cd2Call(base, target, 'CloseFile', pbCloseFileReq(fileHandle, false)); } catch { }
      }
    }
    return { existed: false };
  }

  async function addCd2(urls, target, subtitle) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const dir = normalizeCd2Dir(target.dir, false);
    const dirKey = \`\${base}\\0\${dir}\`;
    let ensuredNow = false;
    if (!cd2EnsuredDirs.has(dirKey)) {
      try {
        await ensureCd2Dir(base, target, dir);
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
      } catch (err) {
        if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
      }
    }

    const sendOffline = () => cd2Call(base, target, 'AddOfflineFiles', pbStrings([[1, urls.join('\\n')], [2, dir]]));
    let resp;
    try {
      resp = pbDecode(await sendOffline());
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5 && !ensuredNow) {
        cd2EnsuredDirs.delete(dirKey);
        try {
          await ensureCd2Dir(base, target, dir);
        } catch (e2) {
          const segments = dir.split('/').filter(Boolean);
          if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
            await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
          } else {
            throw e2;
          }
        }
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
        resp = pbDecode(await sendOffline());
      } else {
        throw err;
      }
    }

    let ok = pbBool(resp, 1);
    let errText = pbStr(resp, 2);
    if (!ok && CD2_NOT_FOUND_RE.test(errText) && !ensuredNow) {
      cd2EnsuredDirs.delete(dirKey);
      try {
        await ensureCd2Dir(base, target, dir);
      } catch (e2) {
        const segments = dir.split('/').filter(Boolean);
        if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
          await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
        } else {
          throw e2;
        }
      }
      cd2EnsuredDirs.add(dirKey);
      resp = pbDecode(await sendOffline());
      ok = pbBool(resp, 1);
      errText = pbStr(resp, 2);
    }

    let res;
    if (ok) res = { ok: true, msg: \`\${urls.length} 个链接\` };
    else if (DUP_MSG_RE.test(errText)) res = { ok: true, existed: true, msg: short(errText) };
    else return { ok: false, msg: errText ? \`CloudDrive2 离线失败：\${short(errText)}\` : 'CloudDrive2 添加离线下载失败' };

    if (!subtitle) return res;
    try {
      const subRes = await uploadCd2Subtitle(base, target, dir, subtitle);
      return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
    } catch (err) {
      const subMsg = err instanceof Cd2GrpcError && err.grpcCode === 7
        ? 'API 令牌缺少创建文件/写入权限'
        : short(err.message);
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${subMsg}\` };
    }
  }

  async function resolveCd2Auth(base, target) {
    const apiToken = cleanCd2Token(target.token);
    let bearer = '';
    let canList = true;
    let canCreateFolder = true;
    let canCreateFile = true;
    let canWrite = true;
    let canRuntime = true;
    let tokenVerified = false;
    if (apiToken) {
      bearer = apiToken;
      try {
        const info = pbDecode(await grpcWebCall(base, 'GetApiTokenInfo', pbStrings([[1, apiToken]])));
        const permBytes = pbBytes(info, 3);
        if (pbStr(info, 1) || permBytes) {
          tokenVerified = true;
          if (permBytes) {
            const perms = pbDecode(permBytes);
            if (!pbBool(perms, 16)) return { err: { ok: false, msg: 'API 令牌未开启「添加离线下载」权限' } };
            canList = pbBool(perms, 1);
            canCreateFolder = pbBool(perms, 4);
            canCreateFile = pbBool(perms, 5);
            canWrite = pbBool(perms, 6);
            canRuntime = pbBool(perms, 22);
          }
        }
      } catch { /* session JWT or older server: verify via authorized call below */ }
    } else {
      const username = cleanField(target.username, '用户名').trim();
      const password = cleanField(target.password, '密码');
      if (!username || !password) return { err: { ok: false, msg: '请填写 API 令牌，或填写用户名和密码' } };
      bearer = await cd2Login(base, username, password, false);
      tokenVerified = true;
    }
    return { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified };
  }

  async function testCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    let { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified } = auth;

    let version = '';
    if (canRuntime || !tokenVerified) {
      try {
        const rt = pbDecode(await grpcWebCall(base, 'GetRuntimeInfo', new Uint8Array(0), bearer));
        tokenVerified = true;
        version = safeVersion(pbStr(rt, 2));
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
      }
    }

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '连接成功，但请先填写保存目录（如 /115/云下载）' };

    if (canList || !tokenVerified) {
      try {
        const inspected = await inspectCd2Dir(base, target, dir, { bearer });
        tokenVerified = true;
        if (!inspected.exists) {
          return {
            ok: false,
            missingDir: true,
            canCreate: canCreateFolder,
            msg: canCreateFolder
              ? \`保存目录不存在：\${dir}（点击「创建目录」后生效）\`
              : \`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`,
          };
        }
        let file = inspected.file;
        if (!file || !pbBool(file, 66)) {
          const check = await cd2FindFile(base, target, dir, bearer);
          if (check.exists) file = check.file;
        }
        if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
        cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
        else return { ok: false, msg: err.message };
      }
    }

    if (!tokenVerified) {
      try {
        await grpcWebCall(base, 'GetAccountStatus', new Uint8Array(0), bearer);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      }
    }

    const notes = [];
    if (target.downloadSubtitle && (!canCreateFile || !canWrite)) {
      notes.push('API 令牌缺少创建文件/写入权限，无法自动保存字幕');
    }
    const baseMsg = version ? \`CloudDrive2 \${version}\` : 'CloudDrive2 已连接';
    return { ok: true, msg: notes.length ? \`\${baseMsg}（\${notes.join('；')}）\` : baseMsg };
  }

  async function mkdirCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    const { bearer, canCreateFolder } = auth;

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '请先填写保存目录（如 /115/云下载）' };

    try {
      const ensured = await ensureCd2Dir(base, target, dir, { bearer, canCreateFolder });
      let file = ensured.file;
      if (!file || !pbBool(file, 66)) {
        const check = await cd2FindFile(base, target, dir, bearer);
        if (check.exists) file = check.file;
      }
      if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
      cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      return { ok: true, created: ensured.created, msg: ensured.created ? \`已创建保存目录：\${dir}\` : \`保存目录已存在：\${dir}\` };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      return { ok: false, msg: err.message };
    }
  }

  const pikpakNet = '网络异常，请检查 mypikpak.com 连通性（可能需要代理环境）';
  const PIKPAK_DUP_RE = /file_duplicated|task_duplicated|already exists|已存在|重复/i;
  const PIKPAK_CAPTCHA_RE = /captcha|verify|verification|人机|验证/i;
  const PIKPAK_AUTH_RE = /unauthenticated|invalid_token|token.*expired|unauthorized/i;
  const PIKPAK_QUOTA_RE = /space|quota|limit|vip|storage|容量|上限/i;
  const PIKPAK_NOT_FOUND_RE = /file_not_found|parent.*not.*found|not found|不存在/i;

  function pikpakError(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function normalizePikPakParentId(raw) {
    const cleaned = cleanField(raw, 'PikPak 保存目录 ID').trim();
    if (!cleaned) return '';
    const urlMatch = /(?:^|\\/)drive\\/(?:all|folder)\\/([A-Za-z0-9_-]{4,128})(?:[/?#]|$)/.exec(cleaned);
    const id = urlMatch ? urlMatch[1] : cleaned;
    if (!/^[A-Za-z0-9_-]{4,128}$/.test(id)) {
      throw pikpakError('PikPak 目录 ID 格式无效（请填文件夹链接末尾 ID，或留空使用默认目录）', true);
    }
    return id;
  }

  function readPikPakSession() {
    const s = GM_getValue(PIKPAK_SESSION_KEY, null);
    if (!s || typeof s !== 'object' || !s.accessToken) {
      throw pikpakError('未检测到 PikPak 登录态，请先在当前浏览器打开并登录 mypikpak.com（停留片刻或刷新一次）后再试', true);
    }
    return s;
  }

  async function refreshPikPakSession(session) {
    if (!session.refreshToken || !session.clientId) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const form = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: session.refreshToken,
      client_id: session.clientId,
    });
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(session.deviceId ? { 'X-Device-Id': session.deviceId } : {}),
    };
    const r = await http({ method: 'POST', url: \`\${PIKPAK_USER}/v1/auth/token\`, headers, data: form.toString() }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status !== 200 || !j?.access_token) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const next = {
      ...session,
      accessToken: j.access_token,
      refreshToken: typeof j.refresh_token === 'string' && j.refresh_token ? j.refresh_token : session.refreshToken,
      updatedAt: Date.now(),
    };
    GM_setValue(PIKPAK_SESSION_KEY, next);
    return next;
  }

  async function pikpakRequest(opts) {
    let session = readPikPakSession();
    const buildHeaders = s => ({
      Authorization: \`Bearer \${s.accessToken}\`,
      ...(s.deviceId ? { 'X-Device-Id': s.deviceId } : {}),
      ...(s.clientId ? { 'X-Client-Id': s.clientId } : {}),
      ...(s.captchaToken && (!s.captchaExpiresAt || s.captchaExpiresAt > Date.now() + 5000)
        ? { 'X-Captcha-Token': s.captchaToken } : {}),
      ...opts.headers,
    });
    let r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
      session = await refreshPikPakSession(session);
      r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
      j = null;
      try { j = JSON.parse(r.text); } catch { }
      if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
        throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
      }
    }
    return { status: r.status, json: j, text: r.text };
  }

  async function submitPikPakUrl(url, parentId, customName = '') {
    const payload = {
      kind: 'drive#file',
      upload_type: 'UPLOAD_TYPE_URL',
      url: { url },
      ...(parentId ? { parent_id: parentId } : { folder_type: 'DOWNLOAD' }),
      ...(customName ? { name: customName } : {}),
    };
    const { status, json: j } = await pikpakRequest({
      method: 'POST',
      url: \`\${PIKPAK_DRIVE}/drive/v1/files\`,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify(payload),
    });
    if (status >= 200 && status < 300) {
      if (j?.file_exists) return { ok: true, existed: true, msg: '文件已存在' };
      if (j?.task?.id || j?.file?.id || j?.upload_type === 'UPLOAD_TYPE_URL') {
        return { ok: true, msg: '1 个链接' };
      }
      return { ok: true, msg: '已提交离线任务' };
    }
    const errCode = String(j?.error || '');
    const errDesc = String(j?.error_description || j?.message || j?.error || '');
    const combined = \`\${errCode} \${errDesc}\`;
    if (PIKPAK_DUP_RE.test(combined)) {
      return { ok: true, existed: true, msg: short(errDesc) || '任务已存在' };
    }
    if (status === 412 || PIKPAK_CAPTCHA_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 需要验证，请打开 mypikpak.com 手动添加一次离线任务完成验证后再试' };
    }
    if (status === 404 || PIKPAK_NOT_FOUND_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 保存目录不存在，请检查目录 ID' };
    }
    if (PIKPAK_QUOTA_RE.test(combined)) {
      return { ok: false, stop: true, msg: \`PikPak 空间或任务受限：\${short(errDesc)}\` };
    }
    return { ok: false, msg: errDesc ? \`PikPak 离线失败：\${short(errDesc)}\` : \`PikPak 离线失败（HTTP \${status}）\` };
  }

  async function addPikPak(urls, target, subtitle) {
    const parentId = normalizePikPakParentId(target.dir);
    let ok = 0;
    let dup = 0;
    let error = '';
    let stop = false;
    for (const u of urls) {
      const r = await submitPikPakUrl(u, parentId);
      if (r.ok) {
        ok++;
        if (r.existed) dup++;
      } else {
        error = r.msg;
        if (r.stop) { stop = true; break; }
      }
    }
    let res;
    if (ok === urls.length) {
      if (dup === urls.length) res = { ok: true, existed: true, msg: '任务或文件已存在' };
      else if (dup > 0) res = { ok: true, msg: \`成功 \${ok - dup} 个，存量 \${dup} 个\` };
      else res = { ok: true, msg: \`\${ok} 个链接\` };
    } else if (ok > 0) {
      res = { ok: true, ...(stop ? { stop: true } : {}), msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    } else {
      return { ok: false, ...(stop ? { stop: true } : {}), msg: error || 'PikPak 添加离线失败' };
    }
    if (!subtitle) return res;
    try {
      const subRes = await submitPikPakUrl(subtitle.url, parentId, subtitle.name);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function testPikPak(target) {
    const parentId = normalizePikPakParentId(target.dir);
    const about = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/about\` });
    if (about.status < 200 || about.status >= 300) {
      const errDesc = String(about.json?.error_description || about.json?.message || about.json?.error || '');
      if (about.status === 412 || PIKPAK_CAPTCHA_RE.test(errDesc)) {
        return { ok: false, msg: 'PikPak 需要验证，请先打开 mypikpak.com 刷新或操作一次后再试' };
      }
      return { ok: false, msg: errDesc ? \`PikPak 验证失败：\${short(errDesc)}\` : \`PikPak 返回 HTTP \${about.status}\` };
    }
    if (!parentId) return { ok: true, msg: 'PikPak 已连接（默认离线目录）' };
    const folder = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/files/\${encodeURIComponent(parentId)}\` });
    if (folder.status < 200 || folder.status >= 300 || !folder.json?.id) {
      return { ok: false, msg: 'PikPak 保存目录不存在或无权访问，请检查目录 ID' };
    }
    if (folder.json.kind !== 'drive#folder' || folder.json.trashed) {
      return { ok: false, msg: '指定的 PikPak ID 不是有效文件夹' };
    }
    const folderName = short(folder.json.name || '');
    return { ok: true, msg: folderName ? \`PikPak 已连接（目录：\${folderName}）\` : 'PikPak 已连接（已验证目录）' };
  }

  const ADD = { 115: add115, pikpak: addPikPak, aria2: addAria2, qbit: addQbit, cd2: addCd2 };

  async function test(target) {
    if (target.type === 'pikpak') return testPikPak(target);
    if (target.type === 'aria2') return { ok: true, msg: \`aria2 \${safeVersion((await aria2(target, 'aria2.getVersion'))?.version) || '已连接'}\` };
    if (target.type === 'qbit') {
      const r = await qbit(target, { method: 'GET', path: '/api/v2/app/version' });
      if (r.status === 200) return { ok: true, msg: \`qBittorrent \${safeVersion(r.text) || '已连接'}\` };
      return { ok: false, msg: \`qBittorrent 返回 HTTP \${r.status}\` };
    }
    if (target.type === 'cd2') return testCd2(target);
    return { ok: false, msg: '该方式无需测试' };
  }

  function on(event, handle) {
    document.addEventListener(event, async e => {
      let req;
      try { req = JSON.parse(e.detail); } catch { return; }
      if (!req || typeof req !== 'object') return;
      let r;
      try { r = await handle(req); } catch (err) {
        r = {
          ok: false,
          msg: err.message,
          ...(err.stop ? { stop: true } : {}),
          ...(err.unknown ? { unknown: true } : {}),
        };
      }
      document.dispatchEvent(new CustomEvent('ltx115:result', { detail: JSON.stringify({ id: req.id, ...r }) }));
    });
  }

  on('ltx115:add', ({ urls, target, subtitle }) => {
    const add = Object.hasOwn(ADD, target?.type ?? 115) ? ADD[target?.type ?? 115] : null;
    return add ? add(checkLinks(urls), target ?? {}, checkSubtitle(subtitle)) : { ok: false, msg: '不支持的下载方式' };
  });
  on('ltx115:test', ({ target }) => test(target ?? {}));
  on('ltx115:mkdir', ({ target }) => {
    if (target?.type !== 'cd2') return { ok: false, msg: '该方式不支持远程创建目录' };
    return mkdirCd2(target ?? {});
  });
})();
`,a_=location.hostname&&!/[\r\n\u0000]/.test(location.hostname)&&(location.protocol===`https:`||location.protocol===`http:`)?`${location.protocol}//${location.hostname}/*`:``,o_=a_&&!`// ==UserScript==
// @name         LTX 破解资源库 · 一键下载
// @namespace    ltx-115
// @version      2.8
// @description  在 Jasna-LTX 资源库将下载任务直接提交到 115 云下载、PikPak、aria2、qBittorrent 或 CloudDrive2（可在「下载设置」配置）
// @match        https://ltxlib.dpdns.org/*
// @match        https://mypikpak.com/*
// @match        https://*.mypikpak.com/*
// @match        https://mypikpak.net/*
// @match        https://*.mypikpak.net/*
// @run-at       document-end
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      115.com
// @connect      mypikpak.com
// @connect      api-drive.mypikpak.com
// @connect      user.mypikpak.com
// @connect      mypikpak.net
// @connect      api-drive.mypikpak.net
// @connect      user.mypikpak.net
// @connect      localhost
// @connect      127.0.0.1
// @connect      *
// ==/UserScript==

(function () {
  'use strict';

  const API = 'https://clouddownload.115.com/web/';
  const PIKPAK_DRIVE = 'https://api-drive.mypikpak.com';
  const PIKPAK_USER = 'https://user.mypikpak.com';
  const PIKPAK_SESSION_KEY = 'pikpakSession';
  const TIMEOUT = 20000;
  const te = new TextEncoder();
  const td = new TextDecoder();

  function capturePikPakSessionFromStorage() {
    try {
      let cred = null;
      let clientId = '';
      let captchaToken = '';
      let captchaExpiresAt = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith('credentials_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            if (parsed && typeof parsed.access_token === 'string' && parsed.access_token) {
              cred = parsed;
              clientId = k.slice('credentials_'.length);
            }
          } catch { }
        } else if (k.startsWith('captcha_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            const tok = typeof parsed === 'string' ? parsed : parsed?.captcha_token;
            const exp = Number(parsed?.expires_in || parsed?.expires_at || 0);
            if (typeof tok === 'string' && tok) {
              const expMs = exp > 1e12 ? exp : exp > 1e9 ? exp * 1000 : 0;
              if (!expMs || expMs > Date.now() + 5000) {
                captchaToken = tok;
                captchaExpiresAt = expMs;
              }
            }
          } catch { }
        }
      }
      if (!cred) return;
      const deviceId = String(localStorage.getItem('deviceid') || '').replace(/^"+|"+$/g, '').trim();
      const prev = GM_getValue(PIKPAK_SESSION_KEY, null);
      const keepPrevCaptcha = prev?.captchaToken && (!prev.captchaExpiresAt || prev.captchaExpiresAt > Date.now() + 5000);
      const next = {
        accessToken: cred.access_token,
        refreshToken: typeof cred.refresh_token === 'string' ? cred.refresh_token : (prev?.refreshToken || ''),
        clientId: clientId || prev?.clientId || '',
        deviceId: deviceId || prev?.deviceId || '',
        captchaToken: captchaToken || (keepPrevCaptcha ? prev.captchaToken : ''),
        captchaExpiresAt: captchaToken ? captchaExpiresAt : (keepPrevCaptcha ? (prev.captchaExpiresAt || 0) : 0),
        updatedAt: Date.now(),
      };
      if (!prev || prev.accessToken !== next.accessToken || prev.refreshToken !== next.refreshToken
        || prev.clientId !== next.clientId || prev.deviceId !== next.deviceId
        || prev.captchaToken !== next.captchaToken) {
        GM_setValue(PIKPAK_SESSION_KEY, next);
      }
    } catch { }
  }

  if (
    location.hostname === 'mypikpak.com' || location.hostname.endsWith('.mypikpak.com')
    || location.hostname === 'mypikpak.net' || location.hostname.endsWith('.mypikpak.net')
  ) {
    capturePikPakSessionFromStorage();
    window.addEventListener('storage', capturePikPakSessionFromStorage);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) capturePikPakSessionFromStorage();
    });
    setInterval(capturePikPakSessionFromStorage, 5000);
    return;
  }

  if (!document.querySelector('meta[name="ltx-app"]')) return;
  document.documentElement.dataset.ltx115 = '7';

  const http = (opts, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(opts.url).origin; } catch { }
    GM_xmlhttpRequest({
      timeout: TIMEOUT,
      redirect: 'error',
      ...opts,
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('目标服务发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('目标服务返回了无效重定向地址')); }
        }
        resolve({ status: r.status, text: r.responseText ?? '', headers: r.responseHeaders ?? '' });
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => {
        const err = new Error('请求超时，请到下载工具确认任务状态');
        err.unknown = true;
        reject(err);
      },
    });
  });

  const MAX_SUBTITLE_BYTES = 10 * 1024 * 1024;
  const httpBytes = (url, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(url).origin; } catch { }
    GM_xmlhttpRequest({
      method: 'GET',
      url,
      timeout: TIMEOUT,
      redirect: 'error',
      responseType: 'arraybuffer',
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('字幕地址发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('字幕地址返回了无效重定向')); }
        }
        if (r.status !== 200) return reject(new Error(\`字幕下载失败（HTTP \${r.status}）\`));
        const buf = r.response instanceof ArrayBuffer ? new Uint8Array(r.response) : te.encode(r.responseText ?? '');
        if (!buf.length) return reject(new Error('字幕文件为空'));
        if (buf.length > MAX_SUBTITLE_BYTES) return reject(new Error('字幕文件过大'));
        const head = td.decode(buf.subarray(0, 256)).trimStart().toLowerCase();
        if (head.startsWith('<!doctype html') || head.startsWith('<html')) {
          return reject(new Error('字幕地址返回了网页而非字幕文件'));
        }
        resolve(buf);
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => reject(new Error('字幕下载超时')),
    });
  });

  const LINK = /^(?:ed2k:\\/\\/\\|file\\|[^|\\r\\n]+\\|\\d+\\|[0-9a-f]{32}\\|(?:h=[a-z2-7]{32}\\|)?(?:s=[^\\s|]+\\|)?\\/?|magnet:\\?[^\\s\\u0000-\\u001f\\u007f]+)$/i;
  function checkLinks(urls) {
    if (!Array.isArray(urls) || !urls.length || urls.length > 500 || !urls.every(u => typeof u === 'string' && !/[\\u0000-\\u001f\\u007f]/.test(u) && LINK.test(u))) {
      throw new Error('仅支持 ed2k 或磁力链接');
    }
    return urls;
  }

  const SUB_EXT_RE = /\\.(?:srt|ass|ssa|vtt|sub)$/i;
  const isLoopback = host => host === 'localhost' || host === '[::1]' || /^127\\.\\d+\\.\\d+\\.\\d+$/.test(host);
  function isPrivateHost(host) {
    const h = String(host ?? '').toLowerCase();
    if (isLoopback(h) || h === '0.0.0.0' || h.endsWith('.local') || h.endsWith('.internal')) return true;
    if (/^10\\.\\d+\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^192\\.168\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^169\\.254\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^172\\.(1[6-9]|2\\d|3[01])\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^\\[(?:fc|fd|fe[89ab])[0-9a-f:]*\\]$/i.test(h)) return true;
    return false;
  }

  function checkSubtitle(sub) {
    if (!sub || typeof sub !== 'object') return null;
    const rawUrl = String(sub.url ?? '').trim();
    if (!rawUrl || /[\\u0000-\\u001f\\u007f]/.test(rawUrl)) return null;
    let u;
    try { u = new URL(rawUrl); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || isPrivateHost(u.hostname)) return null;
    if (!SUB_EXT_RE.test(u.pathname)) return null;
    const rawName = String(sub.name ?? '').trim();
    const cleanName = rawName.replace(/[\\\\/:*?"<>|\\u0000-\\u001f\\u007f]+/g, '_').replace(/^\\.+/, '').slice(0, 200);
    if (!cleanName || cleanName === '.' || cleanName === '..' || !SUB_EXT_RE.test(cleanName)) return null;
    return { url: u.href, name: cleanName };
  }
  const ALLOWED = 'allowedHosts';
  function allowHost(u, name) {
    if (isLoopback(u.hostname)) return;
    const allowed = GM_getValue(ALLOWED, []);
    if (allowed.includes(u.origin) || (u.protocol === 'https:' && allowed.includes(u.host))) return;
    const ok = window.confirm(\`确认将下载任务发送至 \${u.origin}（\${name}）？\\n\\n仅当该服务由你控制时点击「确定」。\`);
    if (!ok) throw new Error(\`用户未授权连接 \${u.origin}\`);
    GM_setValue(ALLOWED, [...allowed, u.origin]);
  }

  function checkUrl(url, name) {
    const raw = String(url ?? '').trim();
    if (!raw || /[\\u0000-\\u001f\\u007f]/.test(raw)) throw new Error(\`\${name} 地址格式无效\`);
    let u;
    try { u = new URL(raw); } catch { throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`); }
    if (!/^https?:$/.test(u.protocol)) throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`);
    if (u.username || u.password || /[?#]/.test(raw)) throw new Error(\`\${name} 地址不能含账号密码、? 或 #\`);
    allowHost(u, name);
    return (u.origin + u.pathname).replace(/\\/+$/, '');
  }

  const safeVersion = v => {
    const s = String(v ?? '').trim();
    return /^v?\\d[\\w.+-]{0,30}$/.test(s) ? s : '';
  };
  const short = s => String(s ?? '').replace(/\\s+/g, ' ').slice(0, 80);

  const DUP_MSG_RE = /无法重复|任务已存在|重复(?:下载|添加)|请勿重复|无需重复|already exists/i;
  const isDup115 = j => {
    const code = Number(j?.errcode ?? j?.errno ?? j?.code);
    if (code === 10008) return true;
    const msg = String(j?.error_msg || j?.error || j?.msg || '');
    return DUP_MSG_RE.test(msg);
  };

  const errMsg = j => {
    const code = j.errcode ?? j.errno ?? j.code;
    const msg = j.error_msg || j.error || j.msg || \`错误码 \${code}\`;
    return code === 911 ? \`\${msg}（请先登录 115.com，或前往 115 云下载手动添加一次任务完成验证）\` : msg;
  };

  async function submit115(urls, target) {
    const form = new URLSearchParams({ ac: 'add_task_urls' });
    urls.forEach((u, i) => form.set(\`url[\${i}]\`, u));
    if (target?.dir) form.set('wp_path_id', target.dir);
    const r = await http({
      method: 'POST',
      url: API,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString(),
    }, '网络异常，请检查 115.com 连通性');
    let j;
    try { j = JSON.parse(r.text); }
    catch { return { ok: false, stop: true, msg: \`HTTP \${r.status}，可能未登录 115\` }; }
    if (!j.state) {
      if (isDup115(j)) return { ok: true, existed: true, msg: errMsg(j) };
      return { ok: false, stop: (j.errcode ?? j.errno ?? j.code) === 911, msg: errMsg(j) };
    }
    const results = Array.isArray(j.result) ? j.result : [];
    const failed = results.filter(x => !x.state);
    const dup = failed.filter(isDup115);
    const realFailed = failed.filter(x => !isDup115(x));
    const addedOk = results.length - failed.length;
    if (!results.length || !realFailed.length) {
      if (dup.length && !addedOk) return { ok: true, existed: true, msg: errMsg(dup[0]) };
      if (dup.length) return { ok: true, msg: \`成功 \${addedOk} 个，存量 \${dup.length} 个\` };
      return { ok: true, msg: \`\${urls.length} 个链接\` };
    }
    const ok = addedOk + dup.length;
    const parts = [\`成功 \${addedOk} 个\`];
    if (dup.length) parts.push(\`存量 \${dup.length} 个\`);
    parts.push(\`失败 \${realFailed.length} 个：\${errMsg(realFailed[0])}\`);
    return { ok: ok > 0, msg: parts.join('，') };
  }

  async function add115(urls, target, subtitle) {
    const res = await submit115(urls, target);
    if (!res.ok || !subtitle) return res;
    try {
      const subRes = await submit115([subtitle.url], target);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function aria2(target, method, params = []) {
    const url = checkUrl(target.rpc, 'aria2 RPC');
    const token = target.secret ? [\`token:\${target.secret}\`] : [];
    const r = await http({
      method: 'POST',
      url,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ jsonrpc: '2.0', id: 'ltx', method, params: [...token, ...params] }),
    }, '无法连接 aria2：请检查 RPC 地址、运行状态及 --enable-rpc');
    let j;
    try { j = JSON.parse(r.text); } catch { throw new Error(\`aria2 返回 HTTP \${r.status}，请检查 RPC 地址\`); }
    if (j.error) throw new Error(j.error.message === 'Unauthorized' ? 'aria2 密钥错误' : \`aria2 错误：\${short(j.error.message)}\`);
    return j.result;
  }

  async function addAria2(urls, target, subtitle) {
    const dir = cleanField(target.dir, '下载目录');
    const options = dir ? { dir } : {};
    let ok = 0, error = '';
    for (const u of urls) {
      try { await aria2(target, 'aria2.addUri', [[u], options]); ok++; }
      catch (e) { error = e.message; }
    }
    const res = ok === urls.length
      ? { ok: true, msg: \`\${ok} 个链接\` }
      : { ok: ok > 0, msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    if (!res.ok || !subtitle) return res;
    try {
      await aria2(target, 'aria2.addUri', [[subtitle.url], { ...options, out: subtitle.name }]);
      return { ...res, msg: \`\${res.msg} · 已含字幕\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  const qbitHeaders = base => ({ Referer: \`\${base}/\`, Origin: base });
  const qbitNet = '无法连接 qBittorrent：请检查 Web UI 地址、运行状态及是否开启 Web UI';

  async function qbitLogin(target, base) {
    const r = await http({
      method: 'POST',
      url: \`\${base}/api/v2/auth/login\`,
      headers: { ...qbitHeaders(base), 'Content-Type': 'application/x-www-form-urlencoded' },
      data: new URLSearchParams({ username: target.username ?? '', password: target.password ?? '' }).toString(),
    }, qbitNet);
    if (r.status === 403) throw new Error('qBittorrent 登录失败过多，IP 已被临时封禁');
    if (r.status !== 200 || r.text.trim() === 'Fails.') throw new Error('qBittorrent 用户名或密码错误');
  }

  async function qbit(target, opts) {
    const base = checkUrl(target.url, 'qBittorrent Web UI');
    const send = () => http({ ...opts, url: base + opts.path, headers: { ...qbitHeaders(base), ...opts.headers } }, qbitNet);
    const r = await send();
    if (r.status !== 403) return r;
    await qbitLogin(target, base);
    return send();
  }

  function randomBoundary() {
    const buf = new Uint8Array(12);
    crypto.getRandomValues(buf);
    return '----ltx' + Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
  }

  function cleanField(value, name) {
    if (value == null || value === '') return '';
    if (typeof value !== 'string' || /[\\r\\n\\u0000]/.test(value)) {
      throw new Error(\`\${name} 包含无效控制字符\`);
    }
    return value;
  }

  async function addQbit(urls, target) {
    const boundary = randomBoundary();
    const fields = {
      urls: urls.join('\\n'),
      savepath: cleanField(target.dir, '保存目录'),
      category: cleanField(target.category, '分类'),
    };
    const data = Object.entries(fields).filter(([, v]) => v)
      .map(([k, v]) => \`--\${boundary}\\r\\nContent-Disposition: form-data; name="\${k}"\\r\\n\\r\\n\${v}\\r\\n\`).join('') + \`--\${boundary}--\\r\\n\`;
    const r = await qbit(target, {
      method: 'POST',
      path: '/api/v2/torrents/add',
      headers: { 'Content-Type': \`multipart/form-data; boundary=\${boundary}\` },
      data,
    });
    if (r.status === 200 && r.text.trim() !== 'Fails.') return { ok: true, msg: \`\${urls.length} 个链接\` };
    return { ok: false, msg: \`qBittorrent 添加失败（HTTP \${r.status}）\` };
  }

  const cd2Net = '无法连接 CloudDrive2：请检查服务地址、运行状态及跨域授权';
  const cd2Cache = new Map();
  const cd2EnsuredDirs = new Set();
  const CD2_WRITE_CHUNK = 512 * 1024;
  const CD2_NOT_FOUND_RE = /not found|no such|does not exist|不存在/i;
  const CD2_EXISTS_RE = /already exists|已存在/i;

  function bytesToB64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(bin);
  }

  function b64ToBytes(text) {
    const compact = String(text ?? '').replace(/\\s+/g, '');
    if (!compact) return new Uint8Array(0);
    const chunks = compact.match(/[A-Za-z0-9+/]+={0,2}/g);
    if (!chunks || chunks.join('') !== compact) throw new Error('CloudDrive2 响应格式无效');
    const parts = chunks.map(c => {
      const bin = atob(c);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return u8;
    });
    if (parts.length === 1) return parts[0];
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let off = 0;
    for (const p of parts) { out.set(p, off); off += p.length; }
    return out;
  }

  function pbVarint(n, out) {
    let v = n >>> 0;
    while (v >= 0x80) { out.push((v & 0x7f) | 0x80); v >>>= 7; }
    out.push(v);
  }

  function pbVarint64(n, out) {
    let v = BigInt.asUintN(64, BigInt(n));
    while (v >= 0x80n) { out.push(Number((v & 0x7fn) | 0x80n)); v >>= 7n; }
    out.push(Number(v));
  }

  function pbWriteFileReq(fileHandle, startPos, chunk, closeFile, uploadImmediately) {
    const head = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, head); pbVarint64(fileHandle, head); }
    if (startPos !== 0n) { pbVarint((2 << 3) | 0, head); pbVarint64(startPos, head); }
    if (chunk.length > 0) {
      pbVarint((3 << 3) | 0, head); pbVarint64(chunk.length, head);
      pbVarint((4 << 3) | 2, head); pbVarint(chunk.length, head);
    }
    const tail = [];
    if (closeFile) { pbVarint((5 << 3) | 0, tail); tail.push(1); }
    if (uploadImmediately) { pbVarint((6 << 3) | 0, tail); tail.push(1); }
    const out = new Uint8Array(head.length + chunk.length + tail.length);
    out.set(head, 0);
    out.set(chunk, head.length);
    out.set(tail, head.length + chunk.length);
    return out;
  }

  function pbCloseFileReq(fileHandle, uploadImmediately = false) {
    const out = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, out); pbVarint64(fileHandle, out); }
    if (uploadImmediately) { pbVarint((2 << 3) | 0, out); out.push(1); }
    return new Uint8Array(out);
  }

  function pbStrings(entries) {
    const out = [];
    for (const [field, value] of entries) {
      if (!value) continue;
      const b = te.encode(String(value));
      pbVarint((field << 3) | 2, out);
      pbVarint(b.length, out);
      for (let i = 0; i < b.length; i++) out.push(b[i]);
    }
    return new Uint8Array(out);
  }

  function pbReadVarint(buf, pos) {
    let val = 0n, shift = 0n;
    while (pos < buf.length && shift <= 63n) {
      const b = buf[pos++];
      val |= BigInt(b & 0x7f) << shift;
      if (!(b & 0x80)) return [val, pos];
      shift += 7n;
    }
    throw new Error('CloudDrive2 响应解析失败');
  }

  function pbDecode(buf) {
    const fields = new Map();
    const push = (k, v) => { const a = fields.get(k); if (a) a.push(v); else fields.set(k, [v]); };
    let pos = 0;
    while (pos < buf.length) {
      const [tag, p1] = pbReadVarint(buf, pos);
      pos = p1;
      const field = Number(tag >> 3n);
      const wire = Number(tag & 7n);
      if (wire === 0) {
        const [v, p2] = pbReadVarint(buf, pos);
        pos = p2;
        push(field, v);
      } else if (wire === 1) {
        if (pos + 8 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 8;
      } else if (wire === 2) {
        const [lenBig, p2] = pbReadVarint(buf, pos);
        const len = Number(lenBig);
        if (len < 0 || p2 + len > buf.length) throw new Error('CloudDrive2 响应解析失败');
        push(field, buf.subarray(p2, p2 + len));
        pos = p2 + len;
      } else if (wire === 5) {
        if (pos + 4 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 4;
      } else {
        throw new Error('CloudDrive2 响应解析失败');
      }
    }
    return fields;
  }

  const pbBool = (m, f) => { const a = m.get(f); return Boolean(a?.length && a[a.length - 1] !== 0n); };
  const pbBigInt = (m, f) => { const a = m.get(f); return a?.length ? BigInt(a[a.length - 1]) : 0n; };
  const pbNum = (m, f) => { const a = m.get(f); return a?.length ? Number(a[a.length - 1]) : 0; };
  const pbBytes = (m, f) => { const a = m.get(f); const v = a?.[a.length - 1]; return v instanceof Uint8Array ? v : null; };
  const pbStr = (m, f) => { const b = pbBytes(m, f); return b ? td.decode(b) : ''; };

  function parseHeaders(raw) {
    const out = {};
    for (const line of String(raw ?? '').split(/\\r?\\n/)) {
      const i = line.indexOf(':');
      if (i > 0) out[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    }
    return out;
  }

  function decodeGrpcMsg(s) {
    if (!s) return '';
    try { return decodeURIComponent(s); } catch { return s; }
  }

  function cd2Error(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function cd2GrpcMessage(code, detail) {
    const d = short(detail);
    if (code === 16) return 'CloudDrive2 认证失败，请检查 API 令牌或账号密码';
    if (code === 7) {
      if (/invalid user plan/i.test(detail)) return 'CloudDrive2 当前会员计划不支持该操作';
      return d ? \`CloudDrive2 权限不足：\${d}\` : 'CloudDrive2 权限不足，请检查 API 令牌权限';
    }
    if (code === 5) return d ? \`CloudDrive2 路径不存在：\${d}\` : 'CloudDrive2 路径不存在，请检查保存目录';
    if (code === 3) return d ? \`CloudDrive2 参数无效：\${d}\` : 'CloudDrive2 参数无效';
    if (code === 4) return 'CloudDrive2 请求超时';
    if (code === 12) return 'CloudDrive2 版本过低或不支持该接口';
    if (code === 14) return 'CloudDrive2 服务暂不可用';
    return d ? \`CloudDrive2 错误：\${d}\` : \`CloudDrive2 gRPC 错误（\${code}）\`;
  }

  class Cd2GrpcError extends Error {
    constructor(code, detail) {
      super(cd2GrpcMessage(code, detail));
      this.grpcCode = code;
      this.detail = detail;
      this.stop = code === 16 || code === 7 || code === 5 || code === 12;
    }
  }

  async function grpcWebCall(base, method, bodyBytes = new Uint8Array(0), token = '') {
    const frame = new Uint8Array(5 + bodyBytes.length);
    new DataView(frame.buffer).setUint32(1, bodyBytes.length, false);
    frame.set(bodyBytes, 5);
    const headers = {
      'Content-Type': 'application/grpc-web-text',
      Accept: 'application/grpc-web-text',
      'X-Grpc-Web': '1',
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
    };
    const r = await http({
      method: 'POST',
      url: \`\${base}/clouddrive.CloudDriveFileSrv/\${method}\`,
      headers,
      data: bytesToB64(frame),
    }, cd2Net);
    if (r.status === 401) throw new Cd2GrpcError(16, '');
    if (r.status === 403) throw new Cd2GrpcError(7, '');
    if (r.status !== 200) throw new Error(\`CloudDrive2 返回 HTTP \${r.status}，请检查服务地址\`);
    const respHeaders = parseHeaders(r.headers);
    let grpcStatus = respHeaders['grpc-status'] !== undefined ? Number(respHeaders['grpc-status']) : undefined;
    let grpcMsg = decodeGrpcMsg(respHeaders['grpc-message'] ?? '');
    const ct = respHeaders['content-type'] ?? '';
    if (grpcStatus === undefined && ct && !/grpc-web/i.test(ct)) {
      throw new Error('CloudDrive2 返回非 gRPC 响应，请检查服务地址');
    }
    const raw = b64ToBytes(r.text);
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    let dataPayload = null;
    let off = 0;
    while (off + 5 <= raw.length) {
      const flag = raw[off];
      const len = view.getUint32(off + 1, false);
      off += 5;
      if (off + len > raw.length) throw new Error('CloudDrive2 响应帧不完整');
      const payload = raw.subarray(off, off + len);
      off += len;
      if (flag & 0x80) {
        const trailers = parseHeaders(td.decode(payload));
        if (trailers['grpc-status'] !== undefined) grpcStatus = Number(trailers['grpc-status']);
        if (trailers['grpc-message']) grpcMsg = decodeGrpcMsg(trailers['grpc-message']);
      } else {
        if (flag & 0x01) throw new Error('不支持压缩的 gRPC-Web 响应');
        dataPayload = payload;
      }
    }
    if (grpcStatus !== undefined && grpcStatus !== 0) throw new Cd2GrpcError(grpcStatus, grpcMsg);
    if (grpcStatus === undefined && dataPayload === null) {
      throw new Error('CloudDrive2 响应异常，请检查服务地址或反向代理配置');
    }
    return dataPayload ?? new Uint8Array(0);
  }

  function cleanCd2Token(raw) {
    const cleaned = cleanField(raw, 'API 令牌').trim().replace(/^Bearer\\s+/i, '');
    if (!cleaned) return '';
    if (/[\\u0000-\\u001f\\u007f\\s]/.test(cleaned)) throw cd2Error('API 令牌包含无效空白或控制字符', true);
    return cleaned;
  }

  function normalizeCd2Dir(raw, allowEmpty = false) {
    const cleaned = cleanField(raw, '保存目录').trim();
    if (!cleaned) {
      if (allowEmpty) return '';
      throw cd2Error('请先在下载设置填写 CloudDrive2 保存目录（如 /115/云下载）', true);
    }
    const collapsed = cleaned.replace(/\\/{2,}/g, '/');
    const withSlash = collapsed.startsWith('/') ? collapsed : \`/\${collapsed}\`;
    const normalized = withSlash.length > 1 ? withSlash.replace(/\\/+$/, '') || '/' : '/';
    if (normalized.split('/').some(seg => seg === '.' || seg === '..')) {
      throw cd2Error('CloudDrive2 保存目录不能包含 . 或 ..', true);
    }
    return normalized;
  }

  async function cd2Login(base, username, password, useCache = true) {
    const key = \`\${base}\\0\${username}\`;
    const cached = useCache ? cd2Cache.get(key) : null;
    if (cached && cached.password === password && (!cached.expMs || Date.now() < cached.expMs - 60000)) {
      return cached.token;
    }
    const resp = pbDecode(await grpcWebCall(base, 'GetToken', pbStrings([[1, username], [2, password]])));
    const ok = pbBool(resp, 1);
    const errText = pbStr(resp, 2);
    const token = pbStr(resp, 3);
    if (!ok || !token) {
      cd2Cache.delete(key);
      throw cd2Error(errText ? \`CloudDrive2 登录失败：\${short(errText)}\` : 'CloudDrive2 用户名或密码错误（启用 2FA 请改用 API 令牌）', true);
    }
    const expBytes = pbBytes(resp, 4);
    const expSecs = expBytes ? pbNum(pbDecode(expBytes), 1) : 0;
    cd2Cache.set(key, { password, token, expMs: expSecs > 0 ? expSecs * 1000 : 0 });
    return token;
  }

  async function cd2Auth(base, target, forceRefresh = false) {
    const apiToken = cleanCd2Token(target.token);
    if (apiToken) return { token: apiToken, mode: 'token' };
    const username = cleanField(target.username, '用户名').trim();
    const password = cleanField(target.password, '密码');
    if (!username || !password) throw cd2Error('请先填写 CloudDrive2 API 令牌，或填写用户名和密码', true);
    return { token: await cd2Login(base, username, password, !forceRefresh), mode: 'login' };
  }

  async function cd2Call(base, target, method, bodyBytes) {
    const auth = await cd2Auth(base, target, false);
    try {
      return await grpcWebCall(base, method, bodyBytes, auth.token);
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16 && auth.mode === 'login') {
        const refreshed = await cd2Auth(base, target, true);
        return grpcWebCall(base, method, bodyBytes, refreshed.token);
      }
      throw err;
    }
  }

  async function cd2CallWithBearer(base, target, method, bodyBytes, bearer = '') {
    return bearer ? grpcWebCall(base, method, bodyBytes, bearer) : cd2Call(base, target, method, bodyBytes);
  }

  async function cd2FindFile(base, target, path, bearer = '') {
    try {
      const file = pbDecode(await cd2CallWithBearer(base, target, 'FindFileByPath', pbStrings([[2, path]]), bearer));
      const id = pbStr(file, 1);
      const fullPath = pbStr(file, 3);
      if (!id && !fullPath) return { exists: false };
      return {
        exists: true,
        file,
        isDir: pbBool(file, 30) || pbNum(file, 5) === 0,
        canOfflineDownload: pbBool(file, 66),
      };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5) return { exists: false };
      throw err;
    }
  }

  async function cd2CreateFolder(base, target, parentPath, folderName, bearer = '') {
    try {
      const resp = pbDecode(await cd2CallWithBearer(
        base, target, 'CreateFolder', pbStrings([[1, parentPath], [2, folderName]]), bearer,
      ));
      const folderBytes = pbBytes(resp, 1);
      const resBytes = pbBytes(resp, 2);
      const res = resBytes ? pbDecode(resBytes) : null;
      const ok = res ? pbBool(res, 1) : Boolean(folderBytes);
      const errText = res ? pbStr(res, 2) : '';
      if (!ok && !CD2_EXISTS_RE.test(errText)) {
        const full = parentPath === '/' ? \`/\${folderName}\` : \`\${parentPath}/\${folderName}\`;
        throw cd2Error(errText ? \`CloudDrive2 创建目录失败：\${short(errText)}\` : \`CloudDrive2 创建目录失败：\${full}\`, true);
      }
      return folderBytes ? pbDecode(folderBytes) : null;
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 6) return null;
      if (err instanceof Cd2GrpcError && err.grpcCode === 7) {
        throw cd2Error('CloudDrive2 保存目录不存在且无权创建，请在 API 令牌开启「创建文件夹」权限', true);
      }
      throw err;
    }
  }

  async function inspectCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '' } = opts;
    const segments = dir.split('/').filter(Boolean);
    if (!segments.length) {
      const rootFile = await cd2FindFile(base, target, '/', bearer);
      return { exists: rootFile.exists, file: rootFile.file ?? null, existingDepth: 0, segments };
    }
    const found = await cd2FindFile(base, target, dir, bearer);
    if (found.exists) {
      if (!found.isDir) throw cd2Error(\`保存路径不是文件夹：\${dir}\`, true);
      return { exists: true, file: found.file, existingDepth: segments.length, segments };
    }
    if (segments.length === 1) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：\${dir}\`, true);
    }
    let existingDepth = 0;
    for (let i = segments.length - 1; i >= 1; i--) {
      const prefix = '/' + segments.slice(0, i).join('/');
      const parent = await cd2FindFile(base, target, prefix, bearer);
      if (parent.exists) {
        if (!parent.isDir) throw cd2Error(\`保存路径的上级不是文件夹：\${prefix}\`, true);
        existingDepth = i;
        break;
      }
    }
    if (!existingDepth) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：/\${segments[0]}\`, true);
    }
    return { exists: false, file: null, existingDepth, segments };
  }

  async function ensureCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '', canCreateFolder = true } = opts;
    const inspected = await inspectCd2Dir(base, target, dir, { bearer });
    if (inspected.exists || !inspected.segments.length) {
      return { created: false, file: inspected.file ?? null };
    }
    if (!canCreateFolder) {
      throw cd2Error(\`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`, true);
    }
    let lastFile = null;
    for (let j = inspected.existingDepth; j < inspected.segments.length; j++) {
      const parentPath = '/' + inspected.segments.slice(0, j).join('/');
      lastFile = await cd2CreateFolder(base, target, parentPath, inspected.segments[j], bearer);
    }
    return { created: true, file: lastFile };
  }

  async function uploadCd2Subtitle(base, target, dir, subtitle) {
    const filePath = dir === '/' ? \`/\${subtitle.name}\` : \`\${dir}/\${subtitle.name}\`;
    try {
      const existing = await cd2FindFile(base, target, filePath);
      if (existing.exists) return { existed: true };
    } catch (err) {
      if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
    }
    const bytes = await httpBytes(subtitle.url, '字幕下载网络异常');
    const cfResp = pbDecode(await cd2Call(base, target, 'CreateFile', pbStrings([[1, dir], [2, subtitle.name]])));
    const fileHandle = pbBigInt(cfResp, 1);
    let closed = false;
    try {
      for (let offset = 0; offset < bytes.length; offset += CD2_WRITE_CHUNK) {
        const end = Math.min(offset + CD2_WRITE_CHUNK, bytes.length);
        const chunk = bytes.subarray(offset, end);
        const isLast = end >= bytes.length;
        await cd2Call(base, target, 'WriteToFile', pbWriteFileReq(fileHandle, BigInt(offset), chunk, isLast, isLast));
        if (isLast) closed = true;
      }
    } finally {
      if (!closed) {
        try { await cd2Call(base, target, 'CloseFile', pbCloseFileReq(fileHandle, false)); } catch { }
      }
    }
    return { existed: false };
  }

  async function addCd2(urls, target, subtitle) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const dir = normalizeCd2Dir(target.dir, false);
    const dirKey = \`\${base}\\0\${dir}\`;
    let ensuredNow = false;
    if (!cd2EnsuredDirs.has(dirKey)) {
      try {
        await ensureCd2Dir(base, target, dir);
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
      } catch (err) {
        if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
      }
    }

    const sendOffline = () => cd2Call(base, target, 'AddOfflineFiles', pbStrings([[1, urls.join('\\n')], [2, dir]]));
    let resp;
    try {
      resp = pbDecode(await sendOffline());
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5 && !ensuredNow) {
        cd2EnsuredDirs.delete(dirKey);
        try {
          await ensureCd2Dir(base, target, dir);
        } catch (e2) {
          const segments = dir.split('/').filter(Boolean);
          if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
            await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
          } else {
            throw e2;
          }
        }
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
        resp = pbDecode(await sendOffline());
      } else {
        throw err;
      }
    }

    let ok = pbBool(resp, 1);
    let errText = pbStr(resp, 2);
    if (!ok && CD2_NOT_FOUND_RE.test(errText) && !ensuredNow) {
      cd2EnsuredDirs.delete(dirKey);
      try {
        await ensureCd2Dir(base, target, dir);
      } catch (e2) {
        const segments = dir.split('/').filter(Boolean);
        if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
          await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
        } else {
          throw e2;
        }
      }
      cd2EnsuredDirs.add(dirKey);
      resp = pbDecode(await sendOffline());
      ok = pbBool(resp, 1);
      errText = pbStr(resp, 2);
    }

    let res;
    if (ok) res = { ok: true, msg: \`\${urls.length} 个链接\` };
    else if (DUP_MSG_RE.test(errText)) res = { ok: true, existed: true, msg: short(errText) };
    else return { ok: false, msg: errText ? \`CloudDrive2 离线失败：\${short(errText)}\` : 'CloudDrive2 添加离线下载失败' };

    if (!subtitle) return res;
    try {
      const subRes = await uploadCd2Subtitle(base, target, dir, subtitle);
      return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
    } catch (err) {
      const subMsg = err instanceof Cd2GrpcError && err.grpcCode === 7
        ? 'API 令牌缺少创建文件/写入权限'
        : short(err.message);
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${subMsg}\` };
    }
  }

  async function resolveCd2Auth(base, target) {
    const apiToken = cleanCd2Token(target.token);
    let bearer = '';
    let canList = true;
    let canCreateFolder = true;
    let canCreateFile = true;
    let canWrite = true;
    let canRuntime = true;
    let tokenVerified = false;
    if (apiToken) {
      bearer = apiToken;
      try {
        const info = pbDecode(await grpcWebCall(base, 'GetApiTokenInfo', pbStrings([[1, apiToken]])));
        const permBytes = pbBytes(info, 3);
        if (pbStr(info, 1) || permBytes) {
          tokenVerified = true;
          if (permBytes) {
            const perms = pbDecode(permBytes);
            if (!pbBool(perms, 16)) return { err: { ok: false, msg: 'API 令牌未开启「添加离线下载」权限' } };
            canList = pbBool(perms, 1);
            canCreateFolder = pbBool(perms, 4);
            canCreateFile = pbBool(perms, 5);
            canWrite = pbBool(perms, 6);
            canRuntime = pbBool(perms, 22);
          }
        }
      } catch { /* session JWT or older server: verify via authorized call below */ }
    } else {
      const username = cleanField(target.username, '用户名').trim();
      const password = cleanField(target.password, '密码');
      if (!username || !password) return { err: { ok: false, msg: '请填写 API 令牌，或填写用户名和密码' } };
      bearer = await cd2Login(base, username, password, false);
      tokenVerified = true;
    }
    return { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified };
  }

  async function testCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    let { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified } = auth;

    let version = '';
    if (canRuntime || !tokenVerified) {
      try {
        const rt = pbDecode(await grpcWebCall(base, 'GetRuntimeInfo', new Uint8Array(0), bearer));
        tokenVerified = true;
        version = safeVersion(pbStr(rt, 2));
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
      }
    }

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '连接成功，但请先填写保存目录（如 /115/云下载）' };

    if (canList || !tokenVerified) {
      try {
        const inspected = await inspectCd2Dir(base, target, dir, { bearer });
        tokenVerified = true;
        if (!inspected.exists) {
          return {
            ok: false,
            missingDir: true,
            canCreate: canCreateFolder,
            msg: canCreateFolder
              ? \`保存目录不存在：\${dir}（点击「创建目录」后生效）\`
              : \`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`,
          };
        }
        let file = inspected.file;
        if (!file || !pbBool(file, 66)) {
          const check = await cd2FindFile(base, target, dir, bearer);
          if (check.exists) file = check.file;
        }
        if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
        cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
        else return { ok: false, msg: err.message };
      }
    }

    if (!tokenVerified) {
      try {
        await grpcWebCall(base, 'GetAccountStatus', new Uint8Array(0), bearer);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      }
    }

    const notes = [];
    if (target.downloadSubtitle && (!canCreateFile || !canWrite)) {
      notes.push('API 令牌缺少创建文件/写入权限，无法自动保存字幕');
    }
    const baseMsg = version ? \`CloudDrive2 \${version}\` : 'CloudDrive2 已连接';
    return { ok: true, msg: notes.length ? \`\${baseMsg}（\${notes.join('；')}）\` : baseMsg };
  }

  async function mkdirCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    const { bearer, canCreateFolder } = auth;

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '请先填写保存目录（如 /115/云下载）' };

    try {
      const ensured = await ensureCd2Dir(base, target, dir, { bearer, canCreateFolder });
      let file = ensured.file;
      if (!file || !pbBool(file, 66)) {
        const check = await cd2FindFile(base, target, dir, bearer);
        if (check.exists) file = check.file;
      }
      if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
      cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      return { ok: true, created: ensured.created, msg: ensured.created ? \`已创建保存目录：\${dir}\` : \`保存目录已存在：\${dir}\` };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      return { ok: false, msg: err.message };
    }
  }

  const pikpakNet = '网络异常，请检查 mypikpak.com 连通性（可能需要代理环境）';
  const PIKPAK_DUP_RE = /file_duplicated|task_duplicated|already exists|已存在|重复/i;
  const PIKPAK_CAPTCHA_RE = /captcha|verify|verification|人机|验证/i;
  const PIKPAK_AUTH_RE = /unauthenticated|invalid_token|token.*expired|unauthorized/i;
  const PIKPAK_QUOTA_RE = /space|quota|limit|vip|storage|容量|上限/i;
  const PIKPAK_NOT_FOUND_RE = /file_not_found|parent.*not.*found|not found|不存在/i;

  function pikpakError(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function normalizePikPakParentId(raw) {
    const cleaned = cleanField(raw, 'PikPak 保存目录 ID').trim();
    if (!cleaned) return '';
    const urlMatch = /(?:^|\\/)drive\\/(?:all|folder)\\/([A-Za-z0-9_-]{4,128})(?:[/?#]|$)/.exec(cleaned);
    const id = urlMatch ? urlMatch[1] : cleaned;
    if (!/^[A-Za-z0-9_-]{4,128}$/.test(id)) {
      throw pikpakError('PikPak 目录 ID 格式无效（请填文件夹链接末尾 ID，或留空使用默认目录）', true);
    }
    return id;
  }

  function readPikPakSession() {
    const s = GM_getValue(PIKPAK_SESSION_KEY, null);
    if (!s || typeof s !== 'object' || !s.accessToken) {
      throw pikpakError('未检测到 PikPak 登录态，请先在当前浏览器打开并登录 mypikpak.com（停留片刻或刷新一次）后再试', true);
    }
    return s;
  }

  async function refreshPikPakSession(session) {
    if (!session.refreshToken || !session.clientId) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const form = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: session.refreshToken,
      client_id: session.clientId,
    });
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(session.deviceId ? { 'X-Device-Id': session.deviceId } : {}),
    };
    const r = await http({ method: 'POST', url: \`\${PIKPAK_USER}/v1/auth/token\`, headers, data: form.toString() }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status !== 200 || !j?.access_token) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const next = {
      ...session,
      accessToken: j.access_token,
      refreshToken: typeof j.refresh_token === 'string' && j.refresh_token ? j.refresh_token : session.refreshToken,
      updatedAt: Date.now(),
    };
    GM_setValue(PIKPAK_SESSION_KEY, next);
    return next;
  }

  async function pikpakRequest(opts) {
    let session = readPikPakSession();
    const buildHeaders = s => ({
      Authorization: \`Bearer \${s.accessToken}\`,
      ...(s.deviceId ? { 'X-Device-Id': s.deviceId } : {}),
      ...(s.clientId ? { 'X-Client-Id': s.clientId } : {}),
      ...(s.captchaToken && (!s.captchaExpiresAt || s.captchaExpiresAt > Date.now() + 5000)
        ? { 'X-Captcha-Token': s.captchaToken } : {}),
      ...opts.headers,
    });
    let r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
      session = await refreshPikPakSession(session);
      r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
      j = null;
      try { j = JSON.parse(r.text); } catch { }
      if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
        throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
      }
    }
    return { status: r.status, json: j, text: r.text };
  }

  async function submitPikPakUrl(url, parentId, customName = '') {
    const payload = {
      kind: 'drive#file',
      upload_type: 'UPLOAD_TYPE_URL',
      url: { url },
      ...(parentId ? { parent_id: parentId } : { folder_type: 'DOWNLOAD' }),
      ...(customName ? { name: customName } : {}),
    };
    const { status, json: j } = await pikpakRequest({
      method: 'POST',
      url: \`\${PIKPAK_DRIVE}/drive/v1/files\`,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify(payload),
    });
    if (status >= 200 && status < 300) {
      if (j?.file_exists) return { ok: true, existed: true, msg: '文件已存在' };
      if (j?.task?.id || j?.file?.id || j?.upload_type === 'UPLOAD_TYPE_URL') {
        return { ok: true, msg: '1 个链接' };
      }
      return { ok: true, msg: '已提交离线任务' };
    }
    const errCode = String(j?.error || '');
    const errDesc = String(j?.error_description || j?.message || j?.error || '');
    const combined = \`\${errCode} \${errDesc}\`;
    if (PIKPAK_DUP_RE.test(combined)) {
      return { ok: true, existed: true, msg: short(errDesc) || '任务已存在' };
    }
    if (status === 412 || PIKPAK_CAPTCHA_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 需要验证，请打开 mypikpak.com 手动添加一次离线任务完成验证后再试' };
    }
    if (status === 404 || PIKPAK_NOT_FOUND_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 保存目录不存在，请检查目录 ID' };
    }
    if (PIKPAK_QUOTA_RE.test(combined)) {
      return { ok: false, stop: true, msg: \`PikPak 空间或任务受限：\${short(errDesc)}\` };
    }
    return { ok: false, msg: errDesc ? \`PikPak 离线失败：\${short(errDesc)}\` : \`PikPak 离线失败（HTTP \${status}）\` };
  }

  async function addPikPak(urls, target, subtitle) {
    const parentId = normalizePikPakParentId(target.dir);
    let ok = 0;
    let dup = 0;
    let error = '';
    let stop = false;
    for (const u of urls) {
      const r = await submitPikPakUrl(u, parentId);
      if (r.ok) {
        ok++;
        if (r.existed) dup++;
      } else {
        error = r.msg;
        if (r.stop) { stop = true; break; }
      }
    }
    let res;
    if (ok === urls.length) {
      if (dup === urls.length) res = { ok: true, existed: true, msg: '任务或文件已存在' };
      else if (dup > 0) res = { ok: true, msg: \`成功 \${ok - dup} 个，存量 \${dup} 个\` };
      else res = { ok: true, msg: \`\${ok} 个链接\` };
    } else if (ok > 0) {
      res = { ok: true, ...(stop ? { stop: true } : {}), msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    } else {
      return { ok: false, ...(stop ? { stop: true } : {}), msg: error || 'PikPak 添加离线失败' };
    }
    if (!subtitle) return res;
    try {
      const subRes = await submitPikPakUrl(subtitle.url, parentId, subtitle.name);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function testPikPak(target) {
    const parentId = normalizePikPakParentId(target.dir);
    const about = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/about\` });
    if (about.status < 200 || about.status >= 300) {
      const errDesc = String(about.json?.error_description || about.json?.message || about.json?.error || '');
      if (about.status === 412 || PIKPAK_CAPTCHA_RE.test(errDesc)) {
        return { ok: false, msg: 'PikPak 需要验证，请先打开 mypikpak.com 刷新或操作一次后再试' };
      }
      return { ok: false, msg: errDesc ? \`PikPak 验证失败：\${short(errDesc)}\` : \`PikPak 返回 HTTP \${about.status}\` };
    }
    if (!parentId) return { ok: true, msg: 'PikPak 已连接（默认离线目录）' };
    const folder = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/files/\${encodeURIComponent(parentId)}\` });
    if (folder.status < 200 || folder.status >= 300 || !folder.json?.id) {
      return { ok: false, msg: 'PikPak 保存目录不存在或无权访问，请检查目录 ID' };
    }
    if (folder.json.kind !== 'drive#folder' || folder.json.trashed) {
      return { ok: false, msg: '指定的 PikPak ID 不是有效文件夹' };
    }
    const folderName = short(folder.json.name || '');
    return { ok: true, msg: folderName ? \`PikPak 已连接（目录：\${folderName}）\` : 'PikPak 已连接（已验证目录）' };
  }

  const ADD = { 115: add115, pikpak: addPikPak, aria2: addAria2, qbit: addQbit, cd2: addCd2 };

  async function test(target) {
    if (target.type === 'pikpak') return testPikPak(target);
    if (target.type === 'aria2') return { ok: true, msg: \`aria2 \${safeVersion((await aria2(target, 'aria2.getVersion'))?.version) || '已连接'}\` };
    if (target.type === 'qbit') {
      const r = await qbit(target, { method: 'GET', path: '/api/v2/app/version' });
      if (r.status === 200) return { ok: true, msg: \`qBittorrent \${safeVersion(r.text) || '已连接'}\` };
      return { ok: false, msg: \`qBittorrent 返回 HTTP \${r.status}\` };
    }
    if (target.type === 'cd2') return testCd2(target);
    return { ok: false, msg: '该方式无需测试' };
  }

  function on(event, handle) {
    document.addEventListener(event, async e => {
      let req;
      try { req = JSON.parse(e.detail); } catch { return; }
      if (!req || typeof req !== 'object') return;
      let r;
      try { r = await handle(req); } catch (err) {
        r = {
          ok: false,
          msg: err.message,
          ...(err.stop ? { stop: true } : {}),
          ...(err.unknown ? { unknown: true } : {}),
        };
      }
      document.dispatchEvent(new CustomEvent('ltx115:result', { detail: JSON.stringify({ id: req.id, ...r }) }));
    });
  }

  on('ltx115:add', ({ urls, target, subtitle }) => {
    const add = Object.hasOwn(ADD, target?.type ?? 115) ? ADD[target?.type ?? 115] : null;
    return add ? add(checkLinks(urls), target ?? {}, checkSubtitle(subtitle)) : { ok: false, msg: '不支持的下载方式' };
  });
  on('ltx115:test', ({ target }) => test(target ?? {}));
  on('ltx115:mkdir', ({ target }) => {
    if (target?.type !== 'cd2') return { ok: false, msg: '该方式不支持远程创建目录' };
    return mkdirCd2(target ?? {});
  });
})();
`.split(`
`).some(e=>e.trim()===`// @match        ${a_}`)?i_.replace(`// ==/UserScript==`,`// @match        ${a_}\n// ==/UserScript==`):i_,s_=`https://115.com/?tab=offline&mode=wangpan`,c_=`https://mypikpak.com/drive/all`,l_=3e4,u_=400,d_=`ltx.download`,f_=2,p_=4,m_=5,h_=6,g_=7,__=document.documentElement,v_=[`mark`,`115`,`pikpak`,`aria2`,`qbit`,`cd2`],y_=[`115`,`pikpak`,`aria2`,`cd2`],b_=(e=G.method)=>y_.includes(e),x_={mark:`标记`,115:`115`,pikpak:`PikPak`,aria2:`aria2`,qbit:`qBittorrent`,cd2:`CloudDrive2`},S_=(e=G.method)=>e===`mark`?I(`dl.methodMark`):x_[e],C_={mark:0,115:1,pikpak:g_,aria2:f_,qbit:f_,cd2:p_},w_=()=>Number(__.dataset.ltx115)||0,T_=k(w_());new MutationObserver(()=>{T_.value=w_()}).observe(__,{attributes:!0,attributeFilter:[`data-ltx115`]});var E_={method:`115`,chosen:!1,dir115:``,pikpak:{dir:``},aria2:{rpc:`http://localhost:6800/jsonrpc`,secret:``,dir:``},qbit:{url:`http://localhost:8080`,username:`admin`,password:``,dir:``,category:``},cd2:{url:`http://localhost:19798`,token:``,username:``,password:``,dir:``}};function D_(e,t){return typeof e==`string`?e:t}function O_(){let e={};try{let t=JSON.parse(localStorage.getItem(d_)||`{}`);t&&typeof t==`object`&&!Array.isArray(t)&&(e=t)}catch{}let t=e.pikpak&&typeof e.pikpak==`object`?e.pikpak:{},n=e.aria2&&typeof e.aria2==`object`?e.aria2:{},r=e.qbit&&typeof e.qbit==`object`?e.qbit:{},i=e.cd2&&typeof e.cd2==`object`?e.cd2:{};return{...E_,chosen:typeof e.chosen==`boolean`?e.chosen:`method`in e,method:v_.includes(e.method)?e.method:E_.method,dir115:D_(e.dir115,E_.dir115),pikpak:{dir:D_(t.dir,E_.pikpak.dir)},aria2:{rpc:D_(n.rpc,E_.aria2.rpc),secret:D_(n.secret,E_.aria2.secret),dir:D_(n.dir,E_.aria2.dir)},qbit:{url:D_(r.url,E_.qbit.url),username:D_(r.username,E_.qbit.username),password:D_(r.password,E_.qbit.password),dir:D_(r.dir,E_.qbit.dir),category:D_(r.category,E_.qbit.category)},cd2:{url:D_(i.url,E_.cd2.url),token:D_(i.token,E_.cd2.token),username:D_(i.username,E_.cd2.username),password:D_(i.password,E_.cd2.password),dir:D_(i.dir,E_.cd2.dir)}}}var G=D(O_());A(G,e=>{try{localStorage.setItem(d_,JSON.stringify(e))}catch{}});function k_(){let e=O_();G.method=e.method,G.chosen=e.chosen,G.dir115=e.dir115,Object.assign(G.pikpak,e.pikpak),Object.assign(G.aria2,e.aria2),Object.assign(G.qbit,e.qbit),Object.assign(G.cd2,e.cd2)}function A_(e=G.method){let t=T_.value;return t<=0?`none`:t>=(e===`pikpak`?g_:e===`cd2`?h_:F.downloadSubtitle&&b_(e)?m_:Math.max(f_,C_[e]))?`ok`:`old`}var j_=M(()=>A_(G.method)),M_=M(()=>j_.value===`ok`),N_={none:`p115.scriptOff`,old:`dl.statusOld`,ok:`p115.scriptOn`},P_=(e=G.method)=>I(N_[A_(e)]),F_=M(()=>P_(G.method)),I_=M(()=>G.chosen||j_.value!==`none`),L_=M(()=>I_.value?G.method===`mark`?`mark`:T_.value>=C_[G.method]?`direct`:G.method===`115`||G.method===`pikpak`?`paste`:`blocked`:`choose`),R_=M(()=>I_.value?G.method===`mark`?I(`dl.statusMark`):F_.value:I(`dl.notChosen`));function z_(e){G.method=e,G.chosen=!0}var B_=k(!1),V_=e=>e===`pikpak`?{type:e,dir:G.pikpak.dir.trim()}:e===`aria2`?{type:e,...G.aria2}:e===`qbit`?{type:e,...G.qbit}:e===`cd2`?{type:e,...G.cd2,...F.downloadSubtitle?{downloadSubtitle:!0}:{}}:{type:e,dir:G.dir115.trim()},H_=/\.(?:mp4|mkv|avi|wmv|mov|m4v|ts|m2ts|flv|webm|rmvb|mpg|mpeg|iso)$/i,U_=/\.(srt|ass|ssa|vtt|sub)$/i,W_=/(?:^|[._-])(zh-cn|zh-tw|zh-hk|zh|chs|cht)(?=\.[a-z0-9]+$)/i,G_={"zh-cn":`zh-CN`,"zh-tw":`zh-TW`,"zh-hk":`zh-HK`,zh:`zh`,chs:`chs`,cht:`cht`};function K_(e,t){return e.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]+/g,`_`).replace(/^\.+/,``).replace(/[. ]+$/,``).trim()||t}function q_(e,t){if(t.startsWith(`ed2k://`)){let n=kd(t).trim().replace(H_,``);if(n)return K_(n,e)}else if(t.startsWith(`magnet:?`)){let n=kd(t).trim();if(n&&n!==t&&H_.test(n)){let t=n.replace(H_,``);if(t)return K_(t,e)}}return K_(e,`subtitle`)}function J_(e,t){if(!F.downloadSubtitle||!b_(G.method))return null;let n=Vd(e.subtitle);if(!n)return null;let r=``;try{r=new URL(n).pathname}catch{return null}let i=U_.exec(r);if(!i)return null;let a=`.${i[1].toLowerCase()}`,o=W_.exec(r),s=o?G_[o[1].toLowerCase()]??o[1]:``;return{url:n,name:`${q_(e.code,t).slice(0,180)}${s?`.${s}`:``}${a}`}}function Y_(e){return L_.value===`choose`?I(`dl.chooseFirst`):L_.value===`mark`?I(`dl.addTipMark`):I(`dl.addTip`,{name:S_(G.method)})}var K=sh(`ltx.added115`,`added`),X_=M(()=>{let e=new Set;for(let t of K){let n=t.trim().toUpperCase();n&&e.add(n)}return e});function Z_(e){let t=e.trim().toUpperCase();return!!(t&&X_.value.has(t))}function Q_(e){let t=e.trim().toUpperCase(),n=[];for(let r of[...K])(r===e||t&&r.trim().toUpperCase()===t)&&(K.delete(r),n.push(r));return n}var $_=D(new Set),ev=D(new Map),q=D(new Map),tv=e=>$_.has(e)?`pending`:Z_(e)?`done`:q.has(e)?`unknown`:ev.has(e)?`failed`:void 0,J=D({phase:`idle`,total:0,done:0,ok:0,existed:0,failed:[],unknown:[],skipped:0}),nv=M(()=>J.phase===`running`||J.phase===`stopping`),rv=/无法重复|任务已存在|重复(?:下载|添加)|请勿重复|无需重复|错误码\s*10008|already exists/i,iv=200,av=6e5,ov=new Map,sv=new Map,cv=0;function lv(e=Date.now()){for(let[t,n]of sv)n.expiresAt<=e&&sv.delete(t);for(;sv.size>=iv;){let e=sv.keys().next().value;if(e===void 0)break;sv.delete(e)}}document.addEventListener(`ltx115:result`,e=>{let t;try{let n=e.detail;if(typeof n!=`string`)return;t=JSON.parse(n)}catch{return}if(!t||typeof t!=`object`||Array.isArray(t))return;let n=t;if(typeof n.id!=`string`)return;let r={ok:!!n.ok,msg:typeof n.msg==`string`?n.msg:``,...typeof n.stop==`boolean`?{stop:n.stop}:{},...typeof n.existed==`boolean`?{existed:n.existed}:{},...typeof n.unknown==`boolean`?{unknown:n.unknown}:{},...typeof n.missingDir==`boolean`?{missingDir:n.missingDir}:{},...typeof n.canCreate==`boolean`?{canCreate:n.canCreate}:{},...typeof n.created==`boolean`?{created:n.created}:{}};if(ov.has(n.id)){let e=ov.get(n.id);ov.delete(n.id),e?.(r);return}let i=sv.get(n.id);i&&(sv.delete(n.id),i.expiresAt>Date.now()&&i.cb(r))});function uv(e,t,n){let r=`r${++cv}`;return new Promise(i=>{let a=setTimeout(()=>{ov.delete(r),n&&(lv(),sv.set(r,{cb:n,expiresAt:Date.now()+av})),i({ok:!1,unknown:!0,msg:I(`p115.noResponse`)})},l_);ov.set(r,e=>{clearTimeout(a),i(e)}),document.dispatchEvent(new CustomEvent(e,{detail:JSON.stringify({id:r,...t})}))})}function dv(e,t){let n=!!e.existed||(t===`115`||t===`pikpak`||t===`cd2`)&&rv.test(e.msg),r=e.ok||n,i=!r&&!!e.unknown;return{...e,ok:r,existed:n,unknown:i}}function fv(e){let t=J.unknown.findIndex(t=>t.code===e);return t<0?!1:(J.unknown.splice(t,1),!0)}function pv(e,t,n,r){if(!q.has(e))return;let i=dv(t,n);i.ok?(q.delete(e),ev.delete(e),K.add(e),Ch(e,`download`),fv(e)&&(J.ok++,i.existed&&J.existed++),B(I(`p115.lateAdded`,{code:e}),3500)):i.unknown||(q.delete(e),ev.set(e,i.msg),r&&Tm(r,[e]),fv(e)&&!J.failed.some(t=>t.code===e)&&J.failed.push({code:e,msg:i.msg}))}async function mv(e,t){$_.add(e.code);let n=G.method,r=Md(e.link,e.code),i=J_(e,r),a=await uv(`ltx115:add`,{urls:[r],target:V_(n),...i?{subtitle:i}:{}},r=>pv(e.code,r,n,t));$_.delete(e.code);let o=dv(a,n);return o.ok?(K.add(e.code),ev.delete(e.code),q.delete(e.code)):o.unknown?(q.set(e.code,o.msg),ev.delete(e.code)):(ev.set(e.code,o.msg),q.delete(e.code),t&&Tm(t,[e.code])),o}function hv(e){return e===`mark`?Promise.resolve({ok:!0,msg:I(`dl.statusMark`)}):T_.value<C_[e]?Promise.resolve({ok:!1,msg:I(`dl.needScript`,{name:S_(e)})}):uv(`ltx115:test`,{target:V_(e)})}function gv(){return T_.value<h_?Promise.resolve({ok:!1,msg:I(`dl.needScript`,{name:S_(`cd2`)})}):uv(`ltx115:mkdir`,{target:V_(`cd2`)})}function _v(){B(I(`dl.needScript`,{name:S_(G.method)}),5e3,{label:I(`dl.openSettings`),run:()=>{B_.value=!0}})}function vv(e){let t=[];for(let n of e)if(t.push(Md(n.link,n.code)),F.downloadSubtitle){let e=Vd(n.subtitle);e&&t.push(e)}return t}function yv(e,t,n,r,i=[],a){let o=G.method===`pikpak`,s=o?c_:s_;if(!r){let e=!1;if(t)try{window.prompt(I(`card.copyPrompt`),t),e=!0}catch{e=!1}if(!e)return B(I(`p115.copyFailed`),4e3),a?.(),!1}try{window.open(s,`_blank`,`noopener,noreferrer`)}catch{}if(r){let t=o?`dl.pikpakCopiedOne`:`p115.copiedOne`,r=o?`dl.pikpakCopiedMany`:`p115.copiedMany`;Th(e.length===1?I(t,{code:e[0].code,n}):I(r,{count:e.length,n}),i)}return!0}var bv=450,xv=250,Sv=``,Cv=0,wv,Tv=``,Ev=0,Dv,Ov=new Map;function kv(e){return e?(q.delete(e),ev.delete(e),fv(e)&&J.ok++,Pv(e)):!1}function Av(e){q.delete(e.code),fv(e.code),Fv(e)}function jv(e){if(!Z_(e))return!1;let t=Q_(e);ev.delete(e),q.delete(e);let n=Date.now();if(Ov.size>=32)for(let[e,t]of Ov)n-t>=xv&&Ov.delete(e);return Ov.set(e,n),B(I(`p115.unmarked`,{code:e}),3500,{label:I(`want.undo`),run:()=>{Ov.delete(e);for(let e of t)K.add(e)}}),!0}function Mv(e,t,n){if(L_.value===`mark`||!t||!F.askResourceOnDownload||$_.has(e)||Z_(e)||q.has(e))return!1;let r=Ov.get(e);return!(r!=null&&(Date.now()-r<xv||(n?.detail??0)>=3))}function Nv(e,t){if($_.has(e.code))return;if(Z_(e.code)){let n=Date.now();if(Sv===e.code&&(n-Cv<=bv||(t?.detail??0)>=2)){clearTimeout(wv),Sv=``,Cv=0,jv(e.code);return}Sv=e.code,Cv=n,clearTimeout(wv),wv=window.setTimeout(()=>{Sv===e.code&&(Sv=``,Cv=0,Z_(e.code)&&B(I(`card.addedDblClickHint`),2200))},460);return}if(q.has(e.code)){let n=Date.now();if(Tv===e.code&&(n-Ev<=bv||(t?.detail??0)>=2)){clearTimeout(Dv),Tv=``,Ev=0,Av(e);return}Tv=e.code,Ev=n,clearTimeout(Dv),Dv=window.setTimeout(()=>{Tv===e.code&&(Tv=``,Ev=0,q.has(e.code)&&B(I(`card.unknownHint`,{code:e.code}),5e3,{label:I(`want.markAdded`),run:()=>kv(e.code)}))},460);return}let n=Ov.get(e.code);if(n!=null){if(Date.now()-n<xv||(t?.detail??0)>=3)return;Ov.delete(e.code)}Fv(e)}function Pv(e){if(!e||Z_(e))return!1;K.add(e),ev.delete(e),q.delete(e);let t=F.removeWantedOnDownload&&H.has(e);t&&H.delete(e);let n=I(`dl.markedOne`,{code:e});return B(t?I(`p115.addedRemovedWant`,{msg:n}):n,t?4e3:2500,{label:I(`want.undo`),run:()=>{K.delete(e),t&&H.add(e)}}),!0}async function Fv(e){let t=L_.value;if(t===`mark`){Pv(e.code);return}if(t===`choose`){B_.value=!0;return}if(t===`blocked`){_v();return}let n=e.resourceId??e.linkId,r=F.removeWantedOnDownload?[e.code]:[];if(t===`paste`){let t=e.link||Sm(e.code,n);if(t){let n={code:e.code,link:t,subtitle:e.subtitle},i=vv([n]),a=i.join(`
`),o=await Qh(a);yv([n],a,i.length,o,r)&&Ch(e.code,`download`);return}let i=null,a,o=0,s=await $h(async()=>{let t=await Em(e.code,n);if(!t)return null;i={code:e.code,link:t.link,subtitle:e.subtitle},a=t.releaseToken;let r=vv([i]);return o=r.length,r.length?r.join(`
`):null});if(!i)return;yv([i],s.text??``,o,s.copied,r,()=>{a&&Tm(a,[e.code])})&&Ch(e.code,`download`);return}let i=e.link||``,a;if(!i){let t=await Em(e.code,n);if(!t)return;i=t.link,a=t.releaseToken}let o=await mv({code:e.code,link:i,subtitle:e.subtitle},a);if(o.ok&&Ch(e.code,`download`),o.unknown){B(I(`p115.addUnknown`,{code:e.code,msg:o.msg}),6e3,{label:I(`want.markAdded`),run:()=>kv(e.code)});return}let s=o.ok&&F.removeWantedOnDownload&&H.has(e.code);s&&H.delete(e.code);let c=I(o.existed?`p115.existed`:o.ok?`p115.added`:`p115.addFailed`,{code:e.code,msg:o.msg});B(s?I(`p115.addedRemovedWant`,{msg:c}):c,s?4e3:o.ok?o.existed?3500:2500:5e3,s?{label:I(`want.undo`),run:()=>H.add(e.code)}:null)}var Iv,Lv=null;function Rv(e){return new Promise(t=>{let n=()=>{Iv!==void 0&&(clearTimeout(Iv),Iv=void 0),Lv===n&&(Lv=null),t()};Lv=n,Iv=window.setTimeout(n,e)})}async function zv(e,t){if(nv.value||L_.value!==`paste`)return!1;let n=[],r=[],i=[],a,o=0,s=!1,c=await $h(async()=>{let c=await e();if(!c)return s=!0,null;let l=new Set,u=[];for(let e of c){let t=e.code.trim().toUpperCase();t&&!l.has(t)&&(!(e.link||e.hasLink)||Z_(e.code)||$_.has(e.code)||(l.add(t),u.push(e)))}if(!u.length)return null;t?.(u),r=F.removeWantedOnDownload?u.map(e=>e.code):[];let d=u.filter(e=>!e.link&&!Sm(e.code,e.resourceId??e.linkId)).map(e=>{let t=e.resourceId??e.linkId;return t?{code:e.code,resourceId:t}:{code:e.code}}),f=new Map;if(d.length)try{let e=await Cm(d);f=e.links,i=e.newlyClaimed,a=e.releaseToken}catch{return s=!0,null}n=[];for(let e of u){if(Z_(e.code))continue;let t=e.resourceId??e.linkId,r=e.code.trim().toUpperCase(),i=e.link||Sm(e.code,t)||f.get(`${r}\0${t??``}`)||f.get(`${r}\0`);i&&n.push({code:e.code,link:i,subtitle:e.subtitle})}if(!n.length)return null;let p=vv(n);return o=p.length,p.length?p.join(`
`):null});return s?!1:n.length?yv(n,c.text??``,o,c.copied,r,()=>{a&&i.length&&Tm(a,i)}):(B(I(`p115.allDone`)),!1)}async function Bv(e,t){let n=new Set,r=[];for(let t of e){let e=t.code.trim().toUpperCase();e&&!n.has(e)&&(!(t.link||t.hasLink)||Z_(t.code)||$_.has(t.code)||(n.add(e),r.push(t)))}if(nv.value)return;if(!r.length)return B(I(`p115.allDone`));let i=t??(F.removeWantedOnDownload?r.map(e=>e.code):[]),a=L_.value;if(a===`mark`){Uv(r.map(e=>e.code),i);return}if(a===`choose`){B_.value=!0;return}if(a===`blocked`){_v();return}if(a!==`direct`){if(r.every(e=>!!(e.link||Sm(e.code,e.resourceId??e.linkId)))){let e=[];for(let t of r){if(Z_(t.code))continue;let n=t.link||Sm(t.code,t.resourceId??t.linkId)||``;n&&e.push({code:t.code,link:n,subtitle:t.subtitle})}if(!e.length)return B(I(`p115.allDone`));let t=vv(e),n=t.join(`
`),a=await Qh(n);yv(e,n,t.length,a,i);return}let e=[],t=[],n,a=0,o=!1,s=await $h(async()=>{let i=r.filter(e=>!e.link&&!Sm(e.code,e.resourceId??e.linkId)&&!Z_(e.code)).map(e=>{let t=e.resourceId??e.linkId;return t?{code:e.code,resourceId:t}:{code:e.code}}),s=new Map;if(i.length)try{let e=await Cm(i);s=e.links,t=e.newlyClaimed,n=e.releaseToken}catch{return o=!0,null}e=[];for(let t of r){if(Z_(t.code))continue;let n=t.resourceId??t.linkId,r=t.code.trim().toUpperCase(),i=t.link||Sm(t.code,n)||s.get(`${r}\0${n??``}`)||s.get(`${r}\0`);i&&e.push({code:t.code,link:i,subtitle:t.subtitle})}if(!e.length)return null;let c=vv(e);return a=c.length,c.length?c.join(`
`):null});if(o)return;if(!e.length)return B(I(`p115.allDone`));yv(e,s.text??``,a,s.copied,i,()=>{n&&t.length&&Tm(n,t)});return}Object.assign(J,{phase:`running`,total:r.length,done:0,ok:0,existed:0,failed:[],unknown:[],skipped:0});let o=()=>J.phase===`stopping`;try{for(let e of r){if(o())break;if(Z_(e.code)||$_.has(e.code))continue;if(J.done){if(await Rv(u_),o())break;if(Z_(e.code)||$_.has(e.code))continue}let t=e.resourceId??e.linkId,n=e.link||``,r;if(!n)try{let i=await Cm([t?{code:e.code,resourceId:t}:{code:e.code}]),a=e.code.trim().toUpperCase();n=i.links.get(`${a}\0${t??``}`)??i.links.get(`${a}\0`)??``,i.newlyClaimed.includes(a)&&(r=i.releaseToken)}catch(t){if(t instanceof bm&&t.reason===`dailyQuotaExceeded`)break;J.done++,J.failed.push({code:e.code,msg:t instanceof Error?t.message:I(`submit.errOffline`)});continue}if(!n){J.done++,J.failed.push({code:e.code,msg:I(`feedback.errGone`)});continue}let i=await mv({code:e.code,link:n,subtitle:e.subtitle},r);if(J.done++,i.ok)J.ok++,i.existed&&J.existed++;else if(i.unknown)J.unknown.push({code:e.code,msg:i.msg});else if(J.failed.push({code:e.code,msg:i.msg}),i.stop||i.msg.includes(`验证账号`))break}}finally{Lv?.(),J.skipped=J.total-J.done,J.phase=`done`,wh(i.filter(e=>Z_(e)))}}function Vv(){J.phase===`running`&&(J.phase=`stopping`,Lv?.())}function Hv(){J.phase===`done`&&(J.phase=`idle`)}function Uv(e,t){let n=[...new Set(e)].filter(e=>e&&!Z_(e)),r=t??(F.removeWantedOnDownload?e:[]),i=[...new Set(r)].filter(e=>H.has(e));for(let e of n)K.add(e),ev.delete(e),q.delete(e),fv(e);for(let e of i)H.delete(e);return!n.length&&!i.length?(B(I(`batch.markDone`)),0):(B(i.length?I(`batch.markedCleared`,{n:n.length,cleared:i.length}):I(`batch.marked`,{n:n.length}),6e3,{label:I(`want.undo`),run:()=>{for(let e of n)K.delete(e);for(let e of i)H.add(e)}}),n.length)}function Wv(e){let t=[],n=new Set,r=0;for(let i of e){let e=i.trim().toUpperCase();if(!e||n.has(e)||(n.add(e),!Z_(i)))continue;let a=Q_(i);a.length&&(r++,t.push(...a),ev.delete(i),q.delete(i),fv(i))}return r?(B(I(`batch.unmarked`,{n:r}),6e3,{label:I(`want.undo`),run:()=>{for(let e of t)K.add(e)}}),r):(B(I(`batch.unmarkNone`)),0)}function Gv(){if(o_===`// ==UserScript==
// @name         LTX 破解资源库 · 一键下载
// @namespace    ltx-115
// @version      2.8
// @description  在 Jasna-LTX 资源库将下载任务直接提交到 115 云下载、PikPak、aria2、qBittorrent 或 CloudDrive2（可在「下载设置」配置）
// @match        https://ltxlib.dpdns.org/*
// @match        https://mypikpak.com/*
// @match        https://*.mypikpak.com/*
// @match        https://mypikpak.net/*
// @match        https://*.mypikpak.net/*
// @run-at       document-end
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      115.com
// @connect      mypikpak.com
// @connect      api-drive.mypikpak.com
// @connect      user.mypikpak.com
// @connect      mypikpak.net
// @connect      api-drive.mypikpak.net
// @connect      user.mypikpak.net
// @connect      localhost
// @connect      127.0.0.1
// @connect      *
// ==/UserScript==

(function () {
  'use strict';

  const API = 'https://clouddownload.115.com/web/';
  const PIKPAK_DRIVE = 'https://api-drive.mypikpak.com';
  const PIKPAK_USER = 'https://user.mypikpak.com';
  const PIKPAK_SESSION_KEY = 'pikpakSession';
  const TIMEOUT = 20000;
  const te = new TextEncoder();
  const td = new TextDecoder();

  function capturePikPakSessionFromStorage() {
    try {
      let cred = null;
      let clientId = '';
      let captchaToken = '';
      let captchaExpiresAt = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith('credentials_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            if (parsed && typeof parsed.access_token === 'string' && parsed.access_token) {
              cred = parsed;
              clientId = k.slice('credentials_'.length);
            }
          } catch { }
        } else if (k.startsWith('captcha_')) {
          try {
            const parsed = JSON.parse(localStorage.getItem(k) || 'null');
            const tok = typeof parsed === 'string' ? parsed : parsed?.captcha_token;
            const exp = Number(parsed?.expires_in || parsed?.expires_at || 0);
            if (typeof tok === 'string' && tok) {
              const expMs = exp > 1e12 ? exp : exp > 1e9 ? exp * 1000 : 0;
              if (!expMs || expMs > Date.now() + 5000) {
                captchaToken = tok;
                captchaExpiresAt = expMs;
              }
            }
          } catch { }
        }
      }
      if (!cred) return;
      const deviceId = String(localStorage.getItem('deviceid') || '').replace(/^"+|"+$/g, '').trim();
      const prev = GM_getValue(PIKPAK_SESSION_KEY, null);
      const keepPrevCaptcha = prev?.captchaToken && (!prev.captchaExpiresAt || prev.captchaExpiresAt > Date.now() + 5000);
      const next = {
        accessToken: cred.access_token,
        refreshToken: typeof cred.refresh_token === 'string' ? cred.refresh_token : (prev?.refreshToken || ''),
        clientId: clientId || prev?.clientId || '',
        deviceId: deviceId || prev?.deviceId || '',
        captchaToken: captchaToken || (keepPrevCaptcha ? prev.captchaToken : ''),
        captchaExpiresAt: captchaToken ? captchaExpiresAt : (keepPrevCaptcha ? (prev.captchaExpiresAt || 0) : 0),
        updatedAt: Date.now(),
      };
      if (!prev || prev.accessToken !== next.accessToken || prev.refreshToken !== next.refreshToken
        || prev.clientId !== next.clientId || prev.deviceId !== next.deviceId
        || prev.captchaToken !== next.captchaToken) {
        GM_setValue(PIKPAK_SESSION_KEY, next);
      }
    } catch { }
  }

  if (
    location.hostname === 'mypikpak.com' || location.hostname.endsWith('.mypikpak.com')
    || location.hostname === 'mypikpak.net' || location.hostname.endsWith('.mypikpak.net')
  ) {
    capturePikPakSessionFromStorage();
    window.addEventListener('storage', capturePikPakSessionFromStorage);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) capturePikPakSessionFromStorage();
    });
    setInterval(capturePikPakSessionFromStorage, 5000);
    return;
  }

  if (!document.querySelector('meta[name="ltx-app"]')) return;
  document.documentElement.dataset.ltx115 = '7';

  const http = (opts, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(opts.url).origin; } catch { }
    GM_xmlhttpRequest({
      timeout: TIMEOUT,
      redirect: 'error',
      ...opts,
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('目标服务发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('目标服务返回了无效重定向地址')); }
        }
        resolve({ status: r.status, text: r.responseText ?? '', headers: r.responseHeaders ?? '' });
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => {
        const err = new Error('请求超时，请到下载工具确认任务状态');
        err.unknown = true;
        reject(err);
      },
    });
  });

  const MAX_SUBTITLE_BYTES = 10 * 1024 * 1024;
  const httpBytes = (url, netMsg) => new Promise((resolve, reject) => {
    let expectedOrigin = '';
    try { expectedOrigin = new URL(url).origin; } catch { }
    GM_xmlhttpRequest({
      method: 'GET',
      url,
      timeout: TIMEOUT,
      redirect: 'error',
      responseType: 'arraybuffer',
      onload: r => {
        if (expectedOrigin && r.finalUrl) {
          try {
            if (new URL(r.finalUrl).origin !== expectedOrigin) {
              return reject(new Error('字幕地址发生了跨源重定向，已拦截'));
            }
          } catch { return reject(new Error('字幕地址返回了无效重定向')); }
        }
        if (r.status !== 200) return reject(new Error(\`字幕下载失败（HTTP \${r.status}）\`));
        const buf = r.response instanceof ArrayBuffer ? new Uint8Array(r.response) : te.encode(r.responseText ?? '');
        if (!buf.length) return reject(new Error('字幕文件为空'));
        if (buf.length > MAX_SUBTITLE_BYTES) return reject(new Error('字幕文件过大'));
        const head = td.decode(buf.subarray(0, 256)).trimStart().toLowerCase();
        if (head.startsWith('<!doctype html') || head.startsWith('<html')) {
          return reject(new Error('字幕地址返回了网页而非字幕文件'));
        }
        resolve(buf);
      },
      onerror: () => reject(new Error(netMsg)),
      ontimeout: () => reject(new Error('字幕下载超时')),
    });
  });

  const LINK = /^(?:ed2k:\\/\\/\\|file\\|[^|\\r\\n]+\\|\\d+\\|[0-9a-f]{32}\\|(?:h=[a-z2-7]{32}\\|)?(?:s=[^\\s|]+\\|)?\\/?|magnet:\\?[^\\s\\u0000-\\u001f\\u007f]+)$/i;
  function checkLinks(urls) {
    if (!Array.isArray(urls) || !urls.length || urls.length > 500 || !urls.every(u => typeof u === 'string' && !/[\\u0000-\\u001f\\u007f]/.test(u) && LINK.test(u))) {
      throw new Error('仅支持 ed2k 或磁力链接');
    }
    return urls;
  }

  const SUB_EXT_RE = /\\.(?:srt|ass|ssa|vtt|sub)$/i;
  const isLoopback = host => host === 'localhost' || host === '[::1]' || /^127\\.\\d+\\.\\d+\\.\\d+$/.test(host);
  function isPrivateHost(host) {
    const h = String(host ?? '').toLowerCase();
    if (isLoopback(h) || h === '0.0.0.0' || h.endsWith('.local') || h.endsWith('.internal')) return true;
    if (/^10\\.\\d+\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^192\\.168\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^169\\.254\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^172\\.(1[6-9]|2\\d|3[01])\\.\\d+\\.\\d+$/.test(h)) return true;
    if (/^\\[(?:fc|fd|fe[89ab])[0-9a-f:]*\\]$/i.test(h)) return true;
    return false;
  }

  function checkSubtitle(sub) {
    if (!sub || typeof sub !== 'object') return null;
    const rawUrl = String(sub.url ?? '').trim();
    if (!rawUrl || /[\\u0000-\\u001f\\u007f]/.test(rawUrl)) return null;
    let u;
    try { u = new URL(rawUrl); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || isPrivateHost(u.hostname)) return null;
    if (!SUB_EXT_RE.test(u.pathname)) return null;
    const rawName = String(sub.name ?? '').trim();
    const cleanName = rawName.replace(/[\\\\/:*?"<>|\\u0000-\\u001f\\u007f]+/g, '_').replace(/^\\.+/, '').slice(0, 200);
    if (!cleanName || cleanName === '.' || cleanName === '..' || !SUB_EXT_RE.test(cleanName)) return null;
    return { url: u.href, name: cleanName };
  }
  const ALLOWED = 'allowedHosts';
  function allowHost(u, name) {
    if (isLoopback(u.hostname)) return;
    const allowed = GM_getValue(ALLOWED, []);
    if (allowed.includes(u.origin) || (u.protocol === 'https:' && allowed.includes(u.host))) return;
    const ok = window.confirm(\`确认将下载任务发送至 \${u.origin}（\${name}）？\\n\\n仅当该服务由你控制时点击「确定」。\`);
    if (!ok) throw new Error(\`用户未授权连接 \${u.origin}\`);
    GM_setValue(ALLOWED, [...allowed, u.origin]);
  }

  function checkUrl(url, name) {
    const raw = String(url ?? '').trim();
    if (!raw || /[\\u0000-\\u001f\\u007f]/.test(raw)) throw new Error(\`\${name} 地址格式无效\`);
    let u;
    try { u = new URL(raw); } catch { throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`); }
    if (!/^https?:$/.test(u.protocol)) throw new Error(\`\${name} 地址需以 http:// 或 https:// 开头\`);
    if (u.username || u.password || /[?#]/.test(raw)) throw new Error(\`\${name} 地址不能含账号密码、? 或 #\`);
    allowHost(u, name);
    return (u.origin + u.pathname).replace(/\\/+$/, '');
  }

  const safeVersion = v => {
    const s = String(v ?? '').trim();
    return /^v?\\d[\\w.+-]{0,30}$/.test(s) ? s : '';
  };
  const short = s => String(s ?? '').replace(/\\s+/g, ' ').slice(0, 80);

  const DUP_MSG_RE = /无法重复|任务已存在|重复(?:下载|添加)|请勿重复|无需重复|already exists/i;
  const isDup115 = j => {
    const code = Number(j?.errcode ?? j?.errno ?? j?.code);
    if (code === 10008) return true;
    const msg = String(j?.error_msg || j?.error || j?.msg || '');
    return DUP_MSG_RE.test(msg);
  };

  const errMsg = j => {
    const code = j.errcode ?? j.errno ?? j.code;
    const msg = j.error_msg || j.error || j.msg || \`错误码 \${code}\`;
    return code === 911 ? \`\${msg}（请先登录 115.com，或前往 115 云下载手动添加一次任务完成验证）\` : msg;
  };

  async function submit115(urls, target) {
    const form = new URLSearchParams({ ac: 'add_task_urls' });
    urls.forEach((u, i) => form.set(\`url[\${i}]\`, u));
    if (target?.dir) form.set('wp_path_id', target.dir);
    const r = await http({
      method: 'POST',
      url: API,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      data: form.toString(),
    }, '网络异常，请检查 115.com 连通性');
    let j;
    try { j = JSON.parse(r.text); }
    catch { return { ok: false, stop: true, msg: \`HTTP \${r.status}，可能未登录 115\` }; }
    if (!j.state) {
      if (isDup115(j)) return { ok: true, existed: true, msg: errMsg(j) };
      return { ok: false, stop: (j.errcode ?? j.errno ?? j.code) === 911, msg: errMsg(j) };
    }
    const results = Array.isArray(j.result) ? j.result : [];
    const failed = results.filter(x => !x.state);
    const dup = failed.filter(isDup115);
    const realFailed = failed.filter(x => !isDup115(x));
    const addedOk = results.length - failed.length;
    if (!results.length || !realFailed.length) {
      if (dup.length && !addedOk) return { ok: true, existed: true, msg: errMsg(dup[0]) };
      if (dup.length) return { ok: true, msg: \`成功 \${addedOk} 个，存量 \${dup.length} 个\` };
      return { ok: true, msg: \`\${urls.length} 个链接\` };
    }
    const ok = addedOk + dup.length;
    const parts = [\`成功 \${addedOk} 个\`];
    if (dup.length) parts.push(\`存量 \${dup.length} 个\`);
    parts.push(\`失败 \${realFailed.length} 个：\${errMsg(realFailed[0])}\`);
    return { ok: ok > 0, msg: parts.join('，') };
  }

  async function add115(urls, target, subtitle) {
    const res = await submit115(urls, target);
    if (!res.ok || !subtitle) return res;
    try {
      const subRes = await submit115([subtitle.url], target);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function aria2(target, method, params = []) {
    const url = checkUrl(target.rpc, 'aria2 RPC');
    const token = target.secret ? [\`token:\${target.secret}\`] : [];
    const r = await http({
      method: 'POST',
      url,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ jsonrpc: '2.0', id: 'ltx', method, params: [...token, ...params] }),
    }, '无法连接 aria2：请检查 RPC 地址、运行状态及 --enable-rpc');
    let j;
    try { j = JSON.parse(r.text); } catch { throw new Error(\`aria2 返回 HTTP \${r.status}，请检查 RPC 地址\`); }
    if (j.error) throw new Error(j.error.message === 'Unauthorized' ? 'aria2 密钥错误' : \`aria2 错误：\${short(j.error.message)}\`);
    return j.result;
  }

  async function addAria2(urls, target, subtitle) {
    const dir = cleanField(target.dir, '下载目录');
    const options = dir ? { dir } : {};
    let ok = 0, error = '';
    for (const u of urls) {
      try { await aria2(target, 'aria2.addUri', [[u], options]); ok++; }
      catch (e) { error = e.message; }
    }
    const res = ok === urls.length
      ? { ok: true, msg: \`\${ok} 个链接\` }
      : { ok: ok > 0, msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    if (!res.ok || !subtitle) return res;
    try {
      await aria2(target, 'aria2.addUri', [[subtitle.url], { ...options, out: subtitle.name }]);
      return { ...res, msg: \`\${res.msg} · 已含字幕\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  const qbitHeaders = base => ({ Referer: \`\${base}/\`, Origin: base });
  const qbitNet = '无法连接 qBittorrent：请检查 Web UI 地址、运行状态及是否开启 Web UI';

  async function qbitLogin(target, base) {
    const r = await http({
      method: 'POST',
      url: \`\${base}/api/v2/auth/login\`,
      headers: { ...qbitHeaders(base), 'Content-Type': 'application/x-www-form-urlencoded' },
      data: new URLSearchParams({ username: target.username ?? '', password: target.password ?? '' }).toString(),
    }, qbitNet);
    if (r.status === 403) throw new Error('qBittorrent 登录失败过多，IP 已被临时封禁');
    if (r.status !== 200 || r.text.trim() === 'Fails.') throw new Error('qBittorrent 用户名或密码错误');
  }

  async function qbit(target, opts) {
    const base = checkUrl(target.url, 'qBittorrent Web UI');
    const send = () => http({ ...opts, url: base + opts.path, headers: { ...qbitHeaders(base), ...opts.headers } }, qbitNet);
    const r = await send();
    if (r.status !== 403) return r;
    await qbitLogin(target, base);
    return send();
  }

  function randomBoundary() {
    const buf = new Uint8Array(12);
    crypto.getRandomValues(buf);
    return '----ltx' + Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
  }

  function cleanField(value, name) {
    if (value == null || value === '') return '';
    if (typeof value !== 'string' || /[\\r\\n\\u0000]/.test(value)) {
      throw new Error(\`\${name} 包含无效控制字符\`);
    }
    return value;
  }

  async function addQbit(urls, target) {
    const boundary = randomBoundary();
    const fields = {
      urls: urls.join('\\n'),
      savepath: cleanField(target.dir, '保存目录'),
      category: cleanField(target.category, '分类'),
    };
    const data = Object.entries(fields).filter(([, v]) => v)
      .map(([k, v]) => \`--\${boundary}\\r\\nContent-Disposition: form-data; name="\${k}"\\r\\n\\r\\n\${v}\\r\\n\`).join('') + \`--\${boundary}--\\r\\n\`;
    const r = await qbit(target, {
      method: 'POST',
      path: '/api/v2/torrents/add',
      headers: { 'Content-Type': \`multipart/form-data; boundary=\${boundary}\` },
      data,
    });
    if (r.status === 200 && r.text.trim() !== 'Fails.') return { ok: true, msg: \`\${urls.length} 个链接\` };
    return { ok: false, msg: \`qBittorrent 添加失败（HTTP \${r.status}）\` };
  }

  const cd2Net = '无法连接 CloudDrive2：请检查服务地址、运行状态及跨域授权';
  const cd2Cache = new Map();
  const cd2EnsuredDirs = new Set();
  const CD2_WRITE_CHUNK = 512 * 1024;
  const CD2_NOT_FOUND_RE = /not found|no such|does not exist|不存在/i;
  const CD2_EXISTS_RE = /already exists|已存在/i;

  function bytesToB64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(bin);
  }

  function b64ToBytes(text) {
    const compact = String(text ?? '').replace(/\\s+/g, '');
    if (!compact) return new Uint8Array(0);
    const chunks = compact.match(/[A-Za-z0-9+/]+={0,2}/g);
    if (!chunks || chunks.join('') !== compact) throw new Error('CloudDrive2 响应格式无效');
    const parts = chunks.map(c => {
      const bin = atob(c);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return u8;
    });
    if (parts.length === 1) return parts[0];
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let off = 0;
    for (const p of parts) { out.set(p, off); off += p.length; }
    return out;
  }

  function pbVarint(n, out) {
    let v = n >>> 0;
    while (v >= 0x80) { out.push((v & 0x7f) | 0x80); v >>>= 7; }
    out.push(v);
  }

  function pbVarint64(n, out) {
    let v = BigInt.asUintN(64, BigInt(n));
    while (v >= 0x80n) { out.push(Number((v & 0x7fn) | 0x80n)); v >>= 7n; }
    out.push(Number(v));
  }

  function pbWriteFileReq(fileHandle, startPos, chunk, closeFile, uploadImmediately) {
    const head = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, head); pbVarint64(fileHandle, head); }
    if (startPos !== 0n) { pbVarint((2 << 3) | 0, head); pbVarint64(startPos, head); }
    if (chunk.length > 0) {
      pbVarint((3 << 3) | 0, head); pbVarint64(chunk.length, head);
      pbVarint((4 << 3) | 2, head); pbVarint(chunk.length, head);
    }
    const tail = [];
    if (closeFile) { pbVarint((5 << 3) | 0, tail); tail.push(1); }
    if (uploadImmediately) { pbVarint((6 << 3) | 0, tail); tail.push(1); }
    const out = new Uint8Array(head.length + chunk.length + tail.length);
    out.set(head, 0);
    out.set(chunk, head.length);
    out.set(tail, head.length + chunk.length);
    return out;
  }

  function pbCloseFileReq(fileHandle, uploadImmediately = false) {
    const out = [];
    if (fileHandle !== 0n) { pbVarint((1 << 3) | 0, out); pbVarint64(fileHandle, out); }
    if (uploadImmediately) { pbVarint((2 << 3) | 0, out); out.push(1); }
    return new Uint8Array(out);
  }

  function pbStrings(entries) {
    const out = [];
    for (const [field, value] of entries) {
      if (!value) continue;
      const b = te.encode(String(value));
      pbVarint((field << 3) | 2, out);
      pbVarint(b.length, out);
      for (let i = 0; i < b.length; i++) out.push(b[i]);
    }
    return new Uint8Array(out);
  }

  function pbReadVarint(buf, pos) {
    let val = 0n, shift = 0n;
    while (pos < buf.length && shift <= 63n) {
      const b = buf[pos++];
      val |= BigInt(b & 0x7f) << shift;
      if (!(b & 0x80)) return [val, pos];
      shift += 7n;
    }
    throw new Error('CloudDrive2 响应解析失败');
  }

  function pbDecode(buf) {
    const fields = new Map();
    const push = (k, v) => { const a = fields.get(k); if (a) a.push(v); else fields.set(k, [v]); };
    let pos = 0;
    while (pos < buf.length) {
      const [tag, p1] = pbReadVarint(buf, pos);
      pos = p1;
      const field = Number(tag >> 3n);
      const wire = Number(tag & 7n);
      if (wire === 0) {
        const [v, p2] = pbReadVarint(buf, pos);
        pos = p2;
        push(field, v);
      } else if (wire === 1) {
        if (pos + 8 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 8;
      } else if (wire === 2) {
        const [lenBig, p2] = pbReadVarint(buf, pos);
        const len = Number(lenBig);
        if (len < 0 || p2 + len > buf.length) throw new Error('CloudDrive2 响应解析失败');
        push(field, buf.subarray(p2, p2 + len));
        pos = p2 + len;
      } else if (wire === 5) {
        if (pos + 4 > buf.length) throw new Error('CloudDrive2 响应解析失败');
        pos += 4;
      } else {
        throw new Error('CloudDrive2 响应解析失败');
      }
    }
    return fields;
  }

  const pbBool = (m, f) => { const a = m.get(f); return Boolean(a?.length && a[a.length - 1] !== 0n); };
  const pbBigInt = (m, f) => { const a = m.get(f); return a?.length ? BigInt(a[a.length - 1]) : 0n; };
  const pbNum = (m, f) => { const a = m.get(f); return a?.length ? Number(a[a.length - 1]) : 0; };
  const pbBytes = (m, f) => { const a = m.get(f); const v = a?.[a.length - 1]; return v instanceof Uint8Array ? v : null; };
  const pbStr = (m, f) => { const b = pbBytes(m, f); return b ? td.decode(b) : ''; };

  function parseHeaders(raw) {
    const out = {};
    for (const line of String(raw ?? '').split(/\\r?\\n/)) {
      const i = line.indexOf(':');
      if (i > 0) out[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    }
    return out;
  }

  function decodeGrpcMsg(s) {
    if (!s) return '';
    try { return decodeURIComponent(s); } catch { return s; }
  }

  function cd2Error(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function cd2GrpcMessage(code, detail) {
    const d = short(detail);
    if (code === 16) return 'CloudDrive2 认证失败，请检查 API 令牌或账号密码';
    if (code === 7) {
      if (/invalid user plan/i.test(detail)) return 'CloudDrive2 当前会员计划不支持该操作';
      return d ? \`CloudDrive2 权限不足：\${d}\` : 'CloudDrive2 权限不足，请检查 API 令牌权限';
    }
    if (code === 5) return d ? \`CloudDrive2 路径不存在：\${d}\` : 'CloudDrive2 路径不存在，请检查保存目录';
    if (code === 3) return d ? \`CloudDrive2 参数无效：\${d}\` : 'CloudDrive2 参数无效';
    if (code === 4) return 'CloudDrive2 请求超时';
    if (code === 12) return 'CloudDrive2 版本过低或不支持该接口';
    if (code === 14) return 'CloudDrive2 服务暂不可用';
    return d ? \`CloudDrive2 错误：\${d}\` : \`CloudDrive2 gRPC 错误（\${code}）\`;
  }

  class Cd2GrpcError extends Error {
    constructor(code, detail) {
      super(cd2GrpcMessage(code, detail));
      this.grpcCode = code;
      this.detail = detail;
      this.stop = code === 16 || code === 7 || code === 5 || code === 12;
    }
  }

  async function grpcWebCall(base, method, bodyBytes = new Uint8Array(0), token = '') {
    const frame = new Uint8Array(5 + bodyBytes.length);
    new DataView(frame.buffer).setUint32(1, bodyBytes.length, false);
    frame.set(bodyBytes, 5);
    const headers = {
      'Content-Type': 'application/grpc-web-text',
      Accept: 'application/grpc-web-text',
      'X-Grpc-Web': '1',
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
    };
    const r = await http({
      method: 'POST',
      url: \`\${base}/clouddrive.CloudDriveFileSrv/\${method}\`,
      headers,
      data: bytesToB64(frame),
    }, cd2Net);
    if (r.status === 401) throw new Cd2GrpcError(16, '');
    if (r.status === 403) throw new Cd2GrpcError(7, '');
    if (r.status !== 200) throw new Error(\`CloudDrive2 返回 HTTP \${r.status}，请检查服务地址\`);
    const respHeaders = parseHeaders(r.headers);
    let grpcStatus = respHeaders['grpc-status'] !== undefined ? Number(respHeaders['grpc-status']) : undefined;
    let grpcMsg = decodeGrpcMsg(respHeaders['grpc-message'] ?? '');
    const ct = respHeaders['content-type'] ?? '';
    if (grpcStatus === undefined && ct && !/grpc-web/i.test(ct)) {
      throw new Error('CloudDrive2 返回非 gRPC 响应，请检查服务地址');
    }
    const raw = b64ToBytes(r.text);
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
    let dataPayload = null;
    let off = 0;
    while (off + 5 <= raw.length) {
      const flag = raw[off];
      const len = view.getUint32(off + 1, false);
      off += 5;
      if (off + len > raw.length) throw new Error('CloudDrive2 响应帧不完整');
      const payload = raw.subarray(off, off + len);
      off += len;
      if (flag & 0x80) {
        const trailers = parseHeaders(td.decode(payload));
        if (trailers['grpc-status'] !== undefined) grpcStatus = Number(trailers['grpc-status']);
        if (trailers['grpc-message']) grpcMsg = decodeGrpcMsg(trailers['grpc-message']);
      } else {
        if (flag & 0x01) throw new Error('不支持压缩的 gRPC-Web 响应');
        dataPayload = payload;
      }
    }
    if (grpcStatus !== undefined && grpcStatus !== 0) throw new Cd2GrpcError(grpcStatus, grpcMsg);
    if (grpcStatus === undefined && dataPayload === null) {
      throw new Error('CloudDrive2 响应异常，请检查服务地址或反向代理配置');
    }
    return dataPayload ?? new Uint8Array(0);
  }

  function cleanCd2Token(raw) {
    const cleaned = cleanField(raw, 'API 令牌').trim().replace(/^Bearer\\s+/i, '');
    if (!cleaned) return '';
    if (/[\\u0000-\\u001f\\u007f\\s]/.test(cleaned)) throw cd2Error('API 令牌包含无效空白或控制字符', true);
    return cleaned;
  }

  function normalizeCd2Dir(raw, allowEmpty = false) {
    const cleaned = cleanField(raw, '保存目录').trim();
    if (!cleaned) {
      if (allowEmpty) return '';
      throw cd2Error('请先在下载设置填写 CloudDrive2 保存目录（如 /115/云下载）', true);
    }
    const collapsed = cleaned.replace(/\\/{2,}/g, '/');
    const withSlash = collapsed.startsWith('/') ? collapsed : \`/\${collapsed}\`;
    const normalized = withSlash.length > 1 ? withSlash.replace(/\\/+$/, '') || '/' : '/';
    if (normalized.split('/').some(seg => seg === '.' || seg === '..')) {
      throw cd2Error('CloudDrive2 保存目录不能包含 . 或 ..', true);
    }
    return normalized;
  }

  async function cd2Login(base, username, password, useCache = true) {
    const key = \`\${base}\\0\${username}\`;
    const cached = useCache ? cd2Cache.get(key) : null;
    if (cached && cached.password === password && (!cached.expMs || Date.now() < cached.expMs - 60000)) {
      return cached.token;
    }
    const resp = pbDecode(await grpcWebCall(base, 'GetToken', pbStrings([[1, username], [2, password]])));
    const ok = pbBool(resp, 1);
    const errText = pbStr(resp, 2);
    const token = pbStr(resp, 3);
    if (!ok || !token) {
      cd2Cache.delete(key);
      throw cd2Error(errText ? \`CloudDrive2 登录失败：\${short(errText)}\` : 'CloudDrive2 用户名或密码错误（启用 2FA 请改用 API 令牌）', true);
    }
    const expBytes = pbBytes(resp, 4);
    const expSecs = expBytes ? pbNum(pbDecode(expBytes), 1) : 0;
    cd2Cache.set(key, { password, token, expMs: expSecs > 0 ? expSecs * 1000 : 0 });
    return token;
  }

  async function cd2Auth(base, target, forceRefresh = false) {
    const apiToken = cleanCd2Token(target.token);
    if (apiToken) return { token: apiToken, mode: 'token' };
    const username = cleanField(target.username, '用户名').trim();
    const password = cleanField(target.password, '密码');
    if (!username || !password) throw cd2Error('请先填写 CloudDrive2 API 令牌，或填写用户名和密码', true);
    return { token: await cd2Login(base, username, password, !forceRefresh), mode: 'login' };
  }

  async function cd2Call(base, target, method, bodyBytes) {
    const auth = await cd2Auth(base, target, false);
    try {
      return await grpcWebCall(base, method, bodyBytes, auth.token);
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16 && auth.mode === 'login') {
        const refreshed = await cd2Auth(base, target, true);
        return grpcWebCall(base, method, bodyBytes, refreshed.token);
      }
      throw err;
    }
  }

  async function cd2CallWithBearer(base, target, method, bodyBytes, bearer = '') {
    return bearer ? grpcWebCall(base, method, bodyBytes, bearer) : cd2Call(base, target, method, bodyBytes);
  }

  async function cd2FindFile(base, target, path, bearer = '') {
    try {
      const file = pbDecode(await cd2CallWithBearer(base, target, 'FindFileByPath', pbStrings([[2, path]]), bearer));
      const id = pbStr(file, 1);
      const fullPath = pbStr(file, 3);
      if (!id && !fullPath) return { exists: false };
      return {
        exists: true,
        file,
        isDir: pbBool(file, 30) || pbNum(file, 5) === 0,
        canOfflineDownload: pbBool(file, 66),
      };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5) return { exists: false };
      throw err;
    }
  }

  async function cd2CreateFolder(base, target, parentPath, folderName, bearer = '') {
    try {
      const resp = pbDecode(await cd2CallWithBearer(
        base, target, 'CreateFolder', pbStrings([[1, parentPath], [2, folderName]]), bearer,
      ));
      const folderBytes = pbBytes(resp, 1);
      const resBytes = pbBytes(resp, 2);
      const res = resBytes ? pbDecode(resBytes) : null;
      const ok = res ? pbBool(res, 1) : Boolean(folderBytes);
      const errText = res ? pbStr(res, 2) : '';
      if (!ok && !CD2_EXISTS_RE.test(errText)) {
        const full = parentPath === '/' ? \`/\${folderName}\` : \`\${parentPath}/\${folderName}\`;
        throw cd2Error(errText ? \`CloudDrive2 创建目录失败：\${short(errText)}\` : \`CloudDrive2 创建目录失败：\${full}\`, true);
      }
      return folderBytes ? pbDecode(folderBytes) : null;
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 6) return null;
      if (err instanceof Cd2GrpcError && err.grpcCode === 7) {
        throw cd2Error('CloudDrive2 保存目录不存在且无权创建，请在 API 令牌开启「创建文件夹」权限', true);
      }
      throw err;
    }
  }

  async function inspectCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '' } = opts;
    const segments = dir.split('/').filter(Boolean);
    if (!segments.length) {
      const rootFile = await cd2FindFile(base, target, '/', bearer);
      return { exists: rootFile.exists, file: rootFile.file ?? null, existingDepth: 0, segments };
    }
    const found = await cd2FindFile(base, target, dir, bearer);
    if (found.exists) {
      if (!found.isDir) throw cd2Error(\`保存路径不是文件夹：\${dir}\`, true);
      return { exists: true, file: found.file, existingDepth: segments.length, segments };
    }
    if (segments.length === 1) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：\${dir}\`, true);
    }
    let existingDepth = 0;
    for (let i = segments.length - 1; i >= 1; i--) {
      const prefix = '/' + segments.slice(0, i).join('/');
      const parent = await cd2FindFile(base, target, prefix, bearer);
      if (parent.exists) {
        if (!parent.isDir) throw cd2Error(\`保存路径的上级不是文件夹：\${prefix}\`, true);
        existingDepth = i;
        break;
      }
    }
    if (!existingDepth) {
      throw cd2Error(\`CloudDrive2 挂载目录不存在：/\${segments[0]}\`, true);
    }
    return { exists: false, file: null, existingDepth, segments };
  }

  async function ensureCd2Dir(base, target, dir, opts = {}) {
    const { bearer = '', canCreateFolder = true } = opts;
    const inspected = await inspectCd2Dir(base, target, dir, { bearer });
    if (inspected.exists || !inspected.segments.length) {
      return { created: false, file: inspected.file ?? null };
    }
    if (!canCreateFolder) {
      throw cd2Error(\`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`, true);
    }
    let lastFile = null;
    for (let j = inspected.existingDepth; j < inspected.segments.length; j++) {
      const parentPath = '/' + inspected.segments.slice(0, j).join('/');
      lastFile = await cd2CreateFolder(base, target, parentPath, inspected.segments[j], bearer);
    }
    return { created: true, file: lastFile };
  }

  async function uploadCd2Subtitle(base, target, dir, subtitle) {
    const filePath = dir === '/' ? \`/\${subtitle.name}\` : \`\${dir}/\${subtitle.name}\`;
    try {
      const existing = await cd2FindFile(base, target, filePath);
      if (existing.exists) return { existed: true };
    } catch (err) {
      if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
    }
    const bytes = await httpBytes(subtitle.url, '字幕下载网络异常');
    const cfResp = pbDecode(await cd2Call(base, target, 'CreateFile', pbStrings([[1, dir], [2, subtitle.name]])));
    const fileHandle = pbBigInt(cfResp, 1);
    let closed = false;
    try {
      for (let offset = 0; offset < bytes.length; offset += CD2_WRITE_CHUNK) {
        const end = Math.min(offset + CD2_WRITE_CHUNK, bytes.length);
        const chunk = bytes.subarray(offset, end);
        const isLast = end >= bytes.length;
        await cd2Call(base, target, 'WriteToFile', pbWriteFileReq(fileHandle, BigInt(offset), chunk, isLast, isLast));
        if (isLast) closed = true;
      }
    } finally {
      if (!closed) {
        try { await cd2Call(base, target, 'CloseFile', pbCloseFileReq(fileHandle, false)); } catch { }
      }
    }
    return { existed: false };
  }

  async function addCd2(urls, target, subtitle) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const dir = normalizeCd2Dir(target.dir, false);
    const dirKey = \`\${base}\\0\${dir}\`;
    let ensuredNow = false;
    if (!cd2EnsuredDirs.has(dirKey)) {
      try {
        await ensureCd2Dir(base, target, dir);
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
      } catch (err) {
        if (!(err instanceof Cd2GrpcError && err.grpcCode === 7)) throw err;
      }
    }

    const sendOffline = () => cd2Call(base, target, 'AddOfflineFiles', pbStrings([[1, urls.join('\\n')], [2, dir]]));
    let resp;
    try {
      resp = pbDecode(await sendOffline());
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 5 && !ensuredNow) {
        cd2EnsuredDirs.delete(dirKey);
        try {
          await ensureCd2Dir(base, target, dir);
        } catch (e2) {
          const segments = dir.split('/').filter(Boolean);
          if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
            await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
          } else {
            throw e2;
          }
        }
        cd2EnsuredDirs.add(dirKey);
        ensuredNow = true;
        resp = pbDecode(await sendOffline());
      } else {
        throw err;
      }
    }

    let ok = pbBool(resp, 1);
    let errText = pbStr(resp, 2);
    if (!ok && CD2_NOT_FOUND_RE.test(errText) && !ensuredNow) {
      cd2EnsuredDirs.delete(dirKey);
      try {
        await ensureCd2Dir(base, target, dir);
      } catch (e2) {
        const segments = dir.split('/').filter(Boolean);
        if (e2 instanceof Cd2GrpcError && e2.grpcCode === 7 && segments.length >= 2) {
          await cd2CreateFolder(base, target, '/' + segments.slice(0, -1).join('/'), segments[segments.length - 1]);
        } else {
          throw e2;
        }
      }
      cd2EnsuredDirs.add(dirKey);
      resp = pbDecode(await sendOffline());
      ok = pbBool(resp, 1);
      errText = pbStr(resp, 2);
    }

    let res;
    if (ok) res = { ok: true, msg: \`\${urls.length} 个链接\` };
    else if (DUP_MSG_RE.test(errText)) res = { ok: true, existed: true, msg: short(errText) };
    else return { ok: false, msg: errText ? \`CloudDrive2 离线失败：\${short(errText)}\` : 'CloudDrive2 添加离线下载失败' };

    if (!subtitle) return res;
    try {
      const subRes = await uploadCd2Subtitle(base, target, dir, subtitle);
      return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
    } catch (err) {
      const subMsg = err instanceof Cd2GrpcError && err.grpcCode === 7
        ? 'API 令牌缺少创建文件/写入权限'
        : short(err.message);
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${subMsg}\` };
    }
  }

  async function resolveCd2Auth(base, target) {
    const apiToken = cleanCd2Token(target.token);
    let bearer = '';
    let canList = true;
    let canCreateFolder = true;
    let canCreateFile = true;
    let canWrite = true;
    let canRuntime = true;
    let tokenVerified = false;
    if (apiToken) {
      bearer = apiToken;
      try {
        const info = pbDecode(await grpcWebCall(base, 'GetApiTokenInfo', pbStrings([[1, apiToken]])));
        const permBytes = pbBytes(info, 3);
        if (pbStr(info, 1) || permBytes) {
          tokenVerified = true;
          if (permBytes) {
            const perms = pbDecode(permBytes);
            if (!pbBool(perms, 16)) return { err: { ok: false, msg: 'API 令牌未开启「添加离线下载」权限' } };
            canList = pbBool(perms, 1);
            canCreateFolder = pbBool(perms, 4);
            canCreateFile = pbBool(perms, 5);
            canWrite = pbBool(perms, 6);
            canRuntime = pbBool(perms, 22);
          }
        }
      } catch { /* session JWT or older server: verify via authorized call below */ }
    } else {
      const username = cleanField(target.username, '用户名').trim();
      const password = cleanField(target.password, '密码');
      if (!username || !password) return { err: { ok: false, msg: '请填写 API 令牌，或填写用户名和密码' } };
      bearer = await cd2Login(base, username, password, false);
      tokenVerified = true;
    }
    return { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified };
  }

  async function testCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    let { bearer, canList, canCreateFolder, canCreateFile, canWrite, canRuntime, tokenVerified } = auth;

    let version = '';
    if (canRuntime || !tokenVerified) {
      try {
        const rt = pbDecode(await grpcWebCall(base, 'GetRuntimeInfo', new Uint8Array(0), bearer));
        tokenVerified = true;
        version = safeVersion(pbStr(rt, 2));
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
      }
    }

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '连接成功，但请先填写保存目录（如 /115/云下载）' };

    if (canList || !tokenVerified) {
      try {
        const inspected = await inspectCd2Dir(base, target, dir, { bearer });
        tokenVerified = true;
        if (!inspected.exists) {
          return {
            ok: false,
            missingDir: true,
            canCreate: canCreateFolder,
            msg: canCreateFolder
              ? \`保存目录不存在：\${dir}（点击「创建目录」后生效）\`
              : \`保存目录不存在，且 API 令牌未开启「创建文件夹」权限：\${dir}\`,
          };
        }
        let file = inspected.file;
        if (!file || !pbBool(file, 66)) {
          const check = await cd2FindFile(base, target, dir, bearer);
          if (check.exists) file = check.file;
        }
        if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
        cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
        if (err instanceof Cd2GrpcError && err.grpcCode === 7) tokenVerified = true;
        else return { ok: false, msg: err.message };
      }
    }

    if (!tokenVerified) {
      try {
        await grpcWebCall(base, 'GetAccountStatus', new Uint8Array(0), bearer);
      } catch (err) {
        if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      }
    }

    const notes = [];
    if (target.downloadSubtitle && (!canCreateFile || !canWrite)) {
      notes.push('API 令牌缺少创建文件/写入权限，无法自动保存字幕');
    }
    const baseMsg = version ? \`CloudDrive2 \${version}\` : 'CloudDrive2 已连接';
    return { ok: true, msg: notes.length ? \`\${baseMsg}（\${notes.join('；')}）\` : baseMsg };
  }

  async function mkdirCd2(target) {
    const base = checkUrl(target.url, 'CloudDrive2');
    const sys = pbDecode(await grpcWebCall(base, 'GetSystemInfo'));
    if (!pbBool(sys, 1)) return { ok: false, msg: 'CloudDrive2 服务端尚未登录账号' };

    const auth = await resolveCd2Auth(base, target);
    if (auth.err) return auth.err;
    const { bearer, canCreateFolder } = auth;

    const dir = normalizeCd2Dir(target.dir, true);
    if (!dir) return { ok: false, msg: '请先填写保存目录（如 /115/云下载）' };

    try {
      const ensured = await ensureCd2Dir(base, target, dir, { bearer, canCreateFolder });
      let file = ensured.file;
      if (!file || !pbBool(file, 66)) {
        const check = await cd2FindFile(base, target, dir, bearer);
        if (check.exists) file = check.file;
      }
      if (file && !pbBool(file, 66)) return { ok: false, msg: \`该目录不支持离线下载：\${dir}\` };
      cd2EnsuredDirs.add(\`\${base}\\0\${dir}\`);
      return { ok: true, created: ensured.created, msg: ensured.created ? \`已创建保存目录：\${dir}\` : \`保存目录已存在：\${dir}\` };
    } catch (err) {
      if (err instanceof Cd2GrpcError && err.grpcCode === 16) return { ok: false, msg: 'CloudDrive2 令牌无效或已过期' };
      return { ok: false, msg: err.message };
    }
  }

  const pikpakNet = '网络异常，请检查 mypikpak.com 连通性（可能需要代理环境）';
  const PIKPAK_DUP_RE = /file_duplicated|task_duplicated|already exists|已存在|重复/i;
  const PIKPAK_CAPTCHA_RE = /captcha|verify|verification|人机|验证/i;
  const PIKPAK_AUTH_RE = /unauthenticated|invalid_token|token.*expired|unauthorized/i;
  const PIKPAK_QUOTA_RE = /space|quota|limit|vip|storage|容量|上限/i;
  const PIKPAK_NOT_FOUND_RE = /file_not_found|parent.*not.*found|not found|不存在/i;

  function pikpakError(msg, stop = false) {
    const e = new Error(msg);
    if (stop) e.stop = true;
    return e;
  }

  function normalizePikPakParentId(raw) {
    const cleaned = cleanField(raw, 'PikPak 保存目录 ID').trim();
    if (!cleaned) return '';
    const urlMatch = /(?:^|\\/)drive\\/(?:all|folder)\\/([A-Za-z0-9_-]{4,128})(?:[/?#]|$)/.exec(cleaned);
    const id = urlMatch ? urlMatch[1] : cleaned;
    if (!/^[A-Za-z0-9_-]{4,128}$/.test(id)) {
      throw pikpakError('PikPak 目录 ID 格式无效（请填文件夹链接末尾 ID，或留空使用默认目录）', true);
    }
    return id;
  }

  function readPikPakSession() {
    const s = GM_getValue(PIKPAK_SESSION_KEY, null);
    if (!s || typeof s !== 'object' || !s.accessToken) {
      throw pikpakError('未检测到 PikPak 登录态，请先在当前浏览器打开并登录 mypikpak.com（停留片刻或刷新一次）后再试', true);
    }
    return s;
  }

  async function refreshPikPakSession(session) {
    if (!session.refreshToken || !session.clientId) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const form = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: session.refreshToken,
      client_id: session.clientId,
    });
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...(session.deviceId ? { 'X-Device-Id': session.deviceId } : {}),
    };
    const r = await http({ method: 'POST', url: \`\${PIKPAK_USER}/v1/auth/token\`, headers, data: form.toString() }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status !== 200 || !j?.access_token) {
      throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
    }
    const next = {
      ...session,
      accessToken: j.access_token,
      refreshToken: typeof j.refresh_token === 'string' && j.refresh_token ? j.refresh_token : session.refreshToken,
      updatedAt: Date.now(),
    };
    GM_setValue(PIKPAK_SESSION_KEY, next);
    return next;
  }

  async function pikpakRequest(opts) {
    let session = readPikPakSession();
    const buildHeaders = s => ({
      Authorization: \`Bearer \${s.accessToken}\`,
      ...(s.deviceId ? { 'X-Device-Id': s.deviceId } : {}),
      ...(s.clientId ? { 'X-Client-Id': s.clientId } : {}),
      ...(s.captchaToken && (!s.captchaExpiresAt || s.captchaExpiresAt > Date.now() + 5000)
        ? { 'X-Captcha-Token': s.captchaToken } : {}),
      ...opts.headers,
    });
    let r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
    let j = null;
    try { j = JSON.parse(r.text); } catch { }
    if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
      session = await refreshPikPakSession(session);
      r = await http({ ...opts, headers: buildHeaders(session) }, pikpakNet);
      j = null;
      try { j = JSON.parse(r.text); } catch { }
      if (r.status === 401 || PIKPAK_AUTH_RE.test(String(j?.error || ''))) {
        throw pikpakError('PikPak 登录已过期，请打开 mypikpak.com 重新登录后再试', true);
      }
    }
    return { status: r.status, json: j, text: r.text };
  }

  async function submitPikPakUrl(url, parentId, customName = '') {
    const payload = {
      kind: 'drive#file',
      upload_type: 'UPLOAD_TYPE_URL',
      url: { url },
      ...(parentId ? { parent_id: parentId } : { folder_type: 'DOWNLOAD' }),
      ...(customName ? { name: customName } : {}),
    };
    const { status, json: j } = await pikpakRequest({
      method: 'POST',
      url: \`\${PIKPAK_DRIVE}/drive/v1/files\`,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify(payload),
    });
    if (status >= 200 && status < 300) {
      if (j?.file_exists) return { ok: true, existed: true, msg: '文件已存在' };
      if (j?.task?.id || j?.file?.id || j?.upload_type === 'UPLOAD_TYPE_URL') {
        return { ok: true, msg: '1 个链接' };
      }
      return { ok: true, msg: '已提交离线任务' };
    }
    const errCode = String(j?.error || '');
    const errDesc = String(j?.error_description || j?.message || j?.error || '');
    const combined = \`\${errCode} \${errDesc}\`;
    if (PIKPAK_DUP_RE.test(combined)) {
      return { ok: true, existed: true, msg: short(errDesc) || '任务已存在' };
    }
    if (status === 412 || PIKPAK_CAPTCHA_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 需要验证，请打开 mypikpak.com 手动添加一次离线任务完成验证后再试' };
    }
    if (status === 404 || PIKPAK_NOT_FOUND_RE.test(combined)) {
      return { ok: false, stop: true, msg: 'PikPak 保存目录不存在，请检查目录 ID' };
    }
    if (PIKPAK_QUOTA_RE.test(combined)) {
      return { ok: false, stop: true, msg: \`PikPak 空间或任务受限：\${short(errDesc)}\` };
    }
    return { ok: false, msg: errDesc ? \`PikPak 离线失败：\${short(errDesc)}\` : \`PikPak 离线失败（HTTP \${status}）\` };
  }

  async function addPikPak(urls, target, subtitle) {
    const parentId = normalizePikPakParentId(target.dir);
    let ok = 0;
    let dup = 0;
    let error = '';
    let stop = false;
    for (const u of urls) {
      const r = await submitPikPakUrl(u, parentId);
      if (r.ok) {
        ok++;
        if (r.existed) dup++;
      } else {
        error = r.msg;
        if (r.stop) { stop = true; break; }
      }
    }
    let res;
    if (ok === urls.length) {
      if (dup === urls.length) res = { ok: true, existed: true, msg: '任务或文件已存在' };
      else if (dup > 0) res = { ok: true, msg: \`成功 \${ok - dup} 个，存量 \${dup} 个\` };
      else res = { ok: true, msg: \`\${ok} 个链接\` };
    } else if (ok > 0) {
      res = { ok: true, ...(stop ? { stop: true } : {}), msg: \`成功 \${ok} 个，失败 \${urls.length - ok} 个：\${error}\` };
    } else {
      return { ok: false, ...(stop ? { stop: true } : {}), msg: error || 'PikPak 添加离线失败' };
    }
    if (!subtitle) return res;
    try {
      const subRes = await submitPikPakUrl(subtitle.url, parentId, subtitle.name);
      if (subRes.ok) {
        return { ...res, msg: \`\${res.msg} · \${subRes.existed ? '字幕已存在' : '已含字幕'}\` };
      }
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(subRes.msg)}\` };
    } catch (e) {
      return { ...res, msg: \`\${res.msg} · 字幕失败：\${short(e.message)}\` };
    }
  }

  async function testPikPak(target) {
    const parentId = normalizePikPakParentId(target.dir);
    const about = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/about\` });
    if (about.status < 200 || about.status >= 300) {
      const errDesc = String(about.json?.error_description || about.json?.message || about.json?.error || '');
      if (about.status === 412 || PIKPAK_CAPTCHA_RE.test(errDesc)) {
        return { ok: false, msg: 'PikPak 需要验证，请先打开 mypikpak.com 刷新或操作一次后再试' };
      }
      return { ok: false, msg: errDesc ? \`PikPak 验证失败：\${short(errDesc)}\` : \`PikPak 返回 HTTP \${about.status}\` };
    }
    if (!parentId) return { ok: true, msg: 'PikPak 已连接（默认离线目录）' };
    const folder = await pikpakRequest({ method: 'GET', url: \`\${PIKPAK_DRIVE}/drive/v1/files/\${encodeURIComponent(parentId)}\` });
    if (folder.status < 200 || folder.status >= 300 || !folder.json?.id) {
      return { ok: false, msg: 'PikPak 保存目录不存在或无权访问，请检查目录 ID' };
    }
    if (folder.json.kind !== 'drive#folder' || folder.json.trashed) {
      return { ok: false, msg: '指定的 PikPak ID 不是有效文件夹' };
    }
    const folderName = short(folder.json.name || '');
    return { ok: true, msg: folderName ? \`PikPak 已连接（目录：\${folderName}）\` : 'PikPak 已连接（已验证目录）' };
  }

  const ADD = { 115: add115, pikpak: addPikPak, aria2: addAria2, qbit: addQbit, cd2: addCd2 };

  async function test(target) {
    if (target.type === 'pikpak') return testPikPak(target);
    if (target.type === 'aria2') return { ok: true, msg: \`aria2 \${safeVersion((await aria2(target, 'aria2.getVersion'))?.version) || '已连接'}\` };
    if (target.type === 'qbit') {
      const r = await qbit(target, { method: 'GET', path: '/api/v2/app/version' });
      if (r.status === 200) return { ok: true, msg: \`qBittorrent \${safeVersion(r.text) || '已连接'}\` };
      return { ok: false, msg: \`qBittorrent 返回 HTTP \${r.status}\` };
    }
    if (target.type === 'cd2') return testCd2(target);
    return { ok: false, msg: '该方式无需测试' };
  }

  function on(event, handle) {
    document.addEventListener(event, async e => {
      let req;
      try { req = JSON.parse(e.detail); } catch { return; }
      if (!req || typeof req !== 'object') return;
      let r;
      try { r = await handle(req); } catch (err) {
        r = {
          ok: false,
          msg: err.message,
          ...(err.stop ? { stop: true } : {}),
          ...(err.unknown ? { unknown: true } : {}),
        };
      }
      document.dispatchEvent(new CustomEvent('ltx115:result', { detail: JSON.stringify({ id: req.id, ...r }) }));
    });
  }

  on('ltx115:add', ({ urls, target, subtitle }) => {
    const add = Object.hasOwn(ADD, target?.type ?? 115) ? ADD[target?.type ?? 115] : null;
    return add ? add(checkLinks(urls), target ?? {}, checkSubtitle(subtitle)) : { ok: false, msg: '不支持的下载方式' };
  });
  on('ltx115:test', ({ target }) => test(target ?? {}));
  on('ltx115:mkdir', ({ target }) => {
    if (target?.type !== 'cd2') return { ok: false, msg: '该方式不支持远程创建目录' };
    return mkdirCd2(target ?? {});
  });
})();
`&&(location.protocol===`https:`||location.protocol===`http:`)&&window.open(`/ltx-115.user.js`,`_blank`,`noopener`))return;let e=URL.createObjectURL(new Blob([o_],{type:`text/javascript`}));Object.assign(document.createElement(`a`),{href:e,download:`ltx-115.user.js`}).click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}var Kv=`ltx.guide.version`,qv=`ltx.changelog.version`,Jv=`(max-width: 760px)`;function Yv(){return typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(Jv).matches}var Xv=[{id:`date-filter`,page:`home`,preferSide:`bottom`,target:`[data-guide="filter"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`calendar`,titleKey:`guide.stepDateFilterTitle`,descKey:`guide.stepDateFilterDesc`},{id:`mark-mode`,page:`home`,preferSide:`bottom`,target:`[data-guide="prefs"]`,icon:`check`,titleKey:`guide.stepMarkModeTitle`,descKey:`guide.stepMarkModeDesc`},{id:`level-checkin`,page:`home`,preferSide:`bottom`,target:`[data-guide="profile"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`star`,titleKey:`guide.stepLevelCheckinTitle`,descKey:`guide.stepLevelCheckinDesc`}],Zv=[{id:`expect`,page:`home`,preferSide:`bottom`,target:`[data-guide="expect"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`bell`,titleKey:`guide.stepExpectTitle`,descKey:`guide.stepExpectDesc`},{id:`favs-all`,page:`home`,preferSide:`bottom`,target:`[data-guide="fav-head"]`,fallbackTarget:`.side-toggle`,icon:`star`,titleKey:`guide.stepFavAllTitle`,descKey:`guide.stepFavAllDesc`},{id:`dismiss`,page:`home`,preferSide:`bottom`,target:`.card`,fallbackTarget:`[data-guide="prefs"]`,icon:`ban`,titleKey:`guide.stepDismissTitle`,descKey:`guide.stepDismissDesc`},{id:`multi-dl`,page:`home`,preferSide:`bottom`,target:`[data-guide="add-btn"]`,fallbackTarget:`.card`,icon:`layers`,titleKey:`guide.stepMultiDlTitle`,descKey:`guide.stepMultiDlDesc`}],Qv=[{id:`account`,page:`home`,preferSide:`bottom`,target:`[data-guide="profile"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`user`,titleKey:`guide.stepAccountTitle`,descKey:`guide.stepAccountDesc`},{id:`theme`,page:`home`,openPrefs:!0,preferSide:`left`,target:`[data-guide="prefs-theme"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`sun`,titleKey:`guide.stepThemeTitle`,descKey:`guide.stepThemeDesc`,tags:[`prefs.themeDark`,`prefs.themeLight`,`prefs.themeSystemShort`]},{id:`unmark`,page:`home`,preferSide:`bottom`,target:`[data-guide="add-btn"]`,fallbackTarget:`.card`,icon:`check`,titleKey:`guide.stepUnmarkTitle`,descKey:`guide.stepUnmarkDesc`},{id:`list-author`,page:`list`,preferSide:`bottom`,target:`[data-guide="list-author"]`,fallbackTarget:`[data-guide="lists"]`,icon:`users`,titleKey:`guide.stepListAuthorTitle`,descKey:`guide.stepListAuthorDesc`}],$v=[{id:`prefs`,page:`home`,openPrefs:!0,preferSide:`left`,target:`[data-guide="prefs-card"]`,fallbackTarget:`[data-guide="prefs"]`,icon:`settings`,titleKey:`guide.stepPrefsTitle`,descKey:`guide.stepPrefsDesc`,tags:[`prefs.hideDownloaded`,`prefs.hideWanted`,`prefs.removeWantedOnDownload`]},{id:`search`,page:`home`,preferSide:`bottom`,target:`[data-guide="search"]`,fallbackTarget:`[data-guide="search-mob"]`,icon:`search`,titleKey:`guide.stepSearchTitle`,descKey:`guide.stepSearchDesc`},{id:`want`,page:`want`,preferSide:`bottom`,target:`[data-guide="batch"]`,fallbackTarget:`[data-guide="want"]`,icon:`heart`,titleKey:`guide.stepWantTitle`,descKey:`guide.stepWantDesc`,tags:[`batch.removeWantTitle`]},{id:`filter`,page:`want`,preferSide:`bottom`,target:`[data-guide="filter"]`,fallbackTarget:`[data-guide="want"]`,icon:`filter`,titleKey:`guide.stepFilterTitle`,descKey:`guide.stepFilterDesc`}],ey=k(!1),ty=k(!1),ny=[{version:`2027-01-01`,latest:!0,items:[{type:`feat`,descKey:`changelog.r26_i1_d`},{type:`feat`,descKey:`changelog.r26_i2_d`},{type:`feat`,descKey:`changelog.r26_i3_d`},{type:`feat`,descKey:`changelog.r26_i4_d`},{type:`opt`,descKey:`changelog.r26_i5_d`},{type:`opt`,descKey:`changelog.r26_i6_d`},{type:`opt`,descKey:`changelog.r26_i7_d`},{type:`fix`,descKey:`changelog.r26_i8_d`},{type:`fix`,descKey:`changelog.r26_i9_d`},{type:`fix`,descKey:`changelog.r26_i10_d`}]},{version:`2026-12-30`,items:[{type:`feat`,descKey:`changelog.r25_i1_d`},{type:`feat`,descKey:`changelog.r25_i2_d`},{type:`feat`,descKey:`changelog.r25_i3_d`},{type:`feat`,descKey:`changelog.r25_i4_d`},{type:`feat`,descKey:`changelog.r25_i5_d`},{type:`opt`,descKey:`changelog.r25_i6_d`},{type:`opt`,descKey:`changelog.r25_i7_d`},{type:`opt`,descKey:`changelog.r25_i8_d`},{type:`opt`,descKey:`changelog.r25_i9_d`},{type:`fix`,descKey:`changelog.r25_i10_d`},{type:`fix`,descKey:`changelog.r25_i11_d`},{type:`fix`,descKey:`changelog.r25_i12_d`}]},{version:`2026-12-29`,items:[{type:`feat`,descKey:`changelog.r24_i1_d`},{type:`feat`,descKey:`changelog.r24_i2_d`},{type:`opt`,descKey:`changelog.r24_i3_d`},{type:`opt`,descKey:`changelog.r24_i4_d`},{type:`opt`,descKey:`changelog.r24_i5_d`},{type:`fix`,descKey:`changelog.r24_i6_d`},{type:`fix`,descKey:`changelog.r24_i7_d`},{type:`fix`,descKey:`changelog.r24_i8_d`}]},{version:`2026-12-27`,items:[{type:`feat`,descKey:`changelog.r23_i1_d`},{type:`feat`,descKey:`changelog.r23_i2_d`},{type:`feat`,descKey:`changelog.r23_i3_d`},{type:`feat`,descKey:`changelog.r23_i8_d`},{type:`opt`,descKey:`changelog.r23_i4_d`},{type:`opt`,descKey:`changelog.r23_i5_d`},{type:`fix`,descKey:`changelog.r23_i6_d`},{type:`fix`,descKey:`changelog.r23_i7_d`}]},{version:`2026-12-23`,guide:Xv,items:[{type:`feat`,descKey:`changelog.r22_i1_d`},{type:`feat`,descKey:`changelog.r22_i2_d`},{type:`feat`,descKey:`changelog.r22_i3_d`}]},{version:`2026-12-22`,guide:Zv,items:[{type:`feat`,descKey:`changelog.r21_i1_d`},{type:`feat`,descKey:`changelog.r21_i2_d`},{type:`feat`,descKey:`changelog.r21_i3_d`},{type:`feat`,descKey:`changelog.r21_i4_d`},{type:`feat`,descKey:`changelog.r21_i5_d`},{type:`opt`,descKey:`changelog.r21_i6_d`},{type:`opt`,descKey:`changelog.r21_i7_d`},{type:`fix`,descKey:`changelog.r21_i8_d`},{type:`fix`,descKey:`changelog.r21_i9_d`}]},{version:`2026-12-20`,guide:Qv,items:[{type:`feat`,descKey:`changelog.r0_i1_d`},{type:`feat`,descKey:`changelog.r0_i2_d`},{type:`feat`,descKey:`changelog.r0_i3_d`},{type:`feat`,descKey:`changelog.r0_i5_d`},{type:`fix`,descKey:`changelog.r0_i4_d`}]},{version:`2026-12-19`,guide:$v,items:[{type:`feat`,descKey:`changelog.r1_i1_d`},{type:`feat`,descKey:`changelog.r1_i2_d`},{type:`feat`,descKey:`changelog.r1_i3_d`},{type:`feat`,descKey:`changelog.r1_i4_d`},{type:`opt`,descKey:`changelog.r1_i5_d`},{type:`opt`,descKey:`changelog.r1_i6_d`},{type:`fix`,descKey:`changelog.r1_i7_d`}]},{version:`2026-12-12`,items:[{type:`feat`,descKey:`changelog.r2_i1_d`},{type:`opt`,descKey:`changelog.r2_i2_d`},{type:`fix`,descKey:`changelog.r2_i3_d`}]}],ry=ny[0]?.version??``,iy=ny.find(e=>e.guide?.length)?.version??``;function ay(e){return ny.find(t=>t.version===e)?.guide??[]}var oy=k(iy);function sy(){try{return localStorage.getItem(qv)!==ry}catch{return!1}}var cy=k(sy());function ly(){cy.value=!1;try{localStorage.setItem(qv,ry)}catch{}}function uy(){ly(),ty.value=!0}function dy(){cy.value=sy()}function fy(e=iy){!Yv()&&ay(e).length&&(oy.value=e,ey.value=!0)}function py(){if(Yv()||!iy)return!1;try{return localStorage.getItem(Kv)!==iy}catch{return!1}}function my(){ey.value=!1;try{localStorage.setItem(Kv,iy)}catch{}}function hy(){return py()?(oy.value=iy,ey.value=!0,!0):!1}function gy(){!py()&&ey.value&&(ey.value=!1)}var _y={"森沢かな（飯岡かなこ）":`飯岡かなこ`,"森沢かな(飯岡かなこ)":`飯岡かなこ`,RION:`安齋らら`},Y=sh(`ltx.favActors`,`fav_actor`),X=sh(`ltx.blockedActors`,`block_actor`),vy=k(null),yy=`ltx.favOpen`,by=`ltx.blockedOpen`,xy=k((()=>{try{return localStorage.getItem(yy)!==`0`}catch{return!0}})()),Sy=k((()=>{try{return localStorage.getItem(by)===`1`}catch{return!1}})());A(xy,e=>{try{localStorage.setItem(yy,e?`1`:`0`)}catch{}}),A(Sy,e=>{try{localStorage.setItem(by,e?`1`:`0`)}catch{}});function Cy(){let e=!0;try{e=localStorage.getItem(yy)!==`0`}catch{}fp(()=>{xy.value=e})}function wy(){let e=!1;try{e=localStorage.getItem(by)===`1`}catch{}fp(()=>{Sy.value=e})}var Ty=`ltx.favSeen`,Ey=`ltx.favMeta`,Dy=new Set([`__proto__`,`constructor`,`prototype`]);function Oy(){let e={};try{let t=JSON.parse(localStorage.getItem(Ey)||`{}`);if(!t||typeof t!=`object`||Array.isArray(t))return e;for(let n of Object.keys(t)){if(Dy.has(n))continue;let r=t[n];if(!r||typeof r!=`object`||Array.isArray(r))continue;let i=r,a=typeof i.a==`string`?Vd(i.a):``,o=typeof i.t==`number`&&Number.isFinite(i.t)&&i.t>=0?Math.floor(i.t):void 0;if(!a&&o===void 0)continue;let s=_y[n]??n;if(!Y.has(s))continue;let c=e[s];e[s]={...a||c?.avatar?{avatar:a||c?.avatar}:{},...o===void 0?c?.total===void 0?{}:{total:c.total}:{total:o}}}}catch{}return e}function ky(){let e={};try{let t=JSON.parse(localStorage.getItem(Ty)||`{}`);if(!t||typeof t!=`object`||Array.isArray(t))return e;for(let n of Object.keys(t)){if(Dy.has(n))continue;let r=t[n];typeof r==`number`&&Number.isFinite(r)&&r>=0&&(e[n]=Math.floor(r))}}catch{}return e}var Z=D(ky());fp(()=>{let e=!1,t=!1,n=!1;for(let[r,i]of Object.entries(_y))if(Y.has(r)&&(Y.delete(r),Y.add(i),e=!0),X.has(r)&&(X.delete(r),X.add(i),t=!0),Object.prototype.hasOwnProperty.call(Z,r)){let e=Z[r];delete Z[r],Z[i]=Object.prototype.hasOwnProperty.call(Z,i)?Math.max(Z[i],e):e,n=!0}if(e)try{localStorage.setItem(`ltx.favActors`,JSON.stringify([...Y]))}catch{}if(t)try{localStorage.setItem(`ltx.blockedActors`,JSON.stringify([...X]))}catch{}if(n)try{localStorage.setItem(Ty,JSON.stringify(Z))}catch{}});var Ay=D(Oy()),jy=(()=>{try{return localStorage.getItem(Ey)??``}catch{return``}})();function My(e,t){let n={};for(let r of Y){if(Dy.has(r))continue;let i=Vd(e[r]??``),a=t.get(r),o=typeof a==`number`&&Number.isFinite(a)&&a>=0?Math.floor(a):void 0;i||o!==void 0?(Ay[r]={...i?{avatar:i}:{},...o===void 0?{}:{total:o}},n[r]={...i?{a:i}:{},...o===void 0?{}:{t:o}}):delete Ay[r]}for(let e of Object.keys(Ay))Y.has(e)||delete Ay[e];let r=Object.keys(n).length>0,i=r?JSON.stringify(n):``;if(i!==jy){jy=i;try{r?localStorage.setItem(Ey,i):localStorage.removeItem(Ey)}catch{}}}var Ny={...Vy()};A(Z,e=>{try{localStorage.setItem(Ty,JSON.stringify(e))}catch{}let t=Vy();if(dp())Ny=t;else{for(let[e,n]of Object.entries(t))Ny[e]!==n&&Dp(`fav_seen`,e,!1,String(n));for(let e of Object.keys(Ny))Object.prototype.hasOwnProperty.call(t,e)||Dp(`fav_seen`,e,!0);Ny=t}},{deep:!0});function Py(){fp(()=>{for(let e of Object.keys(Z))delete Z[e];Ny={};for(let e of Object.keys(Ay))delete Ay[e];jy=``;try{localStorage.removeItem(Ty),localStorage.removeItem(Ey)}catch{}})}function Fy(e,t){if(Y.has(e))Y.delete(e),delete Z[e],delete Ay[e];else{if(Y.size>=nm.value.favActors){ym(`favActors`);return}X.delete(e),Y.add(e),t!==void 0&&(Z[e]=t)}}function Iy(e){if(!e)return!1;if(X.has(e))return X.delete(e),B(I(`blacklist.unblockedToast`,{name:e}),2600),!1;if(X.size>=nm.value.blockActors)return ym(`blockActors`),!1;let t=Y.has(e),n=Object.prototype.hasOwnProperty.call(Z,e)?Z[e]:void 0;return t&&(Y.delete(e),delete Z[e],delete Ay[e]),X.add(e),B(I(`blacklist.blockedToast`,{name:e}),4e3,{label:I(`want.undo`),run:()=>{X.delete(e),t&&(Y.add(e),n!==void 0&&(Z[e]=n))}}),!0}function Ly(e){e&&(X.has(e)?Iy(e):vy.value=e)}function Ry(e){vy.value=null,e&&!X.has(e)&&Iy(e)}var zy=(e,t)=>Y.has(e)?Math.max(0,t-(Z[e]??t)):0;function By(e,t){Y.has(e)&&(Z[e]=t)}function Vy(){let e={};for(let t of Object.keys(Z)){if(Dy.has(t))continue;let n=Z[t];typeof n==`number`&&Number.isFinite(n)&&n>=0&&(e[t]=Math.floor(n))}return e}function Hy(e,t){if(t)for(let e of Object.keys(Z))delete Z[e];for(let n of Object.keys(e)){if(Dy.has(n))continue;let r=e[n];if(typeof r!=`number`||!Number.isFinite(r)||r<0)continue;let i=Math.floor(r),a=Object.prototype.hasOwnProperty.call(Z,n)?Z[n]:void 0;Z[n]=t||a===void 0?i:Math.max(a,i)}}function Uy(e,t){fp(()=>{if(t){let t={};for(let n of e){if(n.deleted||!n.key||Dy.has(n.key))continue;let e=Number.parseInt(n.meta??``,10);Number.isFinite(e)&&e>=0&&(t[n.key]=e)}for(let e of Object.keys(Z))Object.prototype.hasOwnProperty.call(t,e)||delete Z[e];for(let[e,n]of Object.entries(t))Z[e]=n}else for(let t of e)if(t.key&&!Dy.has(t.key)){if(t.deleted)delete Z[t.key];else{let e=Number.parseInt(t.meta??``,10);if(Number.isFinite(e)&&e>=0){let n=Object.prototype.hasOwnProperty.call(Z,t.key)?Z[t.key]:void 0;Z[t.key]=n===void 0?e:Math.max(n,e)}}}Ny=Vy();try{localStorage.setItem(Ty,JSON.stringify(Z))}catch{}})}function Wy(){Ny=Vy();try{localStorage.setItem(Ty,JSON.stringify(Z))}catch{}}function Gy(){let e=ky();fp(()=>{for(let t of Object.keys(Z))Object.prototype.hasOwnProperty.call(e,t)||delete Z[t];for(let[t,n]of Object.entries(e))Z[t]=n;Ny=Vy()})}var Ky=`ltx.theme`;function qy(e){return e===`dark`||e===`light`||e===`system`}function Jy(){try{let e=localStorage.getItem(Ky);if(qy(e))return e}catch{}return`dark`}var Yy=typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(prefers-color-scheme: light)`):null,Xy=k(Yy?.matches??!1);Yy?.addEventListener(`change`,e=>{Xy.value=e.matches});var Zy=k(Jy()),Qy=M(()=>Zy.value===`system`?Xy.value?`light`:`dark`:Zy.value);function $y(e){if(typeof document>`u`)return;let t=document.documentElement;t?.dataset&&(t.dataset.theme=e);let n=document.querySelector(`meta[name="theme-color"]`);n&&(n.content=e===`light`?`#f5f6f8`:`#0f1013`);let r=document.querySelector(`meta[name="color-scheme"]`);r&&(r.content=e)}$y(Qy.value),A(Qy,e=>{$y(e)}),A(Zy,e=>{try{localStorage.setItem(Ky,e)}catch{}});function eb(e){qy(e)&&(Zy.value=e)}function tb(){Zy.value=Jy()}var nb=`ltx.resume`;function rb(e){if(!e||typeof e!=`object`||Array.isArray(e))return null;let t=e;return typeof t.code==`string`&&t.sort?t:null}function ib(e){return e?JSON.stringify([e.code,e.index,!!e.previewed,e.query,e.actor,e.sort?.field,e.sort?.dir,!!e.want,e.status??`all`]):``}function ab(){try{return rb(JSON.parse(localStorage.getItem(nb)||`null`))}catch{return null}}var ob=ib(ab());function sb(e){try{localStorage.setItem(nb,JSON.stringify(e))}catch{}ob=ib(e)}function cb(){let e=ab(),t=ib(e);t!==ob&&(ob=t,ep.onResume?.(e))}var lb=`ltx.rec.includeWanted`,ub=`ltx.rec.coldDismissed`,db=`ltx.rec.preferredGenres`,fb=`ltx.rec.style`,pb=20,mb=5e3,hb=220,gb=20;function _b(e){return typeof e==`string`&&dc.includes(e)}function vb(){try{let e=localStorage.getItem(fb);if(_b(e))return e}catch{}return`balanced`}var yb=[],bb=[],xb=[],Sb=null,Cb=k(0);function wb(e){let t=[],n=new Set;for(let r of e){let e=r?.trim();e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function Tb(e,t,n){let r=wb(n).slice(0,gb),i=new Set(r),a=[],o=new Set;for(let n of[e,t])for(let e of n){let t=e?.trim();!t||i.has(t)||o.has(t)||(o.add(t),a.push(t))}let s=Math.max(0,hb-r.length);return[...a.length>s?a.slice(-s):a,...r]}function Eb(e){if(!e.length)return;let t=new Set(bb),n=new Set(xb);for(let r of e){let e=r?.trim();e&&!t.has(e)&&(n.delete(e),n.add(e))}let r=[...n];xb=r.length>200?r.slice(-200):r}function Db(e){Sb&&(yb=[...Sb.recentCodes],Vb.value=Sb.seed,Sb=null,Cb.value++),bb=wb(e).slice(0,gb),xb=[]}function Ob(e){let t=bb.length?bb:wb(e??[]).slice(0,gb),n=Tb(yb,xb,t),r=Ab();return Sb={seed:r,recentCodes:n},Cb.value++,r}function kb(){yb=[],bb=[],xb=[],Sb=null,Vb.value=Ab(),Cb.value++}function Ab(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function jb(e){try{return localStorage.getItem(e)===`1`}catch{return!1}}function Mb(e,t){try{let n=JSON.parse(localStorage.getItem(e)||`[]`);return Array.isArray(n)?n.filter(e=>typeof e==`string`&&e.length>0).slice(0,t):[]}catch{return[]}}var Nb=sh(`ltx.dismiss`,`dismiss`),Pb=sh(`ltx.dislikeGenre`,`dislike_genre`),Fb=sh(`ltx.dislikeActor`,`dislike_actor`),Ib=k(vb());A(Ib,e=>{let t=_b(e)?e:`balanced`;if(t!==e)Ib.value=t;else try{localStorage.setItem(fb,t)}catch{}});function Lb(e){Ib.value=_b(e)?e:`balanced`}var Rb=k(jb(lb));A(Rb,e=>{try{localStorage.setItem(lb,e?`1`:`0`)}catch{}});var zb=k(jb(ub));A(zb,e=>{try{localStorage.setItem(ub,e?`1`:`0`)}catch{}});var Bb=D(new Set(Mb(db,pb)));A(()=>[...Bb],e=>{try{localStorage.setItem(db,JSON.stringify(e.slice(0,pb)))}catch{}});var Vb=k(Ab()),Hb=k(!1),Ub=k(!1);function Wb(e){if(e===lb)Rb.value=jb(lb);else if(e===ub)zb.value=jb(ub);else if(e===`ltx.rec.style`)Ib.value=vb();else if(e===db){let e=new Set(Mb(db,pb));for(let t of[...Bb])e.has(t)||Bb.delete(t);for(let t of e)Bb.has(t)||Bb.add(t)}}function Gb(e=2e3){let t=new Set;for(let n of Object.values(pg))for(let r of n)if(r&&!t.has(r)&&(t.add(r),t.size>=e))return[...t];return[...t]}function Kb(){let e=K.size,t=H.size,n=Y.size,r=Gb().length;return{added:e,want:t,favActors:n,lists:r,preferred:Bb.size,isColdStart:e===0&&t===0&&n===0&&r===0}}function qb(e){Cb.value;let t=e?.deferredOwned?O(K):K,n=e?.deferredOwned?O(H):H,r=[...t].slice(-5e4),i=[...n].slice(-5e4),a=[...Y].slice(-5e3),o=Gb(2e3),s=[...Nb].slice(-2e3),c=[...Pb].slice(-100),l=[...new Set([...Fb,...X])],u=[...Bb].slice(-20),d=Sb?Sb.seed:Vb.value,f=Sb?Sb.recentCodes:yb,p=_b(Ib.value)?Ib.value:`balanced`;return{...a.length?{favActors:a}:{},...i.length?{wantCodes:i}:{},...r.length?{addedCodes:r}:{},...o.length?{listCodes:o}:{},...s.length?{dismissedCodes:s}:{},...!e?.similarTo&&f.length?{recentCodes:[...f]}:{},...c.length?{dislikedGenres:c}:{},...l.length?{dislikedActors:l}:{},...u.length?{preferredGenres:u}:{},...Rb.value?{includeWanted:!0}:{},...e?.similarTo?{similarTo:e.similarTo,...e.seed?{seed:e.seed}:{}}:{seed:d,style:p},...e?.includeProfile?{includeProfile:!0}:{}}}function Jb(e,t){e&&!Nb.has(e)&&(Nb.add(e),B(I(`recommend.dismissedToast`,{code:e}),6e3,{label:I(`want.undo`),run:()=>{Nb.delete(e),t?.()}}))}function Yb(e){e&&Nb.has(e)&&(Nb.delete(e),B(I(`recommend.undismissedToast`,{code:e}),2600))}function Xb(){Nb.clear()}function Zb(e){return e?Pb.has(e)?(Pb.delete(e),!1):(Pb.add(e),!0):!1}function Qb(e){return e?Fb.has(e)?(Fb.delete(e),!1):(Fb.add(e),!0):!1}function $b(e){if(!e)return!1;if(Bb.has(e))return Bb.delete(e),!1;if(Bb.size>=pb){let e=Bb.values().next().value;e!==void 0&&Bb.delete(e)}return Bb.add(e),!0}var ex=k(!1),tx=`jasna-ltx`,nx=2097152,rx=5e4,ix=128,ax=512,ox=2048,sx=`ltx.resume`,cx=new Set(Ju.map(e=>e.code)),lx=new Set(v_),ux=new Set([`score`,`trending`,`recommend`,`date`,`added`,`size`,`code`,`comments`]),dx=new Set([`all`,`ok`,`pending`]),fx=new Set([`__proto__`,`constructor`,`prototype`]),px=/[\u0000-\u001F\u007F]/,mx=[`cleanNames`,`removeWantedOnDownload`,`askResourceOnDownload`,`downloadSubtitle`,`originalTitle`,`showAdded`,`showDetail`,`showSubtitle`,`hideDownloaded`,`hideWanted`,`dmmCover`,`cleanCover`],hx={cleanNames:!0,removeWantedOnDownload:!1,askResourceOnDownload:!0,downloadSubtitle:!1,originalTitle:!1,showAdded:!0,showDetail:!0,showSubtitle:!0,hideDownloaded:!1,hideWanted:!1,dmmCover:!1,cleanCover:!1},gx={method:`115`,chosen:!1,dir115:``,pikpak:{dir:``},aria2:{rpc:`http://localhost:6800/jsonrpc`,secret:``,dir:``},qbit:{url:`http://localhost:8080`,username:`admin`,password:``,dir:``,category:``},cd2:{url:`http://localhost:19798`,token:``,username:``,password:``,dir:``}},_x=new TextEncoder;function vx(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function Q(e,t){if(typeof e==`string`&&!px.test(e)&&!(e.length>t))return e}function yx(e){let t=Q(e,ax);if(t===void 0)return;let n=t.trim();if(!n)return``;try{let e=new URL(n);return e.protocol!==`http:`&&e.protocol!==`https:`?void 0:n}catch{return}}function bx(e){if(!Array.isArray(e))return;let t=[],n=new Set;for(let r of e){if(t.length>=rx)break;let e=Q(r,ix);if(!e)continue;let i=e.trim();i&&!n.has(i)&&(n.add(i),t.push(i))}return t}function xx(e){if(!vx(e)||typeof e.field!=`string`||!ux.has(e.field)||e.dir!==`asc`&&e.dir!==`desc`)return;let t=e.field===`score`||e.field===`trending`||e.field===`recommend`;return{field:e.field,dir:t?`desc`:e.dir}}function Sx(e){if(!vx(e))return;let t={},n=!1;typeof e.method==`string`&&lx.has(e.method)&&(t.method=e.method,n=!0),typeof e.chosen==`boolean`&&(t.chosen=e.chosen,n=!0);let r=Q(e.dir115,ax);if(r!==void 0&&(t.dir115=r,n=!0),vx(e.pikpak)){let r=Q(e.pikpak.dir,ax);r!==void 0&&(t.pikpak={dir:r},n=!0)}if(vx(e.aria2)){let r={},i=!1,a=yx(e.aria2.rpc),o=Q(e.aria2.secret,ax),s=Q(e.aria2.dir,ax);a!==void 0&&(r.rpc=a,i=!0),o!==void 0&&(r.secret=o,i=!0),s!==void 0&&(r.dir=s,i=!0),i&&(t.aria2=r,n=!0)}if(vx(e.qbit)){let r={},i=!1,a=yx(e.qbit.url),o=Q(e.qbit.username,ax),s=Q(e.qbit.password,ax),c=Q(e.qbit.dir,ax),l=Q(e.qbit.category,ax);a!==void 0&&(r.url=a,i=!0),o!==void 0&&(r.username=o,i=!0),s!==void 0&&(r.password=s,i=!0),c!==void 0&&(r.dir=c,i=!0),l!==void 0&&(r.category=l,i=!0),i&&(t.qbit=r,n=!0)}if(vx(e.cd2)){let r={},i=!1,a=yx(e.cd2.url),o=Q(e.cd2.token,ox),s=Q(e.cd2.username,ax),c=Q(e.cd2.password,ax),l=Q(e.cd2.dir,ax);a!==void 0&&(r.url=a,i=!0),o!==void 0&&(r.token=o,i=!0),s!==void 0&&(r.username=s,i=!0),c!==void 0&&(r.password=c,i=!0),l!==void 0&&(r.dir=l,i=!0),i&&(t.cd2=r,n=!0)}return n?t:void 0}function Cx(e){if(!vx(e))return;let t=Q(e.code,ix),n=t?t.trim():``,r=typeof e.index==`number`&&Number.isFinite(e.index)&&e.index>=0;if(!n&&!r)return;let i=Q(e.actor,ix)?.trim()||null,a=Q(e.query,ax)??``,o=typeof e.status==`string`&&dx.has(e.status)?e.status:`all`,s=typeof e.at==`number`&&Number.isFinite(e.at)&&e.at>=0?Math.floor(e.at):0;return{code:n,index:r?Math.min(Math.floor(e.index),rx):0,previewed:!!e.previewed,query:a,actor:i,sort:xx(e.sort)??{field:`date`,dir:`desc`},want:!!e.want,status:o,at:s}}function wx(e){let t=e.want?.length??0,n=e.added?.length??0,r=e.favActors?.length??0,i=!!(e.favSeen&&Object.keys(e.favSeen).length>0),a=typeof e.favOpen==`boolean`,o=!!(e.prefs&&Object.keys(e.prefs).length>0),s=!!(e.download&&Object.keys(e.download).length>0),c=!!e.sort,l=!!e.resume,u=e.savedLists?.length??0,d=e.listKeys?Object.keys(e.listKeys).length:0,f=e.dismiss?.length??0,p=e.dislikeGenres?.length??0,m=e.dislikeActors?.length??0,h=e.expect?.length??0,g=e.lang??null;return{wantCount:t,addedCount:n,favCount:r,hasFavSeen:i,hasFavOpen:a,hasPrefs:o,hasDownload:s,hasSort:c,hasResume:l,savedListCount:u,ownedListCount:d,dismissCount:f,dislikeGenreCount:p,dislikeActorCount:m,expectCount:h,lang:g,empty:t===0&&n===0&&r===0&&!i&&!a&&!o&&!s&&!c&&!l&&u===0&&d===0&&f===0&&p===0&&m===0&&h===0&&!g}}function Tx(e){if(!e||!e.trim())return{ok:!1,error:`empty`};if(_x.encode(e).length>2097152)return{ok:!1,error:`tooLarge`};let t;try{t=JSON.parse(e)}catch{return{ok:!1,error:`invalidJson`}}if(!vx(t)||t.app!==`jasna-ltx`)return{ok:!1,error:`invalidFormat`};if(t.version!==void 0){if(typeof t.version!=`number`||!Number.isInteger(t.version))return{ok:!1,error:`invalidFormat`};if(t.version!==1)return{ok:!1,error:`unsupportedVersion`}}if(!vx(t.data))return{ok:!1,error:`invalidFormat`};let n=t.data,r={};if(typeof n.lang==`string`&&cx.has(n.lang)&&(r.lang=n.lang),vx(n.prefs)){let e={},t=!1;for(let r of mx)typeof n.prefs[r]==`boolean`&&(e[r]=n.prefs[r],t=!0);typeof n.prefs.hideOwned==`boolean`&&(e.hideDownloaded===void 0&&(e.hideDownloaded=n.prefs.hideOwned,t=!0),e.hideWanted===void 0&&(e.hideWanted=n.prefs.hideOwned,t=!0)),Bu(n.prefs.browseMode)&&(e.browseMode=n.prefs.browseMode,t=!0),Vu(n.prefs.coverMode)&&(e.coverMode=n.prefs.coverMode,t=!0),t&&(r.prefs=e)}let i=Sx(n.download);i&&(r.download=i);let a=bx(n.want);a&&a.length>0&&(r.want=a);let o=bx(n.added);o&&o.length>0&&(r.added=o);let s=bx(n.favActors);if(s&&s.length>0&&(r.favActors=s),vx(n.favSeen)){let e={},t=0;for(let r of Object.keys(n.favSeen)){if(t>=rx)break;if(fx.has(r))continue;let i=Q(r,ix)?.trim();if(!i||fx.has(i))continue;let a=n.favSeen[r];typeof a==`number`&&Number.isFinite(a)&&a>=0&&(Object.defineProperty(e,i,{value:Math.floor(a),enumerable:!0,writable:!0,configurable:!0}),t+=1)}t>0&&(r.favSeen=e)}typeof n.favOpen==`boolean`&&(r.favOpen=n.favOpen);let c=xx(n.sort);c&&(r.sort=c);let l=Cx(n.resume);if(l&&(r.resume=l),Array.isArray(n.savedLists)){let e=n.savedLists.filter(e=>typeof e==`string`&&tg.test(e));e.length>0&&(r.savedLists=[...new Set(e)].slice(0,rx))}let u=bx(n.dismiss);u&&u.length>0&&(r.dismiss=u);let d=bx(n.dislikeGenres);d&&d.length>0&&(r.dislikeGenres=d);let f=bx(n.dislikeActors);f&&f.length>0&&(r.dislikeActors=f);let p=bx(n.blockActors);p&&p.length>0&&(r.blockActors=p);let m=bx(n.expect);if(m&&m.length>0&&(r.expect=m),vx(n.listKeys)){let e={},t=0;for(let r of Object.keys(n.listKeys)){if(t>=rx)break;if(fx.has(r)||!tg.test(r))continue;let i=n.listKeys[r];typeof i==`string`&&ng.test(i)&&(Object.defineProperty(e,r,{value:i,enumerable:!0,writable:!0,configurable:!0}),t+=1)}t>0&&(r.listKeys=e)}let h=wx(r);return h.empty?{ok:!1,error:`emptyData`}:{ok:!0,data:r,exportedAt:Q(t.exportedAt,64)??null,source:Q(t.source,32)??null,summary:h}}function Ex(e){if(!e)return``;try{return new URL(e).origin}catch{return e.trim()}}function Dx(e,t){t&&(G.method=gx.method,G.chosen=gx.chosen,G.dir115=gx.dir115,Object.assign(G.pikpak,gx.pikpak),Object.assign(G.aria2,gx.aria2),Object.assign(G.qbit,gx.qbit),Object.assign(G.cd2,gx.cd2)),e&&(e.method&&(G.method=e.method),e.chosen!==void 0&&(G.chosen=e.chosen),e.dir115!==void 0&&(G.dir115=e.dir115),e.pikpak&&Object.assign(G.pikpak,e.pikpak),e.aria2&&(!t&&e.aria2.rpc!==void 0&&Ex(e.aria2.rpc)!==Ex(G.aria2.rpc)&&e.aria2.secret===void 0&&(G.aria2.secret=``),Object.assign(G.aria2,e.aria2)),e.qbit&&(!t&&e.qbit.url!==void 0&&Ex(e.qbit.url)!==Ex(G.qbit.url)&&e.qbit.password===void 0&&(G.qbit.password=``),Object.assign(G.qbit,e.qbit)),e.cd2&&(!t&&e.cd2.url!==void 0&&Ex(e.cd2.url)!==Ex(G.cd2.url)&&(e.cd2.token===void 0&&(G.cd2.token=``),e.cd2.password===void 0&&(G.cd2.password=``)),Object.assign(G.cd2,e.cd2)))}function Ox(e,t){let n=nm.value,r=[{field:`favActors`,incoming:e.favActors??[],existing:Y,limit:n.favActors},{field:`blockActors`,incoming:e.blockActors??[],existing:X,limit:n.blockActors},{field:`expect`,incoming:e.expect??[],existing:U,limit:n.expect}];for(let e of r)if(t===`replace`){if(e.incoming.length>e.limit)return{field:e.field,count:e.incoming.length,limit:e.limit}}else if(e.incoming.length>0){let t=e.existing.size;for(let n of e.incoming)e.existing.has(n)||t++;if(t>e.limit&&t>e.existing.size)return{field:e.field,count:t,limit:e.limit}}return null}function kx(e,t,n){let r=t===`replace`,i,a;fp(()=>{r&&H.clear();for(let t of e.want??[])H.add(t);r&&K.clear();for(let t of e.added??[])K.add(t),ev.delete(t),q.delete(t);r&&Y.clear();for(let t of e.favActors??[])Y.add(t);r&&X.clear();for(let t of e.blockActors??[])X.add(t);r&&Nb.clear();for(let t of e.dismiss??[])Nb.add(t);r&&Pb.clear();for(let t of e.dislikeGenres??[])Pb.add(t);r&&Fb.clear();for(let t of e.dislikeActors??[])Fb.add(t);r&&U.clear();for(let t of e.expect??[])U.add(t);if((e.favSeen||r)&&Hy(e.favSeen??{},r),(e.savedLists||r)&&n_(e.savedLists??[],r),(e.listKeys||r)&&r_(e.listKeys??{},r),typeof e.favOpen==`boolean`?xy.value=e.favOpen:r&&(xy.value=!0),r&&Object.assign(F,hx,{browseMode:`waterfall`,coverMode:`portrait`}),e.prefs&&Object.assign(F,e.prefs),Dx(e.download,r),e.lang&&rd(e.lang),e.resume)sb(e.resume),i=e.resume;else if(r){try{localStorage.removeItem(sx)}catch{}i=null}if(e.sort)nh(e.sort),a=e.sort;else if(r){let e={field:`score`,dir:`desc`};nh(e),a=e}ch(H),ch(K),ch(Y),ch(X),ch(og),ch(Nb),ch(Pb),ch(Fb),ch(U),Wy()}),i!==void 0&&n?.onResume?.(i),a&&n?.onSort?.(a);let o=!!(e.want?.length||e.added?.length||e.favActors?.length||e.favSeen||e.blockActors?.length||e.savedLists?.length||e.dismiss?.length||e.dislikeGenres?.length||e.dislikeActors?.length||e.expect?.length||e.listKeys);return(r||o)&&jp(t),wx(e)}function Ax(){let e=ab(),t=Vy(),n={lang:Qu.value,prefs:{cleanNames:F.cleanNames,removeWantedOnDownload:F.removeWantedOnDownload,askResourceOnDownload:F.askResourceOnDownload,downloadSubtitle:F.downloadSubtitle,originalTitle:F.originalTitle,showAdded:F.showAdded,showDetail:F.showDetail,showSubtitle:F.showSubtitle,hideDownloaded:F.hideDownloaded,hideWanted:F.hideWanted,dmmCover:F.dmmCover,cleanCover:F.cleanCover,browseMode:F.browseMode,coverMode:F.coverMode},download:{method:G.method,chosen:G.chosen,dir115:G.dir115,pikpak:{...G.pikpak},aria2:{...G.aria2},qbit:{...G.qbit},cd2:{...G.cd2}},want:[...H],added:[...K],favActors:[...Y],favSeen:t,blockActors:[...X],favOpen:xy.value,sort:eh(),savedLists:e_(),listKeys:t_(),dismiss:[...Nb],dislikeGenres:[...Pb],dislikeActors:[...Fb],expect:[...U],...e?{resume:e}:{}};return{app:tx,version:1,exportedAt:new Date().toISOString(),source:`current`,data:n}}var jx=`ltx.disclaimer`;function Mx(){return H.size>0||K.size>0||Y.size>0||X.size>0||og.size>0||Nb.size>0||Pb.size>0||Fb.size>0||U.size>0||Object.keys(Vy()).length>0||Object.keys(t_()).length>0}function Nx(){let e={};H.size>0&&(e.want=[...H]),K.size>0&&(e.added=[...K]),Y.size>0&&(e.favActors=[...Y]),X.size>0&&(e.blockActors=[...X]);let t=Vy();Object.keys(t).length>0&&(e.favSeen=t);let n=e_();n.length>0&&(e.savedLists=n),Nb.size>0&&(e.dismiss=[...Nb]),Pb.size>0&&(e.dislikeGenres=[...Pb]),Fb.size>0&&(e.dislikeActors=[...Fb]),U.size>0&&(e.expect=[...U]);let r=t_();return Object.keys(r).length>0&&(e.listKeys=r),e}function Px(e,t){let{replaceCollections:n,skipOp:r,replayLocalOps:i}=t,a={want:[],added:[],fav_actor:[],fav_seen:[],block_actor:[],saved_list:[],dismiss:[],dislike_genre:[],dislike_actor:[],expect:[]};for(let t of e.collections??[])(n||!r?.(t.kind,t.key,t.updatedAt))&&a[t.kind]?.push(t);if(n&&i&&i.length>0){let t={want:new Map,added:new Map,fav_actor:new Map,fav_seen:new Map,block_actor:new Map,saved_list:new Map,dismiss:new Map,dislike_genre:new Map,dislike_actor:new Map,expect:new Map};for(let n of e.collections??[])t[n.kind]?.set(n.key,n);for(let e of i){let n=t[e.kind];if(!n)continue;let r=n.get(e.key);if(e.kind===`fav_seen`&&!e.deleted&&r&&!r.deleted){let t=Number.parseInt(r.meta??``,10),i=Number.parseInt(e.meta??``,10),a=Math.max(Number.isFinite(t)?t:0,Number.isFinite(i)?i:0);n.set(e.key,{...e,meta:String(a),updatedAt:Math.max(r.updatedAt,e.updatedAt)})}else(!r||e.updatedAt>=r.updatedAt)&&n.set(e.key,e)}for(let e of Object.keys(a))a[e]=[...t[e].values()]}if((n||a.want.length>0)&&V(H,a.want,n),n||a.added.length>0){V(K,a.added,n);for(let e of a.added)e.deleted||(ev.delete(e.key),q.delete(e.key))}(n||a.fav_actor.length>0)&&V(Y,a.fav_actor,n),(n||a.fav_seen.length>0)&&Uy(a.fav_seen,n),(n||a.block_actor.length>0)&&V(X,a.block_actor,n),(n||a.saved_list.length>0)&&V(og,a.saved_list,n),(n||a.dismiss.length>0)&&V(Nb,a.dismiss,n),(n||a.dislike_genre.length>0)&&V(Pb,a.dislike_genre,n),(n||a.dislike_actor.length>0)&&V(Fb,a.dislike_actor,n),(n||a.expect.length>0)&&V(U,a.expect,n)}function Fx(e){switch(e){case`ltx.want`:lh(H);break;case`ltx.added115`:lh(K);break;case`ltx.favActors`:lh(Y);break;case`ltx.blockedActors`:lh(X);break;case`ltx.favSeen`:Gy();break;case`ltx.favOpen`:Cy();break;case`ltx.blockedOpen`:wy();break;case`ltx.prefs`:Ku();break;case`ltx.theme`:tb();break;case`ltx.download`:k_();break;case`ltx.sort`:rh();break;case`ltx.resume`:cb();break;case`ltx.lang`:id();break;case`ltx.disclaimer`:try{let e=localStorage.getItem(jx);e&&ep.onDisclaimer?.(e)}catch{}break;case`ltx.lists.saved`:lh(og);break;case`ltx.lists.keys`:case`ltx.lists.ownedIndex`:fg(e);break;case`ltx.dismiss`:lh(Nb);break;case`ltx.dislikeGenre`:lh(Pb);break;case`ltx.dislikeActor`:lh(Fb);break;case`ltx.expect`:lh(U);break;case`ltx.rec.includeWanted`:case`ltx.rec.coldDismissed`:case`ltx.rec.preferredGenres`:Wb(e);break;case Kv:gy();break;case qv:dy()}}function Ix(){fp(()=>{V(H,[],!0),V(K,[],!0),V(Y,[],!0),V(X,[],!0),V(og,[],!0),V(Nb,[],!0),V(Pb,[],!0),V(Fb,[],!0),V(U,[],!0),ev.clear(),q.clear(),Py(),Pg(),af()})}var Lx=!1;function Rx(){Lx||(Lx=!0,pp({hasNonEmptyLocalData:Mx,exportSafeCloudSnapshot:Nx,clearLocalAccountData:Ix,applyRemoteState:Px,handleStorageEvent:Fx,refreshOwnedListsIfLoaded:async()=>{bg.value&&await Kg()}}))}Rx();var zx=[`ok`,`pending`],Bx=[`ed2k`,`magnet`],Vx=/\/playlist\/?$/,Hx=/\/movie\/([^/?#]+)\/?$/i,Ux=/^[0-9A-Z][0-9A-Z._-]{0,63}$/;function Wx(e){return e!==null&&cc.includes(e)}function Gx(e){return e!==null&&lc.includes(e)}function Kx(e){return e!==null&&uc.includes(e)}function qx(e){return Vx.test(e)}function Jx(e){let t=Hx.exec(e);if(!t)return null;try{let e=decodeURIComponent(t[1]).trim().toUpperCase();return Ux.test(e)?e:null}catch{return null}}function Yx(e){return qx(e)?e.replace(Vx,`/`)||`/`:Hx.test(e)?e.replace(Hx,`/`)||`/`:e}function Xx(e){let t=e.trim().toUpperCase();return`/movie/${encodeURIComponent(t)}`}function Zx(e){let t=new URLSearchParams(location.search),n=t.get(`status`),r=t.get(`type`),i=Jx(location.pathname);if(i)return{q:``,actor:null,favs:!1,status:`all`,genres:[],maker:null,type:null,sub:!1,solo:!1,t98:!1,fourK:!1,downloaded:!1,dateFrom:null,dateTo:null,dateField:`date`,want:!1,lists:!1,list:null,movie:i,similar:null,trending:!1,trendWindow:null,scoreWindow:null};let a=qx(location.pathname),o=(a?t.get(`id`)??t.get(`list`):t.get(`list`))?.trim()??``,s=tg.test(o)?o:null,c=a&&!s,l=t.get(`similar`)?.trim()??``,u=t.get(`trend`)?.trim()??null,d=(t.get(`window`)??t.get(`trendWindow`))?.trim()??null,f=Wx(u)?u:null,p=!c&&(f!==null||t.get(`sort`)===`trending`),m=p?f??(Wx(d)?d:null):null,h=t.get(`scoreWindow`)?.trim()??null,g=!c&&!p&&Gx(h)?h:null,_=t.get(`actor`)||null,v=t.get(`dateFrom`),y=t.get(`dateTo`),b=t.get(`dateField`),x=Lu(v)?v:null,S=Lu(y)?y:null;if(x&&S&&x>S){let e=x;x=S,S=e}let C=Kx(b)?b:`date`;return{q:t.get(`q`)??``,actor:_,favs:!_&&!c&&t.get(`favs`)===`1`,status:zx.includes(n)?n:`all`,genres:t.getAll(`genre`).filter(e),maker:t.get(`maker`)||null,type:Bx.includes(r)?r:null,sub:t.get(`sub`)===`1`,solo:t.get(`solo`)===`1`,t98:t.get(`t98`)===`1`,fourK:t.get(`4k`)===`1`,downloaded:t.get(`downloaded`)===`1`,dateFrom:x,dateTo:S,dateField:C,want:!s&&!c&&location.hash===`#want`,lists:c,list:s,movie:null,similar:!s&&!c&&l&&l.length<=128?l:null,trending:p,trendWindow:m,scoreWindow:g}}function Qx(e){if(e.movie)return Xx(e.movie);if(e.lists)return`/playlist`;let t=new URLSearchParams;e.list&&t.set(`id`,e.list),e.similar&&t.set(`similar`,e.similar),e.trending&&!e.similar?(t.set(`sort`,`trending`),e.trendWindow&&t.set(`window`,e.trendWindow)):!e.similar&&e.scoreWindow&&e.scoreWindow!==`24h`&&t.set(`scoreWindow`,e.scoreWindow),e.actor?t.set(`actor`,e.actor):e.favs&&t.set(`favs`,`1`),e.q&&t.set(`q`,e.q),e.status!==`all`&&t.set(`status`,e.status);for(let n of e.genres)t.append(`genre`,n);e.maker&&t.set(`maker`,e.maker),e.type&&t.set(`type`,e.type),e.sub&&t.set(`sub`,`1`),e.solo&&t.set(`solo`,`1`),e.t98&&t.set(`t98`,`1`),e.fourK&&t.set(`4k`,`1`),e.downloaded&&t.set(`downloaded`,`1`),e.dateFrom&&t.set(`dateFrom`,e.dateFrom),e.dateTo&&t.set(`dateTo`,e.dateTo),(e.dateFrom||e.dateTo)&&e.dateField===`added`&&t.set(`dateField`,`added`);let n=t.toString();return`${e.list?`/playlist`:Yx(location.pathname)}${n?`?${n}`:``}${e.want?`#want`:``}`}var $x=`https://ltxlib.dpdns.org`,eS=`${$x}/og-image.png`,tS=`index,follow,max-image-preview:large`,nS=`noindex,nofollow`;function rS(){try{if(location.protocol===`http:`||location.protocol===`https:`)return location.origin}catch{}return $x}function $(e,t){document.querySelector(e)?.setAttribute(`content`,t)}function iS(e){document.querySelector(`link[rel="canonical"]`)?.setAttribute(`href`,e)}function aS(e){let t=document.querySelector(`script[type="application/ld+json"]`);if(t)try{t.textContent=JSON.stringify(e)}catch{}}function oS(e,t){let n=[...e.trim()];return n.length<=t?n.join(``):`${n.slice(0,Math.max(1,t-1)).join(``).trimEnd()}…`}function sS(e,t){return`${e}/?actor=${encodeURIComponent(t)}`}var cS={"zh-CN":`Jasna-LTX 资源库：按番号、标题、女优、片商与分类检索作品，查看封面、评分与截图，并推送至 115、PikPak、aria2、qBittorrent 或 CloudDrive2。`,"zh-TW":`Jasna-LTX 資源庫：按番號、標題、女優、片商與分類檢索作品，查看封面、評分與截圖，並推送至 115、PikPak、aria2、qBittorrent 或 CloudDrive2。`,en:`Jasna-LTX Library: search by code, title, actress, studio, or genre. View covers, ratings, and screenshots, or send to 115, PikPak, aria2, qBittorrent, or CloudDrive2.`,ja:`Jasna-LTX ライブラリ：品番・タイトル・女優・メーカー・ジャンルで検索し、表紙・評価・画像を確認して 115・PikPak・aria2・qBittorrent・CloudDrive2 へ送信できます。`,ko:`Jasna-LTX 라이브러리: 품번, 제목, 배우, 제작사, 장르별로 작품을 검색하고 표지, 평점, 스크린샷을 확인하거나 115, PikPak, aria2, qBittorrent, CloudDrive2로 전송하세요.`},lS={"zh-CN":`首页`,"zh-TW":`首頁`,en:`Home`,ja:`ホーム`,ko:`홈`},uS={"zh-CN":{label:`片单广场`,title:`片单广场 - Jasna-LTX 资源库`,desc:`浏览 Jasna-LTX 热门公开片单与精选合集。`},"zh-TW":{label:`片單廣場`,title:`片單廣場 - Jasna-LTX 資源庫`,desc:`瀏覽 Jasna-LTX 熱門公開片單與精選合集。`},en:{label:`Playlists`,title:`Playlists - Jasna-LTX Library`,desc:`Explore curated public movie playlists on Jasna-LTX Library.`},ja:{label:`プレイリスト`,title:`プレイリスト - Jasna-LTX ライブラリ`,desc:`Jasna-LTX ライブラリの人気公開プレイリスト一覧。`},ko:{label:`플레이리스트`,title:`플레이리스트 - Jasna-LTX 라이브러리`,desc:`Jasna-LTX 라이브러리의 인기 공개 플레이리스트 목록.`}};function dS(e,t,n,r){return e===`zh-CN`||e===`zh-TW`?n>0?`${t} 作品合集 (${n}部) - ${r}`:`${t} - ${r}`:e===`ja`?n>0?`${t} 出演作品 (${n}本) - ${r}`:`${t} - ${r}`:e===`ko`?n>0?`${t} 출연작 (${n}편) - ${r}`:`${t} - ${r}`:n>0?`${t} Movies (${n}) - ${r}`:`${t} - ${r}`}function fS(e,t,n,r,i){return e===`zh-CN`?`${t} 在 ${i} 收录 ${n} 部作品${r.length?`，代表番号：${r.join(`、`)}`:``}，查看高清封面、评分、截图与完整片目。`:e===`zh-TW`?`${t} 在 ${i} 收錄 ${n} 部作品${r.length?`，代表番號：${r.join(`、`)}`:``}，查看高清封面、評分、截圖與完整片目。`:e===`ja`?`${i} で ${t} の出演作品 ${n} 本を収録${r.length?`（代表品番：${r.join(`・`)}）`:``}。表紙・評価・プレビューを確認できます。`:e===`ko`?`${i}에서 ${t} 출연작 ${n}편을 확인하세요${r.length?` (대표 품번: ${r.join(`, `)})`:``}. 표지, 평점, 스크린샷을 제공합니다.`:`Browse ${n} movies starring ${t} on ${i}${r.length?`, including ${r.join(`, `)}`:``}. View covers, ratings, and previews.`}function pS(e,t){return{"@type":`WebSite`,"@id":`${e}/#website`,name:t,alternateName:[`Jasna-LTX`,`LTX`],url:`${e}/`,potentialAction:{"@type":`SearchAction`,target:`${e}/?q={search_term_string}`,"query-input":`required name=search_term_string`}}}var mS={};function hS(e){let t=rS(),n=`Jasna-LTX ${I(`app.brand`)}`,r=cS[e],i=`${t}/`;document.title=n,iS(i),$(`meta[name="robots"]`,tS),$(`meta[name="description"]`,r),$(`meta[property="og:type"]`,`website`),$(`meta[property="og:title"]`,n),$(`meta[property="og:description"]`,r),$(`meta[property="og:url"]`,i),$(`meta[property="og:image"]`,eS),$(`meta[name="twitter:title"]`,n),$(`meta[name="twitter:description"]`,r),$(`meta[name="twitter:image"]`,eS),aS({"@context":`https://schema.org`,"@graph":[pS(t,n),{"@type":`CollectionPage`,name:n,description:r,url:i,isPartOf:{"@id":`${t}/#website`},inLanguage:[`zh-CN`,`zh-TW`,`en`,`ja`,`ko`]}]})}function gS(e){let t=rS(),n=`Jasna-LTX ${I(`app.brand`)}`,r=uS[e],i=`${t}/playlist`;document.title=r.title,iS(i),$(`meta[name="robots"]`,tS),$(`meta[name="description"]`,r.desc),$(`meta[property="og:type"]`,`website`),$(`meta[property="og:title"]`,r.title),$(`meta[property="og:description"]`,r.desc),$(`meta[property="og:url"]`,i),$(`meta[property="og:image"]`,eS),$(`meta[name="twitter:title"]`,r.title),$(`meta[name="twitter:description"]`,r.desc),$(`meta[name="twitter:image"]`,eS),aS({"@context":`https://schema.org`,"@graph":[pS(t,n),{"@type":`CollectionPage`,name:r.title,description:r.desc,url:i,isPartOf:{"@id":`${t}/#website`}},{"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:lS[e],item:`${t}/`},{"@type":`ListItem`,position:2,name:r.label,item:i}]}]})}function _S(e,t,n,r){let i=rS(),a=`Jasna-LTX ${I(`app.brand`)}`,o=sS(i,t),s=Ml.get(t)??r??n.length,c=s>0,l=dS(e,t,s,a),u=n.slice(0,6).map(e=>e.code),d=c?fS(e,t,s,u,a).slice(0,220):`${t} - ${a}`,f=Vd(Pl[t])||Vd(n[0]?.cover)||eS;if(document.title=l,iS(o),$(`meta[name="robots"]`,c?tS:nS),$(`meta[name="description"]`,d),$(`meta[property="og:type"]`,c?`profile`:`website`),$(`meta[property="og:title"]`,l),$(`meta[property="og:description"]`,d),$(`meta[property="og:url"]`,o),$(`meta[property="og:image"]`,f),$(`meta[name="twitter:title"]`,l),$(`meta[name="twitter:description"]`,d),$(`meta[name="twitter:image"]`,f),!c){aS({"@context":`https://schema.org`,"@type":`WebPage`,name:l,url:o});return}let p=n.slice(0,12).map((e,t)=>({"@type":`ListItem`,position:t+1,url:`${i}${Xx(e.code)}`,name:`${e.code} ${dd(e)||e.code}`}));aS({"@context":`https://schema.org`,"@graph":[pS(i,a),{"@type":`ProfilePage`,name:l,description:d,url:o,isPartOf:{"@id":`${i}/#website`},mainEntity:{"@type":`Person`,name:t,url:o,image:f}},{"@type":`ItemList`,name:l,numberOfItems:s,itemListElement:p},{"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:lS[e],item:`${i}/`},{"@type":`ListItem`,position:2,name:t,item:o}]}]})}function vS(e,t,n,r=!1){let i=rS(),a=`Jasna-LTX ${I(`app.brand`)}`,o=`${i}${Xx(t)}`;if(!n){let e=`${t} - ${a}`,n=I(`detail.seoLoadingDesc`,{code:t});document.title=e,iS(o),$(`meta[name="robots"]`,r?nS:tS),$(`meta[name="description"]`,n),$(`meta[property="og:type"]`,r?`website`:`video.movie`),$(`meta[property="og:title"]`,e),$(`meta[property="og:description"]`,n),$(`meta[property="og:url"]`,o),$(`meta[property="og:image"]`,eS),$(`meta[name="twitter:title"]`,e),$(`meta[name="twitter:description"]`,n),$(`meta[name="twitter:image"]`,eS);return}let s=dd(n)||n.code,c=s===n.code?``:oS(s,38),l=c?`${n.code} ${c} - ${a}`:`${n.code} - ${a}`,u=(n.genres??[]).filter(e=>e in Fl).map(e=>fd(Fl[e],e)).filter(Boolean),d=n.actors.filter(e=>e&&e!==`（未知女优）`),f=n.title&&n.title!==s&&n.title!==n.code?oS(n.title,44):``,p=oS([n.code,a,s===n.code?``:oS(s,44),d.length?`${I(`detail.actors`)}: ${d.slice(0,4).join(` / `)}`:``,n.maker?`${I(`detail.maker`)}: ${n.maker}`:``,n.date?`${I(`detail.date`)}: ${n.date}`:``,u.length?u.slice(0,5).join(` · `):``,f].filter(Boolean).join(` · `),200),m=Vd(n.cover)||eS,h=Vd(n.shot),g=h&&h!==m?[m,h]:m;document.title=l,iS(o),$(`meta[name="robots"]`,tS),$(`meta[name="description"]`,p),$(`meta[property="og:type"]`,`video.movie`),$(`meta[property="og:title"]`,l),$(`meta[property="og:description"]`,p),$(`meta[property="og:url"]`,o),$(`meta[property="og:image"]`,m),$(`meta[name="twitter:title"]`,l),$(`meta[name="twitter:description"]`,p),$(`meta[name="twitter:image"]`,m);let _=[...new Set([n.code,n.title,n.title_zh].filter(e=>!!e&&e!==s))],v={"@type":`Movie`,name:s,identifier:n.code,url:o,description:p,image:g,isPartOf:{"@id":`${i}/#website`}};_.length&&(v.alternateName=_.length===1?_[0]:_),n.date&&(v.datePublished=n.date),d.length&&(v.actor=d.map(e=>({"@type":`Person`,name:e,url:sS(i,e)}))),n.director&&(v.director={"@type":`Person`,name:n.director}),n.maker&&(v.productionCompany={"@type":`Organization`,name:n.maker}),u.length&&(v.genre=u),n.score!=null&&n.votes>0&&(v.aggregateRating={"@type":`AggregateRating`,ratingValue:Number(n.score.toFixed(2)),bestRating:5,worstRating:1,ratingCount:n.votes});let y=d[0]??null,b=[{"@type":`ListItem`,position:1,name:lS[e],item:`${i}/`},...y?[{"@type":`ListItem`,position:2,name:y,item:sS(i,y)}]:[],{"@type":`ListItem`,position:y?3:2,name:n.code,item:o}];aS({"@context":`https://schema.org`,"@graph":[pS(i,a),v,{"@type":`BreadcrumbList`,itemListElement:b}]})}function yS(e,t){t.code?vS(e,t.code,t.item??null,!!t.notFound):t.lists?gS(e):t.actor&&t.actor!==`（未知女优）`?_S(e,t.actor,t.actorItems??[],t.actorTotal):hS(e)}function bS(e){mS=e,yS(Qu.value,e)}td(e=>{yS(e,mS)});var xS=`ltx.sideCollapsed`;function SS(){try{return localStorage.getItem(xS)===`1`}catch{return!1}}var CS=k(SS());typeof document<`u`&&document.documentElement.classList.toggle(`side-collapsed`,CS.value);function wS(e){typeof document<`u`&&document.documentElement.classList.toggle(`side-collapsed`,e),CS.value=e;try{localStorage.setItem(xS,e?`1`:`0`)}catch{}}async function TS(e,t={}){let n=t.retries??2,r=t.retryDelayMs??250,i;for(let t=0;t<=n;t++)try{return await e()}catch(e){i=e,t<n&&await new Promise(e=>setTimeout(e,r*(t+1)))}throw t.onFailure?.(i),i}function ES(e,t){return Rr({loader:()=>TS(e,t),timeout:15e3})}var DS={settings:`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,star:`<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,calendar:`<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,drive:`<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>`,hash:`<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>`,arrowDown:`<path d="M12 5v14M19 12l-7 7-7-7"/>`,arrowUp:`<path d="M12 19V5M5 12l7-7 7 7"/>`,heart:`<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>`,heartCrack:`<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 13-1-1 2-2-3-3 2-2" fill="none"/>`,cloud:`<path d="M12 13v8M8 17l4 4 4-4"/><path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29"/>`,check:`<path d="M20 6 9 17l-5-5"/>`,eye:`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,eyeOff:`<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>`,close:`<path d="M18 6 6 18M6 6l12 12"/>`,more:`<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>`,stop:`<rect x="6" y="6" width="12" height="12" rx="2"/>`,retry:`<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>`,undo:`<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>`,history:`<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>`,search:`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`,shield:`<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,globe:`<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,chevronLeft:`<path d="m15 18-6-6 6-6"/>`,chevronRight:`<path d="m9 18 6-6-6-6"/>`,users:`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>`,user:`<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,copy:`<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,layers:`<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>`,filter:`<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>`,tag:`<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor"/>`,dice:`<rect x="3" y="3" width="18" height="18" rx="3"/><g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></g>`,trash:`<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>`,thumbUp:`<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>`,thumbDown:`<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>`,message:`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`,external:`<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>`,download:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>`,upload:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>`,bookmark:`<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>`,list:`<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="3.5" cy="18" r="1" fill="currentColor" stroke="none"/>`,listPlus:`<path d="M3 6h15M3 12h11M3 18h7M15 18h6M18 15v6"/>`,share:`<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>`,edit:`<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>`,lock:`<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,key:`<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>`,mail:`<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`,moon:`<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,monitor:`<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>`,link:`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,checkSquare:`<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>`,portrait:`<rect x="6" y="3" width="12" height="18" rx="2"/>`,landscape:`<rect x="3" y="6" width="18" height="12" rx="2"/>`,panelLeft:`<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>`,sparkles:`<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/>`,ban:`<circle cx="12" cy="12" r="9"/><path d="m5.64 5.64 12.72 12.72"/>`,compass:`<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,flame:`<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,trendingUp:`<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>`,alertTriangle:`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>`,changelog:`<path d="M16 4 8 8H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3l8 4V4z"/><path d="M7 14v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4"/><path d="M19.5 8a4.5 4.5 0 0 1 0 6"/>`,send:`<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7z"/>`,zoomIn:`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>`,bell:`<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>`,home:`<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>`},OS=[`width`,`height`,`fill`],kS=[`href`],AS=`http://www.w3.org/2000/svg`,jS=new Set,MS=null;function NS(){return typeof document>`u`||!document.body?null:(MS&&MS.isConnected||(MS=document.createElementNS(AS,`svg`),MS.setAttribute(`class`,`ltx-sprite`),MS.setAttribute(`aria-hidden`,`true`),MS.setAttribute(`width`,`0`),MS.setAttribute(`height`,`0`),document.body.appendChild(MS),jS.clear()),MS)}function PS(e){let t=NS();if(!t||jS.has(e))return;jS.add(e);let n=document.createElementNS(AS,`symbol`);n.id=`i-${e}`,n.setAttribute(`viewBox`,`0 0 24 24`),n.innerHTML=DS[e],t.appendChild(n)}var FS=kr({__name:`Icon`,props:{name:{},size:{default:16},filled:{type:Boolean,default:!1}},setup(e){let t=e;return A(()=>t.name,PS,{immediate:!0}),(t,n)=>(Na(),Ra(`svg`,{class:`icon`,width:e.size,height:e.size,viewBox:`0 0 24 24`,fill:e.filled?`currentColor`:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[Wa(`use`,{href:`#i-${e.name}`},null,8,kS)],8,OS))}}),IS=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},LS=IS(FS,[[`__scopeId`,`data-v-225cf96a`]]),RS=1e3,zS=60*RS,BS=60*zS,VS=24*BS,HS=[{ms:365*VS,short:`y`,key:`time.years`},{ms:30*VS,short:`M`,key:`time.months`},{ms:VS,short:`d`,key:`time.days`},{ms:BS,short:`h`,key:`time.hours`},{ms:zS,short:`m`,key:`time.minutes`},{ms:RS,short:`s`,key:`time.seconds`}],US=k(Date.now()),WS=setInterval(()=>{typeof document<`u`&&document.hidden||(US.value=Date.now())},zS);typeof WS==`object`&&`unref`in WS&&WS.unref(),typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{!document.hidden&&Date.now()-US.value>=zS&&(US.value=Date.now())});function GS(e){let t=Math.max(0,US.value-e),n=HS.find(e=>t>=e.ms)??HS[HS.length-1];return{n:Math.floor(t/n.ms),unit:n}}function KS(e){let{n:t,unit:n}=GS(e);return`${t}${n.short}`}function qS(e){let{n:t,unit:n}=GS(e);return I(n.key,{n:t})}var JS=`ltx.announcement.dismissed`;function YS(e){return`${e.id}:${e.updated_at||e.published_at||0}`}function XS(e){try{return localStorage.getItem(JS)===YS(e)}catch{return!1}}function ZS(e){try{localStorage.setItem(JS,YS(e))}catch{}}function QS(e,t){return e?e.translations?.[t]?.trim()||e.content.trim():``}async function $S(){let e=(await sf(`/api/announcement`))?.announcement;return!e||typeof e.id!=`number`||typeof e.content!=`string`||!e.content.trim()?null:e}var eC=/[぀-ヿ]/,tC=e=>eC.test(e)?`ja`:void 0,nC=new Set(`AEGE.AKDL.DANDY.DLDSS.DRPT.DVDES.FNS.FSDSS.FSET.FTAV.HAWA.HBAD.HNAMH.IENF.INDI.KIRE.MSFH.MTALL.NAMH.NAMHVR.NHDTA.NHDTB.NHDTC.NOSKN.PFT.PIH.RCTD.SDAB.SDAM.SDDE.SDEN.SDJS.SDMT.SDMU.SDNM.SDSI.SGKI.STAR.STARS.START.SUN.SVDVD.SVFLA.SVMGM.SVVRT.SW.SYBI`.split(`.`)),rC=new Set([`ABP`,`ABS`,`BGN`,`CHN`,`DOCP`,`EDD`,`EIKR`,`EVO`,`FRD`,`GNAB`,`INU`,`JBS`,`JOB`,`MAS`,`MEK`,`PXH`,`SGA`,`SRS`,`TEM`,`WAT`,`YRZ`]);function iC(e){let t=/^([A-Za-z]+)-?(\d+)$/.exec(e);if(!t)return[];let n=t[1].toUpperCase(),r=`${n.toLowerCase()}${t[2].padStart(5,`0`)}`;return(nC.has(n)?[`1${r}`]:rC.has(n)?[`118${r}`]:[r,`1${r}`,`118${r}`]).map(e=>`https://pics.dmm.co.jp/digital/video/${e}/${e}pl.jpg`)}var aC=(e,t)=>e.includes(`.dmm.co.jp/`)&&t.naturalWidth<t.naturalHeight;function oC(e){if(!e)return!1;try{let{protocol:t,hostname:n}=new URL(e);if(t!==`https:`&&t!==`http:`)return!1;let r=n.toLowerCase();return r===`dmm.co.jp`||r.endsWith(`.dmm.co.jp`)}catch{return!1}}function sC(e){return oC(e)&&/p[slt]\.jpg([?#].*)?$/i.test(e)?e.replace(/p[slt]\.jpg([?#].*)?$/i,`ps.jpg$1`):``}var cC=2e3,lC=D(new Map),uC=D(new Map),dC=D(new Map),fC=D(new Set),pC=D(new Set);function mC(e,t,n){for(e.delete(t),e.set(t,n);e.size>cC;){let t=e.keys().next().value;if(t===void 0)break;e.delete(t)}}function hC(e,t){for(e.delete(t),e.add(t);e.size>cC;){let t=e.values().next().value;if(t===void 0)break;e.delete(t)}}function gC(e){let t=new Set,n=[];for(let r of e){let e=Vd(r);e&&!t.has(e)&&(t.add(e),n.push(e))}return n}var _C=e=>{if(e.waiting)return``;let t=Vd(e.cover);if(F.dmmCover){let n=dC.get(e.code);if(n)return n;if(oC(t))return t;if(!fC.has(e.code)){let t=iC(e.code)[0];if(t)return t}return t}return lC.get(e.code)??t};function vC(e){let t=k(0),n=M(()=>{let t=e();if(t.waiting)return[];if(F.dmmCover){let e=dC.get(t.code);return e?[e]:oC(t.cover)?[t.cover]:fC.has(t.code)?t.cover?[t.cover]:[]:gC([...iC(t.code),t.cover])}let n=lC.get(t.code);return n?[n]:gC([t.cover,...iC(t.code)])}),r=M(()=>n.value[t.value]??``);A(()=>`${e().code}\0${+!!e().waiting}\0${+!!F.dmmCover}`,()=>{t.value=0});function i(e){let r=n.value[t.value+1];F.dmmCover&&(!r||!oC(r))?(hC(fC,e),t.value=0):t.value++}let a=()=>{let n=r.value;n&&oC(n)?i(e().code):t.value++};function o(n){let a=r.value,o=e();return aC(a,n.target)?(i(o.code),!1):(oC(a)?(fC.delete(o.code),mC(dC,o.code,a),!F.dmmCover&&a!==o.cover&&mC(lC,o.code,a),t.value=0):!F.dmmCover&&a!==o.cover&&(mC(lC,o.code,a),t.value=0),!0)}return{src:r,onLoad:o,onError:a}}function yC(e,t){let n=new Set,r=[];for(let i of e){let e=Vd(i);e&&e!==t&&!n.has(e)&&(n.add(e),r.push({url:e,phase:`fallback`}))}return r}function bC(e){let t=k(0),n=M(()=>{let t=e();if(t.waiting)return[];let n=[dC.get(t.code),lC.get(t.code),t.cover].find(e=>!!(e&&sC(e))),r=uC.get(t.code);if(r)return[{url:r,phase:`portrait`},...yC([t.cover,n],r)];if(!pC.has(t.code)){if(n){let e=sC(n);return[{url:e,phase:`portrait`},...yC([t.cover,n],e)]}let e=iC(t.code);if(e.length)return[...e.map(e=>({url:e,phase:`probe`})),...yC([t.cover])]}return yC([t.cover,n])}),r=M(()=>n.value[t.value]),i=M(()=>r.value?.url??``),a=M(()=>r.value?.phase??`none`);A(()=>`${e().code}\0${e().cover}\0${n.value[0]?.url??``}`,()=>{t.value=0});function o(e){let r=n.value[t.value+1];r&&r.phase!==`fallback`||hC(pC,e)}function s(){let i=r.value;if(!i||i.phase===`fallback`)return;let a=e().code;hC(pC,a),uC.has(a)&&uC.delete(a);let o=n.value.findIndex(e=>e.phase===`fallback`);t.value=o>=0?o:n.value.length}function c(){let n=r.value;if(!n)return;let i=e().code;if(n.phase===`portrait`){if(hC(pC,i),uC.has(i)){uC.delete(i),t.value=0;return}}else n.phase===`probe`&&o(i);t.value++}function l(n){let i=r.value;if(!i)return!1;let a=e().code,s=n.target;return i.phase===`probe`?aC(i.url,s)?(o(a),t.value++,!1):(mC(dC,a,i.url),t.value=0,!1):i.phase===`portrait`?(mC(uC,a,i.url),!0):!aC(i.url,s)||(t.value++,!1)}return{src:i,phase:a,onLoad:l,onError:c,skipToFallback:s}}function xC(e){return e.waiting||pC.has(e.code)?!1:uC.has(e.code)?!0:!!([dC.get(e.code),lC.get(e.code),e.cover].find(e=>!!(e&&sC(e)))||iC(e.code).length)}function SC(e,t=3){if(!e.length||t<=0)return[];let n=[],r=[];for(let i of e)if(!i.waiting){if(xC(i)){if(n.push(i),n.length>=t)return n}else i.cover&&r.push(i)}for(let e of r)if(n.push(e),n.length>=t)return n;return n.length?n:e.filter(e=>!e.waiting).slice(0,t)}function CC(e,t){let n=k(),r=null;A(e,async e=>{await kn();let t=n.value;t&&(e&&!t.open?(r=document.activeElement,document.documentElement.style.overflow=`hidden`,t.showModal(),$p()):!e&&t.open&&t.close())},{immediate:!0});function i(){document.querySelector(`dialog[open]`)||(document.documentElement.style.overflow=``),r?.focus(),r=null,t()}return{dlg:n,onDialogClose:i}}var wC=1200,TC=88,EC=2,DC=1.5,OC=1,kC=3,AC=2.5,jC=16/9,MC=2,NC=1024,PC=83,FC=2,IC=190,LC=1,RC=1,zC=3,BC=/(?:^|\/\/|\.)javstore\.net\//i;function VC(e,t){if(e<320||t<200)return null;let n=e/wC,r=Math.round(TC*n),i=t-r;if(i<100)return null;let a=e/MC,o=(e-EC*n)/MC/jC+DC*n,s=Math.max(1,Math.round(i/o));if(s<2&&i/e<.7)return null;let c=i/s,l=OC*n,u=kC*n,d=AC*n,f=a-l-u,p=c-d*2;if(f<=20||p<=20)return null;let m=f/e,h=p/t,g=f/p,_=[];for(let n=0;n<s;n++){let i=(r+n*c+d)/t;for(let t=0;t<MC;t++){let n=t===0?l:t*a+u;_.push({index:_.length,x:n/e,y:i,w:m,h,ar:g})}}return{tiles:_,cols:MC,rows:s}}function HC(e,t){if(e<320||t<200)return null;let n=e/NC,r=Math.round(PC*n),i=t-r;if(i<100)return null;let a=FC*n,o=e-a*2;if(o<=60)return null;let s=IC*n,c=Math.max(1,Math.round(i/s));if(c<2||i/e<.7)return null;let l=o/zC,u=i/c,d=LC*n,f=RC*n,p=l-d*2,m=u-f*2;if(p<=20||m<=20)return null;let h=p/e,g=m/t,_=p/m,v=[];for(let n=0;n<c;n++){let i=(r+n*u+f)/t;for(let t=0;t<zC;t++){let n=a+t*l+d;v.push({index:v.length,x:n/e,y:i,w:h,h:g,ar:_})}}return{tiles:v,cols:zC,rows:c}}function UC(e,t,n){return BC.test(e)||t===NC&&Math.abs(n-1983)<=20?HC(t,n):VC(t,n)}var WC=`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,GC=12e3,KC=null;function qC(){return window.turnstile?Promise.resolve(window.turnstile):KC??=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=WC,n.async=!0;let r=!1,i=window.setTimeout(()=>o(Error(`script timeout`)),GC),a=()=>{window.clearTimeout(i),n.onload=null,n.onerror=null},o=e=>{r||(r=!0,a(),KC=null,n.remove(),t(e))};n.onload=()=>{r||(window.turnstile?(r=!0,a(),e(window.turnstile)):o(Error(`no turnstile`)))},n.onerror=()=>o(Error(`script failed`)),document.head.append(n)})}async function JC(e){try{return(await Qc(`${N}/api/verify`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`},body:JSON.stringify({token:e})})).ok}catch{return!1}}var YC=2;function XC(e,t,n){e.innerHTML=`<div class="boot human-check"><div class="hc-widget"></div><p class="hc-err" role="alert" hidden></p><button type="button" hidden></button></div>`;let r=e.querySelector(`.hc-widget`),i=e.querySelector(`.hc-err`),a=e.querySelector(`button`);a.textContent=I(`app.retry`),a.addEventListener(`click`,()=>XC(e,t,n),{once:!0});let o=e=>{i.textContent=e,i.hidden=!1,a.hidden=!1};qC().then(e=>{let i=``,a=0,s=()=>a>=YC?!1:(a++,e.reset(i),!0);i=e.render(r,{sitekey:t,action:`gate`,theme:Qy.value,callback:async e=>{if(await JC(e))return n();o(I(`app.gateFailed`)),s()},"error-callback":()=>{o(I(`app.gateFailed`))},"expired-callback":()=>{s()||o(I(`app.gateFailed`))}})},()=>o(I(`app.gateScript`)))}async function ZC(e,t=``){return L(`/api/suggestions`,{body:e,hp:t,client:of()})}var QC={empty:`changelog.feedbackErrEmpty`,tooLong:`changelog.feedbackTooLong`,junk:`changelog.feedbackErrJunk`,cooldown:`changelog.feedbackErrCooldown`,rate:`changelog.feedbackErrRate`,dup:`changelog.feedbackErrDup`,blocked:`changelog.feedbackErrBlocked`,full:`changelog.feedbackErrFull`,origin:`comments.errOrigin`};function $C(e){return e instanceof Qd&&e.reason&&QC[e.reason]?I(QC[e.reason],{n:e.retryAfter??0,max:500}):e.message}export{Lb as $,Xa as $a,jl as $i,Yh as $n,Xf as $r,zv as $t,ex as A,nu as Aa,Md as Ai,Ug as An,Dm as Ar,fy as At,Fb as B,ic as Ba,Ju as Bi,pg as Bn,B as Br,J as Bt,bS as C,ru as Ca,Gd as Ci,Qg as Cn,an as Co,Hm as Cr,cy as Ct,nx as D,Ou as Da,zd as Di,Fg as Dn,Bm as Dr,Yv as Dt,Qx as E,ju as Ea,Od as Ei,Dg as En,ke as Eo,Im as Er,oy as Et,mb as F,sc as Fa,Id as Fi,yg as Fn,lm as Fr,Bv as Ft,Rb as G,rs as Ga,dd as Gi,Zg as Gn,Ip as Gr,Gv as Gt,Jb as H,qs as Ha,fd as Hi,Kg as Hn,zf as Hr,kv as Ht,qb as I,dc as Ia,Vd as Ii,bg as In,im as Ir,tv as It,Hb as J,Da as Ja,ud as Ji,$h as Jn,Xp as Jr,Z_ as Jt,Bb as K,ec as Ka,rd as Ki,Ig as Kn,Gp as Kr,R_ as Kt,Db as L,lc as La,Sd as Li,xg as Ln,Sm as Lr,Y_ as Lt,Tx as M,Tl as Ma,Rd as Mi,gg as Mn,tm as Mr,hy as Mt,Rx as N,hl as Na,Bd as Ni,mg as Nn,rm as Nr,v_ as Nt,kx as O,Au as Oa,Fd as Oi,$g as On,Vm as Or,my as Ot,wx as P,bl as Pa,Ld as Pi,hg as Pn,um as Pr,o_ as Pt,kb as Q,za as Qa,Lu as Qi,Fh as Qn,Bf as Qr,Nv as Qt,Xb as R,cc as Ra,xd as Ri,Rg as Rn,ym as Rr,Fv as Rt,CS as S,Rl as Sa,Kd as Si,Yg as Sn,O as So,Rm as Sr,ty as St,Zx as T,ku as Ta,Xd as Ti,qg as Tn,me as To,Lm as Tr,ay as Tt,Nb as U,Vs as Ua,Qu as Ui,og as Un,Hp as Ur,gv as Ut,Pb as V,zs as Va,gd as Vi,_g as Vn,Zp as Vr,nv as Vt,Ub as W,Rs as Wa,pd as Wi,cg as Wn,Up as Wr,Hv as Wt,Ib as X,M as Xa,zu as Xi,Hh as Xn,Jp as Xr,S_ as Xt,Kb as Y,dr as Ya,F as Yi,Qh as Yn,zp as Yr,Uv as Yt,Eb as Z,Wa as Za,Ru as Zi,Lh as Zn,$f as Zr,I_ as Zt,KS as _,hu as _a,L as _i,Sg as _n,Wn as _o,nh as _r,zy as _t,UC as a,Mu as aa,qp as ai,z_ as an,wo as ao,zh as ar,sb as at,ES as b,wu as ba,Df as bi,lg as bn,k as bo,Wm as br,Fy as bt,SC as c,Il as ca,R as ci,Mv as cn,Zr as co,Uh as cr,Zy as ct,tC as d,su as da,Qd as di,hv as dn,ci as do,Eh as dr,Sy as dt,Ml as ea,Zf as ei,Av as en,Ra as eo,Gh as er,Qb as et,ZS as f,Fu as fa,of as fi,q as fn,li as fo,H as fr,Ry as ft,qS as g,Wl as ga,sf as gi,Tg as gn,Un as go,ah as gr,By as gt,QS as h,Su as ha,Tf as hi,Eg as hn,A as ho,eh as hr,xy as ht,XC as i,Nl as ia,Wp as ii,L_ as in,kr as io,U as ir,ab as it,Ax as j,Hl as ja,Dd as ji,W as jn,nm as jr,py as jt,Ox as k,yu as ka,Pd as ki,vg as kn,wm as kr,uy as kt,vC as l,xu as la,Kp as li,Vv as ln,Jr as lo,Th as lr,vy as lt,XS as m,Al as ma,Of as mi,Cg as mn,Ii as mo,gh as mr,Ay as mt,$C as n,Fl as na,Mp as ni,A_ as nn,Ja as no,Ih as nr,$b as nt,CC as o,Pu as oa,Vp as oi,G as on,gi as oo,Bh as or,Qy as ot,$S as p,Dl as pa,wf as pi,Wv as pn,ai as po,Ch as pr,Y as pt,Ob as q,Qs as qa,I as qi,Xg as qn,Lp as qr,ev as qt,qC as r,El as ra,Rp as ri,P_ as rn,j as ro,Ph as rr,Yb as rt,_C as s,Nu as sa,ep as si,B_ as sn,kn as so,Wh as sr,eb as st,ZC as t,Pl as ta,Bp as ti,M_ as tn,Ya as to,Dh as tr,Zb as tt,bC as u,bu as ua,tp as ui,b_ as un,Na as uo,wh as ur,X as ut,LS as v,Cu as va,Ef as vi,wg as vn,en as vo,Zm as vr,Ly as vt,Xx as w,Du as wa,qd as wi,Jg as wn,ye as wo,Fm as wr,ey as wt,wS as x,Ll as xa,Wd as xi,Bg as xn,tn as xo,zm as xr,ny as xt,IS as y,Tu as ya,Zd as yi,Mg as yn,D as yo,Nm as yr,My as yt,zb as z,zo as za,bd as zi,Lg as zn,em as zr,K as zt};