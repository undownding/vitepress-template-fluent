const dt=function(){if(typeof globalThis<"u")return globalThis;if(typeof global<"u")return global;if(typeof self<"u")return self;if(typeof window<"u")return window;try{return new Function("return this")()}catch{return{}}}();dt.trustedTypes===void 0&&(dt.trustedTypes={createPolicy:(e,t)=>t});const Oi={configurable:!1,enumerable:!1,writable:!1};dt.FAST===void 0&&Reflect.defineProperty(dt,"FAST",Object.assign({value:Object.create(null)},Oi));const te=dt.FAST;if(te.getById===void 0){const e=Object.create(null);Reflect.defineProperty(te,"getById",Object.assign({value(t,r){let i=e[t];return i===void 0&&(i=r?e[t]=r():null),i}},Oi))}const Yt=Object.freeze([]);function Bi(){const e=new WeakMap;return function(t){let r=e.get(t);if(r===void 0){let i=Reflect.getPrototypeOf(t);for(;r===void 0&&i!==null;)r=e.get(i),i=Reflect.getPrototypeOf(i);r=r===void 0?[]:r.slice(0),e.set(t,r)}return r}}const sr=dt.FAST.getById(1,()=>{const e=[],t=[];function r(){if(t.length)throw t.shift()}function i(o){try{o.call()}catch(a){t.push(a),setTimeout(r,0)}}function n(){let a=0;for(;a<e.length;)if(i(e[a]),a++,a>1024){for(let u=0,c=e.length-a;u<c;u++)e[u]=e[u+a];e.length-=a,a=0}e.length=0}function s(o){e.length<1&&dt.requestAnimationFrame(n),e.push(o)}return Object.freeze({enqueue:s,process:n})}),Ni=dt.trustedTypes.createPolicy("fast-html",{createHTML:e=>e});let or=Ni;const Zt=`fast-${Math.random().toString(36).substring(2,8)}`,Hi=`${Zt}{`,Cr=`}${Zt}`,m=Object.freeze({supportsAdoptedStyleSheets:Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype,setHTMLPolicy(e){if(or!==Ni)throw new Error("The HTML policy can only be set once.");or=e},createHTML(e){return or.createHTML(e)},isMarker(e){return e&&e.nodeType===8&&e.data.startsWith(Zt)},extractDirectiveIndexFromMarker(e){return parseInt(e.data.replace(`${Zt}:`,""))},createInterpolationPlaceholder(e){return`${Hi}${e}${Cr}`},createCustomAttributePlaceholder(e,t){return`${e}="${this.createInterpolationPlaceholder(t)}"`},createBlockPlaceholder(e){return`<!--${Zt}:${e}-->`},queueUpdate:sr.enqueue,processUpdates:sr.process,nextUpdate(){return new Promise(sr.enqueue)},setAttribute(e,t,r){r==null?e.removeAttribute(t):e.setAttribute(t,r)},setBooleanAttribute(e,t,r){r?e.setAttribute(t,""):e.removeAttribute(t)},removeChildNodes(e){for(let t=e.firstChild;t!==null;t=e.firstChild)e.removeChild(t)},createTemplateWalker(e){return document.createTreeWalker(e,133,null,!1)}});class $r{constructor(t,r){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.source=t,this.sub1=r}has(t){return this.spillover===void 0?this.sub1===t||this.sub2===t:this.spillover.indexOf(t)!==-1}subscribe(t){const r=this.spillover;if(r===void 0){if(this.has(t))return;if(this.sub1===void 0){this.sub1=t;return}if(this.sub2===void 0){this.sub2=t;return}this.spillover=[this.sub1,this.sub2,t],this.sub1=void 0,this.sub2=void 0}else r.indexOf(t)===-1&&r.push(t)}unsubscribe(t){const r=this.spillover;if(r===void 0)this.sub1===t?this.sub1=void 0:this.sub2===t&&(this.sub2=void 0);else{const i=r.indexOf(t);i!==-1&&r.splice(i,1)}}notify(t){const r=this.spillover,i=this.source;if(r===void 0){const n=this.sub1,s=this.sub2;n!==void 0&&n.handleChange(i,t),s!==void 0&&s.handleChange(i,t)}else for(let n=0,s=r.length;n<s;++n)r[n].handleChange(i,t)}}class Mi{constructor(t){this.subscribers={},this.sourceSubscribers=null,this.source=t}notify(t){var r;const i=this.subscribers[t];i!==void 0&&i.notify(t),(r=this.sourceSubscribers)===null||r===void 0||r.notify(t)}subscribe(t,r){var i;if(r){let n=this.subscribers[r];n===void 0&&(this.subscribers[r]=n=new $r(this.source)),n.subscribe(t)}else this.sourceSubscribers=(i=this.sourceSubscribers)!==null&&i!==void 0?i:new $r(this.source),this.sourceSubscribers.subscribe(t)}unsubscribe(t,r){var i;if(r){const n=this.subscribers[r];n!==void 0&&n.unsubscribe(t)}else(i=this.sourceSubscribers)===null||i===void 0||i.unsubscribe(t)}}const D=te.getById(2,()=>{const e=/(:|&&|\|\||if)/,t=new WeakMap,r=m.queueUpdate;let i,n=c=>{throw new Error("Must call enableArrayObservation before observing arrays.")};function s(c){let h=c.$fastController||t.get(c);return h===void 0&&(Array.isArray(c)?h=n(c):t.set(c,h=new Mi(c))),h}const o=Bi();class a{constructor(h){this.name=h,this.field=`_${h}`,this.callback=`${h}Changed`}getValue(h){return i!==void 0&&i.watch(h,this.name),h[this.field]}setValue(h,v){const b=this.field,S=h[b];if(S!==v){h[b]=v;const w=h[this.callback];typeof w=="function"&&w.call(h,S,v),s(h).notify(this.name)}}}class u extends $r{constructor(h,v,b=!1){super(h,v),this.binding=h,this.isVolatileBinding=b,this.needsRefresh=!0,this.needsQueue=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}observe(h,v){this.needsRefresh&&this.last!==null&&this.disconnect();const b=i;i=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;const S=this.binding(h,v);return i=b,S}disconnect(){if(this.last!==null){let h=this.first;for(;h!==void 0;)h.notifier.unsubscribe(this,h.propertyName),h=h.next;this.last=null,this.needsRefresh=this.needsQueue=!0}}watch(h,v){const b=this.last,S=s(h),w=b===null?this.first:{};if(w.propertySource=h,w.propertyName=v,w.notifier=S,S.subscribe(this,v),b!==null){if(!this.needsRefresh){let I;i=void 0,I=b.propertySource[b.propertyName],i=this,h===I&&(this.needsRefresh=!0)}b.next=w}this.last=w}handleChange(){this.needsQueue&&(this.needsQueue=!1,r(this))}call(){this.last!==null&&(this.needsQueue=!0,this.notify(this))}records(){let h=this.first;return{next:()=>{const v=h;return v===void 0?{value:void 0,done:!0}:(h=h.next,{value:v,done:!1})},[Symbol.iterator]:function(){return this}}}}return Object.freeze({setArrayObserverFactory(c){n=c},getNotifier:s,track(c,h){i!==void 0&&i.watch(c,h)},trackVolatile(){i!==void 0&&(i.needsRefresh=!0)},notify(c,h){s(c).notify(h)},defineProperty(c,h){typeof h=="string"&&(h=new a(h)),o(c).push(h),Reflect.defineProperty(c,h.name,{enumerable:!0,get:function(){return h.getValue(this)},set:function(v){h.setValue(this,v)}})},getAccessors:o,binding(c,h,v=this.isVolatileBinding(c)){return new u(c,h,v)},isVolatileBinding(c){return e.test(c.toString())}})});function z(e,t){D.defineProperty(e,t)}const _r=te.getById(3,()=>{let e=null;return{get(){return e},set(t){e=t}}});class ee{constructor(){this.index=0,this.length=0,this.parent=null,this.parentContext=null}get event(){return _r.get()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}static setEvent(t){_r.set(t)}}D.defineProperty(ee.prototype,"index");D.defineProperty(ee.prototype,"length");const Jt=Object.seal(new ee);class Vr{constructor(){this.targetIndex=0}}class zi extends Vr{constructor(){super(...arguments),this.createPlaceholder=m.createInterpolationPlaceholder}}class ji extends Vr{constructor(t,r,i){super(),this.name=t,this.behavior=r,this.options=i}createPlaceholder(t){return m.createCustomAttributePlaceholder(this.name,t)}createBehavior(t){return new this.behavior(t,this.options)}}function Jn(e,t){this.source=e,this.context=t,this.bindingObserver===null&&(this.bindingObserver=D.binding(this.binding,this,this.isBindingVolatile)),this.updateTarget(this.bindingObserver.observe(e,t))}function Kn(e,t){this.source=e,this.context=t,this.target.addEventListener(this.targetName,this)}function ts(){this.bindingObserver.disconnect(),this.source=null,this.context=null}function es(){this.bindingObserver.disconnect(),this.source=null,this.context=null;const e=this.target.$fastView;e!==void 0&&e.isComposed&&(e.unbind(),e.needsBindOnly=!0)}function rs(){this.target.removeEventListener(this.targetName,this),this.source=null,this.context=null}function is(e){m.setAttribute(this.target,this.targetName,e)}function ns(e){m.setBooleanAttribute(this.target,this.targetName,e)}function ss(e){if(e==null&&(e=""),e.create){this.target.textContent="";let t=this.target.$fastView;t===void 0?t=e.create():this.target.$fastTemplate!==e&&(t.isComposed&&(t.remove(),t.unbind()),t=e.create()),t.isComposed?t.needsBindOnly&&(t.needsBindOnly=!1,t.bind(this.source,this.context)):(t.isComposed=!0,t.bind(this.source,this.context),t.insertBefore(this.target),this.target.$fastView=t,this.target.$fastTemplate=e)}else{const t=this.target.$fastView;t!==void 0&&t.isComposed&&(t.isComposed=!1,t.remove(),t.needsBindOnly?t.needsBindOnly=!1:t.unbind()),this.target.textContent=e}}function os(e){this.target[this.targetName]=e}function as(e){const t=this.classVersions||Object.create(null),r=this.target;let i=this.version||0;if(e!=null&&e.length){const n=e.split(/\s+/);for(let s=0,o=n.length;s<o;++s){const a=n[s];a!==""&&(t[a]=i,r.classList.add(a))}}if(this.classVersions=t,this.version=i+1,i!==0){i-=1;for(const n in t)t[n]===i&&r.classList.remove(n)}}class Ir extends zi{constructor(t){super(),this.binding=t,this.bind=Jn,this.unbind=ts,this.updateTarget=is,this.isBindingVolatile=D.isVolatileBinding(this.binding)}get targetName(){return this.originalTargetName}set targetName(t){if(this.originalTargetName=t,t!==void 0)switch(t[0]){case":":if(this.cleanedTargetName=t.substr(1),this.updateTarget=os,this.cleanedTargetName==="innerHTML"){const r=this.binding;this.binding=(i,n)=>m.createHTML(r(i,n))}break;case"?":this.cleanedTargetName=t.substr(1),this.updateTarget=ns;break;case"@":this.cleanedTargetName=t.substr(1),this.bind=Kn,this.unbind=rs;break;default:this.cleanedTargetName=t,t==="class"&&(this.updateTarget=as);break}}targetAtContent(){this.updateTarget=ss,this.unbind=es}createBehavior(t){return new ls(t,this.binding,this.isBindingVolatile,this.bind,this.unbind,this.updateTarget,this.cleanedTargetName)}}class ls{constructor(t,r,i,n,s,o,a){this.source=null,this.context=null,this.bindingObserver=null,this.target=t,this.binding=r,this.isBindingVolatile=i,this.bind=n,this.unbind=s,this.updateTarget=o,this.targetName=a}handleChange(){this.updateTarget(this.bindingObserver.observe(this.source,this.context))}handleEvent(t){ee.setEvent(t);const r=this.binding(this.source,this.context);ee.setEvent(null),r!==!0&&t.preventDefault()}}let ar=null;class Rr{addFactory(t){t.targetIndex=this.targetIndex,this.behaviorFactories.push(t)}captureContentBinding(t){t.targetAtContent(),this.addFactory(t)}reset(){this.behaviorFactories=[],this.targetIndex=-1}release(){ar=this}static borrow(t){const r=ar||new Rr;return r.directives=t,r.reset(),ar=null,r}}function cs(e){if(e.length===1)return e[0];let t;const r=e.length,i=e.map(o=>typeof o=="string"?()=>o:(t=o.targetName||t,o.binding)),n=(o,a)=>{let u="";for(let c=0;c<r;++c)u+=i[c](o,a);return u},s=new Ir(n);return s.targetName=t,s}const us=Cr.length;function qi(e,t){const r=t.split(Hi);if(r.length===1)return null;const i=[];for(let n=0,s=r.length;n<s;++n){const o=r[n],a=o.indexOf(Cr);let u;if(a===-1)u=o;else{const c=parseInt(o.substring(0,a));i.push(e.directives[c]),u=o.substring(a+us)}u!==""&&i.push(u)}return i}function Gr(e,t,r=!1){const i=t.attributes;for(let n=0,s=i.length;n<s;++n){const o=i[n],a=o.value,u=qi(e,a);let c=null;u===null?r&&(c=new Ir(()=>a),c.targetName=o.name):c=cs(u),c!==null&&(t.removeAttributeNode(o),n--,s--,e.addFactory(c))}}function hs(e,t,r){const i=qi(e,t.textContent);if(i!==null){let n=t;for(let s=0,o=i.length;s<o;++s){const a=i[s],u=s===0?t:n.parentNode.insertBefore(document.createTextNode(""),n.nextSibling);typeof a=="string"?u.textContent=a:(u.textContent=" ",e.captureContentBinding(a)),n=u,e.targetIndex++,u!==t&&r.nextNode()}e.targetIndex--}}function ds(e,t){const r=e.content;document.adoptNode(r);const i=Rr.borrow(t);Gr(i,e,!0);const n=i.behaviorFactories;i.reset();const s=m.createTemplateWalker(r);let o;for(;o=s.nextNode();)switch(i.targetIndex++,o.nodeType){case 1:Gr(i,o);break;case 3:hs(i,o,s);break;case 8:m.isMarker(o)&&i.addFactory(t[m.extractDirectiveIndexFromMarker(o)])}let a=0;(m.isMarker(r.firstChild)||r.childNodes.length===1&&t.length)&&(r.insertBefore(document.createComment(""),r.firstChild),a=-1);const u=i.behaviorFactories;return i.release(),{fragment:r,viewBehaviorFactories:u,hostBehaviorFactories:n,targetOffset:a}}const lr=document.createRange();class fs{constructor(t,r){this.fragment=t,this.behaviors=r,this.source=null,this.context=null,this.firstChild=t.firstChild,this.lastChild=t.lastChild}appendTo(t){t.appendChild(this.fragment)}insertBefore(t){if(this.fragment.hasChildNodes())t.parentNode.insertBefore(this.fragment,t);else{const r=this.lastChild;if(t.previousSibling===r)return;const i=t.parentNode;let n=this.firstChild,s;for(;n!==r;)s=n.nextSibling,i.insertBefore(n,t),n=s;i.insertBefore(r,t)}}remove(){const t=this.fragment,r=this.lastChild;let i=this.firstChild,n;for(;i!==r;)n=i.nextSibling,t.appendChild(i),i=n;t.appendChild(r)}dispose(){const t=this.firstChild.parentNode,r=this.lastChild;let i=this.firstChild,n;for(;i!==r;)n=i.nextSibling,t.removeChild(i),i=n;t.removeChild(r);const s=this.behaviors,o=this.source;for(let a=0,u=s.length;a<u;++a)s[a].unbind(o)}bind(t,r){const i=this.behaviors;if(this.source!==t)if(this.source!==null){const n=this.source;this.source=t,this.context=r;for(let s=0,o=i.length;s<o;++s){const a=i[s];a.unbind(n),a.bind(t,r)}}else{this.source=t,this.context=r;for(let n=0,s=i.length;n<s;++n)i[n].bind(t,r)}}unbind(){if(this.source===null)return;const t=this.behaviors,r=this.source;for(let i=0,n=t.length;i<n;++i)t[i].unbind(r);this.source=null}static disposeContiguousBatch(t){if(t.length!==0){lr.setStartBefore(t[0].firstChild),lr.setEndAfter(t[t.length-1].lastChild),lr.deleteContents();for(let r=0,i=t.length;r<i;++r){const n=t[r],s=n.behaviors,o=n.source;for(let a=0,u=s.length;a<u;++a)s[a].unbind(o)}}}}class Wr{constructor(t,r){this.behaviorCount=0,this.hasHostBehaviors=!1,this.fragment=null,this.targetOffset=0,this.viewBehaviorFactories=null,this.hostBehaviorFactories=null,this.html=t,this.directives=r}create(t){if(this.fragment===null){let c;const h=this.html;if(typeof h=="string"){c=document.createElement("template"),c.innerHTML=m.createHTML(h);const b=c.content.firstElementChild;b!==null&&b.tagName==="TEMPLATE"&&(c=b)}else c=h;const v=ds(c,this.directives);this.fragment=v.fragment,this.viewBehaviorFactories=v.viewBehaviorFactories,this.hostBehaviorFactories=v.hostBehaviorFactories,this.targetOffset=v.targetOffset,this.behaviorCount=this.viewBehaviorFactories.length+this.hostBehaviorFactories.length,this.hasHostBehaviors=this.hostBehaviorFactories.length>0}const r=this.fragment.cloneNode(!0),i=this.viewBehaviorFactories,n=new Array(this.behaviorCount),s=m.createTemplateWalker(r);let o=0,a=this.targetOffset,u=s.nextNode();for(let c=i.length;o<c;++o){const h=i[o],v=h.targetIndex;for(;u!==null;)if(a===v){n[o]=h.createBehavior(u);break}else u=s.nextNode(),a++}if(this.hasHostBehaviors){const c=this.hostBehaviorFactories;for(let h=0,v=c.length;h<v;++h,++o)n[o]=c[h].createBehavior(t)}return new fs(r,n)}render(t,r,i){typeof r=="string"&&(r=document.getElementById(r)),i===void 0&&(i=r);const n=this.create(i);return n.bind(t,Jt),n.appendTo(r),n}}const ps=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;function A(e,...t){const r=[];let i="";for(let n=0,s=e.length-1;n<s;++n){const o=e[n];let a=t[n];if(i+=o,a instanceof Wr){const u=a;a=()=>u}if(typeof a=="function"&&(a=new Ir(a)),a instanceof zi){const u=ps.exec(o);u!==null&&(a.targetName=u[2])}a instanceof Vr?(i+=a.createPlaceholder(r.length),r.push(a)):i+=a}return i+=e[e.length-1],new Wr(i,r)}class H{constructor(){this.targets=new WeakSet}addStylesTo(t){this.targets.add(t)}removeStylesFrom(t){this.targets.delete(t)}isAttachedTo(t){return this.targets.has(t)}withBehaviors(...t){return this.behaviors=this.behaviors===null?t:this.behaviors.concat(t),this}}H.create=(()=>{if(m.supportsAdoptedStyleSheets){const e=new Map;return t=>new gs(t,e)}return e=>new ys(e)})();function Ar(e){return e.map(t=>t instanceof H?Ar(t.styles):[t]).reduce((t,r)=>t.concat(r),[])}function Ui(e){return e.map(t=>t instanceof H?t.behaviors:null).reduce((t,r)=>r===null?t:(t===null&&(t=[]),t.concat(r)),null)}const _i=Symbol("prependToAdoptedStyleSheets");function Gi(e){const t=[],r=[];return e.forEach(i=>(i[_i]?t:r).push(i)),{prepend:t,append:r}}let Wi=(e,t)=>{const{prepend:r,append:i}=Gi(t);e.adoptedStyleSheets=[...r,...e.adoptedStyleSheets,...i]},Qi=(e,t)=>{e.adoptedStyleSheets=e.adoptedStyleSheets.filter(r=>t.indexOf(r)===-1)};if(m.supportsAdoptedStyleSheets)try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),Wi=(e,t)=>{const{prepend:r,append:i}=Gi(t);e.adoptedStyleSheets.splice(0,0,...r),e.adoptedStyleSheets.push(...i)},Qi=(e,t)=>{for(const r of t){const i=e.adoptedStyleSheets.indexOf(r);i!==-1&&e.adoptedStyleSheets.splice(i,1)}}}catch{}class gs extends H{constructor(t,r){super(),this.styles=t,this.styleSheetCache=r,this._styleSheets=void 0,this.behaviors=Ui(t)}get styleSheets(){if(this._styleSheets===void 0){const t=this.styles,r=this.styleSheetCache;this._styleSheets=Ar(t).map(i=>{if(i instanceof CSSStyleSheet)return i;let n=r.get(i);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(i),r.set(i,n)),n})}return this._styleSheets}addStylesTo(t){Wi(t,this.styleSheets),super.addStylesTo(t)}removeStylesFrom(t){Qi(t,this.styleSheets),super.removeStylesFrom(t)}}let vs=0;function bs(){return`fast-style-class-${++vs}`}class ys extends H{constructor(t){super(),this.styles=t,this.behaviors=null,this.behaviors=Ui(t),this.styleSheets=Ar(t),this.styleClass=bs()}addStylesTo(t){const r=this.styleSheets,i=this.styleClass;t=this.normalizeTarget(t);for(let n=0;n<r.length;n++){const s=document.createElement("style");s.innerHTML=r[n],s.className=i,t.append(s)}super.addStylesTo(t)}removeStylesFrom(t){t=this.normalizeTarget(t);const r=t.querySelectorAll(`.${this.styleClass}`);for(let i=0,n=r.length;i<n;++i)t.removeChild(r[i]);super.removeStylesFrom(t)}isAttachedTo(t){return super.isAttachedTo(this.normalizeTarget(t))}normalizeTarget(t){return t===document?document.body:t}}const Ce=Object.freeze({locate:Bi()}),ms={toView(e){return e?"true":"false"},fromView(e){return!(e==null||e==="false"||e===!1||e===0)}},kt={toView(e){if(e==null)return null;const t=e*1;return isNaN(t)?null:t.toString()},fromView(e){if(e==null)return null;const t=e*1;return isNaN(t)?null:t}};class Ve{constructor(t,r,i=r.toLowerCase(),n="reflect",s){this.guards=new Set,this.Owner=t,this.name=r,this.attribute=i,this.mode=n,this.converter=s,this.fieldName=`_${r}`,this.callbackName=`${r}Changed`,this.hasCallback=this.callbackName in t.prototype,n==="boolean"&&s===void 0&&(this.converter=ms)}setValue(t,r){const i=t[this.fieldName],n=this.converter;n!==void 0&&(r=n.fromView(r)),i!==r&&(t[this.fieldName]=r,this.tryReflectToAttribute(t),this.hasCallback&&t[this.callbackName](i,r),t.$fastController.notify(this.name))}getValue(t){return D.track(t,this.name),t[this.fieldName]}onAttributeChangedCallback(t,r){this.guards.has(t)||(this.guards.add(t),this.setValue(t,r),this.guards.delete(t))}tryReflectToAttribute(t){const r=this.mode,i=this.guards;i.has(t)||r==="fromView"||m.queueUpdate(()=>{i.add(t);const n=t[this.fieldName];switch(r){case"reflect":const s=this.converter;m.setAttribute(t,this.attribute,s!==void 0?s.toView(n):n);break;case"boolean":m.setBooleanAttribute(t,this.attribute,n);break}i.delete(t)})}static collect(t,...r){const i=[];r.push(Ce.locate(t));for(let n=0,s=r.length;n<s;++n){const o=r[n];if(o!==void 0)for(let a=0,u=o.length;a<u;++a){const c=o[a];typeof c=="string"?i.push(new Ve(t,c)):i.push(new Ve(t,c.property,c.attribute,c.mode,c.converter))}}return i}}function g(e,t){let r;function i(n,s){arguments.length>1&&(r.property=s),Ce.locate(n.constructor).push(r)}if(arguments.length>1){r={},i(e,t);return}return r=e===void 0?{}:e,i}const Qr={mode:"open"},Xr={},Fr=te.getById(4,()=>{const e=new Map;return Object.freeze({register(t){return e.has(t.type)?!1:(e.set(t.type,t),!0)},getByType(t){return e.get(t)}})});class Be{constructor(t,r=t.definition){typeof r=="string"&&(r={name:r}),this.type=t,this.name=r.name,this.template=r.template;const i=Ve.collect(t,r.attributes),n=new Array(i.length),s={},o={};for(let a=0,u=i.length;a<u;++a){const c=i[a];n[a]=c.attribute,s[c.name]=c,o[c.attribute]=c}this.attributes=i,this.observedAttributes=n,this.propertyLookup=s,this.attributeLookup=o,this.shadowOptions=r.shadowOptions===void 0?Qr:r.shadowOptions===null?void 0:Object.assign(Object.assign({},Qr),r.shadowOptions),this.elementOptions=r.elementOptions===void 0?Xr:Object.assign(Object.assign({},Xr),r.elementOptions),this.styles=r.styles===void 0?void 0:Array.isArray(r.styles)?H.create(r.styles):r.styles instanceof H?r.styles:H.create([r.styles])}get isDefined(){return!!Fr.getByType(this.type)}define(t=customElements){const r=this.type;if(Fr.register(this)){const i=this.attributes,n=r.prototype;for(let s=0,o=i.length;s<o;++s)D.defineProperty(n,i[s]);Reflect.defineProperty(r,"observedAttributes",{value:this.observedAttributes,enumerable:!0})}return t.get(this.name)||t.define(this.name,r,this.elementOptions),this}}Be.forType=Fr.getByType;const Xi=new WeakMap,ws={bubbles:!0,composed:!0,cancelable:!0};function cr(e){return e.shadowRoot||Xi.get(e)||null}class Lr extends Mi{constructor(t,r){super(t),this.boundObservables=null,this.behaviors=null,this.needsInitialization=!0,this._template=null,this._styles=null,this._isConnected=!1,this.$fastController=this,this.view=null,this.element=t,this.definition=r;const i=r.shadowOptions;if(i!==void 0){const s=t.attachShadow(i);i.mode==="closed"&&Xi.set(t,s)}const n=D.getAccessors(t);if(n.length>0){const s=this.boundObservables=Object.create(null);for(let o=0,a=n.length;o<a;++o){const u=n[o].name,c=t[u];c!==void 0&&(delete t[u],s[u]=c)}}}get isConnected(){return D.track(this,"isConnected"),this._isConnected}setIsConnected(t){this._isConnected=t,D.notify(this,"isConnected")}get template(){return this._template}set template(t){this._template!==t&&(this._template=t,this.needsInitialization||this.renderTemplate(t))}get styles(){return this._styles}set styles(t){this._styles!==t&&(this._styles!==null&&this.removeStyles(this._styles),this._styles=t,!this.needsInitialization&&t!==null&&this.addStyles(t))}addStyles(t){const r=cr(this.element)||this.element.getRootNode();if(t instanceof HTMLStyleElement)r.append(t);else if(!t.isAttachedTo(r)){const i=t.behaviors;t.addStylesTo(r),i!==null&&this.addBehaviors(i)}}removeStyles(t){const r=cr(this.element)||this.element.getRootNode();if(t instanceof HTMLStyleElement)r.removeChild(t);else if(t.isAttachedTo(r)){const i=t.behaviors;t.removeStylesFrom(r),i!==null&&this.removeBehaviors(i)}}addBehaviors(t){const r=this.behaviors||(this.behaviors=new Map),i=t.length,n=[];for(let s=0;s<i;++s){const o=t[s];r.has(o)?r.set(o,r.get(o)+1):(r.set(o,1),n.push(o))}if(this._isConnected){const s=this.element;for(let o=0;o<n.length;++o)n[o].bind(s,Jt)}}removeBehaviors(t,r=!1){const i=this.behaviors;if(i===null)return;const n=t.length,s=[];for(let o=0;o<n;++o){const a=t[o];if(i.has(a)){const u=i.get(a)-1;u===0||r?i.delete(a)&&s.push(a):i.set(a,u)}}if(this._isConnected){const o=this.element;for(let a=0;a<s.length;++a)s[a].unbind(o)}}onConnectedCallback(){if(this._isConnected)return;const t=this.element;this.needsInitialization?this.finishInitialization():this.view!==null&&this.view.bind(t,Jt);const r=this.behaviors;if(r!==null)for(const[i]of r)i.bind(t,Jt);this.setIsConnected(!0)}onDisconnectedCallback(){if(!this._isConnected)return;this.setIsConnected(!1);const t=this.view;t!==null&&t.unbind();const r=this.behaviors;if(r!==null){const i=this.element;for(const[n]of r)n.unbind(i)}}onAttributeChangedCallback(t,r,i){const n=this.definition.attributeLookup[t];n!==void 0&&n.onAttributeChangedCallback(this.element,i)}emit(t,r,i){return this._isConnected?this.element.dispatchEvent(new CustomEvent(t,Object.assign(Object.assign({detail:r},ws),i))):!1}finishInitialization(){const t=this.element,r=this.boundObservables;if(r!==null){const n=Object.keys(r);for(let s=0,o=n.length;s<o;++s){const a=n[s];t[a]=r[a]}this.boundObservables=null}const i=this.definition;this._template===null&&(this.element.resolveTemplate?this._template=this.element.resolveTemplate():i.template&&(this._template=i.template||null)),this._template!==null&&this.renderTemplate(this._template),this._styles===null&&(this.element.resolveStyles?this._styles=this.element.resolveStyles():i.styles&&(this._styles=i.styles||null)),this._styles!==null&&this.addStyles(this._styles),this.needsInitialization=!1}renderTemplate(t){const r=this.element,i=cr(r)||r;this.view!==null?(this.view.dispose(),this.view=null):this.needsInitialization||m.removeChildNodes(i),t&&(this.view=t.render(r,i,r))}static forCustomElement(t){const r=t.$fastController;if(r!==void 0)return r;const i=Be.forType(t.constructor);if(i===void 0)throw new Error("Missing FASTElement definition.");return t.$fastController=new Lr(t,i)}}function Yr(e){return class extends e{constructor(){super(),Lr.forCustomElement(this)}$emit(t,r,i){return this.$fastController.emit(t,r,i)}connectedCallback(){this.$fastController.onConnectedCallback()}disconnectedCallback(){this.$fastController.onDisconnectedCallback()}attributeChangedCallback(t,r,i){this.$fastController.onAttributeChangedCallback(t,r,i)}}}const Ne=Object.assign(Yr(HTMLElement),{from(e){return Yr(e)},define(e,t){return new Be(e,t).define().type}});class Pr{createCSS(){return""}createBehavior(){}}function Yi(e,t){const r=[];let i="";const n=[];for(let s=0,o=e.length-1;s<o;++s){i+=e[s];let a=t[s];if(a instanceof Pr){const u=a.createBehavior();a=a.createCSS(),u&&n.push(u)}a instanceof H||a instanceof CSSStyleSheet?(i.trim()!==""&&(r.push(i),i=""),r.push(a)):i+=a}return i+=e[e.length-1],i.trim()!==""&&r.push(i),{styles:r,behaviors:n}}function y(e,...t){const{styles:r,behaviors:i}=Yi(e,t),n=H.create(r);return i.length&&n.withBehaviors(...i),n}class xs extends Pr{constructor(t,r){super(),this.behaviors=r,this.css="";const i=t.reduce((n,s)=>(typeof s=="string"?this.css+=s:n.push(s),n),[]);i.length&&(this.styles=H.create(i))}createBehavior(){return this}createCSS(){return this.css}bind(t){this.styles&&t.$fastController.addStyles(this.styles),this.behaviors.length&&t.$fastController.addBehaviors(this.behaviors)}unbind(t){this.styles&&t.$fastController.removeStyles(this.styles),this.behaviors.length&&t.$fastController.removeBehaviors(this.behaviors)}}function X(e,...t){const{styles:r,behaviors:i}=Yi(e,t);return new xs(r,i)}class $s{constructor(t,r){this.target=t,this.propertyName=r}bind(t){t[this.propertyName]=this.target}unbind(){}}function _(e){return new ji("fast-ref",$s,e)}const Zi=e=>typeof e=="function",Fs=()=>null;function Zr(e){return e===void 0?Fs:Zi(e)?e:()=>e}function Ji(e,t,r){const i=Zi(e)?e:()=>e,n=Zr(t),s=Zr(r);return(o,a)=>i(o,a)?n(o,a):s(o,a)}function Ss(e){return e?function(t,r,i){return t.nodeType===1&&t.matches(e)}:function(t,r,i){return t.nodeType===1}}class ks{constructor(t,r){this.target=t,this.options=r,this.source=null}bind(t){const r=this.options.property;this.shouldUpdate=D.getAccessors(t).some(i=>i.name===r),this.source=t,this.updateTarget(this.computeNodes()),this.shouldUpdate&&this.observe()}unbind(){this.updateTarget(Yt),this.source=null,this.shouldUpdate&&this.disconnect()}handleEvent(){this.updateTarget(this.computeNodes())}computeNodes(){let t=this.getNodes();return this.options.filter!==void 0&&(t=t.filter(this.options.filter)),t}updateTarget(t){this.source[this.options.property]=t}}class Ds extends ks{constructor(t,r){super(t,r)}observe(){this.target.addEventListener("slotchange",this)}disconnect(){this.target.removeEventListener("slotchange",this)}getNodes(){return this.target.assignedNodes(this.options)}}function $t(e){return typeof e=="string"&&(e={property:e}),new ji("fast-slotted",Ds,e)}class oe{handleStartContentChange(){this.startContainer.classList.toggle("start",this.start.assignedNodes().length>0)}handleEndContentChange(){this.endContainer.classList.toggle("end",this.end.assignedNodes().length>0)}}const ae=(e,t)=>A`
    <span
        part="end"
        ${_("endContainer")}
        class=${r=>t.end?"end":void 0}
    >
        <slot name="end" ${_("end")} @slotchange="${r=>r.handleEndContentChange()}">
            ${t.end||""}
        </slot>
    </span>
`,le=(e,t)=>A`
    <span
        part="start"
        ${_("startContainer")}
        class="${r=>t.start?"start":void 0}"
    >
        <slot
            name="start"
            ${_("start")}
            @slotchange="${r=>r.handleStartContentChange()}"
        >
            ${t.start||""}
        </slot>
    </span>
`,Mc=A`
    <span part="end" ${_("endContainer")}>
        <slot
            name="end"
            ${_("end")}
            @slotchange="${e=>e.handleEndContentChange()}"
        ></slot>
    </span>
`,zc=A`
    <span part="start" ${_("startContainer")}>
        <slot
            name="start"
            ${_("start")}
            @slotchange="${e=>e.handleStartContentChange()}"
        ></slot>
    </span>
`,Ts=(e,t)=>A`
    <template class="${r=>r.expanded?"expanded":""}">
        <div
            class="heading"
            part="heading"
            role="heading"
            aria-level="${r=>r.headinglevel}"
        >
            <button
                class="button"
                part="button"
                ${_("expandbutton")}
                aria-expanded="${r=>r.expanded}"
                aria-controls="${r=>r.id}-panel"
                id="${r=>r.id}"
                @click="${(r,i)=>r.clickHandler(i.event)}"
            >
                <span class="heading-content" part="heading-content">
                    <slot name="heading"></slot>
                </span>
            </button>
            ${le(e,t)}
            ${ae(e,t)}
            <span class="icon" part="icon" aria-hidden="true">
                <slot name="expanded-icon" part="expanded-icon">
                    ${t.expandedIcon||""}
                </slot>
                <slot name="collapsed-icon" part="collapsed-icon">
                    ${t.collapsedIcon||""}
                </slot>
            <span>
        </div>
        <div
            class="region"
            part="region"
            id="${r=>r.id}-panel"
            role="region"
            aria-labelledby="${r=>r.id}"
        >
            <slot></slot>
        </div>
    </template>
`;/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */function p(e,t,r,i){var n=arguments.length,s=n<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,r):i,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,r,i);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,r,s):o(t,r))||s);return n>3&&s&&Object.defineProperty(t,r,s),s}const ur=new Map;"metadata"in Reflect||(Reflect.metadata=function(e,t){return function(r){Reflect.defineMetadata(e,t,r)}},Reflect.defineMetadata=function(e,t,r){let i=ur.get(r);i===void 0&&ur.set(r,i=new Map),i.set(e,t)},Reflect.getOwnMetadata=function(e,t){const r=ur.get(t);if(r!==void 0)return r.get(e)});class Cs{constructor(t,r){this.container=t,this.key=r}instance(t){return this.registerResolver(0,t)}singleton(t){return this.registerResolver(1,t)}transient(t){return this.registerResolver(2,t)}callback(t){return this.registerResolver(3,t)}cachedCallback(t){return this.registerResolver(3,tn(t))}aliasTo(t){return this.registerResolver(5,t)}registerResolver(t,r){const{container:i,key:n}=this;return this.container=this.key=void 0,i.registerResolver(n,new G(n,t,r))}}function Ut(e){const t=e.slice(),r=Object.keys(e),i=r.length;let n;for(let s=0;s<i;++s)n=r[s],en(n)||(t[n]=e[n]);return t}const Vs=Object.freeze({none(e){throw Error(`${e.toString()} not registered, did you forget to add @singleton()?`)},singleton(e){return new G(e,1,e)},transient(e){return new G(e,2,e)}}),hr=Object.freeze({default:Object.freeze({parentLocator:()=>null,responsibleForOwnerRequests:!1,defaultResolver:Vs.singleton})}),Jr=new Map;function Kr(e){return t=>Reflect.getOwnMetadata(e,t)}let ti=null;const k=Object.freeze({createContainer(e){return new Kt(null,Object.assign({},hr.default,e))},findResponsibleContainer(e){const t=e.$$container$$;return t&&t.responsibleForOwnerRequests?t:k.findParentContainer(e)},findParentContainer(e){const t=new CustomEvent(Ki,{bubbles:!0,composed:!0,cancelable:!0,detail:{container:void 0}});return e.dispatchEvent(t),t.detail.container||k.getOrCreateDOMContainer()},getOrCreateDOMContainer(e,t){return e?e.$$container$$||new Kt(e,Object.assign({},hr.default,t,{parentLocator:k.findParentContainer})):ti||(ti=new Kt(null,Object.assign({},hr.default,t,{parentLocator:()=>null})))},getDesignParamtypes:Kr("design:paramtypes"),getAnnotationParamtypes:Kr("di:paramtypes"),getOrCreateAnnotationParamTypes(e){let t=this.getAnnotationParamtypes(e);return t===void 0&&Reflect.defineMetadata("di:paramtypes",t=[],e),t},getDependencies(e){let t=Jr.get(e);if(t===void 0){const r=e.inject;if(r===void 0){const i=k.getDesignParamtypes(e),n=k.getAnnotationParamtypes(e);if(i===void 0)if(n===void 0){const s=Object.getPrototypeOf(e);typeof s=="function"&&s!==Function.prototype?t=Ut(k.getDependencies(s)):t=[]}else t=Ut(n);else if(n===void 0)t=Ut(i);else{t=Ut(i);let s=n.length,o;for(let c=0;c<s;++c)o=n[c],o!==void 0&&(t[c]=o);const a=Object.keys(n);s=a.length;let u;for(let c=0;c<s;++c)u=a[c],en(u)||(t[u]=n[u])}}else t=Ut(r);Jr.set(e,t)}return t},defineProperty(e,t,r,i=!1){const n=`$di_${t}`;Reflect.defineProperty(e,t,{get:function(){let s=this[n];if(s===void 0&&(s=(this instanceof HTMLElement?k.findResponsibleContainer(this):k.getOrCreateDOMContainer()).get(r),this[n]=s,i&&this instanceof Ne)){const a=this.$fastController,u=()=>{const h=k.findResponsibleContainer(this).get(r),v=this[n];h!==v&&(this[n]=s,a.notify(t))};a.subscribe({handleChange:u},"isConnected")}return s}})},createInterface(e,t){const r=typeof e=="function"?e:t,i=typeof e=="string"?e:e&&"friendlyName"in e&&e.friendlyName||ni,n=typeof e=="string"?!1:e&&"respectConnection"in e&&e.respectConnection||!1,s=function(o,a,u){if(o==null||new.target!==void 0)throw new Error(`No registration for interface: '${s.friendlyName}'`);if(a)k.defineProperty(o,a,s,n);else{const c=k.getOrCreateAnnotationParamTypes(o);c[u]=s}};return s.$isInterface=!0,s.friendlyName=i??"(anonymous)",r!=null&&(s.register=function(o,a){return r(new Cs(o,a??s))}),s.toString=function(){return`InterfaceSymbol<${s.friendlyName}>`},s},inject(...e){return function(t,r,i){if(typeof i=="number"){const n=k.getOrCreateAnnotationParamTypes(t),s=e[0];s!==void 0&&(n[i]=s)}else if(r)k.defineProperty(t,r,e[0]);else{const n=i?k.getOrCreateAnnotationParamTypes(i.value):k.getOrCreateAnnotationParamTypes(t);let s;for(let o=0;o<e.length;++o)s=e[o],s!==void 0&&(n[o]=s)}}},transient(e){return e.register=function(r){return re.transient(e,e).register(r)},e.registerInRequestor=!1,e},singleton(e,t=Rs){return e.register=function(i){return re.singleton(e,e).register(i)},e.registerInRequestor=t.scoped,e}}),Is=k.createInterface("Container");k.inject;const Rs={scoped:!1};class G{constructor(t,r,i){this.key=t,this.strategy=r,this.state=i,this.resolving=!1}get $isResolver(){return!0}register(t){return t.registerResolver(this.key,this)}resolve(t,r){switch(this.strategy){case 0:return this.state;case 1:{if(this.resolving)throw new Error(`Cyclic dependency found: ${this.state.name}`);return this.resolving=!0,this.state=t.getFactory(this.state).construct(r),this.strategy=0,this.resolving=!1,this.state}case 2:{const i=t.getFactory(this.state);if(i===null)throw new Error(`Resolver for ${String(this.key)} returned a null factory`);return i.construct(r)}case 3:return this.state(t,r,this);case 4:return this.state[0].resolve(t,r);case 5:return r.get(this.state);default:throw new Error(`Invalid resolver strategy specified: ${this.strategy}.`)}}getFactory(t){var r,i,n;switch(this.strategy){case 1:case 2:return t.getFactory(this.state);case 5:return(n=(i=(r=t.getResolver(this.state))===null||r===void 0?void 0:r.getFactory)===null||i===void 0?void 0:i.call(r,t))!==null&&n!==void 0?n:null;default:return null}}}function ei(e){return this.get(e)}function As(e,t){return t(e)}class Ls{constructor(t,r){this.Type=t,this.dependencies=r,this.transformers=null}construct(t,r){let i;return r===void 0?i=new this.Type(...this.dependencies.map(ei,t)):i=new this.Type(...this.dependencies.map(ei,t),...r),this.transformers==null?i:this.transformers.reduce(As,i)}registerTransformer(t){(this.transformers||(this.transformers=[])).push(t)}}const Ps={$isResolver:!0,resolve(e,t){return t}};function De(e){return typeof e.register=="function"}function Es(e){return De(e)&&typeof e.registerInRequestor=="boolean"}function ri(e){return Es(e)&&e.registerInRequestor}function Os(e){return e.prototype!==void 0}const Bs=new Set(["Array","ArrayBuffer","Boolean","DataView","Date","Error","EvalError","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Number","Object","Promise","RangeError","ReferenceError","RegExp","Set","SharedArrayBuffer","String","SyntaxError","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","URIError","WeakMap","WeakSet"]),Ki="__DI_LOCATE_PARENT__",dr=new Map;class Kt{constructor(t,r){this.owner=t,this.config=r,this._parent=void 0,this.registerDepth=0,this.context=null,t!==null&&(t.$$container$$=this),this.resolvers=new Map,this.resolvers.set(Is,Ps),t instanceof Node&&t.addEventListener(Ki,i=>{i.composedPath()[0]!==this.owner&&(i.detail.container=this,i.stopImmediatePropagation())})}get parent(){return this._parent===void 0&&(this._parent=this.config.parentLocator(this.owner)),this._parent}get depth(){return this.parent===null?0:this.parent.depth+1}get responsibleForOwnerRequests(){return this.config.responsibleForOwnerRequests}registerWithContext(t,...r){return this.context=t,this.register(...r),this.context=null,this}register(...t){if(++this.registerDepth===100)throw new Error("Unable to autoregister dependency");let r,i,n,s,o;const a=this.context;for(let u=0,c=t.length;u<c;++u)if(r=t[u],!!si(r))if(De(r))r.register(this,a);else if(Os(r))re.singleton(r,r).register(this);else for(i=Object.keys(r),s=0,o=i.length;s<o;++s)n=r[i[s]],si(n)&&(De(n)?n.register(this,a):this.register(n));return--this.registerDepth,this}registerResolver(t,r){ve(t);const i=this.resolvers,n=i.get(t);return n==null?i.set(t,r):n instanceof G&&n.strategy===4?n.state.push(r):i.set(t,new G(t,4,[n,r])),r}registerTransformer(t,r){const i=this.getResolver(t);if(i==null)return!1;if(i.getFactory){const n=i.getFactory(this);return n==null?!1:(n.registerTransformer(r),!0)}return!1}getResolver(t,r=!0){if(ve(t),t.resolve!==void 0)return t;let i=this,n;for(;i!=null;)if(n=i.resolvers.get(t),n==null){if(i.parent==null){const s=ri(t)?this:i;return r?this.jitRegister(t,s):null}i=i.parent}else return n;return null}has(t,r=!1){return this.resolvers.has(t)?!0:r&&this.parent!=null?this.parent.has(t,!0):!1}get(t){if(ve(t),t.$isResolver)return t.resolve(this,this);let r=this,i;for(;r!=null;)if(i=r.resolvers.get(t),i==null){if(r.parent==null){const n=ri(t)?this:r;return i=this.jitRegister(t,n),i.resolve(r,this)}r=r.parent}else return i.resolve(r,this);throw new Error(`Unable to resolve key: ${String(t)}`)}getAll(t,r=!1){ve(t);const i=this;let n=i,s;if(r){let o=Yt;for(;n!=null;)s=n.resolvers.get(t),s!=null&&(o=o.concat(ii(s,n,i))),n=n.parent;return o}else for(;n!=null;)if(s=n.resolvers.get(t),s==null){if(n=n.parent,n==null)return Yt}else return ii(s,n,i);return Yt}getFactory(t){let r=dr.get(t);if(r===void 0){if(Ns(t))throw new Error(`${t.name} is a native function and therefore cannot be safely constructed by DI. If this is intentional, please use a callback or cachedCallback resolver.`);dr.set(t,r=new Ls(t,k.getDependencies(t)))}return r}registerFactory(t,r){dr.set(t,r)}createChild(t){return new Kt(null,Object.assign({},this.config,t,{parentLocator:()=>this}))}jitRegister(t,r){if(typeof t!="function")throw new Error(`Attempted to jitRegister something that is not a constructor: '${t}'. Did you forget to register this dependency?`);if(Bs.has(t.name))throw new Error(`Attempted to jitRegister an intrinsic type: ${t.name}. Did you forget to add @inject(Key)`);if(De(t)){const i=t.register(r);if(!(i instanceof Object)||i.resolve==null){const n=r.resolvers.get(t);if(n!=null)return n;throw new Error("A valid resolver was not returned from the static register method")}return i}else{if(t.$isInterface)throw new Error(`Attempted to jitRegister an interface: ${t.friendlyName}`);{const i=this.config.defaultResolver(t,r);return r.resolvers.set(t,i),i}}}}const fr=new WeakMap;function tn(e){return function(t,r,i){if(fr.has(i))return fr.get(i);const n=e(t,r,i);return fr.set(i,n),n}}const re=Object.freeze({instance(e,t){return new G(e,0,t)},singleton(e,t){return new G(e,1,t)},transient(e,t){return new G(e,2,t)},callback(e,t){return new G(e,3,t)},cachedCallback(e,t){return new G(e,3,tn(t))},aliasTo(e,t){return new G(t,5,e)}});function ve(e){if(e==null)throw new Error("key/value cannot be null or undefined. Are you trying to inject/register something that doesn't exist with DI?")}function ii(e,t,r){if(e instanceof G&&e.strategy===4){const i=e.state;let n=i.length;const s=new Array(n);for(;n--;)s[n]=i[n].resolve(t,r);return s}return[e.resolve(t,r)]}const ni="(anonymous)";function si(e){return typeof e=="object"&&e!==null||typeof e=="function"}const Ns=function(){const e=new WeakMap;let t=!1,r="",i=0;return function(n){return t=e.get(n),t===void 0&&(r=n.toString(),i=r.length,t=i>=29&&i<=100&&r.charCodeAt(i-1)===125&&r.charCodeAt(i-2)<=32&&r.charCodeAt(i-3)===93&&r.charCodeAt(i-4)===101&&r.charCodeAt(i-5)===100&&r.charCodeAt(i-6)===111&&r.charCodeAt(i-7)===99&&r.charCodeAt(i-8)===32&&r.charCodeAt(i-9)===101&&r.charCodeAt(i-10)===118&&r.charCodeAt(i-11)===105&&r.charCodeAt(i-12)===116&&r.charCodeAt(i-13)===97&&r.charCodeAt(i-14)===110&&r.charCodeAt(i-15)===88,e.set(n,t)),t}}(),be={};function en(e){switch(typeof e){case"number":return e>=0&&(e|0)===e;case"string":{const t=be[e];if(t!==void 0)return t;const r=e.length;if(r===0)return be[e]=!1;let i=0;for(let n=0;n<r;++n)if(i=e.charCodeAt(n),n===0&&i===48&&r>1||i<48||i>57)return be[e]=!1;return be[e]=!0}default:return!1}}function oi(e){return`${e.toLowerCase()}:presentation`}const ye=new Map,rn=Object.freeze({define(e,t,r){const i=oi(e);ye.get(i)===void 0?ye.set(i,t):ye.set(i,!1),r.register(re.instance(i,t))},forTag(e,t){const r=oi(e),i=ye.get(r);return i===!1?k.findResponsibleContainer(t).get(r):i||null}});class Hs{constructor(t,r){this.template=t||null,this.styles=r===void 0?null:Array.isArray(r)?H.create(r):r instanceof H?r:H.create([r])}applyTo(t){const r=t.$fastController;r.template===null&&(r.template=this.template),r.styles===null&&(r.styles=this.styles)}}class E extends Ne{constructor(){super(...arguments),this._presentation=void 0}get $presentation(){return this._presentation===void 0&&(this._presentation=rn.forTag(this.tagName,this)),this._presentation}templateChanged(){this.template!==void 0&&(this.$fastController.template=this.template)}stylesChanged(){this.styles!==void 0&&(this.$fastController.styles=this.styles)}connectedCallback(){this.$presentation!==null&&this.$presentation.applyTo(this),super.connectedCallback()}static compose(t){return(r={})=>new Ms(this===E?class extends E{}:this,t,r)}}p([z],E.prototype,"template",void 0);p([z],E.prototype,"styles",void 0);function _t(e,t,r){return typeof e=="function"?e(t,r):e}class Ms{constructor(t,r,i){this.type=t,this.elementDefinition=r,this.overrideDefinition=i,this.definition=Object.assign(Object.assign({},this.elementDefinition),this.overrideDefinition)}register(t,r){const i=this.definition,n=this.overrideDefinition,o=`${i.prefix||r.elementPrefix}-${i.baseName}`;r.tryDefineElement({name:o,type:this.type,baseClass:this.elementDefinition.baseClass,callback:a=>{const u=new Hs(_t(i.template,a,i),_t(i.styles,a,i));a.definePresentation(u);let c=_t(i.shadowOptions,a,i);a.shadowRootMode&&(c?n.shadowOptions||(c.mode=a.shadowRootMode):c!==null&&(c={mode:a.shadowRootMode})),a.defineElement({elementOptions:_t(i.elementOptions,a,i),shadowOptions:c,attributes:_t(i.attributes,a,i)})}})}}function vt(e,...t){const r=Ce.locate(e);t.forEach(i=>{Object.getOwnPropertyNames(i.prototype).forEach(s=>{s!=="constructor"&&Object.defineProperty(e.prototype,s,Object.getOwnPropertyDescriptor(i.prototype,s))}),Ce.locate(i).forEach(s=>r.push(s))})}class Ft extends E{constructor(){super(...arguments),this.headinglevel=2,this.expanded=!1,this.clickHandler=t=>{this.expanded=!this.expanded,this.change()},this.change=()=>{this.$emit("change")}}}p([g({attribute:"heading-level",mode:"fromView",converter:kt})],Ft.prototype,"headinglevel",void 0);p([g({mode:"boolean"})],Ft.prototype,"expanded",void 0);p([g],Ft.prototype,"id",void 0);vt(Ft,oe);const zs=(e,t)=>A`
    <template>
        <slot ${$t({property:"accordionItems",filter:Ss()})}></slot>
        <slot name="item" part="item" ${$t("accordionItems")}></slot>
    </template>
`,js={horizontal:"horizontal",vertical:"vertical"};function qs(){return!!(typeof window<"u"&&window.document&&window.document.createElement)}function Us(){const e=document.querySelector('meta[property="csp-nonce"]');return e?e.getAttribute("content"):null}let yt;function _s(){if(typeof yt=="boolean")return yt;if(!qs())return yt=!1,yt;const e=document.createElement("style"),t=Us();t!==null&&e.setAttribute("nonce",t),document.head.appendChild(e);try{e.sheet.insertRule("foo:focus-visible {color:inherit}",0),yt=!0}catch{yt=!1}finally{document.head.removeChild(e)}return yt}var ai;(function(e){e[e.alt=18]="alt",e[e.arrowDown=40]="arrowDown",e[e.arrowLeft=37]="arrowLeft",e[e.arrowRight=39]="arrowRight",e[e.arrowUp=38]="arrowUp",e[e.back=8]="back",e[e.backSlash=220]="backSlash",e[e.break=19]="break",e[e.capsLock=20]="capsLock",e[e.closeBracket=221]="closeBracket",e[e.colon=186]="colon",e[e.colon2=59]="colon2",e[e.comma=188]="comma",e[e.ctrl=17]="ctrl",e[e.delete=46]="delete",e[e.end=35]="end",e[e.enter=13]="enter",e[e.equals=187]="equals",e[e.equals2=61]="equals2",e[e.equals3=107]="equals3",e[e.escape=27]="escape",e[e.forwardSlash=191]="forwardSlash",e[e.function1=112]="function1",e[e.function10=121]="function10",e[e.function11=122]="function11",e[e.function12=123]="function12",e[e.function2=113]="function2",e[e.function3=114]="function3",e[e.function4=115]="function4",e[e.function5=116]="function5",e[e.function6=117]="function6",e[e.function7=118]="function7",e[e.function8=119]="function8",e[e.function9=120]="function9",e[e.home=36]="home",e[e.insert=45]="insert",e[e.menu=93]="menu",e[e.minus=189]="minus",e[e.minus2=109]="minus2",e[e.numLock=144]="numLock",e[e.numPad0=96]="numPad0",e[e.numPad1=97]="numPad1",e[e.numPad2=98]="numPad2",e[e.numPad3=99]="numPad3",e[e.numPad4=100]="numPad4",e[e.numPad5=101]="numPad5",e[e.numPad6=102]="numPad6",e[e.numPad7=103]="numPad7",e[e.numPad8=104]="numPad8",e[e.numPad9=105]="numPad9",e[e.numPadDivide=111]="numPadDivide",e[e.numPadDot=110]="numPadDot",e[e.numPadMinus=109]="numPadMinus",e[e.numPadMultiply=106]="numPadMultiply",e[e.numPadPlus=107]="numPadPlus",e[e.openBracket=219]="openBracket",e[e.pageDown=34]="pageDown",e[e.pageUp=33]="pageUp",e[e.period=190]="period",e[e.print=44]="print",e[e.quote=222]="quote",e[e.scrollLock=145]="scrollLock",e[e.shift=16]="shift",e[e.space=32]="space",e[e.tab=9]="tab",e[e.tilde=192]="tilde",e[e.windowsLeft=91]="windowsLeft",e[e.windowsOpera=219]="windowsOpera",e[e.windowsRight=92]="windowsRight"})(ai||(ai={}));const nn="ArrowDown",Gs="ArrowLeft",Ws="ArrowRight",sn="ArrowUp",Qs="Enter";const on="Home",an="End";var Sr;(function(e){e.ltr="ltr",e.rtl="rtl"})(Sr||(Sr={}));function Xs(e,t,r){return r<e?t:r>t?e:r}function Ys(e,t,r){return Math.min(Math.max(r,e),t)}let Zs=0;function li(e=""){return`${e}${Zs++}`}var f;(function(e){e.Canvas="Canvas",e.CanvasText="CanvasText",e.LinkText="LinkText",e.VisitedText="VisitedText",e.ActiveText="ActiveText",e.ButtonFace="ButtonFace",e.ButtonText="ButtonText",e.Field="Field",e.FieldText="FieldText",e.Highlight="Highlight",e.HighlightText="HighlightText",e.GrayText="GrayText"})(f||(f={}));const ci={single:"single",multi:"multi"};class Er extends E{constructor(){super(...arguments),this.expandmode=ci.multi,this.activeItemIndex=0,this.change=()=>{this.$emit("change",this.activeid)},this.setItems=()=>{var t;this.accordionItems.length!==0&&(this.accordionIds=this.getItemIds(),this.accordionItems.forEach((r,i)=>{r instanceof Ft&&(r.addEventListener("change",this.activeItemChange),this.isSingleExpandMode()&&(this.activeItemIndex!==i?r.expanded=!1:r.expanded=!0));const n=this.accordionIds[i];r.setAttribute("id",typeof n!="string"?`accordion-${i+1}`:n),this.activeid=this.accordionIds[this.activeItemIndex],r.addEventListener("keydown",this.handleItemKeyDown),r.addEventListener("focus",this.handleItemFocus)}),this.isSingleExpandMode()&&((t=this.findExpandedItem())!==null&&t!==void 0?t:this.accordionItems[0]).setAttribute("aria-disabled","true"))},this.removeItemListeners=t=>{t.forEach((r,i)=>{r.removeEventListener("change",this.activeItemChange),r.removeEventListener("keydown",this.handleItemKeyDown),r.removeEventListener("focus",this.handleItemFocus)})},this.activeItemChange=t=>{if(t.defaultPrevented||t.target!==t.currentTarget)return;t.preventDefault();const r=t.target;this.activeid=r.getAttribute("id"),this.isSingleExpandMode()&&(this.resetItems(),r.expanded=!0,r.setAttribute("aria-disabled","true"),this.accordionItems.forEach(i=>{!i.hasAttribute("disabled")&&i.id!==this.activeid&&i.removeAttribute("aria-disabled")})),this.activeItemIndex=Array.from(this.accordionItems).indexOf(r),this.change()},this.handleItemKeyDown=t=>{if(t.target===t.currentTarget)switch(this.accordionIds=this.getItemIds(),t.key){case sn:t.preventDefault(),this.adjust(-1);break;case nn:t.preventDefault(),this.adjust(1);break;case on:this.activeItemIndex=0,this.focusItem();break;case an:this.activeItemIndex=this.accordionItems.length-1,this.focusItem();break}},this.handleItemFocus=t=>{if(t.target===t.currentTarget){const r=t.target,i=this.activeItemIndex=Array.from(this.accordionItems).indexOf(r);this.activeItemIndex!==i&&i!==-1&&(this.activeItemIndex=i,this.activeid=this.accordionIds[this.activeItemIndex])}}}accordionItemsChanged(t,r){this.$fastController.isConnected&&(this.removeItemListeners(t),this.setItems())}findExpandedItem(){for(let t=0;t<this.accordionItems.length;t++)if(this.accordionItems[t].getAttribute("expanded")==="true")return this.accordionItems[t];return null}resetItems(){this.accordionItems.forEach((t,r)=>{t.expanded=!1})}getItemIds(){return this.accordionItems.map(t=>t.getAttribute("id"))}isSingleExpandMode(){return this.expandmode===ci.single}adjust(t){this.activeItemIndex=Xs(0,this.accordionItems.length-1,this.activeItemIndex+t),this.focusItem()}focusItem(){const t=this.accordionItems[this.activeItemIndex];t instanceof Ft&&t.expandbutton.focus()}}p([g({attribute:"expand-mode"})],Er.prototype,"expandmode",void 0);p([z],Er.prototype,"accordionItems",void 0);const Js=(e,t)=>A`
    <a
        class="control"
        part="control"
        download="${r=>r.download}"
        href="${r=>r.href}"
        hreflang="${r=>r.hreflang}"
        ping="${r=>r.ping}"
        referrerpolicy="${r=>r.referrerpolicy}"
        rel="${r=>r.rel}"
        target="${r=>r.target}"
        type="${r=>r.type}"
        aria-atomic="${r=>r.ariaAtomic}"
        aria-busy="${r=>r.ariaBusy}"
        aria-controls="${r=>r.ariaControls}"
        aria-current="${r=>r.ariaCurrent}"
        aria-describedby="${r=>r.ariaDescribedby}"
        aria-details="${r=>r.ariaDetails}"
        aria-disabled="${r=>r.ariaDisabled}"
        aria-errormessage="${r=>r.ariaErrormessage}"
        aria-expanded="${r=>r.ariaExpanded}"
        aria-flowto="${r=>r.ariaFlowto}"
        aria-haspopup="${r=>r.ariaHaspopup}"
        aria-hidden="${r=>r.ariaHidden}"
        aria-invalid="${r=>r.ariaInvalid}"
        aria-keyshortcuts="${r=>r.ariaKeyshortcuts}"
        aria-label="${r=>r.ariaLabel}"
        aria-labelledby="${r=>r.ariaLabelledby}"
        aria-live="${r=>r.ariaLive}"
        aria-owns="${r=>r.ariaOwns}"
        aria-relevant="${r=>r.ariaRelevant}"
        aria-roledescription="${r=>r.ariaRoledescription}"
        ${_("control")}
    >
        ${le(e,t)}
        <span class="content" part="content">
            <slot ${$t("defaultSlottedContent")}></slot>
        </span>
        ${ae(e,t)}
    </a>
`;class T{}p([g({attribute:"aria-atomic"})],T.prototype,"ariaAtomic",void 0);p([g({attribute:"aria-busy"})],T.prototype,"ariaBusy",void 0);p([g({attribute:"aria-controls"})],T.prototype,"ariaControls",void 0);p([g({attribute:"aria-current"})],T.prototype,"ariaCurrent",void 0);p([g({attribute:"aria-describedby"})],T.prototype,"ariaDescribedby",void 0);p([g({attribute:"aria-details"})],T.prototype,"ariaDetails",void 0);p([g({attribute:"aria-disabled"})],T.prototype,"ariaDisabled",void 0);p([g({attribute:"aria-errormessage"})],T.prototype,"ariaErrormessage",void 0);p([g({attribute:"aria-flowto"})],T.prototype,"ariaFlowto",void 0);p([g({attribute:"aria-haspopup"})],T.prototype,"ariaHaspopup",void 0);p([g({attribute:"aria-hidden"})],T.prototype,"ariaHidden",void 0);p([g({attribute:"aria-invalid"})],T.prototype,"ariaInvalid",void 0);p([g({attribute:"aria-keyshortcuts"})],T.prototype,"ariaKeyshortcuts",void 0);p([g({attribute:"aria-label"})],T.prototype,"ariaLabel",void 0);p([g({attribute:"aria-labelledby"})],T.prototype,"ariaLabelledby",void 0);p([g({attribute:"aria-live"})],T.prototype,"ariaLive",void 0);p([g({attribute:"aria-owns"})],T.prototype,"ariaOwns",void 0);p([g({attribute:"aria-relevant"})],T.prototype,"ariaRelevant",void 0);p([g({attribute:"aria-roledescription"})],T.prototype,"ariaRoledescription",void 0);let Y=class extends E{constructor(){super(...arguments),this.handleUnsupportedDelegatesFocus=()=>{var t;window.ShadowRoot&&!window.ShadowRoot.prototype.hasOwnProperty("delegatesFocus")&&(!((t=this.$fastController.definition.shadowOptions)===null||t===void 0)&&t.delegatesFocus)&&(this.focus=()=>{var r;(r=this.control)===null||r===void 0||r.focus()})}}connectedCallback(){super.connectedCallback(),this.handleUnsupportedDelegatesFocus()}};p([g],Y.prototype,"download",void 0);p([g],Y.prototype,"href",void 0);p([g],Y.prototype,"hreflang",void 0);p([g],Y.prototype,"ping",void 0);p([g],Y.prototype,"referrerpolicy",void 0);p([g],Y.prototype,"rel",void 0);p([g],Y.prototype,"target",void 0);p([g],Y.prototype,"type",void 0);p([z],Y.prototype,"defaultSlottedContent",void 0);class Or{}p([g({attribute:"aria-expanded"})],Or.prototype,"ariaExpanded",void 0);vt(Or,T);vt(Y,oe,Or);const Ks=(e,t)=>A`
    <template class="${r=>r.circular?"circular":""}">
        <div class="control" part="control" style="${r=>r.generateBadgeStyle()}">
            <slot></slot>
        </div>
    </template>
`;let ce=class extends E{constructor(){super(...arguments),this.generateBadgeStyle=()=>{if(!this.fill&&!this.color)return;const t=`background-color: var(--badge-fill-${this.fill});`,r=`color: var(--badge-color-${this.color});`;return this.fill&&!this.color?t:this.color&&!this.fill?r:`${r} ${t}`}}};p([g({attribute:"fill"})],ce.prototype,"fill",void 0);p([g({attribute:"color"})],ce.prototype,"color",void 0);p([g({mode:"boolean"})],ce.prototype,"circular",void 0);const to=(e,t)=>A`
    <button
        class="control"
        part="control"
        ?autofocus="${r=>r.autofocus}"
        ?disabled="${r=>r.disabled}"
        form="${r=>r.formId}"
        formaction="${r=>r.formaction}"
        formenctype="${r=>r.formenctype}"
        formmethod="${r=>r.formmethod}"
        formnovalidate="${r=>r.formnovalidate}"
        formtarget="${r=>r.formtarget}"
        name="${r=>r.name}"
        type="${r=>r.type}"
        value="${r=>r.value}"
        aria-atomic="${r=>r.ariaAtomic}"
        aria-busy="${r=>r.ariaBusy}"
        aria-controls="${r=>r.ariaControls}"
        aria-current="${r=>r.ariaCurrent}"
        aria-describedby="${r=>r.ariaDescribedby}"
        aria-details="${r=>r.ariaDetails}"
        aria-disabled="${r=>r.ariaDisabled}"
        aria-errormessage="${r=>r.ariaErrormessage}"
        aria-expanded="${r=>r.ariaExpanded}"
        aria-flowto="${r=>r.ariaFlowto}"
        aria-haspopup="${r=>r.ariaHaspopup}"
        aria-hidden="${r=>r.ariaHidden}"
        aria-invalid="${r=>r.ariaInvalid}"
        aria-keyshortcuts="${r=>r.ariaKeyshortcuts}"
        aria-label="${r=>r.ariaLabel}"
        aria-labelledby="${r=>r.ariaLabelledby}"
        aria-live="${r=>r.ariaLive}"
        aria-owns="${r=>r.ariaOwns}"
        aria-pressed="${r=>r.ariaPressed}"
        aria-relevant="${r=>r.ariaRelevant}"
        aria-roledescription="${r=>r.ariaRoledescription}"
        ${_("control")}
    >
        ${le(e,t)}
        <span class="content" part="content">
            <slot ${$t("defaultSlottedContent")}></slot>
        </span>
        ${ae(e,t)}
    </button>
`,ui="form-associated-proxy",hi="ElementInternals",di=hi in window&&"setFormValue"in window[hi].prototype,fi=new WeakMap;function ln(e){const t=class extends e{constructor(...r){super(...r),this.dirtyValue=!1,this.disabled=!1,this.proxyEventsToBlock=["change","click"],this.proxyInitialized=!1,this.required=!1,this.initialValue=this.initialValue||"",this.elementInternals||(this.formResetCallback=this.formResetCallback.bind(this))}static get formAssociated(){return di}get validity(){return this.elementInternals?this.elementInternals.validity:this.proxy.validity}get form(){return this.elementInternals?this.elementInternals.form:this.proxy.form}get validationMessage(){return this.elementInternals?this.elementInternals.validationMessage:this.proxy.validationMessage}get willValidate(){return this.elementInternals?this.elementInternals.willValidate:this.proxy.willValidate}get labels(){if(this.elementInternals)return Object.freeze(Array.from(this.elementInternals.labels));if(this.proxy instanceof HTMLElement&&this.proxy.ownerDocument&&this.id){const r=this.proxy.labels,i=Array.from(this.proxy.getRootNode().querySelectorAll(`[for='${this.id}']`)),n=r?i.concat(Array.from(r)):i;return Object.freeze(n)}else return Yt}valueChanged(r,i){this.dirtyValue=!0,this.proxy instanceof HTMLElement&&(this.proxy.value=this.value),this.currentValue=this.value,this.setFormValue(this.value),this.validate()}currentValueChanged(){this.value=this.currentValue}initialValueChanged(r,i){this.dirtyValue||(this.value=this.initialValue,this.dirtyValue=!1)}disabledChanged(r,i){this.proxy instanceof HTMLElement&&(this.proxy.disabled=this.disabled),m.queueUpdate(()=>this.classList.toggle("disabled",this.disabled))}nameChanged(r,i){this.proxy instanceof HTMLElement&&(this.proxy.name=this.name)}requiredChanged(r,i){this.proxy instanceof HTMLElement&&(this.proxy.required=this.required),m.queueUpdate(()=>this.classList.toggle("required",this.required)),this.validate()}get elementInternals(){if(!di)return null;let r=fi.get(this);return r||(r=this.attachInternals(),fi.set(this,r)),r}connectedCallback(){super.connectedCallback(),this.addEventListener("keypress",this._keypressHandler),this.value||(this.value=this.initialValue,this.dirtyValue=!1),this.elementInternals||(this.attachProxy(),this.form&&this.form.addEventListener("reset",this.formResetCallback))}disconnectedCallback(){super.disconnectedCallback(),this.proxyEventsToBlock.forEach(r=>this.proxy.removeEventListener(r,this.stopPropagation)),!this.elementInternals&&this.form&&this.form.removeEventListener("reset",this.formResetCallback)}checkValidity(){return this.elementInternals?this.elementInternals.checkValidity():this.proxy.checkValidity()}reportValidity(){return this.elementInternals?this.elementInternals.reportValidity():this.proxy.reportValidity()}setValidity(r,i,n){this.elementInternals?this.elementInternals.setValidity(r,i,n):typeof i=="string"&&this.proxy.setCustomValidity(i)}formDisabledCallback(r){this.disabled=r}formResetCallback(){this.value=this.initialValue,this.dirtyValue=!1}attachProxy(){var r;this.proxyInitialized||(this.proxyInitialized=!0,this.proxy.style.display="none",this.proxyEventsToBlock.forEach(i=>this.proxy.addEventListener(i,this.stopPropagation)),this.proxy.disabled=this.disabled,this.proxy.required=this.required,typeof this.name=="string"&&(this.proxy.name=this.name),typeof this.value=="string"&&(this.proxy.value=this.value),this.proxy.setAttribute("slot",ui),this.proxySlot=document.createElement("slot"),this.proxySlot.setAttribute("name",ui)),(r=this.shadowRoot)===null||r===void 0||r.appendChild(this.proxySlot),this.appendChild(this.proxy)}detachProxy(){var r;this.removeChild(this.proxy),(r=this.shadowRoot)===null||r===void 0||r.removeChild(this.proxySlot)}validate(r){this.proxy instanceof HTMLElement&&this.setValidity(this.proxy.validity,this.proxy.validationMessage,r)}setFormValue(r,i){this.elementInternals&&this.elementInternals.setFormValue(r,i||r)}_keypressHandler(r){switch(r.key){case Qs:if(this.form instanceof HTMLFormElement){const i=this.form.querySelector("[type=submit]");i==null||i.click()}break}}stopPropagation(r){r.stopPropagation()}};return g({mode:"boolean"})(t.prototype,"disabled"),g({mode:"fromView",attribute:"value"})(t.prototype,"initialValue"),g({attribute:"current-value"})(t.prototype,"currentValue"),g(t.prototype,"name"),g({mode:"boolean"})(t.prototype,"required"),z(t.prototype,"value"),t}class eo extends E{}class ro extends ln(eo){constructor(){super(...arguments),this.proxy=document.createElement("input")}}let Z=class extends ro{constructor(){super(...arguments),this.handleClick=t=>{var r;this.disabled&&((r=this.defaultSlottedContent)===null||r===void 0?void 0:r.length)<=1&&t.stopPropagation()},this.handleSubmission=()=>{if(!this.form)return;const t=this.proxy.isConnected;t||this.attachProxy(),typeof this.form.requestSubmit=="function"?this.form.requestSubmit(this.proxy):this.proxy.click(),t||this.detachProxy()},this.handleFormReset=()=>{var t;(t=this.form)===null||t===void 0||t.reset()},this.handleUnsupportedDelegatesFocus=()=>{var t;window.ShadowRoot&&!window.ShadowRoot.prototype.hasOwnProperty("delegatesFocus")&&(!((t=this.$fastController.definition.shadowOptions)===null||t===void 0)&&t.delegatesFocus)&&(this.focus=()=>{this.control.focus()})}}formactionChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formAction=this.formaction)}formenctypeChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formEnctype=this.formenctype)}formmethodChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formMethod=this.formmethod)}formnovalidateChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formNoValidate=this.formnovalidate)}formtargetChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.formTarget=this.formtarget)}typeChanged(t,r){this.proxy instanceof HTMLInputElement&&(this.proxy.type=this.type),r==="submit"&&this.addEventListener("click",this.handleSubmission),t==="submit"&&this.removeEventListener("click",this.handleSubmission),r==="reset"&&this.addEventListener("click",this.handleFormReset),t==="reset"&&this.removeEventListener("click",this.handleFormReset)}validate(){super.validate(this.control)}connectedCallback(){var t;super.connectedCallback(),this.proxy.setAttribute("type",this.type),this.handleUnsupportedDelegatesFocus();const r=Array.from((t=this.control)===null||t===void 0?void 0:t.children);r&&r.forEach(i=>{i.addEventListener("click",this.handleClick)})}disconnectedCallback(){var t;super.disconnectedCallback();const r=Array.from((t=this.control)===null||t===void 0?void 0:t.children);r&&r.forEach(i=>{i.removeEventListener("click",this.handleClick)})}};p([g({mode:"boolean"})],Z.prototype,"autofocus",void 0);p([g({attribute:"form"})],Z.prototype,"formId",void 0);p([g],Z.prototype,"formaction",void 0);p([g],Z.prototype,"formenctype",void 0);p([g],Z.prototype,"formmethod",void 0);p([g({mode:"boolean"})],Z.prototype,"formnovalidate",void 0);p([g],Z.prototype,"formtarget",void 0);p([g],Z.prototype,"type",void 0);p([z],Z.prototype,"defaultSlottedContent",void 0);class He{}p([g({attribute:"aria-expanded"})],He.prototype,"ariaExpanded",void 0);p([g({attribute:"aria-pressed"})],He.prototype,"ariaPressed",void 0);vt(He,T);vt(Z,oe,He);const io=(e,t)=>A`
    <slot></slot>
`;let cn=class extends E{};function Ie(e){const t=e.parentElement;if(t)return t;{const r=e.getRootNode();if(r.host instanceof HTMLElement)return r.host}return null}function no(e,t){let r=t;for(;r!==null;){if(r===e)return!0;r=Ie(r)}return!1}const st=document.createElement("div");function so(e){return e instanceof Ne}class Br{setProperty(t,r){m.queueUpdate(()=>this.target.setProperty(t,r))}removeProperty(t){m.queueUpdate(()=>this.target.removeProperty(t))}}class oo extends Br{constructor(t){super();const r=new CSSStyleSheet;r[_i]=!0,this.target=r.cssRules[r.insertRule(":host{}")].style,t.$fastController.addStyles(H.create([r]))}}class ao extends Br{constructor(){super();const t=new CSSStyleSheet;this.target=t.cssRules[t.insertRule(":root{}")].style,document.adoptedStyleSheets=[...document.adoptedStyleSheets,t]}}class lo extends Br{constructor(){super(),this.style=document.createElement("style"),document.head.appendChild(this.style);const{sheet:t}=this.style;if(t){const r=t.insertRule(":root{}",t.cssRules.length);this.target=t.cssRules[r].style}}}class un{constructor(t){this.store=new Map,this.target=null;const r=t.$fastController;this.style=document.createElement("style"),r.addStyles(this.style),D.getNotifier(r).subscribe(this,"isConnected"),this.handleChange(r,"isConnected")}targetChanged(){if(this.target!==null)for(const[t,r]of this.store.entries())this.target.setProperty(t,r)}setProperty(t,r){this.store.set(t,r),m.queueUpdate(()=>{this.target!==null&&this.target.setProperty(t,r)})}removeProperty(t){this.store.delete(t),m.queueUpdate(()=>{this.target!==null&&this.target.removeProperty(t)})}handleChange(t,r){const{sheet:i}=this.style;if(i){const n=i.insertRule(":host{}",i.cssRules.length);this.target=i.cssRules[n].style}else this.target=null}}p([z],un.prototype,"target",void 0);class co{constructor(t){this.target=t.style}setProperty(t,r){m.queueUpdate(()=>this.target.setProperty(t,r))}removeProperty(t){m.queueUpdate(()=>this.target.removeProperty(t))}}class L{setProperty(t,r){L.properties[t]=r;for(const i of L.roots.values())At.getOrCreate(L.normalizeRoot(i)).setProperty(t,r)}removeProperty(t){delete L.properties[t];for(const r of L.roots.values())At.getOrCreate(L.normalizeRoot(r)).removeProperty(t)}static registerRoot(t){const{roots:r}=L;if(!r.has(t)){r.add(t);const i=At.getOrCreate(this.normalizeRoot(t));for(const n in L.properties)i.setProperty(n,L.properties[n])}}static unregisterRoot(t){const{roots:r}=L;if(r.has(t)){r.delete(t);const i=At.getOrCreate(L.normalizeRoot(t));for(const n in L.properties)i.removeProperty(n)}}static normalizeRoot(t){return t===st?document:t}}L.roots=new Set;L.properties={};const pr=new WeakMap,uo=m.supportsAdoptedStyleSheets?oo:un,At=Object.freeze({getOrCreate(e){if(pr.has(e))return pr.get(e);let t;return e===st?t=new L:e instanceof Document?t=m.supportsAdoptedStyleSheets?new ao:new lo:so(e)?t=new uo(e):t=new co(e),pr.set(e,t),t}});class B extends Pr{constructor(t){super(),this.subscribers=new WeakMap,this._appliedTo=new Set,this.name=t.name,t.cssCustomPropertyName!==null&&(this.cssCustomProperty=`--${t.cssCustomPropertyName}`,this.cssVar=`var(${this.cssCustomProperty})`),this.id=B.uniqueId(),B.tokensById.set(this.id,this)}get appliedTo(){return[...this._appliedTo]}static from(t){return new B({name:typeof t=="string"?t:t.name,cssCustomPropertyName:typeof t=="string"?t:t.cssCustomPropertyName===void 0?t.name:t.cssCustomPropertyName})}static isCSSDesignToken(t){return typeof t.cssCustomProperty=="string"}static isDerivedDesignTokenValue(t){return typeof t=="function"}static getTokenById(t){return B.tokensById.get(t)}getOrCreateSubscriberSet(t=this){return this.subscribers.get(t)||this.subscribers.set(t,new Set)&&this.subscribers.get(t)}createCSS(){return this.cssVar||""}getValueFor(t){const r=C.getOrCreate(t).get(this);if(r!==void 0)return r;throw new Error(`Value could not be retrieved for token named "${this.name}". Ensure the value is set for ${t} or an ancestor of ${t}.`)}setValueFor(t,r){return this._appliedTo.add(t),r instanceof B&&(r=this.alias(r)),C.getOrCreate(t).set(this,r),this}deleteValueFor(t){return this._appliedTo.delete(t),C.existsFor(t)&&C.getOrCreate(t).delete(this),this}withDefault(t){return this.setValueFor(st,t),this}subscribe(t,r){const i=this.getOrCreateSubscriberSet(r);r&&!C.existsFor(r)&&C.getOrCreate(r),i.has(t)||i.add(t)}unsubscribe(t,r){const i=this.subscribers.get(r||this);i&&i.has(t)&&i.delete(t)}notify(t){const r=Object.freeze({token:this,target:t});this.subscribers.has(this)&&this.subscribers.get(this).forEach(i=>i.handleChange(r)),this.subscribers.has(t)&&this.subscribers.get(t).forEach(i=>i.handleChange(r))}alias(t){return r=>t.getValueFor(r)}}B.uniqueId=(()=>{let e=0;return()=>(e++,e.toString(16))})();B.tokensById=new Map;class ho{startReflection(t,r){t.subscribe(this,r),this.handleChange({token:t,target:r})}stopReflection(t,r){t.unsubscribe(this,r),this.remove(t,r)}handleChange(t){const{token:r,target:i}=t;this.add(r,i)}add(t,r){At.getOrCreate(r).setProperty(t.cssCustomProperty,this.resolveCSSValue(C.getOrCreate(r).get(t)))}remove(t,r){At.getOrCreate(r).removeProperty(t.cssCustomProperty)}resolveCSSValue(t){return t&&typeof t.createCSS=="function"?t.createCSS():t}}class fo{constructor(t,r,i){this.source=t,this.token=r,this.node=i,this.dependencies=new Set,this.observer=D.binding(t,this,!1),this.observer.handleChange=this.observer.call,this.handleChange()}disconnect(){this.observer.disconnect()}handleChange(){try{this.node.store.set(this.token,this.observer.observe(this.node.target,Jt))}catch(t){console.error(t)}}}class po{constructor(){this.values=new Map}set(t,r){this.values.get(t)!==r&&(this.values.set(t,r),D.getNotifier(this).notify(t.id))}get(t){return D.track(this,t.id),this.values.get(t)}delete(t){this.values.delete(t),D.getNotifier(this).notify(t.id)}all(){return this.values.entries()}}const Gt=new WeakMap,Wt=new WeakMap;class C{constructor(t){this.target=t,this.store=new po,this.children=[],this.assignedValues=new Map,this.reflecting=new Set,this.bindingObservers=new Map,this.tokenValueChangeHandler={handleChange:(r,i)=>{const n=B.getTokenById(i);n&&(n.notify(this.target),this.updateCSSTokenReflection(r,n))}},Gt.set(t,this),D.getNotifier(this.store).subscribe(this.tokenValueChangeHandler),t instanceof Ne?t.$fastController.addBehaviors([this]):t.isConnected&&this.bind()}static getOrCreate(t){return Gt.get(t)||new C(t)}static existsFor(t){return Gt.has(t)}static findParent(t){if(st!==t.target){let r=Ie(t.target);for(;r!==null;){if(Gt.has(r))return Gt.get(r);r=Ie(r)}return C.getOrCreate(st)}return null}static findClosestAssignedNode(t,r){let i=r;do{if(i.has(t))return i;i=i.parent?i.parent:i.target!==st?C.getOrCreate(st):null}while(i!==null);return null}get parent(){return Wt.get(this)||null}updateCSSTokenReflection(t,r){if(B.isCSSDesignToken(r)){const i=this.parent,n=this.isReflecting(r);if(i){const s=i.get(r),o=t.get(r);s!==o&&!n?this.reflectToCSS(r):s===o&&n&&this.stopReflectToCSS(r)}else n||this.reflectToCSS(r)}}has(t){return this.assignedValues.has(t)}get(t){const r=this.store.get(t);if(r!==void 0)return r;const i=this.getRaw(t);if(i!==void 0)return this.hydrate(t,i),this.get(t)}getRaw(t){var r;return this.assignedValues.has(t)?this.assignedValues.get(t):(r=C.findClosestAssignedNode(t,this))===null||r===void 0?void 0:r.getRaw(t)}set(t,r){B.isDerivedDesignTokenValue(this.assignedValues.get(t))&&this.tearDownBindingObserver(t),this.assignedValues.set(t,r),B.isDerivedDesignTokenValue(r)?this.setupBindingObserver(t,r):this.store.set(t,r)}delete(t){this.assignedValues.delete(t),this.tearDownBindingObserver(t);const r=this.getRaw(t);r?this.hydrate(t,r):this.store.delete(t)}bind(){const t=C.findParent(this);t&&t.appendChild(this);for(const r of this.assignedValues.keys())r.notify(this.target)}unbind(){this.parent&&Wt.get(this).removeChild(this);for(const t of this.bindingObservers.keys())this.tearDownBindingObserver(t)}appendChild(t){t.parent&&Wt.get(t).removeChild(t);const r=this.children.filter(i=>t.contains(i));Wt.set(t,this),this.children.push(t),r.forEach(i=>t.appendChild(i)),D.getNotifier(this.store).subscribe(t);for(const[i,n]of this.store.all())t.hydrate(i,this.bindingObservers.has(i)?this.getRaw(i):n),t.updateCSSTokenReflection(t.store,i)}removeChild(t){const r=this.children.indexOf(t);if(r!==-1&&this.children.splice(r,1),D.getNotifier(this.store).unsubscribe(t),t.parent!==this)return!1;const i=Wt.delete(t);for(const[n]of this.store.all())t.hydrate(n,t.getRaw(n)),t.updateCSSTokenReflection(t.store,n);return i}contains(t){return no(this.target,t.target)}reflectToCSS(t){this.isReflecting(t)||(this.reflecting.add(t),C.cssCustomPropertyReflector.startReflection(t,this.target))}stopReflectToCSS(t){this.isReflecting(t)&&(this.reflecting.delete(t),C.cssCustomPropertyReflector.stopReflection(t,this.target))}isReflecting(t){return this.reflecting.has(t)}handleChange(t,r){const i=B.getTokenById(r);i&&(this.hydrate(i,this.getRaw(i)),this.updateCSSTokenReflection(this.store,i))}hydrate(t,r){if(!this.has(t)){const i=this.bindingObservers.get(t);B.isDerivedDesignTokenValue(r)?i?i.source!==r&&(this.tearDownBindingObserver(t),this.setupBindingObserver(t,r)):this.setupBindingObserver(t,r):(i&&this.tearDownBindingObserver(t),this.store.set(t,r))}}setupBindingObserver(t,r){const i=new fo(r,t,this);return this.bindingObservers.set(t,i),i}tearDownBindingObserver(t){return this.bindingObservers.has(t)?(this.bindingObservers.get(t).disconnect(),this.bindingObservers.delete(t),!0):!1}}C.cssCustomPropertyReflector=new ho;p([z],C.prototype,"children",void 0);function go(e){return B.from(e)}const F=Object.freeze({create:go,notifyConnection(e){return!e.isConnected||!C.existsFor(e)?!1:(C.getOrCreate(e).bind(),!0)},notifyDisconnection(e){return e.isConnected||!C.existsFor(e)?!1:(C.getOrCreate(e).unbind(),!0)},registerRoot(e=st){L.registerRoot(e)},unregisterRoot(e=st){L.unregisterRoot(e)}}),gr=Object.freeze({definitionCallbackOnly:null,ignoreDuplicate:Symbol()}),vr=new Map,Te=new Map;let Lt=null;const Qt=k.createInterface(e=>e.cachedCallback(t=>(Lt===null&&(Lt=new dn(null,t)),Lt))),hn=Object.freeze({tagFor(e){return Te.get(e)},responsibleFor(e){const t=e.$$designSystem$$;return t||k.findResponsibleContainer(e).get(Qt)},getOrCreate(e){if(!e)return Lt===null&&(Lt=k.getOrCreateDOMContainer().get(Qt)),Lt;const t=e.$$designSystem$$;if(t)return t;const r=k.getOrCreateDOMContainer(e);if(r.has(Qt,!1))return r.get(Qt);{const i=new dn(e,r);return r.register(re.instance(Qt,i)),i}}});function vo(e,t,r){return typeof e=="string"?{name:e,type:t,callback:r}:e}class dn{constructor(t,r){this.owner=t,this.container=r,this.designTokensInitialized=!1,this.prefix="fast",this.shadowRootMode=void 0,this.disambiguate=()=>gr.definitionCallbackOnly,t!==null&&(t.$$designSystem$$=this)}withPrefix(t){return this.prefix=t,this}withShadowRootMode(t){return this.shadowRootMode=t,this}withElementDisambiguation(t){return this.disambiguate=t,this}withDesignTokenRoot(t){return this.designTokenRoot=t,this}register(...t){const r=this.container,i=[],n=this.disambiguate,s=this.shadowRootMode,o={elementPrefix:this.prefix,tryDefineElement(a,u,c){const h=vo(a,u,c),{name:v,callback:b,baseClass:S}=h;let{type:w}=h,I=v,K=vr.get(I),bt=!0;for(;K;){const tt=n(I,w,K);switch(tt){case gr.ignoreDuplicate:return;case gr.definitionCallbackOnly:bt=!1,K=void 0;break;default:I=tt,K=vr.get(I);break}}bt&&((Te.has(w)||w===E)&&(w=class extends w{}),vr.set(I,w),Te.set(w,I),S&&Te.set(S,I)),i.push(new bo(r,I,w,s,b,bt))}};this.designTokensInitialized||(this.designTokensInitialized=!0,this.designTokenRoot!==null&&F.registerRoot(this.designTokenRoot)),r.registerWithContext(o,...t);for(const a of i)a.callback(a),a.willDefine&&a.definition!==null&&a.definition.define();return this}}class bo{constructor(t,r,i,n,s,o){this.container=t,this.name=r,this.type=i,this.shadowRootMode=n,this.callback=s,this.willDefine=o,this.definition=null}definePresentation(t){rn.define(this.name,t,this.container)}defineElement(t){this.definition=new Be(this.type,Object.assign(Object.assign({},t),{name:this.name}))}tagFor(t){return hn.tagFor(t)}}const yo=(e,t)=>A`
    <template role="${r=>r.role}" aria-orientation="${r=>r.orientation}"></template>
`,mo={separator:"separator"};class Nr extends E{constructor(){super(...arguments),this.role=mo.separator,this.orientation=js.horizontal}}p([g],Nr.prototype,"role",void 0);p([g],Nr.prototype,"orientation",void 0);class wo extends E{}class xo extends ln(wo){constructor(){super(...arguments),this.proxy=document.createElement("input")}}const $o={text:"text"};let j=class extends xo{constructor(){super(...arguments),this.type=$o.text}readOnlyChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.readOnly=this.readOnly,this.validate())}autofocusChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.autofocus=this.autofocus,this.validate())}placeholderChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.placeholder=this.placeholder)}typeChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.type=this.type,this.validate())}listChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.setAttribute("list",this.list),this.validate())}maxlengthChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.maxLength=this.maxlength,this.validate())}minlengthChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.minLength=this.minlength,this.validate())}patternChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.pattern=this.pattern,this.validate())}sizeChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.size=this.size)}spellcheckChanged(){this.proxy instanceof HTMLInputElement&&(this.proxy.spellcheck=this.spellcheck)}connectedCallback(){super.connectedCallback(),this.proxy.setAttribute("type",this.type),this.validate(),this.autofocus&&m.queueUpdate(()=>{this.focus()})}select(){this.control.select(),this.$emit("select")}handleTextInput(){this.value=this.control.value}handleChange(){this.$emit("change")}validate(){super.validate(this.control)}};p([g({attribute:"readonly",mode:"boolean"})],j.prototype,"readOnly",void 0);p([g({mode:"boolean"})],j.prototype,"autofocus",void 0);p([g],j.prototype,"placeholder",void 0);p([g],j.prototype,"type",void 0);p([g],j.prototype,"list",void 0);p([g({converter:kt})],j.prototype,"maxlength",void 0);p([g({converter:kt})],j.prototype,"minlength",void 0);p([g],j.prototype,"pattern",void 0);p([g({converter:kt})],j.prototype,"size",void 0);p([g({mode:"boolean"})],j.prototype,"spellcheck",void 0);p([z],j.prototype,"defaultSlottedNodes",void 0);class fn{}vt(fn,T);vt(j,oe,fn);const pi=44,Fo=(e,t)=>A`
    <template
        role="progressbar"
        aria-valuenow="${r=>r.value}"
        aria-valuemin="${r=>r.min}"
        aria-valuemax="${r=>r.max}"
        class="${r=>r.paused?"paused":""}"
    >
        ${Ji(r=>typeof r.value=="number",A`
                <svg
                    class="progress"
                    part="progress"
                    viewBox="0 0 16 16"
                    slot="determinate"
                >
                    <circle
                        class="background"
                        part="background"
                        cx="8px"
                        cy="8px"
                        r="7px"
                    ></circle>
                    <circle
                        class="determinate"
                        part="determinate"
                        style="stroke-dasharray: ${r=>pi*r.percentComplete/100}px ${pi}px"
                        cx="8px"
                        cy="8px"
                        r="7px"
                    ></circle>
                </svg>
            `,A`
                <slot name="indeterminate" slot="indeterminate">
                    ${t.indeterminateIndicator||""}
                </slot>
            `)}
    </template>
`;class Nt extends E{constructor(){super(...arguments),this.percentComplete=0}valueChanged(){this.$fastController.isConnected&&this.updatePercentComplete()}minChanged(){this.$fastController.isConnected&&this.updatePercentComplete()}maxChanged(){this.$fastController.isConnected&&this.updatePercentComplete()}connectedCallback(){super.connectedCallback(),this.updatePercentComplete()}updatePercentComplete(){const t=typeof this.min=="number"?this.min:0,r=typeof this.max=="number"?this.max:100,i=typeof this.value=="number"?this.value:0,n=r-t;this.percentComplete=n===0?0:Math.fround((i-t)/n*100)}}p([g({converter:kt})],Nt.prototype,"value",void 0);p([g({converter:kt})],Nt.prototype,"min",void 0);p([g({converter:kt})],Nt.prototype,"max",void 0);p([g({mode:"boolean"})],Nt.prototype,"paused",void 0);p([z],Nt.prototype,"percentComplete",void 0);function So(e,t,r){return e.nodeType!==Node.TEXT_NODE?!0:typeof e.nodeValue=="string"&&!!e.nodeValue.trim().length}const ko=(e,t)=>A`
    <template slot="tabpanel" role="tabpanel">
        <slot></slot>
    </template>
`;class Do extends E{}const To=(e,t)=>A`
    <template slot="tab" role="tab" aria-disabled="${r=>r.disabled}">
        <slot></slot>
    </template>
`;class pn extends E{}p([g({mode:"boolean"})],pn.prototype,"disabled",void 0);const Co=(e,t)=>A`
    <template class="${r=>r.orientation}">
        ${le(e,t)}
        <div class="tablist" part="tablist" role="tablist">
            <slot class="tab" name="tab" part="tab" ${$t("tabs")}></slot>

            ${Ji(r=>r.showActiveIndicator,A`
                    <div
                        ${_("activeIndicatorRef")}
                        class="activeIndicator"
                        part="activeIndicator"
                    ></div>
                `)}
        </div>
        ${ae(e,t)}
        <div class="tabpanel" part="tabpanel">
            <slot name="tabpanel" ${$t("tabpanels")}></slot>
        </div>
    </template>
`,gi={horizontal:"horizontal"};class lt extends E{constructor(){super(...arguments),this.orientation=gi.horizontal,this.activeindicator=!0,this.showActiveIndicator=!0,this.prevActiveTabIndex=0,this.activeTabIndex=0,this.ticking=!1,this.change=()=>{this.$emit("change",this.activetab)},this.isDisabledElement=t=>t.getAttribute("aria-disabled")==="true",this.isHiddenElement=t=>t.hasAttribute("hidden"),this.isFocusableElement=t=>!this.isDisabledElement(t)&&!this.isHiddenElement(t),this.setTabs=()=>{const t="gridColumn",r="gridRow",i=this.isHorizontal()?t:r;this.activeTabIndex=this.getActiveIndex(),this.showActiveIndicator=!1,this.tabs.forEach((n,s)=>{if(n.slot==="tab"){const o=this.activeTabIndex===s&&this.isFocusableElement(n);this.activeindicator&&this.isFocusableElement(n)&&(this.showActiveIndicator=!0);const a=this.tabIds[s],u=this.tabpanelIds[s];n.setAttribute("id",a),n.setAttribute("aria-selected",o?"true":"false"),n.setAttribute("aria-controls",u),n.addEventListener("click",this.handleTabClick),n.addEventListener("keydown",this.handleTabKeyDown),n.setAttribute("tabindex",o?"0":"-1"),o&&(this.activetab=n,this.activeid=a)}n.style[t]="",n.style[r]="",n.style[i]=`${s+1}`,this.isHorizontal()?n.classList.remove("vertical"):n.classList.add("vertical")})},this.setTabPanels=()=>{this.tabpanels.forEach((t,r)=>{const i=this.tabIds[r],n=this.tabpanelIds[r];t.setAttribute("id",n),t.setAttribute("aria-labelledby",i),this.activeTabIndex!==r?t.setAttribute("hidden",""):t.removeAttribute("hidden")})},this.handleTabClick=t=>{const r=t.currentTarget;r.nodeType===1&&this.isFocusableElement(r)&&(this.prevActiveTabIndex=this.activeTabIndex,this.activeTabIndex=this.tabs.indexOf(r),this.setComponent())},this.handleTabKeyDown=t=>{if(this.isHorizontal())switch(t.key){case Gs:t.preventDefault(),this.adjustBackward(t);break;case Ws:t.preventDefault(),this.adjustForward(t);break}else switch(t.key){case sn:t.preventDefault(),this.adjustBackward(t);break;case nn:t.preventDefault(),this.adjustForward(t);break}switch(t.key){case on:t.preventDefault(),this.adjust(-this.activeTabIndex);break;case an:t.preventDefault(),this.adjust(this.tabs.length-this.activeTabIndex-1);break}},this.adjustForward=t=>{const r=this.tabs;let i=0;for(i=this.activetab?r.indexOf(this.activetab)+1:1,i===r.length&&(i=0);i<r.length&&r.length>1;)if(this.isFocusableElement(r[i])){this.moveToTabByIndex(r,i);break}else{if(this.activetab&&i===r.indexOf(this.activetab))break;i+1>=r.length?i=0:i+=1}},this.adjustBackward=t=>{const r=this.tabs;let i=0;for(i=this.activetab?r.indexOf(this.activetab)-1:0,i=i<0?r.length-1:i;i>=0&&r.length>1;)if(this.isFocusableElement(r[i])){this.moveToTabByIndex(r,i);break}else i-1<0?i=r.length-1:i-=1},this.moveToTabByIndex=(t,r)=>{const i=t[r];this.activetab=i,this.prevActiveTabIndex=this.activeTabIndex,this.activeTabIndex=r,i.focus(),this.setComponent()}}orientationChanged(){this.$fastController.isConnected&&(this.setTabs(),this.setTabPanels(),this.handleActiveIndicatorPosition())}activeidChanged(t,r){this.$fastController.isConnected&&this.tabs.length<=this.tabpanels.length&&(this.prevActiveTabIndex=this.tabs.findIndex(i=>i.id===t),this.setTabs(),this.setTabPanels(),this.handleActiveIndicatorPosition())}tabsChanged(){this.$fastController.isConnected&&this.tabs.length<=this.tabpanels.length&&(this.tabIds=this.getTabIds(),this.tabpanelIds=this.getTabPanelIds(),this.setTabs(),this.setTabPanels(),this.handleActiveIndicatorPosition())}tabpanelsChanged(){this.$fastController.isConnected&&this.tabpanels.length<=this.tabs.length&&(this.tabIds=this.getTabIds(),this.tabpanelIds=this.getTabPanelIds(),this.setTabs(),this.setTabPanels(),this.handleActiveIndicatorPosition())}getActiveIndex(){return this.activeid!==void 0?this.tabIds.indexOf(this.activeid)===-1?0:this.tabIds.indexOf(this.activeid):0}getTabIds(){return this.tabs.map(t=>{var r;return(r=t.getAttribute("id"))!==null&&r!==void 0?r:`tab-${li()}`})}getTabPanelIds(){return this.tabpanels.map(t=>{var r;return(r=t.getAttribute("id"))!==null&&r!==void 0?r:`panel-${li()}`})}setComponent(){this.activeTabIndex!==this.prevActiveTabIndex&&(this.activeid=this.tabIds[this.activeTabIndex],this.focusTab(),this.change())}isHorizontal(){return this.orientation===gi.horizontal}handleActiveIndicatorPosition(){this.showActiveIndicator&&this.activeindicator&&this.activeTabIndex!==this.prevActiveTabIndex&&(this.ticking?this.ticking=!1:(this.ticking=!0,this.animateActiveIndicator()))}animateActiveIndicator(){this.ticking=!0;const t=this.isHorizontal()?"gridColumn":"gridRow",r=this.isHorizontal()?"translateX":"translateY",i=this.isHorizontal()?"offsetLeft":"offsetTop",n=this.activeIndicatorRef[i];this.activeIndicatorRef.style[t]=`${this.activeTabIndex+1}`;const s=this.activeIndicatorRef[i];this.activeIndicatorRef.style[t]=`${this.prevActiveTabIndex+1}`;const o=s-n;this.activeIndicatorRef.style.transform=`${r}(${o}px)`,this.activeIndicatorRef.classList.add("activeIndicatorTransition"),this.activeIndicatorRef.addEventListener("transitionend",()=>{this.ticking=!1,this.activeIndicatorRef.style[t]=`${this.activeTabIndex+1}`,this.activeIndicatorRef.style.transform=`${r}(0px)`,this.activeIndicatorRef.classList.remove("activeIndicatorTransition")})}adjust(t){const r=this.tabs.filter(o=>this.isFocusableElement(o)),i=r.indexOf(this.activetab),n=Ys(0,r.length-1,i+t),s=this.tabs.indexOf(r[n]);s>-1&&this.moveToTabByIndex(this.tabs,s)}focusTab(){this.tabs[this.activeTabIndex].focus()}connectedCallback(){super.connectedCallback(),this.tabIds=this.getTabIds(),this.tabpanelIds=this.getTabPanelIds(),this.activeTabIndex=this.getActiveIndex()}}p([g],lt.prototype,"orientation",void 0);p([g],lt.prototype,"activeid",void 0);p([z],lt.prototype,"tabs",void 0);p([z],lt.prototype,"tabpanels",void 0);p([g({mode:"boolean"})],lt.prototype,"activeindicator",void 0);p([z],lt.prototype,"activeIndicatorRef",void 0);p([z],lt.prototype,"showActiveIndicator",void 0);vt(lt,oe);const Vo=(e,t)=>A`
    <template
        class="
            ${r=>r.readOnly?"readonly":""}
        "
    >
        <label
            part="label"
            for="control"
            class="${r=>r.defaultSlottedNodes&&r.defaultSlottedNodes.length?"label":"label label__hidden"}"
        >
            <slot
                ${$t({property:"defaultSlottedNodes",filter:So})}
            ></slot>
        </label>
        <div class="root" part="root">
            ${le(e,t)}
            <input
                class="control"
                part="control"
                id="control"
                @input="${r=>r.handleTextInput()}"
                @change="${r=>r.handleChange()}"
                ?autofocus="${r=>r.autofocus}"
                ?disabled="${r=>r.disabled}"
                list="${r=>r.list}"
                maxlength="${r=>r.maxlength}"
                minlength="${r=>r.minlength}"
                pattern="${r=>r.pattern}"
                placeholder="${r=>r.placeholder}"
                ?readonly="${r=>r.readOnly}"
                ?required="${r=>r.required}"
                size="${r=>r.size}"
                ?spellcheck="${r=>r.spellcheck}"
                :value="${r=>r.value}"
                type="${r=>r.type}"
                aria-atomic="${r=>r.ariaAtomic}"
                aria-busy="${r=>r.ariaBusy}"
                aria-controls="${r=>r.ariaControls}"
                aria-current="${r=>r.ariaCurrent}"
                aria-describedby="${r=>r.ariaDescribedby}"
                aria-details="${r=>r.ariaDetails}"
                aria-disabled="${r=>r.ariaDisabled}"
                aria-errormessage="${r=>r.ariaErrormessage}"
                aria-flowto="${r=>r.ariaFlowto}"
                aria-haspopup="${r=>r.ariaHaspopup}"
                aria-hidden="${r=>r.ariaHidden}"
                aria-invalid="${r=>r.ariaInvalid}"
                aria-keyshortcuts="${r=>r.ariaKeyshortcuts}"
                aria-label="${r=>r.ariaLabel}"
                aria-labelledby="${r=>r.ariaLabelledby}"
                aria-live="${r=>r.ariaLive}"
                aria-owns="${r=>r.ariaOwns}"
                aria-relevant="${r=>r.ariaRelevant}"
                aria-roledescription="${r=>r.ariaRoledescription}"
                ${_("control")}
            />
            ${ae(e,t)}
        </div>
    </template>
`;class Io{constructor(t){this.listenerCache=new WeakMap,this.query=t}bind(t){const{query:r}=this,i=this.constructListener(t);i.bind(r)(),r.addListener(i),this.listenerCache.set(t,i)}unbind(t){const r=this.listenerCache.get(t);r&&(this.query.removeListener(r),this.listenerCache.delete(t))}}class ue extends Io{constructor(t,r){super(t),this.styles=r}static with(t){return r=>new ue(t,r)}constructListener(t){let r=!1;const i=this.styles;return function(){const{matches:s}=this;s&&!r?(t.$fastController.addStyles(i),r=s):!s&&r&&(t.$fastController.removeStyles(i),r=s)}}unbind(t){super.unbind(t),t.$fastController.removeStyles(this.styles)}}const J=ue.with(window.matchMedia("(forced-colors)"));ue.with(window.matchMedia("(prefers-color-scheme: dark)"));ue.with(window.matchMedia("(prefers-color-scheme: light)"));class Ro{constructor(t,r,i){this.propertyName=t,this.value=r,this.styles=i}bind(t){D.getNotifier(t).subscribe(this,this.propertyName),this.handleChange(t,this.propertyName)}unbind(t){D.getNotifier(t).unsubscribe(this,this.propertyName),t.$fastController.removeStyles(this.styles)}handleChange(t,r){t[r]===this.value?t.$fastController.addStyles(this.styles):t.$fastController.removeStyles(this.styles)}}const gn="not-allowed",Ao=":host([hidden]){display:none}";function rt(e){return`${Ao}:host{display:${e}}`}const M=_s()?"focus-visible":"focus";function xt(e,t,r){return isNaN(e)||e<=t?t:e>=r?r:e}function br(e,t,r){return isNaN(e)||e<=t?0:e>=r?1:e/(r-t)}function mt(e,t,r){return isNaN(e)?t:t+e*(r-t)}function Lo(e){const t=Math.round(xt(e,0,255)).toString(16);return t.length===1?"0"+t:t}function me(e,t,r){return isNaN(e)||e<=0?t:e>=1?r:t+e*(r-t)}function N(e,t){const r=Math.pow(10,t);return Math.round(e*r)/r}class ie{constructor(t,r,i){this.h=t,this.s=r,this.l=i}static fromObject(t){return t&&!isNaN(t.h)&&!isNaN(t.s)&&!isNaN(t.l)?new ie(t.h,t.s,t.l):null}equalValue(t){return this.h===t.h&&this.s===t.s&&this.l===t.l}roundToPrecision(t){return new ie(N(this.h,t),N(this.s,t),N(this.l,t))}toObject(){return{h:this.h,s:this.s,l:this.l}}}class P{constructor(t,r,i){this.l=t,this.a=r,this.b=i}static fromObject(t){return t&&!isNaN(t.l)&&!isNaN(t.a)&&!isNaN(t.b)?new P(t.l,t.a,t.b):null}equalValue(t){return this.l===t.l&&this.a===t.a&&this.b===t.b}roundToPrecision(t){return new P(N(this.l,t),N(this.a,t),N(this.b,t))}toObject(){return{l:this.l,a:this.a,b:this.b}}}P.epsilon=216/24389;P.kappa=24389/27;class V{constructor(t,r,i,n){this.r=t,this.g=r,this.b=i,this.a=typeof n=="number"&&!isNaN(n)?n:1}static fromObject(t){return t&&!isNaN(t.r)&&!isNaN(t.g)&&!isNaN(t.b)?new V(t.r,t.g,t.b,t.a):null}equalValue(t){return this.r===t.r&&this.g===t.g&&this.b===t.b&&this.a===t.a}toStringHexRGB(){return"#"+[this.r,this.g,this.b].map(this.formatHexValue).join("")}toStringHexRGBA(){return this.toStringHexRGB()+this.formatHexValue(this.a)}toStringHexARGB(){return"#"+[this.a,this.r,this.g,this.b].map(this.formatHexValue).join("")}toStringWebRGB(){return`rgb(${Math.round(mt(this.r,0,255))},${Math.round(mt(this.g,0,255))},${Math.round(mt(this.b,0,255))})`}toStringWebRGBA(){return`rgba(${Math.round(mt(this.r,0,255))},${Math.round(mt(this.g,0,255))},${Math.round(mt(this.b,0,255))},${xt(this.a,0,1)})`}roundToPrecision(t){return new V(N(this.r,t),N(this.g,t),N(this.b,t),N(this.a,t))}clamp(){return new V(xt(this.r,0,1),xt(this.g,0,1),xt(this.b,0,1),xt(this.a,0,1))}toObject(){return{r:this.r,g:this.g,b:this.b,a:this.a}}formatHexValue(t){return Lo(mt(t,0,255))}}class U{constructor(t,r,i){this.x=t,this.y=r,this.z=i}static fromObject(t){return t&&!isNaN(t.x)&&!isNaN(t.y)&&!isNaN(t.z)?new U(t.x,t.y,t.z):null}equalValue(t){return this.x===t.x&&this.y===t.y&&this.z===t.z}roundToPrecision(t){return new U(N(this.x,t),N(this.y,t),N(this.z,t))}toObject(){return{x:this.x,y:this.y,z:this.z}}}U.whitePoint=new U(.95047,1,1.08883);function Po(e){return e.r*.2126+e.g*.7152+e.b*.0722}function vn(e){function t(r){return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)}return Po(new V(t(e.r),t(e.g),t(e.b),1))}function yr(e,t,r){return r-t===0?0:(e-t)/(r-t)}function mr(e,t,r){const i=yr(e.r,t.r,r.r),n=yr(e.g,t.g,r.g),s=yr(e.b,t.b,r.b);return(i+n+s)/3}function Eo(e,t,r=null){let i=0,n=r;return n!==null?i=mr(e,t,n):(n=new V(0,0,0,1),i=mr(e,t,n),i<=0&&(n=new V(1,1,1,1),i=mr(e,t,n))),i=Math.round(i*1e3)/1e3,new V(n.r,n.g,n.b,i)}function vi(e){const t=Math.max(e.r,e.g,e.b),r=Math.min(e.r,e.g,e.b),i=t-r;let n=0;i!==0&&(t===e.r?n=60*((e.g-e.b)/i%6):t===e.g?n=60*((e.b-e.r)/i+2):n=60*((e.r-e.g)/i+4)),n<0&&(n+=360);const s=(t+r)/2;let o=0;return i!==0&&(o=i/(1-Math.abs(2*s-1))),new ie(n,o,s)}function Oo(e,t=1){const r=(1-Math.abs(2*e.l-1))*e.s,i=r*(1-Math.abs(e.h/60%2-1)),n=e.l-r/2;let s=0,o=0,a=0;return e.h<60?(s=r,o=i,a=0):e.h<120?(s=i,o=r,a=0):e.h<180?(s=0,o=r,a=i):e.h<240?(s=0,o=i,a=r):e.h<300?(s=i,o=0,a=r):e.h<360&&(s=r,o=0,a=i),new V(s+n,o+n,a+n,t)}function Bo(e){const t=(e.l+16)/116,r=t+e.a/500,i=t-e.b/200,n=Math.pow(r,3),s=Math.pow(t,3),o=Math.pow(i,3);let a=0;n>P.epsilon?a=n:a=(116*r-16)/P.kappa;let u=0;e.l>P.epsilon*P.kappa?u=s:u=e.l/P.kappa;let c=0;return o>P.epsilon?c=o:c=(116*i-16)/P.kappa,a=U.whitePoint.x*a,u=U.whitePoint.y*u,c=U.whitePoint.z*c,new U(a,u,c)}function No(e){function t(u){return u>P.epsilon?Math.pow(u,1/3):(P.kappa*u+16)/116}const r=t(e.x/U.whitePoint.x),i=t(e.y/U.whitePoint.y),n=t(e.z/U.whitePoint.z),s=116*i-16,o=500*(r-i),a=200*(i-n);return new P(s,o,a)}function Ho(e){function t(u){return u<=.04045?u/12.92:Math.pow((u+.055)/1.055,2.4)}const r=t(e.r),i=t(e.g),n=t(e.b),s=r*.4124564+i*.3575761+n*.1804375,o=r*.2126729+i*.7151522+n*.072175,a=r*.0193339+i*.119192+n*.9503041;return new U(s,o,a)}function Mo(e,t=1){function r(o){return o<=.0031308?o*12.92:1.055*Math.pow(o,1/2.4)-.055}const i=r(e.x*3.2404542-e.y*1.5371385-e.z*.4985314),n=r(e.x*-.969266+e.y*1.8760108+e.z*.041556),s=r(e.x*.0556434-e.y*.2040259+e.z*1.0572252);return new V(i,n,s,t)}function zo(e){return No(Ho(e))}function wr(e,t=1){return Mo(Bo(e),t)}var bi;(function(e){e[e.Burn=0]="Burn",e[e.Color=1]="Color",e[e.Darken=2]="Darken",e[e.Dodge=3]="Dodge",e[e.Lighten=4]="Lighten",e[e.Multiply=5]="Multiply",e[e.Overlay=6]="Overlay",e[e.Screen=7]="Screen"})(bi||(bi={}));function jo(e,t){if(t.a>=1)return t;if(t.a<=0)return new V(e.r,e.g,e.b,1);const r=t.a*t.r+(1-t.a)*e.r,i=t.a*t.g+(1-t.a)*e.g,n=t.a*t.b+(1-t.a)*e.b;return new V(r,i,n,1)}function we(e,t,r){return isNaN(e)||e<=0?t:e>=1?r:new V(me(e,t.r,r.r),me(e,t.g,r.g),me(e,t.b,r.b),me(e,t.a,r.a))}var yi;(function(e){e[e.RGB=0]="RGB",e[e.HSL=1]="HSL",e[e.HSV=2]="HSV",e[e.XYZ=3]="XYZ",e[e.LAB=4]="LAB",e[e.LCH=5]="LCH"})(yi||(yi={}));const qo=/^#((?:[0-9a-f]{6}|[0-9a-f]{3}))$/i;function Pt(e){const t=qo.exec(e);if(t===null)return null;let r=t[1];if(r.length===3){const n=r.charAt(0),s=r.charAt(1),o=r.charAt(2);r=n.concat(n,s,s,o,o)}const i=parseInt(r,16);return isNaN(i)?null:new V(br((i&16711680)>>>16,0,255),br((i&65280)>>>8,0,255),br(i&255,0,255),1)}function Re(e,t){const r=e.relativeLuminance>t.relativeLuminance?e:t,i=e.relativeLuminance>t.relativeLuminance?t:e;return(r.relativeLuminance+.05)/(i.relativeLuminance+.05)}const et=Object.freeze({create(e,t,r){return new Ae(e,t,r)},from(e){return new Ae(e.r,e.g,e.b)}});function Uo(e){const t={r:0,g:0,b:0,toColorString:()=>"",contrast:()=>0,relativeLuminance:0};for(const r in t)if(typeof t[r]!=typeof e[r])return!1;return!0}class Ae extends V{constructor(t,r,i){super(t,r,i,1),this.toColorString=this.toStringHexRGB,this.contrast=Re.bind(null,this),this.createCSS=this.toColorString,this.relativeLuminance=vn(this)}static fromObject(t){return new Ae(t.r,t.g,t.b)}}function kr(e,t,r=0,i=e.length-1){if(i===r)return e[r];const n=Math.floor((i-r)/2)+r;return t(e[n])?kr(e,t,r,n):kr(e,t,n+1,i)}const _o=(-.1+Math.sqrt(.21))/2;function he(e){return e.relativeLuminance<=_o}function Dt(e){return he(e)?-1:1}const mi={stepContrast:1.03,stepContrastRamp:.03,preserveSource:!1};function Go(e,t,r){return typeof e=="number"?ne.from(et.create(e,t,r)):ne.from(e)}function Wo(e,t){return Uo(e)?it.from(e,t):it.from(et.create(e.r,e.g,e.b),t)}const ne=Object.freeze({create:Go,from:Wo});class it{constructor(t,r){this.closestIndexCache=new Map,this.source=t,this.swatches=r,this.reversedSwatches=Object.freeze([...this.swatches].reverse()),this.lastIndex=this.swatches.length-1}colorContrast(t,r,i,n){i===void 0&&(i=this.closestIndexOf(t));let s=this.swatches;const o=this.lastIndex;let a=i;n===void 0&&(n=Dt(t));const u=c=>Re(t,c)>=r;return n===-1&&(s=this.reversedSwatches,a=o-a),kr(s,u,a,o)}get(t){return this.swatches[t]||this.swatches[xt(t,0,this.lastIndex)]}closestIndexOf(t){if(this.closestIndexCache.has(t.relativeLuminance))return this.closestIndexCache.get(t.relativeLuminance);let r=this.swatches.indexOf(t);if(r!==-1)return this.closestIndexCache.set(t.relativeLuminance,r),r;const i=this.swatches.reduce((n,s)=>Math.abs(s.relativeLuminance-t.relativeLuminance)<Math.abs(n.relativeLuminance-t.relativeLuminance)?s:n);return r=this.swatches.indexOf(i),this.closestIndexCache.set(t.relativeLuminance,r),r}static saturationBump(t,r){const n=vi(t).s,s=vi(r);if(s.s<n){const o=new ie(s.h,n,s.l);return Oo(o)}return r}static ramp(t){const r=t/100;return r>.5?(r-.5)/.5:2*r}static createHighResolutionPalette(t){const r=[],i=zo(V.fromObject(t).roundToPrecision(4)),n=wr(new P(0,i.a,i.b)).clamp().roundToPrecision(4),s=wr(new P(50,i.a,i.b)).clamp().roundToPrecision(4),o=wr(new P(100,i.a,i.b)).clamp().roundToPrecision(4),a=new V(0,0,0),u=new V(1,1,1),c=o.equalValue(u)?0:14,h=n.equalValue(a)?0:14;for(let v=100+c;v>=0-h;v-=.5){let b;if(v<0){const S=v/h+1;b=we(S,a,n)}else if(v<=50)b=we(it.ramp(v),n,s);else if(v<=100)b=we(it.ramp(v),s,o);else{const S=(v-100)/c;b=we(S,o,u)}b=it.saturationBump(s,b).roundToPrecision(4),r.push(et.from(b))}return new it(t,r)}static adjustEnd(t,r,i,n){const s=n===-1?r.swatches:r.reversedSwatches,o=c=>{const h=r.closestIndexOf(c);return n===1?r.lastIndex-h:h};n===1&&i.reverse();const a=t(i[i.length-2]);if(N(Re(i[i.length-1],i[i.length-2]),2)<a){i.pop();const c=r.colorContrast(s[r.lastIndex],a,void 0,n),h=o(c),v=o(i[i.length-2]),b=h-v;let S=1;for(let w=i.length-b-1;w<i.length;w++){const I=o(i[w]),K=w===i.length-1?r.lastIndex:I+S;i[w]=s[K],S++}}n===1&&i.reverse()}static createColorPaletteByContrast(t,r){const i=it.createHighResolutionPalette(t),n=a=>{const u=r.stepContrast+r.stepContrast*(1-a.relativeLuminance)*r.stepContrastRamp;return N(u,2)},s=[];let o=r.preserveSource?t:i.swatches[0];s.push(o);do{const a=n(o);o=i.colorContrast(o,a,void 0,1),s.push(o)}while(o.relativeLuminance>0);if(r.preserveSource){o=t;do{const a=n(o);o=i.colorContrast(o,a,void 0,-1),s.unshift(o)}while(o.relativeLuminance<1)}return this.adjustEnd(n,i,s,-1),r.preserveSource&&this.adjustEnd(n,i,s,1),s}static from(t,r){const i=r===void 0?mi:Object.assign(Object.assign({},mi),r);return new it(t,Object.freeze(it.createColorPaletteByContrast(t,i)))}}const Le=et.create(1,1,1),Hr=et.create(0,0,0),Qo=et.create(.5,.5,.5),xr=Pt("#0078D4"),Xo=et.create(xr.r,xr.g,xr.b);function bn(e,t,r,i,n){const s=h=>h.contrast(Le)>=n?Le:Hr,o=s(e),a=s(t),u=o.relativeLuminance===a.relativeLuminance?o:s(r),c=s(i);return{rest:o,hover:a,active:u,focus:c}}class Me{constructor(t,r,i,n){this.toColorString=()=>this.cssGradient,this.contrast=Re.bind(null,this),this.createCSS=this.toColorString,this.color=new V(t,r,i),this.cssGradient=n,this.relativeLuminance=vn(this.color),this.r=t,this.g=r,this.b=i}static fromObject(t,r){return new Me(t.r,t.g,t.b,r)}}const Yo=new V(0,0,0),Zo=new V(1,1,1);function yn(e,t,r,i,n,s,o,a,u=10,c=!1){const h=e.closestIndexOf(t);a===void 0&&(a=Dt(t));function v(nt){if(c){const jt=e.closestIndexOf(t),qt=e.get(jt),pe=nt.relativeLuminance<t.relativeLuminance?Yo:Zo,ge=Eo(Pt(nt.toColorString()),Pt(qt.toColorString()),pe).roundToPrecision(2),nr=jo(Pt(t.toColorString()),ge);return et.from(nr)}else return nt}const b=h+a*r,S=b+a*(i-r),w=b+a*(n-r),I=b+a*(s-r),K=a===-1?0:100-u,bt=a===-1?u:100;function tt(nt,jt){const qt=e.get(nt);if(jt){const pe=e.get(nt+a*o),ge=a===-1?pe:qt,nr=a===-1?qt:pe,Zn=`linear-gradient(${v(ge).toColorString()} ${K}%, ${v(nr).toColorString()} ${bt}%)`;return Me.fromObject(ge,Zn)}else return v(qt)}return{rest:tt(b,!0),hover:tt(S,!0),active:tt(w,!1),focus:tt(I,!0)}}function Jo(e,t,r,i,n,s,o,a){const u=e.closestIndexOf(t),c=Dt(t),h=u+c*r,v=h+c*(i-r),b=h+c*(n-r),S=h+c*(s-r),w=`calc(100% - ${a})`;function I(K,bt){const tt=e.get(K);if(bt){const nt=e.get(K+c*o),jt=`linear-gradient(${tt.toColorString()} ${w}, ${nt.toColorString()} ${w}, ${nt.toColorString()})`;return Me.fromObject(tt,jt)}else return tt}return{rest:I(h,!0),hover:I(v,!0),active:I(b,!1),focus:I(S,!0)}}function Ko(e,t,r){return e.colorContrast(t,r)}function Et(e,t,r,i,n,s,o,a){a==null&&(a=Dt(t));const u=e.closestIndexOf(e.colorContrast(t,r));return{rest:e.get(u+a*i),hover:e.get(u+a*n),active:e.get(u+a*s),focus:e.get(u+a*o)}}function ta(e,t,r,i,n,s,o,a=void 0,u,c,h,v,b,S=void 0){return he(t)?Et(e,t,u,c,h,v,b,S):Et(e,t,r,i,n,s,o,a)}function ea(e,t,r){return e.get(e.closestIndexOf(t)+Dt(t)*r)}function ft(e,t,r,i,n,s,o){const a=e.closestIndexOf(t);return o==null&&(o=Dt(t)),{rest:e.get(a+o*r),hover:e.get(a+o*i),active:e.get(a+o*n),focus:e.get(a+o*s)}}function Mr(e,t,r,i,n,s,o=void 0,a,u,c,h,v=void 0){return he(t)?ft(e,t,a,u,c,h,v):ft(e,t,r,i,n,s,o)}function ra(e,t){return he(t)?Le:Hr}function ia(e,t,r){return he(t)?Hr:Le}function na(e){return et.create(e,e,e)}var se;(function(e){e[e.LightMode=.98]="LightMode",e[e.DarkMode=.15]="DarkMode"})(se||(se={}));function de(e,t){return e.closestIndexOf(na(t))}function sa(e,t){return e.get(de(e,t))}function oa(e,t,r){return e.get(de(e,t)+r)}function mn(e,t,r){return e.get(de(e,t)+r*-1)}function aa(e,t,r){return e.get(de(e,t)+r*-1*2)}function la(e,t,r){return e.get(de(e,t)+r*-1*3)}const ca={Normal:400},{create:l}=F;function d(e){return F.create({name:e,cssCustomPropertyName:null})}const Wc=l("direction").withDefault(Sr.ltr),wn=l("disabled-opacity").withDefault(.3),ua=l("base-height-multiplier").withDefault(8),Qc=l("base-horizontal-spacing-multiplier").withDefault(3),ze=l("density").withDefault(0),O=l("design-unit").withDefault(4),ot=l("control-corner-radius").withDefault(4),Xt=l("layer-corner-radius").withDefault(8),R=l("stroke-width").withDefault(1),pt=l("focus-stroke-width").withDefault(2),ct=l("body-font").withDefault('"Segoe UI Variable", "Segoe UI", sans-serif'),ha=l("font-weight").withDefault(ca.Normal);function ut(e){return t=>{const r=e.getValueFor(t),i=ha.getValueFor(t);if(r.endsWith("px")){const n=Number.parseFloat(r.replace("px",""));if(n<=12)return`"wght" ${i}, "opsz" 8`;if(n>24)return`"wght" ${i}, "opsz" 36`}return`"wght" ${i}, "opsz" 10.5`}}const xn=l("type-ramp-base-font-size").withDefault("14px"),da=l("type-ramp-base-line-height").withDefault("20px"),fa=l("type-ramp-base-font-variations").withDefault(ut(xn)),$n=l("type-ramp-minus-1-font-size").withDefault("12px"),Fn=l("type-ramp-minus-1-line-height").withDefault("16px"),pa=l("type-ramp-minus-1-font-variations").withDefault(ut($n)),Sn=l("type-ramp-minus-2-font-size").withDefault("10px"),ga=l("type-ramp-minus-2-line-height").withDefault("14px"),va=l("type-ramp-minus-2-font-variations").withDefault(ut(Sn)),kn=l("type-ramp-plus-1-font-size").withDefault("16px"),ba=l("type-ramp-plus-1-line-height").withDefault("22px"),ya=l("type-ramp-plus-1-font-variations").withDefault(ut(kn)),Dn=l("type-ramp-plus-2-font-size").withDefault("20px"),ma=l("type-ramp-plus-2-line-height").withDefault("26px"),wa=l("type-ramp-plus-2-font-variations").withDefault(ut(Dn)),Tn=l("type-ramp-plus-3-font-size").withDefault("24px"),xa=l("type-ramp-plus-3-line-height").withDefault("32px"),$a=l("type-ramp-plus-3-font-variations").withDefault(ut(Tn)),Cn=l("type-ramp-plus-4-font-size").withDefault("28px"),Fa=l("type-ramp-plus-4-line-height").withDefault("36px"),Sa=l("type-ramp-plus-4-font-variations").withDefault(ut(Cn)),Vn=l("type-ramp-plus-5-font-size").withDefault("32px"),ka=l("type-ramp-plus-5-line-height").withDefault("40px"),Da=l("type-ramp-plus-5-font-variations").withDefault(ut(Vn)),In=l("type-ramp-plus-6-font-size").withDefault("40px"),Ta=l("type-ramp-plus-6-line-height").withDefault("52px"),Ca=l("type-ramp-plus-6-font-variations").withDefault(ut(In)),Tt=l("base-layer-luminance").withDefault(se.LightMode),wi=d("accent-fill-rest-delta").withDefault(0),xi=d("accent-fill-hover-delta").withDefault(-2),$i=d("accent-fill-active-delta").withDefault(-5),Fi=d("accent-fill-focus-delta").withDefault(0),Va=d("accent-foreground-rest-delta").withDefault(0),Ia=d("accent-foreground-hover-delta").withDefault(3),Ra=d("accent-foreground-active-delta").withDefault(-8),Aa=d("accent-foreground-focus-delta").withDefault(0),La=d("neutral-fill-rest-delta").withDefault(-1),Pa=d("neutral-fill-hover-delta").withDefault(1),Ea=d("neutral-fill-active-delta").withDefault(0),Oa=d("neutral-fill-focus-delta").withDefault(0),Ba=d("neutral-fill-input-rest-delta").withDefault(-1),Na=d("neutral-fill-input-hover-delta").withDefault(1),Ha=d("neutral-fill-input-active-delta").withDefault(0),Ma=d("neutral-fill-input-focus-delta").withDefault(-2),xe=d("neutral-fill-input-alt-rest-delta").withDefault(2),Si=d("neutral-fill-input-alt-hover-delta").withDefault(4),ki=d("neutral-fill-input-alt-active-delta").withDefault(6),Di=d("neutral-fill-input-alt-focus-delta").withDefault(2),St=d("neutral-fill-layer-rest-delta").withDefault(-2),za=d("neutral-fill-layer-hover-delta").withDefault(-3),ja=d("neutral-fill-layer-active-delta").withDefault(-3),$e=d("neutral-fill-layer-alt-rest-delta").withDefault(-1),qa=d("neutral-fill-secondary-rest-delta").withDefault(3),Ua=d("neutral-fill-secondary-hover-delta").withDefault(2),_a=d("neutral-fill-secondary-active-delta").withDefault(1),Ga=d("neutral-fill-secondary-focus-delta").withDefault(3),Wa=d("neutral-fill-stealth-rest-delta").withDefault(0),Qa=d("neutral-fill-stealth-hover-delta").withDefault(3),Xa=d("neutral-fill-stealth-active-delta").withDefault(2),Ya=d("neutral-fill-stealth-focus-delta").withDefault(0),Za=d("neutral-fill-strong-rest-delta").withDefault(0),Ja=d("neutral-fill-strong-hover-delta").withDefault(8),Ka=d("neutral-fill-strong-active-delta").withDefault(-5),tl=d("neutral-fill-strong-focus-delta").withDefault(0),el=d("neutral-stroke-rest-delta").withDefault(8),rl=d("neutral-stroke-hover-delta").withDefault(12),il=d("neutral-stroke-active-delta").withDefault(6),nl=d("neutral-stroke-focus-delta").withDefault(8),Rn=d("neutral-stroke-control-rest-delta").withDefault(3),An=d("neutral-stroke-control-hover-delta").withDefault(5),Ln=d("neutral-stroke-control-active-delta").withDefault(5),Pn=d("neutral-stroke-control-focus-delta").withDefault(5),sl=d("neutral-stroke-divider-rest-delta").withDefault(4),Ti=d("neutral-stroke-layer-rest-delta").withDefault(3),ol=d("neutral-stroke-layer-hover-delta").withDefault(3),al=d("neutral-stroke-layer-active-delta").withDefault(3),ll=d("neutral-stroke-strong-hover-delta").withDefault(0),cl=d("neutral-stroke-strong-active-delta").withDefault(0),ul=d("neutral-stroke-strong-focus-delta").withDefault(0),hl=l("neutral-base-color").withDefault(Qo),$=d("neutral-palette").withDefault(e=>ne.from(hl.getValueFor(e))),dl=l("accent-base-color").withDefault(Xo),zr=d("accent-palette").withDefault(e=>ne.from(dl.getValueFor(e))),fl=d("neutral-layer-card-container-recipe").withDefault({evaluate:e=>mn($.getValueFor(e),Tt.getValueFor(e),St.getValueFor(e))});l("neutral-layer-card-container").withDefault(e=>fl.getValueFor(e).evaluate(e));const pl=d("neutral-layer-floating-recipe").withDefault({evaluate:e=>oa($.getValueFor(e),Tt.getValueFor(e),St.getValueFor(e))}),Xc=l("neutral-layer-floating").withDefault(e=>pl.getValueFor(e).evaluate(e)),gl=d("neutral-layer-1-recipe").withDefault({evaluate:e=>sa($.getValueFor(e),Tt.getValueFor(e))}),vl=l("neutral-layer-1").withDefault(e=>gl.getValueFor(e).evaluate(e)),bl=d("neutral-layer-2-recipe").withDefault({evaluate:e=>mn($.getValueFor(e),Tt.getValueFor(e),St.getValueFor(e))});l("neutral-layer-2").withDefault(e=>bl.getValueFor(e).evaluate(e));const yl=d("neutral-layer-3-recipe").withDefault({evaluate:e=>aa($.getValueFor(e),Tt.getValueFor(e),St.getValueFor(e))});l("neutral-layer-3").withDefault(e=>yl.getValueFor(e).evaluate(e));const ml=d("neutral-layer-4-recipe").withDefault({evaluate:e=>la($.getValueFor(e),Tt.getValueFor(e),St.getValueFor(e))});l("neutral-layer-4").withDefault(e=>ml.getValueFor(e).evaluate(e));const x=l("fill-color").withDefault(e=>vl.getValueFor(e));var Pe;(function(e){e[e.normal=4.5]="normal",e[e.large=3]="large"})(Pe||(Pe={}));const je=d("accent-fill-recipe").withDefault({evaluate:(e,t)=>ta(zr.getValueFor(e),t||x.getValueFor(e),5,wi.getValueFor(e),xi.getValueFor(e),$i.getValueFor(e),Fi.getValueFor(e),void 0,8,wi.getValueFor(e),xi.getValueFor(e),$i.getValueFor(e),Fi.getValueFor(e),void 0)}),W=l("accent-fill-rest").withDefault(e=>je.getValueFor(e).evaluate(e).rest),Ot=l("accent-fill-hover").withDefault(e=>je.getValueFor(e).evaluate(e).hover),Bt=l("accent-fill-active").withDefault(e=>je.getValueFor(e).evaluate(e).active),qe=l("accent-fill-focus").withDefault(e=>je.getValueFor(e).evaluate(e).focus),Ue=d("foreground-on-accent-recipe").withDefault({evaluate:e=>bn(W.getValueFor(e),Ot.getValueFor(e),Bt.getValueFor(e),qe.getValueFor(e),Pe.normal)}),En=l("foreground-on-accent-rest").withDefault(e=>Ue.getValueFor(e).evaluate(e).rest),wl=l("foreground-on-accent-hover").withDefault(e=>Ue.getValueFor(e).evaluate(e).hover),xl=l("foreground-on-accent-active").withDefault(e=>Ue.getValueFor(e).evaluate(e).active);l("foreground-on-accent-focus").withDefault(e=>Ue.getValueFor(e).evaluate(e).focus);const _e=d("accent-foreground-recipe").withDefault({evaluate:(e,t)=>Et(zr.getValueFor(e),t||x.getValueFor(e),9.5,Va.getValueFor(e),Ia.getValueFor(e),Ra.getValueFor(e),Aa.getValueFor(e))}),On=l("accent-foreground-rest").withDefault(e=>_e.getValueFor(e).evaluate(e).rest),Bn=l("accent-foreground-hover").withDefault(e=>_e.getValueFor(e).evaluate(e).hover),Nn=l("accent-foreground-active").withDefault(e=>_e.getValueFor(e).evaluate(e).active);l("accent-foreground-focus").withDefault(e=>_e.getValueFor(e).evaluate(e).focus);const Ge=d("accent-stroke-control-recipe").withDefault({evaluate:(e,t)=>yn($.getValueFor(e),t||x.getValueFor(e),-3,-3,-3,-3,10,1,void 0,!0)}),$l=l("accent-stroke-control-rest").withDefault(e=>Ge.getValueFor(e).evaluate(e,W.getValueFor(e)).rest),Fl=l("accent-stroke-control-hover").withDefault(e=>Ge.getValueFor(e).evaluate(e,Ot.getValueFor(e)).hover),Sl=l("accent-stroke-control-active").withDefault(e=>Ge.getValueFor(e).evaluate(e,Bt.getValueFor(e)).active);l("accent-stroke-control-focus").withDefault(e=>Ge.getValueFor(e).evaluate(e,qe.getValueFor(e)).focus);const We=d("neutral-fill-recipe").withDefault({evaluate:(e,t)=>Mr($.getValueFor(e),t||x.getValueFor(e),La.getValueFor(e),Pa.getValueFor(e),Ea.getValueFor(e),Oa.getValueFor(e),void 0,2,3,1,2,void 0)}),Fe=l("neutral-fill-rest").withDefault(e=>We.getValueFor(e).evaluate(e).rest),Ci=l("neutral-fill-hover").withDefault(e=>We.getValueFor(e).evaluate(e).hover),Vi=l("neutral-fill-active").withDefault(e=>We.getValueFor(e).evaluate(e).active);l("neutral-fill-focus").withDefault(e=>We.getValueFor(e).evaluate(e).focus);const Ht=d("neutral-fill-input-recipe").withDefault({evaluate:(e,t)=>Mr($.getValueFor(e),t||x.getValueFor(e),Ba.getValueFor(e),Na.getValueFor(e),Ha.getValueFor(e),Ma.getValueFor(e),void 0,2,3,1,0,void 0)}),Se=l("neutral-fill-input-rest").withDefault(e=>Ht.getValueFor(e).evaluate(e).rest),Ii=l("neutral-fill-input-hover").withDefault(e=>Ht.getValueFor(e).evaluate(e).hover);l("neutral-fill-input-active").withDefault(e=>Ht.getValueFor(e).evaluate(e).active);const Ri=l("neutral-fill-input-focus").withDefault(e=>Ht.getValueFor(e).evaluate(e).focus),Qe=d("neutral-fill-input-alt-recipe").withDefault({evaluate:(e,t)=>Mr($.getValueFor(e),t||x.getValueFor(e),xe.getValueFor(e),Si.getValueFor(e),ki.getValueFor(e),Di.getValueFor(e),1,xe.getValueFor(e),xe.getValueFor(e)-Si.getValueFor(e),xe.getValueFor(e)-ki.getValueFor(e),Di.getValueFor(e),1)}),Yc=l("neutral-fill-input-alt-rest").withDefault(e=>Qe.getValueFor(e).evaluate(e).rest),Zc=l("neutral-fill-input-alt-hover").withDefault(e=>Qe.getValueFor(e).evaluate(e).hover),Jc=l("neutral-fill-input-alt-active").withDefault(e=>Qe.getValueFor(e).evaluate(e).active),Kc=l("neutral-fill-input-alt-focus").withDefault(e=>Qe.getValueFor(e).evaluate(e).focus),Ct=d("neutral-fill-layer-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),St.getValueFor(e),za.getValueFor(e),ja.getValueFor(e),St.getValueFor(e),1)}),kl=l("neutral-fill-layer-rest").withDefault(e=>Ct.getValueFor(e).evaluate(e).rest);l("neutral-fill-layer-hover").withDefault(e=>Ct.getValueFor(e).evaluate(e).hover);l("neutral-fill-layer-active").withDefault(e=>Ct.getValueFor(e).evaluate(e).active);const Dl=d("neutral-fill-layer-alt-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),$e.getValueFor(e),$e.getValueFor(e),$e.getValueFor(e),$e.getValueFor(e))}),Tl=l("neutral-fill-layer-alt-rest").withDefault(e=>Dl.getValueFor(e).evaluate(e).rest),Mt=d("neutral-fill-secondary-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),qa.getValueFor(e),Ua.getValueFor(e),_a.getValueFor(e),Ga.getValueFor(e))}),Dr=l("neutral-fill-secondary-rest").withDefault(e=>Mt.getValueFor(e).evaluate(e).rest),Cl=l("neutral-fill-secondary-hover").withDefault(e=>Mt.getValueFor(e).evaluate(e).hover),tu=l("neutral-fill-secondary-active").withDefault(e=>Mt.getValueFor(e).evaluate(e).active),Vl=l("neutral-fill-secondary-focus").withDefault(e=>Mt.getValueFor(e).evaluate(e).focus),Vt=d("neutral-fill-stealth-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),Wa.getValueFor(e),Qa.getValueFor(e),Xa.getValueFor(e),Ya.getValueFor(e))}),Ee=l("neutral-fill-stealth-rest").withDefault(e=>Vt.getValueFor(e).evaluate(e).rest),Hn=l("neutral-fill-stealth-hover").withDefault(e=>Vt.getValueFor(e).evaluate(e).hover),Mn=l("neutral-fill-stealth-active").withDefault(e=>Vt.getValueFor(e).evaluate(e).active),eu=l("neutral-fill-stealth-focus").withDefault(e=>Vt.getValueFor(e).evaluate(e).focus),Xe=d("neutral-fill-strong-recipe").withDefault({evaluate:(e,t)=>Et($.getValueFor(e),t||x.getValueFor(e),4.5,Za.getValueFor(e),Ja.getValueFor(e),Ka.getValueFor(e),tl.getValueFor(e))}),ru=l("neutral-fill-strong-rest").withDefault(e=>Xe.getValueFor(e).evaluate(e).rest),iu=l("neutral-fill-strong-hover").withDefault(e=>Xe.getValueFor(e).evaluate(e).hover),nu=l("neutral-fill-strong-active").withDefault(e=>Xe.getValueFor(e).evaluate(e).active);l("neutral-fill-strong-focus").withDefault(e=>Xe.getValueFor(e).evaluate(e).focus);const Ye=d("neutral-foreground-recipe").withDefault({evaluate:(e,t)=>Et($.getValueFor(e),t||x.getValueFor(e),16,0,-19,-30,0)}),Q=l("neutral-foreground-rest").withDefault(e=>Ye.getValueFor(e).evaluate(e).rest),su=l("neutral-foreground-hover").withDefault(e=>Ye.getValueFor(e).evaluate(e).hover),ou=l("neutral-foreground-active").withDefault(e=>Ye.getValueFor(e).evaluate(e).active);l("neutral-foreground-focus").withDefault(e=>Ye.getValueFor(e).evaluate(e).focus);const fe=d("neutral-foreground-hint-recipe").withDefault({evaluate:(e,t)=>Ko($.getValueFor(e),t||x.getValueFor(e),4.5)}),Ai=l("neutral-foreground-hint").withDefault(e=>fe.getValueFor(e).evaluate(e)),Ze=d("neutral-stroke-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),el.getValueFor(e),rl.getValueFor(e),il.getValueFor(e),nl.getValueFor(e))}),Oe=l("neutral-stroke-rest").withDefault(e=>Ze.getValueFor(e).evaluate(e).rest),Il=l("neutral-stroke-hover").withDefault(e=>Ze.getValueFor(e).evaluate(e).hover),Rl=l("neutral-stroke-active").withDefault(e=>Ze.getValueFor(e).evaluate(e).active);l("neutral-stroke-focus").withDefault(e=>Ze.getValueFor(e).evaluate(e).focus);const Je=d("neutral-stroke-control-recipe").withDefault({evaluate:(e,t)=>yn($.getValueFor(e),t||x.getValueFor(e),Rn.getValueFor(e),An.getValueFor(e),Ln.getValueFor(e),Pn.getValueFor(e),5)}),Al=l("neutral-stroke-control-rest").withDefault(e=>Je.getValueFor(e).evaluate(e).rest),Ll=l("neutral-stroke-control-hover").withDefault(e=>Je.getValueFor(e).evaluate(e).hover),Pl=l("neutral-stroke-control-active").withDefault(e=>Je.getValueFor(e).evaluate(e).active);l("neutral-stroke-control-focus").withDefault(e=>Je.getValueFor(e).evaluate(e).focus);const El=d("neutral-stroke-divider-recipe").withDefault({evaluate:(e,t)=>ea($.getValueFor(e),t||x.getValueFor(e),sl.getValueFor(e))}),Li=l("neutral-stroke-divider-rest").withDefault(e=>El.getValueFor(e).evaluate(e)),Ke=d("neutral-stroke-input-recipe").withDefault({evaluate:(e,t)=>Jo($.getValueFor(e),t||x.getValueFor(e),Rn.getValueFor(e),An.getValueFor(e),Ln.getValueFor(e),Pn.getValueFor(e),20,R.getValueFor(e)+"px")}),Pi=l("neutral-stroke-input-rest").withDefault(e=>Ke.getValueFor(e).evaluate(e).rest),Ol=l("neutral-stroke-input-hover").withDefault(e=>Ke.getValueFor(e).evaluate(e).hover);l("neutral-stroke-input-active").withDefault(e=>Ke.getValueFor(e).evaluate(e).active);l("neutral-stroke-input-focus").withDefault(e=>Ke.getValueFor(e).evaluate(e).focus);const jr=d("neutral-stroke-layer-recipe").withDefault({evaluate:(e,t)=>ft($.getValueFor(e),t||x.getValueFor(e),Ti.getValueFor(e),ol.getValueFor(e),al.getValueFor(e),Ti.getValueFor(e))}),Tr=l("neutral-stroke-layer-rest").withDefault(e=>jr.getValueFor(e).evaluate(e).rest);l("neutral-stroke-layer-hover").withDefault(e=>jr.getValueFor(e).evaluate(e).hover);l("neutral-stroke-layer-active").withDefault(e=>jr.getValueFor(e).evaluate(e).active);const tr=d("neutral-stroke-strong-recipe").withDefault({evaluate:(e,t)=>Et($.getValueFor(e),t||x.getValueFor(e),5.5,0,ll.getValueFor(e),cl.getValueFor(e),ul.getValueFor(e))}),au=l("neutral-stroke-strong-rest").withDefault(e=>tr.getValueFor(e).evaluate(e).rest),lu=l("neutral-stroke-strong-hover").withDefault(e=>tr.getValueFor(e).evaluate(e).hover),cu=l("neutral-stroke-strong-active").withDefault(e=>tr.getValueFor(e).evaluate(e).active);l("neutral-stroke-strong-focus").withDefault(e=>tr.getValueFor(e).evaluate(e).focus);const Bl=d("focus-stroke-outer-recipe").withDefault({evaluate:e=>ra($.getValueFor(e),x.getValueFor(e))}),qr=l("focus-stroke-outer").withDefault(e=>Bl.getValueFor(e).evaluate(e)),Nl=d("focus-stroke-inner-recipe").withDefault({evaluate:e=>ia(zr.getValueFor(e),x.getValueFor(e),qr.getValueFor(e))}),Hl=l("focus-stroke-inner").withDefault(e=>Nl.getValueFor(e).evaluate(e)),er=d("foreground-on-accent-large-recipe").withDefault({evaluate:e=>bn(W.getValueFor(e),Ot.getValueFor(e),Bt.getValueFor(e),qe.getValueFor(e),Pe.large)});l("foreground-on-accent-rest-large").withDefault(e=>er.getValueFor(e).evaluate(e).rest);l("foreground-on-accent-hover-large").withDefault(e=>er.getValueFor(e).evaluate(e,Ot.getValueFor(e)).hover);l("foreground-on-accent-active-large").withDefault(e=>er.getValueFor(e).evaluate(e,Bt.getValueFor(e)).active);l("foreground-on-accent-focus-large").withDefault(e=>er.getValueFor(e).evaluate(e,qe.getValueFor(e)).focus);const Ml=l("neutral-fill-inverse-rest-delta").withDefault(0),zl=l("neutral-fill-inverse-hover-delta").withDefault(-3),jl=l("neutral-fill-inverse-active-delta").withDefault(7),ql=l("neutral-fill-inverse-focus-delta").withDefault(0);function Ul(e,t,r,i,n,s){const o=Dt(t),a=e.closestIndexOf(e.colorContrast(t,14)),u=a+o*Math.abs(r-i),c=o===1?r<i:o*r>o*i;let h,v;return c?(h=a,v=u):(h=u,v=a),{rest:e.get(h),hover:e.get(v),active:e.get(h+o*n),focus:e.get(h+o*s)}}const rr=d("neutral-fill-inverse-recipe").withDefault({evaluate:(e,t)=>Ul($.getValueFor(e),t||x.getValueFor(e),Ml.getValueFor(e),zl.getValueFor(e),jl.getValueFor(e),ql.getValueFor(e))});l("neutral-fill-inverse-rest").withDefault(e=>rr.getValueFor(e).evaluate(e).rest);l("neutral-fill-inverse-hover").withDefault(e=>rr.getValueFor(e).evaluate(e).hover);l("neutral-fill-inverse-active").withDefault(e=>rr.getValueFor(e).evaluate(e).active);l("neutral-fill-inverse-focus").withDefault(e=>rr.getValueFor(e).evaluate(e).focus);const gt=X`
  font-family: ${ct};
  font-size: ${xn};
  line-height: ${da};
  font-weight: initial;
  font-variation-settings: ${fa};
`,_l=X`
  font-family: ${ct};
  font-size: ${$n};
  line-height: ${Fn};
  font-weight: initial;
  font-variation-settings: ${pa};
`;X`
  font-family: ${ct};
  font-size: ${Sn};
  line-height: ${ga};
  font-weight: initial;
  font-variation-settings: ${va};
`;X`
  font-family: ${ct};
  font-size: ${kn};
  line-height: ${ba};
  font-weight: initial;
  font-variation-settings: ${ya};
`;X`
  font-family: ${ct};
  font-size: ${Dn};
  line-height: ${ma};
  font-weight: initial;
  font-variation-settings: ${wa};
`;X`
  font-family: ${ct};
  font-size: ${Tn};
  line-height: ${xa};
  font-weight: initial;
  font-variation-settings: ${$a};
`;X`
  font-family: ${ct};
  font-size: ${Cn};
  line-height: ${Fa};
  font-weight: initial;
  font-variation-settings: ${Sa};
`;X`
  font-family: ${ct};
  font-size: ${Vn};
  line-height: ${ka};
  font-weight: initial;
  font-variation-settings: ${Da};
`;X`
  font-family: ${ct};
  font-size: ${In};
  line-height: ${Ta};
  font-weight: initial;
  font-variation-settings: ${Ca};
`;const Gl=(e,t)=>y`
    ${rt("flex")} :host {
      box-sizing: border-box;
      flex-direction: column;
      ${gt}
      color: ${Q};
      gap: calc(${O} * 1px);
    }
  `,ir=X`
  outline: calc(${pt} * 1px) solid ${qr};
  outline-offset: calc(${pt} * -1px);
`,Wl=X`
  outline: calc(${pt} * 1px) solid ${qr};
  outline-offset: calc(${R} * 1px);
`,at=X`(${ua} + ${ze}) * ${O}`,Ql=F.create("neutral-fill-stealth-rest-on-neutral-fill-layer-rest").withDefault(e=>{const t=Ct.getValueFor(e);return Vt.getValueFor(e).evaluate(e,t.evaluate(e).rest).rest}),Xl=F.create("neutral-fill-stealth-hover-on-neutral-fill-layer-rest").withDefault(e=>{const t=Ct.getValueFor(e);return Vt.getValueFor(e).evaluate(e,t.evaluate(e).rest).hover}),Yl=F.create("neutral-fill-stealth-active-on-neutral-fill-layer-rest").withDefault(e=>{const t=Ct.getValueFor(e);return Vt.getValueFor(e).evaluate(e,t.evaluate(e).rest).active}),Zl=(e,t)=>y`
    ${rt("flex")} :host {
      box-sizing: border-box;
      ${gt};
      flex-direction: column;
      background: ${kl};
      color: ${Q};
      border: calc(${R} * 1px) solid ${Tr};
      border-radius: calc(${Xt} * 1px);
    }

    .region {
      display: none;
      padding: calc(${O} * 2 * 1px);
      background: ${Tl};
    }

    .heading {
      display: grid;
      position: relative;
      grid-template-columns: auto 1fr auto auto;
      align-items: center;
    }

    .button {
      appearance: none;
      border: none;
      background: none;
      grid-column: 2;
      grid-row: 1;
      outline: none;
      margin: calc(${O} * 3 * 1px) 0;
      padding: 0 calc(${O} * 2 * 1px);
      text-align: left;
      color: inherit;
      cursor: pointer;
      font: inherit;
    }

    .button::before {
      content: '';
      position: absolute;
      top: calc(${R} * -1px);
      left: calc(${R} * -1px);
      right: calc(${R} * -1px);
      bottom: calc(${R} * -1px);
      cursor: pointer;
    }

    .button:${M}::before {
      ${ir}
      border-radius: calc(${Xt} * 1px);
    }

    :host(.expanded) .button:${M}::before {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    :host(.expanded) .region {
      display: block;
      border-top: calc(${R} * 1px) solid ${Tr};
      border-bottom-left-radius: calc((${Xt} - ${R}) * 1px);
      border-bottom-right-radius: calc((${Xt} - ${R}) * 1px);
    }

    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      grid-column: 4;
      pointer-events: none;
      background: ${Ql};
      border-radius: calc(${ot} * 1px);
      fill: currentcolor;
      width: calc(${at} * 1px);
      height: calc(${at} * 1px);
      margin: calc(${O} * 2 * 1px);
    }

    .heading:hover .icon {
      background: ${Xl};
    }

    .heading:active .icon {
      background: ${Yl};
    }

    slot[name='collapsed-icon'] {
      display: flex;
    }

    :host(.expanded) slot[name='collapsed-icon'] {
      display: none;
    }

    slot[name='expanded-icon'] {
      display: none;
    }

    :host(.expanded) slot[name='expanded-icon'] {
      display: flex;
    }

    .start {
      display: flex;
      align-items: center;
      padding-inline-start: calc(${O} * 2 * 1px);
      justify-content: center;
      grid-column: 1;
    }

    .end {
      display: flex;
      align-items: center;
      justify-content: center;
      grid-column: 3;
    }

    .icon,
    .start,
    .end {
      position: relative;
    }
  `.withBehaviors(J(y`
        .button:${M}::before {
          outline-color: ${f.Highlight};
        }
        .icon {
          fill: ${f.ButtonText};
        }
      `)),Jl=Ft.compose({baseName:"accordion-item",template:Ts,styles:Zl,collapsedIcon:`
    <svg width="12" height="12" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.15 4.65c.2-.2.5-.2.7 0L6 7.79l3.15-3.14a.5.5 0 11.7.7l-3.5 3.5a.5.5 0 01-.7 0l-3.5-3.5a.5.5 0 010-.7z"/>
    </svg>
  `,expandedIcon:`
    <svg width="12" height="12" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.15 7.35c.2.2.5.2.7 0L6 4.21l3.15 3.14a.5.5 0 10.7-.7l-3.5-3.5a.5.5 0 00-.7 0l-3.5 3.5a.5.5 0 000 .7z"/>
    </svg>
  `}),Kl=Er.compose({baseName:"accordion",template:zs,styles:Gl});function zt(e,t,r,i){var n=arguments.length,s=n<3?t:i===null?i=Object.getOwnPropertyDescriptor(t,r):i,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,r,i);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(s=(n<3?o(s):n>3?o(t,r,s):o(t,r))||s);return n>3&&s&&Object.defineProperty(t,r,s),s}const It=F.create({name:"elevation-shadow",cssCustomPropertyName:null}).withDefault({evaluate:(e,t,r)=>{let i=.12,n=.14;t>16&&(i=.2,n=.24);const s=`0 0 2px rgba(0, 0, 0, ${i})`,o=`0 calc(${t} * 0.5px) calc((${t} * 1px)) rgba(0, 0, 0, ${n})`;return`${s}, ${o}`}}),tc=F.create("elevation-shadow-card-rest-size").withDefault(4),ec=F.create("elevation-shadow-card-hover-size").withDefault(8),rc=F.create("elevation-shadow-card-active-size").withDefault(0),ic=F.create("elevation-shadow-card-focus-size").withDefault(8),nc=F.create("elevation-shadow-card-rest").withDefault(e=>It.getValueFor(e).evaluate(e,tc.getValueFor(e)));F.create("elevation-shadow-card-hover").withDefault(e=>It.getValueFor(e).evaluate(e,ec.getValueFor(e)));F.create("elevation-shadow-card-active").withDefault(e=>It.getValueFor(e).evaluate(e,rc.getValueFor(e)));F.create("elevation-shadow-card-focus").withDefault(e=>It.getValueFor(e).evaluate(e,ic.getValueFor(e)));const sc=F.create("elevation-shadow-tooltip-size").withDefault(16),uu=F.create("elevation-shadow-tooltip").withDefault(e=>It.getValueFor(e).evaluate(e,sc.getValueFor(e))),oc=F.create("elevation-shadow-flyout-size").withDefault(32),hu=F.create("elevation-shadow-flyout").withDefault(e=>It.getValueFor(e).evaluate(e,oc.getValueFor(e))),ac=F.create("elevation-shadow-dialog-size").withDefault(128),du=F.create("elevation-shadow-dialog").withDefault(e=>It.getValueFor(e).evaluate(e,ac.getValueFor(e))),zn=(e,t,r,i="[disabled]")=>y`
    ${rt("inline-flex")}
    
    :host {
      position: relative;
      box-sizing: border-box;
      ${gt}
      height: calc(${at} * 1px);
      min-width: calc(${at} * 1px);
      color: ${Q};
      border-radius: calc(${ot} * 1px);
      fill: currentcolor;
    }

    .control {
      border: calc(${R} * 1px) solid transparent;
      flex-grow: 1;
      box-sizing: border-box;
      display: inline-flex;
      justify-content: center;
      align-items: center;
      padding: 0 calc((10 + (${O} * 2 * ${ze})) * 1px);
      white-space: nowrap;
      outline: none;
      text-decoration: none;
      color: inherit;
      border-radius: inherit;
      fill: inherit;
      font-family: inherit;
    }

    .control,
    .end,
    .start {
      font: inherit;
    }

    .control.icon-only {
      padding: 0;
      line-height: 0;
    }

    .control:${M} {
      ${ir}
    }

    .control::-moz-focus-inner {
      border: 0;
    }

    .content {
      pointer-events: none;
    }

    .start,
    .end {
      display: flex;
      pointer-events: none;
    }

    .start {
      margin-inline-end: 11px;
    }

    .end {
      margin-inline-start: 11px;
    }
  `,jn=(e,t,r,i="[disabled]")=>y`
    .control {
      background: padding-box linear-gradient(${Fe}, ${Fe}),
        border-box ${Al};
    }

    :host(${r}:hover) .control {
      background: padding-box linear-gradient(${Ci}, ${Ci}),
        border-box ${Ll};
    }

    :host(${r}:active) .control {
      background: padding-box linear-gradient(${Vi}, ${Vi}),
        border-box ${Pl};
    }

    :host(${i}) .control {
      background: padding-box linear-gradient(${Fe}, ${Fe}),
        border-box ${Oe};
    }
  `.withBehaviors(J(y`
        .control {
          background: ${f.ButtonFace};
          border-color: ${f.ButtonText};
          color: ${f.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          forced-color-adjust: none;
          background: ${f.HighlightText};
          border-color: ${f.Highlight};
          color: ${f.Highlight};
        }

        :host(${i}) .control {
          background: transparent;
          border-color: ${f.GrayText};
          color: ${f.GrayText};
        }

        .control:${M} {
          outline-color: ${f.CanvasText};
        }

        :host([href]) .control {
          background: transparent;
          border-color: ${f.LinkText};
          color: ${f.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: transparent;
          border-color: ${f.CanvasText};
          color: ${f.CanvasText};
        }
    `)),qn=(e,t,r,i="[disabled]")=>y`
    .control {
      background: padding-box linear-gradient(${W}, ${W}),
        border-box ${$l};
      color: ${En};
    }

    :host(${r}:hover) .control {
      background: padding-box linear-gradient(${Ot}, ${Ot}),
        border-box ${Fl};
      color: ${wl};
    }

    :host(${r}:active) .control {
      background: padding-box linear-gradient(${Bt}, ${Bt}),
        border-box ${Sl};
      color: ${xl};
    }

    :host(${i}) .control {
      background: ${W};
    }

    .control:${M} {
      box-shadow: 0 0 0 calc(${pt} * 1px) ${Hl} inset !important;
    }
  `.withBehaviors(J(y`
        .control {
          forced-color-adjust: none;
          background: ${f.Highlight};
          color: ${f.HighlightText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: ${f.HighlightText};
          border-color: ${f.Highlight};
          color: ${f.Highlight};
        }

        :host(${i}) .control {
          background: transparent;
          border-color: ${f.GrayText};
          color: ${f.GrayText};
        }

        .control:${M} {
          outline-color: ${f.CanvasText};
          box-shadow: 0 0 0 calc(${pt} * 1px) ${f.HighlightText} inset !important;
        }

        :host([href]) .control {
          background: ${f.LinkText};
          color: ${f.HighlightText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: ${f.ButtonFace};
          border-color: ${f.LinkText};
          color: ${f.LinkText};
        }
      `)),lc=(e,t,r,i="[disabled]")=>y`
    :host {
      height: auto;
      font-family: inherit;
      font-size: inherit;
      line-height: inherit;
      min-width: 0;
    }

    .control {
      display: inline;
      padding: 0;
      border: none;
      box-shadow: none;
      line-height: 1;
    }

    :host(${r}) .control {
      color: ${On};
      text-decoration: underline 1px;
    }

    :host(${r}:hover) .control {
      color: ${Bn};
      text-decoration: none;
    }

    :host(${r}:active) .control {
      color: ${Nn};
      text-decoration: none;
    }

    .control:${M} {
      ${Wl}
    }
  `.withBehaviors(J(y`
        :host(${r}) .control {
          color: ${f.LinkText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          color: ${f.CanvasText};
        }

        .control:${M} {
          outline-color: ${f.CanvasText};
        }
      `)),Un=(e,t,r,i="[disabled]")=>y`
    :host {
      color: ${On};
    }

    .control {
      background: ${Ee};
    }

    :host(${r}:hover) .control {
      background: ${Hn};
      color: ${Bn};
    }

    :host(${r}:active) .control {
      background: ${Mn};
      color: ${Nn};
    }

    :host(${i}) .control {
      background: ${Ee};
    }
  `.withBehaviors(J(y`
        :host {
          color: ${f.ButtonText};
        }

        .control {
          forced-color-adjust: none;
          background: transparent;
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: transparent;
          border-color: ${f.ButtonText};
          color: ${f.ButtonText};
        }

        :host(${i}) .control {
          background: transparent;
          color: ${f.GrayText};
        }

        .control:${M} {
          outline-color: ${f.CanvasText};
        }

        :host([href]) .control {
          color: ${f.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          border-color: ${f.LinkText};
          color: ${f.LinkText};
        }
      `)),_n=(e,t,r,i="[disabled]")=>y`
    .control {
      background: transparent !important;
      border-color: ${Oe};
    }

    :host(${r}:hover) .control {
      border-color: ${Il};
    }

    :host(${r}:active) .control {
      border-color: ${Rl};
    }

    :host(${i}) .control {
      background: transparent !important;
      border-color: ${Oe};
    }
  `.withBehaviors(J(y`
        .control {
          border-color: ${f.ButtonText};
          color: ${f.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: ${f.HighlightText};
          border-color: ${f.Highlight};
          color: ${f.Highlight};
        }

        :host(${i}) .control {
          border-color: ${f.GrayText};
          color: ${f.GrayText};
        }

        .control:${M} {
          outline-color: ${f.CanvasText};
        }

        :host([href]) .control {
          border-color: ${f.LinkText};
          color: ${f.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          border-color: ${f.CanvasText};
          color: ${f.CanvasText};
        }
      `)),Gn=(e,t,r,i="[disabled]")=>y`
    .control {
      background: ${Ee};
    }

    :host(${r}:hover) .control {
      background: ${Hn};
    }

    :host(${r}:active) .control {
      background: ${Mn};
    }

    :host(${i}) .control {
      background: ${Ee};
    }
  `.withBehaviors(J(y`
        .control {
          forced-color-adjust: none;
          background: transparent;
          color: ${f.ButtonText};
        }

        :host(${r}:hover) .control,
        :host(${r}:active) .control {
          background: transparent;
          border-color: ${f.ButtonText};
          color: ${f.ButtonText};
        }

        :host(${i}) .control {
          background: transparent;
          color: ${f.GrayText};
        }
        
        .control:${M} {
          outline-color: ${f.CanvasText};
        }

        :host([href]) .control {
          color: ${f.LinkText};
        }

        :host([href]:hover) .control,
        :host([href]:active) .control {
          background: transparent;
          border-color: ${f.LinkText};
          color: ${f.LinkText};
        }
      `)),cc=F.create("input-placeholder-rest").withDefault(e=>{const t=Ht.getValueFor(e);return fe.getValueFor(e).evaluate(e,t.evaluate(e).rest)}),uc=F.create("input-placeholder-hover").withDefault(e=>{const t=Ht.getValueFor(e);return fe.getValueFor(e).evaluate(e,t.evaluate(e).hover)}),hc=F.create("input-filled-placeholder-rest").withDefault(e=>{const t=Mt.getValueFor(e);return fe.getValueFor(e).evaluate(e,t.evaluate(e).rest)}),dc=F.create("input-filled-placeholder-hover").withDefault(e=>{const t=Mt.getValueFor(e);return fe.getValueFor(e).evaluate(e,t.evaluate(e).hover)}),fc=(e,t,r)=>y`
  :host {
    ${gt}
    color: ${Q};
    fill: currentcolor;
    user-select: none;
    position: relative;
  }

  ${r} {
    box-sizing: border-box;
    position: relative;
    color: inherit;
    border: calc(${R} * 1px) solid transparent;
    border-radius: calc(${ot} * 1px);
    height: calc(${at} * 1px);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
  }

  .control {
    width: 100%;
    outline: none;
  }

  .label {
    display: block;
    color: ${Q};
    cursor: pointer;
    ${gt}
    margin-bottom: 4px;
  }

  .label__hidden {
    display: none;
    visibility: hidden;
  }

  :host([disabled]) ${r},
  :host([readonly]) ${r},
  :host([disabled]) .label,
  :host([readonly]) .label,
  :host([disabled]) .control,
  :host([readonly]) .control {
    cursor: ${gn};
  }

  :host([disabled]) {
    opacity: ${wn};
  }
`,pc=(e,t,r)=>y`
  @media (forced-colors: none) {
    :host(:not([disabled]):active)::after {
      left: 50%;
      width: 40%;
      transform: translateX(-50%);
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    :host(:not([disabled]):focus-within)::after {
      left: 0;
      width: 100%;
      transform: none;
    }

    :host(:not([disabled]):active)::after,
    :host(:not([disabled]):focus-within:not(:active))::after {
      content: '';
      position: absolute;
      height: calc(${pt} * 1px);
      bottom: 0;
      border-bottom: calc(${pt} * 1px) solid ${W};
      border-bottom-left-radius: calc(${ot} * 1px);
      border-bottom-right-radius: calc(${ot} * 1px);
      z-index: 2;
      transition: all 300ms cubic-bezier(0.1, 0.9, 0.2, 1);
    }
  }
`,gc=(e,t,r,i=":not([disabled]):not(:focus-within)")=>y`
  ${r} {
    background: padding-box linear-gradient(${Se}, ${Se}),
      border-box ${Pi};
  }

  :host(${i}:hover) ${r} {
    background: padding-box linear-gradient(${Ii}, ${Ii}),
      border-box ${Ol};
  }

  :host(:not([disabled]):focus-within) ${r} {
    background: padding-box linear-gradient(${Ri}, ${Ri}),
      border-box ${Pi};
  }
  
  :host([disabled]) ${r} {
    background: padding-box linear-gradient(${Se}, ${Se}),
      border-box ${Oe};
  }

  .control::placeholder {
    color: ${cc};
  }

  :host(${i}:hover) .control::placeholder {
    color: ${uc};
  }
`,vc=(e,t,r,i=":not([disabled]):not(:focus-within)")=>y`
  ${r} {
    background: ${Dr};
  }

  :host(${i}:hover) ${r} {
    background: ${Cl};
  }

  :host(:not([disabled]):focus-within) ${r} {
    background: ${Vl};
  }

  :host([disabled]) ${r} {
    background: ${Dr};
  }

  .control::placeholder {
    color: ${hc};
  }

  :host(${i}:hover) .control::placeholder {
    color: ${dc};
  }
`,bc=(e,t,r,i=":not([disabled]):not(:focus-within)")=>y`
  :host {
    color: ${f.ButtonText};
  }

  ${r} {
    background: ${f.ButtonFace};
    border-color: ${f.ButtonText};
  }

  :host(${i}:hover) ${r},
  :host(:not([disabled]):focus-within) ${r} {
    border-color: ${f.Highlight};
  }

  :host([disabled]) ${r} {
    opacity: 1;
    background: ${f.ButtonFace};
    border-color: ${f.GrayText};
  }

  .control::placeholder,
  :host(${i}:hover) .control::placeholder {
    color: ${f.CanvasText};
  }

  :host(:not([disabled]):focus) ${r} {
    ${ir}
    outline-color: ${f.Highlight};
  }

  :host([disabled]) {
    opacity: 1;
    color: ${f.GrayText};
  }

  :host([disabled]) ::placeholder,
  :host([disabled]) ::-webkit-input-placeholder {
    color: ${f.GrayText};
  }
`;function q(e,t){return new Ro("appearance",e,t)}const Rt="[href]",yc=(e,t)=>zn().withBehaviors(q("neutral",jn(e,t,Rt)),q("accent",qn(e,t,Rt)),q("hypertext",lc(e,t,Rt)),q("lightweight",Un(e,t,Rt)),q("outline",_n(e,t,Rt)),q("stealth",Gn(e,t,Rt)));class Wn extends Y{appearanceChanged(t,r){t!==r&&(this.classList.add(r),this.classList.remove(t))}connectedCallback(){super.connectedCallback(),this.appearance||(this.appearance="neutral")}defaultSlottedContentChanged(){var t,r;const i=this.defaultSlottedContent.filter(n=>n.nodeType===Node.ELEMENT_NODE);i.length===1&&i[0]instanceof SVGElement?(t=this.control)===null||t===void 0||t.classList.add("icon-only"):(r=this.control)===null||r===void 0||r.classList.remove("icon-only")}}zt([g],Wn.prototype,"appearance",void 0);const mc=Wn.compose({baseName:"anchor",baseClass:Y,template:Js,styles:yc,shadowOptions:{delegatesFocus:!0}}),wc=(e,t)=>y`
    ${rt("inline-block")} :host {
      box-sizing: border-box;
      ${_l};
    }

    .control {
      border-radius: calc(${ot} * 1px);
      padding: calc(((${O} * 0.5) - ${R}) * 1px) calc((${O} - ${R}) * 1px);
      border: calc(${R} * 1px) solid transparent;
    }

    :host(.lightweight) .control {
      background: transparent;
      color: ${Q};
      font-weight: 600;
    }

    :host(.accent) .control {
      background: ${W};
      color: ${En};
    }

    :host(.neutral) .control {
      background: ${Dr};
      color: ${Q};
    }

    :host([circular]) .control {
      border-radius: 100px;
      min-width: calc(${Fn} - calc(${O} * 1px));
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `;class Qn extends ce{constructor(){super(...arguments),this.appearance="lightweight"}appearanceChanged(t,r){t!==r&&m.queueUpdate(()=>{this.classList.add(r),this.classList.remove(t)})}}zt([g({mode:"fromView"})],Qn.prototype,"appearance",void 0);const xc=Qn.compose({baseName:"badge",baseClass:ce,template:Ks,styles:wc}),wt=":not([disabled])",ht="[disabled]",$c=(e,t)=>y`
    :host(${wt}) .control {
      cursor: pointer;
    }

    :host(${ht}) .control {
      cursor: ${gn};
    }

    @media (forced-colors: none) {
      :host(${ht}) .control {
        opacity: ${wn};
      }
    }

    ${zn(e,t,wt,ht)}
  `.withBehaviors(q("neutral",jn(e,t,wt,ht)),q("accent",qn(e,t,wt,ht)),q("lightweight",Un(e,t,wt,ht)),q("outline",_n(e,t,wt,ht)),q("stealth",Gn(e,t,wt,ht)));class Xn extends Z{appearanceChanged(t,r){t!==r&&(this.classList.add(r),this.classList.remove(t))}connectedCallback(){super.connectedCallback(),this.appearance||(this.appearance="neutral")}defaultSlottedContentChanged(){const t=this.defaultSlottedContent.filter(r=>r.nodeType===Node.ELEMENT_NODE);t.length===1&&t[0]instanceof SVGElement?this.control.classList.add("icon-only"):this.control.classList.remove("icon-only")}}zt([g],Xn.prototype,"appearance",void 0);const Fc=Xn.compose({baseName:"button",baseClass:Z,template:to,styles:$c,shadowOptions:{delegatesFocus:!0}}),Sc=(e,t)=>y`
    ${rt("block")} :host {
      display: block;
      contain: content;
      height: var(--card-height, 100%);
      width: var(--card-width, 100%);
      box-sizing: border-box;
      background: ${x};
      color: ${Q};
      border: calc(${R} * 1px) solid ${Tr};
      border-radius: calc(${Xt} * 1px);
      box-shadow: ${nc};
    }

    :host {
      content-visibility: auto;
    }
  `.withBehaviors(J(y`
        :host {
          background: ${f.Canvas};
          color: ${f.CanvasText};
        }
      `));class Ur extends cn{cardFillColorChanged(t,r){if(r){const i=Pt(r);i!==null&&(this.neutralPaletteSource=r,x.setValueFor(this,et.create(i.r,i.g,i.b)))}}neutralPaletteSourceChanged(t,r){if(r){const i=Pt(r),n=et.create(i.r,i.g,i.b);$.setValueFor(this,ne.create(n))}}handleChange(t,r){this.cardFillColor||x.setValueFor(this,i=>Ct.getValueFor(i).evaluate(i,x.getValueFor(t)).rest)}connectedCallback(){super.connectedCallback();const t=Ie(this);if(t){const r=D.getNotifier(t);r.subscribe(this,"fillColor"),r.subscribe(this,"neutralPalette"),this.handleChange(t,"fillColor")}}}zt([g({attribute:"card-fill-color",mode:"fromView"})],Ur.prototype,"cardFillColor",void 0);zt([g({attribute:"neutral-palette-source",mode:"fromView"})],Ur.prototype,"neutralPaletteSource",void 0);const kc=Ur.compose({baseName:"card",baseClass:cn,template:io,styles:Sc}),Dc=(e,t)=>y`
    ${rt("block")} :host {
      box-sizing: content-box;
      height: 0;
      border: none;
      border-top: calc(${R} * 1px) solid ${Li};
    }

    :host([orientation="vertical"]) {
      border: none;
      height: 100%;
      margin: 0 calc(${O} * 1px);
      border-left: calc(${R} * 1px) solid ${Li};
  }
  `,Tc=Nr.compose({baseName:"divider",template:yo,styles:Dc}),Cc=(e,t)=>y`
    ${rt("flex")} :host {
      align-items: center;
      height: calc(${at} * 1px);
      width: calc(${at} * 1px);
    }

    .progress {
      height: 100%;
      width: 100%;
    }

    .background {
      fill: none;
      stroke-width: 2px;
    }

    .determinate {
      stroke: ${W};
      fill: none;
      stroke-width: 2px;
      stroke-linecap: round;
      transform-origin: 50% 50%;
      transform: rotate(-90deg);
      transition: all 0.2s ease-in-out;
    }

    .indeterminate-indicator-1 {
      stroke: ${W};
      fill: none;
      stroke-width: 2px;
      stroke-linecap: round;
      transform-origin: 50% 50%;
      transform: rotate(-90deg);
      transition: all 0.2s ease-in-out;
      animation: spin-infinite 2s linear infinite;
    }

    :host(.paused) .indeterminate-indicator-1 {
      animation: none;
      stroke: ${Ai};
    }

    :host(.paused) .determinate {
      stroke: ${Ai};
    }

    @keyframes spin-infinite {
      0% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(0deg);
      }
      50% {
        stroke-dasharray: 21.99px 21.99px;
        transform: rotate(450deg);
      }
      100% {
        stroke-dasharray: 0.01px 43.97px;
        transform: rotate(1080deg);
      }
    }
  `.withBehaviors(J(y`
        .background {
          stroke: ${f.Field};
        }
        .determinate,
        .indeterminate-indicator-1 {
          stroke: ${f.ButtonText};
        }
        :host(.paused) .determinate,
        :host(.paused) .indeterminate-indicator-1 {
          stroke: ${f.GrayText};
        }
      `));class Vc extends Nt{}const Ic=Vc.compose({baseName:"progress-ring",template:Fo,styles:Cc,indeterminateIndicator:`
    <svg class="progress" part="progress" viewBox="0 0 16 16">
        <circle
            class="background"
            part="background"
            cx="8px"
            cy="8px"
            r="7px"
        ></circle>
        <circle
            class="indeterminate-indicator-1"
            part="indeterminate-indicator-1"
            cx="8px"
            cy="8px"
            r="7px"
        ></circle>
    </svg>
  `}),Rc=(e,t)=>y`
      ${rt("grid")} :host {
        box-sizing: border-box;
        ${gt}
        color: ${Q};
        grid-template-columns: auto 1fr auto;
        grid-template-rows: auto 1fr;
      }

      .tablist {
        display: grid;
        grid-template-rows: calc(${at} * 1px); auto;
        grid-template-columns: auto;
        position: relative;
        width: max-content;
        align-self: end;
      }

      .start,
      .end {
        align-self: center;
      }

      .activeIndicator {
        grid-row: 2;
        grid-column: 1;
        width: 20px;
        height: 3px;
        border-radius: calc(${ot} * 1px);
        justify-self: center;
        background: ${W};
      }

      .activeIndicatorTransition {
        transition: transform 0.2s ease-in-out;
      }

      .tabpanel {
        grid-row: 2;
        grid-column-start: 1;
        grid-column-end: 4;
        position: relative;
      }

      :host(.vertical) {
        grid-template-rows: auto 1fr auto;
        grid-template-columns: auto 1fr;
      }

      :host(.vertical) .tablist {
        grid-row-start: 2;
        grid-row-end: 2;
        display: grid;
        grid-template-rows: auto;
        grid-template-columns: auto 1fr;
        position: relative;
        width: max-content;
        justify-self: end;
        align-self: flex-start;
        width: 100%;
      }

      :host(.vertical) .tabpanel {
        grid-column: 2;
        grid-row-start: 1;
        grid-row-end: 4;
      }

      :host(.vertical) .end {
        grid-row: 3;
      }

      :host(.vertical) .activeIndicator {
        grid-column: 1;
        grid-row: 1;
        width: 3px;
        height: 20px;
        margin-inline-start: calc(${pt} * 1px);
        border-radius: calc(${ot} * 1px);
        align-self: center;
        background: ${W};
      }

      :host(.vertical) .activeIndicatorTransition {
        transition: transform 0.2s linear;
      }
    `.withBehaviors(J(y`
        .activeIndicator,
        :host(.vertical) .activeIndicator {
          background: ${f.Highlight};
        }
      `)),Ac=(e,t)=>y`
      ${rt("inline-flex")} :host {
        box-sizing: border-box;
        ${gt}
        height: calc((${at} + (${O} * 2)) * 1px);
        padding: 0 calc((6 + (${O} * 2 * ${ze})) * 1px);
        color: ${Q};
        border-radius: calc(${ot} * 1px);
        border: calc(${R} * 1px) solid transparent;
        align-items: center;
        justify-content: center;
        grid-row: 1 / 3;
        cursor: pointer;
      }

      :host([aria-selected='true']) {
        z-index: 2;
      }

      :host(:hover),
      :host(:active) {
        color: ${Q};
      }

      :host(:${M}) {
        ${ir}
      }

      :host(.vertical) {
        justify-content: start;
        grid-column: 1 / 3;
      }

      :host(.vertical[aria-selected='true']) {
        z-index: 2;
      }

      :host(.vertical:hover),
      :host(.vertical:active) {
        color: ${Q};
      }

      :host(.vertical:hover[aria-selected='true']) {
      }
    `.withBehaviors(J(y`
          :host {
            forced-color-adjust: none;
            border-color: transparent;
            color: ${f.ButtonText};
            fill: currentcolor;
          }
          :host(:hover),
          :host(.vertical:hover),
          :host([aria-selected='true']:hover) {
            background: transparent;
            color: ${f.Highlight};
            fill: currentcolor;
          }
          :host([aria-selected='true']) {
            background: transparent;
            color: ${f.Highlight};
            fill: currentcolor;
          }
          :host(:${M}) {
            background: transparent;
            outline-color: ${f.ButtonText};
          }
        `)),Lc=pn.compose({baseName:"tab",template:To,styles:Ac}),Pc=(e,t)=>y`
  ${rt("block")} :host {
    box-sizing: border-box;
    ${gt}
    padding: 0 calc((6 + (${O} * 2 * ${ze})) * 1px);
  }
`,Ec=Do.compose({baseName:"tab-panel",template:ko,styles:Pc}),Oc=lt.compose({baseName:"tabs",template:Co,styles:Rc}),ke=".root",Bc=(e,t)=>y`
    ${rt("inline-block")}

    ${fc(e,t,ke)}

    ${pc()}

    .root {
      display: flex;
      flex-direction: row;
    }

    .control {
      -webkit-appearance: none;
      color: inherit;
      background: transparent;
      border: 0;
      height: calc(100% - 4px);
      margin-top: auto;
      margin-bottom: auto;
      padding: 0 calc(${O} * 2px + 1px);
      font-family: inherit;
      font-size: inherit;
      line-height: inherit;
    }

    .start,
    .end {
      display: flex;
      margin: auto;
    }

    .start {
      display: flex;
      margin-inline-start: 11px;
    }

    .end {
      display: flex;
      margin-inline-end: 11px;
    }
  `.withBehaviors(q("outline",gc(e,t,ke)),q("filled",vc(e,t,ke)),J(bc(e,t,ke)));class Yn extends j{appearanceChanged(t,r){t!==r&&(this.classList.add(r),this.classList.remove(t))}connectedCallback(){super.connectedCallback(),this.appearance||(this.appearance="outline")}}zt([g],Yn.prototype,"appearance",void 0);const Nc=Yn.compose({baseName:"text-field",baseClass:j,template:Vo,styles:Bc,shadowOptions:{delegatesFocus:!0}});function Hc(e){return hn.getOrCreate(e).withPrefix("fluent")}let Ei=!1;function fu(){Ei||(Ei=!0,Hc().register(Fc(),kc(),mc(),xc(),Tc(),Lc(),Oc(),Ec(),Kl(),Jl(),Nc(),Ic()))}function pu(e){const t=e==="dark"?se.DarkMode:se.LightMode;Tt.setValueFor(document.body,t)}export{fu as registerFluent,pu as setFluentTheme};
