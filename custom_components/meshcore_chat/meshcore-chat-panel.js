/*! meshcore-chat-panel v0.6.0 */
let e,t,i,o,r,s,a,n,l,d,c,h,p,u,g,m,v,f,y,b,_,x,w,k,$,C,S,M,A,I,T,O,R,F,z,D,E,N,L,P,H,q,B,V,K,U,j,G,W,X,Y,Q,J,Z,ee,te,ie,oe,re,se,ae,ne,le,de,ce,he,pe,ue,ge,me,ve,fe,ye,be,_e,xe,we,ke,$e,Ce,Se,Me,Ae,Ie,Te,Oe,Re,Fe,ze,De,Ee,Ne,Le,Pe,He,qe,Be,Ve,Ke,Ue,je,Ge,We,Xe,Ye,Qe,Je,Ze,et,tt,it,ot,rt,st,at,nt,lt,dt,ct,ht,pt,ut,gt,mt,vt,ft,yt,bt,_t,xt,wt,kt,$t,Ct,St,Mt,At,It,Tt,Ot,Rt,Ft,zt,Dt,Et,Nt,Lt,Pt,Ht,qt,Bt,Vt,Kt,Ut,jt,Gt,Wt,Xt,Yt,Qt,Jt,Zt,ei,ti,ii,oi,ri,si,ai,ni,li,di,ci,hi,pi,ui,gi,mi,vi,fi,yi,bi,_i,xi,wi,ki,$i,Ci,Si,Mi,Ai,Ii,Ti,Oi,Ri,Fi,zi,Di,Ei,Ni,Li,Pi,Hi,qi,Bi,Vi,Ki,Ui,ji,Gi,Wi,Xi,Yi,Qi,Ji,Zi,eo,to,io,oo,ro,so,ao,no,lo,co,ho,po,uo,go,mo,vo,fo,yo,bo,_o,xo,wo,ko,$o,Co,So,Mo,Ao,Io,To,Oo,Ro,Fo,zo,Do,Eo,No,Lo,Po,Ho,qo,Bo,Vo,Ko,Uo,jo,Go,Wo,Xo,Yo,Qo,Jo,Zo,er,tr,ir,or,rr,sr,ar,nr,lr,dr,cr,hr,pr,ur,gr,mr,vr,fr,yr,br,_r,xr,wr,kr,$r,Cr,Sr,Mr,Ar,Ir,Tr,Or,Rr,Fr,zr,Dr,Er,Nr,Lr,Pr,Hr,qr,Br,Vr,Kr,Ur,jr,Gr,Wr,Xr,Yr,Qr,Jr,Zr,es,ts,is,os,rs,ss,as,ns,ls,ds,cs,hs,ps,us,gs,ms,vs,fs,ys,bs,_s,xs,ws,ks,$s,Cs,Ss,Ms,As,Is,Ts,Os,Rs,Fs,zs,Ds,Es,Ns,Ls,Ps,Hs,qs,Bs,Vs,Ks,Us,js,Gs,Ws,Xs,Ys,Qs,Js,Zs,ea,ta,ia,oa,ra,sa,aa,na,la,da,ca,ha,pa,ua,ga,ma,va,fa,ya,ba,_a,xa,wa,ka,$a,Ca,Sa,Ma,Aa,Ia,Ta,Oa,Ra,Fa,za,Da,Ea,Na,La,Pa,Ha,qa,Ba,Va,Ka,Ua,ja,Ga,Wa,Xa,Ya,Qa,Ja,Za,en,tn,on,rn,sn,an,nn,ln,dn,cn,hn,pn,un,gn,mn,vn,fn,yn,bn,_n,xn,wn,kn,$n,Cn,Sn,Mn,An,In,Tn,On,Rn,Fn,zn,Dn,En,Nn,Ln,Pn,Hn,qn,Bn,Vn,Kn,Un,jn,Gn,Wn,Xn,Yn,Qn,Jn,Zn,el,tl=e=>e;function il(e,t,i,o){var r,s=arguments.length,a=s<3?t:null===o?o=Object.getOwnPropertyDescriptor(t,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,i,o);else for(var n=e.length-1;n>=0;n--)(r=e[n])&&(a=(s<3?r(a):s>3?r(t,i,a):r(t,i))||a);return s>3&&a&&Object.defineProperty(t,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const ol=globalThis,rl=ol.ShadowRoot&&(void 0===ol.ShadyCSS||ol.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,sl=Symbol(),al=new WeakMap;let nl=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==sl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(rl&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=al.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&al.set(t,e))}return e}toString(){return this.cssText}};const ll=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,o)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new nl(i,e,sl)},dl=rl?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new nl("string"==typeof e?e:e+"",void 0,sl))(t)})(e):e,{is:cl,defineProperty:hl,getOwnPropertyDescriptor:pl,getOwnPropertyNames:ul,getOwnPropertySymbols:gl,getPrototypeOf:ml}=Object,vl=globalThis,fl=vl.trustedTypes,yl=fl?fl.emptyScript:"",bl=vl.reactiveElementPolyfillSupport,_l=(e,t)=>e,xl={toAttribute(e,t){switch(t){case Boolean:e=e?yl:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},wl=(e,t)=>!cl(e,t),kl={attribute:!0,type:String,converter:xl,reflect:!1,useDefault:!1,hasChanged:wl};null!==(e=Symbol.metadata)&&void 0!==e||(Symbol.metadata=Symbol("metadata")),null!==(t=vl.litPropertyMetadata)&&void 0!==t||(vl.litPropertyMetadata=new WeakMap);let $l=class extends HTMLElement{static addInitializer(e){var t;this._$Ei(),(null!==(t=this.l)&&void 0!==t?t:this.l=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=kl){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(e,i,t);void 0!==o&&hl(this.prototype,e,o)}}static getPropertyDescriptor(e,t,i){var o;const{get:r,set:s}=null!==(o=pl(this.prototype,e))&&void 0!==o?o:{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const o=null==r?void 0:r.call(this);null!=s&&s.call(this,t),this.requestUpdate(e,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){var t;return null!==(t=this.elementProperties.get(e))&&void 0!==t?t:kl}static _$Ei(){if(this.hasOwnProperty(_l("elementProperties")))return;const e=ml(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_l("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_l("properties"))){const e=this.properties,t=[...ul(e),...gl(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(dl(e))}else void 0!==e&&t.push(dl(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),null===(e=this.constructor.l)||void 0===e||e.forEach(e=>e(this))}addController(e){var t,i;(null!==(t=this._$EO)&&void 0!==t?t:this._$EO=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&(null===(i=e.hostConnected)||void 0===i||i.call(e))}removeController(e){var t;null===(t=this._$EO)||void 0===t||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){var e;const t=null!==(e=this.shadowRoot)&&void 0!==e?e:this.attachShadow(this.constructor.shadowRootOptions);return((e,t)=>{if(rl)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of t){const t=document.createElement("style"),o=ol.litNonce;void 0!==o&&t.setAttribute("nonce",o),t.textContent=i.cssText,e.appendChild(t)}})(t,this.constructor.elementStyles),t}connectedCallback(){var e,t;null!==(e=this.renderRoot)&&void 0!==e||(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(t=this._$EO)||void 0===t||t.forEach(e=>{var t;return null===(t=e.hostConnected)||void 0===t?void 0:t.call(e)})}enableUpdating(e){}disconnectedCallback(){var e;null===(e=this._$EO)||void 0===e||e.forEach(e=>{var t;return null===(t=e.hostDisconnected)||void 0===t?void 0:t.call(e)})}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,i);if(void 0!==o&&!0===i.reflect){var r;const s=(void 0!==(null===(r=i.converter)||void 0===r?void 0:r.toAttribute)?i.converter:xl).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,o=i._$Eh.get(e);if(void 0!==o&&this._$Em!==o){var r,s,a;const e=i.getPropertyOptions(o),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==(null===(r=e.converter)||void 0===r?void 0:r.fromAttribute)?e.converter:xl;this._$Em=o;const l=n.fromAttribute(t,e.type);this[o]=null!==(s=null!=l?l:null===(a=this._$Ej)||void 0===a?void 0:a.get(o))&&void 0!==s?s:l,this._$Em=null}}requestUpdate(e,t,i,o=!1,r){if(void 0!==e){var s,a;const n=this.constructor;if(!1===o&&(r=this[e]),null!=i||(i=n.getPropertyOptions(e)),!((null!==(s=i.hasChanged)&&void 0!==s?s:wl)(r,t)||i.useDefault&&i.reflect&&r===(null===(a=this._$Ej)||void 0===a?void 0:a.get(e))&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:o,wrapped:r},s){var a,n,l;i&&!(null!==(a=this._$Ej)&&void 0!==a?a:this._$Ej=new Map).has(e)&&(this._$Ej.set(e,null!==(n=null!=s?s:t)&&void 0!==n?n:this[e]),!0!==r||void 0!==s)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===o&&this._$Em!==e&&(null!==(l=this._$Eq)&&void 0!==l?l:this._$Eq=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){var e;if(null!==(e=this.renderRoot)&&void 0!==e||(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const i=this._$AL;try{var o;t=this.shouldUpdate(i),t?(this.willUpdate(i),null!==(o=this._$EO)&&void 0!==o&&o.forEach(e=>{var t;return null===(t=e.hostUpdate)||void 0===t?void 0:t.call(e)}),this.update(i)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(i)}willUpdate(e){}_$AE(e){var t;null!==(t=this._$EO)&&void 0!==t&&t.forEach(e=>{var t;return null===(t=e.hostUpdated)||void 0===t?void 0:t.call(e)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(e){}firstUpdated(e){}};$l.elementStyles=[],$l.shadowRootOptions={mode:"open"},$l[_l("elementProperties")]=new Map,$l[_l("finalized")]=new Map,null!=bl&&bl({ReactiveElement:$l}),(null!==(i=vl.reactiveElementVersions)&&void 0!==i?i:vl.reactiveElementVersions=[]).push("2.1.2");const Cl=globalThis,Sl=e=>e,Ml=Cl.trustedTypes,Al=Ml?Ml.createPolicy("lit-html",{createHTML:e=>e}):void 0,Il="$lit$",Tl=`lit$${Math.random().toFixed(9).slice(2)}$`,Ol="?"+Tl,Rl=`<${Ol}>`,Fl=document,zl=()=>Fl.createComment(""),Dl=e=>null===e||"object"!=typeof e&&"function"!=typeof e,El=Array.isArray,Nl="[ \t\n\f\r]",Ll=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pl=/-->/g,Hl=/>/g,ql=RegExp(`>|${Nl}(?:([^\\s"'>=/]+)(${Nl}*=${Nl}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Bl=/'/g,Vl=/"/g,Kl=/^(?:script|style|textarea|title)$/i,Ul=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),jl=Ul(1),Gl=Ul(2),Wl=Symbol.for("lit-noChange"),Xl=Symbol.for("lit-nothing"),Yl=new WeakMap,Ql=Fl.createTreeWalker(Fl,129);function Jl(e,t){if(!El(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==Al?Al.createHTML(t):t}const Zl=(e,t)=>{const i=e.length-1,o=[];let r,s=2===t?"<svg>":3===t?"<math>":"",a=Ll;for(let t=0;t<i;t++){const i=e[t];let n,l,d=-1,c=0;for(;c<i.length&&(a.lastIndex=c,l=a.exec(i),null!==l);)c=a.lastIndex,a===Ll?"!--"===l[1]?a=Pl:void 0!==l[1]?a=Hl:void 0!==l[2]?(Kl.test(l[2])&&(r=RegExp("</"+l[2],"g")),a=ql):void 0!==l[3]&&(a=ql):a===ql?">"===l[0]?(a=null!=r?r:Ll,d=-1):void 0===l[1]?d=-2:(d=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?ql:'"'===l[3]?Vl:Bl):a===Vl||a===Bl?a=ql:a===Pl||a===Hl?a=Ll:(a=ql,r=void 0);const h=a===ql&&e[t+1].startsWith("/>")?" ":"";s+=a===Ll?i+Rl:d>=0?(o.push(n),i.slice(0,d)+Il+i.slice(d)+Tl+h):i+Tl+(-2===d?t:h)}return[Jl(e,s+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),o]};class ed{constructor({strings:e,_$litType$:t},i){let o;this.parts=[];let r=0,s=0;const a=e.length-1,n=this.parts,[l,d]=Zl(e,t);if(this.el=ed.createElement(l,i),Ql.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(o=Ql.nextNode())&&n.length<a;){if(1===o.nodeType){if(o.hasAttributes())for(const e of o.getAttributeNames())if(e.endsWith(Il)){const t=d[s++],i=o.getAttribute(e).split(Tl),a=/([.?@])?(.*)/.exec(t);n.push({type:1,index:r,name:a[2],strings:i,ctor:"."===a[1]?sd:"?"===a[1]?ad:"@"===a[1]?nd:rd}),o.removeAttribute(e)}else e.startsWith(Tl)&&(n.push({type:6,index:r}),o.removeAttribute(e));if(Kl.test(o.tagName)){const e=o.textContent.split(Tl),t=e.length-1;if(t>0){o.textContent=Ml?Ml.emptyScript:"";for(let i=0;i<t;i++)o.append(e[i],zl()),Ql.nextNode(),n.push({type:2,index:++r});o.append(e[t],zl())}}}else if(8===o.nodeType)if(o.data===Ol)n.push({type:2,index:r});else{let e=-1;for(;-1!==(e=o.data.indexOf(Tl,e+1));)n.push({type:7,index:r}),e+=Tl.length-1}r++}}static createElement(e,t){const i=Fl.createElement("template");return i.innerHTML=e,i}}function td(e,t,i=e,o){var r,s,a,n;if(t===Wl)return t;let l=void 0!==o?null===(r=i._$Co)||void 0===r?void 0:r[o]:i._$Cl;const d=Dl(t)?void 0:t._$litDirective$;return(null==l?void 0:l.constructor)!==d&&(null!=l&&null!==(s=(a=l)._$AO)&&void 0!==s&&s.call(a,!1),void 0===d?l=void 0:(l=new d(e),l._$AT(e,i,o)),void 0!==o?(null!==(n=i._$Co)&&void 0!==n?n:i._$Co=[])[o]=l:i._$Cl=l),void 0!==l&&(t=td(e,l._$AS(e,t.values),l,o)),t}class id{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;const{el:{content:i},parts:o}=this._$AD,r=(null!==(t=null==e?void 0:e.creationScope)&&void 0!==t?t:Fl).importNode(i,!0);Ql.currentNode=r;let s=Ql.nextNode(),a=0,n=0,l=o[0];for(;void 0!==l;){if(a===l.index){let t;2===l.type?t=new od(s,s.nextSibling,this,e):1===l.type?t=new l.ctor(s,l.name,l.strings,this,e):6===l.type&&(t=new ld(s,this,e)),this._$AV.push(t),l=o[++n]}a!==(null==l?void 0:l.index)&&(s=Ql.nextNode(),a++)}return Ql.currentNode=Fl,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class od{get _$AU(){var e,t;return null!==(e=null===(t=this._$AM)||void 0===t?void 0:t._$AU)&&void 0!==e?e:this._$Cv}constructor(e,t,i,o){var r;this.type=2,this._$AH=Xl,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=o,this._$Cv=null===(r=null==o?void 0:o.isConnected)||void 0===r||r}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===(null==e?void 0:e.nodeType)&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=td(this,e,t),Dl(e)?e===Xl||null==e||""===e?(this._$AH!==Xl&&this._$AR(),this._$AH=Xl):e!==this._$AH&&e!==Wl&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>El(e)||"function"==typeof(null==e?void 0:e[Symbol.iterator]))(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Xl&&Dl(this._$AH)?this._$AA.nextSibling.data=e:this.T(Fl.createTextNode(e)),this._$AH=e}$(e){var t;const{values:i,_$litType$:o}=e,r="number"==typeof o?this._$AC(e):(void 0===o.el&&(o.el=ed.createElement(Jl(o.h,o.h[0]),this.options)),o);if((null===(t=this._$AH)||void 0===t?void 0:t._$AD)===r)this._$AH.p(i);else{const e=new id(r,this),t=e.u(this.options);e.p(i),this.T(t),this._$AH=e}}_$AC(e){let t=Yl.get(e.strings);return void 0===t&&Yl.set(e.strings,t=new ed(e)),t}k(e){El(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,o=0;for(const r of e)o===t.length?t.push(i=new od(this.O(zl()),this.O(zl()),this,this.options)):i=t[o],i._$AI(r),o++;o<t.length&&(this._$AR(i&&i._$AB.nextSibling,o),t.length=o)}_$AR(e=this._$AA.nextSibling,t){for(null===(i=this._$AP)||void 0===i||i.call(this,!1,!0,t);e!==this._$AB;){var i;const t=Sl(e).nextSibling;Sl(e).remove(),e=t}}setConnected(e){var t;void 0===this._$AM&&(this._$Cv=e,null===(t=this._$AP)||void 0===t||t.call(this,e))}}class rd{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,o,r){this.type=1,this._$AH=Xl,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Xl}_$AI(e,t=this,i,o){const r=this.strings;let s=!1;if(void 0===r)e=td(this,e,t,0),s=!Dl(e)||e!==this._$AH&&e!==Wl,s&&(this._$AH=e);else{const o=e;let a,n;for(e=r[0],a=0;a<r.length-1;a++)n=td(this,o[i+a],t,a),n===Wl&&(n=this._$AH[a]),s||(s=!Dl(n)||n!==this._$AH[a]),n===Xl?e=Xl:e!==Xl&&(e+=(null!=n?n:"")+r[a+1]),this._$AH[a]=n}s&&!o&&this.j(e)}j(e){e===Xl?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=e?e:"")}}class sd extends rd{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Xl?void 0:e}}class ad extends rd{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Xl)}}class nd extends rd{constructor(e,t,i,o,r){super(e,t,i,o,r),this.type=5}_$AI(e,t=this){var i;if((e=null!==(i=td(this,e,t,0))&&void 0!==i?i:Xl)===Wl)return;const o=this._$AH,r=e===Xl&&o!==Xl||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==Xl&&(o===Xl||r);r&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,i;"function"==typeof this._$AH?this._$AH.call(null!==(t=null===(i=this.options)||void 0===i?void 0:i.host)&&void 0!==t?t:this.element,e):this._$AH.handleEvent(e)}}class ld{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){td(this,e)}}const dd=Cl.litHtmlPolyfillSupport;null!=dd&&dd(ed,od),(null!==(o=Cl.litHtmlVersions)&&void 0!==o?o:Cl.litHtmlVersions=[]).push("3.3.2");const cd=globalThis;let hd=class extends $l{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const i=super.createRenderRoot();return null!==(t=(e=this.renderOptions).renderBefore)&&void 0!==t||(e.renderBefore=i.firstChild),i}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{var o;const r=null!==(o=null==i?void 0:i.renderBefore)&&void 0!==o?o:t;let s=r._$litPart$;if(void 0===s){var a;const e=null!==(a=null==i?void 0:i.renderBefore)&&void 0!==a?a:null;r._$litPart$=s=new od(t.insertBefore(zl(),e),e,void 0,null!=i?i:{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!1)}render(){return Wl}};hd._$litElement$=!0,hd.finalized=!0,null===(r=cd.litElementHydrateSupport)||void 0===r||r.call(cd,{LitElement:hd});const pd=cd.litElementPolyfillSupport;function ud(e,t){var i,o;if(!t)return null;const r=null==e||null===(i=e.states)||void 0===i?void 0:i[t];if(!r||"on"!==r.state)return null;const s=null!==(o=r.attributes)&&void 0!==o?o:{},a=s.latest_version;if("string"!=typeof a||""===a)return null;const n=s.installed_version,l=s.release_url;return{installed:"string"==typeof n?n:"",latest:a,url:"string"==typeof l&&l.startsWith("https://")?l:void 0}}function gd(e,t){return(null!=t?t:[]).some(t=>null!==ud(e,t))}function md(e,t,i){const o=ud(e,t);return o?jl(a||(a=tl`
    <div class="fw-notice" role="status">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5 20h14v-2H5v2zm0-10h4v6h6v-6h4l-7-7-7 7z"/></svg>
      <div class="fw-text">
        <b>Firmware ${0} available</b> for this ${0}
        <span class="fw-sub">${0}Chat does not update firmware</span>
      </div>
      ${0}
    </div>
  `),o.latest,i,o.installed?`Installed: ${o.installed} · `:"",o.url?jl(n||(n=tl`<a href=${0} target="_blank" rel="noopener noreferrer">Release notes &#8599;</a>`),o.url):Xl):Xl}null==pd||pd({LitElement:hd}),(null!==(s=cd.litElementVersions)&&void 0!==s?s:cd.litElementVersions=[]).push("4.2.2");const vd=ll(l||(l=tl`
  /* Item spacing uses margins, not flex gap (ignored before Safari 14.1 and
     Chrome 84): each item carries 10px on its left and top, and the
     padding is 10px smaller there, so the wrapped layout is unchanged. */
  .fw-notice {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 0 12px 10px 2px;
    margin: -4px 0 16px;
    border-radius: 8px;
    background: rgba(255, 152, 0, 0.1);
    border: 1px solid rgba(255, 152, 0, 0.35);
    font-size: 13px;
    color: var(--primary-text-color);
  }
  .fw-notice > * { margin: 10px 0 0 10px; }
  .fw-notice svg {
    flex-shrink: 0;
    color: #f57c00;
  }
  .fw-text {
    flex: 1 1 200px;
    min-width: 0;
  }
  .fw-text b {
    font-weight: 600;
  }
  .fw-sub {
    display: block;
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-top: 1px;
  }
  .fw-notice a {
    color: var(--primary-color, #03a9f4);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
`));async function fd(e,t,i,o){const r={type:"meshcore_chat/subscribe_events",events:t};i.entry_id&&(r.entry_id=i.entry_id),i.entity_id&&(r.entity_id=i.entity_id);try{return await e.connection.subscribeMessage(o,r)}catch(i){const r=await Promise.allSettled(t.map(t=>(async()=>e.connection.subscribeEvents(e=>{var i;o({event_type:null!==(i=e.event_type)&&void 0!==i?i:t,data:e.data})},t))())),s=r.flatMap(e=>"fulfilled"===e.status?[e.value]:[]);if(s.length!==r.length)throw s.forEach(e=>e()),i;return()=>s.forEach(e=>e())}}const yd=/^<[^>]+>\s*/,bd=/@\[([^\]]+)\]/g,_d=/@(\w+)/g,xd={recipient_type_entity:"select.meshcore_recipient_type",channel_entity:"select.meshcore_channel",contact_entity:"select.meshcore_contact",channel_entity_pattern:"binary_sensor.meshcore_{prefix}_ch_{idx}_messages",contact_entity_pattern:"binary_sensor.meshcore_{prefix}_{contact}_messages",domain_filter:"meshcore"},wd={...xd,hours_to_show:48,initial_hours:1,max_messages:500,show_date_separators:!0,group_messages:!0,group_timeout:300,update_mode:"auto",refresh_interval:30,enable_cache:!0,cache_ttl:86400,cache_max_size:5242880},kd={0:"client",1:"client",2:"repeater",3:"room_server",4:"sensor"},$d=Object.entries(kd).reduce((e,[t,i])=>{var o;return(null!==(o=e[i])&&void 0!==o?o:e[i]=[]).push(Number(t)),e},{}),Cd=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];function Sd(e){const t=(new TextEncoder).encode(e),i=t.length,o=8*i,r=i+9+63&-64,s=new Uint8Array(r);s.set(t),s[i]=128;const a=new DataView(s.buffer);a.setUint32(r-4,o,!1);let n=1779033703,l=3144134277,d=1013904242,c=2773480762,h=1359893119,p=2600822924,u=528734635,g=1541459225;const m=new Int32Array(64);for(let e=0;e<r;e+=64){for(let t=0;t<16;t++)m[t]=a.getInt32(e+4*t,!1);for(let e=16;e<64;e++){const t=(m[e-15]>>>7|m[e-15]<<25)^(m[e-15]>>>18|m[e-15]<<14)^m[e-15]>>>3,i=(m[e-2]>>>17|m[e-2]<<15)^(m[e-2]>>>19|m[e-2]<<13)^m[e-2]>>>10;m[e]=m[e-16]+t+m[e-7]+i|0}let t=n,i=l,o=d,r=c,s=h,v=p,f=u,y=g;for(let e=0;e<64;e++){const a=y+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))+(s&v^~s&f)+Cd[e]+m[e]|0,n=t&i^t&o^i&o;y=f,f=v,v=s,s=r+a|0,r=o,o=i,i=t,t=a+(((t>>>2|t<<30)^(t>>>13|t<<19)^(t>>>22|t<<10))+n|0)|0}n=n+t|0,l=l+i|0,d=d+o|0,c=c+r|0,h=h+s|0,p=p+v|0,u=u+f|0,g=g+y|0}const v=e=>(e>>>0).toString(16).padStart(8,"0");return v(n)+v(l)+v(d)+v(c)+v(h)+v(p)+v(u)+v(g)}function Md(e){const t=[],i=new Set;let o;const r=new RegExp(bd.source,"g");for(;null!==(o=r.exec(e));){const e=o[1];i.has(e)||(i.add(e),t.push(e))}const s=new RegExp(_d.source,"g");for(;null!==(o=s.exec(e));){const e=o[1];i.has(e)||(i.add(e),t.push(e))}return t}function Ad(e){if(!e||0===e.length)return{};let t,i;for(const o of e)void 0===t&&"string"==typeof o.flood_scope&&(t=o.flood_scope),void 0===i&&"boolean"==typeof o.region_scope&&(i=o.region_scope);return{floodScope:t,regionScope:i}}function Id(e){var t,i;const o=Ad(e.rx_log_data);return{id:e.id,sendId:e.send_id,sender:e.sender,author:e.author,signature:e.signature,text:e.text,timestamp:new Date(e.timestamp),isOutgoing:e.outgoing,isSystem:!1,raw:e.text,mentions:Md(e.text),rxLogData:e.rx_log_data,messageType:zd(e.message_type),deliveryStatus:e.delivery_status?{status:e.delivery_status,ackReceived:e.ack_received,repeatsObservable:e.repeats_observable,collecting:e.collecting,repeaterCount:e.repeater_count,roundTripMs:e.round_trip_ms}:void 0,repeaterCount:e.repeater_count,floodScope:null!==(t=e.flood_scope)&&void 0!==t?t:o.floodScope,regionScope:null!==(i=e.region_scope)&&void 0!==i?i:o.regionScope,...e.hidden?{hidden:!0}:{}}}function Td(e){return e.signature?e.author||`Unknown (${e.signature.slice(0,6)})`:e.sender}function Od(e,t){return e.getFullYear()!==t.getFullYear()||e.getMonth()!==t.getMonth()||e.getDate()!==t.getDate()}function Rd(e){const t=new Date,i=new Date(t.getFullYear(),t.getMonth(),t.getDate()),o=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=Math.floor((i.getTime()-o.getTime())/864e5);return 0===r?"Today":1===r?"Yesterday":r<7?e.toLocaleDateString(void 0,{weekday:"long"}):e.toLocaleDateString(void 0,{weekday:"long",month:"long",day:"numeric"})}function Fd(e,t){switch(t){case"relative":default:return function(e){const t=Date.now()-e.getTime(),i=Math.floor(t/1e3),o=Math.floor(i/60),r=Math.floor(o/60);return i<60?"now":o<60?`${o}m`:r<24?`${r}h`:e.toLocaleDateString(void 0,{month:"short",day:"numeric"})}(e);case"clock":return function(e){const t=new Date,i={hour:"numeric",minute:"2-digit"};return Od(e,t)?e.toLocaleString(void 0,{month:"short",day:"numeric",...e.getFullYear()!==t.getFullYear()?{year:"numeric"}:{},...i}):e.toLocaleTimeString(void 0,i)}(e);case"time":return e.toLocaleTimeString(void 0,{hour:"numeric",minute:"2-digit"});case"datetime":return e.toLocaleString(void 0,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}}function zd(e){return"direct"===e||"dm"===e?"direct":"channel"===e?"channel":void 0}function Dd(e){return"number"==typeof e&&isFinite(e)&&e>=0&&Math.floor(e)===e?e:null}function Ed(e){const t=Dd(e.hop_count);if(null!==t)return t;const i=Dd(e.path_len);if(null!==i)return i;const o=e.path_nodes;return Array.isArray(o)?o.length:null}function Nd(e){let t=null;for(const i of null!=e?e:[]){if(!i||"object"!=typeof i)continue;const e=Ed(i);null!==e&&(null===t||e<t)&&(t=e)}return t}function Ld(e){const t=Nd(e);return null!==t&&t>0?t:null}function Pd(e){return`${e} hop${1===e?"":"s"}`}class Hd extends Error{constructor(e,t){super(t.serviceMessage?`${e}: ${t.serviceMessage}`:e),this.name="ServiceCallError",this.serviceMessage=t.serviceMessage,this.translationKey=t.translationKey,this.translationPlaceholders=t.translationPlaceholders}}function qd(e,t){let i,o,r;if("string"==typeof t)i=t;else if(t&&"object"==typeof t){const e=t;"string"==typeof e.message&&(i=e.message),"string"==typeof e.translation_key&&(o=e.translation_key);const s=e.translation_placeholders;if(s&&"object"==typeof s){r={};for(const[e,t]of Object.entries(s))r[e]=String(t)}}return new Hd(e,{serviceMessage:(null==i?void 0:i.trim())||void 0,translationKey:o,translationPlaceholders:r})}async function Bd(e){try{return(await e.callWS({type:"meshcore_chat/get_devices"})).devices||[]}catch(e){return[]}}async function Vd(e,t){try{const i={type:"meshcore_chat/get_contacts"};return t&&(i.entry_id=t),(await e.callWS(i)).contacts||[]}catch(e){return[]}}async function Kd(e,t){try{const i={type:"meshcore_chat/get_channels"};return t&&(i.entry_id=t),(await e.callWS(i)).channels||[]}catch(e){return[]}}async function Ud(e,t){try{const i={type:"meshcore_chat/get_device_config"};return t&&(i.entry_id=t),await e.callWS(i)}catch(e){throw new Error("Failed to get device configuration")}}async function jd(e,t,i){try{const o={type:"meshcore_chat/set_device_config",settings:t};return i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{success:!1,changed:[]}}}async function Gd(e,t,i,o){try{const r={type:"meshcore_chat/execute_local",command:t};return i&&(r.args=i),o&&(r.entry_id=o),await e.callWS(r)}catch(e){const t=e;return{response:t&&t.message?t.code?`${t.message} (${t.code})`:t.message:String(e),success:!1,timestamp:(new Date).toISOString()}}}async function Wd(e,t,i,o){try{const r={type:"meshcore_chat/execute_remote",target_prefix:t,command:i};return o&&(r.entry_id=o),await e.callWS(r)}catch(e){const t=e;return{response:t&&t.message?t.code?`${t.message} (${t.code})`:t.message:String(e),success:!1,timestamp:(new Date).toISOString()}}}function Xd(e,t,i){const o={type:"meshcore_chat/save_spam_rule",entry_id:t};var r;return i.ruleId&&(o.rule_id=i.ruleId),void 0!==i.exactSender?o.exact_sender=i.exactSender:(o.pattern=null!==(r=i.pattern)&&void 0!==r?r:"",i.field&&(o.field=i.field)),void 0!==i.enabled&&(o.enabled=i.enabled),e.callWS(o)}function Yd(e,t,i){return e.callWS({type:"meshcore_chat/check_hidden",entity_id:t,ids:i})}async function Qd(e,t,i,o){try{const r={type:"meshcore_chat/add_contact",public_key:t};return i&&(r.name=i),o&&(r.entry_id=o),await e.callWS(r)}catch(e){return{success:!1}}}async function Jd(e,t,i){try{const o={type:"meshcore_chat/remove_contact",public_key:t};return i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{success:!1}}}const Zd="meshcore_chat_spam_rules_updated";class ec{constructor(e){this._messages=[],this._pendingCalls=new Map,this._loading=!1,this._error=null,this._entityId=null,this._hass=null,this._pollTimer=null,this._realtimeSubscriptions=[],this._realtimeGeneration=0,this._retryCount=0,this._onChange=null,this._fetchDebounce=null,this._active=!1,this._hasOlderMessages=!0,this._loadingOlder=!1,this._hasNewerMessages=!1,this._loadingNewer=!1,this._newMessagesWhileAway=0,this._userAtBottom=!1,this._hiddenCount=0,this._config=e}get hiddenCount(){return this._hiddenCount}_takeHiddenCount(e){"number"==typeof e.hidden_count&&(this._hiddenCount=e.hidden_count)}async refreshHidden(){const e=this._entityId,t=this._hass;if(!t||!e)return;const i=this._messages.filter(e=>!e.id.startsWith("rt_")&&!e.id.startsWith("optimistic_")).map(e=>e.id);try{const o=new Set;let r=this._hiddenCount;for(let s=0;s<i.length||0===s;s+=1e3){const a=await Yd(t,e,i.slice(s,s+1e3));if(this._entityId!==e)return;a.hidden.forEach(e=>o.add(e)),r=a.hidden_count}const s=new Set(i);for(const e of this._messages)s.has(e.id)&&(o.has(e.id)?e.hidden=!0:delete e.hidden);this._hiddenCount=r,this._notify()}catch(e){}}get messages(){return this._messages}get loading(){return this._loading}get error(){return this._error}get entityId(){return this._entityId}get loadingOlder(){return this._loadingOlder}get hasOlderMessages(){return this._hasOlderMessages}get loadingNewer(){return this._loadingNewer}get hasNewerMessages(){return this._hasNewerMessages}get newMessagesWhileAway(){return this._newMessagesWhileAway}setUserAtBottom(e){this._userAtBottom!==e&&(this._userAtBottom=e,e&&!this._hasNewerMessages&&this._newMessagesWhileAway>0&&(this._newMessagesWhileAway=0,this._notify()))}resetNewMessagesCounter(){0!==this._newMessagesWhileAway&&(this._newMessagesWhileAway=0,this._notify())}setOnChange(e){this._onChange=e}setHass(e){this._hass=e}setConfig(e){const t=e.entry_id!==this._config.entry_id;this._config=e,t&&(this._pendingCalls.clear(),this._stopUpdates(),this._entityId=null,this._messages=[],this._active=!1,this._notify())}async switchEntity(e,t=null){if(e!==this._entityId){if(this._stopUpdates(),this._entityId=e,this._pendingCalls.clear(),this._messages=[],this._error=null,this._retryCount=0,this._hasOlderMessages=!0,this._loadingOlder=!1,this._hasNewerMessages=!1,this._loadingNewer=!1,this._newMessagesWhileAway=0,this._userAtBottom=!1,this._hiddenCount=0,!e)return this._active=!1,void this._notify();this._active=!0,this._startUpdates(e),t?await this._fetchAroundAnchor(e,t):await this._fetchMessages(e)}}async refresh(){this._entityId&&await this._fetchMessages(this._entityId)}addOptimisticMessage(e,t){const i=new Date,o=`optimistic_${i.getTime()}_${Math.random().toString(36).slice(2,8)}`,r={id:o,sender:e,text:t,timestamp:i,isOutgoing:!0,isSystem:!1,raw:`${e}: ${t}`,mentions:[]};return this._messages=[...this._messages,r],this._pendingCalls.set(o,{...r}),this._notify(),o}confirmOptimisticMessage(e){this._pendingCalls.delete(e)}markOptimisticFailed(e,t){const i=this._pendingCalls.get(e);if(this._pendingCalls.delete(e),!i)return;const o={...i,deliveryStatus:{status:"failed",collecting:!1},...t?{failureReason:t}:{}};this._messages=[...this._messages.filter(t=>t.id!==e),o],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime()),this._notify()}async loadOlderMessages(){if(!this._loadingOlder&&this._hasOlderMessages&&this._hass&&this._entityId){this._loadingOlder=!0,this._notify();try{const e=this._messages.find(e=>!e.id.startsWith("rt_")&&!e.id.startsWith("optimistic_")),t={type:"meshcore_chat/get_stored_messages",entity_id:this._entityId,limit:50};e&&(t.before=e.id);const i=await this._hass.callWS(t),o=i.messages.map(Id);this._hasOlderMessages=i.has_more,this._takeHiddenCount(i);const r=new Set(this._messages.map(e=>e.id)),s=o.filter(e=>!r.has(e.id));s.length>0&&(this._messages=[...s,...this._messages],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime()))}catch(e){}finally{this._loadingOlder=!1,this._notify()}}}async loadNewerMessages(){if(!this._loadingNewer&&this._hasNewerMessages&&this._hass&&this._entityId){this._loadingNewer=!0,this._notify();try{let t;for(let e=this._messages.length-1;e>=0;e--){const i=this._messages[e].id;if(!i.startsWith("rt_")&&!i.startsWith("optimistic_")){t=i;break}}const i={type:"meshcore_chat/get_stored_messages",entity_id:this._entityId,limit:50};t&&(i.after=t);const o=await this._hass.callWS(i),r=o.messages.map(Id);this._hasNewerMessages=o.has_more,this._takeHiddenCount(o);const s=new Set(r.map(e=>e.id));this._messages=this._messages.filter(e=>!e.id.startsWith("rt_")||!s.has(e.id.substring(3)));const a=new Set(this._messages.map(e=>e.id)),n=r.filter(e=>!a.has(e.id));if(n.length>0){var e;this._messages=[...this._messages,...n],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime());const t=null!==(e=this._config.max_messages)&&void 0!==e?e:500;this._messages.length>t&&(this._messages=this._messages.slice(-t),this._hasOlderMessages=!0)}}catch(e){}finally{this._loadingNewer=!1,this._notify()}}}async fetchAroundTimestamp(e){const t=new Date(e).getTime(),i=this._messages.find(e=>Math.abs(e.timestamp.getTime()-t)<2e3);if(i)return!0;let o=0;for(;this._hasOlderMessages&&o<20;){await this.loadOlderMessages(),o++;const e=this._messages.find(e=>Math.abs(e.timestamp.getTime()-t)<2e3);if(e)return!0}return!1}pause(){this._stopUpdates(),this._active=!1,this._fetchDebounce&&(clearTimeout(this._fetchDebounce),this._fetchDebounce=null)}async resume(){this._entityId&&!this._active&&(this._active=!0,this._startUpdates(this._entityId),await this._fetchMessages(this._entityId))}destroy(){this._pendingCalls.clear(),this._stopUpdates(),this._active=!1,this._fetchDebounce&&(clearTimeout(this._fetchDebounce),this._fetchDebounce=null),this._onChange=null}_keepOptimistic(e,t){var i;if("failed"===(null===(i=e.deliveryStatus)||void 0===i?void 0:i.status))return!0;const o=e.sendId?t.find(t=>t.sendId===e.sendId||t.id===e.sendId):void 0;return!o}async _fetchMessages(e){if(this._hass){this._loading=!0,this._notify();try{var t;const i=50,o=await this._hass.callWS({type:"meshcore_chat/get_stored_messages",entity_id:e,limit:i}),r=o.messages.map(Id);this._hasOlderMessages=o.has_more,this._takeHiddenCount(o);const s=new Set(r.map(e=>e.id)),a=this._messages.filter(e=>{if(e.id.startsWith("optimistic_"))return this._keepOptimistic(e,r);if(e.id.startsWith("rt_")){const t=e.id.substring(3);return!s.has(t)}return!1});this._messages=[...r,...a],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime());const n=null!==(t=this._config.max_messages)&&void 0!==t?t:500;this._messages.length>n&&(this._messages=this._messages.slice(-n),this._hasOlderMessages=!0),this._error=null,this._retryCount=0}catch(e){const t=e instanceof Error?e.message:String(e);this._error=`Failed to fetch messages: ${t}`,this._retryCount++}finally{this._loading=!1,this._notify()}}}async _fetchAroundAnchor(e,t){if(this._hass){this._loading=!0,this._notify();try{var i;const o=await async function(e,t,i,o=25,r=50){return e.callWS({type:"meshcore_chat/get_messages_around",entity_id:t,anchor_id:i,before_limit:o,after_limit:r})}(this._hass,e,t),r=o.messages.map(Id);this._hasOlderMessages=o.has_more_before,this._hasNewerMessages=o.has_more_after,this._takeHiddenCount(o);const s=new Set(r.map(e=>e.id)),a=this._messages.filter(e=>{if(e.id.startsWith("optimistic_"))return this._keepOptimistic(e,r);if(e.id.startsWith("rt_")){const t=e.id.substring(3);return!s.has(t)}return!1});this._messages=[...r,...a],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime());const n=null!==(i=this._config.max_messages)&&void 0!==i?i:500;this._messages.length>n&&(this._messages=this._messages.slice(-n),this._hasOlderMessages=!0),this._error=null,this._retryCount=0}catch(e){const t=e instanceof Error?e.message:String(e);this._error=`Failed to fetch messages: ${t}`,this._retryCount++}finally{this._loading=!1,this._notify()}}}_startUpdates(e){this._startPolling(e),this._subscribeRealtime(e).catch(()=>{})}async _subscribeRealtime(e){if(!this._hass)return;const t=this._realtimeGeneration,i=await fd(this._hass,["meshcore_message","meshcore_delivery_update"],{entity_id:e,entry_id:this._config.entry_id},i=>{t===this._realtimeGeneration&&this._active&&this._entityId===e&&i.data.entity_id===e&&("meshcore_message"===i.event_type?this._handleRealtimeMessage(i.data):"meshcore_delivery_update"===i.event_type&&this._handleDeliveryUpdate(i.data))});if(t!==this._realtimeGeneration)return void i();this._realtimeSubscriptions=[i];const o=this._config.entry_id;if(o)try{const e=await fd(this._hass,[Zd],{entry_id:o},e=>{t===this._realtimeGeneration&&this._active&&e.data.entry_id===o&&this.refreshHidden()});if(t!==this._realtimeGeneration)return void e();this._realtimeSubscriptions.push(e)}catch(e){}}_handleRealtimeMessage(e){var t,i;if(e.entry_id&&this._config.entry_id&&e.entry_id!==this._config.entry_id)return;const o=String(e.sender_name||e.sender||e.pubkey_prefix||"Unknown"),r=null!==(t=e.message)&&void 0!==t?t:e.text,s=null!==(i=e.author)&&void 0!==i?i:void 0,a=e.signature||void 0;if("boolean"==typeof e.outgoing?e.outgoing:o===this._config.node_name){if(o&&r){const t=e.ack_received,i=e.repeater_count,s=e.rx_log_data,a=e.message_type;let d;var n;if("dm"===a||"direct"===a)d={status:!0===t?"delivered":"sent",ackReceived:null!=t?t:void 0};else d={status:"sent",repeaterCount:null!=i?i:null!==(n=null==s?void 0:s.length)&&void 0!==n?n:0};d.repeatsObservable=e.repeats_observable,d.collecting=e.collecting;const c=e.send_id,h=this._messages.find(e=>c&&(e.sendId===c||e.id===c)),p=this._messages.filter(e=>{var t;return e.id.startsWith("optimistic_")&&!e.sendId&&"failed"!==(null===(t=e.deliveryStatus)||void 0===t?void 0:t.status)&&e.sender===o&&e.text===r}),u=null!=h?h:1===p.length?p[0]:void 0;var l;u&&(u.sendId=c,"failed"!==(null===(l=u.deliveryStatus)||void 0===l?void 0:l.status)&&(u.deliveryStatus=d),s&&(u.rxLogData=s),this._notify())}!this._entityId||this._hasNewerMessages||this._hasOlderMessages||this._debouncedFetch(this._entityId)}else{if(o&&r){let t=r.replace(yd,"");const i=o+": ";t.startsWith(i)&&(t=t.substring(i.length));const n=e.timestamp||(new Date).toISOString(),l=new Date(n),d=e.id||e.message_id||e.send_id||function(e,t,i){return Sd(`${e}|${t}|${i}`).substring(0,12)}(n,o,r),c=`rt_${d}`,h=this._messages.some(e=>e.id===c||e.id===d);if(!h){const i=Md(t),n=e.rx_log_data,d=function(e,t){return e&&e.length>0?e:null!=t?[{hop_count:t,synthesized:!0}]:void 0}(n,e.hop_count),h=!0===e.hidden,p={id:c,sender:o,author:s,signature:a,text:t,timestamp:l,isOutgoing:!1,isSystem:!1,raw:r,mentions:i,rxLogData:d,messageType:zd(e.message_type),...Ad(n),...h?{hidden:!0}:{}};this._messages.push(p),this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime()),h&&this._hiddenCount++,h||this._userAtBottom&&!this._hasNewerMessages||this._newMessagesWhileAway++,this._notify()}}!this._entityId||this._hasNewerMessages||this._hasOlderMessages||this._debouncedFetch(this._entityId)}}_debouncedFetch(e){this._fetchDebounce&&clearTimeout(this._fetchDebounce),this._fetchDebounce=setTimeout(async()=>{if(this._fetchDebounce=null,this._active)try{await this._fetchMessages(e)}catch(e){}},500)}_handleDeliveryUpdate(e){var t;if(e.entry_id&&this._config.entry_id&&e.entry_id!==this._config.entry_id)return;const i=e.rx_log_data;if(e.progressive&&i&&i.length>0){const t=e.sender_name,o=e.message,r=e.timestamp;if(t&&o){const e=r?new Date(r).getTime():0;for(let r=this._messages.length-1;r>=0;r--){const s=this._messages[r];if(!s.isOutgoing&&s.sender===t&&s.text===o&&(!e||Math.abs(s.timestamp.getTime()-e)<1e4))return s.rxLogData=i,s.repeaterCount=i.length,void this._notify()}}}const o=e.send_id,r=null!==(t=e.delivery_status)&&void 0!==t?t:e.status,s=e.repeater_count,a=e.ack_received,n=e.round_trip_ms,l=e.progressive;if(!o)return;let d;d=r||(!0===a?"delivered":!l||void 0!==s&&0!==s?"sent":"waiting");const c=this._messages.find(e=>e.isOutgoing&&(e.sendId===o||e.id===o));if(c){var h,p,u,g,m,v,f,y,b;if(!1===(null===(h=c.deliveryStatus)||void 0===h?void 0:h.collecting)&&l)return;if("failed"===(null===(p=c.deliveryStatus)||void 0===p?void 0:p.status)&&"failed"!==d)return;c.deliveryStatus={...c.deliveryStatus,status:l?null!==(u=null===(g=c.deliveryStatus)||void 0===g?void 0:g.status)&&void 0!==u?u:"sent":d,repeatsObservable:null!==(m=e.repeats_observable)&&void 0!==m?m:null===(v=c.deliveryStatus)||void 0===v?void 0:v.repeatsObservable,collecting:null!==(f=null!==(y=e.collecting)&&void 0!==y?y:l)&&void 0!==f?f:null===(b=c.deliveryStatus)||void 0===b?void 0:b.collecting,repeaterCount:s,ackReceived:a,roundTripMs:n},i&&(c.rxLogData=i),void 0!==s&&(c.repeaterCount=s),this._notify()}}async _pollFetch(e){if(this._hass&&!this._hasNewerMessages)try{let i;for(let e=this._messages.length-1;e>=0;e--){const t=this._messages[e].id;if(!t.startsWith("rt_")&&!t.startsWith("optimistic_")){i=t;break}}const o={type:"meshcore_chat/get_stored_messages",entity_id:e,limit:50};i&&(o.after=i);const r=await this._hass.callWS(o);if(this._takeHiddenCount(r),0===r.messages.length)return this._error=null,void(this._retryCount=0);const s=r.messages.map(Id),a=new Set(this._messages.map(e=>e.id)),n=s.filter(e=>!a.has(e.id));if(n.length>0){var t;const e=new Set(n.map(e=>e.id));this._messages=this._messages.filter(t=>!t.id.startsWith("rt_")||!e.has(t.id.substring(3))),this._messages=this._messages.filter(e=>!e.id.startsWith("optimistic_")||!n.some(t=>t.sender===e.sender&&t.text===e.text)),this._messages=[...this._messages,...n],this._messages.sort((e,t)=>e.timestamp.getTime()-t.timestamp.getTime());const i=null!==(t=this._config.max_messages)&&void 0!==t?t:500;this._messages.length>i&&(this._messages=this._messages.slice(-i),this._hasOlderMessages=!0),this._notify()}this._error=null,this._retryCount=0}catch(e){this._retryCount++}}_startPolling(e){const t=()=>{if(!this._active)return;const i=this._retryCount>=5?6e4:3e4;this._pollTimer=setTimeout(async()=>{if(this._active){try{await this._pollFetch(e)}catch(e){}t()}},i)};t()}_stopUpdates(){this._realtimeGeneration++,this._pollTimer&&(clearTimeout(this._pollTimer),this._pollTimer=null);for(const e of this._realtimeSubscriptions)e();this._realtimeSubscriptions=[]}_notify(){this._onChange&&this._onChange()}}const tc=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},ic={attribute:!0,type:String,converter:xl,reflect:!1,hasChanged:wl},oc=(e=ic,t,i)=>{const{kind:o,metadata:r}=i;let s=globalThis.litPropertyMetadata.get(r);if(void 0===s&&globalThis.litPropertyMetadata.set(r,s=new Map),"setter"===o&&((e=Object.create(e)).wrapped=!0),s.set(i.name,e),"accessor"===o){const{name:o}=i;return{set(i){const r=t.get.call(this);t.set.call(this,i),this.requestUpdate(o,r,e,!0,i)},init(t){return void 0!==t&&this.C(o,void 0,e,t),t}}}if("setter"===o){const{name:o}=i;return function(i){const r=this[o];t.call(this,i),this.requestUpdate(o,r,e,!0,i)}}throw Error("Unsupported decorator location: "+o)};function rc(e){return(t,i)=>"object"==typeof i?oc(e,t,i):((e,t,i)=>{const o=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),o?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function sc(e){return rc({...e,state:!0,attribute:!1})}const ac=ll(d||(d=tl`
  :host {
    display: block;
    width: 100%;
    height: 100%;
    --chat-bg: var(--chat-card-bg, var(--card-background-color, #fff));
    --bubble-incoming-bg: var(
      --chat-card-bubble-incoming-bg,
      var(--secondary-background-color, #e8e8e8)
    );
    --bubble-outgoing-bg: var(--chat-card-bubble-outgoing-bg, var(--primary-color, #03a9f4));
    --bubble-incoming-text: var(
      --chat-card-bubble-incoming-text,
      var(--primary-text-color, #212121)
    );
    --bubble-outgoing-text: var(--chat-card-bubble-outgoing-text, #fff);
    --sender-color: var(--chat-card-sender-color, var(--primary-color, #03a9f4));
    --timestamp-color: var(--chat-card-timestamp-color, var(--secondary-text-color, #727272));
    --mention-bg: var(--chat-card-mention-bg, rgba(3, 169, 244, 0.15));
    --mention-text: var(--chat-card-mention-text, var(--primary-color, #03a9f4));
    --date-separator-color: var(
      --chat-card-date-separator-color,
      var(--secondary-text-color, #727272)
    );
    --unread-badge-bg: var(--chat-card-unread-badge-bg, var(--primary-color, #03a9f4));
    --input-bg: var(--chat-card-input-bg, var(--card-background-color, #fff));
    --input-border: var(--chat-card-input-border, var(--divider-color, #e0e0e0));
    --scrollbar-thumb: var(--chat-card-scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
    --system-msg-color: var(--chat-card-system-msg-color, var(--secondary-text-color, #727272));
    --error-color: var(--error-color, #db4437);

    /* ─── Semantic threshold-band colours ───
       Used by the node-summary aggregated card (and any future component
       wanting good/warn/bad/info semantics). The hex defaults match the
       battery / status palette already scattered through this stylesheet
       (#4caf50, #ff9800, #f44336, #2196f3) so no net new palette is
       introduced — these named variables just give the existing colours
       a semantic handle.

       *-bg variants are the translucent fills used by status badges,
       map-link chips, and any chip-style backgrounds the card adds. */
    --good: var(--meshcore-good, #4caf50);
    --warn: var(--meshcore-warn, #ff9800);
    --bad:  var(--meshcore-bad,  #f44336);
    --info: var(--meshcore-info, #2196f3);
    --good-bg: var(--meshcore-good-bg, rgba(76, 175, 80, 0.18));
    --warn-bg: var(--meshcore-warn-bg, rgba(255, 152, 0, 0.18));
    --bad-bg:  var(--meshcore-bad-bg,  rgba(244, 67, 54, 0.18));
    --info-bg: var(--meshcore-info-bg, rgba(33, 150, 243, 0.18));


    --rgb-client-color:      var(--rgb-meshcore-client,      56, 142, 60);
    --rgb-repeater-color:    var(--rgb-meshcore-repeater,    245, 124, 0);
    --rgb-room-server-color: var(--rgb-meshcore-room-server, 123, 31, 162);
    --rgb-sensor-color:      var(--rgb-meshcore-sensor,      69, 90, 100);
    --client-color:      rgb(var(--rgb-client-color));
    --repeater-color:    rgb(var(--rgb-repeater-color));
    --room-server-color: rgb(var(--rgb-room-server-color));
    --sensor-color:      rgb(var(--rgb-sensor-color));

    --rgb-client-color-bg:      var(--rgb-meshcore-client-bg,      76, 175, 80);
    --rgb-repeater-color-bg:    var(--rgb-meshcore-repeater-bg,    255, 152, 0);
    --rgb-room-server-color-bg: var(--rgb-meshcore-room-server-bg, 156, 39, 176);
    --rgb-sensor-color-bg:      var(--rgb-meshcore-sensor-bg,      96, 125, 139);
    --client-color-bg:      rgba(var(--rgb-client-color-bg), 0.15);
    --repeater-color-bg:    rgba(var(--rgb-repeater-color-bg), 0.15);
    --room-server-color-bg: rgba(var(--rgb-room-server-color-bg), 0.15);
    --sensor-color-bg:      rgba(var(--rgb-sensor-color-bg), 0.15);
  }

  /* === Panel Layout === */
  .panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: var(--primary-background-color, #fafafa);
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: var(--card-background-color, #fff);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  /* Spacing between flex items is set with margins, not the flex gap
     property, which Safari before 14.1 and Chrome before 84 ignore. */
  .panel-header > * + * { margin-left: 12px; }

  .panel-title {
    font-size: 18px;
    font-weight: 500;
    color: var(--primary-text-color);
    flex: 1;
  }

  .device-switcher {
    padding: 8px 12px;
    border: 1px solid var(--input-border);
    border-radius: 8px;
    background: var(--input-bg);
    color: var(--primary-text-color);
    font-size: 13px;
    box-sizing: border-box;
    height: 39px;
    min-height: 39px;
    line-height: normal;
    appearance: menulist;
    -webkit-appearance: menulist;
    cursor: pointer;
  }

  /* === Tab Bar === */
  .tab-bar {
    display: flex;
    padding: 0;
    background: var(--card-background-color, #fff);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .tab-bar button {
    flex: 1;
    padding: 12px 16px;
    border: none;
    background: transparent;
    color: var(--secondary-text-color, #727272);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    border-bottom: 3px solid transparent;
    min-height: 48px;
  }

  .tab-bar button:hover {
    color: var(--primary-text-color);
    background: rgba(0, 0, 0, 0.02);
  }

  .tab-bar button.active {
    color: var(--primary-color, #03a9f4);
    border-bottom-color: var(--primary-color, #03a9f4);
  }

  /* === Page Container === */
  .page-container {
    flex: 1;
    overflow: hidden;
    display: flex;
  }

  .page {
    display: none;
    flex: 1;
    overflow: hidden;
  }

  .page.active {
    display: flex;
  }

  /* === Chat Page (with sidebar) === */
  .chat-layout {
    display: flex;
    width: 100%;
    height: 100%;
  }

  /* === Message Bubble Styles === */
  .bubble {
    max-width: 85%;
    padding: 8px 12px;
    border-radius: 16px;
    word-wrap: break-word;
    overflow-wrap: break-word;
    position: relative;
    cursor: pointer;
    transition: opacity 0.15s;
    line-height: 1.4;
    font-size: 14px;
  }

  .bubble:active {
    opacity: 0.7;
  }

  .bubble + .bubble {
    margin-top: 2px;
  }

  .bubble.incoming {
    background: var(--bubble-incoming-bg);
    color: var(--bubble-incoming-text);
    border-bottom-left-radius: 4px;
  }

  .bubble.incoming:first-of-type {
    border-top-left-radius: 16px;
  }

  .bubble.outgoing {
    background: var(--bubble-outgoing-bg);
    color: var(--bubble-outgoing-text);
    border-bottom-right-radius: 4px;
  }

  .bubble.outgoing:first-of-type {
    border-top-right-radius: 16px;
  }

  .bubble.system {
    background: transparent;
    color: var(--system-msg-color);
    font-style: italic;
    font-size: 13px;
    text-align: center;
    cursor: default;
    padding: 4px 12px;
  }

  .message-text {
    white-space: pre-wrap;
  }

  .message-text .mention {
    background: var(--mention-bg);
    color: var(--mention-text);
    font-weight: 600;
    padding: 1px 4px;
    border-radius: 4px;
  }

  .bubble.outgoing .message-text .mention {
    background: rgba(255, 255, 255, 0.25);
    color: #fff;
  }

  .timestamp {
    font-size: 11px;
    color: var(--timestamp-color);
    margin-top: 2px;
    padding: 0 4px;
    opacity: 0.8;
  }

  /* === Sender Label === */
  .sender {
    font-size: 12px;
    font-weight: 600;
    color: var(--sender-color);
    margin-bottom: 2px;
    padding: 0 4px;
    max-width: 85%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* === Message Group === */
  .message-group {
    margin-bottom: 8px;
    display: flex;
    flex-direction: column;
  }

  .message-group.outgoing {
    align-items: flex-end;
  }

  .message-group.incoming {
    align-items: flex-start;
  }

  .message-group.system {
    align-items: center;
  }

  /* === Date Separator === */
  .date-separator {
    display: flex;
    align-items: center;
    margin: 16px 0 12px;
    color: var(--date-separator-color);
    font-size: 12px;
    font-weight: 500;
  }

  .date-separator::before,
  .date-separator::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--divider-color, #e0e0e0);
  }

  .date-separator::before { margin-right: 12px; }
  .date-separator::after { margin-left: 12px; }

  /* === Contact Card === */
  .contact-card {
    display: flex;
    align-items: center;
    padding: 12px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    cursor: pointer;
    transition: background 0.15s;
  }

  .contact-card > * + * { margin-left: 12px; }

  .contact-card:hover {
    background: rgba(0, 0, 0, 0.02);
  }

  .contact-card.active {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    border-left: 3px solid var(--primary-color, #03a9f4);
  }

  .contact-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--primary-color, #03a9f4);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 14px;
    flex-shrink: 0;
  }

  .contact-info {
    flex: 1;
    overflow: hidden;
  }

  .contact-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .contact-prefix {
    font-size: 12px;
    color: var(--secondary-text-color);
    font-family: monospace;
  }

  .contact-status {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .contact-status.online {
    background: #4caf50;
  }

  .contact-status.offline {
    background: var(--secondary-text-color);
  }

  /* === Conversation Sidebar === */
  .conversation-sidebar {
    width: 280px;
    border-right: 1px solid var(--divider-color, #e0e0e0);
    display: flex;
    flex-direction: column;
    background: var(--card-background-color, #fff);
    flex-shrink: 0;
  }

  .sidebar-search {
    padding: 12px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .sidebar-search input {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid var(--input-border);
    border-radius: 20px;
    background: var(--input-bg);
    color: var(--primary-text-color);
    font-size: 13px;
    outline: none;
  }

  .sidebar-search input:focus {
    border-color: var(--primary-color);
  }

  .conversation-list {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .conversation-list::-webkit-scrollbar {
    width: 6px;
  }

  .conversation-list::-webkit-scrollbar-track {
    background: transparent;
  }

  .conversation-list::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 3px;
  }

  /* === Chat Container === */
  .chat-container {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 8px 12px;
    background: var(--chat-bg);
    position: relative;
  }

  .chat-container::-webkit-scrollbar {
    width: 6px;
  }

  .chat-container::-webkit-scrollbar-track {
    background: transparent;
  }

  .chat-container::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 3px;
  }

  /* === Input Area === */
  .input-area {
    display: flex;
    align-items: flex-end;
    padding: 8px 12px 12px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
    background: var(--input-bg);
    flex-shrink: 0;
  }

  .input-area > * + * { margin-left: 8px; }

  .input-area textarea {
    flex: 1;
    padding: 10px 14px;
    border: 1px solid var(--input-border);
    border-radius: 20px;
    background: var(--chat-bg);
    color: var(--primary-text-color);
    font-size: 14px;
    font-family: inherit;
    resize: none;
    outline: none;
    max-height: 120px;
    min-height: 40px;
    line-height: 1.4;
    transition: border-color 0.2s;
  }

  .input-area textarea:focus {
    border-color: var(--primary-color);
  }

  .input-area textarea::placeholder {
    color: var(--timestamp-color);
  }

  .input-area textarea:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .send-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: none;
    border-radius: 50%;
    background: var(--primary-color, #03a9f4);
    color: #fff;
    cursor: pointer;
    flex-shrink: 0;
    transition: opacity 0.15s, transform 0.15s;
  }

  .send-button:hover {
    opacity: 0.9;
  }

  .send-button:active {
    transform: scale(0.95);
  }

  .send-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .send-button svg {
    width: 20px;
    height: 20px;
  }

  /* === Empty State === */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    color: var(--secondary-text-color);
    text-align: center;
  }

  .empty-state .empty-icon {
    font-size: 32px;
    margin-bottom: 8px;
    opacity: 0.5;
  }

  .empty-state .empty-text {
    font-size: 14px;
  }

  /* === Loading State === */
  .loading-state {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    color: var(--secondary-text-color);
    font-size: 14px;
  }

  /* The spinner is followed by a text label. */
  .loading-state > .loading-spinner { margin-right: 8px; }

  .loading-spinner {
    width: 20px;
    height: 20px;
    border: 2px solid var(--divider-color, #e0e0e0);
    border-top-color: var(--primary-color, #03a9f4);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* === Error State === */
  .error-state {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    color: var(--error-color);
    font-size: 13px;
    background: rgba(219, 68, 55, 0.08);
    border-radius: 8px;
    margin: 8px 12px;
  }

  /* Either an icon followed by text, or two elements. */
  .error-state > svg { margin-right: 8px; }
  .error-state > * + * { margin-left: 8px; }

  /* === Delivery Status === */
  .delivery-status {
    font-size: 11px;
    color: var(--timestamp-color);
    margin-top: 2px;
    padding: 0 4px;
    opacity: 0.8;
  }

  .delivery-waiting {
    color: var(--timestamp-color);
  }

  .delivery-sent {
    color: var(--primary-color, #03a9f4);
  }

  .delivery-delivered {
    color: #4caf50;
  }

  .delivery-failed {
    color: var(--error-color, #db4437);
  }

  /* === Route Info Inline === */
  .route-info-inline {
    font-size: 11px;
    color: var(--timestamp-color);
    font-family: monospace;
    margin-top: 2px;
    padding: 0 4px;
    opacity: 0.7;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* === Device Cards === */
  .device-card > * + * { margin-top: 12px; }

  .device-card {
    display: flex;
    flex-direction: column;
    padding: 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    cursor: pointer;
    transition: all 0.15s;
  }

  .device-card:hover {
    background: rgba(0, 0, 0, 0.02);
    border-color: var(--primary-color, #03a9f4);
  }

  .device-card.active {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    border-color: var(--primary-color, #03a9f4);
  }

  .device-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .device-header > * + * { margin-left: 8px; }

  .device-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .device-type {
    font-size: 11px;
    padding: 2px 6px;
    border-radius: 4px;
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
    color: var(--primary-color, #03a9f4);
    font-weight: 500;
  }

  .device-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-gap: 8px;
  }

  .device-stat {
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  .device-stat-label {
    font-weight: 500;
    color: var(--primary-text-color);
  }

  /* A wrapping row: each item carries the spacing on its left and top, and
     the row pulls back by the same amount, so the first item of every line
     and the first line sit where they would with a gap. */
  .device-actions {
    display: flex;
    flex-wrap: wrap;
    margin: -2px 0 0 -6px;
  }

  .device-actions > * { margin: 6px 0 0 6px; }

  .device-action-btn {
    padding: 6px 10px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .device-action-btn:hover {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    border-color: var(--primary-color, #03a9f4);
    color: var(--primary-color, #03a9f4);
  }

  .device-action-btn:active {
    transform: scale(0.98);
  }

  /* === Settings Page === */
  .settings-section {
    padding: 16px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .settings-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    padding: 12px 0;
    user-select: none;
  }

  .settings-header:hover {
    color: var(--primary-color, #03a9f4);
  }

  .settings-header-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .settings-header-icon {
    font-size: 18px;
    transition: transform 0.2s;
  }

  .settings-header.collapsed .settings-header-icon {
    transform: rotate(-90deg);
  }

  .settings-content {
    display: none;
    padding: 12px 0;
  }

  .settings-content.expanded {
    display: block;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-group:last-child {
    margin-bottom: 0;
  }

  .form-label {
    display: block;
    font-size: 13px;
    font-weight: 500;
    color: var(--primary-text-color);
    margin-bottom: 6px;
  }

  .form-label.required::after {
    content: ' *';
    color: var(--error-color, #db4437);
  }

  .form-input,
  .form-select {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--input-border);
    border-radius: 6px;
    background: var(--input-bg);
    color: var(--primary-text-color);
    font-size: 13px;
    font-family: inherit;
    outline: none;
    transition: border-color 0.2s;
    box-sizing: border-box;
  }

  .form-select {
    height: 39px;
    min-height: 39px;
    line-height: normal;
    appearance: menulist;
    -webkit-appearance: menulist;
  }

  .form-input:focus,
  .form-select:focus {
    border-color: var(--primary-color, #03a9f4);
  }

  .form-input:disabled,
  .form-select:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .form-toggle {
    display: flex;
    align-items: center;
  }

  .form-toggle > * + * { margin-left: 8px; }

  .form-toggle input[type='checkbox'] {
    width: 18px;
    height: 18px;
    cursor: pointer;
  }

  .form-toggle-label {
    font-size: 13px;
    color: var(--primary-text-color);
    cursor: pointer;
  }

  .form-description {
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  .apply-button {
    padding: 10px 20px;
    border: none;
    border-radius: 6px;
    background: var(--primary-color, #03a9f4);
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .apply-button:hover {
    opacity: 0.9;
  }

  .apply-button:active {
    transform: scale(0.98);
  }

  .apply-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* === Dialog Components === */
  .dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 16px;
  }

  .dialog {
    display: flex;
    flex-direction: column;
    max-width: 500px;
    width: 100%;
    max-height: 80vh;
    border-radius: 12px;
    background: var(--card-background-color, #fff);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  .dialog-header {
    padding: 16px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .dialog-header-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .dialog-body {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }

  .dialog-footer > * + * { margin-left: 8px; }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    padding: 16px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
    flex-shrink: 0;
  }

  .dialog-button {
    padding: 8px 16px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .dialog-button:hover {
    background: rgba(0, 0, 0, 0.02);
  }

  .dialog-button.primary {
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border-color: var(--primary-color, #03a9f4);
  }

  .dialog-button.primary:hover {
    opacity: 0.9;
  }

  /* === Command Dialog === */
  .command-select {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--input-border);
    border-radius: 6px;
    background: var(--input-bg);
    color: var(--primary-text-color);
    font-size: 13px;
    outline: none;
    box-sizing: border-box;
    height: 39px;
    min-height: 39px;
    line-height: normal;
    appearance: menulist;
    -webkit-appearance: menulist;
  }

  .command-description {
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-top: 8px;
    padding: 8px;
    border-left: 2px solid var(--primary-color, #03a9f4);
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.05);
    border-radius: 4px;
  }

  .command-params {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }

  .command-response {
    font-size: 12px;
    font-family: monospace;
    background: var(--input-bg);
    border: 1px solid var(--input-border);
    border-radius: 6px;
    padding: 12px;
    margin-top: 12px;
    /* normal (not pre-wrap): the structured/grid render path is built from
       indented template literals; pre-wrap would render that indentation as
       blank lines. The plain-text fallback wraps itself in a pre-wrap span to
       preserve multi-line CLI output. */
    white-space: normal;
    word-wrap: break-word;
    max-height: 200px;
    overflow-y: auto;
    color: var(--primary-text-color);
  }

  /* === Channel Management === */
  .channel-list {
    display: flex;
    flex-direction: column;
  }

  .channel-list > * + * { margin-top: 8px; }

  .channel-item > * + * { margin-left: 12px; }

  .channel-item {
    display: flex;
    align-items: center;
    padding: 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px;
    background: var(--card-background-color, #fff);
    transition: all 0.15s;
  }

  .channel-item:hover {
    background: rgba(0, 0, 0, 0.02);
    border-color: var(--primary-color, #03a9f4);
  }

  .channel-item-info {
    flex: 1;
  }

  .channel-item-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .channel-item-idx {
    font-size: 12px;
    color: var(--secondary-text-color);
    font-family: monospace;
  }

  .channel-item-actions {
    display: flex;
  }

  .channel-item-actions > * + * { margin-left: 6px; }

  .channel-action-btn {
    padding: 6px 10px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .channel-action-btn:hover {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    border-color: var(--primary-color, #03a9f4);
    color: var(--primary-color, #03a9f4);
  }

  .channel-add-button {
    padding: 10px 16px;
    border: 2px dashed var(--divider-color, #e0e0e0);
    border-radius: 6px;
    background: transparent;
    color: var(--primary-color, #03a9f4);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .channel-add-button:hover {
    border-color: var(--primary-color, #03a9f4);
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.05);
  }

  /* === Danger Zone === */
  .danger-zone {
    padding: 12px;
    border: 2px solid var(--error-color, #db4437);
    border-radius: 8px;
    background: rgba(219, 68, 55, 0.05);
  }

  .danger-zone-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--error-color, #db4437);
    margin-bottom: 8px;
  }

  .danger-button {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    background: var(--error-color, #db4437);
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s;
  }

  .danger-button:hover {
    opacity: 0.9;
  }

  .danger-button:active {
    transform: scale(0.98);
  }

  .danger-button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* === Neighbor Info === */
  .neighbor-chart-container {
    width: 100%;
    height: 300px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--input-bg);
  }

  .neighbor-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 12px;
  }

  .neighbor-table th {
    padding: 10px 12px;
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: var(--primary-text-color);
    border-bottom: 2px solid var(--divider-color, #e0e0e0);
    background: rgba(0, 0, 0, 0.02);
  }

  .neighbor-table td {
    padding: 10px 12px;
    font-size: 12px;
    color: var(--primary-text-color);
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .neighbor-table tr:hover {
    background: rgba(0, 0, 0, 0.02);
  }

  /* === Narrow Mode Responsive === */
  :host([narrow]) .device-card {
    border-radius: 0;
    border-left: none;
    border-right: none;
  }

  :host([narrow]) .dialog {
    max-width: 100%;
    border-radius: 0;
  }

  :host([narrow]) .device-stats {
    grid-template-columns: 1fr;
  }

  :host([narrow]) .dialog-overlay {
    padding: 0;
  }

  :host([narrow]) .tab-bar button {
    font-size: 12px;
    padding: 10px 12px;
  }

  :host([narrow]) .conversation-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
    max-height: 40%;
  }

  :host([narrow]) .chat-layout {
    flex-direction: column;
  }

  /* === Sender Colors === */
  .sender-color-1 {
    --sender-color: #FF6B6B;
  }

  .sender-color-2 {
    --sender-color: #4ECDC4;
  }

  .sender-color-3 {
    --sender-color: #FFE66D;
  }

  .sender-color-4 {
    --sender-color: #95E1D3;
  }

  .sender-color-5 {
    --sender-color: #C7CEEA;
  }

  .sender-color-6 {
    --sender-color: #FF8B94;
  }

  .sender-color-7 {
    --sender-color: #B5EAD7;
  }

  .sender-color-8 {
    --sender-color: #FFB7B2;
  }

  /* === Accessibility === */
  .bubble:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .send-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .dialog-button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .form-input:focus-visible,
  .form-select:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
`));class nc{constructor(){this._counts={},this._lastRead={},this._lastActivity={},this._subscribers=new Set,this._markReadRequestedHandler=null,this._readProgress=null,this._postSwitchTimerHandler=null}subscribe(e){return this._subscribers.add(e),()=>{this._subscribers.delete(e)}}onMarkReadRequested(e){this._markReadRequestedHandler=e}onPostSwitchTimerFire(e){this._postSwitchTimerHandler=e}requestMarkRead(e){e&&this._markReadRequestedHandler&&this._markReadRequestedHandler(e)}_notify(){for(const e of[...this._subscribers])try{e()}catch(e){console.error("[UnreadController] subscriber callback threw",e)}}ingestBackendData(e,t){var i,o;this._counts={...null!==(i=null==e?void 0:e.unread)&&void 0!==i?i:{}},this._lastRead={...null!==(o=null==e?void 0:e.last_read)&&void 0!==o?o:{}};const r={};for(const[t,i]of Object.entries(null!==(s=null==e?void 0:e.last_message_at)&&void 0!==s?s:{})){var s;const e=Date.parse(i);Number.isNaN(e)||(r[t]=e)}this._lastActivity=r,this._notify()}clearEntity(e){e&&this._counts[e]&&(this._counts={...this._counts,[e]:0},this._notify())}get counts(){return this._counts}get lastRead(){return this._lastRead}beginConversation(e,t){var i;this._clearPostSwitchTimer();const o={entityId:e,anchorId:e&&null!==(i=this._lastRead[e])&&void 0!==i?i:null,unreadCountAtSelection:t,graceUntil:Date.now()+1e3,postSwitchTimer:null,markReadFired:!1,lastMarkReadIdSent:null};this._readProgress=o,o.postSwitchTimer=setTimeout(()=>{var e;this._readProgress===o&&(o.postSwitchTimer=null,null===(e=this._postSwitchTimerHandler)||void 0===e||e.call(this))},1e3)}endConversation(){this._clearPostSwitchTimer(),this._readProgress=null}_clearPostSwitchTimer(){const e=this._readProgress;null!=e&&e.postSwitchTimer&&(clearTimeout(e.postSwitchTimer),e.postSwitchTimer=null)}resetUnreadCountAtSelection(){this._readProgress&&(this._readProgress.unreadCountAtSelection=0)}maybeReanchorOnLateData(e){const t=this._readProgress;if(!t||t.entityId!==e)return!1;if(null!==t.anchorId)return!1;if(t.markReadFired)return!1;const i=this._lastRead[e];return!!i&&(t.anchorId=i,!0)}onScrollState(e){return this._tryAdvanceCursor(e.entityId,e.lastMessageVisible,e.hasNewerMessages,e.bufferTailId,!1)}onPillJump(e){return this._tryAdvanceCursor(e.entityId,!0,!1,e.bufferTailId,!0)}_tryAdvanceCursor(e,t,i,o,r){if(!e)return!1;const s=this._readProgress;return!(!s||s.entityId!==e||!r&&Date.now()<s.graceUntil||i||!t||null!==o&&o===s.lastMarkReadIdSent||(s.lastMarkReadIdSent=o,s.markReadFired=!0,this.requestMarkRead(e),0))}badgeCount(e,t,i){if(!e)return 0;const o=this._counts;if(i&&o[i])return o[i];const r=/^\d+$/.test(e),s=t?`meshcore_${t}_ch_${e}_messages`:null;for(const[t,i]of Object.entries(o))if(!(i<=0))if(r){if(s){if(t.endsWith(s))return i}else if(t.endsWith(`_ch_${e}_messages`))return i}else{const o=e.substring(0,6);if(t.endsWith(`_${o}_messages`))return i}return 0}lastActivity(e,t){if(!e)return 0;const i=/^\d+$/.test(e),o=t?`meshcore_${t}_ch_${e}_messages`:null,r=e.substring(0,6),s=t?`meshcore_${t}_${r}_messages`:`_${r}_messages`;let a=0;for(const[t,r]of Object.entries(this._lastActivity))r<=a||(i?o?t.endsWith(o)&&(a=r):t.endsWith(`_ch_${e}_messages`)&&(a=r):t.endsWith(s)&&(a=r));return a}dividerAfterGroupIdx(e){const t=this._readProgress;if(!t)return null;let i=null;if(t.anchorId){let o=0;for(const r of e)if("date-separator"!==r.type){if(r.group.messages.some(e=>e.id===t.anchorId)){i=o;break}o++}}if(null!==i){let t=0;for(const o of e)if("date-separator"!==o.type){if(t>i&&!o.group.isOutgoing)return t;t++}return null}if(t.unreadCountAtSelection>0){const i=e.filter(e=>"date-separator"!==e.type).length,o=i-t.unreadCountAtSelection;return o>=0?o:0}return null}cursorAtTail(e,t){return!(!e||null===t)&&this._lastRead[e]===t}}function lc(e){for(let t=e.length-1;t>=0;t--){const i=e[t].id;if(!i.startsWith("optimistic_"))return i}return null}function dc(e,t,i){if(t.channel_entity_pattern&&t.node_prefix){const o=t.channel_entity_pattern.replace("{prefix}",t.node_prefix).replace("{idx}",String(i));if(e.states[o])return o}const o=`_ch_${i}_messages`,r=t.node_prefix?`_${t.node_prefix}_`:"";for(const t of Object.keys(e.states))if(t.startsWith("binary_sensor.")&&t.endsWith(o)&&(!r||t.includes(r)))return t;return null}function cc(e,t,i){const o=i.substring(0,6);if(t.contact_entity_pattern&&t.node_prefix){const i=t.contact_entity_pattern.replace("{prefix}",t.node_prefix).replace("{contact}",o);if(e.states[i])return i}const r=`_${o}_messages`,s=t.node_prefix?`_${t.node_prefix}_`:"";for(const t of Object.keys(e.states))if(t.startsWith("binary_sensor.")&&t.endsWith(r)&&(!s||t.includes(s)))return t;return null}const hc="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z";function pc(e,t){if("too_long"===e.reason||"traffic_policy"===e.reason)return!1;if(e.entry_id&&t.entryId&&e.entry_id!==t.entryId)return!1;if("direct"===t.kind){var i;if("direct"!==e.message_type)return!1;const o=/^public key '([^']*)'$/.exec(null!==(i=e.target)&&void 0!==i?i:"");return!!o&&o[1].toLowerCase()===t.target.toLowerCase()}return"channel"===e.message_type&&void 0!==e.channel_idx&&String(e.channel_idx)===t.target}function uc(e,t){var i;if("undefined"==typeof window||"function"!=typeof window.matchMedia)return{matches:!1,stop:()=>{}};const o=window.matchMedia(e),r=e=>t(e.matches);if("function"==typeof o.addEventListener)return o.addEventListener("change",r),{matches:o.matches,stop:()=>o.removeEventListener("change",r)};const s=o;return null===(i=s.addListener)||void 0===i||i.call(s,r),{matches:o.matches,stop:()=>{var e;return null===(e=s.removeListener)||void 0===e?void 0:e.call(s,r)}}}class gc{constructor(e,t){this._onStorage=e=>{null!==e.key&&e.key!==this._storageKey||this._reload()},this._reload=()=>{const e=this._read();e!==this._value&&(this._value=e,this._host.requestUpdate())},this._host=e,this._read=t.read,this._write=t.write,this._storageKey=t.storageKey,this._changedEvent=t.changedEvent,this._value=this._read(),e.addController(this)}get value(){return this._value}set(e){this._write(e)}hostConnected(){this._reload(),window.addEventListener("storage",this._onStorage),window.addEventListener(this._changedEvent,this._reload)}hostDisconnected(){window.removeEventListener("storage",this._onStorage),window.removeEventListener(this._changedEvent,this._reload)}}function mc(e){try{return window.localStorage.getItem(e)}catch(e){return null}}function vc(e,t,i,o){try{window.localStorage.setItem(e,t)}catch(e){console.warn(`Failed to save the ${o} setting:`,e)}window.dispatchEvent(new CustomEvent(i))}const fc="recent",yc="fixed",bc=fc,_c="meshcore-chat-order",xc="meshcore-chat-order-changed",wc=[{value:fc,label:"Latest activity"},{value:yc,label:"Fixed order"}];function kc(){const e=mc(_c);return(t=e)===fc||t===yc?e:bc;var t}function $c(e){vc(_c,e,xc,"chat order")}class Cc extends gc{constructor(e){super(e,{read:kc,write:$c,storageKey:_c,changedEvent:xc})}}const Sc="relative",Mc="clock",Ac=Sc,Ic="meshcore-chat-message-time",Tc="meshcore-chat-message-time-changed",Oc=[{value:Sc,label:"Time since"},{value:Mc,label:"Clock time"}];function Rc(){const e=mc(Ic);return(t=e)===Sc||t===Mc?e:Ac;var t}function Fc(e){vc(Ic,e,Tc,"message time")}class zc extends gc{constructor(e){super(e,{read:Rc,write:Fc,storageKey:Ic,changedEvent:Tc})}}const Dc="meshcore-chat-show-hops",Ec="meshcore-chat-show-hops-changed";function Nc(){const e=mc(Dc);return"true"===e||"false"!==e&&!1}function Lc(e){vc(Dc,e?"true":"false",Ec,"hop count")}class Pc extends gc{constructor(e){super(e,{read:Nc,write:Lc,storageKey:Dc,changedEvent:Ec})}}let Hc=null,qc=null;const Bc=new Set;function Vc(e){const t=function(e){const t=e;return t&&"object"==typeof t&&t.bells&&"object"==typeof t.bells&&Array.isArray(t.phones)?{service:"string"==typeof t.service&&t.service?t.service:null,sender_only:!!t.sender_only,bells:t.bells,phones:t.phones}:null}(e);Hc=t;for(const e of Bc)e(t);return t}function Kc(){return Hc}function Uc(e){if(!qc){let t;try{t=Promise.resolve(function(e){return e.callWS({type:"meshcore_chat/get_notification_settings"})}(e))}catch(e){t=Promise.reject(new Error("unavailable"))}qc=t.then(e=>Vc(e)).catch(()=>Vc(null)).finally(()=>{qc=null})}return qc}function jc(e){return Bc.add(e),()=>Bc.delete(e)}async function Gc(e,t){const i=await function(e,t){const i={type:"meshcore_chat/set_notification_settings"};return void 0!==t.service&&(i.service=t.service),void 0!==t.senderOnly&&(i.sender_only=t.senderOnly),e.callWS(i)}(e,t);return Vc(i),i}const Wc={all:"All messages",mentions:"Mentions only",off:"Off"};let Xc=class extends hd{constructor(){super(...arguments),this.entryId="",this.kind="contact",this.chat="",this._settings=Kc(),this._open=!1,this._busy=!1,this._error="",this._unlisten=null,this._endViewing=null,this._viewingGeneration=0,this._viewingKey="",this._onVisibility=()=>this._syncViewing(),this._onDocumentClick=e=>{this._open&&!e.composedPath().includes(this)&&(this._open=!1)},this._onKey=e=>{this._open&&"Escape"===e.key&&(this._open=!1)}}connectedCallback(){super.connectedCallback(),this._unlisten=jc(e=>{this._settings=e}),this.hass&&Uc(this.hass),document.addEventListener("visibilitychange",this._onVisibility),document.addEventListener("click",this._onDocumentClick,!0),document.addEventListener("keydown",this._onKey,!0),this._syncViewing()}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unlisten)||void 0===e||e.call(this),this._unlisten=null,document.removeEventListener("visibilitychange",this._onVisibility),document.removeEventListener("click",this._onDocumentClick,!0),document.removeEventListener("keydown",this._onKey,!0),this._stopViewing()}updated(e){(e.has("entryId")||e.has("kind")||e.has("chat")||e.has("hass"))&&(e.has("hass")&&!e.get("hass")&&this.hass&&!this._settings&&Uc(this.hass),this._syncViewing()),(e.has("entryId")||e.has("kind")||e.has("chat"))&&(this._open=!1,this._error="")}get _key(){return this.entryId&&this.chat?(e=this.entryId,t=this.kind,i=this.chat,`${e}|${t}|${"contact"===t?i.toLowerCase().slice(0,12):i}`):"";var e,t,i}get _level(){var e;return this._key&&(null===(e=this._settings)||void 0===e?void 0:e.bells[this._key])||"off"}_syncViewing(){const e=this.isConnected&&"hidden"!==document.visibilityState&&this.hass?this._key:"";if(e===this._viewingKey)return;if(this._stopViewing(),!e||!this.hass)return;this._viewingKey=e;const t=++this._viewingGeneration;let i;try{i=Promise.resolve((o=this.hass,r=this.entryId,s=this.kind,a=this.chat,o.connection.subscribeMessage(()=>{},{type:"meshcore_chat/subscribe_viewing",entry_id:r,kind:s,chat:a})))}catch(e){return}var o,r,s,a;i.then(e=>{t===this._viewingGeneration?this._endViewing=e:e()}).catch(()=>{t===this._viewingGeneration&&(this._viewingKey="")})}_stopViewing(){this._viewingGeneration+=1,this._viewingKey="";const e=this._endViewing;if(this._endViewing=null,e)try{e()}catch(e){}}_toggle(){this._open=!this._open,this._error="",this._open&&this.hass&&Uc(this.hass)}async _choosePhone(e){const t=e.target.value||null;if(this.hass){this._busy=!0,this._error="";try{await Gc(this.hass,{service:t})}catch(e){this._error=(null==e?void 0:e.message)||"Could not save the phone."}finally{this._busy=!1}}}async _choose(e){if(this.hass&&this._key){this._busy=!0,this._error="";try{await async function(e,t,i,o,r){const s=await function(e,t,i,o,r){return e.callWS({type:"meshcore_chat/set_conversation_bell",entry_id:t,kind:i,chat:o,level:r})}(e,t,i,o,r);return Vc(s),s}(this.hass,this.entryId,this.kind,this.chat,e),this._open=!1}catch(e){this._error=(null==e?void 0:e.message)||"Could not save the notification setting."}finally{this._busy=!1}}}_renderPhone(e){return 0===e.phones.length?jl(c||(c=tl`<div class="note">To get notifications, install the Home Assistant app on your phone and sign in as this user.</div>`)):e.service&&e.phones.some(t=>t.service===e.service)?Xl:jl(h||(h=tl`
      <div class="phone">
        <label for="phone">Send notifications to</label>
        <select id="phone" ?disabled=${0} @change=${0}>
          <option value="" ?selected=${0}>Choose a phone…</option>
          ${0}
        </select>
      </div>
    `),this._busy,this._choosePhone,!e.service,e.phones.map(t=>jl(p||(p=tl`
            <option value=${0} ?selected=${0}>${0}</option>`),t.service,t.service===e.service,t.name)))}render(){const e=this._settings;if(!e)return Xl;const t=this._level,i=`Notifications: ${Wc[t]}`,o=!!e.service&&e.phones.some(t=>t.service===e.service);return jl(u||(u=tl`
      <button
        class="bell ${0}"
        title=${0}
        aria-label=${0}
        aria-haspopup="menu"
        aria-expanded=${0}
        @click=${0}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d=${0}/></svg>
        ${0}
      </button>
      ${0}
    `),"off"===t?"":"on",i,i,this._open?"true":"false",this._toggle,"all"===t?"M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M14 21C14 22.1 13.1 23 12 23S10 22.1 10 21":"M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z","mentions"===t?jl(g||(g=tl`<span class="at" aria-hidden="true">@</span>`)):Xl,this._open?jl(m||(m=tl`
        <div class="menu" role="menu">
          <div class="menu-title">Notify me about</div>
          ${0}
          ${0}
          ${0}
        </div>
      `),this._renderPhone(e),["all","mentions","off"].map(e=>jl(v||(v=tl`
            <button
              class="option"
              role="menuitemradio"
              aria-checked=${0}
              ?disabled=${0}
              @click=${0}>
              <span class="check">${0}</span>${0}
            </button>`),e===t?"true":"false",this._busy||"off"!==e&&!o,()=>this._choose(e),e===t?"✓":"",Wc[e])),this._error?jl(f||(f=tl`<div class="error" role="alert">${0}</div>`),this._error):Xl):Xl)}};Xc.styles=ll(y||(y=tl`
    :host { position: relative; display: inline-flex; }
    .bell {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .bell:hover { background: rgba(0, 0, 0, 0.05); color: var(--primary-text-color); }
    .bell.on { color: var(--primary-color, #03a9f4); }
    .at {
      position: absolute;
      right: 2px;
      bottom: 2px;
      font-size: 10px;
      font-weight: 700;
      line-height: 1;
      color: var(--primary-color, #03a9f4);
      background: var(--card-background-color, #fff);
      border-radius: 50%;
      padding: 0 1px;
    }
    .menu {
      position: absolute;
      top: 36px;
      right: 0;
      z-index: 10;
      min-width: 220px;
      max-width: 280px;
      padding: 8px 0;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
      font-size: 14px;
    }
    .menu-title {
      padding: 4px 16px 8px;
      font-weight: 500;
    }
    .option {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 8px 16px;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .option:hover:not(:disabled) { background: rgba(0, 0, 0, 0.05); }
    .option:disabled { color: var(--disabled-text-color, #999); cursor: default; }
    /* Spacing by margin, not flex gap (ignored before Safari 14.1). */
    .check { width: 16px; margin-right: 8px; text-align: center; }
    .phone { padding: 4px 16px 8px; }
    .phone label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; }
    /* Same look as the panel's shared .form-select. */
    .phone select {
      width: 100%;
      height: 39px;
      padding: 10px 12px;
      border: 1px solid var(--input-border, var(--divider-color, #e0e0e0));
      border-radius: 6px;
      background: var(--input-bg, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      font-size: 13px;
      font-family: inherit;
      line-height: normal;
      box-sizing: border-box;
      outline: none;
    }
    .phone select:focus { border-color: var(--primary-color, #03a9f4); }
    .phone select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .phone select:disabled { opacity: 0.5; cursor: not-allowed; }
    .note, .error { padding: 4px 16px 8px; font-size: 12px; }
    .note { color: var(--secondary-text-color); }
    .error { color: var(--error-color, #db4437); }
  `)),il([rc({attribute:!1})],Xc.prototype,"hass",void 0),il([rc({type:String})],Xc.prototype,"entryId",void 0),il([rc({type:String})],Xc.prototype,"kind",void 0),il([rc({type:String})],Xc.prototype,"chat",void 0),il([sc()],Xc.prototype,"_settings",void 0),il([sc()],Xc.prototype,"_open",void 0),il([sc()],Xc.prototype,"_busy",void 0),il([sc()],Xc.prototype,"_error",void 0),Xc=il([tc("meshcore-conversation-bell")],Xc);let Yc=class extends hd{constructor(){super(...arguments),this.conversations=[],this.activeId=null,this.unreadCounts={},this.nodePrefix=null,this._activeFilter="all",this._typeFilter=null,this._filteredConversations=[],this._chatOrder=new Cc(this)}willUpdate(e){(e.has("conversations")||e.has("_activeFilter")||e.has("_typeFilter")||e.has("unreadCounts")||this._lastChatOrder!==this._chatOrder.value)&&(this._lastChatOrder=this._chatOrder.value,this._updateFiltered())}render(){return jl(b||(b=tl`
      <div class="sidebar-header">
        <span class="sidebar-title">Chats</span>
        <button
          class="compose-btn"
          title="Manage contacts & channels"
          aria-label="Manage contacts and channels"
          @click=${0}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
          </svg>
        </button>
      </div>
      <div class="filter-bar" role="tablist" aria-label="Conversation filter">
        ${0}
        ${0}
        ${0}
        ${0}
      </div>
      ${0}
      <div
        class="conversation-list"
        role="listbox"
        aria-label="Conversations"
        @keydown=${0}>
        ${0}
      </div>
    `),()=>this.dispatchEvent(new CustomEvent("manage-requested",{bubbles:!0,composed:!0})),this._renderFilterBtn("all","All"),this._renderFilterBtn("unread","Unread"),this._renderFilterBtn("dms","DMs"),this._renderFilterBtn("channels","Channels"),this._renderDmsButtons(),this._onListKeyDown,this._filteredConversations.length>0?this._filteredConversations.map((e,t)=>this._renderConversation(e,t)):jl(_||(_=tl`
              <div class="empty-state">
                <div class="empty-text">
                  ${0}
                </div>
              </div>
            `),this._emptyMessage()))}_onListKeyDown(e){var t;const i=e.key;if("ArrowDown"!==i&&"ArrowUp"!==i&&"Home"!==i&&"End"!==i&&"Enter"!==i&&" "!==i)return;const o=this.shadowRoot;if(!o)return;const r=Array.from(o.querySelectorAll(".conversation-item"));if(0===r.length)return;const s=o.activeElement;let a=s?r.indexOf(s):-1;"Enter"!==i&&" "!==i?(e.preventDefault(),"Home"===i?a=0:"End"===i?a=r.length-1:"ArrowDown"===i?a=a<0?0:Math.min(a+1,r.length-1):"ArrowUp"===i&&(a=a<0?r.length-1:Math.max(a-1,0)),null===(t=r[a])||void 0===t||t.focus()):s&&a>=0&&(e.preventDefault(),s.click())}_renderFilterBtn(e,t){const i=this._activeFilter===e;return jl(x||(x=tl`
      <button
        class="filter-btn ${0}"
        role="tab"
        aria-selected=${0}
        @click=${0}>
        ${0}
      </button>
    `),i?"active":"",i?"true":"false",()=>{this._activeFilter=e,this._typeFilter=null},t)}_renderDmsButtons(){if("dms"!==this._activeFilter)return"";const e=this.conversations.filter(e=>"pubkey_prefix"in e).map(e=>{var t;return null!==(t=e.type)&&void 0!==t?t:0}),t=Object.entries($d).map(([t,i])=>({name:t,count:e.filter(e=>i.includes(e)).length})).filter(({count:e})=>e>0).map(({name:e,count:t})=>{const i=this._typeFilter===e,o=`${e.replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase())}s`;return jl(w||(w=tl`
        <button
          type="button"
          class="filter-btn ${0} ${0}"
          aria-pressed="${0}"
          @click=${0}>
          ${0} <span class="count">(${0})</span>
        </button>
      `),e,i?"active":"",i?"true":"false",()=>this._setTypeFilter(e),o,t)});return t.length>0?jl(k||(k=tl`
      <div class="filter-bar type-bar" role="group" aria-label="Direct message types filter">
        ${0}
      </div>`),t):""}_setTypeFilter(e){this._typeFilter=this._typeFilter===e?null:e}_emptyMessage(){switch(this._activeFilter){case"unread":return"No unread conversations";case"dms":return"No direct messages";case"channels":return"No channels";default:return"No conversations yet"}}_renderConversation(e,t){const i="pubkey_prefix"in e,o=i?kd[e.type]:"channel",r=i?e.pubkey_prefix:String(e.channel_idx),s=i?e.adv_name:e.name,a=i?e.pubkey_prefix:`Channel ${e.channel_idx}`,n=i?e.pubkey_prefix.substring(0,2).toUpperCase():`#${e.channel_idx}`,l=this.activeId===r,d=this._getUnreadCount(r),c=d>0?`${s}, ${a}, ${d} unread`:`${s}, ${a}`,h=this._filteredConversations.some(e=>("pubkey_prefix"in e?e.pubkey_prefix:String(e.channel_idx))===this.activeId);return jl($||($=tl`
      <div
        class=${0}
        role="option"
        tabindex=${0}
        aria-selected=${0}
        aria-label=${0}
        @click=${0}>
        <div class="conversation-avatar ${0}">${0}</div>
        <div class="conversation-info">
          <div class="conversation-name">${0}</div>
          <div class="conversation-detail">${0}</div>
        </div>
        ${0}
      </div>
    `),l?"conversation-item active":"conversation-item",l||!h&&0===t?"0":"-1",l?"true":"false",c,()=>this.dispatchEvent(new CustomEvent("conversation-selected",{detail:{id:r,isContact:i}})),o,n,s,a,d>0?jl(C||(C=tl`<div class="unread-badge" aria-hidden="true">${0}</div>`),d):jl(S||(S=tl`<span class="chevron" aria-hidden="true">›</span>`)))}_getUnreadCount(e){return this.unread?this.unread.badgeCount(e,this.nodePrefix):0}_convId(e){return"pubkey_prefix"in e?e.pubkey_prefix:String(e.channel_idx)}_updateFiltered(){let e;switch(this._activeFilter){case"all":this._filteredConversations=[...this.conversations];break;case"unread":this._filteredConversations=this.conversations.filter(e=>{const t="pubkey_prefix"in e?e.pubkey_prefix:String(e.channel_idx);return this._getUnreadCount(t)>0});break;case"dms":if(this._filteredConversations=this.conversations.filter(e=>"pubkey_prefix"in e),null!==this._typeFilter){const e=this._typeFilter,t=this._filteredConversations.filter(t=>{var i;return $d[e].includes(null!==(i=t.type)&&void 0!==i?i:0)});t.length>0?this._filteredConversations=t:this._typeFilter=null}break;case"channels":this._filteredConversations=this.conversations.filter(e=>!("pubkey_prefix"in e))}e=[...this._filteredConversations],this._chatOrder.value===fc&&this.unread&&e.sort((e,t)=>{const i=!("pubkey_prefix"in e);if(i!==!("pubkey_prefix"in t))return i?-1:1;const o=this.unread.lastActivity(this._convId(e),this.nodePrefix);return this.unread.lastActivity(this._convId(t),this.nodePrefix)-o}),this._filteredConversations=e}};Yc.styles=ll(M||(M=tl`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      width: 280px;
      border-right: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      flex-shrink: 0;
    }

    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 12px 0;
    }

    /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
       and Chrome 84). */
    .sidebar-header > * + * { margin-left: 8px; }

    .sidebar-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      flex: 1;
    }

    .compose-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      transition: all 0.15s;
      flex-shrink: 0;
    }

    .compose-btn:hover {
      background: rgba(0, 0, 0, 0.05);
      color: var(--primary-text-color);
    }

    .filter-bar {
      display: flex;
      padding: 12px 12px 8px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .type-bar { flex-wrap: wrap; }

    .filter-bar > * + * { margin-left: 4px; }

    .filter-btn {
      flex: 1;
      padding: 6px 4px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 16px;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      white-space: nowrap;
    }

    .filter-btn:hover {
      background: rgba(0, 0, 0, 0.03);
      color: var(--primary-text-color);
    }

    .filter-btn.active {
      background: rgba(var(--rgb-primary-color), 0.15);
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .type-bar .filter-btn.client { border-left: 2px solid var(--client-color) }
    .type-bar .filter-btn.repeater { border-left: 2px solid var(--repeater-color) }
    .type-bar .filter-btn.room_server { border-left: 2px solid var(--room-server-color) }
    .type-bar .filter-btn.sensor { border-left: 2px solid var(--sensor-color) }

    .type-bar .filter-btn.active { border-left-width: 1px; }

    .type-bar .filter-btn.active.client {
      background: var(--client-color-bg);
      color: var(--client-color);
      border-color: var(--client-color);
    }
    .type-bar .filter-btn.active.repeater {
      background: var(--repeater-color-bg);
      color: var(--repeater-color);
      border-color: var(--repeater-color);
    }
    .type-bar .filter-btn.active.room_server {
      background: var(--room-server-color-bg);
      color: var(--room-server-color);
      border-color: var(--room-server-color);
    }
    .type-bar .filter-btn.active.sensor {
      background: var(--sensor-color-bg);
      color: var(--sensor-color);
      border-color: var(--sensor-color);
    }

    .conversation-list {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding-bottom: var(--mc-bottom-clearance, 0px);
    }

    .conversation-list::-webkit-scrollbar {
      width: 6px;
    }

    .conversation-list::-webkit-scrollbar-track {
      background: transparent;
    }

    .conversation-list::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
      border-radius: 3px;
    }

    .conversation-item > * + * { margin-left: 12px; }

    .conversation-item {
      display: flex;
      align-items: center;
      padding: 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
      transition: background 0.15s;
      outline: none;
    }

    .conversation-item:hover,
    .conversation-item:focus-visible {
      background: rgba(0, 0, 0, 0.02);
    }

    .conversation-item:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -2px;
    }

    .conversation-item.active {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      border-left: 3px solid var(--primary-color, #03a9f4);
    }

    /* Default styling for channels */
    .conversation-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: rgba(var(--rgb-primary-color), 0.15);
      color: var(--primary-color);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }

    .conversation-avatar.client {
      background: var(--client-color-bg);
      color: var(--client-color);
    }
    .conversation-avatar.repeater {
      background: var(--repeater-color-bg);
      color: var(--repeater-color);
    }
    .conversation-avatar.room_server {
      background: var(--room-server-color-bg);
      color: var(--room-server-color);
    }
    .conversation-avatar.sensor {
      background: var(--sensor-color-bg);
      color: var(--sensor-color);
    }

    .conversation-info {
      flex: 1;
      overflow: hidden;
    }

    .conversation-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .conversation-detail {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .chevron {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      font-size: 18px;
      line-height: 1;
      opacity: 0.5;
    }

    .unread-badge {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 600;
      flex-shrink: 0;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--secondary-text-color, #727272);
      text-align: center;
      padding: 24px;
    }

    .empty-icon {
      font-size: 32px;
      margin-bottom: 8px;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 13px;
    }
  `)),il([rc({type:Array})],Yc.prototype,"conversations",void 0),il([rc({type:String})],Yc.prototype,"activeId",void 0),il([rc({attribute:!1})],Yc.prototype,"unread",void 0),il([rc({type:Object})],Yc.prototype,"unreadCounts",void 0),il([rc({type:String})],Yc.prototype,"nodePrefix",void 0),il([sc()],Yc.prototype,"_activeFilter",void 0),il([sc()],Yc.prototype,"_typeFilter",void 0),il([sc()],Yc.prototype,"_filteredConversations",void 0),Yc=il([tc("meshcore-conversation-list")],Yc);const Qc=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(","),Jc=[];let Zc=!1;function eh(){Zc||(Zc=!0,document.addEventListener("keydown",th,!0))}function th(e){0!==Jc.length&&Jc[Jc.length-1]._handleKeyDown(e)}class ih{constructor(e,t){this.host=e,this.opts=t,this._wasOpen=!1,this._previousActive=null,this._inStack=!1,this.host.addController(this),eh()}hostConnected(){eh()}hostDisconnected(){this._inStack&&this._popStack(),this._previousActive=null,this._wasOpen=!1}hostUpdated(){const e=this.opts.isOpen();if(e&&!this._wasOpen)this._previousActive=this._currentDocumentActive(),this._pushStack(),this._focusFirstSoon();else if(!e&&this._wasOpen){this._popStack();const e=this._previousActive;if(this._previousActive=null,e&&e.isConnected&&"function"==typeof e.focus)try{e.focus()}catch(e){}}this._wasOpen=e}_pushStack(){this._inStack||(Jc.push(this),this._inStack=!0)}_popStack(){const e=Jc.indexOf(this);e>=0&&Jc.splice(e,1),this._inStack=!1}_getFocusables(){var e,t,i;const o=null!==(e=null===(t=(i=this.opts).getScope)||void 0===t?void 0:t.call(i))&&void 0!==e?e:this.host.shadowRoot;return o?Array.from(o.querySelectorAll(Qc)).filter(e=>!(e.hasAttribute("aria-hidden")||e.hidden||null===e.offsetParent&&0===e.getClientRects().length)):[]}_focusFirstSoon(){queueMicrotask(()=>{var e,t,i;if(!this.opts.isOpen())return;const o=null!==(e=null===(t=(i=this.opts).getScope)||void 0===t?void 0:t.call(i))&&void 0!==e?e:this.host.shadowRoot;if(o&&this._scopeContainsFocus(o))return;const r=this._getFocusables();if(0!==r.length)try{r[0].focus()}catch(e){}})}_scopeContainsFocus(e){let t=document.activeElement;for(;t;){if(t===e)return!0;if(e.host===t)return!0;if("contains"in e&&e.contains(t))return!0;const i=t.shadowRoot;if(!i||!i.activeElement)break;t=i.activeElement}return!1}_currentDocumentActive(){let e=document.activeElement;for(;e&&e.shadowRoot&&e.shadowRoot.activeElement;)e=e.shadowRoot.activeElement;return e}_handleKeyDown(e){var t,i,o;if(!this.opts.isOpen())return;if("Escape"===e.key)return e.preventDefault(),e.stopPropagation(),void this.opts.onEscape();if("Tab"!==e.key)return;const r=this._getFocusables();if(0===r.length)return;const s=null!==(t=null===(i=(o=this.opts).getScope)||void 0===i?void 0:i.call(o))&&void 0!==t?t:this.host.shadowRoot,a=s?this._findFocusedInScope(s):null,n=a?r.indexOf(a):-1;let l;l=e.shiftKey?n<=0?r.length-1:n-1:-1===n||n>=r.length-1?0:n+1,e.preventDefault(),e.stopPropagation();try{r[l].focus()}catch(e){}}_findFocusedInScope(e){let t=document.activeElement;for(;t;){if(e===t||"contains"in e&&e.contains(t)){if(t.shadowRoot&&t.shadowRoot.activeElement){t=t.shadowRoot.activeElement;continue}return t}if(e.host===t){t=e.activeElement;continue}const i=t.shadowRoot;if(!i||!i.activeElement)break;t=i.activeElement}return null}}function oh(e,t){new ih(e,t)}let rh=class extends hd{constructor(){super(),this.open=!1,this.narrow=!1,this.editMode=!1,this.initialChannelIdx=0,this.initialChannelName="",this.initialScope="",this.initialKey="",this.availableIndices=[],this._channelIdx=0,this._channelName="",this._customKey="",this._autoKey=!0,this._scope="",this._availableScopes=null,this._globalAllowed=!1,this._saving=!1,this._error=null,this._initialized=!1,oh(this,{isOpen:()=>this.open,onEscape:()=>this._onCancel()})}willUpdate(e){if(e.has("open")&&this.open&&!this._initialized){if(this.editMode){this._channelIdx=this.initialChannelIdx,this._channelName=this.initialChannelName,this._scope=this.initialScope;const e=Sd(this.initialChannelName).slice(0,32);this.initialKey&&this.initialKey.toLowerCase()!==e?(this._autoKey=!1,this._customKey=this.initialKey.toLowerCase()):(this._autoKey=!0,this._customKey="")}else this._channelIdx=this.availableIndices.length>0?this.availableIndices[0]:0;this._initialized=!0,this._loadScopes()}e.has("open")&&!this.open&&(this._initialized=!1)}async _loadScopes(){if(this._availableScopes=null,!this.hass)return this._availableScopes=[],void(this._globalAllowed=!1);const e=await async function(e,t){try{const i={type:"meshcore_chat/get_flood_scopes"};t&&(i.entry_id=t);const o=await e.callWS(i);return{scopes:o.scopes||[],global:!!o.global}}catch(e){return{scopes:[],global:!1}}}(this.hass,this.entryId);this._availableScopes=e.scopes,this._globalAllowed=e.global}render(){if(!this.open)return;const e=this._customKey.length,t=32===e||0===e||this._autoKey;return jl(A||(A=tl`
      <div
        class="dialog-overlay"
        @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${0}>
          <div class="dialog-header">
            <div class="dialog-header-title">${0}</div>
          </div>
          <div class="dialog-body">
            ${0}

            <!-- Channel Index -->
            <div class="form-group">
              <label class="form-label required">Channel Index</label>
              ${0}
              <div class="form-description">${0}</div>
            </div>

            <!-- Channel Name -->
            <div class="form-group">
              <label class="form-label required">Channel Name</label>
              <input
                type="text"
                class="form-input"
                placeholder="e.g., general, alerts"
                .value=${0}
                @input=${0}
              />
              <div class="form-description">Friendly name for the channel</div>
            </div>

            <!-- Region Scope -->
            <div class="form-group">
              <label class="form-label">Region scope</label>
              ${0}
            </div>

            <!-- Auto Key Toggle -->
            <div class="form-group">
              <label class="form-toggle">
                <input
                  type="checkbox"
                  ?checked=${0}
                  @change=${0}
                />
                <span class="form-toggle-label">Auto-generate key from name</span>
              </label>
              <div class="form-description">
                Auto-key generates SHA256 hash of the channel name
              </div>
            </div>

            <!-- Custom Key (if not auto) -->
            ${0}
          </div>
          <div class="dialog-footer">
            <button
              class="dialog-button"
              ?disabled=${0}
              @click=${0}>
              Cancel
            </button>
            <button
              class="dialog-button primary"
              ?disabled=${0}
              @click=${0}>
              ${0}
            </button>
          </div>
        </div>
      </div>
    `),this._onOverlayClick,this.editMode?"Edit channel":"Add channel",this.editMode?"Edit Channel":"Add Channel",this._error?jl(I||(I=tl`<div style="padding: 12px; background: rgba(219, 68, 55, 0.1); border-radius: 6px; color: var(--error-color, #db4437); font-size: 13px; margin-bottom: 16px;">
                  ${0}
                </div>`),this._error):"",this.editMode?jl(T||(T=tl`
                    <select class="form-select" disabled>
                      <option value=${0} selected>${0}</option>
                    </select>`),this._channelIdx,this._channelIdx):jl(O||(O=tl`
                    <select
                      class="form-select"
                      @change=${0}>
                      ${0}
                    </select>`),e=>{this._channelIdx=parseInt(e.target.value,10)},this.availableIndices.map(e=>jl(R||(R=tl`
                        <option value=${0} ?selected=${0}>${0}</option>
                      `),e,e===this._channelIdx,e))),this.editMode?"Channel index cannot be changed":"Select an available channel slot",this._channelName,e=>{this._channelName=e.target.value},this._renderScopeField(),this._autoKey,e=>{this._autoKey=e.target.checked},this._autoKey?"":jl(F||(F=tl`
                  <div class="form-group">
                    <label class="form-label required">Custom Key</label>
                    <input
                      type="text"
                      class="form-input hex-input"
                      placeholder="32 hex characters (a-f, 0-9)"
                      .value=${0}
                      @input=${0}
                    />
                    <div class="hex-counter">${0} / 32 hex characters</div>
                    <div class="form-description">
                      ${0}
                    </div>
                  </div>
                `),this._customKey,e=>{const t=e.target.value.toLowerCase().replace(/[^a-f0-9]/g,"");this._customKey=t.slice(0,32)},this._customKey.length,t?"Valid hex key (16 bytes / 128-bit AES)":`Invalid: expected 32 characters, got ${e}`),this._saving,this._onCancel,!this._channelName||this._saving||!this._autoKey&&!t||!this.editMode&&0===this.availableIndices.length,this._onSave,this._saving?"Saving...":"Save")}_renderScopeField(){const e=this._availableScopes;if(null===e)return jl(z||(z=tl`
        <select class="form-select scope-select" disabled>
          <option selected>Loading…</option>
        </select>
      `));const t=this._globalAllowed?"*":"",i=!this._scope||"*"===this._scope,o=!!this._scope&&"*"!==this._scope&&!e.includes(this._scope);return 0!==e.length||o||this._globalAllowed?jl(E||(E=tl`
      <select
        class="form-select scope-select"
        @change=${0}>
        <option value=${0} ?selected=${0}>All regions (global flood)</option>
        ${0}
        ${0}
      </select>
      <div class="form-description">
        Send this channel's messages only through repeaters configured
        for the selected region. "All regions" floods the whole mesh.
      </div>
    `),e=>{this._scope=e.target.value},t,i,o?jl(N||(N=tl`<option value=${0} selected>${0} (not in allowlist)</option>`),this._scope,this._scope):"",e.map(e=>jl(L||(L=tl`
            <option value=${0} ?selected=${0}>${0}</option>
          `),e,e===this._scope,e))):jl(D||(D=tl`
        <select class="form-select scope-select" disabled>
          <option selected>All regions (global flood)</option>
        </select>
        <div class="form-description scope-empty-hint">
          No region scopes are configured yet. Add scope names in the
          <a
            href="/config/integrations/integration/meshcore"
            target="_blank"
            rel="noopener">MeshCore integration</a>
          first (Configure → Global Settings → Flood Scope Allowlist),
          then reopen this dialog. Region names are agreed within your
          local mesh community — check your community's reference, or
          scan for nearby regions from the MeshCore mobile app.
        </div>
      `))}async _onSave(){if(this.hass&&this._channelName){this._saving=!0,this._error=null;try{(await async function(e,t,i,o,r,s){try{const a={type:"meshcore_chat/set_channel",channel_idx:t,name:i};return o&&(a.key=o),r&&(a.entry_id=r),void 0!==s&&(a.scope=s),await e.callWS(a)}catch(e){return{success:!1}}}(this.hass,this._channelIdx,this._channelName,this._autoKey?void 0:this._customKey,this.entryId,this._scope)).success?(this.dispatchEvent(new CustomEvent("channel-saved",{detail:{channelIdx:this._channelIdx,name:this._channelName,scope:this._scope},bubbles:!0})),this._reset()):this._error="Failed to save channel"}catch(e){this._error=`Error: ${String(e)}`}finally{this._saving=!1}}}_onCancel(){this._reset(),this.dispatchEvent(new CustomEvent("close",{bubbles:!0}))}_onOverlayClick(e){e.target===e.currentTarget&&this._onCancel()}_reset(){this._channelIdx=0,this._channelName="",this._customKey="",this._autoKey=!0,this._scope="",this._availableScopes=null,this._globalAllowed=!1,this._error=null}};rh.styles=[ac,ll(P||(P=tl`
      :host {
        display: block;
      }

      .dialog {
        max-width: 500px;
      }

      .hex-input {
        font-family: monospace;
        letter-spacing: 1px;
      }

      .hex-counter {
        font-size: 11px;
        color: var(--secondary-text-color);
        margin-top: 4px;
      }
    `))],il([rc({type:Boolean})],rh.prototype,"open",void 0),il([rc({type:Object})],rh.prototype,"hass",void 0),il([rc({type:String})],rh.prototype,"entryId",void 0),il([rc({type:Boolean})],rh.prototype,"narrow",void 0),il([rc({type:Boolean})],rh.prototype,"editMode",void 0),il([rc({type:Number})],rh.prototype,"initialChannelIdx",void 0),il([rc({type:String})],rh.prototype,"initialChannelName",void 0),il([rc({type:String})],rh.prototype,"initialScope",void 0),il([rc({type:String})],rh.prototype,"initialKey",void 0),il([rc({type:Array})],rh.prototype,"availableIndices",void 0),il([sc()],rh.prototype,"_channelIdx",void 0),il([sc()],rh.prototype,"_channelName",void 0),il([sc()],rh.prototype,"_customKey",void 0),il([sc()],rh.prototype,"_autoKey",void 0),il([sc()],rh.prototype,"_scope",void 0),il([sc()],rh.prototype,"_availableScopes",void 0),il([sc()],rh.prototype,"_globalAllowed",void 0),il([sc()],rh.prototype,"_saving",void 0),il([sc()],rh.prototype,"_error",void 0),rh=il([tc("meshcore-channel-dialog")],rh);let sh=class extends hd{willUpdate(){this._tabInitialized||(this._tabInitialized=!0,this.initialTab&&(this._activeTab=this.initialTab))}constructor(){super(),this.narrow=!1,this._tabInitialized=!1,this._activeTab="contacts",this._contacts=[],this._channels=[],this._searchQuery="",this._categoryFilter="all",this._typeFilter=null,this._loading=!1,this._actionInProgress=null,this._confirmingRemoveContact=null,this._confirmingRemoveChannel=null,this._channelDialogOpen=!1,this._editingChannel=null,this._maxChannels=4,this._typeTotals={all:{total:0,byType:{}},added:{total:0,byType:{}},discovered:{total:0,byType:{}}},oh(this,{isOpen:()=>!0,onEscape:()=>this._close()})}connectedCallback(){super.connectedCallback(),this._loadData()}render(){var e,t,i,o,r,s,a,n;return jl(H||(H=tl`
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Manage contacts and channels"
        @click=${0}>
        <div class="dialog-header">
          <span class="dialog-title">Manage</span>
          <button class="close-btn" aria-label="Close" @click=${0}>✕</button>
        </div>

        <div class="tab-bar">
          <button
            class=${0}
            @click=${0}>
            Contacts
          </button>
          <button
            class=${0}
            @click=${0}>
            Channels
          </button>
        </div>

        ${0}

        <div class="list-area">
          ${0}
        </div>
      </div>

      ${0}
    `),e=>e.stopPropagation(),this._close,"contacts"===this._activeTab?"active":"",()=>this._switchTab("contacts"),"channels"===this._activeTab?"active":"",()=>this._switchTab("channels"),"contacts"===this._activeTab?jl(q||(q=tl`
              <div class="filter-bar">
                <span class="filter-bar-label">Show</span>
                <div class="filter-bar-group">
                  ${0}
                </div>
              </div>
              <div class="filter-bar">
                <span class="filter-bar-label">Type</span>
                <div class="filter-bar-group">
                ${0}
                </div>
              </div>
              <div class="search-bar">
                <input
                  type="text"
                  aria-label="Search contacts"
                  placeholder="Search contacts..."
                  .value=${0}
                  @input=${0}
                />
              </div>
            `),["all","added","discovered"].map(e=>jl(B||(B=tl`
                      <button
                        class="filter-chip ${0}"
                        @click=${0}
                      >
                        ${0}
                        <span class='count'> (${0}) </span>
                      </button>
                    `),this._categoryFilter===e?"active":"",()=>{var t;this._categoryFilter=e,null===this._typeFilter||null!==(t=this._typeTotals[e].byType[this._typeFilter])&&void 0!==t&&t||(this._typeFilter=null)},"all"===e?"All":"added"===e?"Added":"Discovered",this._typeTotals[e].total)),Object.keys($d).filter(e=>{var t;return(null!==(t=this._typeTotals[this._categoryFilter].byType[e])&&void 0!==t?t:0)>0}).map(e=>jl(V||(V=tl`
                      <button
                        class="filter-chip ${0} ${0}"
                        @click=${0}
                      >
                        ${0}s
                        <span class='count'>
                            (${0})
                        </span>
                      </button>
                    `),e,this._typeFilter===e?"active":"",()=>{this._typeFilter=this._typeFilter===e?null:e},e.replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase()),this._typeTotals[this._categoryFilter].byType[e])),this._searchQuery,e=>{this._searchQuery=e.target.value}):"",this._loading?jl(K||(K=tl`<div class="loading-state">
                <div class="loading-spinner"></div>
                Loading...
              </div>`)):"contacts"===this._activeTab?this._renderContacts():this._renderChannels(),this._channelDialogOpen?jl(U||(U=tl`
            <meshcore-channel-dialog
              .open=${0}
              .hass=${0}
              .entryId=${0}
              .narrow=${0}
              .editMode=${0}
              .initialChannelIdx=${0}
              .initialChannelName=${0}
              .initialScope=${0}
              .initialKey=${0}
              .availableIndices=${0}
              @channel-saved=${0}
              @close=${0}
            ></meshcore-channel-dialog>
          `),!0,this.hass,this.entryId,this.narrow,!!this._editingChannel,null!==(e=null===(t=this._editingChannel)||void 0===t?void 0:t.channel_idx)&&void 0!==e?e:0,null!==(i=null===(o=this._editingChannel)||void 0===o?void 0:o.name)&&void 0!==i?i:"",null!==(r=null===(s=this._editingChannel)||void 0===s?void 0:s.scope)&&void 0!==r?r:"",null!==(a=null===(n=this._editingChannel)||void 0===n||null===(n=n.settings)||void 0===n?void 0:n.channel_secret)&&void 0!==a?a:"",this._getAvailableIndices(),this._onChannelSaved,()=>{this._channelDialogOpen=!1,this._editingChannel=null}):"")}_renderContacts(){const e=this._filterContacts();if(0===e.length){const e=!!this._searchQuery||"all"!==this._categoryFilter||null!==this._typeFilter;return jl(j||(j=tl`
        <div class="empty-state">
          <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg></div>
          <div class="empty-text">
            ${0}
          </div>
        </div>
      `),e?"No contacts match":"No contacts discovered")}const t=[...e].sort((e,t)=>e.added_to_node!==t.added_to_node?e.added_to_node?-1:1:e.adv_name.localeCompare(t.adv_name));return t.map(e=>this._renderContactItem(e))}_renderContactItem(e){const t=e.pubkey_prefix.substring(0,2).toUpperCase(),i=e.added_to_node,o=kd[e.type],r=this._confirmingRemoveContact===e.public_key,s=this._actionInProgress===e.public_key;return jl(G||(G=tl`
      <div class="contact-item">
        <div class="contact-avatar ${0}">${0}</div>
        <div class="contact-info">
          <div class="contact-name">${0}</div>
          <div class="contact-meta">
            <span class="contact-prefix">${0}</span>
            <span class="badge ${0}">
              ${0}
            </span>
          </div>
        </div>
        ${0}
      </div>
    `),o,t,e.adv_name||"Unknown",e.pubkey_prefix,i?"added":"discovered",i?jl(W||(W=tl`<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" style="vertical-align: -1px; margin-right: 2px;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>Added`)):"Discovered",r?jl(X||(X=tl`
              <div class="confirm-inline">
                <span class="confirm-text">Remove?</span>
                <button class="confirm-btn yes" @click=${0}>Yes</button>
                <button class="confirm-btn no" @click=${0}>No</button>
              </div>
            `),()=>this._doRemoveContact(e),()=>{this._confirmingRemoveContact=null}):i?jl(Y||(Y=tl`
                <button
                  class="action-btn remove"
                  ?disabled=${0}
                  @click=${0}>
                  ${0}
                </button>
              `),s,()=>{this._confirmingRemoveContact=e.public_key},s?"...":"Remove"):jl(Q||(Q=tl`
                <button
                  class="action-btn add"
                  ?disabled=${0}
                  @click=${0}>
                  ${0}
                </button>
              `),s,()=>this._doAddContact(e),s?"...":jl(J||(J=tl`<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style="vertical-align: -1px; margin-right: 4px;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>Add`))))}_renderChannels(){if(0===this._channels.length)return jl(Z||(Z=tl`
        <div class="empty-state">
          <div class="empty-icon">#</div>
          <div class="empty-text">No channels configured</div>
        </div>
        <button class="add-channel-btn" @click=${0}>
          + Add Channel
        </button>
      `),this._openAddChannel);const e=this._confirmingRemoveChannel;return jl(ee||(ee=tl`
      ${0}
      <button class="add-channel-btn" @click=${0}>
        + Add Channel
      </button>
    `),this._channels.map(t=>{const i=e===t.channel_idx,o=this._actionInProgress===`ch-${t.channel_idx}`;return jl(te||(te=tl`
          <div class="channel-item">
            <div class="channel-icon">#</div>
            <div class="channel-info">
              <div class="channel-name">${0}</div>
              <div class="channel-idx">Index ${0}${0}</div>
            </div>
            ${0}
          </div>
        `),t.name,t.channel_idx,t.scope?jl(ie||(ie=tl` · scope: ${0}`),t.scope):"",i?jl(oe||(oe=tl`
                  <div class="confirm-inline">
                    <span class="confirm-text">Remove?</span>
                    <button class="confirm-btn yes" @click=${0}>Yes</button>
                    <button class="confirm-btn no" @click=${0}>No</button>
                  </div>
                `),()=>this._doRemoveChannel(t),()=>{this._confirmingRemoveChannel=null}):jl(re||(re=tl`
                  <div class="channel-actions">
                    <button
                      class="action-btn"
                      ?disabled=${0}
                      @click=${0}>
                      Edit
                    </button>
                    <button
                      class="action-btn remove"
                      ?disabled=${0}
                      @click=${0}>
                      ${0}
                    </button>
                  </div>
                `),o,()=>this._openEditChannel(t),o,()=>{this._confirmingRemoveChannel=t.channel_idx},o?"...":"Remove"))}),this._openAddChannel)}async _loadData(){if(this.hass){this._loading=!0;try{const[e,t]=await Promise.all([Vd(this.hass,this.entryId),Kd(this.hass,this.entryId)]);this._setContacts(e),this._channels=t;try{const e=await Ud(this.hass,this.entryId);null!=e&&e.max_channels&&(this._maxChannels=e.max_channels)}catch(e){}}finally{this._loading=!1}}}_switchTab(e){this._activeTab=e,this._searchQuery="",this._categoryFilter="all",this._typeFilter=null,this._confirmingRemoveContact=null,this._confirmingRemoveChannel=null}_filterContacts(){let e=this._contacts;if("added"===this._categoryFilter?e=e.filter(e=>e.added_to_node):"discovered"===this._categoryFilter&&(e=e.filter(e=>!e.added_to_node)),null!==this._typeFilter){const t=this._typeFilter;e=e.filter(e=>{var i;return $d[t].includes(null!==(i=e.type)&&void 0!==i?i:0)})}if(this._searchQuery){const t=this._searchQuery.toLowerCase();e=e.filter(e=>(e.adv_name||"").toLowerCase().includes(t)||(e.pubkey_prefix||"").toLowerCase().includes(t))}return e}async _doAddContact(e){if(this.hass){this._actionInProgress=e.public_key;try{if((await Qd(this.hass,e.public_key,e.adv_name,this.entryId)).success){const e=await Vd(this.hass,this.entryId);this._setContacts(e),this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0}))}}finally{this._actionInProgress=null}}}async _doRemoveContact(e){if(this.hass){this._confirmingRemoveContact=null,this._actionInProgress=e.public_key;try{if((await Jd(this.hass,e.public_key,this.entryId)).success){const e=await Vd(this.hass,this.entryId);this._setContacts(e),this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0}))}}finally{this._actionInProgress=null}}}_setContacts(e){var t;this._contacts=e;const i={all:{total:0,byType:{}},added:{total:0,byType:{}},discovered:{total:0,byType:{}}};for(const t of e){var o,r,s,a;const e=null!==(o=t.type)&&void 0!==o?o:0,n=null!==(r=kd[e])&&void 0!==r?r:null,l=t.added_to_node?i.added:i.discovered;i.all.total+=1,l.total+=1,null!==n&&(i.all.byType[n]=(null!==(s=i.all.byType[n])&&void 0!==s?s:0)+1,l.byType[n]=(null!==(a=l.byType[n])&&void 0!==a?a:0)+1)}this._typeTotals=i,null===this._typeFilter||null!==(t=this._typeTotals[this._categoryFilter].byType[this._typeFilter])&&void 0!==t&&t||(this._typeFilter=null)}_openAddChannel(){this._editingChannel=null,this._channelDialogOpen=!0}_openEditChannel(e){this._editingChannel=e,this._channelDialogOpen=!0}_getAvailableIndices(){const e=new Set(this._channels.map(e=>e.channel_idx)),t=[];for(let i=0;i<this._maxChannels;i++)e.has(i)||t.push(i);return t}async _doRemoveChannel(e){if(this.hass){this._confirmingRemoveChannel=null,this._actionInProgress=`ch-${e.channel_idx}`;try{if((await async function(e,t,i){try{const o={type:"meshcore_chat/remove_channel",channel_idx:t};return i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{success:!1}}}(this.hass,e.channel_idx,this.entryId)).success){const e=await Kd(this.hass,this.entryId);this._channels=e,this.dispatchEvent(new CustomEvent("channels-changed",{bubbles:!0,composed:!0}))}}finally{this._actionInProgress=null}}}async _onChannelSaved(){if(this._channelDialogOpen=!1,this._editingChannel=null,this.hass){const e=await Kd(this.hass,this.entryId);this._channels=e,this.dispatchEvent(new CustomEvent("channels-changed",{bubbles:!0,composed:!0}))}}_close(){this.dispatchEvent(new CustomEvent("manage-closed",{bubbles:!0,composed:!0}))}};sh.styles=ll(se||(se=tl`
    :host {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.5);
      z-index: 1000;
      padding: 16px;
    }

    .dialog {
      display: flex;
      flex-direction: column;
      max-width: 500px;
      width: 100%;
      max-height: 80vh;
      border-radius: 12px;
      background: var(--card-background-color, #fff);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      animation: slideUp 0.2s ease-out;
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .dialog-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    .dialog-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .close-btn {
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: all 0.15s;
    }

    .close-btn:hover {
      color: var(--primary-text-color);
      background: rgba(0, 0, 0, 0.05);
    }

    /* Tab bar */
    .tab-bar {
      display: flex;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    .tab-bar button {
      flex: 1;
      padding: 12px 16px;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      border-bottom: 3px solid transparent;
    }

    .tab-bar button:hover {
      color: var(--primary-text-color);
      background: rgba(0, 0, 0, 0.02);
    }

    .tab-bar button.active {
      color: var(--primary-color, #03a9f4);
      border-bottom-color: var(--primary-color, #03a9f4);
    }

    /* Filter chips (Contacts tab) */
    /* Item spacing in this file uses margins, not flex gap (ignored before
       Safari 14.1 and Chrome 84). In a wrapping row each item carries the
       space on its left and top, and the row's own padding (or margin) is
       reduced by the same amount, so every line starts where it did. */
    .filter-bar {
      display: flex;
      padding: 2px 16px 6px 8px;
      flex-wrap: wrap;
      flex-shrink: 0;
      align-items: center;
    }

    .filter-bar > * { margin: 8px 0 0 8px; }

    .filter-bar-label {
      font-size: 11px;
      font-weight: 600;
      color: var(--secondary-text-color, #727272);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      flex-shrink: 0;
    }

    .filter-bar-group {
      display: flex;
      flex-wrap: wrap;
    }

    /* The group's 8px from the bar is split: 4px on the group, 4px on each
       chip, which is also the 4px between chips. */
    .filter-bar > .filter-bar-group { margin: 4px 0 0 4px; }
    .filter-bar-group > * { margin: 4px 0 0 4px; }

    .filter-chip {
      padding: 4px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
    }

    .filter-chip.client { border-left: 2px solid var(--client-color); }
    .filter-chip.repeater { border-left: 2px solid var(--repeater-color); }
    .filter-chip.room_server { border-left: 2px solid var(--room-server-color); }
    .filter-chip.sensor { border-left: 2px solid var(--sensor-color); }

    .filter-chip:hover {
      color: var(--primary-text-color, #fff);
    }

    .filter-chip.active {
      border-left-width: 1px;
      background: rgba(var(--rgb-primary-color), 0.15);
      color: var(--primary-color);
      border-color: rgba(var(--rgb-primary-color), 0.5);
    }

    .filter-chip.active.client {
      background: var(--client-color-bg);
      color: var(--client-color);
      border-color: var(--client-color);
    }
    .filter-chip.active.repeater {
      background: var(--repeater-color-bg);
      color: var(--repeater-color);
      border-color: var(--repeater-color);
    }
    .filter-chip.active.room_server {
      background: var(--room-server-color-bg);
      color: var(--room-server-color);
      border-color: var(--room-server-color);
    }
    .filter-chip.active.sensor {
      background: var(--sensor-color-bg);
      color: var(--sensor-color);
      border-color: var(--sensor-color);
    }

    .filter-chip .count {
      margin-left: 4px;
      opacity: 0.8;
      font-size: 11px;
    }

    /* Search */
    .search-bar {
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    .search-bar input {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 20px;
      background: var(--primary-background-color, #fafafa);
      color: var(--primary-text-color);
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-bar input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .search-bar input::placeholder {
      color: var(--secondary-text-color, #727272);
    }

    /* List area */
    .list-area {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .list-area::-webkit-scrollbar {
      width: 6px;
    }

    .list-area::-webkit-scrollbar-track {
      background: transparent;
    }

    .list-area::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb-color, #c1c1c1);
      border-radius: 3px;
    }

    /* Contact items */
    .contact-item > * + * { margin-left: 12px; }

    .contact-item {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s;
    }

    .contact-item:hover {
      background: rgba(0, 0, 0, 0.02);
    }

    .contact-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--primary-color, #03a9f4);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      flex-shrink: 0;
    }

    .contact-avatar.client { background: var(--client-color-bg); color: var(--client-color); }
    .contact-avatar.repeater { background: var(--repeater-color-bg); color: var(--repeater-color); }
    .contact-avatar.room_server { background: var(--room-server-color-bg); color: var(--room-server-color); }
    .contact-avatar.sensor { background: var(--sensor-color-bg); color: var(--sensor-color); }

    .contact-info {
      flex: 1;
      overflow: hidden;
    }

    .contact-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .contact-meta {
      display: flex;
      align-items: center;
      margin-top: 2px;
    }

    .contact-meta > * + * { margin-left: 8px; }

    .contact-prefix {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      font-family: monospace;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .badge {
      font-size: 10px;
      font-weight: 600;
      padding: 2px 6px;
      border-radius: 4px;
      white-space: nowrap;
    }

    .badge.added {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
      color: var(--primary-color, #03a9f4);
    }

    .badge.discovered {
      background: rgba(0, 0, 0, 0.06);
      color: var(--secondary-text-color, #727272);
    }

    /* Action buttons */
    .action-btn {
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .action-btn:hover {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .action-btn.add {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .action-btn.add:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
    }

    .action-btn.remove {
      border-color: var(--error-color, #db4437);
      color: var(--error-color, #db4437);
    }

    .action-btn.remove:hover {
      background: var(--error-color, #db4437);
      color: #fff;
    }

    .action-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    /* Confirm inline */
    .confirm-inline {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .confirm-inline > * + * { margin-left: 6px; }

    .confirm-inline .confirm-text {
      font-size: 12px;
      color: var(--error-color, #db4437);
      font-weight: 500;
    }

    .confirm-inline .confirm-btn {
      padding: 4px 10px;
      border: none;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .confirm-inline .confirm-btn.yes {
      background: var(--error-color, #db4437);
      color: #fff;
    }

    .confirm-inline .confirm-btn.no {
      background: var(--divider-color, #e0e0e0);
      color: var(--primary-text-color);
    }

    /* Channel items */
    .channel-item > * + * { margin-left: 12px; }

    .channel-item {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      transition: background 0.15s;
    }

    .channel-item:hover {
      background: rgba(0, 0, 0, 0.02);
    }

    .channel-icon {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
      color: var(--primary-color, #03a9f4);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 16px;
      flex-shrink: 0;
    }

    .channel-info {
      flex: 1;
      overflow: hidden;
    }

    .channel-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .channel-idx {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      font-family: monospace;
    }

    .channel-actions {
      display: flex;
      flex-shrink: 0;
    }

    .channel-actions > * + * { margin-left: 6px; }

    /* Add channel button at bottom */
    .add-channel-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 12px 16px;
      padding: 10px 16px;
      border: 2px dashed var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
    }

    .add-channel-btn:hover {
      border-color: var(--primary-color, #03a9f4);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.05);
    }

    /* Empty state */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 48px 24px;
      color: var(--secondary-text-color, #727272);
      text-align: center;
    }

    .empty-icon {
      font-size: 32px;
      margin-bottom: 8px;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 13px;
    }

    /* Loading */
    .loading-state {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 32px;
      color: var(--secondary-text-color);
      font-size: 13px;
    }

    /* The spinner is followed by a text label. */
    .loading-state > .loading-spinner { margin-right: 8px; }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid var(--divider-color, #e0e0e0);
      border-top-color: var(--primary-color, #03a9f4);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `)),il([rc({type:Object})],sh.prototype,"hass",void 0),il([rc({type:String})],sh.prototype,"entryId",void 0),il([rc({type:Boolean})],sh.prototype,"narrow",void 0),il([rc({type:String})],sh.prototype,"initialTab",void 0),il([sc()],sh.prototype,"_activeTab",void 0),il([sc()],sh.prototype,"_contacts",void 0),il([sc()],sh.prototype,"_channels",void 0),il([sc()],sh.prototype,"_searchQuery",void 0),il([sc()],sh.prototype,"_categoryFilter",void 0),il([sc()],sh.prototype,"_typeFilter",void 0),il([sc()],sh.prototype,"_loading",void 0),il([sc()],sh.prototype,"_actionInProgress",void 0),il([sc()],sh.prototype,"_confirmingRemoveContact",void 0),il([sc()],sh.prototype,"_confirmingRemoveChannel",void 0),il([sc()],sh.prototype,"_channelDialogOpen",void 0),il([sc()],sh.prototype,"_editingChannel",void 0),il([sc()],sh.prototype,"_maxChannels",void 0),il([sc()],sh.prototype,"_typeTotals",void 0),sh=il([tc("meshcore-manage-dialog")],sh);let ah=class extends hd{constructor(){super(),this.timestampFormat="relative",this.showHops=!1,this.canHide=!1,this._selectedMessage=null,oh(this,{isOpen:()=>null!==this._selectedMessage,onEscape:()=>{this._selectedMessage=null},getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector(".message-dialog")}})}render(){return this.group?jl(ae||(ae=tl`
        ${0}
        ${0}
      `),this._renderGroup(),this._selectedMessage?this._renderMessageDialog(this._selectedMessage):jl(ne||(ne=tl``))):jl(le||(le=tl``))}_renderGroup(){if(!this.group)return jl(de||(de=tl``));const e=this.group,t={"message-group":!0,incoming:!e.isOutgoing&&!e.isSystem,outgoing:e.isOutgoing,system:e.isSystem};let i;return e.messages.length>0&&(i=e.messages[0].senderColor||function(e){let t=0;for(let i=0;i<e.length;i++)t=(t<<5)-t+e.charCodeAt(i);const i=["#e57373","#64b5f6","#81c784","#ffb74d","#ba68c8","#4dd0e1","#fff176","#a1887f"];return i[Math.abs(t)%i.length]}(e.sender)),jl(ce||(ce=tl`
      <div class=${0} style=${0}>
        ${0}
        ${0}
      </div>
    `),this._classMap(t),i?`--sender-color: ${i}`:"",e.isSystem||e.isOutgoing?jl(pe||(pe=tl``)):jl(he||(he=tl`<div class="sender">${0}</div>`),e.sender),e.messages.map(e=>this._renderBubble(e)))}_renderBubble(e){var t;const i={bubble:!0,incoming:!e.isOutgoing&&!e.isSystem,outgoing:e.isOutgoing,system:e.isSystem,"hidden-msg":!0===e.hidden},o=e.isOutgoing&&e.deliveryStatus?this._getStatusLabel(e.deliveryStatus):"",r=Fd(e.timestamp,this.timestampFormat),s=e.isOutgoing||e.isSystem||!e.floodScope?"":"*"===e.floodScope?"🌐 all regions":e.floodScope,a=!this.showHops||e.isOutgoing||e.isSystem?null:function(e){return"direct"===e.messageType?Ld(e.rxLogData):Nd(e.rxLogData)}(e);return jl(ue||(ue=tl`
      <div class=${0} data-msg-id=${0} @click=${0}>
        <div class="message-text">${0}</div>
        ${0}
        <div class="timestamp">${0}${0}${0}${0}</div>
      </div>
    `),this._classMap(i),e.id,t=>{t.stopPropagation(),this._selectedMessage=e},this._renderTextWithMentions(e.text,e.mentions),e.isOutgoing&&"failed"===(null===(t=e.deliveryStatus)||void 0===t?void 0:t.status)&&e.failureReason?jl(ge||(ge=tl`<div class="send-failure" role="status">${0}</div>`),e.failureReason):"",o?jl(me||(me=tl`<span class="delivery-status">${0}</span> · `),o):"",r,s?jl(ve||(ve=tl` · <span class="flood-scope">${0}</span>`),s):"",null!==a?jl(fe||(fe=tl` · <span class="hop-count">${0}</span>`),Pd(a)):"")}_getStatusLabel(e){var t;const i=e.status,o=null!==(t=e.repeaterCount)&&void 0!==t?t:0;if("failed"!==i&&!1===e.repeatsObservable)return"Unconfirmed";if("failed"!==i&&e.collecting&&0===o)return"Waiting...";switch(i){case"pending":case"waiting":return"Waiting...";case"sent":return o>0?"Repeated":"Unheard";case"delivered":return"Delivered";case"failed":return"Failed";default:return"Sent"}}_renderTextWithMentions(e,t){if(0===t.length)return e;const i=t.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),o=new RegExp(`@\\[(${i.join("|")})\\]|@(${i.join("|")})\\b`,"g"),r=[];let s,a=0;for(;null!==(s=o.exec(e));){var n;s.index>a&&r.push(e.slice(a,s.index));const t=null!==(n=s[1])&&void 0!==n?n:s[2];r.push(jl(ye||(ye=tl`<span class="mention">@${0}</span>`),t)),a=s.index+s[0].length}return a<e.length&&r.push(e.slice(a)),r}_renderMessageDialog(e){var t;const i=e.signature?e.author:e.sender,o=e.signature?`${e.author||`Unknown (${e.signature.slice(0,6)})`} (${e.signature})`:"",r="direct"===e.messageType,s=e.rxLogData&&e.rxLogData.length>0?e.rxLogData.map(e=>{const t=e.path_nodes,i=e.hop_count,o=e.snr,s=e.rssi,a=[];if(t&&t.length>0)a.push(t.map(e=>e.substring(0,4).toUpperCase()).join(" > "));else if(r){const t=Ld([e]);null!==t&&a.push(Pd(t))}else void 0!==i?a.push(`${i} hop${1!==i?"s":""}`):a.push("0 hops");return void 0!==o&&a.push(`SNR: ${o}`),void 0!==s&&a.push(`RSSI: ${s}`),a.join(" · ")}).filter(e=>""!==e).join(" | "):"",a=""!==s,n=e.timestamp.toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit"}),l="padding: 8px 16px; font-size: 12px; color: var(--secondary-text-color); border-top: 1px solid var(--divider-color, #e0e0e0);";return jl(be||(be=tl`
      <div class="message-dialog-overlay" @click=${0}>
        <div class="message-dialog"
             role="dialog" aria-modal="true" aria-label="Message actions"
             @click=${0}>
          <div class="message-dialog-preview">${0}</div>
          <button class="message-dialog-action" @click=${0}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 16px;"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>Copy Text
          </button>
          ${0}
          ${0}
          ${0}
          ${0}
          <div style=${0}>
            ${0}: ${0}
          </div>
          ${0}
        </div>
      </div>
    `),()=>{this._selectedMessage=null},e=>e.stopPropagation(),e.text,()=>this._copyText(e.text),e.isOutgoing||e.isSystem||!i?jl(xe||(xe=tl``)):jl(_e||(_e=tl`
                <button class="message-dialog-action" @click=${0}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 16px;"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z"/></svg>Reply
                </button>
              `),()=>this._replyToSender(i)),!this.canHide||e.isOutgoing||e.isSystem||!i||e.hidden?jl(ke||(ke=tl``)):jl(we||(we=tl`
                <button class="message-dialog-action" @click=${0}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 16px;"><path d="${0}"/></svg>Hide this sender
                </button>
              `),()=>this._hideSender(i),hc),o?jl($e||($e=tl`
                <div style=${0}>
                  Author: ${0}
                </div>
              `),l,o):jl(Ce||(Ce=tl``)),a?jl(Se||(Se=tl`
                <div class="message-dialog-route" @click=${0}>
                  Route: ${0}
                </div>
              `),()=>this._copyText(s),s):jl(Me||(Me=tl``)),l,e.isOutgoing?"Sent":"Received",n,e.isOutgoing&&e.deliveryStatus?jl(Ae||(Ae=tl`
                <div style=${0}>
                  ${0}${0}${0}
                </div>
              `),l,(null!==(t=e.deliveryStatus.repeaterCount)&&void 0!==t?t:0)>0?`${e.deliveryStatus.repeaterCount} repeater${1===e.deliveryStatus.repeaterCount?"":"s"} responded`:"No repeaters responded",e.deliveryStatus.ackReceived?" · ACK received":"",e.deliveryStatus.roundTripMs?` · ${e.deliveryStatus.roundTripMs}ms RTT`:""):jl(Ie||(Ie=tl``)))}async _copyText(e){try{await navigator.clipboard.writeText(e)}catch(t){const i=document.createElement("textarea");i.value=e,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i)}this._selectedMessage=null}_hideSender(e){this.dispatchEvent(new CustomEvent("hide-sender",{detail:{sender:e},bubbles:!0,composed:!0})),this._selectedMessage=null}_replyToSender(e){this.dispatchEvent(new CustomEvent("reply-to-sender",{detail:{mention:`@[${e}] `},bubbles:!0,composed:!0})),this._selectedMessage=null}_classMap(e){return Object.entries(e).filter(([,e])=>e).map(([e])=>e).join(" ")}};ah.styles=ll(Te||(Te=tl`
    :host {
      display: block;
    }

    .message-group {
      margin-bottom: 8px;
      display: flex;
      flex-direction: column;
    }

    .message-group.outgoing {
      align-items: flex-end;
    }

    .message-group.incoming {
      align-items: flex-start;
    }

    .message-group.system {
      align-items: center;
    }

    .sender {
      font-size: 12px;
      font-weight: 600;
      color: var(--sender-color, var(--primary-color, #03a9f4));
      margin-bottom: 2px;
      padding: 0 4px;
      max-width: 85%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .message-group.outgoing .sender {
      display: none;
    }

    .bubble {
      max-width: 85%;
      padding: 8px 12px;
      border-radius: 16px;
      word-wrap: break-word;
      overflow-wrap: break-word;
      position: relative;
      cursor: pointer;
      transition: opacity 0.15s;
      line-height: 1.4;
      font-size: 14px;
    }

    .bubble:active {
      opacity: 0.7;
    }

    .bubble.search-highlight {
      animation: highlight-flash 2.5s ease-out;
    }

    @keyframes highlight-flash {
      0%, 20% {
        box-shadow: 0 0 0 3px rgba(var(--rgb-primary-color, 3, 169, 244), 0.6);
      }
      100% {
        box-shadow: 0 0 0 3px transparent;
      }
    }

    .bubble + .bubble {
      margin-top: 2px;
    }

    .bubble.hidden-msg {
      opacity: 0.45;
    }

    .bubble.incoming {
      background: var(--bubble-incoming-bg, var(--secondary-background-color, #e8e8e8));
      color: var(--bubble-incoming-text, var(--primary-text-color, #212121));
      border-bottom-left-radius: 4px;
    }

    .bubble.incoming:first-of-type {
      border-top-left-radius: 16px;
    }

    .bubble.outgoing {
      background: var(--bubble-outgoing-bg, var(--primary-color, #03a9f4));
      color: var(--bubble-outgoing-text, #fff);
      border-bottom-right-radius: 4px;
    }

    .bubble.outgoing:first-of-type {
      border-top-right-radius: 16px;
    }

    .bubble.system {
      background: transparent;
      color: var(--system-msg-color, var(--secondary-text-color, #727272));
      font-style: italic;
      font-size: 13px;
      text-align: center;
      cursor: default;
      padding: 4px 12px;
    }

    .message-text {
      white-space: pre-wrap;
    }

    .message-text .mention {
      background: var(--mention-bg, rgba(3, 169, 244, 0.15));
      color: var(--mention-text, var(--primary-color, #03a9f4));
      font-weight: 600;
      padding: 1px 4px;
      border-radius: 4px;
    }

    .bubble.outgoing .message-text .mention {
      background: rgba(255, 255, 255, 0.25);
      color: #fff;
    }

    .send-failure {
      margin-top: 4px;
      padding: 2px 6px;
      border-radius: 6px;
      font-size: 12px;
      line-height: 1.3;
      color: var(--error-color, #db4437);
      background: rgba(255, 255, 255, 0.92);
    }

    .timestamp {
      font-size: 11px;
      color: var(--timestamp-color, var(--secondary-text-color, #727272));
      margin-top: 2px;
      padding: 0 4px;
    }

    .bubble.outgoing .timestamp {
      color: rgba(255, 255, 255, 0.6);
    }

    .bubble.incoming .timestamp {
      color: var(--secondary-text-color, #727272);
    }

    .message-group.outgoing .timestamp {
      text-align: right;
    }

    .route-info {
      font-size: 10px;
      color: var(--timestamp-color, var(--secondary-text-color, #727272));
      padding: 2px 4px;
      font-family: monospace;
    }

    .route-info-inline {
      font-size: 11px;
      color: var(--timestamp-color, var(--secondary-text-color, #727272));
      font-family: monospace;
      margin-top: 2px;
      padding: 0 4px;
      opacity: 0.7;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .delivery-status {
      color: inherit;
    }

    .flood-scope {
      color: inherit;
      opacity: 0.85;
      white-space: nowrap;
    }

    .hop-count {
      white-space: nowrap;
    }

    .message-dialog-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.85);
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .message-dialog {
      background: #333;
      border: 2px solid var(--primary-color, #03a9f4);
      border-radius: 12px;
      box-shadow: 0 0 20px rgba(var(--rgb-primary-color, 3, 169, 244), 0.3);
      min-width: 240px;
      max-width: 300px;
      overflow: hidden;
      z-index: 21;
    }

    .message-dialog-preview {
      padding: 12px 16px;
      font-size: 13px;
      color: var(--secondary-text-color);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 280px;
    }

    /* The icon's own 16px right margin (inline, on each icon) is the space
       before the label: 4px of its own plus the 12px this row once spaced
       with flex gap, which Safari before 14.1 and Chrome before 84 ignore. */
    .message-dialog-action {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 14px 16px;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
      text-align: left;
      min-height: 48px;
      transition: background 0.15s;
    }

    .message-dialog-action:hover,
    .message-dialog-action:active {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
    }

    .message-dialog-action + .message-dialog-action {
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    .message-dialog-route {
      padding: 12px 16px;
      font-size: 12px;
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
      font-family: monospace;
      word-break: break-all;
      transition: background 0.15s;
    }

    .message-dialog-route:hover,
    .message-dialog-route:active {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
    }
  `)),il([rc({type:Object})],ah.prototype,"group",void 0),il([rc({type:Object})],ah.prototype,"message",void 0),il([rc({type:String})],ah.prototype,"timestampFormat",void 0),il([rc({type:Boolean})],ah.prototype,"showHops",void 0),il([rc({type:Boolean})],ah.prototype,"canHide",void 0),il([sc()],ah.prototype,"_selectedMessage",void 0),ah=il([tc("meshcore-message-bubble")],ah);let nh=class extends hd{updated(e){e.has("includeHidden")&&void 0!==e.get("includeHidden")&&this._hasSearched&&this._doSearch()}constructor(){super(),this.includeHidden=!1,this._query="",this._fromDate="",this._toDate="",this._results=[],this._totalCount=0,this._searching=!1,this._hasSearched=!1,this._showFilters=!1,this._debounceTimer=null,oh(this,{isOpen:()=>!0,onEscape:()=>this.dispatchEvent(new CustomEvent("search-close",{bubbles:!0,composed:!0}))})}render(){return jl(Oe||(Oe=tl`
      <div class="search-header">
        <div class="search-row">
          <input
            class="search-input"
            type="text"
            aria-label="Search messages"
            placeholder="Search messages..."
            .value=${0}
            @input=${0}
          />
          <button
            class="filter-toggle ${0}"
            @click=${0}>
            Filters
          </button>
        </div>
        ${0}
        ${0}
      </div>

      <div class="results">
        ${0}
      </div>
    `),this._query,this._onQueryInput,this._showFilters?"active":"",()=>{this._showFilters=!this._showFilters},this._showFilters?jl(Re||(Re=tl`
              <div class="filters">
                <input
                  class="filter-input"
                  type="date"
                  placeholder="From"
                  .value=${0}
                  @change=${0}
                />
                <input
                  class="filter-input"
                  type="date"
                  placeholder="To"
                  .value=${0}
                  @change=${0}
                />
              </div>
            `),this._fromDate,e=>{this._fromDate=e.target.value,this._doSearch()},this._toDate,e=>{this._toDate=e.target.value,this._doSearch()}):"",this._hasSearched?jl(Fe||(Fe=tl`<div class="result-count">${0} result${0}</div>`),this._totalCount,1!==this._totalCount?"s":""):"",this._searching?jl(ze||(ze=tl`<div class="loading-state">Searching...</div>`)):this._hasSearched?0===this._results.length?jl(Ee||(Ee=tl`
                  <div class="empty-state">
                    <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M20 6H10v6H8V4h6V0H6v6H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 14H4V8h4v2c0 1.1.9 2 2 2h6v2h-2v2h2v2h-2v2h6V10h-4v10h2z"/></svg></div>
                    <div class="empty-text">No messages found</div>
                  </div>
                `)):this._results.map(e=>this._renderResult(e)):jl(De||(De=tl`
                <div class="empty-state">
                  <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg></div>
                  <div class="empty-text">Search your message history</div>
                </div>
              `)))}_renderResult(e){const t=new Date(e.timestamp),i=t.toLocaleDateString(void 0,{month:"short",day:"numeric"}),o=t.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}),r=this._highlightQuery(e.text);return jl(Ne||(Ne=tl`
      <div class="result-item ${0}" @click=${0}>
        <div class="result-meta">
          <span class="result-sender">${0}</span>
          <span class="result-conversation">${0}</span>
          <span>${0} ${0}</span>
        </div>
        <div class="result-text">${0}</div>
      </div>
    `),e.hidden?"hidden-result":"",()=>this._onResultClick(e),Td(e),e.conversation_name,i,o,r)}_highlightQuery(e){if(!this._query.trim())return e;const t=this._query.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),i=new RegExp(`(${t})`,"gi"),o=e.split(i),r=this._query.toLowerCase();return o.map(e=>e.toLowerCase()===r?jl(Le||(Le=tl`<mark>${0}</mark>`),e):e)}_onQueryInput(e){this._query=e.target.value,null!==this._debounceTimer&&clearTimeout(this._debounceTimer);const t=this._query.trim().length,i=t>=2,o=0===t,r=!(!this._fromDate&&!this._toDate);i||o&&r?this._debounceTimer=window.setTimeout(()=>this._doSearch(),400):(this._results=[],this._hasSearched=!1)}async _doSearch(){if(!this.hass||!this.entityId)return;const e=this._query.trim(),t=e.length>0,i=!(!this._fromDate&&!this._toDate);if(!t&&!i)return this._results=[],this._totalCount=0,void(this._hasSearched=!1);this._searching=!0,this._hasSearched=!0;try{const t={type:"meshcore_chat/search_stored_messages",query:e,entity_id:this.entityId,limit:100};this.includeHidden&&(t.include_hidden=!0),this._fromDate&&(t.from_date=`${this._fromDate}T00:00:00`),this._toDate&&(t.to_date=`${this._toDate}T23:59:59.999999`);const i=await this.hass.callWS(t);this._results=i.results||[],this._totalCount=this._results.length}catch(e){this._results=[],this._totalCount=0}finally{this._searching=!1}}_onResultClick(e){this.dispatchEvent(new CustomEvent("result-selected",{detail:{entityId:e.entity_id,messageId:e.id,conversationName:e.conversation_name,timestamp:e.timestamp,hidden:!0===e.hidden},bubbles:!0,composed:!0}))}};var lh;nh.styles=ll(Pe||(Pe=tl`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .search-header {
      display: flex;
      flex-direction: column;
      padding: 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    /* Item spacing in this file uses margins, not flex gap (ignored before
       Safari 14.1 and Chrome 84). */
    .search-header > * + * { margin-top: 8px; }

    .search-row {
      display: flex;
      align-items: center;
    }

    .search-row > * + * { margin-left: 8px; }

    .search-input {
      flex: 1;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 20px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .search-input::placeholder {
      color: var(--secondary-text-color, #727272);
    }

    .filter-toggle {
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: transparent;
      color: var(--secondary-text-color);
      font-size: 12px;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.15s;
    }

    .filter-toggle:hover,
    .filter-toggle.active {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .filters {
      display: flex;
    }

    .filters > * + * { margin-left: 8px; }

    .filter-input {
      flex: 1;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-size: 12px;
      outline: none;
    }

    .filter-input:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .result-count {
      font-size: 12px;
      color: var(--secondary-text-color);
      padding: 0 4px;
    }

    .results {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding-bottom: var(--mc-bottom-clearance, 0px);
    }

    .results::-webkit-scrollbar {
      width: 6px;
    }

    .results::-webkit-scrollbar-track {
      background: transparent;
    }

    .results::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
      border-radius: 3px;
    }

    .result-item {
      display: flex;
      flex-direction: column;
      padding: 10px 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
      transition: background 0.15s;
    }

    .result-item > * + * { margin-top: 4px; }

    .result-item:hover {
      background: rgba(0, 0, 0, 0.02);
    }

    .result-item.hidden-result {
      opacity: 0.5;
    }

    .result-meta {
      display: flex;
      align-items: center;
      font-size: 11px;
      color: var(--secondary-text-color);
    }

    .result-meta > * + * { margin-left: 8px; }

    .result-sender {
      font-weight: 600;
      color: var(--primary-text-color);
    }

    .result-conversation {
      font-style: italic;
    }

    .result-text {
      font-size: 13px;
      color: var(--primary-text-color);
      line-height: 1.4;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    .result-text mark {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
      color: inherit;
      border-radius: 2px;
      padding: 0 2px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--secondary-text-color);
      text-align: center;
      padding: 24px;
    }

    .empty-icon {
      font-size: 32px;
      margin-bottom: 8px;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 13px;
    }

    .loading-state {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      color: var(--secondary-text-color);
      font-size: 13px;
    }
  `)),il([rc({type:Object})],nh.prototype,"hass",void 0),il([rc({type:String})],nh.prototype,"entryId",void 0),il([rc({type:String})],nh.prototype,"entityId",void 0),il([rc({type:String})],nh.prototype,"meshNodeName",void 0),il([rc({type:Boolean})],nh.prototype,"includeHidden",void 0),il([sc()],nh.prototype,"_query",void 0),il([sc()],nh.prototype,"_fromDate",void 0),il([sc()],nh.prototype,"_toDate",void 0),il([sc()],nh.prototype,"_results",void 0),il([sc()],nh.prototype,"_totalCount",void 0),il([sc()],nh.prototype,"_searching",void 0),il([sc()],nh.prototype,"_hasSearched",void 0),il([sc()],nh.prototype,"_showFilters",void 0),nh=il([tc("meshcore-message-search")],nh);let dh=lh=class extends hd{constructor(){super(...arguments),this.conversations=[],this.selectedId=null,this.narrow=!1,this.lastRead={},this._messageTime=new zc(this),this._showHops=new Pc(this),this._messageStore=null,this._unsubUnread=null,this._inputText="",this._sending=!1,this._failedDrafts=new Map,this._relayStarted=!1,this._relayToken=0,this._relayUnsub=null,this._pendingSend=null,this._failureBuffer=[],this._viewportNarrow=!1,this._stopMediaWatch=null,this._touchFirst=!1,this._stopPointerWatch=null,this._sizedInput=null,this._sizedInputWidth=-1,this._inputResizeObserver=null,this._keyboardOpen=!1,this._onVisualViewportResize=()=>{const e=window.visualViewport;if(!e)return;const t=Math.max(window.innerHeight,document.documentElement.clientHeight);this._keyboardOpen=t-e.height>150},this._narrowShowMessages=!1,this._manageOpen=!1,this._manageInitialTab="contacts",this._searchOpen=!1,this._showHidden=!1,this._hideNotice=null,this._hideNoticeTimer=null,this._autoLoadedBefore=null,this._currentEntityId=null,this._conversationResolved=!1,this._pendingScroll=null,this._scrollInFlight=!1,this._scrollGuardUntil=0,this._lastMessageCount=0,this._lastTailKey=null,this._onHideSender=async e=>{var t,i;const o=null===(t=e.detail)||void 0===t?void 0:t.sender,r=null===(i=this.config)||void 0===i?void 0:i.entry_id;if(!o||!r||!this.hass)return;let s;try{var a;await Xd(this.hass,r,{exactSender:o}),s=`Messages from ${o} are now hidden. Settings → Spam filter brings them back.`,null===(a=this._messageStore)||void 0===a||a.refreshHidden()}catch(e){const t=null==e?void 0:e.message;s=`Could not hide ${o}${t?`: ${t}`:"."}`}this._hideNotice=s,this._hideNoticeTimer&&clearTimeout(this._hideNoticeTimer),this._hideNoticeTimer=setTimeout(()=>{this._hideNotice=null},6e3)}}_draftContext(){var e;return JSON.stringify([null===(e=this.config)||void 0===e?void 0:e.entry_id,this.selectedId])}_restoreFailedDraft(){if(this._inputText)return;const e=this._draftContext(),t=this._failedDrafts.get(e);null!=t&&t.length&&(this._inputText=t.shift(),t.length||this._failedDrafts.delete(e))}_queueFailedDraft(e,t){var i;const o=null!==(i=this._failedDrafts.get(e))&&void 0!==i?i:[];o.push(t),this._failedDrafts.set(e,o),e===this._draftContext()&&this._restoreFailedDraft()}_startFailureRelay(){if(this._relayStarted||!this.hass||!this.isConnected)return;this._relayStarted=!0;const e=this._relayToken;fd(this.hass,["meshcore_message_send_failed"],{},e=>this._onSendFailedEvent(e.data)).then(t=>{e!==this._relayToken?t():this._relayUnsub=t}).catch(()=>{})}_stopFailureRelay(){var e;this._relayToken++,this._relayStarted=!1,null===(e=this._relayUnsub)||void 0===e||e.call(this),this._relayUnsub=null}_onSendFailedEvent(e){const t=this._pendingSend;if(t&&!t.handled&&pc(e,t))return void this._applySendFailed(t,e);const i=Date.now();this._failureBuffer=this._failureBuffer.filter(e=>i-e.at<=lh.FAILURE_BUFFER_MAX_AGE_MS).slice(-(lh.FAILURE_BUFFER_MAX-1)),this._failureBuffer.push({data:e,at:i})}_applySendFailed(e,t){var i;e.handled=!0,t.detail&&console.error("meshcore-ha reported a send failure:",t.reason,t.detail),null===(i=this._messageStore)||void 0===i||i.markOptimisticFailed(e.optimisticId,function(e){switch(e.reason){case"contact_not_found":return"Not sent: this contact is not in the contact list.";case"not_connected":return"Not sent: the radio is not connected.";case"rejected":{var t;const i=null===(t=e.detail)||void 0===t?void 0:t.trim();return i?`Not sent: the radio refused the message (${i}).`:"Not sent: the radio refused the message."}case"send_failed":return"May not have been sent. Check before sending again.";default:return"Not sent."}}(t)),this._queueFailedDraft(e.context,e.text)}_applyBufferedFailure(e){const t=Date.now(),i=this._failureBuffer.find(i=>t-i.at<=lh.FAILURE_BUFFER_MAX_AGE_MS&&i.at>=e.startedAt-1e3&&pc(i.data,e));i&&(this._failureBuffer=this._failureBuffer.filter(e=>e!==i),this._applySendFailed(e,i.data))}get _isNarrow(){return this.narrow||this._viewportNarrow}connectedCallback(){var e,t,i;super.connectedCallback(),this._startFailureRelay(),this.config&&!this._messageStore&&(this._messageStore=new ec(this.config),this._messageStore.setOnChange(()=>this.requestUpdate())),this.unread&&!this._unsubUnread&&(this._unsubUnread=this.unread.subscribe(()=>{this.lastRead=this.unread.lastRead,this.requestUpdate()}),this.lastRead=this.unread.lastRead,this.unread.onPostSwitchTimerFire(()=>this._checkAndMarkReadIfAtBottom())),null===(e=this._stopMediaWatch)||void 0===e||e.call(this);const o=uc("(max-width: 870px)",e=>{this._viewportNarrow=e});this._viewportNarrow=o.matches,this._stopMediaWatch=o.stop,null===(t=this._stopPointerWatch)||void 0===t||t.call(this);const r=uc("(pointer: coarse)",e=>{this._touchFirst=e});this._touchFirst=r.matches,this._stopPointerWatch=r.stop,this.hasUpdated&&this._syncInputHeight(!1),null===(i=window.visualViewport)||void 0===i||i.addEventListener("resize",this._onVisualViewportResize),this._onVisualViewportResize()}disconnectedCallback(){var e,t,i,o,r;super.disconnectedCallback(),this._stopFailureRelay(),this._messageStore&&(this._messageStore.destroy(),this._messageStore=null),this._unsubUnread&&(this._unsubUnread(),this._unsubUnread=null),null===(e=this.unread)||void 0===e||e.endConversation(),null===(t=this._stopMediaWatch)||void 0===t||t.call(this),this._stopMediaWatch=null,null===(i=this._stopPointerWatch)||void 0===i||i.call(this),this._stopPointerWatch=null,null===(o=this._inputResizeObserver)||void 0===o||o.disconnect(),this._inputResizeObserver=null,null===(r=window.visualViewport)||void 0===r||r.removeEventListener("resize",this._onVisualViewportResize),this._sizedInput=null}showSelectedConversation(){this.selectedId&&(this._narrowShowMessages=!0)}willUpdate(e){e.has("selectedId")&&this.selectedId&&(this._narrowShowMessages=!0)}updated(e){if(this._syncInputHeight(e.has("_inputText")),e.has("hass")&&this.hass&&this._startFailureRelay(),e.has("hass")&&this.hass&&this._messageStore&&this._messageStore.setHass(this.hass),e.has("config")&&this.config&&this._messageStore){this._messageStore.setConfig(this.config);const t=e.get("config");t&&t.entry_id!==this.config.entry_id&&(this.selectedId=null,this._currentEntityId=null,this._conversationResolved=!1,this._pendingScroll=null,this._lastMessageCount=0,this._lastTailKey=null,this.unread.endConversation(),this._messageStore.switchEntity(null),this.dispatchEvent(new CustomEvent("active-entity-changed",{detail:{entityId:null},bubbles:!0,composed:!0})))}(e.has("selectedId")||e.has("hass")&&this.selectedId&&this._conversationResolved&&!this._currentEntityId&&this._discoverEntityForSelected())&&this._onConversationSelected(),e.has("lastRead")&&this._currentEntityId&&this._conversationResolved&&null===this._pendingScroll&&this.unread.maybeReanchorOnLateData(this._currentEntityId)&&(this._pendingScroll="last-read");const t=this._messageStore;if(t&&!this._showHidden&&!t.loading&&!t.loadingOlder&&t.hasOlderMessages&&t.messages.length>0&&0===this._visibleMessages().length){const e=t.messages[0].id;e!==this._autoLoadedBefore&&(this._autoLoadedBefore=e,t.loadOlderMessages())}if(this._pendingScroll){const e=this._messageStore,t=e&&!e.loading;t&&e.messages.length>0?(this._executeScroll(this._pendingScroll),this._pendingScroll=null,this._lastMessageCount=e.messages.length,this._lastTailKey=lc(e.messages)):t&&0===e.messages.length&&(this._pendingScroll=null)}else if(this._messageStore){const e=this._messageStore.messages.length,t=lc(this._messageStore.messages);e>this._lastMessageCount&&this._lastMessageCount>0?this._scrollToBottomIfNearEnd():this._lastMessageCount>0&&t!==this._lastTailKey&&this._checkAndMarkReadIfAtBottom(),this._lastMessageCount=e,this._lastTailKey=t}}render(){var e,t,i,o,r,s;return this._isNarrow?this._narrowShowMessages?jl(He||(He=tl`
          <div class="chat-layout">
            <div class="chat-main narrow-full">
              <div class="narrow-header">
                <button class="back-button" @click=${0}>← Back</button>
                <span class="narrow-conv-name">${0}${0}</span>
                <div class="chat-header-actions">
                  ${0}
                  ${0}
                  <button class="header-action-btn" title="Search messages" aria-label="Search messages" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg></button>
                </div>
              </div>
              ${0}
            </div>
          </div>
        `),()=>this._narrowShowMessages=!1,this._getConversationName(),this._renderScopeChip(),this._renderBell(),this._renderHiddenToggle(),()=>{this._searchOpen=!this._searchOpen},this._renderChatArea()):jl(qe||(qe=tl`
          <div class="chat-layout narrow-list-only">
            <meshcore-conversation-list
              .conversations=${0}
              .activeId=${0}
              .unread=${0}
              .unreadCounts=${0}
              .nodePrefix=${0}
              @conversation-selected=${0}
              @manage-requested=${0}></meshcore-conversation-list>
            ${0}
          </div>
        `),this.conversations,this.selectedId,this.unread,this.unread.counts,(null===(r=this.config)||void 0===r?void 0:r.node_prefix)||null,e=>{const t=e.detail.id;t===this.selectedId&&(this.unread.resetUnreadCountAtSelection(),this._pendingScroll="bottom"),this.selectedId=t,this._narrowShowMessages=!0},()=>this._onManageRequested(),this._manageOpen?jl(Be||(Be=tl`
              <meshcore-manage-dialog
                .hass=${0}
                .entryId=${0}
                .narrow=${0}
                .initialTab=${0}
                @manage-closed=${0}
                @contacts-changed=${0}
                @channels-changed=${0}
              ></meshcore-manage-dialog>
            `),this.hass,null===(s=this.config)||void 0===s?void 0:s.entry_id,this.narrow,this._manageInitialTab,()=>this._manageOpen=!1,this._onContactsChanged,this._onChannelsChanged):jl(Ve||(Ve=tl``))):jl(Ke||(Ke=tl`
      <div class="chat-layout">
        <meshcore-conversation-list
          .conversations=${0}
          .activeId=${0}
          .unread=${0}
          .unreadCounts=${0}
          .nodePrefix=${0}
          @conversation-selected=${0}
          @manage-requested=${0}></meshcore-conversation-list>
        <div class="chat-main">
          ${0}
          ${0}
        </div>
        ${0}
        ${0}
      </div>
    `),this.conversations,this.selectedId,this.unread,this.unread.counts,(null===(e=this.config)||void 0===e?void 0:e.node_prefix)||null,e=>{const t=e.detail.id;t===this.selectedId&&(this.unread.resetUnreadCountAtSelection(),this._pendingScroll="bottom"),this.selectedId=t},()=>this._onManageRequested(),this.selectedId?jl(Ue||(Ue=tl`
            <div class="narrow-header" style="display: flex; align-items: center; padding: 8px 16px;">
              <div style="flex: 1; font-size: 14px; font-weight: 500; color: var(--primary-text-color);">
                ${0}${0}
              </div>
              <div class="chat-header-actions">
                ${0}
                ${0}
                <button class="header-action-btn" title="Search messages" aria-label="Search messages" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg></button>
              </div>
            </div>
          `),this._getConversationName(),this._renderScopeChip(),this._renderBell(),this._renderHiddenToggle(),()=>{this._searchOpen=!this._searchOpen}):"",this._renderChatArea(),this._searchOpen?jl(je||(je=tl`
          <div class="search-panel">
            <meshcore-message-search
              .hass=${0}
              .entryId=${0}
              .entityId=${0}
              .meshNodeName=${0}
              .includeHidden=${0}
              @result-selected=${0}
              @search-close=${0}
            ></meshcore-message-search>
          </div>
        `),this.hass,null===(t=this.config)||void 0===t?void 0:t.entry_id,this._currentEntityId||void 0,null===(i=this.config)||void 0===i?void 0:i.node_name,this._showHidden,this._onSearchResultSelected,()=>{this._searchOpen=!1}):"",this._manageOpen?jl(Ge||(Ge=tl`
          <meshcore-manage-dialog
            .hass=${0}
            .entryId=${0}
            .narrow=${0}
            .initialTab=${0}
            @manage-closed=${0}
            @contacts-changed=${0}
            @channels-changed=${0}
          ></meshcore-manage-dialog>
        `),this.hass,null===(o=this.config)||void 0===o?void 0:o.entry_id,this.narrow,this._manageInitialTab,()=>this._manageOpen=!1,this._onContactsChanged,this._onChannelsChanged):jl(We||(We=tl``)))}_renderChatArea(){var e,t,i,o,r,s,a;if(!this._messageStore||!this.selectedId)return jl(Xe||(Xe=tl`
        <div class="empty-state">
          <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg></div>
          <div class="empty-text">Select a conversation to start</div>
          <div class="empty-subtext">Choose a channel or contact from the list</div>
        </div>
      `));if(!this._conversationResolved)return jl(Ye||(Ye=tl`
        <div class="empty-state">
          <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg></div>
          <div class="empty-text">Conversation unavailable</div>
          <div class="empty-subtext">This contact may no longer be added to the node</div>
        </div>
      `));const n=this._visibleMessages(),l=0===n.length&&this._messageStore.messages.length>0,d=function(e,t){var i;const o=null!==(i=t.group_timeout)&&void 0!==i?i:300,r=!1!==t.group_messages?function(e,t){if(0===e.length)return[];const i=[];let o=null;for(const r of e){const e=Td(r);!o||r.isSystem||o.isSystem||e!==o.sender||(r.timestamp.getTime()-o.endTime.getTime())/1e3>t?(o={sender:e,isOutgoing:r.isOutgoing,isSystem:r.isSystem,messages:[r],startTime:r.timestamp,endTime:r.timestamp},i.push(o)):(o.messages.push(r),o.endTime=r.timestamp)}return i}(e,o):e.map(e=>({sender:e.sender,isOutgoing:e.isOutgoing,isSystem:e.isSystem,messages:[e],startTime:e.timestamp,endTime:e.timestamp}));if(0===r.length)return[];const s=[];let a=null;for(const e of r){const i=e.startTime;!1===t.show_date_separators||a&&!Od(a,i)||s.push({type:"date-separator",date:i,label:Rd(i)}),s.push({type:"group",group:e}),a=i}return s}(n,{group_messages:null===(e=null===(t=this.config)||void 0===t?void 0:t.group_messages)||void 0===e||e,group_timeout:null!==(i=null===(o=this.config)||void 0===o?void 0:o.group_timeout)&&void 0!==i?i:300,show_date_separators:null===(r=null===(s=this.config)||void 0===s?void 0:s.show_date_separators)||void 0===r||r}),c=new TextEncoder,h=160-(!this._isContact()&&null!==(a=this.config)&&void 0!==a&&a.node_name?c.encode(`${this.config.node_name}: `).length:2),p=c.encode(this._inputText).length,u=p>=h-15,g=p>h;return jl(Qe||(Qe=tl`
      <div class="chat-container" @reply-to-sender=${0} @hide-sender=${0} @scroll=${0}>
        ${0}
        ${0}
        ${0}
        ${0}
        ${0}
        ${0}
        ${0}
        ${0}
      </div>
      <div class="input-area ${0} ${0}">
        <div class="textarea-wrap">
          <textarea
            rows="1"
            enterkeyhint="enter"
            placeholder="Type a message..."
            aria-label=${0}
            .value=${0}
            @input=${0}
            @keydown=${0}
            ?disabled=${0}></textarea>
          <div class="char-counter">${0}/${0}</div>
        </div>
        <button
          class="send-button"
          aria-label="Send message"
          @click=${0}
          ?disabled=${0}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.8429026 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.16151496 C3.34915502,0.9 2.40734225,0.9 1.77946707,1.4429026 C0.994623095,2.0752101 0.837654326,3.00778453 1.15159189,3.98029867 L3.03521743,10.4212916 C3.03521743,10.5783889 3.19218622,10.7354863 3.50612381,10.7354863 L16.6915026,11.5209733 C16.6915026,11.5209733 17.1624089,11.5209733 17.1624089,12.0492776 C17.1624089,12.5775818 16.6915026,12.4744748 16.6915026,12.4744748 Z"/>
          </svg>
        </button>
      </div>
    `),this._onReplyToSender,this._onHideSender,this._onChatScroll,this._messageStore.loadingOlder?jl(Je||(Je=tl`<div class="loading-older"><div class="loading-spinner"></div></div>`)):jl(Ze||(Ze=tl``)),this._messageStore.error?jl(et||(et=tl`
              <div class="error-state">
                <span><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></span>
                <span>${0}</span>
              </div>
            `),this._messageStore.error):jl(tt||(tt=tl``)),this._messageStore.loading&&0===n.length?jl(it||(it=tl`
              <div class="loading-state">
                <div class="loading-spinner"></div>
                Loading messages...
              </div>
            `)):jl(ot||(ot=tl``)),this._hideNotice?jl(rt||(rt=tl`<div class="hide-notice" role="status">${0}</div>`),this._hideNotice):jl(st||(st=tl``)),0===d.length&&!this._messageStore.loading&&l?jl(at||(at=tl`
              <div class="empty-state">
                <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d=${0}/></svg></div>
                <div class="empty-text">Only hidden messages here</div>
                <div class="empty-subtext">Spam rules hide them. Use the eye button above to see them.</div>
              </div>
            `),hc):jl(nt||(nt=tl``)),0!==d.length||this._messageStore.loading||l?jl(dt||(dt=tl``)):jl(lt||(lt=tl`
              <div class="empty-state">
                <div class="empty-icon"><svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 2l5 5h-5V4zM6 20V4h5v7h7v9H6z"/></svg></div>
                <div class="empty-text">No messages yet</div>
                <div class="empty-subtext">Be the first to send a message!</div>
              </div>
            `)),this._renderItemsWithDivider(d),this._renderNewMessagesIndicator(),g?"input-over":u?"input-warn":"",this._keyboardOpen?"keyboard-open":"",this._touchFirst?"Message text. Press the send button or Ctrl+Enter to send.":"Message text. Press Enter to send, Shift+Enter for newline.",this._inputText,e=>{const t=e.target;this._inputText=t.value},this._onInputKeyDown,this._sending||!this.selectedId,p,h,()=>this._sendMessage(),this._sending||!this.selectedId||!this._inputText.trim())}_fitInputHeight(){var e;const t=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("textarea");if(!t)return;t.classList.remove("wrapped"),t.style.height="auto",t.scrollHeight>t.clientHeight+1&&t.classList.add("wrapped");const i=t.offsetHeight-t.clientHeight;t.style.height=`${t.scrollHeight+i}px`}_syncInputHeight(e){var t,i;const o=null!==(t=null===(i=this.shadowRoot)||void 0===i?void 0:i.querySelector("textarea"))&&void 0!==t?t:null;var r,s;o!==this._sizedInput?(null===(r=this._inputResizeObserver)||void 0===r||r.disconnect(),this._sizedInput=o,this._sizedInputWidth=-1,o&&"undefined"!=typeof ResizeObserver&&(null!==(s=this._inputResizeObserver)&&void 0!==s||(this._inputResizeObserver=new ResizeObserver(e=>{const t=Math.round(e[e.length-1].contentRect.width);t!==this._sizedInputWidth&&(this._sizedInputWidth=t,requestAnimationFrame(()=>this._fitInputHeight()))})),this._inputResizeObserver.observe(o)),o&&this._fitInputHeight()):e&&this._fitInputHeight()}_isTouchFirst(){var e,t;return"undefined"!=typeof window&&!(null===(e=(t=window).matchMedia)||void 0===e||!e.call(t,"(pointer: coarse)").matches)}_onInputKeyDown(e){"Enter"!==e.key||e.isComposing||229===e.keyCode||(this._isTouchFirst()?(e.ctrlKey||e.metaKey)&&(e.preventDefault(),this._sendMessage()):e.shiftKey||(e.preventDefault(),this._sendMessage()))}_visibleMessages(){var e,t;const i=null!==(e=null===(t=this._messageStore)||void 0===t?void 0:t.messages)&&void 0!==e?e:[];return this._showHidden?i:i.filter(e=>!e.hidden)}_renderBell(){var e;if(!this.selectedId||!this._conversationResolved||null===(e=this.config)||void 0===e||!e.entry_id)return jl(ct||(ct=tl``));const t=this._isContact()?"contact":"channel";return jl(ht||(ht=tl`
      <meshcore-conversation-bell
        .hass=${0}
        .entryId=${0}
        .kind=${0}
        .chat=${0}></meshcore-conversation-bell>
    `),this.hass,this.config.entry_id,t,this.selectedId)}_renderHiddenToggle(){var e,t;const i=null!==(e=null===(t=this._messageStore)||void 0===t?void 0:t.hiddenCount)&&void 0!==e?e:0,o=this._showHidden?"Stop showing hidden messages":i>0?`Show ${i} hidden message${1===i?"":"s"}`:"Show hidden messages (none here)";return jl(pt||(pt=tl`
      <button
        class="header-action-btn hidden-toggle ${0}"
        title=${0}
        aria-label=${0}
        aria-pressed=${0}
        @click=${0}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d=${0}/></svg>
        ${0}
      </button>
    `),this._showHidden?"active":"",o,o,this._showHidden?"true":"false",()=>{this._showHidden=!this._showHidden},this._showHidden?"M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z":hc,jl(i>0?ut||(ut=tl`<span class="hidden-dot" aria-hidden="true"></span>`):gt||(gt=tl``)))}_renderItemsWithDivider(e){const t=[];let i=0,o=!1;const r=this.unread.dividerAfterGroupIdx(e);for(const a of e){var s;"date-separator"!==a.type?(o||null===r||i!==r||(t.push(jl(vt||(vt=tl`
          <div class="unread-divider">
            <span>New messages</span>
          </div>
        `))),o=!0),t.push(jl(ft||(ft=tl`
        <meshcore-message-bubble
          .group=${0}
          .canHide=${0}
          .timestampFormat=${0}
          .showHops=${0}></meshcore-message-bubble>
      `),a.group,!0===(null===(s=this.hass)||void 0===s||null===(s=s.user)||void 0===s?void 0:s.is_admin),this._messageTime.value,this._showHops.value)),i++):t.push(jl(mt||(mt=tl`
          <div class="date-separator">
            <span>${0}</span>
          </div>
        `),a.label))}return t}_renderNewMessagesIndicator(){const e=this._messageStore;if(!e)return jl(yt||(yt=tl``));const t=e.newMessagesWhileAway,i=e.hasNewerMessages;if(null!==this._pendingScroll||this._scrollInFlight)return jl(bt||(bt=tl``));const o=function(e){return e.counter>0?`↓ ${e.counter} new`:e.hasNewer||e.hasContentBelow?e.cursorAtTail&&!e.hasNewer?"↓ latest":"↓ unread":null}({counter:t,hasNewer:i,hasContentBelow:this._hasContentBelowViewport(),cursorAtTail:this.unread.cursorAtTail(this._currentEntityId,this._latestNonTempMessageId())});return null===o?jl(_t||(_t=tl``)):jl(xt||(xt=tl`
      <button class="new-messages-indicator" @click=${0}>
        ${0}
      </button>
    `),this._jumpToBottom,o)}_onConversationSelected(){if(this._restoreFailedDraft(),this._showHidden=!1,this.selectedId&&this._messageStore&&this.config&&this.hass){var e;const t=this.conversations.find(e=>"pubkey_prefix"in e?e.pubkey_prefix===this.selectedId:String(e.channel_idx)===this.selectedId);if(!t)return this._conversationResolved=!1,this._currentEntityId=null,void(this._messageStore&&this._messageStore.switchEntity(null));this._conversationResolved=!0;let i=null;if("pubkey_prefix"in t){const e=t.pubkey_prefix;i=cc(this.hass,this.config,e)}else{const e=t.channel_idx;i=dc(this.hass,this.config,e)}this._currentEntityId=i,this.dispatchEvent(new CustomEvent("active-entity-changed",{detail:{entityId:i},bubbles:!0,composed:!0}));const o=this._getUnreadCountForSelected(),r=i&&(null===(e=this.lastRead)||void 0===e?void 0:e[i])||null;this._pendingScroll=r||o>0?"last-read":"bottom",this._lastMessageCount=0,this._lastTailKey=null,this.unread.beginConversation(i,o),this._messageStore.switchEntity(i,r)}}_discoverEntityForSelected(){if(!this.selectedId||!this.hass||!this.config)return null;const e=this.conversations.find(e=>"pubkey_prefix"in e?e.pubkey_prefix===this.selectedId:String(e.channel_idx)===this.selectedId);return e?"pubkey_prefix"in e?cc(this.hass,this.config,e.pubkey_prefix):dc(this.hass,this.config,e.channel_idx):null}async _sendMessage(){if(this._sending||!this._inputText.trim()||!this.selectedId||!this.hass||!this.config)return;if(!this._conversationResolved)return void console.warn("Cannot send — conversation not resolved");this._sending=!0;const e=this._draftContext(),t=this.selectedId,i=this.config.entry_id,o=this._messageStore,r=this._inputText.trim();let s;this._inputText="";try{if(this._messageStore&&(s=this._messageStore.addOptimisticMessage(this.config.node_name,r),this._pendingScroll="bottom",this._pendingSend={kind:this._isContact()?"direct":"channel",target:t,entryId:i,optimisticId:s,context:e,text:r,startedAt:Date.now(),handled:!1}),this._isContact())await async function(e,t,i,o){try{const r={pubkey_prefix:t,message:i};o&&(r.entry_id=o),await e.callService("meshcore","send_message",r,void 0,!1)}catch(e){throw qd("Failed to send direct message",e)}}(this.hass,t,r,i);else{var a;const e=parseInt(t,10);if(isNaN(e)||e<0||e>255)throw new Error("Invalid channel index");await async function(e,t,i,o,r){try{const s={channel_idx:t,message:i};o&&(s.entry_id=o),r&&(s.scope=r),await e.callService("meshcore","send_channel_message",s,void 0,!1)}catch(e){throw qd("Failed to send channel message",e)}}(this.hass,e,r,i,null!==(a=this._getActiveChannelScope())&&void 0!==a?a:void 0)}const n=this._pendingSend;n&&!n.handled&&this._applyBufferedFailure(n),!s||null!=n&&n.handled||null==o||o.confirmOptimisticMessage(s)}catch(t){var n;console.error("Failed to send message:",t),null!==(n=this._pendingSend)&&void 0!==n&&n.handled||(s&&(null==o||o.markOptimisticFailed(s,function(e){var t;if("traffic_deferred"===e.translationKey)return function(e){const t=Number(null==e?void 0:e.seconds);if(!Number.isFinite(t)||t<=0)return"Not sent: too much recent traffic. Try again shortly.";const i=Math.max(1,Math.round(t));return`Not sent: too much recent traffic. Try again in about ${i} ${1===i?"second":"seconds"}.`}(e.placeholders);if("channel_message_too_long"===e.translationKey||"direct_message_too_long"===e.translationKey){const t=function(e){const t=Number(null==e?void 0:e.size),i=Number(null==e?void 0:e.limit);return!Number.isFinite(t)||!Number.isFinite(i)||t<=0||i<=0?null:`Not sent: the message is too long (${t} of ${i} bytes). Shorten it and try again.`}(e.placeholders);if(t)return t}const i=null===(t=e.message)||void 0===t?void 0:t.trim();return i?`Not sent: ${i}`:"Not sent."}(function(e){return e instanceof Hd?{translationKey:e.translationKey,placeholders:e.translationPlaceholders,message:e.serviceMessage}:{}}(t)))),this._queueFailedDraft(e,r))}finally{this._pendingSend=null,this._sending=!1,e===this._draftContext()&&this._restoreFailedDraft()}}_latestNonTempMessageId(){var e,t;const i=null!==(e=null===(t=this._messageStore)||void 0===t?void 0:t.messages)&&void 0!==e?e:[];for(let e=i.length-1;e>=0;e--){const t=i[e].id;if(!t.startsWith("rt_")&&!t.startsWith("optimistic_"))return t}return null}_isContact(){return!!this.selectedId&&!/^\d+$/.test(this.selectedId)}_onManageRequested(){this._manageInitialTab="contacts",this._manageOpen=!0}_onContactsChanged(){this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0}))}_onChannelsChanged(){this.dispatchEvent(new CustomEvent("channels-changed",{bubbles:!0,composed:!0}))}_onReplyToSender(e){const{mention:t}=e.detail;t&&(this._inputText=t+this._inputText,this.requestUpdate())}_getConversationName(){if(!this.selectedId)return"";const e=this.conversations.find(e=>"pubkey_prefix"in e?e.pubkey_prefix===this.selectedId:String(e.channel_idx)===this.selectedId);return e?"pubkey_prefix"in e?e.adv_name:e.name:this.selectedId}_getActiveChannelScope(){if(!this.selectedId||this._isContact())return null;const e=this.conversations.find(e=>!("pubkey_prefix"in e)&&String(e.channel_idx)===this.selectedId);return e&&e.scope||null}_renderScopeChip(){const e=this._getActiveChannelScope();return e?jl(wt||(wt=tl`<button
      class="scope-chip"
      title="Region scope: messages on this channel flood only through '${0}' repeaters. Click to manage."
      aria-label="Region scope ${0} — manage channels"
      @click=${0}>🌐 ${0}</button>`),e,e,()=>{this._manageInitialTab="channels",this._manageOpen=!0},e):""}_getChatContainer(){var e;return null===(e=this.renderRoot)||void 0===e?void 0:e.querySelector(".chat-container")}_isScrollGuarded(){return this._scrollInFlight||Date.now()<this._scrollGuardUntil}_executeScroll(e){this._scrollInFlight=!0,"last-read"===e&&(this._scrollGuardUntil=Date.now()+2e3),this._doScrollWithRetry(e,0)}_doScrollWithRetry(e,t){this.updateComplete.then(()=>{requestAnimationFrame(()=>{requestAnimationFrame(()=>{const i=this._getChatContainer();if(!i)return void(this._scrollInFlight=!1);if("bottom"===e)return i.scrollTop=i.scrollHeight,void(this._scrollInFlight=!1);const o=i.querySelector(".unread-divider");if(o){const e=i.getBoundingClientRect(),t=o.getBoundingClientRect();i.scrollTop+=t.top-e.top,this._scrollInFlight=!1}else t<10?setTimeout(()=>this._doScrollWithRetry(e,t+1),50):(i.scrollTop=i.scrollHeight,this._scrollInFlight=!1)})})})}_scrollToBottomIfNearEnd(){if(this._isScrollGuarded())return;const e=this._messageStore;null!=e&&e.hasNewerMessages||this.updateComplete.then(()=>{requestAnimationFrame(()=>{if(this._isScrollGuarded())return;const e=this._getChatContainer();e&&e.scrollHeight-e.scrollTop-e.clientHeight<150&&(e.scrollTop=e.scrollHeight,this._checkAndMarkReadIfAtBottom())})})}_onChatScroll(e){const t=e.target,i=this._messageStore;if(!t||!i)return;const o=t.scrollTop,r=t.scrollHeight-t.scrollTop-t.clientHeight<150;if(i.setUserAtBottom(r),o<150&&i.hasOlderMessages&&!i.loadingOlder&&!this._isScrollGuarded()){const e=t.scrollHeight;i.loadOlderMessages().then(()=>{this.updateComplete.then(()=>{requestAnimationFrame(()=>{const i=t.scrollHeight-e;i>0&&(t.scrollTop+=i)})})})}r&&(i.hasNewerMessages&&!i.loadingNewer?i.loadNewerMessages():i.hasNewerMessages||this._checkAndMarkReadIfAtBottom())}_isLastMessageVisible(){const e=this._getChatContainer();if(!e)return!1;const t=e.querySelectorAll("meshcore-message-bubble"),i=t[t.length-1];if(!i)return!1;const o=e.getBoundingClientRect().bottom;return i.getBoundingClientRect().bottom<=o+5}_hasContentBelowViewport(){var e,t;return!!this._getChatContainer()&&(0!==(null!==(e=null===(t=this._messageStore)||void 0===t?void 0:t.messages.length)&&void 0!==e?e:0)&&!this._isLastMessageVisible())}_checkAndMarkReadIfAtBottom(){const e=this._messageStore;this._currentEntityId&&e&&this.unread.onScrollState({entityId:this._currentEntityId,lastMessageVisible:this._isLastMessageVisible(),hasNewerMessages:e.hasNewerMessages,bufferTailId:lc(e.messages)})&&e.resetNewMessagesCounter()}async _jumpToBottom(){const e=this._messageStore;if(e){for(;e.hasNewerMessages&&!e.loadingNewer;)await e.loadNewerMessages();await this.updateComplete,requestAnimationFrame(()=>{const t=this._getChatContainer();t&&(t.scrollTop=t.scrollHeight,this._currentEntityId&&this.unread.onPillJump({entityId:this._currentEntityId,bufferTailId:lc(e.messages)})&&e.resetNewMessagesCounter())})}}_getUnreadCountForSelected(){var e,t;return this.selectedId&&this.unread?this.unread.badgeCount(this.selectedId,null!==(e=null===(t=this.config)||void 0===t?void 0:t.node_prefix)&&void 0!==e?e:null,this._currentEntityId):0}_onSearchResultSelected(e){const{entityId:t,messageId:i,timestamp:o,hidden:r}=e.detail;t&&t!==this._currentEntityId&&!r&&(this._showHidden=!1),t&&this._messageStore&&(this._messageStore.switchEntity(t),this._currentEntityId=t),i&&this._scrollToAndHighlight(i,o)}_scrollToAndHighlight(e,t){this.updateComplete.then(()=>{requestAnimationFrame(()=>{this._findAndHighlightBubble(e)||t&&this._messageStore&&this._messageStore.fetchAroundTimestamp(t).then(t=>{t&&this.updateComplete.then(()=>{requestAnimationFrame(()=>{this._findAndHighlightBubble(e)})})})})})}_findAndHighlightBubble(e){var t;const i=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector(".chat-container");if(!i)return!1;const o=i.querySelectorAll("meshcore-message-bubble");for(const t of Array.from(o)){var r;const i=null===(r=t.shadowRoot)||void 0===r?void 0:r.querySelector(`[data-msg-id="${e}"]`);if(i)return i.scrollIntoView({behavior:"smooth",block:"center"}),i.classList.add("search-highlight"),setTimeout(()=>i.classList.remove("search-highlight"),2500),!0}return!1}};dh.FAILURE_BUFFER_MAX=20,dh.FAILURE_BUFFER_MAX_AGE_MS=15e3,dh.styles=ll(kt||(kt=tl`
    :host {
      display: flex;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .chat-layout {
      display: flex;
      width: 100%;
      height: 100%;
    }

    .chat-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background: var(--chat-bg);
    }

    .chat-container {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 8px 12px;
      background: var(--chat-bg);
      position: relative;
      /* Disable browser-level scroll anchoring. The lazy-load-older
       * path in _onChatScroll manually preserves scroll position by
       * adding the prepended content height to scrollTop. With the
       * default (overflow-anchor: auto), the browser ALSO shifts
       * scrollTop by the prepended height -- and the two
       * compensations stack, landing the viewport past the divider
       * at the new buffer tail. That misfires mark-read on channel
       * re-entry. See 2026-05-15 unread-clearing investigation. */
      overflow-anchor: none;
    }

    .chat-container::-webkit-scrollbar {
      width: 6px;
    }

    .chat-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .chat-container::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
      border-radius: 3px;
    }

    /* Flex item spacing in this file uses margins, not flex gap (ignored
       before Safari 14.1 and Chrome 84). */
    .input-area > * + * { margin-left: 8px; }

    .input-area {
      display: flex;
      align-items: flex-end;
      padding: 8px 12px max(12px, var(--mc-bottom-clearance, 0px));
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background: var(--input-bg);
      flex-shrink: 0;
    }

    /* The on-screen keyboard covers the home indicator, so the space
       kept for it is not needed: match the 8px above the box. */
    .input-area.keyboard-open {
      padding-bottom: 8px;
    }

    /* A div to wrap the textarea so elements can be positioned over it
     * such as a character counter
     */
    .textarea-wrap {
      position: relative;
      flex: 1;
      display: flex;
      min-width: 0;
    }

    .input-area textarea {
      flex: 1;
      /* Equal top and bottom padding centres a single line; the
         character counter sits beside it in the 64px kept clear on the
         right. Once the text wraps, .wrapped (set by _fitInputHeight)
         gives the text the full width and the counter a row below it. */
      padding: 13px 64px 13px 14px;
      border: 1px solid var(--input-border);
      border-radius: 20px;
      background: var(--chat-bg);
      color: var(--primary-text-color);
      font-size: 14px;
      font-family: inherit;
      resize: none;
      outline: none;
      /* Four lines of text plus the counter row (113.4px), with 2.6px
         to spare, then it scrolls. */
      max-height: 116px;
      min-height: 40px;
      line-height: 1.4;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }

    /* The counter (about 13px tall, 5px from the bottom) sits snug
       under the last line: 5 + 13 + 2px gap. */
    .input-area textarea.wrapped {
      padding-right: 14px;
      padding-bottom: 20px;
    }

    .input-area textarea:focus {
      border-color: var(--primary-color, #03a9f4);
    }

    .input-area textarea::placeholder {
      color: var(--secondary-text-color, #727272);
    }

    .input-area textarea:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .char-counter {
      position: absolute;
      right: 18px;
      bottom: 5px;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      opacity: 0.6;
      pointer-events: none;
    }

    .input-area.input-warn textarea {
      border-color: var(--warning-color, #ff9800);
      background-color: rgba(var(--rgb-warning-color, 255, 152, 0), 0.1);
    }
    .input-warn .char-counter {
      color: var(--warning-color, #ff9800);
    }

    .input-area.input-over textarea {
      border-color: var(--error-color, #f44336);
      background-color: rgba(var(--rgb-error-color, 244, 67, 54), 0.1);
    }
    .input-over .char-counter {
      color: var(--error-color, #f44336);
    }
    .input-area.input-over .send-button {
      background-color: var(--error-color, #f44336);
    }

    .send-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border: none;
      border-radius: 50%;
      background: var(--primary-color, #03a9f4);
      color: #fff;
      cursor: pointer;
      flex-shrink: 0;
      transition: opacity 0.15s, transform 0.15s;
    }

    .send-button:hover {
      opacity: 0.9;
    }

    .send-button:active {
      transform: scale(0.95);
    }

    .send-button:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .send-button svg {
      width: 20px;
      height: 20px;
      /* Optical centering: the right-pointing icon's visual mass sits
         ~2px left of its bounding-box center at this size, so a
         geometrically centered glyph reads as shifted left. */
      transform: translateX(2px);
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--secondary-text-color, #727272);
      text-align: center;
      padding: 32px 16px;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 16px;
      margin-bottom: 8px;
    }

    .empty-subtext {
      font-size: 13px;
      opacity: 0.7;
    }

    .error-state > * + * { margin-left: 8px; }

    .error-state {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      color: var(--error-color, #db4437);
      font-size: 13px;
      background: rgba(219, 68, 55, 0.08);
      border-radius: 8px;
      margin: 8px 12px;
    }

    .loading-state {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    /* The spinner is followed by a text label. */
    .loading-state > .loading-spinner { margin-right: 8px; }

    .loading-older {
      display: flex;
      justify-content: center;
      padding: 12px;
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid var(--divider-color, #e0e0e0);
      border-top-color: var(--primary-color, #03a9f4);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .date-separator::before,
    .unread-divider::before { margin-right: 12px; }
    .date-separator::after,
    .unread-divider::after { margin-left: 12px; }

    .date-separator {
      display: flex;
      align-items: center;
      margin: 16px 0 12px;
      color: var(--secondary-text-color, #727272);
      font-size: 12px;
      font-weight: 500;
    }

    .date-separator::before,
    .date-separator::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--divider-color, #e0e0e0);
    }

    .unread-divider {
      display: flex;
      align-items: center;
      margin: 12px 0;
      color: var(--error-color, #db4437);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.3px;
    }

    .unread-divider::before,
    .unread-divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--error-color, #db4437);
      opacity: 0.5;
    }

    .narrow-header {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      flex-shrink: 0;
    }

    .back-button {
      padding: 8px 12px;
      border: none;
      background: transparent;
      color: var(--primary-color, #03a9f4);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
    }

    .back-button:hover {
      background: rgba(0, 0, 0, 0.05);
      border-radius: 4px;
    }

    .narrow-conv-name {
      flex: 1;
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Region-scope indicator next to the channel name in the thread
       header. Always visible while a scoped channel is active so the
       user knows what scope they're sending under without opening the
       channel-edit dialog. */
    .scope-chip {
      display: inline-flex;
      align-items: center;
      margin-left: 8px;
      padding: 1px 8px;
      border: none;
      border-radius: 10px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 18px;
      vertical-align: middle;
      cursor: pointer;
      white-space: nowrap;
    }

    .scope-chip:hover {
      color: var(--primary-text-color);
    }

    .narrow-full {
      width: 100% !important;
    }

    .narrow-list-only {
      width: 100% !important;
    }

    .narrow-list-only meshcore-conversation-list {
      width: 100% !important;
      flex-shrink: 1;
    }

    .chat-header-actions {
      display: flex;
      align-items: center;
      margin-left: auto;
    }

    .chat-header-actions > * + * { margin-left: 4px; }

    .header-action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      transition: all 0.15s;
      font-size: 16px;
    }

    .header-action-btn:hover {
      background: rgba(0, 0, 0, 0.05);
      color: var(--primary-text-color);
    }

    .hidden-toggle {
      position: relative;
    }

    .hidden-toggle.active {
      color: var(--primary-color, #03a9f4);
    }

    .hidden-dot {
      position: absolute;
      top: 5px;
      right: 5px;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--primary-color, #03a9f4);
    }

    .hide-notice {
      margin: 8px 16px;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 13px;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
      color: var(--primary-text-color);
    }

    .search-panel {
      width: 300px;
      border-left: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      flex-shrink: 0;
      overflow: hidden;
    }

    /* "↓ N new" indicator. Shown when new messages
       arrived while scrolled away from the bottom OR when the buffer
       tail isn't yet the conversation's newest message. Click loads
       any unloaded newer messages, scrolls to bottom, and fires
       mark-read. Sticky-positioned at the bottom of the chat
       container so it sits above the input area while scrolled. */
    .new-messages-indicator {
      position: sticky;
      bottom: 12px;
      /* 'align-self: center' requires a flex parent (chat-
         container is 'display: block'); 'margin: 0 auto' requires a
         block-level element with finite width (button defaults to
         'inline-block'). Both were no-ops. Using left + transform
         works with sticky positioning regardless of parent layout. */
      left: 50%;
      transform: translateX(-50%);
      padding: 6px 14px;
      border: none;
      border-radius: 16px;
      background: var(--primary-color, #03a9f4);
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
      transition: opacity 0.15s, transform 0.15s;
      z-index: 2;
    }

    .new-messages-indicator:hover {
      opacity: 0.92;
    }

    .new-messages-indicator:active {
      /* Combine the centering transform with the press
         offset. A single 'transform' declaration replaces any prior
         one, so ':active' must restate both. */
      transform: translateX(-50%) translateY(1px);
    }
  `)),il([rc({type:Object})],dh.prototype,"hass",void 0),il([rc({type:Object})],dh.prototype,"config",void 0),il([rc({type:Array})],dh.prototype,"conversations",void 0),il([rc({type:String})],dh.prototype,"selectedId",void 0),il([rc({type:Boolean})],dh.prototype,"narrow",void 0),il([rc({attribute:!1})],dh.prototype,"unread",void 0),il([rc({type:Object})],dh.prototype,"lastRead",void 0),il([sc()],dh.prototype,"_messageStore",void 0),il([sc()],dh.prototype,"_inputText",void 0),il([sc()],dh.prototype,"_sending",void 0),il([sc()],dh.prototype,"_viewportNarrow",void 0),il([sc()],dh.prototype,"_touchFirst",void 0),il([sc()],dh.prototype,"_keyboardOpen",void 0),il([sc()],dh.prototype,"_narrowShowMessages",void 0),il([sc()],dh.prototype,"_manageOpen",void 0),il([sc()],dh.prototype,"_manageInitialTab",void 0),il([sc()],dh.prototype,"_searchOpen",void 0),il([sc()],dh.prototype,"_showHidden",void 0),il([sc()],dh.prototype,"_hideNotice",void 0),il([sc()],dh.prototype,"_currentEntityId",void 0),il([sc()],dh.prototype,"_conversationResolved",void 0),il([sc()],dh.prototype,"_pendingScroll",void 0),dh=lh=il([tc("meshcore-chat-page")],dh);class ch{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}const hh=(ph=class extends ch{constructor(e){if(super(e),this._timer=null,this._startX=0,this._startY=0,this._attached=!1,this._callback=null,this._element=null,this._onPointerDown=e=>this._handleDown(e),this._onPointerUp=()=>this._cancelTimer(),this._onPointerMove=e=>this._handleMove(e),this._onContextMenu=e=>{null!==this._timer&&e.preventDefault()},6!==e.type)throw new Error("longPress directive must be used on an element")}render(e){}update(e,[t]){if(this._callback=t,!this._attached){this._element=e.element;const t=this._element;t.addEventListener("pointerdown",this._onPointerDown),t.addEventListener("pointerup",this._onPointerUp),t.addEventListener("pointercancel",this._onPointerUp),t.addEventListener("pointermove",this._onPointerMove),t.addEventListener("contextmenu",this._onContextMenu),this._attached=!0}return this.render(t)}_handleDown(e){0===e.button&&(this._startX=e.clientX,this._startY=e.clientY,this._cancelTimer(),this._timer=setTimeout(()=>{var e;this._timer=null,null===(e=this._callback)||void 0===e||e.call(this)},500))}_handleMove(e){if(null===this._timer)return;const t=e.clientX-this._startX,i=e.clientY-this._startY;t*t+i*i>100&&this._cancelTimer()}_cancelTimer(){null!==this._timer&&(clearTimeout(this._timer),this._timer=null)}},(...e)=>({_$litDirective$:ph,values:e}));var ph;let uh=class extends hd{constructor(){super(...arguments),this.entityId="",this.label="",this.icon="",this.colorScheme="neutral"}render(){var e,t,i;if(!this.hass||!this.entityId)return Xl;const o=this.hass.states[this.entityId];if(!o)return Xl;const r=o.state,s=(null===(e=o.attributes)||void 0===e?void 0:e.unit_of_measurement)||"",a=this.label||(null===(t=o.attributes)||void 0===t?void 0:t.friendly_name)||this.entityId,n="unavailable"===r||"unknown"===r,l=null===(i=this.hass.entities)||void 0===i||null===(i=i[this.entityId])||void 0===i?void 0:i.display_precision;let d="";if("battery"===this.colorScheme){const e=parseFloat(r);isNaN(e)||(d=e>50?"battery-high":e>20?"battery-medium":"battery-low")}else"signal"===this.colorScheme&&(d="signal");return jl($t||($t=tl`
      <div class="tile ${0}"
           @click=${0}
           @contextmenu=${0}
           ${0}>
        <div class="tile-value-row">
          ${0}
          <span>${0}${0}</span>
        </div>
        <div class="tile-label">${0}</div>
      </div>
    `),n?"unavailable":"",this._openMoreInfo,this._onRightClick,hh(()=>this._onRightClick(new MouseEvent("contextmenu"))),this.icon?jl(Ct||(Ct=tl`<span class="tile-icon ${0}">${0}</span>`),d,this._renderIcon()):Xl,n?"—":this._formatValue(r,l),s?jl(St||(St=tl`<span class="tile-unit">${0}</span>`),s):Xl,a)}_openMoreInfo(){if(!this.entityId)return;const e=new CustomEvent("hass-more-info",{detail:{entityId:this.entityId},bubbles:!0,composed:!0});this.dispatchEvent(e)}_onRightClick(e){e.preventDefault(),this.entityId&&this.dispatchEvent(new CustomEvent("tile-context-menu",{detail:{entityId:this.entityId,label:this.label},bubbles:!0,composed:!0}))}_formatValue(e,t){const i=parseFloat(e);return isNaN(i)?e:null!=t&&t>=0?i.toFixed(t):e.includes(".")?e:i.toString()}_renderIcon(){switch(this.icon){case"battery":return jl(Mt||(Mt=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></svg>`));case"signal":return jl(At||(At=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`));case"clock":return jl(It||(It=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>`));case"power":return jl(Tt||(Tt=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.01 7L16 3h-2v4h-4V3H8v4h-.01C7 6.99 6 7.99 6 8.99v5.49L9.5 18v3h5v-3l3.5-3.51v-5.5c0-1-1-2-1.99-1.99z"/></svg>`));case"thermometer":return jl(Ot||(Ot=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4zm-4-8c0-.55.45-1 1-1s1 .45 1 1h-1v1h1v2h-1v1h1v2h-2V5z"/></svg>`));case"counter":return jl(Rt||(Rt=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`));case"chart":return jl(Ft||(Ft=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/></svg>`));default:return jl(zt||(zt=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>`))}}};uh.styles=ll(Dt||(Dt=tl`
    :host {
      display: block;
    }

    .tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px 8px;
      border-radius: 8px;
      background: var(--primary-background-color, #fafafa);
      border: 1px solid var(--divider-color, #e0e0e0);
      min-width: 0;
      transition: border-color 0.2s;
      cursor: pointer;
      user-select: none;
      -webkit-user-select: none;
    }

    /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
       and Chrome 84). */
    .tile > * + * { margin-top: 4px; }

    .tile:hover {
      border-color: var(--primary-color, #03a9f4);
    }

    .tile:active {
      background: var(--secondary-background-color, #f0f0f0);
    }

    .tile-value-row {
      display: flex;
      align-items: center;
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color);
      line-height: 1.2;
    }

    .tile-value-row > * + * { margin-left: 6px; }

    .tile-icon {
      display: flex;
      align-items: center;
      color: var(--secondary-text-color);
    }

    .tile-icon.battery-high { color: #4caf50; }
    .tile-icon.battery-medium { color: #ff9800; }
    .tile-icon.battery-low { color: #f44336; }
    .tile-icon.signal { color: #2196f3; }

    .tile-label {
      font-size: 11px;
      color: var(--secondary-text-color);
      text-align: center;
      line-height: 1.2;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 100%;
    }

    .tile-unit {
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }

    .unavailable {
      opacity: 0.5;
    }
  `)),il([rc({type:Object})],uh.prototype,"hass",void 0),il([rc({type:String})],uh.prototype,"entityId",void 0),il([rc({type:String})],uh.prototype,"label",void 0),il([rc({type:String})],uh.prototype,"icon",void 0),il([rc({type:String})],uh.prototype,"colorScheme",void 0),uh=il([tc("meshcore-sensor-tile")],uh);const gh={battery_pct:{displayMin:0,displayMax:100,direction:"higher_better",classify:e=>e<20?"bad":e<50?"warn":"good",tooltip:"Green ≥ 50%, Yellow 20–50%, Red < 20% (critical < 10%). Home Assistant low-battery convention.",source:"https://community.home-assistant.io/t/low-battery-level-detection-notification-for-all-battery-sensors/258664"},rssi:{displayMin:-130,displayMax:-30,direction:"higher_better",classify:e=>e<-115?"bad":e<-100?"warn":"good",tooltip:"Green > −100 dBm, Yellow −100 to −115 dBm, Red < −115 dBm. Lower (more negative) RSSI means a weaker received signal.",source:"https://www.thethingsnetwork.org/docs/lorawan/rssi-and-snr/"},snr:{displayMin:-20,displayMax:20,direction:"higher_better",classify:e=>e<-7?"bad":e<0?"warn":"good",tooltip:"Green > 0 dB, Yellow −7 to 0 dB, Red < −7 dB. Demodulation floor is spreading-factor dependent (Semtech AN1200.13).",source:"https://www.openhacks.com/uploadsproductos/loradesignguide_std.pdf"},noise_floor:{displayMin:-130,displayMax:-90,direction:"lower_better",classify:e=>e>-105?"bad":e>-115?"warn":"good",tooltip:"Green < −115 dBm, Yellow −115 to −105 dBm, Red > −105 dBm. Above −105 dBm typically indicates man-made RF interference, not thermal noise.",source:"https://www.openhacks.com/uploadsproductos/loradesignguide_std.pdf"},tx_airtime_util:{displayMin:0,displayMax:20,direction:"lower_better",classify:e=>e>10?"bad":e>2?"warn":"good",tooltip:"Green < 2%, Yellow 2–10%, Red > 10%. EU868 sub-band 1% / general 10% duty-cycle ceiling (ETSI EN 300 220-2; eCFR 47 CFR 15.247).",source:"https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf"},rx_airtime_util:{displayMin:0,displayMax:100,direction:"lower_better",classify:e=>e>50?"bad":e>25?"warn":"good",tooltip:"Green < 25%, Yellow 25–50%, Red > 50%. High RX utilisation usually means heavy mesh traffic or environmental interference saturating the receiver."},channel_util:{displayMin:0,displayMax:100,direction:"lower_better",classify:e=>e>50?"bad":e>25?"warn":"good",tooltip:"Green < 25%, Yellow 25–50%, Red > 50%. Channel utilisation aggregates all activity on the radio channel."},hop_count:{displayMin:0,displayMax:32,direction:"lower_better",classify:e=>e>=16?"bad":e>=7?"warn":"good",tooltip:"Green ≤ 6, Yellow 7–15, Red ≥ 16. MeshCore allows up to 64 hops; community-recommended meshes run well under 32. Each hop adds airtime cost and latency.",source:"https://nodakmesh.org/blog/meshcore-path-hash-explained"},uptime_hours:{displayMin:0,displayMax:168,direction:"higher_better",classify:e=>e<1?"bad":e<24?"warn":"good",tooltip:"Green > 24 h, Yellow 1–24 h, Red < 1 h. Very recent reboot suggests a watchdog reset or brownout."},last_seen_hours:{displayMin:0,displayMax:6,direction:"lower_better",classify:e=>e>4?"bad":e>2?"warn":"good",tooltip:"Green < 2 h, Yellow 2–4 h, Red > 4 h. Should be tuned to the node’s advertising interval; nodes that advertise hourly should appear far more often than nodes that advertise every 6 hours."},request_success_rate:{displayMin:0,displayMax:100,direction:"higher_better",classify:e=>e<70?"bad":e<90?"warn":"good",tooltip:'Green > 90%, Yellow 70–90%, Red < 70%. Caller is responsible for the min-sample floor — bars should render with band="info" until at least 50 attempts have accumulated.'},duplicate_ratio:{displayMin:0,displayMax:100,direction:"lower_better",classify:()=>"info",tooltip:""},tx_queue_len:{displayMin:0,displayMax:30,direction:"lower_better",classify:e=>e>10?"bad":e>5?"warn":"good",tooltip:"Number of messages queued for transmission. Healthy nodes drain the queue quickly. Sustained backlog (> 10) indicates channel saturation or a stuck transmitter."},temperature:{displayMin:-20,displayMax:140,direction:"higher_better",classify:e=>e<0||e>125?"bad":"good",tooltip:"Red below 0°F (≈ −18°C) or above 125°F (≈ 52°C); green otherwise. Extreme ambient temperatures risk damage to the radio, battery, or enclosure."}};function mh(e,t){const i=t.displayMax-t.displayMin;if(i<=0)return 0;const o=(e-t.displayMin)/i,r="higher_better"===t.direction?o:1-o;return Math.max(0,Math.min(100,100*r))}function vh(e,t){if(!Number.isFinite(t))return{band:"info",fillPct:0,tooltip:""};const i=gh[e];return i?{band:i.classify(t),fillPct:mh(t,i),tooltip:i.tooltip,source:i.source}:{band:"info",fillPct:0,tooltip:""}}let fh=class extends hd{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.band="info"}render(){const e=this.max-this.min;let t=0;return Number.isFinite(this.value)&&e>0&&(t=(this.value-this.min)/e*100,t=Math.max(0,Math.min(100,t))),jl(Et||(Et=tl`
      <div class="stat-bar"
           role="progressbar"
           aria-valuenow="${0}"
           aria-valuemin="${0}"
           aria-valuemax="${0}">
        <div class="stat-bar-fill ${0}"
             style="width: ${0}%"></div>
      </div>
    `),this.value,this.min,this.max,this.band,t)}};fh.styles=ll(Nt||(Nt=tl`
    :host {
      display: block;
      width: 100%;
    }
    .stat-bar {
      position: relative;
      height: 8px;
      width: 100%;
      background: var(--divider-color, #e0e0e0);
      border-radius: 4px;
      overflow: hidden;
    }
    .stat-bar-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 0.4s ease;
    }
    .stat-bar-fill.good { background: var(--good, #4caf50); }
    .stat-bar-fill.warn { background: var(--warn, #ff9800); }
    .stat-bar-fill.bad  { background: var(--bad,  #f44336); }
    .stat-bar-fill.info { background: var(--info, #2196f3); }
  `)),il([rc({type:Number})],fh.prototype,"value",void 0),il([rc({type:Number})],fh.prototype,"min",void 0),il([rc({type:Number})],fh.prototype,"max",void 0),il([rc({type:String})],fh.prototype,"band",void 0),fh=il([tc("meshcore-stat-bar")],fh);let yh=class extends hd{constructor(){super(...arguments),this.segments=[],this.legend="below"}_denom(){if(void 0!==this.total&&this.total>0)return this.total;const e=this.segments.reduce((e,t)=>e+(Number.isFinite(t.value)?t.value:0),0);return e>0?e:1}render(){if(!this.segments.length)return Xl;const e=this._denom();return jl(Lt||(Lt=tl`
      <div class="stat-bar"
           role="img"
           aria-label="${0}">
        ${0}
      </div>
      ${0}
    `),this.segments.map(e=>`${e.label} ${e.value}`).join(", "),this.segments.map(t=>{const i=Number.isFinite(t.value)?Math.max(0,t.value):0;if(0===i)return Xl;const o=i/e*100;return jl(Pt||(Pt=tl`<div class="stat-bar-segment ${0}"
                           style="width: ${0}%"
                           title="${0}: ${0}"></div>`),t.kind,o,t.label,t.value)}),"none"!==this.legend?jl(Ht||(Ht=tl`
          <div class="stat-bar-legend ${0}">
            ${0}
            ${0}
          </div>`),"inline"===this.legend?"inline":"",this.segments.filter(e=>Number.isFinite(e.value)&&e.value>=0).map(e=>jl(qt||(qt=tl`<span><span class="legend-swatch ${0}"></span>${0}</span>`),e.kind,e.label)),this.extraLegendText?jl(Bt||(Bt=tl`<span class="legend-extra">${0}</span>`),this.extraLegendText):Xl):Xl)}};yh.styles=ll(Vt||(Vt=tl`
    :host { display: block; width: 100%; }

    .stat-bar {
      position: relative;
      height: 8px;
      width: 100%;
      background: var(--divider-color, #e0e0e0);
      border-radius: 4px;
      overflow: hidden;
      display: flex;
    }
    /* Item spacing in this component uses margins, not flex gap (ignored
       before Safari 14.1 and Chrome 84). */
    .stat-bar > * + * { margin-left: 1px; }
    .stat-bar-segment {
      height: 100%;
      transition: width 0.4s ease;
      cursor: help;
    }
    .stat-bar-segment.flood   { background: var(--info, #2196f3); }
    .stat-bar-segment.direct  { background: var(--good, #4caf50); }
    .stat-bar-segment.other   { background: var(--secondary-text-color); opacity: 0.55; }
    .stat-bar-segment.success { background: var(--good, #4caf50); }
    .stat-bar-segment.failure { background: var(--bad,  #f44336); }
    .stat-bar-segment.tx      { background: var(--info, #2196f3); }
    .stat-bar-segment.rx      { background: var(--good, #4caf50); }
    .stat-bar-segment.idle    { background: transparent; }

    /* A wrapping row: each item carries the space on its left and top
       (4px between lines), and the row pulls back by the same amount. */
    .stat-bar-legend {
      display: flex;
      flex-wrap: wrap;
      margin: 0 0 0 -12px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .stat-bar-legend > * { margin: 4px 0 0 12px; }
    .stat-bar-legend > span {
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
    }
    .stat-bar-legend > span > .legend-swatch { margin-right: 4px; }
    .legend-swatch {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    .legend-swatch.flood   { background: var(--info, #2196f3); }
    .legend-swatch.direct  { background: var(--good, #4caf50); }
    .legend-swatch.other   { background: var(--secondary-text-color); opacity: 0.55; }
    .legend-swatch.success { background: var(--good, #4caf50); }
    .legend-swatch.failure { background: var(--bad,  #f44336); }
    .legend-swatch.tx      { background: var(--info, #2196f3); }
    .legend-swatch.rx      { background: var(--good, #4caf50); }
    .legend-swatch.idle    {
      background: var(--divider-color, #e0e0e0);
      border: 1px solid var(--secondary-text-color);
    }

    /* 2px from the bar: -2px here plus the items' 4px. */
    .stat-bar-legend.inline {
      margin: -2px 0 0 -8px;
      font-size: 10px;
    }
    .stat-bar-legend.inline > * { margin: 4px 0 0 8px; }
  `)),il([rc({type:Array})],yh.prototype,"segments",void 0),il([rc({type:Number})],yh.prototype,"total",void 0),il([rc({type:String})],yh.prototype,"legend",void 0),il([rc({type:String})],yh.prototype,"extraLegendText",void 0),yh=il([tc("meshcore-stacked-bar")],yh);let bh=class extends hd{constructor(){super(...arguments),this.content="",this._open=!1,this._onOpen=()=>{this._open||(this._open=!0,window.addEventListener("scroll",this._onScroll,!0))},this._onClose=()=>{this._open&&(this._open=!1,window.removeEventListener("scroll",this._onScroll,!0))},this._onScroll=()=>this._onClose()}render(){return this.content?jl(Kt||(Kt=tl`
      <button class="info-tip"
              type="button"
              aria-label="More information"
              @mouseenter=${0}
              @mouseleave=${0}
              @focus=${0}
              @blur=${0}
              @click=${0}>
        <svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="7" cy="4" r="1.2" fill="currentColor"></circle>
          <rect x="6.1" y="6.2" width="1.8" height="5.2" rx="0.6" fill="currentColor"></rect>
        </svg>
        <span class="info-tip-content ${0}" role="tooltip">
          ${0}
          ${0}
        </span>
      </button>
    `),this._onOpen,this._onClose,this._onOpen,this._onClose,this._stopPropagation,this._open?"open":"",this.content,this.source?jl(Ut||(Ut=tl`<span class="src">${0}</span>`),this.source):Xl):Xl}updated(){this._open&&this._positionPopover()}disconnectedCallback(){window.removeEventListener("scroll",this._onScroll,!0),super.disconnectedCallback()}_stopPropagation(e){e.stopPropagation()}_positionPopover(){const e=this.shadowRoot;if(!e)return;const t=e.querySelector(".info-tip"),i=e.querySelector(".info-tip-content");if(!t||!i)return;const o=t.getBoundingClientRect(),r=i.getBoundingClientRect(),s=window.innerWidth,a=window.innerHeight;let n=o.left+o.width/2-r.width/2,l=o.bottom+6;n<8?n=8:n+r.width>s-8&&(n=Math.max(8,s-8-r.width)),l+r.height>a-8&&(l=o.top-6-r.height,l<8&&(l=8)),i.style.left=`${n}px`,i.style.top=`${l}px`}};bh.styles=ll(jt||(jt=tl`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }
    button.info-tip {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 14px;
      height: 14px;
      margin-left: 4px;
      border-radius: 50%;
      color: var(--secondary-text-color);
      background: var(--divider-color, #e0e0e0);
      cursor: help;
      user-select: none;
      flex-shrink: 0;
      border: none;
      padding: 0;
    }
    /* The "i" glyph is drawn as inline SVG (not a Unicode character) so
       its dot + stem sit on the geometric center of the 14×14 button
       regardless of font metrics. Using a Unicode glyph here previously
       produced two stacked, optically-misaligned rings — the CSS-drawn
       button background plus the glyph's own circled-i ring. */
    button.info-tip svg {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    button.info-tip:hover,
    button.info-tip:focus {
      color: var(--card-background-color, #fff);
      background: var(--primary-color, #03a9f4);
      outline: none;
    }
    /* Popover is position: fixed so we can clamp it to the viewport on
       open (see _positionPopover). top / left are set by JS each time
       the popover opens; visibility is toggled by the .open class
       rather than :hover/:focus so we control the timing of the
       measurement that drives the clamp. */
    .info-tip-content {
      position: fixed;
      top: 0;
      left: 0;
      display: none;
      width: 260px;
      max-width: calc(100vw - 16px);
      padding: 10px 12px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
      font-size: 11px;
      font-weight: normal;
      color: var(--primary-text-color);
      text-align: left;
      line-height: 1.45;
      z-index: 100;
      white-space: normal;
      pointer-events: none;
    }
    .info-tip-content.open {
      display: block;
    }
    .info-tip-content .src {
      display: block;
      margin-top: 6px;
      font-size: 10px;
      color: var(--secondary-text-color);
      word-break: break-all;
    }
  `)),il([rc({type:String})],bh.prototype,"content",void 0),il([rc({type:String})],bh.prototype,"source",void 0),il([sc()],bh.prototype,"_open",void 0),bh=il([tc("meshcore-info-tip")],bh);const _h=[{key:"sent_flood",label:"Sent · Flood",color:"var(--info, #2196f3)",dash:!1},{key:"sent_direct",label:"Sent · Direct",color:"var(--info, #2196f3)",dash:!0},{key:"recv_flood",label:"Recv · Flood",color:"var(--good, #4caf50)",dash:!1},{key:"recv_direct",label:"Recv · Direct",color:"var(--good, #4caf50)",dash:!0},{key:"errors",label:"Errors",color:"var(--bad, #f44336)",dash:!1}];let xh=class extends hd{constructor(){super(...arguments),this.data=[],this.width=700,this.height=170,this.timeRange=48,this._hoverIndex=null,this._onPointerMove=e=>{const t=this._indexFromEvent(e);null!=t&&t!==this._hoverIndex&&(this._hoverIndex=t)},this._onPointerDown=e=>{const t=this._indexFromEvent(e);null!=t&&(this._hoverIndex=t===this._hoverIndex?null:t)},this._onPointerLeave=e=>{"mouse"===e.pointerType&&(this._hoverIndex=null)}}render(){return this.data&&0!==this.data.length?jl(Gt||(Gt=tl`
      <div class="chart-container">
        <div class="plot">
          ${0}
          ${0}
        </div>
        <div class="legend">
          ${0}
        </div>
      </div>
    `),this._renderChart(),null!=this._hoverIndex?this._renderTooltip():Xl,_h.map(e=>jl(Wt||(Wt=tl`<div class="legend-item">
              <span class="legend-line ${0}"
                    style="border-top-color:${0}"></span>${0}
            </div>`),e.dash?"dashed":"",e.color,e.label))):Xl}_timeLabel(e,t){const i=Math.round((t-e)/36e5);return i<=0?"now":`-${i}h`}_fmtValue(e){return"number"==typeof e&&isFinite(e)?0===e?"0":e<1?e.toFixed(2):e.toFixed(1):"—"}_geom(){const e=this.width,t=this.height,i=e-40-12,o=t-12-22;let r=0;for(const e of this.data)for(const t of _h){const i=e.values[t.key];"number"==typeof i&&isFinite(i)&&(r=Math.max(r,i))}r<=0&&(r=1);const s=Date.now(),a=36e5*this.timeRange,n=s-a;return{padL:40,padR:12,padT:12,padB:22,w:e,h:t,cw:i,ch:o,maxV:r,now:s,range:a,oldest:n,xScale:e=>40+(e-n)/a*i,yScale:e=>12+o-e/r*o}}_nearestBucket(e){const{xScale:t}=this._geom();let i=-1,o=1/0;for(let r=0;r<this.data.length;r++){const s=Math.abs(t(this.data[r].timestamp)-e);s<o&&(o=s,i=r)}return i}_indexFromEvent(e){const t=this.renderRoot.querySelector("svg");if(!t||0===this.data.length)return null;const i=t.getBoundingClientRect();if(0===i.width)return null;const o=(e.clientX-i.left)/i.width*this.width;return this._nearestBucket(o)}closeTooltip(){this._hoverIndex=null}_renderChart(){const e=this._geom(),{padL:t,padR:i,padT:o,padB:r,w:s,h:a,ch:n,maxV:l,now:d,range:c,oldest:h,xScale:p,yScale:u}=e,g=[0,l/2,l].map(e=>{const o=u(e);return Gl(Xt||(Xt=tl`
        <line x1="${0}" y1="${0}" x2="${0}" y2="${0}"
          stroke="var(--divider-color,#e0e0e0)" stroke-dasharray="4,4" opacity="0.3" />
        <text x="${0}" y="${0}" font-size="9" text-anchor="end"
          fill="var(--secondary-text-color,#727272)">${0}</text>`),t,o,s-i,o,t-6,o+3,e<1?e.toFixed(1):Math.round(e))}),m=[h,h+c/2,d].map(e=>Gl(Yt||(Yt=tl`
        <text x="${0}" y="${0}" font-size="9" text-anchor="middle"
          fill="var(--secondary-text-color,#727272)">${0}</text>`),p(e),a-r+14,this._timeLabel(e,d))),v=_h.map(e=>{const t=this.data.filter(t=>"number"==typeof t.values[e.key]&&isFinite(t.values[e.key])).map(t=>`${p(t.timestamp).toFixed(1)},${u(t.values[e.key]).toFixed(1)}`);if(0===t.length)return Gl(Qt||(Qt=tl``));if(1===t.length){const[i,o]=t[0].split(",");return Gl(Jt||(Jt=tl`<circle cx="${0}" cy="${0}" r="2" fill="${0}" />`),i,o,e.color)}return Gl(Zt||(Zt=tl`<polyline points="${0}" fill="none" stroke="${0}"
        stroke-width="1.5" stroke-dasharray="${0}"
        stroke-linecap="round" stroke-linejoin="round" />`),t.join(" "),e.color,e.dash?"5,3":"none")});let f=Gl(ei||(ei=tl``));if(null!=this._hoverIndex&&this._hoverIndex<this.data.length){const e=this.data[this._hoverIndex],t=p(e.timestamp),i=_h.map(i=>{const o=e.values[i.key];return"number"==typeof o&&isFinite(o)?Gl(ii||(ii=tl`<circle cx="${0}" cy="${0}" r="3" fill="${0}"
          stroke="var(--card-background-color,#fff)" stroke-width="1" />`),t,u(o),i.color):Gl(ti||(ti=tl``))});f=Gl(oi||(oi=tl`
        <line x1="${0}" y1="${0}" x2="${0}" y2="${0}"
          stroke="var(--primary-text-color,#888)" stroke-width="1" opacity="0.35" />
        ${0}`),t,o,t,a-r,i)}return Gl(ri||(ri=tl`
      <svg viewBox="0 0 ${0} ${0}" xmlns="http://www.w3.org/2000/svg" role="img"
           aria-label="Message rate over the last ${0} hours"
           @pointermove="${0}"
           @pointerdown="${0}"
           @pointerleave="${0}">
        ${0}
        <line x1="${0}" y1="${0}" x2="${0}" y2="${0}"
          stroke="var(--divider-color,#e0e0e0)" stroke-width="1" />
        <line x1="${0}" y1="${0}" x2="${0}" y2="${0}"
          stroke="var(--divider-color,#e0e0e0)" stroke-width="1" />
        ${0}
        ${0}
        ${0}
        <text x="${0}" y="${0}" font-size="9"
          fill="var(--secondary-text-color,#727272)">msg/min</text>
        <rect x="${0}" y="${0}" width="${0}" height="${0}"
          fill="transparent" style="pointer-events:all" />
      </svg>`),s,a,this.timeRange,this._onPointerMove,this._onPointerDown,this._onPointerLeave,g,t,o,t,a-r,t,a-r,s-i,a-r,v,f,m,t,o-2,t,o,e.cw,n)}_renderTooltip(){const e=this._hoverIndex;if(null==e||e>=this.data.length)return Xl;const t=this._geom(),i=this.data[e],o=t.xScale(i.timestamp)/t.w*100,r=o>55,s=new Date(i.timestamp).toLocaleString([],{weekday:"short",hour:"2-digit",minute:"2-digit"}),a=r?`left:${o}%; transform:translateX(calc(-100% - 8px));`:`left:${o}%; transform:translateX(8px);`;return jl(si||(si=tl`
      <div class="tooltip" style="${0}">
        <div class="tt-head">${0} · msg/min</div>
        ${0}
      </div>
    `),a,s,_h.map(e=>jl(ai||(ai=tl`<div class="tt-row">
            <span class="sw ${0}" style="border-top-color:${0}"></span>
            <span class="lbl">${0}</span>
            <span class="val">${0}</span>
          </div>`),e.dash?"dashed":"",e.color,e.label,this._fmtValue(i.values[e.key]))))}};xh.styles=ll(ni||(ni=tl`
    :host { display: block; width: 100%; }
    svg { width: 100%; height: auto; display: block; touch-action: pan-y; }
    .chart-container {
      width: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--input-bg);
      padding: 10px 12px;
      box-sizing: border-box;
    }
    /* Shrink-wraps the SVG so the tooltip can be positioned in % of the SVG
       box — percentages map exactly because the SVG fills this wrapper, with
       no dependence on the rendered scale factor. */
    .plot { position: relative; }
    .tooltip {
      position: absolute;
      top: 4px;
      z-index: 2;
      pointer-events: none;
      background: var(--card-background-color, var(--input-bg, #fff));
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      padding: 6px 8px;
      font-size: 11px;
      color: var(--primary-text-color, #212121);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
      white-space: nowrap;
    }
    .tt-head {
      font-weight: 600;
      margin-bottom: 4px;
      color: var(--secondary-text-color, #727272);
    }
    /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
       and Chrome 84). */
    .tt-row { display: flex; align-items: center; line-height: 1.5; }
    .tt-row > * + * { margin-left: 6px; }
    .tt-row .sw {
      display: inline-block;
      width: 12px;
      height: 0;
      border-top: 2px solid;
      flex-shrink: 0;
    }
    .tt-row .sw.dashed { border-top-style: dashed; }
    .tt-row .lbl { flex: 1; padding-right: 8px; }
    .tt-row .val { font-variant-numeric: tabular-nums; text-align: right; }
    /* A wrapping row: each item carries the space on its left and top and
       the row pulls back by the same amount (6px - 14px = -8px on top). */
    .legend {
      display: flex;
      flex-wrap: wrap;
      margin: -8px 0 0 -14px;
    }
    .legend > * { margin: 14px 0 0 14px; }
    .legend-item {
      display: flex;
      align-items: center;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    /* The line swatch is followed by a text label. */
    .legend-item > .legend-line { margin-right: 6px; }
    .legend-line {
      display: inline-block;
      width: 16px;
      height: 0;
      border-top: 2px solid;
      flex-shrink: 0;
    }
    .legend-line.dashed { border-top-style: dashed; }
  `)),il([rc({type:Array})],xh.prototype,"data",void 0),il([rc({type:Number})],xh.prototype,"width",void 0),il([rc({type:Number})],xh.prototype,"height",void 0),il([rc({type:Number})],xh.prototype,"timeRange",void 0),il([sc()],xh.prototype,"_hoverIndex",void 0),xh=il([tc("meshcore-message-rate-chart")],xh);const wh="meshcore-chat:message-activity",kh="Message activity graph";let $h=class extends hd{constructor(){super(...arguments),this.entities=[],this.hiddenCount=0,this.activityChartHideable=!1,this.activityChartHidden=!1,this._rateHistory=[],this._rateHistoryKey=null}render(){if(!this.hass||!this.device)return Xl;const e=new Set,t=this._renderHeroTiles(e),i=this._buildGroups(e);return jl(li||(li=tl`
      <div class="hero-row">
        ${0}
      </div>

      ${0}

      ${0}
    `),t,this._renderMessageActivityCard(),i.length>0?jl(di||(di=tl`
          <div class="subsection-label">
            Sensors${0}
          </div>

          <div class="sensor-grid">
            ${0}
          </div>`),this.hiddenCount>0?jl(ci||(ci=tl`<span class="hidden-suffix">(${0} hidden)</span>`),this.hiddenCount):Xl,i.map(e=>this._renderGroup(e))):Xl)}updated(e){var t;if(!this.hass||!this.device)return;if(!(e.has("hass")||e.has("device")||e.has("entities")||e.has("activityChartHidden")))return;if(this.activityChartHidden)return void((null!==this._rateHistoryKey||this._rateHistory.length)&&(this._rateHistoryKey=null,this._rateHistory=[]));const i=this._findEntityIdMatching("nb_sent"),o=null!==(t=null==i?void 0:i.entity_id)&&void 0!==t?t:null;o&&o!==this._rateHistoryKey?(this._rateHistoryKey=o,this._fetchRateHistory()):o||null===this._rateHistoryKey||(this._rateHistoryKey=null,this._rateHistory=[])}_deriveRateId(e,t){return e.replace(`_${t}_`,`_${t}_rate_`)}async _fetchRateHistory(){if(!this.hass)return;const e=[["sent_flood","sent_flood"],["sent_direct","sent_direct"],["recv_flood","recv_flood"],["recv_direct","recv_direct"],["errors","recv_errors"]],t=[];for(const[i,o]of e){const e=this._findEntityIdMatching(o);e&&t.push([i,this._deriveRateId(e.entity_id,o)])}if(0!==t.length)try{const e=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.now()-1728e5).toISOString(),end_time:(new Date).toISOString(),statistic_ids:t.map(([,e])=>e),period:"hour"}),o={};for(const[r,s]of t){const t=e[s];if(Array.isArray(t))for(const e of t){var i;if(null==e.start||null==e.mean)continue;const t=new Date(e.start).getTime();(null!==(i=o[t])&&void 0!==i?i:o[t]={})[r]=e.mean}}this._rateHistory=Object.entries(o).map(([e,t])=>({timestamp:parseInt(e,10),values:t})).sort((e,t)=>e.timestamp-t.timestamp)}catch(e){this._rateHistory=[]}else this._rateHistory=[]}_renderMessageActivityCard(){if(this.activityChartHidden||!this._rateHistory.length)return Xl;const e=jl(hi||(hi=tl`
      <div class="subsection-label">Message activity (48h)</div>
      <meshcore-message-rate-chart .data=${0}></meshcore-message-rate-chart>
    `),this._rateHistory);return this.activityChartHideable?jl(pi||(pi=tl`
      <div class="activity-chart"
           @contextmenu=${0}
           ${0}>
        ${0}
      </div>
    `),e=>this._fireActivityChartMenu(e),hh(()=>this._fireActivityChartMenu(void 0)),e):e}_fireActivityChartMenu(e){var t;null==e||e.preventDefault(),null===(t=this.renderRoot.querySelector("meshcore-message-rate-chart"))||void 0===t||t.closeTooltip(),this.dispatchEvent(new CustomEvent("tile-context-menu",{detail:{entityId:wh,label:kh},bubbles:!0,composed:!0}))}_renderHeroTiles(e){const t=this.device;return"companion"===t.type?this._renderCompanionHero(e):"repeater"===t.type?this._renderRepeaterHero(e):this._renderClientHero(e)}_renderRepeaterHero(e){return jl(ui||(ui=tl`
      ${0}
      ${0}
      ${0}
      ${0}
      ${0}
      ${0}
    `),this._renderBatteryTile(),this._renderSignalTile(),this._renderRadioActivityTile(),this._renderMessagesSentTile(e),this._renderMessagesReceivedTile(e),this._renderRequestsTile(e))}_renderClientHero(e){return jl(gi||(gi=tl`
      ${0}
      ${0}
      ${0}
    `),this._renderBatteryTile(),this._renderSignalTile(),this._renderRequestsTile(e))}_renderCompanionHero(e){return jl(mi||(mi=tl`
      ${0}
      ${0}
      ${0}
      ${0}
      ${0}
      ${0}
    `),this._renderBatteryTile(),this._renderSignalTile(),this._renderCompanionRadioActivityTile(),this._renderMessagesSentTile(e),this._renderMessagesReceivedTile(e),this._renderLocationTile())}_renderBatteryTile(){var e,t;const i=this._findByMetric("battery_pct");if(!i)return Xl;if("unknown"===(null===(e=this.hass)||void 0===e||null===(e=e.states[i.entity_id])||void 0===e?void 0:e.state))return Xl;const o=this._readNumber(i.entity_id),r=null!==(t=this._findEntityIdMatching("battery_voltage"))&&void 0!==t?t:this._findEntityByLabel("Voltage"),s=r?this._readNumber(r.entity_id):NaN,a=vh("battery_pct",o);return jl(vi||(vi=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Battery${0}</span>
          <span class="status-dot ${0}"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">
            ${0}<span class="unit">%</span>
          </span>
          ${0}
        </div>
        <meshcore-stat-bar
          .value=${0}
          .min=${0}
          .max=${0}
          .band=${0}>
        </meshcore-stat-bar>
      </div>
    `),()=>this._fireMoreInfo(i.entity_id),this._renderInfoTip(a),a.band,this._formatNumber(o,0),Number.isFinite(s)?jl(fi||(fi=tl`<span class="secondary">· ${0} V</span>`),s.toFixed(3)):Xl,o,0,100,a.band)}_renderSignalTile(){const e=this._findByMetric("rssi");if(!e)return Xl;const t=this._readNumber(e.entity_id),i=this._findByMetric("snr"),o=i?this._readNumber(i.entity_id):NaN,r=vh("rssi",t);return jl(yi||(yi=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Last message strength${0}</span>
          <span class="status-dot ${0}"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">
            ${0}<span class="unit">dBm</span>
          </span>
          ${0}
        </div>
        <meshcore-stat-bar
          .value=${0}
          .min=${0}
          .max=${0}
          .band=${0}>
        </meshcore-stat-bar>
      </div>
    `),()=>this._fireMoreInfo(e.entity_id),this._renderInfoTip(r),r.band,this._formatNumber(t,0),Number.isFinite(o)?jl(bi||(bi=tl`<span class="secondary">· SNR ${0} dB</span>`),o.toFixed(1)):Xl,t,-130,-30,r.band)}_renderRadioActivityTile(){const e=this._findByMetric("tx_airtime_util"),t=this._findByMetric("rx_airtime_util");if(!e&&!t)return Xl;const i=e?this._readNumber(e.entity_id):0,o=t?this._readNumber(t.entity_id):0,r=Number.isFinite(i)?Math.max(0,i):0,s=Number.isFinite(o)?Math.max(0,o):0,a=Math.max(0,100-r-s),n=vh("tx_airtime_util",r).band,l=vh("rx_airtime_util",s).band,d=this._worseBand(n,l),c=[{value:r,label:`TX ${r.toFixed(1)}%`,kind:"tx"},{value:s,label:`RX ${s.toFixed(1)}%`,kind:"rx"},{value:a,label:`Idle ${a.toFixed(1)}%`,kind:"idle"}],h=r+s;return jl(_i||(_i=tl`
      <div class="hero-tile"
           @click=${0}>
        <div class="hero-tile-head">
          <span>Radio activity${0}</span>
          <span class="status-dot ${0}"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">${0}<span class="unit">%</span></span>
        </div>
        <div class="ra-bar-wrap">
          <meshcore-stacked-bar
            .segments=${0}
            .total=${0}
            .legend=${0}>
          </meshcore-stacked-bar>
          <div class="ra-legend">
            ${0}
            ${0}
            <span class="ra-legend-item">
              <span class="legend-swatch idle"></span>Idle ${0}%
            </span>
          </div>
        </div>
      </div>
    `),()=>e&&this._fireMoreInfo(e.entity_id),this._renderInfoTip({band:d,fillPct:0,tooltip:"Half-duplex composition over the last reporting interval. The radio can transmit OR receive, never both. TX above 10% indicates duty-cycle pressure; sustained TX+RX above 30% means the channel is congested."}),d,h.toFixed(1),c,100,"none",e?jl(xi||(xi=tl`<span class="ra-legend-item" @click=${0}>
                  <span class="legend-swatch tx"></span>TX ${0}%
                </span>`),t=>{t.stopPropagation(),e&&this._fireMoreInfo(e.entity_id)},r.toFixed(1)):jl(wi||(wi=tl`<span class="ra-legend-item">
                  <span class="legend-swatch tx"></span>TX ${0}%
                </span>`),r.toFixed(1)),t?jl(ki||(ki=tl`<span class="ra-legend-item" @click=${0}>
                  <span class="legend-swatch rx"></span>RX ${0}%
                </span>`),e=>{e.stopPropagation(),t&&this._fireMoreInfo(t.entity_id)},s.toFixed(1)):jl($i||($i=tl`<span class="ra-legend-item">
                  <span class="legend-swatch rx"></span>RX ${0}%
                </span>`),s.toFixed(1)),a.toFixed(1))}_renderMessagesSentTile(e){const t=this._findEntityIdMatching("nb_sent"),i=this._findEntityIdMatching("sent_flood"),o=this._findEntityIdMatching("sent_direct");if(!t||!i&&!o)return Xl;const r=this._readNumber(t.entity_id),s=i?this._readNumber(i.entity_id):0,a=o?this._readNumber(o.entity_id):0,n=[{value:s,label:`Flood ${s}`,kind:"flood"},{value:a,label:`Direct ${a}`,kind:"direct"}];return e.add(t.entity_id),i&&e.add(i.entity_id),o&&e.add(o.entity_id),jl(Ci||(Ci=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Messages Sent${0}</span>
          <span class="status-dot info"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">${0}</span>
        </div>
        <meshcore-stacked-bar
          .segments=${0}
          .legend=${0}>
        </meshcore-stacked-bar>
      </div>
    `),()=>this._fireMoreInfo(t.entity_id),this._renderInfoTip({band:"info",fillPct:0,tooltip:"Messages sent (lifetime), split by send mode:\n• Flood — broadcast retransmits visible to all neighbours.\n• Direct — routed point-to-point along a path."}),this._formatCount(r),n,"inline")}_renderMessagesReceivedTile(e){const t=this._findEntityIdMatching("nb_recv"),i=this._findEntityIdMatching("recv_flood"),o=this._findEntityIdMatching("recv_direct"),r=this._findEntityIdMatching("flood_dups"),s=this._findEntityIdMatching("direct_dups");if(!t||!i&&!o)return Xl;const a=this._readNumber(t.entity_id),n=i?this._readNumber(i.entity_id):0,l=o?this._readNumber(o.entity_id):0,d=[{value:n,label:`Flood ${n}`,kind:"flood"},{value:l,label:`Direct ${l}`,kind:"direct"}],c=r?this._readNumber(r.entity_id):0,h=s?this._readNumber(s.entity_id):0,p=(Number.isFinite(c)?c:0)+(Number.isFinite(h)?h:0),u=a>0?p/a*100:0;e.add(t.entity_id),i&&e.add(i.entity_id),o&&e.add(o.entity_id),r&&e.add(r.entity_id),s&&e.add(s.entity_id);const g=this._findEntityIdMatching("recv_errors"),m=g?this._readNumber(g.entity_id):NaN,v=Number.isFinite(m)?m:0,f=a+v,y=f>0?v/f*100:0;return g&&e.add(g.entity_id),jl(Si||(Si=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Messages Received${0}</span>
          <span class="status-dot info"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">${0}</span>
        </div>
        <meshcore-stacked-bar
          .segments=${0}
          .legend=${0}>
        </meshcore-stacked-bar>
        ${0}
        ${0}
        <div class="msg-legend">
          <span><span class="msg-swatch flood"></span>Flood ${0}</span>
          <span><span class="msg-swatch direct"></span>Direct ${0}</span>
          ${0}
          ${0}
        </div>
      </div>
    `),()=>this._fireMoreInfo(t.entity_id),this._renderInfoTip({band:"info",fillPct:0,tooltip:"Messages received (lifetime), split by receive mode:\n• Flood — broadcast packets received from neighbours.\n• Direct — routed packets where this node is on the path.\n\nEach bar below is a percentage of its own total:\n• Red = receive errors (CRC failures), as a share of all reception attempts (received + errors) — i.e. the error rate.\n• Amber = duplicate receptions, as a share of received messages (duplicates are a subset of received).\n\nBoth are context only, not banded — in a flooding mesh every active neighbour retransmits the same flood once, so a high duplicate ratio is normal (a 2-neighbour repeater sees ~50%, a 3-neighbour ~67%, etc.)."}),this._formatCount(a),d,"none",v>0?jl(Mi||(Mi=tl`<div class="err-line"
                      title="Receive errors (CRC failures): ${0} — ${0}% of reception attempts (received + errors)">
              <div class="err-line-fill" style="width:${0}%"></div>
            </div>`),v,y.toFixed(1),Math.min(100,y).toFixed(1)):Xl,p>0?jl(Ai||(Ai=tl`<div class="dup-line"
                      title="Duplicate receptions: ${0} — ${0}% of received messages">
              <div class="dup-line-fill" style="width:${0}%"></div>
            </div>`),p,u.toFixed(1),Math.min(100,u).toFixed(1)):Xl,n,l,v>0?jl(Ii||(Ii=tl`<span><span class="msg-swatch error"></span>Error ${0}</span>`),v):Xl,p>0?jl(Ti||(Ti=tl`<span><span class="msg-swatch dup"></span>Dup ${0}</span>`),p):Xl)}_renderRequestsTile(e){const t=this._findEntityIdMatching("request_succ"),i=this._findEntityIdMatching("request_fail");if(!t||!i)return Xl;const o=this._readNumber(t.entity_id),r=this._readNumber(i.entity_id),s=o+r,a=s>0?o/s*100:0,n=s>=50?vh("request_success_rate",a):{band:"info",fillPct:0,tooltip:""},l=[{value:o,label:`OK ${o}`,kind:"success"},{value:r,label:`Fail ${r}`,kind:"failure"}];return e.add(t.entity_id),e.add(i.entity_id),jl(Oi||(Oi=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Requests${0}</span>
          <span class="status-dot ${0}"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">${0}</span>
          ${0}
        </div>
        <meshcore-stacked-bar
          .segments=${0}
          .legend=${0}>
        </meshcore-stacked-bar>
      </div>
    `),()=>this._fireMoreInfo(t.entity_id),this._renderInfoTip({...n,tooltip:"Outgoing requests this node initiated (login, telemetry, neighbour query) and how they resolved. Success rate bands: Green > 90%, Yellow 70–90%, Red < 70%, with a minimum sample of 50 attempts to colour. Below the floor, the bar stays neutral — too few samples to judge."}),n.band,s>0?`${a.toFixed(0)}%`:"—",s>0?jl(Ri||(Ri=tl`<span class="secondary">· ${0} attempt${0}</span>`),s,1===s?"":"s"):Xl,l,"inline")}_formatCount(e){return Number.isFinite(e)?Math.round(e).toLocaleString():"—"}_renderLocationTile(){const e=this._findEntityIdMatching("latitude"),t=this._findEntityIdMatching("longitude");let i=e?this._readNumber(e.entity_id):NaN,o=t?this._readNumber(t.entity_id):NaN,r="entity";!Number.isFinite(i)&&Number.isFinite(this.fallbackLatitude)&&(i=this.fallbackLatitude,r="fallback"),!Number.isFinite(o)&&Number.isFinite(this.fallbackLongitude)&&(o=this.fallbackLongitude,r="fallback");const s=Number.isFinite(i)&&Number.isFinite(o)&&(0!==i||0!==o);if(!s)return Xl;let a=null;if("entity"===r&&e){var n;const t=null===(n=this.hass)||void 0===n||null===(n=n.states[e.entity_id])||void 0===n?void 0:n.last_updated;if(t){const e=new Date(t);Number.isNaN(e.getTime())||(a=e)}}else"fallback"===r&&Number.isFinite(this.fallbackUpdated)&&(a=new Date(1e3*this.fallbackUpdated));const l=s&&a?this._formatRelativeTime(a):"";return jl(Fi||(Fi=tl`
      <div class="hero-tile" @click=${0}>
        <div class="hero-tile-head">
          <span>Location${0}</span>
        </div>
        <div class="hero-tile-value">
          ${0}
        </div>
        ${0}
      </div>
    `),()=>{e&&this._fireMoreInfo(e.entity_id)},"fallback"===r?jl(zi||(zi=tl`<span style="opacity:0.55;text-transform:none;letter-spacing:0;font-size:10px;margin-left:4px;">via contact</span>`)):Xl,s?jl(Di||(Di=tl`<span class="coord-pair">
                ${0}, ${0}
              </span>`),i.toFixed(4),o.toFixed(4)):jl(Ei||(Ei=tl`<span class="primary">—</span>`)),l?jl(Ni||(Ni=tl`<div class="loc-updated">Updated ${0}</div>`),l):Xl)}_formatRelativeTime(e){const t=(Date.now()-e.getTime())/1e3;return!Number.isFinite(t)||t<0||t<60?"just now":t<3600?`${Math.floor(t/60)} min ago`:t<86400?`${Math.floor(t/3600)} h ago`:`${Math.floor(t/86400)} d ago`}_renderCompanionRadioActivityTile(){const e=this._findEntityIdMatching("tx_airtime"),t=this._findEntityIdMatching("rx_airtime"),i=this._findByMetric("uptime_hours");if(!e&&!t||!i)return Xl;const o=this._readUptimeMinutes(i);if(!Number.isFinite(o)||o<=0)return Xl;const r=e?this._readNumber(e.entity_id):0,s=t?this._readNumber(t.entity_id):0;if(!Number.isFinite(r)&&!Number.isFinite(s))return Xl;const a=e=>Number.isFinite(e)?Math.min(100,Math.max(0,e/o*100)):0,n=a(r),l=a(s),d=Math.max(0,100-n-l),c=vh("tx_airtime_util",n).band,h=vh("rx_airtime_util",l).band,p=this._worseBand(c,h),u=[{value:n,label:`TX ${n.toFixed(1)}%`,kind:"tx"},{value:l,label:`RX ${l.toFixed(1)}%`,kind:"rx"},{value:d,label:`Idle ${d.toFixed(1)}%`,kind:"idle"}],g=n+l;return jl(Li||(Li=tl`
      <div class="hero-tile"
           @click=${0}>
        <div class="hero-tile-head">
          <span>Radio activity${0}</span>
          <span class="status-dot ${0}"></span>
        </div>
        <div class="hero-tile-value">
          <span class="primary">${0}<span class="unit">%</span></span>
        </div>
        <div class="ra-bar-wrap">
          <meshcore-stacked-bar
            .segments=${0}
            .total=${0}
            .legend=${0}>
          </meshcore-stacked-bar>
          <div class="ra-legend">
            ${0}
            ${0}
            <span class="ra-legend-item">
              <span class="legend-swatch idle"></span>Idle ${0}%
            </span>
          </div>
        </div>
      </div>
    `),()=>e&&this._fireMoreInfo(e.entity_id),this._renderInfoTip({band:p,fillPct:0,tooltip:"Lifetime-average half-duplex composition: cumulative TX / RX airtime divided by uptime since the node last booted. The radio can transmit OR receive, never both. Unlike a managed repeater (which reports utilisation over the last interval), the companion exposes only cumulative airtime, so this is a long-run average and will not reflect short recent bursts."}),p,g.toFixed(1),u,100,"none",e?jl(Pi||(Pi=tl`<span class="ra-legend-item" @click=${0}>
                  <span class="legend-swatch tx"></span>TX ${0}%
                </span>`),t=>{t.stopPropagation(),e&&this._fireMoreInfo(e.entity_id)},n.toFixed(1)):jl(Hi||(Hi=tl`<span class="ra-legend-item">
                  <span class="legend-swatch tx"></span>TX ${0}%
                </span>`),n.toFixed(1)),t?jl(qi||(qi=tl`<span class="ra-legend-item" @click=${0}>
                  <span class="legend-swatch rx"></span>RX ${0}%
                </span>`),e=>{e.stopPropagation(),t&&this._fireMoreInfo(t.entity_id)},l.toFixed(1)):jl(Bi||(Bi=tl`<span class="ra-legend-item">
                  <span class="legend-swatch rx"></span>RX ${0}%
                </span>`),l.toFixed(1)),d.toFixed(1))}_readUptimeMinutes(e){var t,i;const o=this._readNumber(e.entity_id);if(!Number.isFinite(o))return NaN;switch(null!==(t=null===(i=this.hass)||void 0===i||null===(i=i.states[e.entity_id])||void 0===i||null===(i=i.attributes)||void 0===i?void 0:i.unit_of_measurement)&&void 0!==t?t:""){case"d":return 1440*o;case"h":return 60*o;case"min":return o;default:return o/60}}_buildGroups(e){var t;const i={"Radio · live":[],"Radio · configuration":[],Status:[],Identity:[]};for(const t of this.entities)e.has(t.entity_id)||this._isHeroDuplicate(t)||i[this._groupOf(t)].push(this._renderRow(t));const o="companion"===(null===(t=this.device)||void 0===t?void 0:t.type),r=["Radio · configuration","Identity"];return Object.entries(i).filter(([e,t])=>!(0===t.length||o&&r.includes(e))).map(([e,t])=>({name:e,rows:t}))}_isHeroDuplicate(e){return"battery_pct"===e.metricKey||2===e.sortOrder||"snr"===e.metricKey||"rssi"===e.metricKey||"uptime_hours"===e.metricKey||"tx_airtime_util"===e.metricKey||"rx_airtime_util"===e.metricKey||"Airtime"===e.label||"RX Airtime"===e.label}_groupOf(e){const t=e.entity_id,i=e.sortOrder;return e.booleanProblem||2===i?"Status":6===i?"Radio · configuration":4===i||5===i||9===i||10===i||11===i||12===i||t.includes("noise_floor")||t.includes("tx_queue")?"Radio · live":t.includes("frequency")||t.includes("bandwidth")||t.includes("spreading_factor")||t.includes("rate_limiter")?"Radio · configuration":t.includes("hop_count")||t.includes("out_path")||t.includes("last_seen")||t.includes("last_advert")||3===i||8===i||7===i?"Status":"Identity"}_renderGroup(e){return jl(Vi||(Vi=tl`
      <div class="group-label">${0}</div>
      ${0}
    `),e.name,e.rows)}_renderRow(e){var t,i,o,r,s;if(e.booleanProblem){var a;const t=null===(a=this.hass)||void 0===a||null===(a=a.states[e.entity_id])||void 0===a?void 0:a.state,i=void 0===t||"unknown"===t||"unavailable"===t,o="on"===t,r=i?"info":o?"bad":"good";return jl(Ki||(Ki=tl`
        <div class="sensor-item"
             @click=${0}
             @contextmenu=${0}
             ${0}>
          <span class="status-dot ${0}"></span>
          <span class="si-label">${0}</span>
          <span class="si-value">${0}</span>
          <span class="si-bar"></span>
        </div>
      `),()=>this._fireMoreInfo(e.entity_id),t=>this._fireContextMenu(t,e),hh(()=>this._fireContextMenu(void 0,e)),r,e.label,i?"—":o?"Detected":"OK")}const n=this._readNumber(e.entity_id),l=null===(t=this.hass)||void 0===t?void 0:t.states[e.entity_id],d=null!==(i=null==l||null===(o=l.attributes)||void 0===o?void 0:o.unit_of_measurement)&&void 0!==i?i:"",c=e.metricKey?this._evaluateForRow(e.metricKey,n,e):null,h=null!==(r=null==c?void 0:c.band)&&void 0!==r?r:"info",p=e.staticTooltip||(null==c?void 0:c.tooltip)||"",u=p?{band:h,fillPct:null!==(s=null==c?void 0:c.fillPct)&&void 0!==s?s:0,tooltip:p,source:null==c?void 0:c.source}:null,g=this._formatRowValue(e,n,null==l?void 0:l.state);return jl(Ui||(Ui=tl`
      <div class="sensor-item"
           @click=${0}
           @contextmenu=${0}
           ${0}>
        <span class="status-dot ${0}"></span>
        <span class="si-label">
          ${0}${0}
        </span>
        <span class="si-value">
          ${0}${0}
        </span>
        <span class="si-bar">
          ${0}
        </span>
      </div>
    `),()=>this._fireMoreInfo(e.entity_id),t=>this._fireContextMenu(t,e),hh(()=>this._fireContextMenu(void 0,e)),h,e.label,u?this._renderInfoTip(u):Xl,g,d?jl(ji||(ji=tl`<span class="unit">${0}</span>`),d):Xl,c&&e.metricKey?jl(Gi||(Gi=tl`<meshcore-stat-bar
                .value=${0}
                .min=${0}
                .max=${0}
                .band=${0}>
              </meshcore-stat-bar>`),c.fillPct,0,100,h):Xl)}_evaluateForRow(e,t,i){if("uptime_hours"===e){var o,r;let s=t;switch(null!==(o=null===(r=this.hass)||void 0===r||null===(r=r.states[i.entity_id])||void 0===r||null===(r=r.attributes)||void 0===r?void 0:r.unit_of_measurement)&&void 0!==o?o:""){case"d":s=24*t;break;case"h":s=t;break;case"min":s=t/60;break;default:s=t/3600}return vh(e,s)}var s,a;return vh(e,"temperature"===e&&(null!==(s=null===(a=this.hass)||void 0===a||null===(a=a.states[i.entity_id])||void 0===a||null===(a=a.attributes)||void 0===a?void 0:a.unit_of_measurement)&&void 0!==s?s:"").includes("C")?9*t/5+32:t)}_findByMetric(e){return this.entities.find(t=>t.metricKey===e)}_findEntityIdMatching(e){return this.entities.find(t=>t.entity_id.includes(e))}_findEntityByLabel(e){return this.entities.find(t=>t.label===e)}_readNumber(e){var t;const i=null===(t=this.hass)||void 0===t?void 0:t.states[e];if(!i||"unavailable"===i.state||"unknown"===i.state)return NaN;const o=parseFloat(i.state);return Number.isFinite(o)?o:NaN}_formatNumber(e,t){return Number.isFinite(e)?e.toFixed(t):"—"}_formatRowValue(e,t,i){var o;if("unavailable"===i||"unknown"===i)return"—";if(!Number.isFinite(t))return null!=i?i:"—";const r=null===(o=this.hass)||void 0===o||null===(o=o.entities)||void 0===o||null===(o=o[e.entity_id])||void 0===o?void 0:o.display_precision;return null!=r&&r>=0?t.toFixed(r):i&&i.includes(".")?i:t.toString()}_renderInfoTip(e){var t;return e.tooltip?jl(Wi||(Wi=tl`<meshcore-info-tip
      .content=${0}
      .source=${0}>
    </meshcore-info-tip>`),e.tooltip,null!==(t=e.source)&&void 0!==t?t:""):Xl}_worseBand(e,t){const i={good:0,info:0,warn:1,bad:2};return i[e]>=i[t]?e:t}_fireMoreInfo(e){e&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_fireContextMenu(e,t){null==e||e.preventDefault(),this.dispatchEvent(new CustomEvent("tile-context-menu",{detail:{entityId:t.entity_id,label:t.label},bubbles:!0,composed:!0}))}};$h.styles=ll(Xi||(Xi=tl`
    /* container-type lets the sensor grid's @container query react to this
       card's own width rather than the raw viewport. */
    :host { display: block; container-type: inline-size; }

    /* ─── Hero row ─── */
    .hero-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      grid-gap: 12px;
      margin-bottom: 16px;
    }
    /* Flex item spacing in this component uses margins, not flex gap
       (ignored before Safari 14.1 and Chrome 84); grids use grid-gap. A
       child that has its own top margin gets it added to the 8px. */
    .hero-tile {
      background: var(--secondary-background-color, #f0f0f0);
      border-radius: 10px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      border: 1px solid transparent;
      transition: border-color 0.15s;
    }
    .hero-tile > * + * { margin-top: 8px; }
    .hero-tile > .err-line { margin-top: 11px; }
    .hero-tile > .dup-line { margin-top: 10px; }
    .hero-tile > .loc-updated { margin-top: 10px; }
    .hero-tile:hover { border-color: var(--primary-color, #03a9f4); }
    .hero-tile-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: var(--secondary-text-color);
    }
    .hero-tile-head > * + * { margin-left: 8px; }
    /* A wrapping row: each item carries 6px on its left and top, and the
       row pulls back by the same (its 8px from the tile row above is 2px
       plus the items' 6px). */
    .hero-tile-value {
      display: flex;
      align-items: baseline;
      flex-wrap: wrap;
    }
    .hero-tile > .hero-tile-value { margin: 2px 0 0 -6px; }
    .hero-tile-value > * { margin: 6px 0 0 6px; }
    .hero-tile-value .primary {
      font-size: 22px;
      font-weight: 600;
      color: var(--primary-text-color);
      line-height: 1;
    }
    .hero-tile-value .secondary {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .hero-tile-value .compact {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    /* Clickable TX/RX segments inside Radio activity hero tile */
    .ra-segment {
      cursor: pointer;
      border-radius: 3px;
      padding: 0 2px;
      transition: background 0.15s;
    }
    .ra-segment:hover {
      background: rgba(127, 127, 127, 0.18);
    }

    /* Bar + custom legend wrapper — keeps the legend tight to the bar
       (4px) regardless of the hero-tile's 8px flex-column gap, matching
       the spacing inside Messages Sent / Received tiles. */
    .ra-bar-wrap { display: block; }

    /* Radio activity legend (matches the stacked-bar inline legend
       layout used by Messages Sent / Received) */
    .ra-legend {
      display: flex;
      flex-wrap: wrap;
      margin: 0 0 0 -12px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .ra-legend > * { margin: 4px 0 0 12px; }
    .ra-legend-item {
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
    }
    .ra-legend-item > .legend-swatch { margin-right: 4px; }
    .ra-legend-item:hover {
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .legend-swatch {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    .legend-swatch.tx   { background: var(--info, #2196f3); }
    .legend-swatch.rx   { background: var(--good, #4caf50); }
    .legend-swatch.idle {
      background: var(--divider-color, #e0e0e0);
      border: 1px solid var(--secondary-text-color);
    }

    /* ─── Status dots ─── */
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
      display: inline-block;
    }
    .status-dot.good { background: var(--good, #4caf50); }
    .status-dot.warn { background: var(--warn, #ff9800); }
    .status-dot.bad  { background: var(--bad,  #f44336); }
    .status-dot.info { background: var(--info, #2196f3); }

    /* ─── Subsection label ─── */
    .subsection-label {
      font-size: 11px;
      font-weight: 600;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      margin-top: 16px;
    }
    /* A long press on a phone hides the graph: keep iOS from selecting
       text or showing its own pop-up while the finger is down. */
    .activity-chart {
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }
    .hidden-suffix {
      font-weight: 400;
      text-transform: none;
      opacity: 0.6;
      margin-left: 6px;
    }

    /* ─── Sensor grid ─── responsive: one column on a narrow card, two
       once the card is wide. The breakpoint is a @container query keyed on
       :host's inline-size, so it reacts to the card width (panel layout,
       sidebar state) rather than just the raw viewport. Category headers
       span the full width so paired sensors stay within their category. */
    .sensor-grid {
      display: grid;
      grid-template-columns: 1fr;
      grid-column-gap: 28px;
    }
    @container (min-width: 620px) {
      .sensor-grid { grid-template-columns: 1fr 1fr; }
    }
    .group-label {
      grid-column: 1 / -1;
      padding: 12px 4px 4px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color);
    }
    .sensor-item {
      display: grid;
      grid-template-columns: 14px minmax(0, 1fr) auto minmax(72px, 120px);
      align-items: center;
      grid-gap: 10px;
      padding: 8px 4px;
      border-top: 1px solid var(--divider-color);
      font-size: 13px;
      cursor: pointer;
    }
    .sensor-item:hover { background: rgba(127, 127, 127, 0.06); }
    .si-label {
      color: var(--secondary-text-color);
      min-width: 0;
      display: flex;
      align-items: center;
    }
    /* The label text is followed by an optional info tip. */
    .si-label > * { margin-left: 4px; }
    .si-value {
      color: var(--primary-text-color);
      font-weight: 500;
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .si-bar { min-width: 0; }
    .si-bar meshcore-stat-bar { width: 100%; }

    .unit {
      font-size: 11px;
      font-weight: 400;
      color: var(--secondary-text-color);
      margin-left: 2px;
    }

    .map-link {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 12px;
      background: var(--info-bg, rgba(33, 150, 243, 0.18));
      color: var(--info, #2196f3);
      font-size: 11px;
      font-weight: 500;
      text-decoration: none;
      cursor: pointer;
    }
    .map-link > * + * { margin-left: 6px; }
    .coord-pair {
      font-family: ui-monospace, 'SF Mono', Menlo, monospace;
      font-size: 13px;
      color: var(--primary-text-color);
    }
    .loc-updated {
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }

    .dup-annotation {
      font-size: 11px;
      color: var(--secondary-text-color);
      font-style: italic;
      margin-top: 2px;
    }
    .dup-annotation .num {
      font-weight: 500;
      color: var(--primary-text-color);
      font-style: normal;
    }
    /* Thin red line beneath the Messages Received composition bar showing
       the lifetime receive-error share. */
    .err-line {
      height: 3px;
      width: 100%;
      margin-top: 3px;
      background: var(--divider-color, #e0e0e0);
      border-radius: 2px;
      overflow: hidden;
      cursor: help;
    }
    .err-line-fill {
      height: 100%;
      background: var(--bad, #f44336);
    }
    /* Duplicates line — same thin track, amber fill, stacked under the
       error line. */
    .dup-line {
      height: 3px;
      width: 100%;
      margin-top: 2px;
      background: var(--divider-color, #e0e0e0);
      border-radius: 2px;
      overflow: hidden;
      cursor: help;
    }
    .dup-line-fill {
      height: 100%;
      background: var(--warning, #ff9800);
    }
    /* Unified legend beneath the Messages Received bar stack. */
    /* A wrapping row (4px between lines, 10px between items). Its top
       margin is 8px (tile row) + 5px (its own) - 4px (carried by items). */
    .msg-legend {
      display: flex;
      flex-wrap: wrap;
      margin: 1px 0 0 -10px;
      font-size: 10px;
      color: var(--secondary-text-color);
    }
    .hero-tile > .msg-legend { margin: 9px 0 0 -10px; }
    .msg-legend > span { margin: 4px 0 0 10px; }
    .msg-legend > span {
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
    }
    .msg-legend > span > .msg-swatch { margin-right: 4px; }
    .msg-swatch {
      width: 8px;
      height: 8px;
      border-radius: 2px;
      flex-shrink: 0;
    }
    .msg-swatch.flood  { background: var(--info, #2196f3); }
    .msg-swatch.direct { background: var(--good, #4caf50); }
    .msg-swatch.error  { background: var(--bad, #f44336); }
    .msg-swatch.dup    { background: var(--warning, #ff9800); }
  `)),il([rc({type:Object})],$h.prototype,"hass",void 0),il([rc({type:Object})],$h.prototype,"device",void 0),il([rc({type:Array})],$h.prototype,"entities",void 0),il([rc({type:Number})],$h.prototype,"hiddenCount",void 0),il([rc({type:Number})],$h.prototype,"fallbackLatitude",void 0),il([rc({type:Number})],$h.prototype,"fallbackLongitude",void 0),il([rc({type:Number})],$h.prototype,"fallbackUpdated",void 0),il([rc({type:Boolean})],$h.prototype,"activityChartHideable",void 0),il([rc({type:Boolean})],$h.prototype,"activityChartHidden",void 0),il([sc()],$h.prototype,"_rateHistory",void 0),$h=il([tc("meshcore-node-summary")],$h);let Ch=class extends hd{constructor(){super(...arguments),this.data=[],this.neighbors=[],this.width=600,this.height=200,this.timeRange=24,this.COLORS=["#FF6B6B","#4ECDC4","#FFE66D","#95E1D3","#C7CEEA","#FF8B94","#B5EAD7","#FFB7B2"]}render(){if(!this.data||0===this.data.length||0===this.neighbors.length)return jl(Yi||(Yi=tl`
        <div class="chart-container">
          <div class="empty-state">No data available</div>
        </div>
      `));const e=this._renderChart();return jl(Qi||(Qi=tl`
      <div class="chart-container">
        ${0}
        <div class="legend">
          <div class="legend-items">
            ${0}
          </div>
        </div>
      </div>
    `),e,this.neighbors.map((e,t)=>{const i=this.COLORS[t%this.COLORS.length];return jl(Ji||(Ji=tl`
                <div class="legend-item">
                  <div class="legend-dot" style="background-color: ${0}"></div>
                  <span>${0}</span>
                </div>
              `),i,e)}))}_renderChart(){const e=50,t=this.width-100,i=this.height-100;let o=1/0,r=-1/0;this.data.forEach(e=>{Object.values(e.values).forEach(e=>{"number"==typeof e&&(o=Math.min(o,e),r=Math.max(r,e))})}),isFinite(o)&&isFinite(r)||(o=-10,r=20);const s=r-o,a=o-.1*s,n=r+.1*s,l=t=>this.height-e-(t-a)/(n-a)*i,d=60*this.timeRange*60*1e3,c=Date.now(),h=c-d,p=i=>e+(i-h)/d*t,u=[];for(let t=0;t<=5;t++){const i=a+t/5*(n-a),o=l(i);u.push(Gl(Zi||(Zi=tl`
          <line x1="${0}" y1="${0}" x2="${0}" y2="${0}"
            stroke="var(--divider-color, #e0e0e0)" stroke-dasharray="4,4" opacity="0.3" />
          <text x="${0}" y="${0}" font-size="10" text-anchor="end"
            fill="var(--secondary-text-color, #727272)">${0}dB</text>
        `),e,o,this.width-e,o,42,o+4,Math.round(i)))}const g=[];for(let t=0;t<=5;t++){const i=h+t/5*d,o=p(i),r=this._formatTimeLabel(i,c);g.push(Gl(eo||(eo=tl`
          <text x="${0}" y="${0}" font-size="10" text-anchor="middle"
            fill="var(--secondary-text-color, #727272)">${0}</text>
        `),o,this.height-e+16,r))}const m=this.neighbors.map((e,t)=>{const i=this.COLORS[t%this.COLORS.length],o=[];return this.data.forEach(t=>{const i=t.values[e];if("number"==typeof i&&isFinite(i)){const e=p(t.timestamp),r=l(i);o.push(`${e},${r}`)}}),0===o.length?Gl(to||(to=tl``)):Gl(io||(io=tl`
        <polyline points="${0}" fill="none" stroke="${0}"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      `),o.join(" "),i)});return Gl(oo||(oo=tl`
      <svg width="${0}" height="${0}" xmlns="http://www.w3.org/2000/svg">
        <!-- Background -->
        <rect width="${0}" height="${0}" fill="var(--input-bg)" />

        <!-- Grid lines -->
        ${0}

        <!-- Y-axis -->
        <line x1="${0}" y1="${0}" x2="${0}"
          y2="${0}" stroke="var(--divider-color, #e0e0e0)" stroke-width="1" />

        <!-- X-axis -->
        <line x1="${0}" y1="${0}"
          x2="${0}" y2="${0}"
          stroke="var(--divider-color, #e0e0e0)" stroke-width="1" />

        <!-- Data lines -->
        ${0}

        <!-- Time labels -->
        ${0}
      </svg>
    `),this.width,this.height,this.width,this.height,u,e,e,e,this.height-e,e,this.height-e,this.width-e,this.height-e,m,g)}_formatTimeLabel(e,t){const i=(t-e)/36e5;return i>=24?`${Math.round(i)}h ago`:0===i?"Now":`${Math.round(i)}h`}};Ch.styles=ll(ro||(ro=tl`
    :host {
      display: block;
      width: 100%;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    svg {
      width: 100%;
      height: auto;
      display: block;
    }

    .chart-container {
      width: 100%;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--input-bg);
      padding: 12px;
      box-sizing: border-box;
    }

    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }

    .legend {
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }

    /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
       and Chrome 84). The wrapping row sits inside the bordered legend so
       it can pull back by the 12px its items carry on their left and top. */
    .legend-items {
      display: flex;
      flex-wrap: wrap;
      margin: -12px 0 0 -12px;
    }

    .legend-items > * { margin: 12px 0 0 12px; }

    .legend-item {
      display: flex;
      align-items: center;
      font-size: 12px;
      color: var(--primary-text-color);
    }

    .legend-item > * + * { margin-left: 6px; }

    .legend-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
  `)),il([rc({type:Array})],Ch.prototype,"data",void 0),il([rc({type:Array})],Ch.prototype,"neighbors",void 0),il([rc({type:Number})],Ch.prototype,"width",void 0),il([rc({type:Number})],Ch.prototype,"height",void 0),il([rc({type:Number})],Ch.prototype,"timeRange",void 0),Ch=il([tc("meshcore-snr-chart")],Ch);let Sh=class extends hd{constructor(){super(),this.open=!1,this.title="Confirm",this.message="",this.confirmLabel="Confirm",this.cancelLabel="Cancel",this.dangerous=!1,this._typedValue="",oh(this,{isOpen:()=>this.open,onEscape:()=>this._onCancel()})}render(){if(!this.open)return;const e=this.requireTyped&&this._typedValue!==this.requireTyped;return jl(so||(so=tl`
      <div class="dialog-overlay" @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label=${0}>
          <div class="dialog-header">
            <div class="dialog-header-title">${0}</div>
          </div>
          <div class="dialog-body">
            <div style="margin-bottom: 16px;">${0}</div>
            ${0}
          </div>
          <div class="dialog-footer">
            <button
              class="dialog-button"
              @click=${0}>
              ${0}
            </button>
            <button
              class="dialog-button primary ${0}"
              ?disabled=${0}
              @click=${0}>
              ${0}
            </button>
          </div>
        </div>
      </div>
    `),this._onOverlayClick,this.title,this.title,this.message,this.requireTyped?jl(ao||(ao=tl`
                  <div class="form-group">
                    <label class="form-label">Type to confirm</label>
                    <input
                      type="text"
                      class="form-input"
                      placeholder="Type '${0}'"
                      .value=${0}
                      @input=${0}
                    />
                    <div class="form-description">
                      Type '${0}' to enable confirmation
                    </div>
                  </div>
                `),this.requireTyped,this._typedValue,e=>{this._typedValue=e.target.value},this.requireTyped):"",this._onCancel,this.cancelLabel,this.dangerous?"danger-button":"",e,this._onConfirm,this.confirmLabel)}_onOverlayClick(e){e.target===e.currentTarget&&this._onCancel()}_onCancel(){this._typedValue="",this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0}))}_onConfirm(){this.dispatchEvent(new CustomEvent("confirm",{bubbles:!0})),this._typedValue=""}};Sh.styles=[ac,ll(no||(no=tl`
      :host {
        display: block;
      }
    `))],il([rc({type:Boolean})],Sh.prototype,"open",void 0),il([rc({type:String})],Sh.prototype,"title",void 0),il([rc({type:String})],Sh.prototype,"message",void 0),il([rc({type:String})],Sh.prototype,"confirmLabel",void 0),il([rc({type:String})],Sh.prototype,"cancelLabel",void 0),il([rc({type:Boolean})],Sh.prototype,"dangerous",void 0),il([rc({type:String})],Sh.prototype,"requireTyped",void 0),il([sc()],Sh.prototype,"_typedValue",void 0),Sh=il([tc("meshcore-confirm-dialog")],Sh);const Mh=e=>{if(null==e)return;const t=Number(e);return Number.isFinite(t)?t:void 0},Ah=["None","Share position","Share position (2)"],Ih=["1-Byte","2-Byte","3-Byte"],Th=["Deny","Allow (Per Contact Flags)","Allow All"],Oh=[{label:"Overwrite Oldest When Full",value:1},{label:"Auto-Add Chat (Companion)",value:2},{label:"Auto-Add Repeater",value:4},{label:"Auto-Add Room Server",value:8},{label:"Auto-Add Sensor",value:16}];function Rh(e,t){const i=Mh(e);return void 0!==i&&void 0!==t[i]?t[i]:`Unknown (${e})`}const Fh=[{name:"reboot",description:"Restart the device",category:"Device Management",dangerous:!0},{name:"send_appstart",description:"Initialize connection, returns SELF_INFO with device details",category:"Device Management",responseFormat:"Device info with name, public key, radio params, location"},{name:"send_device_query",description:"Query device info (firmware, capabilities, path hash mode)",category:"Device Management",responseFormat:"Device information including firmware version and capabilities"},{name:"run_cli_command",description:'Run a text CLI command on this companion (v1.18.0+), e.g. get radio, set cad on, get tz.offset, gps (v1.19.0+). Name, radio and TX power changes made here are not shown in Home Assistant until the next device refresh; "set radio" here needs a reboot to apply',category:"Device Management",dangerous:!0,dangerMessage:"This runs any companion CLI command, including radio changes, renaming, reboot and power off.",params:[{name:"cmd",type:"string",description:'CLI command text, e.g. "get radio" or "set tz.offset -5"',required:!0}],responseFormat:'Command reply text, or "Unknown command"'},{name:"get_bat",description:"Get battery voltage and percentage",category:"Device Info",responseFormat:"Battery: {voltage}mV ({percentage}%)"},{name:"get_time",description:"Get device's current RTC time",category:"Device Info",responseFormat:"Epoch timestamp or formatted time string"},{name:"get_self_telemetry",description:"Get local device telemetry data",category:"Device Info",responseFormat:"Telemetry data including temperature, voltage, uptime"},{name:"set_time",description:"Set device RTC time",category:"Device Info",params:[{name:"val",type:"number",description:"Epoch seconds (Unix timestamp)",required:!0}]},{name:"set_radio",description:"Set radio parameters (frequency, bandwidth, spreading factor, coding rate)",category:"Radio Settings",params:[{name:"freq",type:"number",description:"Frequency in MHz (v1.15.0+ allows down to 150)",required:!0,min:150,max:1e3},{name:"bw",type:"number",description:"Bandwidth in kHz",required:!0,min:7.8,max:500},{name:"sf",type:"number",description:"Spreading factor",required:!0,min:5,max:12},{name:"cr",type:"number",description:"Coding rate",required:!0,min:5,max:8}],responseFormat:"OK - radio parameters set (reboot required)"},{name:"get_allowed_repeat_freq",description:"Get allowed repeater frequencies",category:"Radio Settings",responseFormat:"List of allowed frequency ranges"},{name:"set_tx_power",description:"Set transmit power",category:"Radio Settings",params:[{name:"val",type:"number",description:"TX power in dBm",required:!0,min:-9,max:22}],responseFormat:"OK - TX power set to {val}dBm"},{name:"set_coords",description:"Set GPS coordinates (latitude and longitude)",category:"Location",params:[{name:"lat",type:"number",description:"Latitude in decimal degrees",required:!0,min:-90,max:90},{name:"lon",type:"number",description:"Longitude in decimal degrees",required:!0,min:-180,max:180}],responseFormat:"OK - coordinates set"},{name:"set_path_hash_mode",description:"Set path hash mode (0, 1, or 2) for routing optimization",category:"Network",params:[{name:"mode",label:"Path Hash Mode",type:"select",description:"Routing path-hash width",required:!0,selectOptions:[{label:"1-Byte (0)",value:0},{label:"2-Byte (1)",value:1},{label:"3-Byte (2)",value:2}]}]},{name:"send_advert",description:"Send a local or flood advertisement",category:"Network",params:[{name:"flood",type:"boolean",description:"True for flood advert, false for local-only",required:!1,default:!1}],responseFormat:"Advertisement sent"},{name:"get_stats_core",description:"Get core mesh statistics (messages, packets, routing)",category:"Statistics",responseFormat:"Core statistics including message counts and routing info"},{name:"get_stats_radio",description:"Get radio statistics (TX/RX counts, errors, signal quality)",category:"Statistics",responseFormat:"Radio statistics including TX/RX packet counts and error rates"},{name:"get_stats_packets",description:"Get detailed packet statistics",category:"Statistics",responseFormat:"Packet-level statistics"},{name:"set_custom_var",description:"Set a custom variable (sensor data)",category:"Advanced",params:[{name:"key",type:"string",description:"Variable name",required:!0},{name:"value",type:"string",description:"Variable value",required:!0}],responseFormat:"OK - variable set"},{name:"get_custom_vars",description:"Get all custom variables",category:"Advanced",responseFormat:"Dictionary of all custom variables"},{name:"set_tuning",description:"Set timing parameters (RX delay and airtime factor)",category:"Advanced",params:[{name:"rx_dly",type:"number",description:"RX delay base",required:!0},{name:"af",type:"number",description:"Airtime factor",required:!0}]},{name:"set_name",description:"Set device name",category:"Device Info",dangerous:!0,dangerMessage:"Changing the device name will change all entity IDs. Automations, scripts, and dashboards using current entity IDs will need to be updated.",params:[{name:"name",type:"string",description:"New device name",required:!0}],responseFormat:"OK - name set to {name}"},{name:"set_multi_acks",description:"Enable or disable multi-ack mode",category:"Advanced",params:[{name:"multi_acks",label:"Multi-Acks",type:"boolean",description:"Enable multi-acks",required:!0,default:!1}]},{name:"set_advert_loc_policy",description:"Set location advertisement policy",category:"Network",params:[{name:"advert_loc_policy",label:"Location Ad Policy",type:"select",description:"Whether this companion puts its position (from GPS or set by hand) in its adverts",required:!0,selectOptions:[{label:"None (0)",value:0},{label:"Share position (1)",value:1}]}]},{name:"set_manual_add_contacts",description:"Set manual contact adding mode",category:"Advanced",params:[{name:"manual_add_contacts",label:"Manual Add Contacts",type:"boolean",description:"Enable manual contact addition (off = auto-add)",required:!0,default:!1}]},{name:"set_telemetry_mode_base",description:"Set base telemetry mode",category:"Advanced",params:[{name:"telemetry_mode_base",label:"Base Telemetry Mode",type:"select",description:"Who may read base telemetry",required:!0,selectOptions:[{label:"Deny (0)",value:0},{label:"Allow Per Contact Flags (1)",value:1},{label:"Allow All (2)",value:2}]}]},{name:"set_telemetry_mode_loc",description:"Set location telemetry mode",category:"Advanced",params:[{name:"telemetry_mode_loc",label:"Location Telemetry Mode",type:"select",description:"Who may read location telemetry",required:!0,selectOptions:[{label:"Deny (0)",value:0},{label:"Allow Per Contact Flags (1)",value:1},{label:"Allow All (2)",value:2}]}]},{name:"set_telemetry_mode_env",description:"Set environment telemetry mode",category:"Advanced",params:[{name:"telemetry_mode_env",label:"Environment Telemetry Mode",type:"select",description:"Who may read environment telemetry",required:!0,selectOptions:[{label:"Deny (0)",value:0},{label:"Allow Per Contact Flags (1)",value:1},{label:"Allow All (2)",value:2}]}]},{name:"get_channel",description:"Get channel information by index",category:"Advanced",params:[{name:"channel_idx",type:"number",description:"Channel index",required:!0}]},{name:"set_channel",description:"Set channel name and optional secret",category:"Advanced",params:[{name:"channel_idx",type:"number",description:"Channel index",required:!0},{name:"channel_name",type:"string",description:"Channel name (use # prefix for auto-derived key)",required:!0}]},{name:"export_private_key",description:"Export private key (may be disabled by firmware)",category:"Advanced",responseFormat:"Private key in hex format"},{name:"sign",description:"Sign data with the device private key",category:"Advanced",params:[{name:"data",type:"string",description:"Data to sign (hex format)",required:!0}]},{name:"send_msg",description:"Send a direct text message to a contact",category:"Messaging",params:[{name:"dst",type:"string",description:"Contact name, public key prefix, or full public key",required:!0},{name:"msg",type:"string",description:"Message text",required:!0}]},{name:"send_msg_with_retry",description:"Send a message with automatic retry and path reset",category:"Messaging",params:[{name:"dst",type:"string",description:"Contact name, public key prefix, or full public key",required:!0},{name:"msg",type:"string",description:"Message text",required:!0}]},{name:"send_chan_msg",description:"Send a message to a channel (group message)",category:"Messaging",params:[{name:"chan",type:"number",description:"Channel index",required:!0},{name:"msg",type:"string",description:"Message text",required:!0}]},{name:"send_cmd",description:"Send a CLI command to a remote node over the mesh",category:"Messaging",params:[{name:"dst",type:"string",description:"Contact name, public key prefix, or full public key",required:!0},{name:"cmd",type:"string",description:"CLI command to execute on remote node",required:!0}]},{name:"send_login",description:"Login to a remote node with admin password",category:"Messaging",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0},{name:"pwd",type:"string",description:"Admin password",required:!0}]},{name:"send_logout",description:"Logout from a remote node",category:"Messaging",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0}]},{name:"send_statusreq",description:"Request status from a remote node",category:"Advanced",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0}]},{name:"send_telemetry_req",description:"Request telemetry data from a remote node",category:"Advanced",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0}]},{name:"send_path_discovery",description:"Initiate path discovery to a remote node",category:"Advanced",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_status_sync",description:"Request status from a node (synchronous)",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_telemetry_sync",description:"Request telemetry data from a node (synchronous)",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_mma_sync",description:"Request min/max/avg statistics for a time range",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0},{name:"start",type:"number",description:"Start time (epoch seconds)",required:!0},{name:"end",type:"number",description:"End time (epoch seconds)",required:!0}]},{name:"req_acl_sync",description:"Request access control list from a node",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_neighbours_sync",description:"Request neighbor list from a remote node",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"fetch_all_neighbours",description:"Fetch complete neighbor list with pagination",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_regions_sync",description:"Request region information from a node",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_owner_sync",description:"Request owner information (name and description)",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"req_basic_sync",description:"Request basic node information",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"get_contacts",description:"Retrieve all known contacts from the device",category:"Advanced",params:[{name:"lastmod",type:"number",description:"Only get contacts modified since this timestamp (optional)",required:!1}]},{name:"reset_path",description:"Reset routing path to flood for a contact",category:"Advanced",params:[{name:"key",type:"string",description:"Contact name or public key",required:!0}]},{name:"share_contact",description:"Share a contact info on the mesh",category:"Advanced",params:[{name:"key",type:"string",description:"Contact name or public key",required:!0}]},{name:"export_contact",description:"Export a contact card (or self if no contact specified)",category:"Advanced",params:[{name:"key",type:"string",description:"Contact name or public key (optional, defaults to self)",required:!1}]},{name:"import_contact",description:"Import a contact card",category:"Advanced",params:[{name:"card_data",type:"string",description:"Contact card data (hex encoded)",required:!0}]},{name:"remove_contact",description:"Remove a contact from the list",category:"Advanced",params:[{name:"key",type:"string",description:"Contact name or public key",required:!0}]},{name:"update_contact",description:"Update contact routing path and flags",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0},{name:"path",type:"string",description:"Routing path (hex string)",required:!0},{name:"flags",type:"string",description:"Contact flags",required:!0}]},{name:"add_contact",description:"Add a contact to the list",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0}]},{name:"change_contact_path",description:"Change a contact routing path",category:"Advanced",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0},{name:"path",type:"number",description:"New path (integer)",required:!0}]},{name:"change_contact_flags",description:"Change a contact flags",category:"Advanced",dangerous:!0,dangerMessage:"Allowing remote CLI lets that contact change this companion's radio settings and name, and reboot it.",params:[{name:"contact",type:"string",description:"Contact name or public key",required:!0},{name:"flags",label:"Contact Flags",type:"bitmask",description:"The new flags replace all current ones",required:!0,bits:[{label:"Favourite",value:1},{label:"Allow base telemetry",value:2},{label:"Allow location telemetry",value:4},{label:"Allow environment telemetry",value:8},{label:"Allow remote CLI (v1.18.0+)",value:16}]}]},{name:"set_autoadd_config",description:"Configure auto-add behavior for new contacts",category:"Advanced",params:[{name:"flag",label:"Auto-Add Config",type:"bitmask",description:"Which contact types to auto-add, plus overwrite-oldest policy",required:!0,bits:Oh}]},{name:"get_autoadd_config",description:"Get current auto-add configuration",category:"Advanced"},{name:"send_binary_req",description:"Send a raw binary request to a remote node",category:"Advanced",params:[{name:"dst",type:"string",description:"Contact name or public key",required:!0},{name:"request_type",type:"number",description:"Binary request type",required:!0}]},{name:"set_flood_scope",description:"Set the flood scope used for the next broadcast messages",category:"Network",params:[{name:"scope",type:"string",description:'Region name (e.g. "public"); "0" or "None" = back to the default scope; "*" = send un-scoped (firmware v1.16.0+)',required:!0}]},{name:"set_default_flood_scope",description:"Set the persistent default flood scope used when no per-message scope is set (v1.15.0+)",category:"Network",params:[{name:"scope",type:"string",description:'Channel/region name (e.g. "public"), or empty / "*" / "0" / "None" to clear',required:!0}],responseFormat:"OK"},{name:"get_default_flood_scope",description:"Get the persistent default flood scope (v1.15.0+)",category:"Network",responseFormat:"Scope name + 16-byte key, or null if unset"},{name:"send_control_data",description:"Send raw control data packet to the mesh",category:"Advanced",params:[{name:"control_type",type:"number",description:"Control data type",required:!0},{name:"payload",type:"string",description:"Payload data (hex encoded)",required:!0}]},{name:"send_node_discover_req",description:"Broadcast node discovery request",category:"Network",params:[{name:"filter",type:"number",description:"Discovery filter",required:!0},{name:"prefix_only",type:"boolean",description:"Only use public key prefix for matching",required:!1,default:!1}]},{name:"get_msg",description:"Retrieve pending incoming messages",category:"Messaging",params:[{name:"timeout",type:"number",description:"Timeout in seconds to wait for messages (optional)",required:!1,default:5}]},{name:"send_trace",description:"Send a trace packet through specific repeaters",category:"Advanced",params:[{name:"auth_code",type:"number",description:"Authentication code",required:!0},{name:"tag",type:"number",description:"Trace tag",required:!0},{name:"flags",type:"number",description:"Trace flags",required:!0},{name:"path",type:"string",description:"Optional repeater path (hex encoded)",required:!1}]}],zh=[{name:"reboot",description:"Restart the remote device",category:"Device Management",dangerous:!0,remoteOnly:!0},{name:"poweroff",description:"Power off the remote device (v1.14.1+)",category:"Device Management",dangerous:!0,remoteOnly:!0},{name:"shutdown",description:"Power off the remote device (alias for poweroff)",category:"Device Management",dangerous:!0,remoteOnly:!0},{name:"clkreboot",description:"Reset clock to May 2024 and reboot",category:"Device Management",dangerous:!0,remoteOnly:!0},{name:"get name",description:"Get device name",category:"Device Info",responseFormat:"> Device name string",remoteOnly:!0},{name:"get radio",description:"Get radio parameters (frequency, bandwidth, spreading factor, coding rate)",category:"Radio Settings",responseFormat:"> freq,bw,sf,cr (example: 906.875,250.000,11,5)",remoteOnly:!0},{name:"get freq",description:"Get frequency only",category:"Radio Settings",responseFormat:"> frequency in MHz (example: 906.875)",remoteOnly:!0},{name:"get tx",description:"Get transmit power",category:"Radio Settings",responseFormat:"> TX power in dBm (example: 17)",remoteOnly:!0},{name:"get af",description:"Get airtime factor",category:"Radio Settings",responseFormat:"> airtime factor value",remoteOnly:!0},{name:"get dutycycle",description:"Get TX duty cycle as a percentage (v1.15.0+)",category:"Radio Settings",responseFormat:"> NN.N%   (example: > 33.3%)",remoteOnly:!0},{name:"get lat",description:"Get latitude coordinate",category:"Location",responseFormat:"> latitude as float (example: 45.123456)",remoteOnly:!0},{name:"get lon",description:"Get longitude coordinate",category:"Location",responseFormat:"> longitude as float (example: -122.654321)",remoteOnly:!0},{name:"get advert.loc",description:"Get which location adverts carry: none, prefs (saved lat/lon) or share (live GPS) (v1.19.0+)",category:"Location",responseFormat:"> none, prefs, or share",remoteOnly:!0},{name:"get repeat",description:"Get forwarding/repeating status",category:"Network",responseFormat:"> on or off",remoteOnly:!0},{name:"get rxdelay",description:"Get RX delay base",category:"Advanced",responseFormat:"> RX delay value",remoteOnly:!0},{name:"get txdelay",description:"Get TX delay factor",category:"Advanced",responseFormat:"> TX delay value",remoteOnly:!0},{name:"get direct.txdelay",description:"Get direct TX delay factor",category:"Advanced",responseFormat:"> Direct TX delay value",remoteOnly:!0},{name:"get flood.max",description:"Get maximum flood hops",category:"Network",responseFormat:"> max hops value (example: 8)",remoteOnly:!0},{name:"get flood.max.unscoped",description:"Get max flood hops for un-scoped packets (v1.16.0+)",category:"Network",responseFormat:"> max hops value (example: 64)",remoteOnly:!0},{name:"get flood.max.advert",description:"Get max flood hops for adverts (v1.16.0+)",category:"Network",responseFormat:"> max hops value (example: 8)",remoteOnly:!0},{name:"get advert.interval",description:"Get local advertisement interval (minutes)",category:"Network",responseFormat:"> interval in minutes (example: 120)",remoteOnly:!0},{name:"get flood.advert.interval",description:"Get flood advertisement interval (hours)",category:"Network",responseFormat:"> interval in hours (example: 47; firmware default 47 since v1.16.0)",remoteOnly:!0},{name:"get int.thresh",description:"Get interference threshold",category:"Advanced",responseFormat:"> threshold value",remoteOnly:!0},{name:"get cad",description:"Get hardware channel activity detection (CAD) state (v1.17.0+)",category:"Radio Settings",responseFormat:"> on or off",remoteOnly:!0},{name:"get agc.reset.interval",description:"Get AGC (automatic gain control) reset interval",category:"Advanced",responseFormat:"> interval value",remoteOnly:!0},{name:"get multi.acks",description:"Get multi-acks setting",category:"Advanced",responseFormat:"> multi-acks value (0 or 1)",remoteOnly:!0},{name:"get allow.read.only",description:"Get read-only access permission setting",category:"Advanced",responseFormat:"> on or off",remoteOnly:!0},{name:"get guest.password",description:"Get guest password",category:"Advanced",responseFormat:"> password string",remoteOnly:!0},{name:"get ro.password",description:"Get read-only login password (repeaters and sensors, v1.19.0+)",category:"Advanced",responseFormat:"> password (empty if not set)",remoteOnly:!0},{name:"get public.key",description:"Get full public key (hex)",category:"Device Info",responseFormat:"> hex-encoded public key (example: a6ec829f...d9b70772)",remoteOnly:!0},{name:"get role",description:"Get device role",category:"Device Info",responseFormat:"> repeater or client",remoteOnly:!0},{name:"get owner.info",description:"Get owner information text",category:"Device Info",responseFormat:"> owner info string (with | for newlines)",remoteOnly:!0},{name:"get adc.multiplier",description:"Get ADC voltage multiplier",category:"Advanced",responseFormat:"> multiplier value",remoteOnly:!0},{name:"get path.hash.mode",description:"Get path hash mode (v1.14.0+)",category:"Network",responseFormat:"> mode: 0, 1, or 2",remoteOnly:!0},{name:"get loop.detect",description:"Get loop detection level (v1.14.0+)",category:"Network",responseFormat:"> off, minimal, moderate, or strict",remoteOnly:!0},{name:"get bootloader.ver",description:"Get bootloader version (NRF52 only, v1.14.0+)",category:"Device Info",responseFormat:"> bootloader version string",remoteOnly:!0},{name:"get radio.rxgain",description:'Get RX boosted gain mode (SX1262/SX1268/LR1110; LLCC68 and LR2021 v1.17.0+; LR1121 v1.18.0+; other radios reply "Error: unsupported")',category:"Radio Settings",responseFormat:"> on or off",remoteOnly:!0},{name:"get radio.fem.rxgain",description:"Get LoRa front-end (FEM) receive gain state; only some boards, e.g. Heltec V4 (v1.17.0+)",category:"Radio Settings",responseFormat:"> on or off",remoteOnly:!0},{name:"get radio.fem.txgain",description:"Get LoRa front-end (FEM) transmit gain state; Station G3 v1.17.1+, Wio Tracker L1 1W v1.18.0+",category:"Radio Settings",responseFormat:"> on or off",remoteOnly:!0},{name:"get bridge.type",description:"Get bridge hardware type",category:"Advanced",responseFormat:"> none, rs232, or espnow",remoteOnly:!0},{name:"set name",description:"Set device name",category:"Device Info",params:[{name:"name",type:"string",description:"New name (no special characters: []\\:,?*)",required:!0}],responseFormat:"OK - name changed",remoteOnly:!0},{name:"set af",description:"Set airtime factor",category:"Radio Settings",params:[{name:"val",type:"number",description:"Airtime factor (0-9)",required:!0,min:0,max:9}],responseFormat:"OK - airtime factor set",remoteOnly:!0},{name:"set dutycycle",description:"Set TX duty cycle as a percentage (v1.15.0+, alias for set af)",category:"Radio Settings",params:[{name:"pct",type:"number",description:"Duty cycle percentage (1-100). Firmware converts to airtime_factor = (100/pct) - 1.",required:!0,min:1,max:100}],responseFormat:"OK - NN.N%",remoteOnly:!0},{name:"set repeat",description:'Enable or disable packet forwarding/repeating (room servers refuse "on" from v1.18.0)',category:"Network",params:[{name:"state",type:"select",description:"Enable (on) or disable (off)",required:!0,options:["on","off"]}],responseFormat:"OK - forwarding enabled/disabled",remoteOnly:!0},{name:"set radio",description:"Set radio parameters (reboot required to take effect)",category:"Radio Settings",params:[{name:"params",type:"string",description:"Comma-separated: freq,bw,sf,cr (example: 906.875,250.000,11,5)",required:!0}],responseFormat:"OK - radio parameters set (reboot required)",remoteOnly:!0},{name:"set lat",description:"Set latitude coordinate",category:"Location",params:[{name:"val",type:"number",description:"Latitude (-90 to 90)",required:!0,min:-90,max:90}],responseFormat:"OK - latitude set",remoteOnly:!0},{name:"set lon",description:"Set longitude coordinate",category:"Location",params:[{name:"val",type:"number",description:"Longitude (-180 to 180)",required:!0,min:-180,max:180}],responseFormat:"OK - longitude set",remoteOnly:!0},{name:"set advert.loc",description:"Set which location adverts carry (v1.19.0+)",category:"Location",params:[{name:"policy",type:"select",description:"none = no location; prefs = saved lat/lon; share = live GPS position",required:!0,options:["none","prefs","share"]}],responseFormat:'OK or "Error, invalid policy"',remoteOnly:!0},{name:"set tx",description:"Set transmit power",category:"Radio Settings",params:[{name:"val",type:"number",description:"TX power in dBm",required:!0,min:-9,max:22}],responseFormat:"OK - TX power set",remoteOnly:!0},{name:"set rxdelay",description:"Set RX delay base",category:"Advanced",params:[{name:"val",type:"number",description:"RX delay base in seconds (0-20, v1.16.0+ upper bound)",required:!0,min:0,max:20}],responseFormat:"OK - RX delay set",remoteOnly:!0},{name:"set txdelay",description:"Set TX delay factor",category:"Advanced",params:[{name:"val",type:"number",description:"TX delay factor (0-2, v1.16.0+ upper bound)",required:!0,min:0,max:2}],responseFormat:"OK - TX delay set",remoteOnly:!0},{name:"set direct.txdelay",description:"Set direct TX delay factor",category:"Advanced",params:[{name:"val",type:"number",description:"Direct TX delay factor (0-2, v1.16.0+ upper bound)",required:!0,min:0,max:2}],responseFormat:"OK - direct TX delay set",remoteOnly:!0},{name:"set flood.max",description:"Set maximum flood hops",category:"Network",params:[{name:"val",type:"number",description:"Max hops (0-64)",required:!0,min:0,max:64}],responseFormat:"OK - flood max set",remoteOnly:!0},{name:"set flood.max.unscoped",description:"Set max flood hops for un-scoped packets (v1.16.0+)",category:"Network",params:[{name:"val",type:"number",description:"Max hops (0-64)",required:!0,min:0,max:64}],responseFormat:"OK",remoteOnly:!0},{name:"set flood.max.advert",description:"Set max flood hops for adverts (v1.16.0+)",category:"Network",params:[{name:"val",type:"number",description:"Max hops (0-64)",required:!0,min:0,max:64}],responseFormat:"OK",remoteOnly:!0},{name:"set advert.interval",description:"Set local advertisement interval (minutes)",category:"Network",params:[{name:"val",type:"number",description:"Interval in minutes (60-240, or 0 to disable)",required:!0,min:0,max:240}],responseFormat:"OK - advert interval set",remoteOnly:!0},{name:"set flood.advert.interval",description:"Set flood advertisement interval (hours)",category:"Network",params:[{name:"val",type:"number",description:"Interval in hours (3-168, or 0 to disable)",required:!0,min:0,max:168}],responseFormat:"OK - flood advert interval set",remoteOnly:!0},{name:"set int.thresh",description:"Set interference threshold",category:"Advanced",params:[{name:"val",type:"number",description:"Threshold value",required:!0}],responseFormat:"OK - interference threshold set",remoteOnly:!0},{name:"set cad",description:"Turn hardware channel activity detection (CAD) on or off; off by default (v1.17.0+)",category:"Radio Settings",params:[{name:"state",type:"select",description:"on or off",required:!0,options:["on","off"]}],responseFormat:"OK",remoteOnly:!0},{name:"set agc.reset.interval",description:"Set AGC (automatic gain control) reset interval",category:"Advanced",params:[{name:"val",type:"number",description:"Seconds, 0-1020, rounded down to a multiple of 4; 0 turns it off",required:!0,min:0,max:1020}],responseFormat:"OK - interval rounded to <n>",remoteOnly:!0},{name:"set multi.acks",description:"Set multi-acks mode",category:"Advanced",params:[{name:"val",label:"Multi-Acks",type:"select",description:"Enable multi-acks",required:!0,selectOptions:[{label:"On (1)",value:1},{label:"Off (0)",value:0}]}],responseFormat:"OK - multi-acks set",remoteOnly:!0},{name:"set allow.read.only",description:"Set read-only access permission",category:"Advanced",params:[{name:"state",type:"select",description:"Enable (on) or disable (off)",required:!0,options:["on","off"]}],responseFormat:"OK - read-only access updated",remoteOnly:!0},{name:"set guest.password",description:"Set guest password",category:"Advanced",params:[{name:"pwd",type:"string",description:"New guest password (v1.19.0+: must differ from admin and read-only passwords)",required:!0}],responseFormat:'OK or "Error, must differ from admin and ro passwords"',remoteOnly:!0},{name:"set ro.password",description:"Set read-only login password; leave empty to turn read-only logins off (repeaters and sensors, v1.19.0+)",category:"Advanced",params:[{name:"pwd",type:"string",description:"New read-only password (must differ from admin and guest passwords); leave empty to clear",required:!1}],responseFormat:'OK or "Error, must differ from admin and guest passwords"',remoteOnly:!0},{name:"set prv.key",description:"Import private key (reboot required, serial-only)",category:"Advanced",params:[{name:"hex",type:"string",description:"64-character hex private key",required:!0}],responseFormat:"OK - private key imported (reboot required)",remoteOnly:!0},{name:"set owner.info",description:"Set owner information text",category:"Device Info",params:[{name:"text",type:"string",description:"Owner info (use | for newlines)",required:!0}],responseFormat:"OK - owner info set",remoteOnly:!0},{name:"set adc.multiplier",description:"Set ADC voltage multiplier",category:"Advanced",params:[{name:"val",type:"number",description:"Multiplier value (0-10, 0 = board default)",required:!0,min:0,max:10}],responseFormat:"OK - ADC multiplier set",remoteOnly:!0},{name:"set path.hash.mode",description:"Set path hash mode for routing (v1.14.0+)",category:"Network",params:[{name:"mode",label:"Path Hash Mode",type:"select",description:"Routing path-hash width",required:!0,selectOptions:[{label:"1-Byte (0)",value:0},{label:"2-Byte (1)",value:1},{label:"3-Byte (2)",value:2}]}],responseFormat:"OK - path hash mode set",remoteOnly:!0},{name:"set loop.detect",description:"Set loop detection level (v1.14.0+)",category:"Network",params:[{name:"mode",type:"select",description:"Mode: off, minimal, moderate, or strict",required:!0,options:["off","minimal","moderate","strict"]}],responseFormat:"OK - loop detection set",remoteOnly:!0},{name:"set radio.rxgain",description:'Set RX boosted gain mode (SX1262/SX1268/LR1110; LLCC68 and LR2021 v1.17.0+; LR1121 v1.18.0+; other radios reply "Error: unsupported")',category:"Radio Settings",params:[{name:"state",type:"select",description:"Enable (on) or disable (off)",required:!0,options:["on","off"]}],responseFormat:'OK or "Error: unsupported"',remoteOnly:!0},{name:"set radio.fem.rxgain",description:"Turn LoRa front-end (FEM) receive gain on or off; only some boards, e.g. Heltec V4 (v1.17.0+)",category:"Radio Settings",params:[{name:"state",type:"select",description:"on or off",required:!0,options:["on","off"]}],responseFormat:"OK - LoRa FEM RX gain on/off",remoteOnly:!0},{name:"set radio.fem.txgain",description:"Turn LoRa front-end (FEM) transmit gain on or off; Station G3 v1.17.1+, Wio Tracker L1 1W v1.18.0+",category:"Radio Settings",params:[{name:"state",type:"select",description:"on or off",required:!0,options:["on","off"]}],responseFormat:"OK - LoRa FEM TX gain on/off",remoteOnly:!0},{name:"set bridge.enabled",description:"Enable or disable the bridge interface",category:"Advanced",params:[{name:"state",type:"select",description:"Enable (on) or disable (off)",required:!0,options:["on","off"]}],responseFormat:"OK - bridge enabled/disabled",remoteOnly:!0},{name:"set bridge.delay",description:"Set bridge packet delay",category:"Advanced",params:[{name:"ms",type:"number",description:"Delay in milliseconds (0-10000)",required:!0,min:0,max:1e4}],responseFormat:"OK - bridge delay set",remoteOnly:!0},{name:"set bridge.source",description:"Set bridge packet source (RX or TX logs)",category:"Advanced",params:[{name:"source",type:"select",description:"Source: rx (logRx) or tx (logTx)",required:!0,options:["rx","tx"]}],responseFormat:"OK - bridge source set",remoteOnly:!0},{name:"set bridge.baud",description:"Set RS232 bridge baud rate",category:"Advanced",params:[{name:"rate",type:"number",description:"Baud rate (9600-115200, board-dependent max)",required:!0,min:9600}],responseFormat:"OK - bridge baud rate set",remoteOnly:!0},{name:"set bridge.channel",description:"Set ESP-NOW bridge channel",category:"Advanced",params:[{name:"ch",type:"number",description:"Channel (1-14)",required:!0,min:1,max:14}],responseFormat:"OK - bridge channel set",remoteOnly:!0},{name:"set bridge.secret",description:"Set ESP-NOW bridge shared secret",category:"Advanced",params:[{name:"key",type:"string",description:"Shared secret string",required:!0}],responseFormat:"OK - bridge secret set",remoteOnly:!0},{name:"ver",description:"Get firmware version and build date",category:"Device Info",responseFormat:"<version> (Build: <date>)",remoteOnly:!0},{name:"board",description:"Get board/manufacturer name",category:"Device Info",responseFormat:"Board name string",remoteOnly:!0},{name:"power",description:"Show battery voltage and USB, solar, external-power and charger state (v1.18.0+)",category:"Device Info",responseFormat:"batt:<mV> mV usb:<yes|no|n/a> solar_chg:<yes|no|n/a> ext:<yes|no> charger:<yes|no>",remoteOnly:!0},{name:"neighbors",description:"List known neighbor nodes",category:"Network",responseFormat:"Formatted neighbor list",remoteOnly:!0},{name:"neighbor.remove",description:"Remove a neighbor by public key",category:"Network",params:[{name:"pubkey",type:"string",description:"Public key hex string of neighbor to remove",required:!0}],responseFormat:"OK - neighbor removed",remoteOnly:!0},{name:"clock",description:"Get current device time",category:"Device Info",responseFormat:"HH:MM - D/M/Y UTC",remoteOnly:!0},{name:"clock sync",description:"Synchronize clock to sender's timestamp",category:"Device Info",responseFormat:"OK - clock set: HH:MM - D/M/Y UTC",remoteOnly:!0},{name:"time",description:"Set time to epoch seconds",category:"Device Info",params:[{name:"epoch",type:"number",description:"Unix epoch timestamp",required:!0}],responseFormat:"OK - clock set: HH:MM - D/M/Y UTC",remoteOnly:!0},{name:"password",description:"Change admin password (requires prior login)",category:"Advanced",params:[{name:"pwd",type:"string",description:"New admin password (v1.19.0+: must differ from guest and read-only passwords)",required:!0}],responseFormat:'password now: <pwd>, or "Error, must differ from guest and ro passwords"',remoteOnly:!0},{name:"advert",description:"Send a flood advertisement (network-wide broadcast)",category:"Network",responseFormat:"OK - Advert sent",remoteOnly:!0},{name:"advert.zerohop",description:"Send a local-only (zero-hop) advertisement (v1.14.0+)",category:"Network",responseFormat:"OK - zerohop advert sent",remoteOnly:!0},{name:"clear stats",description:"Reset all statistics counters",category:"Advanced",responseFormat:"OK - stats reset",remoteOnly:!0},{name:"log start",description:"Start packet logging",category:"Advanced",responseFormat:"logging on",remoteOnly:!0},{name:"log stop",description:"Stop packet logging",category:"Advanced",responseFormat:"logging off",remoteOnly:!0},{name:"log erase",description:"Erase log file",category:"Advanced",responseFormat:"log erased",remoteOnly:!0},{name:"powersaving",description:"Get power saving status (NRF52 only)",category:"Device Info",responseFormat:"on or off",remoteOnly:!0},{name:"powersaving on",description:"Enable power saving mode (NRF52 only)",category:"Device Info",responseFormat:"ok",remoteOnly:!0},{name:"powersaving off",description:"Disable power saving mode (NRF52 only)",category:"Device Info",responseFormat:"ok",remoteOnly:!0},{name:"start ota",description:"Enter Bluetooth OTA update mode (repeater-only)",category:"Device Management",dangerous:!0,remoteOnly:!0},{name:"tempradio",description:"Temporarily override radio parameters for a duration",category:"Radio Settings",params:[{name:"params",type:"string",description:"Comma-separated: freq,bw,sf,cr,mins (e.g. 906.875,250,11,5,30); mins must be above 0",required:!0}],responseFormat:'OK - temp params for N mins, or "Error, invalid params"',remoteOnly:!0},{name:"region",description:"Export the device region map (v1.15.0+)",category:"Regions",responseFormat:"Comma-separated region list (up to 160 chars)",remoteOnly:!0},{name:"region def",description:"Bulk-define the region map in one command (v1.16.0+)",category:"Regions",params:[{name:"spec",type:"string",description:"Space-separated region tokens; each is name, name|jump, or name,jump (| or , redirects nesting to the jump region). Example: socal cencal|socal norcal",required:!0}],responseFormat:'Exported region map, or "Err - <reason>"',remoteOnly:!0},{name:"region load",description:"Reload regions from persistent storage (v1.15.0+)",category:"Regions",remoteOnly:!0},{name:"region save",description:"Persist current region map to storage (v1.15.0+)",category:"Regions",responseFormat:'OK or "Err - save failed"',remoteOnly:!0},{name:"region get",description:"Show one region (name, parent, allow/deny-flood flag) (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Region name (prefix match)",required:!0}],responseFormat:" <name> [(parent)] [F]   (F = flood allowed)",remoteOnly:!0},{name:"region put",description:"Create a region (flood allowed by default) (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Region name",required:!0},{name:"parent",type:"string",description:"Parent region name (optional, defaults to wildcard)",required:!1}],responseFormat:"OK - (flood allowed)",remoteOnly:!0},{name:"region remove",description:"Remove a region (must be empty) (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Region name (exact match)",required:!0}],responseFormat:'OK / "Err - not empty" / "Err - not found"',remoteOnly:!0},{name:"region list",description:"List regions filtered by flood permission (v1.15.0+)",category:"Regions",params:[{name:"filter",type:"select",description:"allowed = flood-permitted regions; denied = flood-blocked regions",required:!0,options:["allowed","denied"]}],remoteOnly:!0},{name:"region home",description:"Get (no arg) or set (with arg) the home region (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Leave empty to read current home; provide a region name (prefix match) to set",required:!1}],responseFormat:" home is [now] <name>",remoteOnly:!0},{name:"region default",description:"Get (no arg) or set (with arg) the default flood scope region (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Leave empty to read current default; provide a region name to set, or <null> to clear",required:!1}],responseFormat:" default scope is [now] <name|<null>>",remoteOnly:!0},{name:"region allowf",description:"Allow flood for a region (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Region name (prefix match)",required:!0}],responseFormat:"OK",remoteOnly:!0},{name:"region denyf",description:"Deny flood for a region (v1.15.0+)",category:"Regions",params:[{name:"name",type:"string",description:"Region name (prefix match)",required:!0}],responseFormat:"OK",remoteOnly:!0},{name:"room.post",description:"Post a message to the room as the room server (room servers only, v1.17.0+)",category:"Room Server",params:[{name:"message",type:"string",description:"Text of the post",required:!0}],responseFormat:'OK or "ERR empty message"',remoteOnly:!0},{name:"gps",description:"Show GPS state: on/off, activity, last fix and mode",category:"GPS",responseFormat:"> on, active|waiting|inactive|off(hw), <n> sats <age> ago | no fix, continuous|periodic (<s>s)   or   > off, <mode>",remoteOnly:!0},{name:"gps on",description:"Turn GPS on",category:"GPS",responseFormat:'OK or "Error, gps toggle not found"',remoteOnly:!0},{name:"gps off",description:"Turn GPS off",category:"GPS",responseFormat:'OK or "Error, gps toggle not found"',remoteOnly:!0},{name:"gps sync",description:"Set the node's clock from GPS time",category:"GPS",responseFormat:"OK",remoteOnly:!0},{name:"gps setloc",description:"Save the current GPS position as the node lat/lon (GPS builds only)",category:"GPS",responseFormat:"OK",remoteOnly:!0},{name:"gps fix",description:"Show the current or last GPS fix (v1.19.0+)",category:"GPS",responseFormat:"> Fix (n sat): <lat>, <lon>  /  > Fix <age> ago (n sat): <lat>, <lon>  /  > No fix",remoteOnly:!0},{name:"gps once",description:"Get one GPS fix now, turning GPS on or waking it if needed (v1.19.0+)",category:"GPS",responseFormat:"OK - turning on and acquiring | waking gps | gps already on",remoteOnly:!0},{name:"gps once -s",description:"Get one GPS fix now and also set the clock from GPS time (v1.19.0+)",category:"GPS",responseFormat:"OK - <state>",remoteOnly:!0},{name:"gps period",description:"Get (no value) or set (with value) the GPS acquisition period; setting also turns GPS on (v1.19.0+)",category:"GPS",params:[{name:"period",type:"string",description:"Leave empty to read. 0 = continuous; otherwise a number with optional unit s, m, h or d (seconds by default), e.g. 30m",required:!1}],responseFormat:'> <seconds> or "> 0 (continuous)"; OK when set',remoteOnly:!0},{name:"gps firstfix",description:"Get (no value) or set (with value) how long GPS may try for a first fix (v1.19.0+)",category:"GPS",params:[{name:"timeout",type:"string",description:"Leave empty to read. 0 = no limit; otherwise up to 1d, with optional unit s, m, h or d, e.g. 10m",required:!1}],responseFormat:'> <seconds> or "> 0 (no limit)"; OK when set',remoteOnly:!0},{name:"gps fix_stats",description:"Show time-to-first-fix statistics (v1.19.0+)",category:"GPS",responseFormat:"> ttf:<last>/<max> ok:<n> miss:<n>",remoteOnly:!0},{name:"gps diag",description:"Show GPS receiver diagnostics (v1.18.0+)",category:"GPS",responseFormat:"> req:<0|1> <diagnostics>",remoteOnly:!0}];var Dh;let Eh=Dh=class extends hd{constructor(){super(),this.open=!1,this.isLocal=!1,this.narrow=!1,this.nodeName="",this._selectedCommand=null,this._paramValues={},this._response=null,this._executing=!1,this._error=null,this._deviceResponses=[],this._unsubMsg=null,this._feedActive=!1,this._feedSince=0,this._feedGeneration=0,oh(this,{isOpen:()=>this.open,onEscape:()=>this._onClose()})}_getCommands(){return this.isLocal?Fh:zh}_getGroupedCommands(){const e=this._getCommands(),t=new Map;for(const i of e)t.has(i.category)||t.set(i.category,[]),t.get(i.category).push(i);return t}render(){if(!this.open)return;const e=this._getGroupedCommands();return jl(lo||(lo=tl`
      <div
        class="dialog-overlay"
        @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Issue command">
          <div class="dialog-header">
            <div style="flex: 1;">
              <div class="dialog-header-title">Issue Command</div>
              ${0}
            </div>
          </div>
          <div class="dialog-body">
            <!-- Command Selection -->
            <div class="form-group">
              <label class="form-label">Command</label>
              <select
                class="command-select"
                @change=${0}>
                <option value="">-- Select a command --</option>
                ${0}
              </select>
            </div>

            <!-- Command Details -->
            ${0}

            <!-- Live Device Response Feed (remote dialogs only) -->
            ${0}
          </div>
          <div class="dialog-footer">
            <button
              class="dialog-button"
              @click=${0}>
              Close
            </button>
          </div>
        </div>
      </div>
    `),this._onOverlayClick,this.targetPrefix?jl(co||(co=tl`<div style="font-size: 12px; color: var(--secondary-text-color); margin-top: 4px;">
                    Target: ${0}
                  </div>`),this.targetPrefix):"",this._onCommandSelected,Array.from(e.entries()).map(([e,t])=>jl(ho||(ho=tl`<optgroup label=${0}>
                      ${0}
                    </optgroup>`),e,t.map(e=>jl(po||(po=tl`<option value=${0}>
                            ${0} - ${0}
                          </option>`),e.name,e.name,e.description)))),this._selectedCommand?jl(uo||(uo=tl`
                  <div class="command-description">
                    <strong>${0}</strong><br />
                    ${0}
                  </div>

                  ${0}

                  <!-- Parameters -->
                  ${0}

                  <!-- Expected Response -->
                  ${0}

                  <!-- Execute Button -->
                  <button
                    class="apply-button"
                    style="width: 100%; margin-top: 12px;"
                    ?disabled=${0}
                    @click=${0}>
                    ${0}
                  </button>

                  <!-- Response Display -->
                  ${0}
                `),this._selectedCommand.name,this._selectedCommand.description,this._selectedCommand.dangerous?jl(go||(go=tl`<div class="danger-warning">
                        <span class="danger-warning-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></span>
                        <span>${0}</span>
                      </div>`),this._selectedCommand.dangerMessage||"This is a dangerous operation"):"",this._selectedCommand.params&&this._selectedCommand.params.length>0?jl(mo||(mo=tl`
                        <div class="command-params">
                          <label class="form-label">Parameters</label>
                          ${0}
                        </div>
                      `),this._selectedCommand.params.map(e=>this._renderParamInput(e))):"",this._selectedCommand.responseFormat?jl(vo||(vo=tl`<div style="margin-top: 12px; font-size: 12px; color: var(--secondary-text-color); font-style: italic;">
                        Expected: ${0}
                      </div>`),this._selectedCommand.responseFormat):"",this._executing,this._executeCommand,this._executing?"Executing...":"Execute",this._response||this._error?jl(fo||(fo=tl`
                        <div class="form-group" style="margin-top: 16px;">
                          <label class="form-label">Response</label>
                          <div
                            class="command-response"
                            style=${0}>
                            ${0}
                          </div>
                        </div>
                      `),this._error?"color: var(--error-color, #db4437);":"",this._error?this._error:this._renderFormattedResponse(this._response)):""):"",!this.isLocal&&this._deviceResponses.length>0?jl(yo||(yo=tl`
                  <div class="form-group" style="margin-top: 16px;">
                    <label class="form-label">Responses from device</label>
                    <div class="device-response-feed">
                      ${0}
                    </div>
                  </div>
                `),this._deviceResponses.map(e=>jl(bo||(bo=tl`<div class="device-response-row">
                          <span class="drr-time">${0}</span><span class="drr-text">${0}</span>${0}
                        </div>`),new Date(e.ts).toLocaleTimeString(),e.text,void 0!==e.snr?jl(_o||(_o=tl`<span class="drr-snr"> · SNR ${0}</span>`),e.snr):""))):"",this._onClose)}_renderParamInput(e){var t,i,o;const r=null!==(t=null!==(i=this._paramValues[e.name])&&void 0!==i?i:e.default)&&void 0!==t?t:"",s=null!==(o=e.label)&&void 0!==o?o:e.name;switch(e.type){case"boolean":return jl(xo||(xo=tl`
          <div class="form-group">
            <label class="form-toggle">
              <input
                type="checkbox"
                ?checked=${0}
                @change=${0}
              />
              <span class="form-toggle-label">${0}</span>
            </label>
            ${0}
          </div>
        `),!!r,t=>{this._paramValues[e.name]=t.target.checked},s,e.description?jl(wo||(wo=tl`<div class="form-description">${0}</div>`),e.description):"");case"select":{const t=e.selectOptions?e.selectOptions:(e.options||[]).map(e=>({label:e,value:e}));return jl(ko||(ko=tl`
          <div class="form-group">
            <label class="form-label">${0}</label>
            <select
              class="form-select"
              @change=${0}>
              <option value="" ?selected=${0}>-- Select --</option>
              ${0}
            </select>
            ${0}
          </div>
        `),s,i=>{const o=i.target.value,r=t.find(e=>String(e.value)===o);this._paramValues[e.name]=r?r.value:o},""===r||void 0===r,t.map(e=>jl($o||($o=tl`<option value=${0} ?selected=${0}>${0}</option>`),String(e.value),String(r)===String(e.value),e.label)),e.description?jl(Co||(Co=tl`<div class="form-description">${0}</div>`),e.description):"")}case"bitmask":var a,n;return jl(So||(So=tl`
          <fieldset class="form-group">
            <legend class="form-label">${0}</legend>
            ${0}
            <div class="form-description">Value: ${0}</div>
            ${0}
          </fieldset>
        `),s,(e.bits||[]).map(t=>{var i,o;const r=Number(null!==(i=null!==(o=this._paramValues[e.name])&&void 0!==o?o:e.default)&&void 0!==i?i:0);return jl(Mo||(Mo=tl`
                <label class="form-toggle">
                  <input
                    type="checkbox"
                    ?checked=${0}
                    @change=${0}
                  />
                  <span class="form-toggle-label">${0}</span>
                </label>
              `),(r&t.value)===t.value,i=>{var o,r;const s=i.target.checked,a=Number(null!==(o=null!==(r=this._paramValues[e.name])&&void 0!==r?r:e.default)&&void 0!==o?o:0);this._paramValues[e.name]=s?a|t.value:a&~t.value,this.requestUpdate()},t.label)}),Number(null!==(a=null!==(n=this._paramValues[e.name])&&void 0!==n?n:e.default)&&void 0!==a?a:0),e.description?jl(Ao||(Ao=tl`<div class="form-description">${0}</div>`),e.description):"");case"number":return jl(Io||(Io=tl`
          <div class="form-group">
            <label class="form-label">${0}</label>
            <input
              type="number"
              class="form-input"
              ?required=${0}
              ?min=${0}
              ?max=${0}
              .value=${0}
              @input=${0}
            />
            ${0}
          </div>
        `),s,e.required,e.min,e.max,String(r),t=>{const i=t.target;this._paramValues[e.name]=i.value?Number(i.value):""},e.description?jl(To||(To=tl`<div class="form-description">${0}</div>`),e.description):"");default:return jl(Oo||(Oo=tl`
          <div class="form-group">
            <label class="form-label">${0}</label>
            <input
              type="text"
              class="form-input"
              ?required=${0}
              .value=${0}
              @input=${0}
            />
            ${0}
          </div>
        `),s,e.required,String(r),t=>{this._paramValues[e.name]=t.target.value},e.description?jl(Ro||(Ro=tl`<div class="form-description">${0}</div>`),e.description):"")}}_formatValue(e){if(!0===e)return"Yes";if(!1===e)return"No";if(null==e)return"—";if("object"==typeof e)try{return JSON.stringify(e)}catch(t){return String(e)}return"string"==typeof e&&e.length,String(e)}_renderFormattedResponse(e){try{const t=JSON.parse(e);if(t&&"object"==typeof t&&!Array.isArray(t)){const e=Object.entries(t);if(e.length>0)return jl(Fo||(Fo=tl`
            <div style="display: grid; grid-template-columns: auto 1fr; grid-gap: 4px 12px; font-size: 13px;">
              ${0}
            </div>
          `),e.map(([e,t])=>{const i=Dh._FRIENDLY_LABELS[e]||e.replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase()),o=Dh._VALUE_FORMATTERS[e],r=o?o(t):void 0;if(r&&"object"==typeof r)return jl(zo||(zo=tl`
                    <div style="grid-column: 1 / -1; color: var(--secondary-text-color);">${0}</div>
                    ${0}
                  `),i,Object.entries(r).map(([e,t])=>jl(Do||(Do=tl`
                      <div style="padding-left: 12px; white-space: nowrap;">${0}</div>
                      <div style="font-family: var(--code-font-family, monospace);">${0}</div>`),e,t?"✓":"✗")));const s=void 0!==r?String(r):this._formatValue(t),a="string"==typeof t&&t.length>24;return jl(Eo||(Eo=tl`
                  <div style="color: var(--secondary-text-color); white-space: nowrap;">${0}</div>
                  <div style="font-family: var(--code-font-family, monospace); word-break: ${0};">${0}</div>
                `),i,a?"break-all":"normal",s)}))}if(Array.isArray(t))return jl(No||(No=tl`<pre style="margin: 0; white-space: pre-wrap; font-size: 13px;">${0}</pre>`),JSON.stringify(t,null,2))}catch(e){}return jl(Lo||(Lo=tl`<span style="white-space: pre-wrap;">${0}</span>`),e)}_onCommandSelected(e){const t=e.target.value,i=this._getCommands();this._selectedCommand=i.find(e=>e.name===t)||null;const o={};for(const e of null!==(r=null===(s=this._selectedCommand)||void 0===s?void 0:s.params)&&void 0!==r?r:[]){var r,s;void 0!==e.default?o[e.name]=e.default:"bitmask"===e.type&&(o[e.name]=0)}this._paramValues=o,this._response=null,this._error=null}async _executeCommand(){if(this._selectedCommand&&this.hass){this._executing=!0,this._response=null,this._error=null;try{let t;if(this.isLocal)t=await Gd(this.hass,this._selectedCommand.name,Object.keys(this._paramValues).length>0?this._paramValues:void 0,this.entryId);else{var e;if(!this.targetPrefix)return void(this._error="No target device specified");const i=this._paramValues;let o=this._selectedCommand.name;const r=(null!==(e=this._selectedCommand.params)&&void 0!==e?e:[]).filter(e=>e.name in i).map(e=>String(i[e.name]));r.length>0&&(o=`${o} ${r.join(" ")}`),t=await Wd(this.hass,this.targetPrefix,o,this.entryId)}t.success?this._response=t.response:this._error=t.response||"Command execution failed"}catch(e){this._error=`Error: ${String(e)}`}finally{this._executing=!1}}}updated(e){(e.has("open")||e.has("targetPrefix")||e.has("isLocal")||e.has("entryId"))&&(this._stopResponseFeed(),this.open&&!this.isLocal&&this._startResponseFeed())}disconnectedCallback(){super.disconnectedCallback(),this._stopResponseFeed()}async _startResponseFeed(){var e;if(this._feedActive||this.isLocal||!this.open||null===(e=this.hass)||void 0===e||!e.connection)return;const t=++this._feedGeneration,i=this.entryId;this._feedActive=!0,this._feedSince=Date.now(),this._deviceResponses.length&&(this._deviceResponses=[]);try{const e=await this.hass.connection.subscribeEvents(e=>{var o,r,s,a;if(t!==this._feedGeneration||!this.open||this.isLocal)return;const n=e.data;if(i&&(null!==(o=n.entry_id)&&void 0!==o?o:n.device)!==i)return;if(!0===n.outgoing)return;if(!this._prefixMatches(n.pubkey_prefix))return;if(n.sender_name===this.nodeName)return;const l=Date.parse(null!==(r=n.timestamp)&&void 0!==r?r:"")||Date.now();l<this._feedSince-1e3||(this._deviceResponses=[...this._deviceResponses,{text:null!==(s=n.message)&&void 0!==s?s:"",sender:null!==(a=n.sender_name)&&void 0!==a?a:"",ts:l,snr:"number"==typeof n.snr?n.snr:void 0}])},"meshcore_message");if(t!==this._feedGeneration||!this.open||this.isLocal)return void e();this._unsubMsg=e}catch(e){t===this._feedGeneration&&(this._feedActive=!1)}}_stopResponseFeed(){this._feedGeneration++,this._unsubMsg&&(this._unsubMsg(),this._unsubMsg=null),this._feedActive=!1}_prefixMatches(e){if(!e||!this.targetPrefix)return!1;const t=Math.min(e.length,this.targetPrefix.length,12);return e.slice(0,t).toLowerCase()===this.targetPrefix.slice(0,t).toLowerCase()}_onOverlayClick(e){e.target===e.currentTarget&&this._onClose()}_onClose(){this._selectedCommand=null,this._paramValues={},this._response=null,this._error=null,this._stopResponseFeed(),this._deviceResponses=[],this.dispatchEvent(new CustomEvent("close",{bubbles:!0}))}};function Nh(e){var t,i,o,r;const s=e.entity_id;if(s.includes("_cli_console")||String(null!==(t=e.unique_id)&&void 0!==t?t:"").endsWith("_cli_console"))return null;const a=null!==(i=null!==(o=null!==(r=e.original_device_class)&&void 0!==r?r:e.device_class)&&void 0!==o?o:e._stateDeviceClass)&&void 0!==i?i:null;if(s.startsWith("binary_sensor.meshcore_")&&/_err_(pool_full|cad_timeout|rx_timeout)_/.test(s)){const e=s.includes("err_pool_full")?"Radio Fault: Packet Pool":s.includes("err_cad_timeout")?"Radio Fault: CAD Timeout":"Radio Fault: RX-Start Timeout";return{entity_id:s,label:e,icon:"alert",colorScheme:"neutral",sortOrder:13,booleanProblem:!0}}if(s.startsWith("binary_sensor.meshcore_")&&"connectivity"===a)return null;if(s.startsWith("binary_sensor.meshcore_"))return null;if(s.includes("_rate_"))return null;if(s.includes("full_evts"))return null;if(s.includes("node_status")||s.includes("companion_prefix")||s.includes("request_rate")||s.includes("delivery")||s.includes("path_")||s.includes("neighbor_"))return null;if("battery"===a||s.includes("battery_percentage"))return{entity_id:s,label:"Battery",icon:"battery",colorScheme:"battery",sortOrder:1,metricKey:"battery_pct"};if("voltage"===a||s.includes("battery_voltage")||s.includes("_voltage")||s.includes("cv_voltage"))return{entity_id:s,label:"Voltage",icon:"power",colorScheme:"neutral",sortOrder:2};if("duration"===a||s.includes("uptime"))return{entity_id:s,label:"Uptime",icon:"clock",colorScheme:"neutral",sortOrder:3,metricKey:"uptime_hours"};if("signal_strength"===a||s.includes("tx_power"))return{entity_id:s,label:"TX Power",icon:"power",colorScheme:"neutral",sortOrder:6};if("temperature"===a||s.includes("_temperature"))return{entity_id:s,label:"Temperature",icon:"thermometer",colorScheme:"neutral",sortOrder:7,metricKey:"temperature",staticTooltip:"Ambient temperature reported by the node. Informational; no threshold band -- expected ranges depend heavily on where the device is mounted."};if(s.includes("rx_airtime_utilization"))return{entity_id:s,label:"RX Airtime Util",icon:"chart",colorScheme:"neutral",sortOrder:10,metricKey:"rx_airtime_util"};if(s.includes("airtime_utilization"))return{entity_id:s,label:"TX Airtime Util",icon:"chart",colorScheme:"neutral",sortOrder:10,metricKey:"tx_airtime_util"};if(s.includes("rx_airtime"))return{entity_id:s,label:"RX Airtime",icon:"chart",colorScheme:"neutral",sortOrder:9};if(s.includes("airtime"))return{entity_id:s,label:"Airtime",icon:"chart",colorScheme:"neutral",sortOrder:9};if(s.includes("snr")&&!s.includes("neighbor"))return{entity_id:s,label:"SNR",icon:"signal",colorScheme:"signal",sortOrder:4,metricKey:"snr"};if(s.includes("rssi"))return{entity_id:s,label:"RSSI",icon:"signal",colorScheme:"signal",sortOrder:5,metricKey:"rssi"};if(s.includes("noise_floor"))return{entity_id:s,label:"Noise Floor",icon:"signal",colorScheme:"signal",sortOrder:11,metricKey:"noise_floor"};if(s.includes("tx_queue_len"))return{entity_id:s,label:"TX Queue Length",icon:"counter",colorScheme:"neutral",sortOrder:12,metricKey:"tx_queue_len"};if(s.includes("contact_count"))return{entity_id:s,label:"Contacts",icon:"counter",colorScheme:"neutral",sortOrder:8};if(s.includes("channel_util"))return{entity_id:s,label:"Channel Util",icon:"chart",colorScheme:"neutral",sortOrder:10,metricKey:"channel_util"};if(s.startsWith("sensor.meshcore_")){const t=e.original_name||e.name||s.split(".")[1];return{entity_id:s,label:t,icon:"",colorScheme:"neutral",sortOrder:99}}return null}async function Lh(e){const[t,i]=await Promise.all([e.callWS({type:"config/device_registry/list"}),e.callWS({type:"config/entity_registry/list"})]),o={};for(const e of t)if(e.identifiers)for(const[t,i]of e.identifiers)"meshcore"===t&&(o[i]=e.id);const r={};for(const t of i){var s;if(!t.device_id||t.disabled_by)continue;if(!t.entity_id.startsWith("sensor.meshcore_")&&!t.entity_id.startsWith("binary_sensor.meshcore_"))continue;const i=null===(s=e.states)||void 0===s||null===(s=s[t.entity_id])||void 0===s||null===(s=s.attributes)||void 0===s?void 0:s.device_class,o=Nh(i?{...t,_stateDeviceClass:i}:t);o&&(r[t.device_id]||(r[t.device_id]=[]),r[t.device_id].push(o))}for(const e of Object.keys(r))r[e].sort((e,t)=>e.sortOrder-t.sortOrder);return{meshcoreDeviceMap:o,deviceEntities:r}}Eh.styles=[ac,ll(Po||(Po=tl`
      :host {
        display: block;
      }

      :host([narrow]) .dialog {
        max-width: 100%;
      }

      .dialog {
        max-width: 500px;
      }

      .danger-warning {
        display: flex;
        align-items: center;
        padding: 8px 12px;
        margin: 8px 0;
        background: rgba(219, 68, 55, 0.1);
        border: 1px solid var(--error-color, #db4437);
        border-radius: 6px;
        font-size: 12px;
        color: var(--error-color, #db4437);
      }

      /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
         and Chrome 84). */
      .danger-warning > * + * { margin-left: 8px; }

      .danger-warning-icon {
        font-size: 16px;
        flex-shrink: 0;
      }

      .device-response-feed > * + * { margin-top: 4px; }

      .device-response-feed {
        display: flex;
        flex-direction: column;
        max-height: 180px;
        overflow-y: auto;
        font-family: var(--code-font-family, monospace);
        font-size: 12px;
      }

      .device-response-row {
        padding: 4px 8px;
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
        border-radius: 4px;
        word-break: break-word;
      }

      .drr-time,
      .drr-snr {
        color: var(--secondary-text-color);
      }

      .drr-time {
        margin-right: 6px;
      }
    `))],Eh._FRIENDLY_LABELS={adv_type:"Device Type",tx_power:"TX Power (dBm)",max_tx_power:"Max TX Power (dBm)",public_key:"Public Key",adv_lat:"Latitude",adv_lon:"Longitude",multi_acks:"Multi-Acks",adv_loc_policy:"Location Ad Policy",telemetry_mode_env:"Telemetry: Environment",telemetry_mode_loc:"Telemetry: Location",telemetry_mode_base:"Telemetry: Base",manual_add_contacts:"Manual Add Contacts",radio_freq:"Frequency (MHz)",radio_bw:"Bandwidth (kHz)",radio_sf:"Spreading Factor",radio_cr:"Coding Rate",name:"Name",path_hash_mode:"Path Hash Mode",firmware_ver:"Firmware Version",board_type:"Board Type",suggested_timeout:"Suggested Timeout (ms)",capabilities:"Capabilities",voltage:"Voltage (mV)",percentage:"Battery (%)",uptime:"Uptime (s)",temperature:"Temperature",max_hops:"Max Hops (0 = unlimited)",config:"Auto-Add Config"},Eh._VALUE_FORMATTERS={adv_loc_policy:e=>Rh(e,Ah),path_hash_mode:e=>Rh(e,Ih),telemetry_mode_env:e=>Rh(e,Th),telemetry_mode_loc:e=>Rh(e,Th),telemetry_mode_base:e=>Rh(e,Th),manual_add_contacts:e=>{if(!0===e)return"Manual Mode";if(!1===e)return"Auto-Add Enabled";const t=Mh(e);return void 0===t?`Unknown (${e})`:t?"Manual Mode":"Auto-Add Enabled"},multi_acks:e=>{const t=Mh(e);return void 0===t?`Unknown (${e})`:t?"Yes":"No"},adv_lat:e=>{const t=Mh(e);return void 0===t?`${e}`:`${t.toFixed(6)}°`},adv_lon:e=>{const t=Mh(e);return void 0===t?`${e}`:`${t.toFixed(6)}°`},config:e=>{const t=Mh(e);return void 0===t?`Unknown (${e})`:function(e,t){const i={};for(const o of t)i[o.label]=(e&o.value)===o.value;return i}(t,Oh)}},il([rc({type:Boolean})],Eh.prototype,"open",void 0),il([rc({type:Object})],Eh.prototype,"hass",void 0),il([rc({type:String})],Eh.prototype,"entryId",void 0),il([rc({type:String})],Eh.prototype,"targetPrefix",void 0),il([rc({type:Boolean})],Eh.prototype,"isLocal",void 0),il([rc({type:Boolean})],Eh.prototype,"narrow",void 0),il([rc({type:String})],Eh.prototype,"nodeName",void 0),il([sc()],Eh.prototype,"_selectedCommand",void 0),il([sc()],Eh.prototype,"_paramValues",void 0),il([sc()],Eh.prototype,"_response",void 0),il([sc()],Eh.prototype,"_executing",void 0),il([sc()],Eh.prototype,"_error",void 0),il([sc()],Eh.prototype,"_deviceResponses",void 0),Eh=Dh=il([tc("meshcore-command-dialog")],Eh);const Ph="meshcore-devices-open";let Hh=class extends hd{constructor(){super(),this.narrow=!1,this.firmwareRefreshToken=0,this._managedDevices={repeaters:[],clients:[]},this._contactsByPrefix={},this._loading=!0,this._error=null,this._confirmAction=null,this._confirmDialogOpen=!1,this._commandDialogOpen=!1,this._commandDialogTarget="",this._commandDialogIsLocal=!1,this._statusMessage=null,this._statusMessageTimeout=null,this._deviceEntities={},this._meshcoreDeviceMap={},this._entityRegistryLoaded=!1,this._hiddenSensors={},this._openRows={},this._phoneWidth=!1,this._stopMediaWatch=null,this._contextMenu=null,this._overlayPointerStarted=!1,this._settingsDeviceKey=null,this._hiddenSensorsModalKey=null,this._neighborContextMenu=null,this._neighborData={},oh(this,{isOpen:()=>null!==this._contextMenu,onEscape:()=>this._dismissContextMenu(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="tile-context"]')}}),oh(this,{isOpen:()=>null!==this._neighborContextMenu,onEscape:()=>this._dismissNeighborContextMenu(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="neighbor-context"]')}}),oh(this,{isOpen:()=>null!==this._settingsDeviceKey,onEscape:()=>this._closeSettingsModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="device-settings"]')}}),oh(this,{isOpen:()=>null!==this._hiddenSensorsModalKey,onEscape:()=>this._closeHiddenSensorsModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="hidden-sensors"]')}})}connectedCallback(){super.connectedCallback(),this._loadHiddenSensors(),this._loadOpenRows();const e=uc("(max-width: 870px)",e=>{this._phoneWidth=e});this._phoneWidth=e.matches,this._stopMediaWatch=e.stop,this._loadManagedDevices()}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._stopMediaWatch)||void 0===e||e.call(this),this._stopMediaWatch=null,null!==this._statusMessageTimeout&&(clearTimeout(this._statusMessageTimeout),this._statusMessageTimeout=null)}updated(e){e.has("config")&&this._loadManagedDevices(),e.has("firmwareRefreshToken")&&void 0!==e.get("firmwareRefreshToken")&&this._loadManagedDevices(!0),e.has("hass")&&this.hass&&!this._entityRegistryLoaded&&this._loadEntityRegistry()}render(){var e,t,i,o,r;return this.hass?jl(qo||(qo=tl`
      <div class="devices-layout ${0}">
        <div class="content-area">
          ${0}

          ${0}
        </div>
      </div>

      <!-- Confirmation Dialog -->
      <meshcore-confirm-dialog
        .open=${0}
        .title=${0}
        .message=${0}
        @confirm=${0}
        @cancel=${0}>
      </meshcore-confirm-dialog>

      <!-- Command Dialog -->
      <meshcore-command-dialog
        .open=${0}
        .hass=${0}
        .entryId=${0}
        .targetPrefix=${0}
        .nodeName=${0}
        ?isLocal=${0}
        ?narrow=${0}
        @close=${0}>
      </meshcore-command-dialog>

      <!-- Tile Context Menu Modal -->
      ${0}

      <!-- Neighbor Context Menu Modal -->
      ${0}

      <!-- Settings Modal -->
      ${0}

      <!-- Hidden Sensors List Modal -->
      ${0}

      <!-- Status Toast -->
      ${0}
    `),this._isPhone()?"phone":"",this._error?jl(Bo||(Bo=tl`<div class="error-state"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg> ${0}</div>`),this._error):Xl,this._loading?jl(Vo||(Vo=tl`<div class="loading-state"><div class="loading-spinner"></div> Loading devices...</div>`)):jl(Ko||(Ko=tl`
                ${0}
                ${0}
                ${0}
              `),this._renderDeviceSections(this._managedDevices.repeaters,"repeater"),this._renderDeviceSections(this._managedDevices.clients,"client"),0===this._managedDevices.repeaters.length&&0===this._managedDevices.clients.length?jl(Uo||(Uo=tl`
                      <div class="empty-state">
                        <div class="empty-text">No managed devices</div>
                        <div class="empty-subtext">Add repeaters or clients in Settings → Integration to manage them here.</div>
                      </div>
                    `)):Xl),this._confirmDialogOpen,(null===(e=this._confirmAction)||void 0===e?void 0:e.title)||"",(null===(t=this._confirmAction)||void 0===t?void 0:t.message)||"",this._onConfirmAction,this._onConfirmCancel,this._commandDialogOpen,this.hass,null===(i=this.config)||void 0===i?void 0:i.entry_id,this._commandDialogTarget,null!==(o=null===(r=this.config)||void 0===r?void 0:r.node_name)&&void 0!==o?o:"",this._commandDialogIsLocal,this.narrow,this._onCommandDialogClose,this._contextMenu?jl(jo||(jo=tl`
        <div class="modal-overlay"
             @pointerdown=${0}
             @click=${0}>
          <div class="modal-card" data-a11y="tile-context"
               role="dialog" aria-modal="true" aria-label="${0} actions"
               @click=${0}
               @pointerdown=${0}>
            <div class="modal-header">
              <span class="modal-title">${0}</span>
              <button class="modal-close" aria-label="Close" @click=${0}
                      @pointerdown=${0}>&times;</button>
            </div>
            <div class="modal-body">
              <button class="modal-action danger" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg></span>
                ${0}
              </button>
            </div>
          </div>
        </div>
      `),this._onOverlayPointerDown,this._closeContextMenu,this._contextMenu.label,e=>e.stopPropagation(),e=>e.stopPropagation(),this._contextMenu.label,this._dismissContextMenu,e=>e.stopPropagation(),this._hideSensorFromContext,this._contextMenu.entityId===wh?"Hide Graph":"Hide Sensor"):Xl,this._neighborContextMenu?jl(Go||(Go=tl`
        <div class="modal-overlay"
             @pointerdown=${0}
             @click=${0}>
          <div class="modal-card" data-a11y="neighbor-context"
               role="dialog" aria-modal="true" aria-label="${0} actions"
               @click=${0}
               @pointerdown=${0}>
            <div class="modal-header">
              <span class="modal-title">${0}</span>
              <button class="modal-close" aria-label="Close" @click=${0}
                      @pointerdown=${0}>&times;</button>
            </div>
            <div class="modal-body">
              <button class="modal-action danger" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg></span>
                Remove Neighbor
              </button>
            </div>
          </div>
        </div>
      `),this._onOverlayPointerDown,this._closeNeighborContextMenu,this._neighborContextMenu.name,e=>e.stopPropagation(),e=>e.stopPropagation(),this._neighborContextMenu.name,this._dismissNeighborContextMenu,e=>e.stopPropagation(),this._removeNeighborFromContext):Xl,this._settingsDeviceKey?(()=>{const e=this._getSettingsDeviceContext();return e?jl(Wo||(Wo=tl`
        <div class="modal-overlay" @click=${0}>
          <div class="modal-card" data-a11y="device-settings"
               role="dialog" aria-modal="true" aria-label="${0} settings"
               @click=${0}>
            <div class="modal-header">
              <span class="modal-title">${0} Settings</span>
              <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
            </div>
            <div class="modal-body">
              <button class="modal-action" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg></span>
                View Hidden Sensors (${0})
              </button>

              <!-- Hide the message activity graph (repeaters): the keyboard
                   route, and the only one where long press does nothing -->
              ${0}

              <!-- Issue Command -->
              <button class="modal-action" ?disabled=${0} @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 19V7H4v12h16m0-16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h16m-7 14v-2h5v2h-5m-3.42-4L5.57 9H8.4l3.3 3.3c.39.39.39 1.03 0 1.42L8.42 17H5.59l4-4z"/></svg></span>
                Issue Command
              </button>

              <div class="modal-divider"></div>

              <!-- Reboot -->
              <button class="modal-action danger" ?disabled=${0} @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>
                Reboot Device
              </button>

              <!-- Start OTA (repeaters only) -->
              ${0}
            </div>
          </div>
        </div>
      `),this._closeSettingsModal,e.name,e=>e.stopPropagation(),e.name,this._closeSettingsModal,this._openHiddenSensorsList,(this._hiddenSensors[this._settingsDeviceKey]||[]).length,"repeater"!==e.type||(this._hiddenSensors[this._settingsDeviceKey]||[]).includes(wh)?Xl:jl(Xo||(Xo=tl`
                <button class="modal-action" @click=${0}>
                  <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/></svg></span>
                  Hide Message Activity Graph
                </button>
              `),this._hideActivityGraphFromSettings),!e.isOnline,()=>{this._closeSettingsModal(),this._openCommandDialog(e.device,!1)},!e.isOnline,()=>{this._closeSettingsModal(),this._confirmActionDialog(`Reboot ${e.name}?`,"The device will restart.",()=>this._executeRemoteAction(e.device,"reboot"))},"repeater"===e.type?jl(Yo||(Yo=tl`
                <button class="modal-action danger" ?disabled=${0} @click=${0}>
                  <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 18h14v2H5v-2zm4.6-2.7L5 10.7l2-1.9 2.6 2.6L17 4l2 2-9.4 9.3z"/></svg></span>
                  Start OTA Update
                </button>
              `),!e.isOnline,()=>{this._closeSettingsModal(),this._confirmActionDialog(`Start OTA on ${e.name}?`,"The device will enter update mode.",()=>this._executeRemoteAction(e.device,"start ota"))}):Xl):Xl})():Xl,this._hiddenSensorsModalKey?this._renderHiddenSensorsModal():Xl,this._statusMessage?jl(Qo||(Qo=tl`<div class="status-toast ${0}">${0}${0}</div>`),this._statusMessage.type,"success"===this._statusMessage.type?"✓ ":"✗ ",this._statusMessage.text):Xl):jl(Ho||(Ho=tl`<div class="content-area"><div class="loading-state"><div class="loading-spinner"></div> Initializing...</div></div>`))}_renderDeviceSections(e,t){return e.map(e=>this._renderDeviceSection(e,t))}_renderDeviceSection(e,t){var i,o,r,s;let a="unknown",n="Unknown";if(e.status_entity_id&&null!==(i=this.hass)&&void 0!==i&&i.states[e.status_entity_id]){const t=this.hass.states[e.status_entity_id].state;"on"===t?(a="online",n="Online"):"off"===t&&(a="offline",n="Offline")}else e.status&&(a="online"===e.status?"online":"offline"===e.status?"offline":"unknown",n="online"===e.status?"Online":"offline"===e.status?"Offline":"Unknown");const l="online"===a,d=this._getManagedDeviceKey(e,t),c=this._isRowOpen(d),h=this._isPhone(),p=this._getDeviceEntities(e,t),u=this._hiddenSensors[d]||[],g="repeater"===t&&u.includes(wh),m=u.filter(e=>e!==wh).length,v="repeater"===t&&e.neighbors_enabled,f=this._neighborData[e.pubkey_prefix],y="repeater"===t&&null!==ud(this.hass,e.firmware_update_entity_id),b=p.find(e=>"uptime_hours"===e.metricKey),_=l&&b?this._formatUptimeFromEntity(b.entity_id):"",x=this._contactsByPrefix[null===(o=e.pubkey_prefix)||void 0===o?void 0:o.toLowerCase()],w=null==x?void 0:x.adv_lat,k=null==x?void 0:x.adv_lon,$=null==x?void 0:x.last_advert,C="number"==typeof w?w:NaN,S="number"==typeof k?k:NaN,M=Number.isFinite(C)&&Number.isFinite(S)&&(0!==C||0!==S);c&&v&&!f&&this._loadNeighbors(e);const A=`device-body-${d}`,I=jl(Jo||(Jo=tl`
      <button class="settings-btn" @click=${0} title="Device settings" aria-label="Device settings">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
      </button>
    `),()=>this._settingsDeviceKey=d);return jl(Zo||(Zo=tl`
      <div class="device-section ${0}" @tile-context-menu=${0}>
        <div class="device-row" @click=${0}>
          <button class="row-toggle" type="button"
                  aria-expanded=${0}
                  aria-controls=${0}
                  @click=${0}>
            <span class="row-chevron" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
            </span>
            <span class="section-icon ${0}" aria-hidden="true">
              ${0}
            </span>
            <span class="device-name">${0}</span>
            ${0}
            ${0}
          </button>
          <div class="header-controls">
            ${0}
            <div class="status-badge ${0}"
                 @click=${0}
                 style="${0}">
              <span class="status-dot ${0}"></span>
              <span class="status-text">${0}${0}</span>
            </div>
          </div>
        </div>

        ${0}
      </div>
    `),c?"open":"",e=>this._onTileContextMenu(e,d),e=>this._onRowClick(e,d),c?"true":"false",c?A:Xl,()=>this._toggleRow(d),t,jl("repeater"===t?er||(er=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`):tr||(tr=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`)),e.name,jl(h?ir||(ir=tl`<span class="visually-hidden">${0}</span>`):or||(or=tl`<span class="device-type">${0}</span>`),"repeater"===t?"Repeater":"Client"),!c&&y?jl(rr||(rr=tl`<span class="update-marker" title="Firmware update available">Update</span>`)):Xl,h?Xl:I,a,()=>e.status_entity_id&&this._fireMoreInfo(e.status_entity_id),e.status_entity_id?"cursor:pointer":"",a,n,_&&!h?jl(sr||(sr=tl` · ${0}`),_):Xl,c?jl(ar||(ar=tl`
          <div class="device-body" id=${0}>
            <div class="device-details">
              <div class="device-meta">
                ${0}
                <span>Key: ${0}</span>
                ${0}
                ${0}
              </div>
              ${0}
            </div>

            ${0}

            ${0}

            ${0}

            <div class="actions-row">
              <button class="action-btn" ?disabled=${0} @click=${0}>Flood Advert</button>
              <button class="action-btn" ?disabled=${0} @click=${0}>Sync Clock</button>
            </div>
          </div>
        `),A,e.firmware_version?jl(nr||(nr=tl`<span>Firmware: v${0}</span>`),null!==(r=null===(s=e.firmware_version.match(/(\d+\.\d+\.\d+)/))||void 0===s?void 0:s[1])&&void 0!==r?r:e.firmware_version):Xl,e.pubkey_prefix,M?jl(lr||(lr=tl`<span>Loc: ${0}, ${0}</span>`),C.toFixed(4),S.toFixed(4)):Xl,h&&_?jl(dr||(dr=tl`<span>Uptime: ${0}</span>`),_):Xl,h?I:Xl,"repeater"===t?md(this.hass,e.firmware_update_entity_id,"repeater"):Xl,p.length>0?jl(cr||(cr=tl`
                  <meshcore-node-summary
                    .hass=${0}
                    .device=${0}
                    .entities=${0}
                    .hiddenCount=${0}
                    .activityChartHideable=${0}
                    .activityChartHidden=${0}
                    .fallbackLatitude=${0}
                    .fallbackLongitude=${0}
                    .fallbackUpdated=${0}>
                  </meshcore-node-summary>
                `),this.hass,{...e,type:t},p,m,"repeater"===t,g,w,k,$):Xl,v?this._renderInlineNeighbors(e,f):Xl,!l,()=>this._executeRemoteAction(e,"advert"),!l,()=>this._executeRemoteAction(e,"clock sync")):Xl)}_isPhone(){return this.narrow||this._phoneWidth}_onRowClick(e,t){const i=e.target;(i===e.currentTarget||i.classList.contains("header-controls"))&&this._toggleRow(t)}_isRowOpen(e){const t=this._openRows[e];if("boolean"==typeof t)return t;const{repeaters:i,clients:o}=this._managedDevices;return i.length+o.length===1}_toggleRow(e){this._openRows={...this._openRows,[e]:!this._isRowOpen(e)};try{localStorage.setItem(Ph,JSON.stringify(this._openRows))}catch(e){}}_loadOpenRows(){try{const e=JSON.parse(localStorage.getItem(Ph)||"{}"),t={};if(e&&"object"==typeof e&&!Array.isArray(e))for(const[i,o]of Object.entries(e))"boolean"==typeof o&&(t[i]=o);this._openRows=t}catch(e){this._openRows={}}}_renderInlineNeighbors(e,t){return!t||t.loading?jl(hr||(hr=tl`
        <div class="neighbor-section">
          <div class="subsection-label">Neighbors</div>
          <div class="neighbor-loading"><div class="loading-spinner"></div> Loading neighbors...</div>
        </div>
      `)):0===t.neighbors.length?jl(pr||(pr=tl`
        <div class="neighbor-section">
          <div class="subsection-label">Neighbors</div>
          <div style="font-size: 13px; color: var(--secondary-text-color); padding: 8px 0;">No neighbors found</div>
        </div>
      `)):jl(ur||(ur=tl`
      <div class="neighbor-section">
        <div class="subsection-label">Neighbors (${0})</div>

        ${0}

        <table class="neighbor-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>SNR</th>
              <th>Seen (48h)</th>
              <th>Last Heard</th>
            </tr>
          </thead>
          <tbody>
            ${0}
          </tbody>
        </table>
      </div>
    `),t.neighbors.length,t.chartData.length>0?jl(gr||(gr=tl`
              <div class="chart-container">
                <meshcore-snr-chart
                  .data=${0}
                  .neighbors=${0}
                  width="550"
                  height="200"
                  timeRange="24">
                </meshcore-snr-chart>
              </div>
            `),t.chartData,t.neighbors.map(e=>e.pubkey_prefix)):Xl,t.neighbors.map(t=>{var i;return jl(mr||(mr=tl`
              <tr @contextmenu=${0}
                  ${0}>
                <td><code>${0}</code></td>
                <td class=${0}>
                  <span class="clickable-value"
                        @click=${0}>
                    ${0} dB
                  </span>
                </td>
                <td>
                  <span class="clickable-value"
                        @click=${0}>
                    ${0}×
                  </span>
                </td>
                <td>${0}</td>
              </tr>
            `),i=>this._onNeighborRightClick(i,t,e.pubkey_prefix),hh(()=>this._onNeighborRightClick(new MouseEvent("contextmenu"),t,e.pubkey_prefix)),t.name&&t.name!==t.pubkey_prefix.substring(0,6).toUpperCase()?`${t.name} (${t.pubkey_prefix.substring(0,6).toUpperCase()})`:t.pubkey_prefix.substring(0,6).toUpperCase(),t.snr>5?"snr-good":t.snr>=0?"snr-fair":"snr-poor",i=>{i.stopPropagation(),this._openNeighborMoreInfo(e.pubkey_prefix,t.pubkey_prefix,"snr")},t.snr.toFixed(1),i=>{i.stopPropagation(),this._openNeighborMoreInfo(e.pubkey_prefix,t.pubkey_prefix,"seen")},null!==(i=t.seen_48h)&&void 0!==i?i:0,this._formatRelativeTime(t.last_seen))}))}async _loadEntityRegistry(){if(this.hass&&!this._entityRegistryLoaded){this._entityRegistryLoaded=!0;try{const{meshcoreDeviceMap:e,deviceEntities:t}=await Lh(this.hass);this._meshcoreDeviceMap=e,this._deviceEntities=t}catch(e){console.error("Failed to load entity registry:",e)}}}_getDeviceEntities(e,t){var i;if(!this.hass||!this.config)return[];const o=this._getManagedDeviceKey(e,t),r=new Set(this._hiddenSensors[o]||[]),s=(null===(i=this.selectedDevice)||void 0===i?void 0:i.entry_id)||"",a=e.pubkey_prefix||"",n=`${s}_${t}_${a}`,l=this._meshcoreDeviceMap[n];if(l&&this._deviceEntities[l])return this._deviceEntities[l].filter(e=>!r.has(e.entity_id));for(const[e,i]of Object.entries(this._meshcoreDeviceMap))if(e.includes(a)&&e.includes(t)&&this._deviceEntities[i])return this._deviceEntities[i].filter(e=>!r.has(e.entity_id));const d=a.substring(0,6).toLowerCase();if(!d)return[];const c=[];for(const e of Object.values(this._deviceEntities))for(const t of e)t.entity_id.toLowerCase().includes(d)&&!r.has(t.entity_id)&&c.push(t);return c.sort((e,t)=>e.sortOrder-t.sortOrder)}async _loadNeighbors(e){if(this.hass){this._neighborData={...this._neighborData,[e.pubkey_prefix]:{neighbors:[],chartData:[],loading:!0,loaded:!1}};try{var t;const i=await async function(e,t,i){try{const o={type:"meshcore_chat/get_neighbors",target_prefix:t};return i&&(o.entry_id=i),(await e.callWS(o)).neighbors||[]}catch(e){return[]}}(this.hass,e.pubkey_prefix,null===(t=this.config)||void 0===t?void 0:t.entry_id);let o=[];i.length>0&&(o=await this._fetchSNRHistory(i)),this._neighborData={...this._neighborData,[e.pubkey_prefix]:{neighbors:i,chartData:o,loading:!1,loaded:!0}}}catch(t){console.error(`Failed to load neighbors for ${e.name}:`,t),this._neighborData={...this._neighborData,[e.pubkey_prefix]:{neighbors:[],chartData:[],loading:!1,loaded:!0}}}}}async _fetchSNRHistory(e){if(!this.hass)return[];try{const t=e.filter(e=>{var t;return null===(t=e.entity_ids)||void 0===t?void 0:t.snr}).map(e=>e.entity_ids.snr);if(0===t.length)return[];const i=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(Date.now()-864e5).toISOString(),end_time:(new Date).toISOString(),statistic_ids:t,period:"hour"}),o={};return Object.entries(i).forEach(([t,i])=>{const r=e.find(e=>{var i;return(null===(i=e.entity_ids)||void 0===i?void 0:i.snr)===t});r&&Array.isArray(i)&&i.forEach(e=>{if(e.start&&null!=e.mean){const t=new Date(e.start).getTime();o[t]||(o[t]={}),o[t][r.pubkey_prefix]=e.mean}})}),Object.entries(o).map(([e,t])=>({timestamp:parseInt(e,10),values:t})).sort((e,t)=>e.timestamp-t.timestamp)}catch(e){return[]}}async _loadManagedDevices(e=!1){if(this.hass)try{var t;e||(this._loading=!0),this._error=null;const i=await async function(e,t){try{const i={type:"meshcore_chat/get_managed_devices"};t&&(i.entry_id=t);const o=await e.callWS(i);return{repeaters:o.repeaters||[],clients:o.clients||[]}}catch(e){return{repeaters:[],clients:[]}}}(this.hass,null===(t=this.config)||void 0===t?void 0:t.entry_id);this._managedDevices=i,this._loadContacts()}catch(e){this._error=`Failed to load devices: ${String(e)}`}finally{this._loading=!1}}async _loadContacts(){if(this.hass)try{var e,t;const i=(null===(e=this.selectedDevice)||void 0===e?void 0:e.entry_id)||(null===(t=this.config)||void 0===t?void 0:t.entry_id),o=await Vd(this.hass,i),r={};for(const e of o)e.pubkey_prefix&&(r[e.pubkey_prefix.toLowerCase()]=e);this._contactsByPrefix=r}catch(e){}}async _executeRemoteAction(e,t){if(this.hass)try{var i;const o=await Wd(this.hass,e.pubkey_prefix,t,null===(i=this.config)||void 0===i?void 0:i.entry_id);o.success?this._showStatusMessage(`${e.name}: ${t} → ${o.response||"OK"}`,"success"):this._showStatusMessage(`${e.name}: ${t} failed — ${o.response||"error"}`,"error")}catch(i){this._showStatusMessage(`${e.name}: ${t} failed — ${String(i)}`,"error")}}_fireMoreInfo(e){const t=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}_formatUptimeFromEntity(e){var t,i,o;const r=null===(t=this.hass)||void 0===t?void 0:t.states[e];if(!r||"unavailable"===r.state||"unknown"===r.state)return"";const s=parseFloat(r.state);if(!Number.isFinite(s))return"";let a;switch(null!==(i=null===(o=r.attributes)||void 0===o?void 0:o.unit_of_measurement)&&void 0!==i?i:"s"){case"d":a=86400*s;break;case"h":a=3600*s;break;case"min":a=60*s;break;default:a=s}if(a<60)return`${Math.floor(a)}s`;if(a<3600)return`${Math.floor(a/60)}m`;if(a<86400){const e=Math.floor(a/3600),t=Math.floor(a%3600/60);return t>0?`${e}h ${t}m`:`${e}h`}const n=Math.floor(a/86400),l=Math.floor(a%86400/3600);return l>0?`${n}d ${l}h`:`${n}d`}_confirmActionDialog(e,t,i){this._confirmAction={title:e,message:t,onConfirm:i},this._confirmDialogOpen=!0}async _onConfirmAction(){if(this._confirmDialogOpen=!1,this._confirmAction)try{await this._confirmAction.onConfirm()}catch(e){this._showStatusMessage(`Error: ${String(e)}`,"error")}this._confirmAction=null}_onConfirmCancel(){this._confirmDialogOpen=!1,this._confirmAction=null}_openCommandDialog(e,t){this._commandDialogTarget=e.pubkey_prefix,this._commandDialogIsLocal=t,this._commandDialogOpen=!0}_onCommandDialogClose(){this._commandDialogOpen=!1,this._commandDialogTarget="",this._commandDialogIsLocal=!1}_getManagedDeviceKey(e,t){var i;return`${(null===(i=this.selectedDevice)||void 0===i?void 0:i.entry_id)||""}_${t}_${e.pubkey_prefix}`}_loadHiddenSensors(){try{const e=localStorage.getItem("meshcore-hidden-sensors");e&&(this._hiddenSensors=JSON.parse(e))}catch(e){this._hiddenSensors={}}}_saveHiddenSensors(){try{localStorage.setItem("meshcore-hidden-sensors",JSON.stringify(this._hiddenSensors))}catch(e){}}_hideSensor(e,t){const i=this._hiddenSensors[e]||[];i.includes(t)||(this._hiddenSensors={...this._hiddenSensors,[e]:[...i,t]},this._saveHiddenSensors())}_unhideSensor(e,t){const i=this._hiddenSensors[e]||[];if(this._hiddenSensors={...this._hiddenSensors,[e]:i.filter(e=>e!==t)},0===this._hiddenSensors[e].length){const t={...this._hiddenSensors};delete t[e],this._hiddenSensors=t}this._saveHiddenSensors()}_unhideAllSensors(e){const t={...this._hiddenSensors};delete t[e],this._hiddenSensors=t,this._saveHiddenSensors()}_onTileContextMenu(e,t){const{entityId:i,label:o}=e.detail;this._contextMenu={entityId:i,label:o,deviceKey:t},this._overlayPointerStarted=!1}_onOverlayPointerDown(){this._overlayPointerStarted=!0}_dismissContextMenu(){this._overlayPointerStarted=!1,this._contextMenu=null}_closeContextMenu(){this._overlayPointerStarted&&this._dismissContextMenu()}_hideSensorFromContext(){this._contextMenu&&(this._hideSensor(this._contextMenu.deviceKey,this._contextMenu.entityId),this._showStatusMessage(`Hidden: ${this._contextMenu.label}`,"success"),this._contextMenu=null)}_onNeighborRightClick(e,t,i){e.preventDefault(),this._neighborContextMenu={name:t.name||t.pubkey_prefix,neighborPubkey:t.pubkey_prefix,repeaterPubkey:i},this._overlayPointerStarted=!1}_dismissNeighborContextMenu(){this._overlayPointerStarted=!1,this._neighborContextMenu=null}_closeNeighborContextMenu(){this._overlayPointerStarted&&this._dismissNeighborContextMenu()}_removeNeighborFromContext(){if(!this._neighborContextMenu)return;const{name:e,neighborPubkey:t,repeaterPubkey:i}=this._neighborContextMenu;this._neighborContextMenu=null,this._confirmActionDialog(`Remove neighbor ${e}?`,"This will remove the neighbor from the repeater and delete its sensors from HA. This cannot be undone.",()=>this._executeRemoveNeighbor(i,t,e))}_openNeighborMoreInfo(e,t,i){var o;const r=e.substring(0,10).toLowerCase(),s=t.substring(0,6).toLowerCase(),a="snr"===i?`sensor.meshcore_${r}_neighbor_${s}`:`sensor.meshcore_${r}_neighbor_${s}_seen`;null!==(o=this.hass)&&void 0!==o&&o.states[a]&&this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:a},bubbles:!0,composed:!0}))}async _executeRemoveNeighbor(e,t,i){if(this.hass)try{var o,r;const s=await this.hass.callWS({type:"meshcore_chat/remove_neighbor",entry_id:null===(o=this.config)||void 0===o?void 0:o.entry_id,target_prefix:e,neighbor_pubkey:t}),a=null!==(r=null==s?void 0:s.entities_removed)&&void 0!==r?r:0;this._showStatusMessage(`Removed ${i} (${a} sensors deleted)`,"success");const n=this._managedDevices.repeaters.find(t=>t.pubkey_prefix===e);n&&await this._loadNeighbors(n)}catch(e){this._showStatusMessage(`Failed to remove ${i}: ${e.message||e}`,"error")}}_getSettingsDeviceContext(){const e=this._settingsDeviceKey;if(!e)return null;const t=[...this._managedDevices.repeaters.map(e=>({device:e,type:"repeater"})),...this._managedDevices.clients.map(e=>({device:e,type:"client"}))];for(const{device:o,type:r}of t)if(this._getManagedDeviceKey(o,r)===e){var i;let e=!1;return e=o.status_entity_id&&null!==(i=this.hass)&&void 0!==i&&i.states[o.status_entity_id]?"on"===this.hass.states[o.status_entity_id].state:"online"===o.status,{device:o,type:r,name:o.name,isOnline:e}}return null}_closeSettingsModal(){this._settingsDeviceKey=null}_hideActivityGraphFromSettings(){const e=this._settingsDeviceKey;e&&(this._hideSensor(e,wh),this._showStatusMessage(`Hidden: ${kh}`,"success"),this._closeSettingsModal())}_openHiddenSensorsList(){this._hiddenSensorsModalKey=this._settingsDeviceKey,this._settingsDeviceKey=null}_renderHiddenSensorsModal(){const e=this._hiddenSensorsModalKey,t=(this._hiddenSensors[e]||[]).map(e=>{if(e===wh)return{entityId:e,label:kh};let t=e;for(const i of Object.values(this._deviceEntities)){const o=i.find(t=>t.entity_id===e);if(o){t=o.label;break}}return{entityId:e,label:t}});return jl(vr||(vr=tl`
      <div class="modal-overlay" @click=${0}>
        <div class="modal-card" data-a11y="hidden-sensors"
             role="dialog" aria-modal="true" aria-label="Hidden sensors"
             @click=${0}>
          <div class="modal-header">
            <span class="modal-title">Hidden Sensors</span>
            <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
          </div>
          <div class="modal-body">
            ${0}
          </div>
          ${0}
        </div>
      </div>
    `),this._closeHiddenSensorsModal,e=>e.stopPropagation(),this._closeHiddenSensorsModal,0===t.length?jl(fr||(fr=tl`<div class="empty-hidden">No hidden sensors</div>`)):t.map(t=>jl(yr||(yr=tl`
                  <div class="hidden-sensor-item">
                    <div>
                      <div class="hidden-sensor-name">${0}</div>
                      ${0}
                    </div>
                    <button class="unhide-btn" @click=${0}>Unhide</button>
                  </div>
                `),t.label,t.entityId===wh?Xl:jl(br||(br=tl`<div class="hidden-sensor-id">${0}</div>`),t.entityId),()=>this._unhideSensor(e,t.entityId))),t.length>1?jl(_r||(_r=tl`
                <div class="modal-footer">
                  <button class="action-btn" @click=${0}>Unhide All</button>
                </div>
              `),()=>{this._unhideAllSensors(e)}):Xl)}_closeHiddenSensorsModal(){this._hiddenSensorsModalKey=null}_showStatusMessage(e,t){this._statusMessage={text:e,type:t},null!==this._statusMessageTimeout&&clearTimeout(this._statusMessageTimeout),this._statusMessageTimeout=window.setTimeout(()=>{this._statusMessage=null,this._statusMessageTimeout=null},5e3)}_formatRelativeTime(e){try{const t=Date.now()-new Date(e).getTime(),i=Math.floor(t/6e4);if(i<1)return"just now";if(i<60)return`${i}m ago`;const o=Math.floor(i/60);return o<24?`${o}h ago`:`${Math.floor(o/24)}d ago`}catch(e){return"unknown"}}};Hh.styles=[ac,vd,ll(xr||(xr=tl`
      :host {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      .devices-layout {
        display: flex;
        flex-direction: column;
        height: 100%;
      }

      .content-area {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 16px 16px max(16px, var(--mc-bottom-clearance, 0px));
        background: var(--primary-background-color, #fafafa);
      }

      .content-area::-webkit-scrollbar { width: 6px; }
      .content-area::-webkit-scrollbar-track { background: transparent; }
      .content-area::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
        border-radius: 3px;
      }

      /* One card per device: a one-line row that opens to the full card.
         Flex item spacing on this page uses margins, not flex gap (ignored
         before Safari 14.1 and Chrome 84). */
      .device-section {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 12px;
        margin-bottom: 8px;
      }

      .device-section:last-child {
        margin-bottom: 0;
      }

      .device-row {
        display: flex;
        align-items: center;
        padding: 6px 12px 6px 6px;
        cursor: pointer;
      }

      /* The toggle keeps its default automatic minimum width, so it never
         shrinks below its icons, the name's minimum and the Update marker;
         when even that does not fit, the status badge gives way instead. */
      .row-toggle {
        display: flex;
        align-items: center;
        flex: 1 1 auto;
        padding: 6px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }

      .row-toggle > * + * { margin-left: 8px; }

      .row-toggle:hover {
        background: var(--secondary-background-color, #f0f0f0);
      }

      .row-chevron {
        display: flex;
        flex-shrink: 0;
        color: var(--secondary-text-color);
        transition: transform 0.15s;
      }

      .device-section.open .row-chevron {
        transform: rotate(90deg);
      }

      /* The name takes the row's spare width up to its full length. The
         zero width keeps a long name from widening the toggle's minimum.
         On a phone it also keeps room for its first few letters (below). */
      .row-toggle .device-name {
        flex: 1 1 auto;
        width: 0;
        min-width: 0;
        max-width: -webkit-max-content;
        max-width: max-content;
      }

      .device-type {
        flex-shrink: 0;
        font-size: 12px;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      /* Shown on a closed row when the repeater offers a firmware update;
         the full notice is inside the opened card. */
      .update-marker {
        flex-shrink: 0;
        padding: 0 8px;
        border: 1px solid rgba(255, 152, 0, 0.45);
        border-radius: 10px;
        background: rgba(255, 152, 0, 0.15);
        color: #e65100;
        font-size: 11px;
        font-weight: 600;
        line-height: 18px;
        white-space: nowrap;
      }

      .header-controls {
        display: flex;
        align-items: center;
        min-width: 0;
        margin-left: 8px;
      }

      .header-controls > * + * { margin-left: 4px; }

      .header-controls .status-badge {
        flex-shrink: 1;
        min-width: 0;
        overflow: hidden;
      }

      .status-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }

      .device-body {
        padding: 4px 20px 20px;
      }

      .device-details {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
      }

      /* Phone: the icon shows the type and the uptime sits in the opened
         card, so the row spends its width on the name. */
      .phone .device-row { padding: 4px 8px 4px 2px; }
      .phone .row-toggle { padding: 4px; }
      .phone .row-toggle > * + * { margin-left: 6px; }
      .phone .row-toggle .section-icon { width: 24px; height: 24px; }
      .phone .row-toggle .device-name { font-size: 15px; min-width: 72px; }
      .phone .device-row .status-badge { padding: 4px 8px; }
      .phone .update-marker { padding: 0 6px; font-size: 10px; }

      .section-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        flex-shrink: 0;
      }

      .row-toggle .section-icon {
        width: 28px;
        height: 28px;
      }

      .section-icon.companion {
        background: rgba(3, 169, 244, 0.12);
        color: #0288d1;
      }

      .section-icon.repeater {
        background: var(--repeater-color-bg);
        color: var(--repeater-color);
      }

      .section-icon.client {
        background: var(--client-color-bg);
        color: var(--client-color);
      }

      .device-name {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .device-meta {
        min-width: 0;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .device-meta span {
        display: inline-block;
        margin-right: 12px;
      }

      /* The dot is followed by a text label. */
      .status-badge > .status-dot { margin-right: 4px; }

      .status-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        flex-shrink: 0;
        white-space: nowrap;
        max-width: 100%;
      }

      .status-badge.online {
        background: rgba(76, 175, 80, 0.12);
        color: #2e7d32;
      }

      .status-badge.offline {
        background: rgba(114, 114, 114, 0.12);
        color: #616161;
      }

      .status-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }

      .status-dot.online { background: #4caf50; }
      .status-dot.offline { background: #9e9e9e; }
      .status-dot.unknown { background: #ff9800; }

      .status-badge.unknown {
        background: rgba(255, 152, 0, 0.12);
        color: #e65100;
      }

      /* Sensor tiles grid */
      .subsection-label {
        font-size: 12px;
        font-weight: 600;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 8px;
        margin-top: 16px;
      }

      .sensor-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        grid-gap: 8px;
      }

      /* Neighbor section */
      .neighbor-section {
        margin-top: 16px;
      }

      .neighbor-table {
        width: 100%;
        /* separate (not collapse) so the 1px row dividers render the same
           crisp/light line as the node-summary sensor grid, rather than the
           slightly heavier collapsed-border rendering. */
        border-collapse: separate;
        border-spacing: 0;
        font-size: 13px;
        margin-top: 8px;
      }

      .neighbor-table th {
        text-align: left;
        padding: 6px 8px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        color: var(--secondary-text-color);
        font-weight: 600;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .neighbor-table tbody tr {
        cursor: context-menu;
      }

      .neighbor-table tbody tr:hover {
        background: var(--table-row-alternative-background-color, rgba(255,255,255,0.05));
      }

      .neighbor-table td {
        padding: 6px 8px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        color: var(--primary-text-color);
      }

      .neighbor-table code {
        font-size: 12px;
        background: var(--secondary-background-color, #f5f5f5);
        padding: 1px 4px;
        border-radius: 3px;
      }

      .snr-good { color: #4caf50; font-weight: 600; }
      .snr-fair { color: #ff9800; font-weight: 600; }
      .snr-poor { color: #f44336; font-weight: 600; }

      .neighbor-table .clickable-value {
        cursor: pointer;
        border-radius: 4px;
        padding: 2px 4px;
        margin: -2px -4px;
        transition: background 0.15s;
      }

      .neighbor-table .clickable-value:hover {
        background: var(--secondary-background-color, rgba(0,0,0,0.05));
      }

      /* Action buttons */
      /* A wrapping row: each item carries 6px on its left and bottom, and the
         row pulls back by the same amount. The 16px top margin stays as it
         was, so it still merges with the margin of the block above it. */
      .actions-row {
        display: flex;
        flex-wrap: wrap;
        margin: 16px 0 -6px -6px;
      }

      .actions-row > * { margin: 0 0 6px 6px; }

      /* An icon, when present, is followed by its text label. */
      .action-btn > svg { margin-right: 4px; }

      .action-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 6px 12px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .action-btn:hover:not(:disabled) {
        background: var(--secondary-background-color, #f5f5f5);
        border-color: var(--primary-color, #03a9f4);
      }

      .action-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .action-btn.primary {
        background: var(--primary-color, #03a9f4);
        color: #fff;
        border-color: var(--primary-color, #03a9f4);
      }

      .action-btn.primary:hover:not(:disabled) {
        opacity: 0.9;
      }

      /* Loading / empty / error */
      .loading-state {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 48px 16px;
        color: var(--secondary-text-color);
        font-size: 14px;
      }

      /* The spinner is followed by a text label. */
      .loading-state > .loading-spinner { margin-right: 8px; }
      .neighbor-loading > .loading-spinner { margin-right: 6px; }

      .loading-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid var(--divider-color, #e0e0e0);
        border-top-color: var(--primary-color, #03a9f4);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      .neighbor-loading {
        display: flex;
        align-items: center;
        padding: 12px 0;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      .neighbor-loading .loading-spinner {
        width: 14px;
        height: 14px;
      }

      @keyframes spin { to { transform: rotate(360deg); } }

      /* An icon followed by the error text. */
      .error-state > svg { margin-right: 8px; }

      .error-state {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        color: var(--error-color, #db4437);
        font-size: 13px;
        background: rgba(219, 68, 55, 0.08);
        border-radius: 8px;
        margin-bottom: 16px;
      }

      .empty-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 48px 16px;
        color: var(--secondary-text-color);
        text-align: center;
      }

      .empty-text { font-size: 14px; }
      .empty-subtext { font-size: 12px; margin-top: 8px; opacity: 0.7; }

      /* Toast */
      .status-toast {
        position: fixed;
        bottom: 20px;
        left: 20px;
        right: 20px;
        padding: 12px 16px;
        border-radius: 8px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 13px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
      }

      .status-toast.success { border-left: 4px solid #4caf50; }
      .status-toast.error { border-left: 4px solid var(--error-color, #db4437); color: var(--error-color, #db4437); }

      @keyframes slideIn {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }

      /* Settings gear button */
      .settings-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        transition: all 0.2s;
        margin-left: 8px;
        flex-shrink: 0;
      }

      .settings-btn:hover {
        background: var(--secondary-background-color, #f0f0f0);
        color: var(--primary-text-color);
      }

      /* Modal overlay */
      .modal-overlay {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.15s ease-out;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .modal-card {
        background: var(--card-background-color, #fff);
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        min-width: 260px;
        max-width: 400px;
        max-height: 80vh;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .modal-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
      }

      .modal-close {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        font-size: 18px;
      }

      .modal-close:hover {
        background: var(--secondary-background-color, #f0f0f0);
      }

      .modal-body {
        padding: 8px 0;
        overflow-y: auto;
      }

      /* The icon is followed by the action's text label. */
      .modal-action > .modal-action-icon { margin-right: 10px; }

      .modal-action {
        display: flex;
        align-items: center;
        padding: 12px 20px;
        cursor: pointer;
        transition: background 0.15s;
        color: var(--primary-text-color);
        font-size: 14px;
        border: none;
        background: none;
        width: 100%;
        text-align: left;
      }

      .modal-action:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }

      .modal-action.danger {
        color: var(--error-color, #db4437);
      }

      .modal-action-icon {
        display: flex;
        align-items: center;
        color: var(--secondary-text-color);
        flex-shrink: 0;
      }

      .modal-action.danger .modal-action-icon {
        color: var(--error-color, #db4437);
      }

      .modal-action:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .modal-action:disabled:hover {
        background: none;
      }

      .modal-divider {
        height: 1px;
        background: var(--divider-color, #e0e0e0);
        margin: 4px 0;
      }

      /* Hidden sensors list */
      .hidden-sensor-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 20px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .hidden-sensor-item:last-child {
        border-bottom: none;
      }

      .hidden-sensor-name {
        font-size: 13px;
        color: var(--primary-text-color);
      }

      .hidden-sensor-id {
        font-size: 11px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }

      .unhide-btn {
        padding: 4px 10px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 4px;
        background: var(--card-background-color, #fff);
        color: var(--primary-color, #03a9f4);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
      }

      .unhide-btn:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }

      .modal-footer {
        padding: 12px 20px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        display: flex;
        justify-content: flex-end;
      }

      .empty-hidden {
        padding: 20px;
        text-align: center;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      /* Chart container */
      .chart-container {
        margin-top: 8px;
        overflow-x: auto;
      }
    `))],il([rc({type:Object})],Hh.prototype,"hass",void 0),il([rc({type:Object})],Hh.prototype,"config",void 0),il([rc({type:Boolean})],Hh.prototype,"narrow",void 0),il([rc({type:Object})],Hh.prototype,"selectedDevice",void 0),il([rc({type:Number})],Hh.prototype,"firmwareRefreshToken",void 0),il([sc()],Hh.prototype,"_managedDevices",void 0),il([sc()],Hh.prototype,"_contactsByPrefix",void 0),il([sc()],Hh.prototype,"_loading",void 0),il([sc()],Hh.prototype,"_error",void 0),il([sc()],Hh.prototype,"_confirmAction",void 0),il([sc()],Hh.prototype,"_confirmDialogOpen",void 0),il([sc()],Hh.prototype,"_commandDialogOpen",void 0),il([sc()],Hh.prototype,"_commandDialogTarget",void 0),il([sc()],Hh.prototype,"_commandDialogIsLocal",void 0),il([sc()],Hh.prototype,"_statusMessage",void 0),il([sc()],Hh.prototype,"_statusMessageTimeout",void 0),il([sc()],Hh.prototype,"_deviceEntities",void 0),il([sc()],Hh.prototype,"_meshcoreDeviceMap",void 0),il([sc()],Hh.prototype,"_entityRegistryLoaded",void 0),il([sc()],Hh.prototype,"_hiddenSensors",void 0),il([sc()],Hh.prototype,"_openRows",void 0),il([sc()],Hh.prototype,"_phoneWidth",void 0),il([sc()],Hh.prototype,"_contextMenu",void 0),il([sc()],Hh.prototype,"_settingsDeviceKey",void 0),il([sc()],Hh.prototype,"_hiddenSensorsModalKey",void 0),il([sc()],Hh.prototype,"_neighborContextMenu",void 0),il([sc()],Hh.prototype,"_neighborData",void 0),Hh=il([tc("meshcore-devices-page")],Hh);let qh=class extends hd{constructor(){super(...arguments),this.selected=!1}render(){if(!this.contact)return jl(wr||(wr=tl``));const e=this.contact,t=this._getTypeClass(e.type),{label:i,cls:o}=this._getCategoryBadge(e);return jl(kr||(kr=tl`
      <div class=${0}>
        <div class="contact-avatar ${0}">
          ${0}
        </div>
        <div class="contact-info">
          <div class="contact-name">${0}</div>
          <div class="contact-prefix">${0}</div>
          <div class="contact-meta">
            ${0}
          </div>
        </div>
        <span class="category-badge ${0}">${0}</span>
      </div>
    `),this.selected?"contact-card selected":"contact-card",t,this._getTypeIcon(e.type),e.adv_name,e.pubkey_prefix,e.lastmod?`Last heard ${new Date(1e3*e.lastmod).toLocaleString()}`:"",o,i)}_getCategoryBadge(e){return e.added_to_node?{label:"Added",cls:"added"}:{label:"Discovered",cls:"discovered"}}_getTypeClass(e){switch(e){case 1:return"client";case 2:return"repeater";case 3:return"room-server";case 4:return"sensor";default:return"unknown"}}_getTypeIcon(e){switch(e){case 0:case 1:return jl($r||($r=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`));case 2:return jl(Cr||(Cr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`));case 3:return jl(Sr||(Sr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>`));case 4:return jl(Mr||(Mr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>`));default:return jl(Ar||(Ar=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`))}}};qh.styles=ll(Ir||(Ir=tl`
    :host {
      display: block;
      height: 100%;
    }

    /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
       and Chrome 84). */
    .contact-card > * + * { margin-left: 12px; }

    .contact-card {
      display: flex;
      align-items: center;
      padding: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
      background: var(--card-background-color, #fff);
      height: 100%;
      box-sizing: border-box;
    }

    .contact-card:hover {
      background: rgba(0, 0, 0, 0.02);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .contact-card.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      border-color: var(--primary-color, #03a9f4);
    }

    .contact-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    /* Scale down the inline 20px SVG icons inside avatars so the
       glyph reads as a tag-glyph, not a primary visual. */
    .contact-avatar svg { width: 16px; height: 16px; }

    /* Translucent backgrounds + saturated icon colour. Mirrors the
       category-badge treatment below so the avatar reads as a tag,
       not a brand-bright disc. */
    .contact-avatar.client      { background: var(--client-color-bg);  color: var(--client-color); }
    .contact-avatar.repeater    { background: var(--repeater-color-bg);  color: var(--repeater-color); }
    .contact-avatar.room-server { background: var(--room-server-color-bg); color: var(--room-server-color); }
    .contact-avatar.sensor      { background: var(--sensor-color-bg); color: var(--sensor-color); }
    .contact-avatar.unknown     { background: rgba(3, 169, 244, 0.15);  color: #0288d1; }

    .contact-info {
      flex: 1;
      overflow: hidden;
    }

    .contact-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .contact-prefix {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      font-family: monospace;
    }

    .contact-meta {
      font-size: 11px;
      color: var(--secondary-text-color, #727272);
      margin-top: 2px;
    }

    .category-badge {
      font-size: 10px;
      font-weight: 500;
      padding: 2px 8px;
      border-radius: 10px;
      white-space: nowrap;
      flex-shrink: 0;
      align-self: center;
    }
    .category-badge.added {
      background: rgba(3, 169, 244, 0.15);
      color: #0277bd;
    }
    .category-badge.discovered {
      background: rgba(76, 175, 80, 0.15);
      color: #2e7d32;
    }
  `)),il([rc({type:Object})],qh.prototype,"contact",void 0),il([rc({type:Boolean})],qh.prototype,"selected",void 0),qh=il([tc("meshcore-chat-contact-card")],qh);let Bh=class extends hd{constructor(){super(...arguments),this.selected=!1}render(){if(!this.node)return jl(Tr||(Tr=tl``));const e="adv_name"in this.node,t=e?2===this.node.type:"repeater"===this.node.type,i=e&&3===this.node.type,o=e?1===this.node.type:"client"===this.node.type,r=e&&4===this.node.type,s=e?this.node.adv_name:this.node.name,a=this.node.pubkey_prefix,n=e?this.node.last_advert:void 0;let l=jl(Or||(Or=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`)),d="Contact",c="";t?(l=jl(Rr||(Rr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`)),d="Repeater",c="repeater"):i?(l=jl(Fr||(Fr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>`)),d="Room Server",c="room-server"):r?(l=jl(zr||(zr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>`)),d="Sensor",c="sensor"):o&&(l=jl(Dr||(Dr=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`)),d="Client",c="client");const h=e&&(0!==this.node.adv_lat||0!==this.node.adv_lon),p=n?new Date(1e3*n).toLocaleTimeString():"Unknown";return jl(Er||(Er=tl`
      <div class=${0}>
        <div class="node-header">
          <div class=${0}>${0}</div>
          <div class="node-info">
            <div class="node-name">${0}</div>
            <div class="node-prefix">${0}</div>
            <div class=${0}>${0}</div>
          </div>
        </div>

        <div class="node-meta">
          ${0}
          ${0}
          ${0}
        </div>

        <div class="node-actions">
          ${0}
          ${0}
          <button class="action-btn danger" @click=${0}>Delete</button>
        </div>
      </div>
    `),this.selected?"node-card selected":"node-card",`node-avatar ${c}`,l,s,a,`node-type-label ${c}`,d,n?jl(Nr||(Nr=tl`<div class="meta-item"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px;"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg></span><span>${0}</span></div>`),p):jl(Lr||(Lr=tl``)),h?jl(Pr||(Pr=tl`<div class="location-indicator"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>${0}, ${0}</div>`),this.node.adv_lat.toFixed(3),this.node.adv_lon.toFixed(3)):jl(Hr||(Hr=tl``)),e&&this.node.out_path?jl(qr||(qr=tl`<div class="route-info">Route: ${0}...</div>`),this.node.out_path.substring(0,12)):jl(Br||(Br=tl``)),e?jl(Vr||(Vr=tl`
            <button class="action-btn" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>Message</button>
          `),e=>{e.stopPropagation(),this._dispatch("node-message")}):jl(Kr||(Kr=tl``)),t?jl(Ur||(Ur=tl`
            <button class="action-btn" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>Telemetry</button>
          `),e=>{e.stopPropagation(),this._dispatch("node-telemetry")}):jl(jr||(jr=tl``)),e=>{e.stopPropagation(),this._dispatch("node-delete")})}_dispatch(e){this.dispatchEvent(new CustomEvent(e,{detail:{node:this.node},bubbles:!0,composed:!0}))}};Bh.styles=ll(Gr||(Gr=tl`
    :host { display: block; }

    .node-card {
      display: flex;
      flex-direction: column;
      padding: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
      background: var(--card-background-color, #fff);
    }

    .node-card:hover {
      background: rgba(0, 0, 0, 0.02);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .node-card.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      border-color: var(--primary-color, #03a9f4);
    }

    /* Item spacing in this file uses margins, not flex gap (ignored before
       Safari 14.1 and Chrome 84). The meta row keeps its own 8px on top of
       the 12px between card rows. */
    .node-card > * + * { margin-top: 12px; }
    .node-card > .node-meta { margin-top: 20px; }

    .node-header { display: flex; align-items: flex-start; }
    .node-header > * + * { margin-left: 12px; }

    .node-avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: var(--primary-color, #03a9f4); color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-weight: 600; font-size: 20px; flex-shrink: 0;
    }

    .node-avatar.repeater { background: var(--repeater-color-bg); }
    .node-avatar.room-server { background: var(--room-server-color-bg); }
    .node-avatar.sensor { background: var(--sensor-color-bg); }
    .node-avatar.client { background: var(--client-color-bg); }

    .node-info { flex: 1; overflow: hidden; }

    .node-name {
      font-size: 14px; font-weight: 500; color: var(--primary-text-color);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .node-prefix {
      font-size: 12px; color: var(--secondary-text-color, #727272);
      font-family: monospace; margin-top: 2px;
    }

    .node-type-label {
      font-size: 11px; font-weight: 600; color: #fff;
      background: var(--primary-color, #03a9f4);
      padding: 2px 6px; border-radius: 4px;
      margin-top: 4px; display: inline-block;
    }

    .node-type-label.repeater { background: var(--repeater-color-bg); }
    .node-type-label.room-server { background: var(--room-server-color-bg); }
    .node-type-label.sensor { background: var(--sensor-color-bg); }
    .node-type-label.client { background: var(--client-color-bg); }

    .node-meta {
      display: flex; margin-top: 8px; padding-top: 8px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      font-size: 11px; color: var(--secondary-text-color, #727272);
    }
    .node-meta > * + * { margin-left: 12px; }

    .meta-item { display: flex; align-items: center; }
    .meta-item > * + * { margin-left: 4px; }

    .node-actions { display: flex; }
    .node-actions > * + * { margin-left: 6px; }

    .action-btn {
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px; background: transparent;
      color: var(--primary-text-color);
      font-size: 11px; font-weight: 500;
      cursor: pointer; transition: all 0.15s;
    }

    .action-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .action-btn.danger {
      color: var(--error-color, #db4437);
      border-color: rgba(219, 68, 55, 0.3);
    }

    .action-btn.danger:hover {
      background: var(--error-color, #db4437);
      color: #fff;
      border-color: var(--error-color, #db4437);
    }

    .location-indicator {
      display: inline-flex; align-items: center;
      padding: 2px 4px; background: rgba(0, 0, 0, 0.05);
      border-radius: 3px; font-size: 10px;
    }

    .route-info {
      font-size: 10px; color: var(--secondary-text-color, #727272);
      font-family: monospace;
    }
  `)),il([rc({type:Object})],Bh.prototype,"node",void 0),il([rc({type:Boolean})],Bh.prototype,"selected",void 0),Bh=il([tc("meshcore-node-card")],Bh);let Vh=class extends hd{constructor(){super(),this.open=!1,this.pendingAction=null,this.removeError="",this._confirming=!1,this._confirmAction=null,oh(this,{isOpen:()=>this.open,onEscape:()=>{this._confirming?(this._confirming=!1,this._confirmAction=null):this._close()}})}render(){var e;if(!this.open||!this.node)return jl(Wr||(Wr=tl``));const t="adv_name"in this.node,i=t?2===this.node.type:"repeater"===this.node.type,o=t&&3===this.node.type,r=t?1===this.node.type:"client"===this.node.type,s=t&&4===this.node.type,a=t?this.node.adv_name:this.node.name,n=this.node.pubkey_prefix,l=!0===(null===(e=this.hass)||void 0===e||null===(e=e.user)||void 0===e?void 0:e.is_admin),d=t&&!!this.node.added_to_node,c=d&&(r||o)||!!n&&!r||t&&l,h=t&&!d&&l;let p=jl(Xr||(Xr=tl`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`)),u="Contact",g="";return i?(p=jl(Yr||(Yr=tl`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`)),u="Repeater",g="repeater"):o?(p=jl(Qr||(Qr=tl`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>`)),u="Room Server",g="room-server"):s?(p=jl(Jr||(Jr=tl`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>`)),u="Sensor",g="sensor"):r&&(p=jl(Zr||(Zr=tl`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`)),u="Client",g="client"),jl(es||(es=tl`
      <div class="dialog-backdrop" @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Node detail — ${0}"
          @click=${0}>
          <div class="dialog-header">
            <div class=${0}>${0}</div>
            <div class="dialog-title">
              <div class="dialog-name">${0}</div>
              <div class="dialog-type">${0}</div>
            </div>
            <button class="dialog-close" aria-label="Close" @click=${0}>✕</button>
          </div>

          <div class="dialog-content">
            ${0}
          </div>
        </div>
      </div>
    `),this._close,a,e=>e.stopPropagation(),`dialog-avatar ${g}`,p,a,u,this._close,this._confirming?jl(ts||(ts=tl`
                  <div class="confirm-section">
                    <div class="confirm-text">
                      ${0}
                      ${0}
                    </div>
                    ${0}
                    ${0}
                    <div class="confirm-actions">
                      <button class="confirm-btn yes" @click=${0}>${0}</button>
                      <button class="confirm-btn no" @click=${0}>Cancel</button>
                    </div>
                  </div>
                `),"remove-contact"===this._confirmAction?"Remove this as an Added Contact?":"","remove-discovered"===this._confirmAction?"Remove from the discovered list?":"","remove-contact"===this._confirmAction?jl(is||(is=tl`
                      <div class="confirm-description">Removing the contact will make it a Discovered Contact.</div>
                    `)):jl(os||(os=tl``)),"remove-discovered"===this._confirmAction?jl(rs||(rs=tl`
                      <div class="confirm-description">It comes back if your radio hears it again. Your radio's contact list is not changed.</div>
                    `)):jl(ss||(ss=tl``)),()=>this._confirmAction_exec(),"remove-discovered"===this._confirmAction?"Yes, remove":"Yes",()=>{this._confirming=!1,this._confirmAction=null}):jl(as||(as=tl`
                  ${0}

                  <div class="section">
                    <div class="section-header">Information</div>
                    <div class="info-grid">
                      <div class="info-item">
                        <div class="info-label">Public Key Prefix</div>
                        <div class="info-value">${0}</div>
                      </div>
                      <div class="info-item">
                        <div class="info-label">Type</div>
                        <div class="info-value">${0}</div>
                      </div>
                      ${0}
                    </div>
                  </div>

                  ${0}

                  ${0}

                  ${0}
                `),c?jl(ns||(ns=tl`
                  <div class="section">
                    <div class="section-header">Quick Actions</div>
                    <div class="quick-actions ${0}">
                      ${0}
                      ${0}
                      ${0}
                    </div>
                  </div>
                  `),t?"":"full",t&&this.node.added_to_node&&(r||o)?jl(ls||(ls=tl`
                        <button class="action-btn" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>Message</button>
                      `),()=>this._dispatchEvent("message")):jl(ds||(ds=tl``)),n&&!r?jl(cs||(cs=tl`
                        <button class="action-btn" @click=${0}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M2 12a2 2 0 104 0 2 2 0 10-4 0zM10 12a2 2 0 104 0 2 2 0 10-4 0zM18 12a2 2 0 104 0 2 2 0 10-4 0zM7 10l3 2-3 2zM15 10l3 2-3 2z"/></svg>Trace</button>
                      `),()=>this._dispatchEvent("trace")):jl(hs||(hs=tl``)),l?t&&this.node.added_to_node?jl(us||(us=tl`<button class="action-btn warning"
                            ?disabled=${0}
                            @click=${0}>${0}</button>`),"remove-contact"===this.pendingAction,()=>{this._confirming=!0,this._confirmAction="remove-contact"},"remove-contact"===this.pendingAction?"Removing…":"Remove Contact"):t?jl(gs||(gs=tl`<button class="action-btn"
                            ?disabled=${0}
                            @click=${0}>${0}</button>`),"add-contact"===this.pendingAction,()=>this._dispatchEvent("add-contact"),"add-contact"===this.pendingAction?jl(ms||(ms=tl`Adding…`)):jl(vs||(vs=tl`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>Add Contact`))):jl(fs||(fs=tl``)):jl(ps||(ps=tl``))):jl(ys||(ys=tl``)),n,u,t?jl(bs||(bs=tl`
                        <div class="info-item">
                          <div class="info-label">Last Advert</div>
                          <div class="info-value">
                            ${0}
                          </div>
                        </div>
                        <div class="info-item">
                          <div class="info-label">Status</div>
                          <div class="info-value">${0}</div>
                        </div>
                      `),this.node.last_advert?new Date(1e3*this.node.last_advert).toLocaleString():"Unknown",this.node.added_to_node?"Added Contact":"Discovered Contact"):jl(_s||(_s=tl``)),!t||0===this.node.adv_lat&&0===this.node.adv_lon?jl(ws||(ws=tl``)):jl(xs||(xs=tl`
                        <div class="section">
                          <div class="section-header">Location</div>
                          <div class="info-grid">
                            <div class="info-item">
                              <div class="info-label">Latitude</div>
                              <div class="info-value">${0}</div>
                            </div>
                            <div class="info-item">
                              <div class="info-label">Longitude</div>
                              <div class="info-value">${0}</div>
                            </div>
                          </div>
                        </div>
                      `),this.node.adv_lat.toFixed(6),this.node.adv_lon.toFixed(6)),t&&this.node.out_path?jl(ks||(ks=tl`
                        <div class="section">
                          <div class="section-header">Network</div>
                          <div class="info-item">
                            <div class="info-label">Route (Outgoing Path)</div>
                            <div class="info-value">${0}</div>
                          </div>
                          ${0}
                        </div>
                      `),this.node.out_path,this.node.out_path_len?jl($s||($s=tl`
                                <div class="info-item" style="margin-top: 8px;">
                                  <div class="info-label">Path Length</div>
                                  <div class="info-value">${0} hops</div>
                                </div>
                              `),this.node.out_path_len):jl(Cs||(Cs=tl``))):jl(Ss||(Ss=tl``)),h?jl(Ms||(Ms=tl`
                    <div class="section remove-row">
                      <button class="action-btn danger"
                        ?disabled=${0}
                        @click=${0}>${0}</button>
                      ${0}
                    </div>
                  `),"remove-discovered"===this.pendingAction,()=>{this._confirming=!0,this._confirmAction="remove-discovered"},"remove-discovered"===this.pendingAction?"Removing…":"Remove from discovered list",this.removeError?jl(As||(As=tl`<div class="remove-error" role="alert">${0}</div>`),this.removeError):jl(Is||(Is=tl``))):jl(Ts||(Ts=tl``))))}_close(){this.open=!1,this._confirming=!1,this._confirmAction=null,this.dispatchEvent(new CustomEvent("node-detail-closed",{bubbles:!0,composed:!0}))}_dispatchEvent(e){this.dispatchEvent(new CustomEvent(`node-${e}`,{detail:{node:this.node},bubbles:!0,composed:!0}))}_confirmAction_exec(){const e=this._confirmAction;if(e&&this._dispatchEvent(e),"remove-discovered"===e)return this._confirming=!1,void(this._confirmAction=null);this._close()}};Vh.styles=ll(Os||(Os=tl`
    :host {
      display: contents;
    }

    .dialog-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 8px;
      max-width: 500px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
      animation: slideUp 0.3s;
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .dialog-header {
      display: flex;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    /* Flex item spacing in this file uses margins, not flex gap (ignored
       before Safari 14.1 and Chrome 84); grids use grid-gap. */
    .dialog-header > * + * { margin-left: 12px; }

    .dialog-avatar {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--primary-color, #03a9f4);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 24px;
      flex-shrink: 0;
    }

    .dialog-avatar.repeater { background: var(--repeater-color); }
    .dialog-avatar.room-server { background: var(--room-server-color); }
    .dialog-avatar.sensor { background: var(--sensor-color); }
    .dialog-avatar.client { background: var(--client-color); }

    .dialog-title { flex: 1; overflow: hidden; }

    .dialog-name {
      font-size: 18px;
      font-weight: 600;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .dialog-type {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-top: 2px;
    }

    .dialog-close {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: var(--secondary-text-color);
      padding: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .dialog-close:hover { color: var(--primary-text-color); }

    .dialog-content { padding: 16px; }

    .section { margin-bottom: 16px; }

    .section-header {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--secondary-text-color, #727272);
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 6px;
    }

    .quick-actions.full { grid-template-columns: 1fr; }

    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: transparent;
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
    }

    /* An icon followed by its text label. */
    .action-btn > svg { margin-right: 4px; }

    .action-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .action-btn.warning {
      color: #ff9800;
      border-color: rgba(255, 152, 0, 0.4);
    }

    .action-btn.warning:hover {
      background: #ff9800;
      color: #fff;
      border-color: #ff9800;
    }

    .action-btn.danger {
      color: var(--error-color, #db4437);
      border-color: rgba(219, 68, 55, 0.3);
    }

    .action-btn.danger:hover {
      background: var(--error-color, #db4437);
      color: #fff;
      border-color: var(--error-color, #db4437);
    }

    .action-btn:disabled {
      opacity: 0.6;
      cursor: wait;
      pointer-events: none;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 8px;
    }

    .info-item {
      padding: 8px;
      background: var(--primary-background-color, #fafafa);
      border-radius: 6px;
    }

    .info-label {
      font-size: 11px;
      color: var(--secondary-text-color, #727272);
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .info-value {
      font-size: 13px;
      color: var(--primary-text-color);
      margin-top: 4px;
      word-break: break-all;
      font-family: monospace;
    }

    .confirm-section {
      padding: 12px;
      background: rgba(219, 68, 55, 0.08);
      border: 1px solid rgba(219, 68, 55, 0.2);
      border-radius: 6px;
      margin-bottom: 12px;
    }

    .confirm-text {
      font-size: 13px;
      color: var(--primary-text-color);
      margin-bottom: 8px;
    }

    .confirm-description {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-bottom: 10px;
    }

    .confirm-actions { display: flex; }
    .confirm-actions > * + * { margin-left: 6px; }

    .confirm-btn {
      padding: 6px 10px;
      border: none;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .confirm-btn.yes { background: var(--error-color, #db4437); color: #fff; }
    .confirm-btn.no { background: var(--divider-color, #e0e0e0); color: var(--primary-text-color); }

    .remove-row {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 12px;
    }

    .remove-row .action-btn { width: 100%; }

    .remove-error {
      margin-top: 8px;
      font-size: 12px;
      color: var(--error-color, #db4437);
    }

  `)),il([rc({type:Object})],Vh.prototype,"node",void 0),il([rc({type:Boolean})],Vh.prototype,"open",void 0),il([rc({type:Object})],Vh.prototype,"hass",void 0),il([rc({type:String})],Vh.prototype,"pendingAction",void 0),il([rc({type:String})],Vh.prototype,"removeError",void 0),il([sc()],Vh.prototype,"_confirming",void 0),il([sc()],Vh.prototype,"_confirmAction",void 0),Vh=il([tc("meshcore-node-detail-dialog")],Vh);const Kh={clients:1,repeaters:2,room_servers:3,sensors:4},Uh={clients:"Clients",repeaters:"Repeaters",room_servers:"Room Servers",sensors:"Sensors"},jh={not_found:"This node is no longer in the discovered list.",is_added:"This node is an added contact. Remove it as a contact instead.",unauthorized:"Only administrators can remove nodes.",service_unavailable:"The MeshCore integration cannot remove discovered nodes. Update it and try again.",command_failed:"The MeshCore integration did not remove the node. Try again."};let Gh=class extends hd{constructor(){super(...arguments),this.contacts=[],this.channels=[],this.narrow=!1,this._viewportNarrow=!1,this._primaryFilter="all",this._typeFilter=null,this._searchQuery="",this._displayedContacts=[],this._totalCount=0,this._typeCounts={clients:0,repeaters:0,room_servers:0,sensors:0},this._l1Counts={all:0,added:0,discovered:0},this._loading=!1,this._nodeDetailDialogOpen=!1,this._pendingAction=null,this._removing=new Set,this._removeError="",this._sortBy="last_heard"}connectedCallback(){var e;super.connectedCallback(),null===(e=this._stopMediaWatch)||void 0===e||e.call(this);const t=uc("(max-width: 870px)",e=>{this._viewportNarrow=e});this._viewportNarrow=t.matches,this._stopMediaWatch=t.stop,this._loadCounts(),this._loadPage(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._stopMediaWatch)||void 0===e||e.call(this),this._stopMediaWatch=void 0,this._searchTimer&&(clearTimeout(this._searchTimer),this._searchTimer=void 0)}get _isNarrow(){return this.narrow||this._viewportNarrow}updated(e){super.updated(e),this._isNarrow?this.setAttribute("narrow",""):this.removeAttribute("narrow"),e.has("config")&&(this._displayedContacts=[],this._totalCount=0,this._loadCounts(),this._loadPage(!0))}render(){var e;return jl(Rs||(Rs=tl`
      <div class="nodes-layout">
        <div class="nodes-header">
          <!-- Level 1 filters -->
          <div class="l1-filters">
            ${0}
            ${0}
            ${0}
          </div>

          <!-- Level 2 filters (hidden when L1 = All) -->
          ${0}

          <!-- Search + actions row -->
          <div class="header-actions">
            <div class="search-bar" style="flex: 1;">
              <span class="search-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg></span>
              <input
                type="text"
                placeholder=${0}
                .value=${0}
                @input=${0}>
              ${0}
            </div>
            <select class="sort-select"
              .value=${0}
              @change=${0}>
              <option value="last_heard">Last Heard</option>
              <option value="name">Name</option>
              <option value="prefix">Pub Prefix</option>
            </select>
            ${0}
            <button class="sync-btn"
              @click=${0}>
              ⟳ Sync
            </button>
          </div>
        </div>

        <!-- Content area -->
        <div class="content-area">
          ${0}
        </div>
      </div>

      <!-- Node detail dialog -->
      <meshcore-node-detail-dialog
        .hass=${0}
        .node=${0}
        .pendingAction=${0}
        .removeError=${0}
        ?open=${0}
        @node-detail-closed=${0}
        @node-message=${0}
        @node-trace=${0}
        @node-add-contact=${0}
        @node-remove-contact=${0}
        @node-remove-discovered=${0}>
      </meshcore-node-detail-dialog>

    `),this._renderL1Button("all","All"),this._renderL1Button("added","★ Added"),this._renderL1Button("discovered","Discovered"),"all"!==this._primaryFilter?jl(Fs||(Fs=tl`
            <div class="l2-bar">
              ${0}
            </div>
          `),this._renderL2Buttons()):Xl,this._getSearchPlaceholder(),this._searchQuery,this._onSearchInput,this._searchQuery?jl(zs||(zs=tl`<button class="clear-search" @click=${0}>✕</button>`),()=>{this._searchQuery="",this._loadPage(!0)}):Xl,this._sortBy,e=>{this._sortBy=e.target.value,this._loadPage(!0)},!0===(null===(e=this.hass)||void 0===e||null===(e=e.user)||void 0===e?void 0:e.is_admin)?jl(Ds||(Ds=tl`
              <button class="clear-btn"
                @click=${0}
                title="Remove discovered contacts older than the configured threshold">
                Clear Stale
              </button>
            `),()=>this._clearStaleContacts()):Xl,()=>this._syncAll(),this._renderContactsContent(),this.hass,this._selectedNode,this._removingSelected()?"remove-discovered":this._pendingAction,this._removeError,this._nodeDetailDialogOpen,()=>{this._nodeDetailDialogOpen=!1},()=>this._dispatchNodeAction("message"),()=>this._dispatchNodeAction("trace"),()=>this._dispatchNodeAction("add-contact"),()=>this._dispatchNodeAction("remove-contact"),()=>this._removeDiscovered())}_renderL1Button(e,t){const i=this._l1Counts[e],o=this._primaryFilter===e,r=`l1-btn ${e} ${o?"active":""}`;return jl(Es||(Es=tl`
      <button
        class=${0}
        @click=${0}>
        ${0} <span class="l1-count">(${0})</span>
      </button>
    `),r,()=>this._setPrimaryFilter(e),t,i)}_renderL2Buttons(){return["clients","repeaters","room_servers","sensors"].filter(e=>this._typeCounts[e]>0).map(e=>{const t=this._typeFilter===e;return jl(Ns||(Ns=tl`
          <button
            class=${0}
            @click=${0}>
            ${0} <span class="l2-count">(${0})</span>
          </button>
        `),`l2-btn ${e} ${t?"active":""}`,()=>this._setTypeFilter(e),Uh[e],this._typeCounts[e])})}_setPrimaryFilter(e){this._primaryFilter!==e&&(this._primaryFilter=e,this._typeFilter=null,this._displayedContacts=[],this._totalCount=0,this._loadPage(!0))}_setTypeFilter(e){this._typeFilter===e?this._typeFilter=null:this._typeFilter=e,this._displayedContacts=[],this._totalCount=0,this._loadPage(!0)}_onSearchInput(e){this._searchQuery=e.target.value,this._searchTimer&&clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._loadPage(!0),300)}_getSearchPlaceholder(){const e=this._primaryFilter,t=this._typeFilter?Uh[this._typeFilter].toLowerCase():"nodes";return"all"===e?"Search all nodes...":`Search ${e} ${t}...`}async _loadPage(e=!1){if(this.hass){this._loading=!0;try{var t;const i=e?0:this._displayedContacts.length,o=this._typeFilter?Kh[this._typeFilter]:void 0,r=this._searchQuery.trim()||void 0,s=await async function(e,t="all",i={}){try{var o,r;const s={type:"meshcore_chat/get_contacts_paginated",category:t,limit:null!==(o=i.limit)&&void 0!==o?o:50,offset:null!==(r=i.offset)&&void 0!==r?r:0};return void 0!==i.nodeType&&(s.node_type=i.nodeType),i.search&&(s.search=i.search),i.entryId&&(s.entry_id=i.entryId),i.sortBy&&(s.sort_by=i.sortBy),await e.callWS(s)}catch(e){return{contacts:[],total:0,counts:{clients:0,repeaters:0,room_servers:0,sensors:0}}}}(this.hass,this._primaryFilter,{nodeType:o,search:r,limit:50,offset:i,entryId:null===(t=this.config)||void 0===t?void 0:t.entry_id,sortBy:this._sortBy});this._displayedContacts=e?s.contacts:[...this._displayedContacts,...s.contacts],this._totalCount=s.total,this._typeCounts=s.counts}catch(e){console.error("Failed to load contacts:",e)}finally{this._loading=!1}}}async _loadCounts(){if(this.hass)try{var e;this._l1Counts=await async function(e,t){try{const i={type:"meshcore_chat/get_node_counts"};return t&&(i.entry_id=t),await e.callWS(i)}catch(e){return{all:0,added:0,discovered:0}}}(this.hass,null===(e=this.config)||void 0===e?void 0:e.entry_id)}catch(e){console.error("Failed to load node counts:",e)}}async _clearStaleContacts(){var e;if(!this.hass)return;const t=prompt("Remove discovered contacts older than how many days?","30");if(!t)return;const i=parseInt(t,10);isNaN(i)||i<1||i>365||(await async function(e,t,i){try{const o={type:"meshcore_chat/clear_discovered_contacts"};return void 0!==t&&(o.days_threshold=t),i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{removed:0}}}(this.hass,i,null===(e=this.config)||void 0===e?void 0:e.entry_id)).removed>0&&(this._loadPage(!0),this._loadCounts(),this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0})))}_syncAll(){this._loadPage(!0),this._loadCounts(),this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0}))}_renderContactsContent(){return this._loading&&0===this._displayedContacts.length?jl(Ls||(Ls=tl`
        <div class="empty-state">
          <div class="empty-text">Loading...</div>
        </div>
      `)):0===this._displayedContacts.length?this._renderEmptyState():jl(Ps||(Ps=tl`
      <div class="nodes-grid">
        ${0}
      </div>
      ${0}
    `),this._displayedContacts.map(e=>jl(Hs||(Hs=tl`
          <div @click=${0}>
            <meshcore-chat-contact-card .contact=${0}></meshcore-chat-contact-card>
          </div>
        `),()=>this._openNodeDetail(e),e)),this._displayedContacts.length<this._totalCount?jl(qs||(qs=tl`
        <div class="load-more">
          <button ?disabled=${0} @click=${0}>
            ${0}
          </button>
        </div>
      `),this._loading,()=>this._loadPage(),this._loading?"Loading...":`Load More (${this._displayedContacts.length} of ${this._totalCount})`):Xl)}_renderEmptyState(){const e=this._primaryFilter,t=this._typeFilter;let i=jl(Bs||(Bs=tl`<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" opacity="0.5"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`)),o="No nodes found",r="";return this._searchQuery?(o="No matching nodes",r=`No results for "${this._searchQuery}"`):"added"===e?(o="No added contacts",r=t?`No added ${Uh[t].toLowerCase()}`:"Add discovered contacts to see them here"):"discovered"===e?(o="No discovered nodes",r=t?`No discovered ${Uh[t].toLowerCase()}`:"Nodes seen on the mesh will appear here"):"all"===e&&(o="No nodes",r="No contacts or discovered nodes yet"),jl(Vs||(Vs=tl`
      <div class="empty-state">
        <div class="empty-icon">${0}</div>
        <div class="empty-text">${0}</div>
        ${0}
      </div>
    `),i,o,r?jl(Ks||(Ks=tl`<div class="empty-subtext">${0}</div>`),r):Xl)}_openNodeDetail(e){var t;this._selectedNode=e,this._selectedNodeEntryId=null===(t=this.config)||void 0===t?void 0:t.entry_id,this._removeError="",this._nodeDetailDialogOpen=!0}async _removeDiscovered(){const e=this._selectedNode,t=this._selectedNodeEntryId,i=null==e?void 0:e.public_key;if(!this.hass||!i||!t)return;const o=`${t}|${i}`;if(!this._removing.has(o)){this._removing=new Set([...this._removing,o]),this._removeError="";try{await async function(e,t,i){return e.callWS({type:"meshcore_chat/remove_discovered_contact",entry_id:i,public_key:t})}(this.hass,i,t),this._isOpenFor(t,i)&&(this._nodeDetailDialogOpen=!1),await Promise.all([this._loadPage(!0),this._loadCounts()]),this.dispatchEvent(new CustomEvent("contacts-changed",{bubbles:!0,composed:!0}))}catch(e){const o=null==e?void 0:e.code;var r;this._isOpenFor(t,i)&&(this._removeError=null!==(r=jh[null!=o?o:""])&&void 0!==r?r:"Could not remove the node. Try again."),"not_found"===o&&(this._loadPage(!0),this._loadCounts())}finally{this._removing=new Set([...this._removing].filter(e=>e!==o))}}}_isOpenFor(e,t){var i;return this._nodeDetailDialogOpen&&this._selectedNodeEntryId===e&&(null===(i=this._selectedNode)||void 0===i?void 0:i.public_key)===t}_removingSelected(){var e;const t=null===(e=this._selectedNode)||void 0===e?void 0:e.public_key,i=this._selectedNodeEntryId;return!!t&&!!i&&this._removing.has(`${i}|${t}`)}_dispatchNodeAction(e){"add-contact"!==e&&"remove-contact"!==e||(this._pendingAction=e),this.dispatchEvent(new CustomEvent("node-action",{detail:{action:e,node:this._selectedNode},bubbles:!0,composed:!0})),"message"!==e&&"delete"!==e||(this._nodeDetailDialogOpen=!1)}clearPendingAction(){this._pendingAction=null}async refreshAfterMutation(e){if(await Promise.all([this._loadPage(!0),this._loadCounts()]),this._nodeDetailDialogOpen&&this._selectedNode&&e){const t=this._displayedContacts.find(t=>!(!t.public_key||t.public_key!==e)||!(!t.pubkey_prefix||!e.startsWith(t.pubkey_prefix)));t?this._selectedNode={...t}:this._nodeDetailDialogOpen=!1}}};Gh.styles=ll(Us||(Us=tl`
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .nodes-layout {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    /* Flex item spacing on this page uses margins, not flex gap (ignored
       before Safari 14.1 and Chrome 84). */
    .nodes-header > * + * { margin-top: 8px; }

    .nodes-header {
      display: flex;
      flex-direction: column;
      padding: 12px;
      background: var(--card-background-color, #fff);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      flex-shrink: 0;
    }

    /* ─── Level 1 filter buttons ────────────────────────────────────── */

    .l1-filters {
      display: flex;
    }

    .l1-filters > * + * { margin-left: 6px; }

    /* The label text is followed by its count. */
    .l1-btn > .l1-count { margin-left: 4px; }

    .l1-btn {
      display: inline-flex;
      align-items: center;
      padding: 8px 14px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 20px;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      border-left: 3px solid transparent;
    }

    .l1-btn:hover {
      background: rgba(0, 0, 0, 0.03);
      color: var(--primary-text-color);
    }

    /* Inactive left-edge accent — same alpha as the active border
       below, so the active/inactive transition doesn't visibly jump
       in saturation. */
    .l1-btn.added,
    .l1-btn.all         { border-left-color: rgba(3, 169, 244, 0.5); }
    .l1-btn.discovered  { border-left-color: rgba(76, 175, 80, 0.5); }

    /* Active state: translucent category background + saturated text,
       matching the per-card category-badge treatment so the filter
       reads as the same tag concept. Normalize border-left-width back
       to 1px so the filled active button isn't visibly chunkier on the
       left than the other three sides (the 3px accent only makes
       sense as an inactive-state visual cue). */
    .l1-btn.active {
      border-left-width: 1px;
    }
    .l1-btn.active.all,
    .l1-btn.active.added {
      background: rgba(3, 169, 244, 0.15);
      color: #0277bd;
      border-color: rgba(3, 169, 244, 0.5);
      border-left-color: rgba(3, 169, 244, 0.5);
    }
    .l1-btn.active.discovered {
      background: rgba(76, 175, 80, 0.15);
      color: #2e7d32;
      border-color: rgba(76, 175, 80, 0.5);
      border-left-color: rgba(76, 175, 80, 0.5);
    }

    .l1-count {
      font-size: 11px;
      opacity: 0.8;
    }

    /* ─── Level 2 filter buttons ────────────────────────────────────── */

    .l2-bar {
      display: flex;
      align-items: center;
    }

    .l2-bar > * + * { margin-left: 6px; }

    .l2-btn > .l2-count { margin-left: 4px; }

    .l2-btn {
      display: inline-flex;
      align-items: center;
      padding: 5px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 14px;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .l2-btn:hover {
      background: rgba(0, 0, 0, 0.03);
      color: var(--primary-text-color);
    }

    /* Inactive L2 left-edge accent — same alpha as the active border
       below for a clean active/inactive transition. */
    .l2-btn.clients      { border-left: 2px solid var(--client-color); }
    .l2-btn.repeaters    { border-left: 2px solid var(--repeater-color); }
    .l2-btn.room_servers { border-left: 2px solid var(--room-server-color); }
    .l2-btn.sensors      { border-left: 2px solid var(--sensor-color); }

    /* When active, normalize the left edge back to 1px so the filled
       button doesn't have a chunkier left border than its other edges. */
    .l2-btn.active {
      border-left-width: 1px;
    }

    /* Active L2: same translucent treatment as L1 active and the
       per-card avatar/category-badge. */
    .l2-btn.active.clients {
      background: var(--client-color-bg);
      color: var(--client-color);
      border-color: var(--client-color);
    }
    .l2-btn.active.repeaters {
      background: var(--repeater-color-bg);
      color: var(--repeater-color);
      border-color: var(--repeater-color);
    }
    .l2-btn.active.room_servers {
      background: var(--room-server-color-bg);
      color: var(--room-server-color);
      border-color: var(--room-server-color);
    }
    .l2-btn.active.sensors {
      background: var(--sensor-color-bg);
      color: var(--sensor-color);
      border-color: var(--sensor-color);
    }

    .l2-count {
      font-size: 10px;
      opacity: 0.8;
    }

    .l2-spacer {
      flex: 1;
    }

    /* ─── Search bar ────────────────────────────────────────────────── */

    .search-bar > * + * { margin-left: 8px; }

    .search-bar {
      display: flex;
      align-items: center;
      background: var(--primary-background-color, #fafafa);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      padding: 6px 10px;
    }

    .search-icon {
      flex-shrink: 0;
      color: var(--secondary-text-color, #727272);
      display: flex;
    }

    .search-bar input {
      flex: 1;
      border: none;
      background: transparent;
      font-size: 13px;
      color: var(--primary-text-color);
      outline: none;
    }

    .clear-search {
      border: none;
      background: none;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      font-size: 16px;
      padding: 0 2px;
    }

    /* A wrapping row: each item carries 8px on its left and top, and the
       row pulls back by the same amount (its top pull-back cancels the 8px
       it gets as a later child of the header column). */
    .header-actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
    }

    .nodes-header > .header-actions { margin: 0 0 0 -8px; }

    .header-actions > * { margin: 8px 0 0 8px; }

    .sync-btn {
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      font-size: 12px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .sync-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .sort-select {
      padding: 4px 8px; border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: var(--primary-text-color); font-size: 11px; cursor: pointer;
      box-sizing: border-box;
      height: 28px;
      min-height: 28px;
      line-height: normal;
      appearance: menulist;
      -webkit-appearance: menulist;
    }

    /* ─── Content area ──────────────────────────────────────────────── */

    .content-area {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 12px 12px max(12px, var(--mc-bottom-clearance, 0px));
      background: var(--primary-background-color, #fafafa);
    }

    .content-area::-webkit-scrollbar { width: 6px; }
    .content-area::-webkit-scrollbar-track { background: transparent; }
    .content-area::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
      border-radius: 3px;
    }

    .nodes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      grid-gap: 8px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--secondary-text-color, #727272);
      text-align: center;
    }
    .empty-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.5; }
    .empty-text { font-size: 16px; margin-bottom: 8px; }
    .empty-subtext { font-size: 13px; opacity: 0.7; max-width: 300px; }

    .clear-btn {
      padding: 4px 10px; border: 1px solid rgba(219, 68, 55, 0.3);
      border-radius: 4px; background: transparent;
      color: var(--error-color, #db4437); font-size: 11px;
      font-weight: 500; cursor: pointer; transition: all 0.15s;
    }
    .clear-btn:hover {
      background: var(--error-color, #db4437); color: #fff;
      border-color: var(--error-color, #db4437);
    }

    .confirm-bar {
      display: flex; align-items: center;
      padding: 8px 12px; background: rgba(219, 68, 55, 0.08);
      border: 1px solid rgba(219, 68, 55, 0.2); border-radius: 6px;
      margin-bottom: 12px; font-size: 12px;
    }
    .confirm-bar > * + * { margin-left: 8px; }
    .confirm-bar button {
      padding: 4px 10px; border: none; border-radius: 4px;
      font-size: 11px; font-weight: 600; cursor: pointer;
    }
    .confirm-bar .yes { background: var(--error-color, #db4437); color: #fff; }
    .confirm-bar .no { background: var(--divider-color, #e0e0e0); color: var(--primary-text-color); }

    .category-badge {
      font-size: 10px; font-weight: 500; padding: 2px 8px;
      border-radius: 10px; white-space: nowrap; flex-shrink: 0; align-self: center;
    }

    .load-more {
      display: flex; justify-content: center; padding: 12px;
    }
    .load-more button {
      padding: 8px 20px; border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px; background: transparent;
      color: var(--primary-text-color); font-size: 12px;
      cursor: pointer; transition: all 0.15s;
    }
    .load-more button:hover {
      background: var(--primary-color, #03a9f4); color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    /* ─── Narrow overrides ──────────────────────────────────────────── */

    /* A wrapping row on a phone: 4px around each button, pulled back by
       the same amount. */
    :host([narrow]) .l1-filters { flex-wrap: wrap; margin: -4px 0 0 -4px; }
    :host([narrow]) .l1-filters > * { margin: 4px 0 0 4px; }
    :host([narrow]) .l1-btn { font-size: 11px; padding: 5px 10px; }
    :host([narrow]) .l2-btn { font-size: 11px; padding: 5px 10px; }
    :host([narrow]) .nodes-grid { grid-template-columns: 1fr; }
  `)),il([rc({type:Array})],Gh.prototype,"contacts",void 0),il([rc({type:Array})],Gh.prototype,"channels",void 0),il([rc({type:Boolean})],Gh.prototype,"narrow",void 0),il([rc({type:Object})],Gh.prototype,"hass",void 0),il([rc({type:Object})],Gh.prototype,"config",void 0),il([sc()],Gh.prototype,"_viewportNarrow",void 0),il([sc()],Gh.prototype,"_primaryFilter",void 0),il([sc()],Gh.prototype,"_typeFilter",void 0),il([sc()],Gh.prototype,"_searchQuery",void 0),il([sc()],Gh.prototype,"_displayedContacts",void 0),il([sc()],Gh.prototype,"_totalCount",void 0),il([sc()],Gh.prototype,"_typeCounts",void 0),il([sc()],Gh.prototype,"_l1Counts",void 0),il([sc()],Gh.prototype,"_loading",void 0),il([sc()],Gh.prototype,"_selectedNode",void 0),il([sc()],Gh.prototype,"_nodeDetailDialogOpen",void 0),il([sc()],Gh.prototype,"_pendingAction",void 0),il([sc()],Gh.prototype,"_removing",void 0),il([sc()],Gh.prototype,"_removeError",void 0),il([sc()],Gh.prototype,"_sortBy",void 0),Gh=il([tc("meshcore-nodes-page")],Gh);const Wh={text:"Message text",sender:"Sender name"},Xh={too_long:"too long",verbose_flag:"uses the x flag",too_complex:"repeats too much to check safely",total_too_complex:"too much together with this radio's other rules",invalid_pattern:"not a valid pattern"};let Yh=class extends hd{constructor(){super(...arguments),this._rules=[],this._maxRules=50,this._maxLength=200,this._loaded=!1,this._loadError=null,this._field="text",this._pattern="",this._busy=!1,this._error=null,this._unsub=null,this._subscribedFor=null}connectedCallback(){super.connectedCallback(),this._subscribedFor=null}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unsub)||void 0===e||e.call(this),this._unsub=null,this._subscribedFor=null}updated(e){(e.has("entryId")||e.has("hass"))&&this.hass&&this.entryId&&this._subscribedFor!==this.entryId&&(this._subscribedFor=this.entryId,this._load(),this._subscribe(this.entryId))}_subscribe(e){var t;null===(t=this._unsub)||void 0===t||t.call(this),this._unsub=null,this.hass&&fd(this.hass,[Zd],{entry_id:e},e=>{e.data.entry_id===this.entryId&&this._load()}).then(t=>{this._subscribedFor===e&&this.isConnected?this._unsub=t:t()}).catch(()=>{})}get _isAdmin(){var e;return!0===(null===(e=this.hass)||void 0===e||null===(e=e.user)||void 0===e?void 0:e.is_admin)}async _load(){var e,t;if(this.hass&&this.entryId)try{var i,o,r,s;const a=await(e=this.hass,t=this.entryId,e.callWS({type:"meshcore_chat/get_spam_rules",entry_id:t}));this._rules=Array.isArray(null==a?void 0:a.rules)?a.rules:[],this._maxRules=null!==(i=null==a||null===(o=a.limits)||void 0===o?void 0:o.max_rules)&&void 0!==i?i:this._maxRules,this._maxLength=null!==(r=null==a||null===(s=a.limits)||void 0===s?void 0:s.max_pattern_length)&&void 0!==r?r:this._maxLength,this._loadError=null}catch(e){this._loadError=(null==e?void 0:e.message)||"Could not load the rules."}finally{this._loaded=!0}}async _run(e){this._busy=!0,this._error=null;try{return await e(),await this._load(),!0}catch(e){return this._error=(null==e?void 0:e.message)||"That did not work.",!1}finally{this._busy=!1}}async _add(){const e=this._pattern.trim();e&&this.hass&&this.entryId&&await this._run(()=>Xd(this.hass,this.entryId,{field:this._field,pattern:e}))&&(this._pattern="")}_setEnabled(e,t){this.hass&&this.entryId&&this._run(()=>Xd(this.hass,this.entryId,{ruleId:e.id,field:e.field,pattern:e.pattern,enabled:t}))}_delete(e){this.hass&&this.entryId&&this._run(()=>{return t=this.hass,i=this.entryId,o=e.id,t.callWS({type:"meshcore_chat/delete_spam_rule",entry_id:i,rule_id:o});var t,i,o})}_statusText(e){var t,i;switch(e.status){case"active":return jl(js||(js=tl`Hiding`));case"off":return jl(Gs||(Gs=tl`Off`));case"paused":return jl(Ws||(Ws=tl`<span class="warn">Paused: it took too long to check. Switch it on to try again.</span>`));case"refused":return jl(Xs||(Xs=tl`<span class="warn">Not used: ${0}</span>`),null!==(t=Xh[null!==(i=e.refused_reason)&&void 0!==i?i:""])&&void 0!==t?t:"refused");default:return Xl}}_renderRule(e){const t="active"===e.status;return jl(Ys||(Ys=tl`
      <div class="rule ${0}">
        <div class="rule-main">
          <div class="rule-pattern">${0}</div>
          <div class="rule-meta">${0} · ${0}</div>
        </div>
        ${0}
      </div>
    `),t?"":"off",e.pattern,Wh[e.field],this._statusText(e),this._isAdmin?jl(Qs||(Qs=tl`
              <button class="dialog-button" ?disabled=${0}
                @click=${0}>
                ${0}
              </button>
              <button class="dialog-button" ?disabled=${0}
                aria-label="Delete rule ${0}"
                @click=${0}>Delete</button>
            `),this._busy,()=>this._setEnabled(e,!t),t?"Switch off":"Switch on",this._busy,e.pattern,()=>this._delete(e)):Xl)}render(){const e=this._rules.length>=this._maxRules;return jl(Js||(Js=tl`
      <div class="device-section">
        <div class="card-title">Spam filter</div>
        <div class="hint">
          Hide messages on this radio whose text or sender name matches a
          pattern (a regular expression; capital letters do not matter).
          Nothing is deleted: switch a rule off or delete it to see the
          messages again. Your own messages are never hidden.
        </div>
        ${0}
        ${0}
        ${0}
        ${0}
      </div>
    `),this._loadError?jl(Zs||(Zs=tl`<div class="error">${0}</div>`),this._loadError):Xl,this._loaded&&!this._loadError&&0===this._rules.length?jl(ea||(ea=tl`<div class="hint">No rules yet.</div>`)):Xl,this._rules.map(e=>this._renderRule(e)),this._isAdmin?jl(ta||(ta=tl`
              <div class="add-row">
                <select class="form-select" aria-label="What the rule checks"
                  .value=${0}
                  @change=${0}>
                  <option value="text" ?selected=${0}>${0}</option>
                  <option value="sender" ?selected=${0}>${0}</option>
                </select>
                <input class="form-input" type="text" aria-label="Pattern"
                  placeholder="for example: free crypto|airdrop"
                  maxlength=${0}
                  .value=${0}
                  ?disabled=${0}
                  @input=${0}
                  @keydown=${0} />
                <button class="apply-button" ?disabled=${0}
                  @click=${0}>Add rule</button>
              </div>
              <div class="hint" style="margin-top: 6px;">
                ${0} of ${0} rules.
              </div>
              ${0}
            `),this._field,e=>{this._field="sender"===e.target.value?"sender":"text"},"text"===this._field,Wh.text,"sender"===this._field,Wh.sender,this._maxLength,this._pattern,e,e=>{this._pattern=e.target.value},e=>{"Enter"===e.key&&this._add()},this._busy||e||!this._pattern.trim(),()=>this._add(),this._rules.length,this._maxRules,this._error?jl(ia||(ia=tl`<div class="error" role="alert">${0}</div>`),this._error):Xl):jl(oa||(oa=tl`<div class="hint">Only administrators can change these rules.</div>`)))}};Yh.styles=[ac,ll(ra||(ra=tl`
      :host {
        display: block;
      }
      .device-section {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 12px;
        padding: 20px;
      }
      .card-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin-bottom: 8px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 12px;
        line-height: 1.4;
      }
      .rule {
        display: flex;
        align-items: center;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
         and Chrome 84). */
      .rule > * + * { margin-left: 8px; }
      .rule-main {
        flex: 1;
        min-width: 0;
      }
      .rule-pattern {
        font-family: monospace;
        font-size: 13px;
        word-break: break-all;
        color: var(--primary-text-color);
      }
      .rule-meta {
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .rule-meta .warn {
        color: var(--error-color, #db4437);
      }
      .rule.off .rule-pattern {
        opacity: 0.55;
      }
      /* A wrapping row: each item carries 8px on its left and bottom, and
         the row pulls back by the same amount. The 12px top margin stays as
         it was, so it still merges with the hint's margin above it. */
      .add-row {
        display: flex;
        margin: 12px 0 -8px -8px;
        flex-wrap: wrap;
      }
      .add-row > * { margin: 0 0 8px 8px; }
      .add-row .form-input {
        flex: 1;
        min-width: 140px;
        font-family: monospace;
      }
      .error {
        color: var(--error-color, #db4437);
        font-size: 12px;
        margin-top: 6px;
      }
    `))],il([rc({type:Object})],Yh.prototype,"hass",void 0),il([rc({type:String})],Yh.prototype,"entryId",void 0),il([sc()],Yh.prototype,"_rules",void 0),il([sc()],Yh.prototype,"_maxRules",void 0),il([sc()],Yh.prototype,"_maxLength",void 0),il([sc()],Yh.prototype,"_loaded",void 0),il([sc()],Yh.prototype,"_loadError",void 0),il([sc()],Yh.prototype,"_field",void 0),il([sc()],Yh.prototype,"_pattern",void 0),il([sc()],Yh.prototype,"_busy",void 0),il([sc()],Yh.prototype,"_error",void 0),Yh=il([tc("meshcore-spam-filter-card")],Yh);let Qh=class extends hd{constructor(){super(...arguments),this._settings=Kc(),this._loaded=!1,this._busy=!1,this._error="",this._unlisten=null}connectedCallback(){super.connectedCallback(),this._unlisten=jc(e=>{this._settings=e,this._loaded=!0}),this.hass&&Uc(this.hass).then(()=>{this._loaded=!0})}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unlisten)||void 0===e||e.call(this),this._unlisten=null}updated(e){e.has("hass")&&!e.get("hass")&&this.hass&&!this._loaded&&Uc(this.hass).then(()=>{this._loaded=!0})}async _save(e){if(this.hass){this._busy=!0,this._error="";try{await Gc(this.hass,e)}catch(e){this._error=(null==e?void 0:e.message)||"Could not save."}finally{this._busy=!1}}}render(){const e=this._settings;if(!e)return Xl;const t=Object.keys(e.bells).length;return jl(sa||(sa=tl`
      <div class="device-section">
        <div class="card-title">Notifications</div>
        <div class="hint">
          Tap the bell in a conversation to be notified about its new
          messages: all of them, or only messages that mention this radio.
          These settings are yours and are saved in Home Assistant, so they
          work while this page is closed. You are not notified about a
          conversation you have open on screen.
        </div>
        ${0}
        <div class="row">
          <label class="form-toggle">
            <input type="checkbox" .checked=${0} ?disabled=${0}
              @change=${0}>
            <span class="form-toggle-label">Hide the message text</span>
          </label>
          <div class="form-description">
            Notifications show only "New message from" and the sender's name.
          </div>
        </div>
        <div class="hint">
          ${0}
        </div>
        ${0}
      </div>
    `),0===e.phones.length?jl(aa||(aa=tl`
          <div class="hint">
            No phone yet. Install the Home Assistant app on your phone and
            sign in as this user; it then shows up here.
          </div>
        `)):jl(na||(na=tl`
          <div class="row">
            <label class="form-label" for="notify-phone">Send notifications to</label>
            <select id="notify-phone" class="form-select" ?disabled=${0}
              @change=${0}>
              <option value="" ?selected=${0}>No phone (notifications off)</option>
              ${0}
            </select>
          </div>
        `),this._busy,e=>this._save({service:e.target.value||null}),!e.service,e.phones.map(t=>jl(la||(la=tl`
                <option value=${0} ?selected=${0}>${0}</option>`),t.service,t.service===e.service,t.name))),e.sender_only,this._busy,e=>this._save({senderOnly:e.target.checked}),0===t?"No conversation has its bell on.":`${t} conversation${1===t?" has its":"s have their"} bell on.`,this._error?jl(da||(da=tl`<div class="error" role="alert">${0}</div>`),this._error):Xl)}};Qh.styles=[ac,ll(ca||(ca=tl`
      :host { display: block; }
      .device-section {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 12px;
        padding: 20px;
      }
      .card-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin-bottom: 8px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 12px;
        line-height: 1.4;
      }
      .row { margin-bottom: 12px; }
      .error { color: var(--error-color, #db4437); font-size: 12px; }
    `))],il([rc({attribute:!1})],Qh.prototype,"hass",void 0),il([sc()],Qh.prototype,"_settings",void 0),il([sc()],Qh.prototype,"_loaded",void 0),il([sc()],Qh.prototype,"_busy",void 0),il([sc()],Qh.prototype,"_error",void 0),Qh=il([tc("meshcore-notifications-card")],Qh);const Jh=[{step:"generating",label:"Generating new key"},{step:"importing",label:"Sending key to device"},{step:"rebooting",label:"Rebooting device"},{step:"reconnecting",label:"Waiting for device reconnect"},{step:"reloading",label:"Reloading MeshCore integration"},{step:"verifying",label:"Verifying new identity"}];let Zh=class extends hd{constructor(){super(),this.narrow=!1,this._deviceConfig=null,this._loading=!0,this._error=null,this._editValues={},this._saving=!1,this._deviceConfigGeneration=0,this._commandDialogOpen=!1,this._confirmAction=null,this._confirmDialogOpen=!1,this._locationSource="manual",this._importKeyValue="",this._deviceEntities={},this._meshcoreDeviceMap={},this._entityRegistryLoaded=!1,this._hiddenSensors={},this._contextMenu=null,this._overlayPointerStarted=!1,this._settingsModalOpen=!1,this._keyManagementModalOpen=!1,this._identityFlowState={kind:"closed"},this._identityFlowUnsubscribe=null,this._renameSuccess=null,this._hiddenSensorsModalKey=null,this._statusMessage=null,this._statusMessageTimeout=null,this._chatOrder=new Cc(this),this._messageTime=new zc(this),this._showHops=new Pc(this),this._onCompanionTrace=()=>{var e;const t=null===(e=this.selectedDevice)||void 0===e?void 0:e.entry_id;this.dispatchEvent(new CustomEvent("companion-trace-requested",{detail:{entryId:t},bubbles:!0,composed:!0}))},oh(this,{isOpen:()=>null!==this._contextMenu,onEscape:()=>this._closeContextMenu(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="tile-context"]')}}),oh(this,{isOpen:()=>this._settingsModalOpen,onEscape:()=>this._closeSettingsModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="companion-settings"]')}}),oh(this,{isOpen:()=>this._keyManagementModalOpen,onEscape:()=>this._closeKeyManagementModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="key-management"]')}}),oh(this,{isOpen:()=>null!==this._hiddenSensorsModalKey,onEscape:()=>this._closeHiddenSensorsModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="hidden-sensors"]')}}),oh(this,{isOpen:()=>"closed"!==this._identityFlowState.kind,onEscape:()=>{"success"!==this._identityFlowState.kind&&"failure"!==this._identityFlowState.kind||this._closeIdentityFlowModal()},getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="identity-flow"]')}}),oh(this,{isOpen:()=>null!==this._renameSuccess,onEscape:()=>this._closeRenameSuccessModal(),getScope:()=>{var e;return null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector('[data-a11y="rename-success"]')}})}connectedCallback(){super.connectedCallback(),this._loadDeviceConfig(),this._loadHiddenSensors()}disconnectedCallback(){super.disconnectedCallback(),this._deviceConfigGeneration++,null!==this._statusMessageTimeout&&(clearTimeout(this._statusMessageTimeout),this._statusMessageTimeout=null)}updated(e){if(e.has("config")){var t;const i=e.get("config");(null==i?void 0:i.entry_id)!==(null===(t=this.config)||void 0===t?void 0:t.entry_id)&&(this._editValues={},this._deviceConfig=null,this._saving=!1),this._loadDeviceConfig()}e.has("hass")&&this.hass&&!this._entityRegistryLoaded&&this._loadEntityRegistry()}async _loadDeviceConfig(){var e;if(!this.hass)return;const t=++this._deviceConfigGeneration,i=null===(e=this.config)||void 0===e?void 0:e.entry_id,o=()=>{var e;return t===this._deviceConfigGeneration&&i===(null===(e=this.config)||void 0===e?void 0:e.entry_id)};this._loading=!0,this._error=null;try{var r;const e=await Ud(this.hass,i);if(!o())return;this._deviceConfig=e,null!==(r=this._deviceConfig)&&void 0!==r&&r.location_source&&(this._locationSource=this._deviceConfig.location_source)}catch(e){if(!o())return;this._error=`Failed to load device configuration: ${String(e)}`}finally{o()&&(this._loading=!1)}}render(){var e,t,i,o,r,s;let a=null;return this._loading?a=jl(ha||(ha=tl`
          <div style="display: flex; align-items: center; justify-content: center; padding: 32px; color: var(--secondary-text-color);">
            <div class="loading-row">
              <div class="loading-spinner"></div>
              <span>Loading settings...</span>
            </div>
          </div>
      `)):this._error?a=jl(pa||(pa=tl`
          <div style="padding: 16px; color: var(--error-color); font-size: 14px;">
            ${0}
          </div>
      `),this._error):this._deviceConfig||(a=jl(ua||(ua=tl`<div>No device config loaded</div>`))),jl(ga||(ga=tl`
      <div class="settings-page">

        ${0}
      </div>

      <!-- Modals & Dialogs -->
      ${0}

      <!-- Settings Modal -->
      ${0}

      <!-- Key Management Modal -->
      ${0}

      <!-- Hidden Sensors Modal -->
      ${0}

      <!-- Identity Flow Modal (streaming progress) -->
      ${0}

      <!-- Rename Success Modal (persistent dialog) -->
      ${0}

      <!-- Status Toast -->
      ${0}

      <!-- Dialogs -->
      <meshcore-confirm-dialog
        .open=${0}
        .title=${0}
        .message=${0}
        .requireTyped=${0}
        ?dangerous=${0}
        @confirm=${0}
        @cancel=${0}>
      </meshcore-confirm-dialog>

      <meshcore-command-dialog
        .open=${0}
        .hass=${0}
        .entryId=${0}
        ?isLocal=${0}
        ?narrow=${0}
        @close=${0}>
      </meshcore-command-dialog>
    `),a?jl(ma||(ma=tl`
          <div class="settings-container">
            ${0}
            <div class="settings-grid">
              ${0}
            </div>
          </div>
        `),a,this._renderChatCard()):jl(va||(va=tl`
          <div class="settings-container">
            <!-- Companion Device Card (full width at top) -->
            ${0}

            <!-- Two-column grid for settings cards -->
            <div class="settings-grid">

              <!-- Companion Information -->
              <div class="device-section">
                <div class="card-title">General</div>
                ${0}
              </div>

              <!-- Radio & RF Settings -->
              <div class="device-section">
                <div class="card-title">Radio</div>
                ${0}
              </div>

              <!-- Location -->
              <div class="device-section">
                <div class="card-title">Location</div>
                ${0}
              </div>

              <!-- This browser's chat settings -->
              ${0}

              <!-- This user's conversation notifications (saved on the server) -->
              <meshcore-notifications-card .hass=${0}></meshcore-notifications-card>

              <!-- This radio's spam rules (hide only) -->
              ${0}

            </div>

          </div>
        `),this.selectedDevice?this._renderCompanionCard():Xl,this._renderDeviceInfo(),this._renderRadioSettings(),this._renderLocation(),this._renderChatCard(),this.hass,null!==(e=this.config)&&void 0!==e&&e.entry_id?jl(fa||(fa=tl`
                <meshcore-spam-filter-card
                  .hass=${0}
                  .entryId=${0}
                ></meshcore-spam-filter-card>
              `),this.hass,this.config.entry_id):Xl),this._contextMenu?jl(ya||(ya=tl`
        <div class="modal-overlay"
             @pointerdown=${0}
             @click=${0}>
          <div class="modal-card" data-a11y="tile-context"
               role="dialog" aria-modal="true" aria-label="${0} actions"
               @click=${0}
               @pointerdown=${0}>
            <div class="modal-header">
              <span class="modal-title">${0}</span>
              <button class="modal-close" aria-label="Close" @click=${0}
                      @pointerdown=${0}>&times;</button>
            </div>
            <div class="modal-body">
              <button class="modal-action danger" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg></span>
                Hide Sensor
              </button>
            </div>
          </div>
        </div>
      `),this._onOverlayPointerDown,this._closeContextMenu,this._contextMenu.label,e=>e.stopPropagation(),e=>e.stopPropagation(),this._contextMenu.label,this._closeContextMenu,e=>e.stopPropagation(),this._hideSensorFromContext):Xl,this._settingsModalOpen?jl(ba||(ba=tl`
        <div class="modal-overlay" @click=${0}>
          <div class="modal-card" data-a11y="companion-settings"
               role="dialog" aria-modal="true" aria-label="Companion settings"
               @click=${0}>
            <div class="modal-header">
              <span class="modal-title">Companion Settings</span>
              <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
            </div>
            <div class="modal-body">
              <button class="modal-action" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg></span>
                View Hidden Sensors (${0})
              </button>

              <button class="modal-action" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 19V7H4v12h16m0-16a2 2 0 012 2v14a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h16m-7 14v-2h5v2h-5m-3.42-4L5.57 9H8.4l3.3 3.3c.39.39.39 1.03 0 1.42L8.42 17H5.59l4-4z"/></svg></span>
                Issue Command
              </button>

              <div class="modal-divider"></div>

              <button class="modal-action danger" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>
                Reboot Device
              </button>

              <button class="modal-action danger" @click=${0}>
                <span class="modal-action-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12.65 10a6 6 0 110 4H10v2H8v-2H6v-2h6.65zM17 14a2 2 0 100-4 2 2 0 000 4z"/></svg></span>
                Key Management
              </button>
            </div>
          </div>
        </div>
      `),this._closeSettingsModal,e=>e.stopPropagation(),this._closeSettingsModal,this._openHiddenSensorsList,(this._hiddenSensors[this._getCompanionDeviceKey()]||[]).length,this._openCommandDialogForCompanion,this._handleRebootFromModal,this._openKeyManagementModal):Xl,this._keyManagementModalOpen?jl(_a||(_a=tl`
        <div class="modal-overlay" @click=${0}>
          <div class="modal-card" data-a11y="key-management"
               role="dialog" aria-modal="true" aria-label="Key management"
               style="max-width: 440px;"
               @click=${0}>
            <div class="modal-header">
              <span class="modal-title">Key Management</span>
              <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
            </div>
            <div class="modal-body" style="padding: 16px 20px;">
              ${0}
            </div>
          </div>
        </div>
      `),this._closeKeyManagementModal,e=>e.stopPropagation(),this._closeKeyManagementModal,this._renderIdentityManagement()):Xl,this._hiddenSensorsModalKey?this._renderHiddenSensorsModal():Xl,this._renderIdentityFlowModal(),this._renderRenameSuccessModal(),this._statusMessage?jl(xa||(xa=tl`
        <div class="status-toast ${0}">
          ${0}
        </div>
      `),this._statusMessage.type,this._statusMessage.text):Xl,this._confirmDialogOpen,(null===(t=this._confirmAction)||void 0===t?void 0:t.title)||"",(null===(i=this._confirmAction)||void 0===i?void 0:i.message)||"",null===(o=this._confirmAction)||void 0===o?void 0:o.requireTyped,!(null===(r=this._confirmAction)||void 0===r||!r.requireTyped),this._onConfirmAction,this._onConfirmCancel,this._commandDialogOpen,this.hass,null===(s=this.config)||void 0===s?void 0:s.entry_id,!0,this.narrow,this._onCommandDialogClose)}_renderCompanionCard(){var e;if(!this.selectedDevice)return Xl;const t=this.selectedDevice,i=t.connected,o=this._getCompanionDeviceKey(),r=this._getCompanionEntities(),s=(this._hiddenSensors[o]||[]).length,a=r.find(e=>e.entity_id.includes("node_count")),n=a?null===(e=this.hass)||void 0===e||null===(e=e.states[a.entity_id])||void 0===e?void 0:e.state:void 0,l=n&&"unavailable"!==n&&"unknown"!==n?n:void 0;return jl(wa||(wa=tl`
      <div class="device-section" @tile-context-menu=${0}>
        <div class="companion-header">
          <div class="section-title">
            <div class="section-icon companion">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9,2A1,1 0 0,0 8,3C8,8.67 8,14.33 8,20C8,21.11 8.89,22 10,22H15C16.11,22 17,21.11 17,20V9C17,7.89 16.11,7 15,7H10V3A1,1 0 0,0 9,2M10,9H15V13H10V9Z"/></svg>
            </div>
            <div>
              <div class="device-name">${0}</div>
              <div class="device-meta">
                <span>Companion</span>
                <span>Firmware: ${0}</span>
                <span>Key: ${0}</span>
                ${0}
              </div>
            </div>
          </div>
          <div class="header-controls">
            <button class="settings-btn" @click=${0} title="Device settings" aria-label="Device settings">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
            </button>
            <div class="status-badge ${0}">
              <span class="status-dot ${0}"></span>
              ${0}
            </div>
          </div>
        </div>

        ${0}

        ${0}

        <div class="actions-row">
          <button class="action-btn" ?disabled=${0} @click=${0}>Local Advert</button>
          <button class="action-btn" ?disabled=${0} @click=${0}>Flood Advert</button>
          <button class="action-btn" ?disabled=${0} @click=${0}>Sync Clock</button>
          <button class="action-btn" ?disabled=${0} @click=${0}>Trace</button>
        </div>
      </div>
    `),e=>this._onTileContextMenu(e,o),t.name,t.firmware||"unknown",t.pubkey_prefix,void 0!==l?jl(ka||(ka=tl`<span>Added nodes: ${0}</span>`),l):Xl,()=>this._settingsModalOpen=!0,i?"online":"offline",i?"online":"offline",i?"Connected":"Offline",md(this.hass,t.firmware_update_entity_id,"companion radio"),r.length>0?jl($a||($a=tl`
              <meshcore-node-summary
                .hass=${0}
                .device=${0}
                .entities=${0}
                .hiddenCount=${0}>
              </meshcore-node-summary>
            `),this.hass,this._companionDescriptor(t),r,s):Xl,!i,()=>this._executeCompanionAction("send_advert",void 0,"Local Advert"),!i,()=>this._executeCompanionAction("send_advert",{flood:!0},"Flood Advert"),!i,()=>this._executeCompanionAction("set_time",{val:Math.floor(Date.now()/1e3)},"Sync Clock"),!i,this._onCompanionTrace)}_renderHiddenSensorsModal(){const e=this._hiddenSensorsModalKey,t=(this._hiddenSensors[e]||[]).map(e=>{let t=e;for(const i of Object.values(this._deviceEntities)){const o=i.find(t=>t.entity_id===e);if(o){t=o.label;break}}return{entityId:e,label:t}});return jl(Ca||(Ca=tl`
      <div class="modal-overlay" @click=${0}>
        <div class="modal-card" data-a11y="hidden-sensors"
             role="dialog" aria-modal="true" aria-label="Hidden sensors"
             @click=${0}>
          <div class="modal-header">
            <span class="modal-title">Hidden Sensors</span>
            <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
          </div>
          <div class="modal-body">
            ${0}
          </div>
          ${0}
        </div>
      </div>
    `),this._closeHiddenSensorsModal,e=>e.stopPropagation(),this._closeHiddenSensorsModal,0===t.length?jl(Sa||(Sa=tl`<div class="empty-hidden">No hidden sensors</div>`)):t.map(t=>jl(Ma||(Ma=tl`
                  <div class="hidden-sensor-item">
                    <div>
                      <div class="hidden-sensor-name">${0}</div>
                      <div class="hidden-sensor-id">${0}</div>
                    </div>
                    <button class="unhide-btn" @click=${0}>Unhide</button>
                  </div>
                `),t.label,t.entityId,()=>this._unhideSensor(e,t.entityId))),t.length>1?jl(Aa||(Aa=tl`
                <div class="modal-footer">
                  <button class="action-btn" @click=${0}>Unhide All</button>
                </div>
              `),()=>{this._unhideAllSensors(e)}):Xl)}_renderDeviceInfo(){var e;if(this._deviceConfig)return jl(Ia||(Ia=tl`
      <div class="info-row">
        <span class="info-label">Hardware Model</span>
        <span class="info-value">${0}</span>
      </div>

      <div class="info-row">
        <span class="info-label">Public Key</span>
        <span class="info-value" style="display: flex; align-items: center;">
          ${0}
          <button
            style="margin-left: 6px; border: none; background: none; cursor: pointer; padding: 2px; color: var(--secondary-text-color); display: flex; align-items: center;"
            title="Copy public key"
            @click=${0}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
          </button>
        </span>
      </div>

      ${0}

      <div class="danger-zone" style="margin-top: 16px;">
        <div class="danger-zone-title">Rename Device</div>
        <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 8px;">
          Changing the device name will change all entity IDs. Automations, scripts, and dashboards using current entity IDs will need to be updated.
        </div>
        <div class="field-row">
          <input
            type="text"
            class="form-input"
            style="flex: 1;"
            .value=${0}
            @input=${0}
          />
          <button class="danger-button"
            ?disabled=${0}
            @click=${0}>
            Rename
          </button>
        </div>
      </div>
    `),this._deviceConfig.hardware_model,this._deviceConfig.pubkey,()=>this._copyToClipboard(this._deviceConfig.pubkey),this._deviceConfig.connection_type?jl(Ta||(Ta=tl`
        <div class="info-row">
          <span class="info-label">Connection</span>
          <span class="info-value">${0}${0}</span>
        </div>
      `),this._deviceConfig.connection_type.toUpperCase(),this._deviceConfig.connection_address?jl(Oa||(Oa=tl` — ${0}`),this._deviceConfig.connection_address):""):"",null!==(e=this._editValues.name)&&void 0!==e?e:this._deviceConfig.name,e=>{this._editValues.name=e.target.value},!this._editValues.name||this._editValues.name===this._deviceConfig.name,this._handleNameSave)}_renderRadioSettings(){var e,t,i,o,r;if(!this._deviceConfig)return;const s=this._hasChanges("radio-settings",["tx_power","frequency","bandwidth","spreading_factor","coding_rate","path_hash_mode"]),a=null!==(e=this._editValues.path_hash_mode)&&void 0!==e?e:this._deviceConfig.path_hash_mode,n="number"==typeof a&&[0,1,2].includes(a);return jl(Ra||(Ra=tl`
      <div class="section-row">
        <div class="form-group-inline">
          <label class="form-label">TX Power (dBm)</label>
          <input
            type="number"
            class="form-input"
            min="2"
            max="22"
            .value=${0}
            @input=${0}
          />
        </div>
        <div class="form-group-inline">
          <label class="form-label">Frequency (MHz)</label>
          <input
            type="number"
            class="form-input"
            step="0.001"
            .value=${0}
            @input=${0}
          />
        </div>
      </div>

      <div class="section-row">
        <div class="form-group-inline">
          <label class="form-label">Bandwidth (kHz)</label>
          <select
            class="form-select"
            @change=${0}>
            ${0}
          </select>
        </div>
        <div class="form-group-inline">
          <label class="form-label">Spreading Factor</label>
          <select
            class="form-select"
            @change=${0}>
            ${0}
          </select>
        </div>
      </div>

      <div class="section-row">
        <div class="form-group-inline">
          <label class="form-label">Coding Rate</label>
          <select
            class="form-select"
            @change=${0}>
            ${0}
          </select>
        </div>
        <div class="form-group-inline">
          <label class="form-label">Path Hash Mode</label>
          <select
            class="form-select"
            @change=${0}>
            <option value="" disabled ?selected=${0}>
	      Unknown (unavailable)
            </option>
	    <option
	      value="0"
	      ?selected=${0}
	    >0 - 1 byte</option>
	    <option
	      value="1"
	      ?selected=${0}
	    >1 - 2 byte</option>
	    <option
	      value="2"
	      ?selected=${0}
	    >2 - 3 byte</option>
          </select>
        </div>
      </div>

      <button
        class="apply-button"
        style="width: 100%; margin-top: 12px;"
        ?disabled=${0}
        @click=${0}>
        ${0}
      </button>

      <div style="margin-top: 12px; padding: 8px; background: rgba(0, 0, 0, 0.02); border-radius: 6px; font-size: 12px; color: var(--secondary-text-color);">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>Radio changes require device reboot to take effect
      </div>
    `),String(null!==(t=null!==(i=this._editValues.tx_power)&&void 0!==i?i:this._deviceConfig.tx_power)&&void 0!==t?t:17),e=>{this._editValues.tx_power=Number(e.target.value)},String(null!==(o=null!==(r=this._editValues.frequency)&&void 0!==r?r:this._deviceConfig.frequency)&&void 0!==o?o:906.875),e=>{this._editValues.frequency=Number(e.target.value)},e=>{this._editValues.bandwidth=Number(e.target.value)},[7.8,10.4,15.6,20.8,31.25,41.7,62.5,125,250,500].map(e=>{var t,i;const o=null!==(t=null!==(i=this._editValues.bandwidth)&&void 0!==i?i:this._deviceConfig.bandwidth)&&void 0!==t?t:250;return jl(Fa||(Fa=tl`<option value=${0} ?selected=${0}>${0}</option>`),e,Number(o)===e,e)}),e=>{this._editValues.spreading_factor=Number(e.target.value)},[7,8,9,10,11,12].map(e=>{var t,i;const o=null!==(t=null!==(i=this._editValues.spreading_factor)&&void 0!==i?i:this._deviceConfig.spreading_factor)&&void 0!==t?t:11;return jl(za||(za=tl`<option value=${0} ?selected=${0}>${0}</option>`),e,Number(o)===e,e)}),e=>{this._editValues.coding_rate=Number(e.target.value)},[5,6,7,8].map(e=>{var t,i;const o=null!==(t=null!==(i=this._editValues.coding_rate)&&void 0!==i?i:this._deviceConfig.coding_rate)&&void 0!==t?t:5;return jl(Da||(Da=tl`<option value=${0} ?selected=${0}>${0}</option>`),e,Number(o)===e,e)}),e=>{const t=e.target.value;""!==t&&(this._editValues={...this._editValues,path_hash_mode:Number(t)})},!n,n&&0===a,n&&1===a,n&&2===a,!s||this._saving,()=>this._handleApply("radio-settings"),this._saving?"Applying...":"Apply Radio Settings")}_renderChatCard(){const e=this._chatOrder.value,t=this._messageTime.value,i=this._showHops.value;return jl(Ea||(Ea=tl`
      <div class="device-section">
        <div class="card-title">Chat</div>
        <div class="section-row">
          <div class="form-group-inline">
            <label class="form-label" for="chat-order-select">Chat order</label>
            <select
              id="chat-order-select"
              class="form-select"
              .value=${0}
              @change=${0}>
              ${0}
            </select>
            <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 4px;">
              How conversations are ordered in the chat list. Saved in this browser only.
            </div>
          </div>
        </div>
        <div class="section-row">
          <div class="form-group-inline">
            <label class="form-label" for="message-time-select">Message time</label>
            <select
              id="message-time-select"
              class="form-select"
              .value=${0}
              @change=${0}>
              ${0}
            </select>
            <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 4px;">
              How the time under each message is shown. Saved in this browser only.
            </div>
          </div>
        </div>
        <div class="section-row">
          <div class="form-group-inline">
            <label class="form-toggle">
              <input
                id="show-hops-toggle"
                type="checkbox"
                .checked=${0}
                @change=${0} />
              <span class="form-toggle-label">Show hop count</span>
            </label>
            <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 4px;">
              Adds the fewest hops a received message took, such as "2 hops", under it. Saved in this browser only.
            </div>
          </div>
        </div>
      </div>
    `),e,e=>{const t=e.target.value;this._chatOrder.set(t===yc?yc:fc)},wc.map(t=>jl(Na||(Na=tl`<option value=${0} ?selected=${0}>${0}</option>`),t.value,t.value===e,t.label)),t,e=>{const t=e.target.value;this._messageTime.set(t===Mc?Mc:Sc)},Oc.map(e=>jl(La||(La=tl`<option value=${0} ?selected=${0}>${0}</option>`),e.value,e.value===t,e.label)),i,e=>this._showHops.set(e.target.checked))}_renderLocation(){var e,t,i,o,r,s,a,n;if(!this._deviceConfig)return;const l="ha_location"===this._locationSource,d=l?null===(e=this.hass)||void 0===e?void 0:e.states["zone.home"]:null,c=this._locationSource!==(null!==(t=this._deviceConfig.location_source)&&void 0!==t?t:"manual"),h=this._hasChanges("location",["latitude","longitude"]),p=c||h,u=String(l&&d?null!==(i=d.attributes.latitude)&&void 0!==i?i:0:null!==(o=null!==(r=this._editValues.latitude)&&void 0!==r?r:this._deviceConfig.latitude)&&void 0!==o?o:0),g=String(l&&d?null!==(s=d.attributes.longitude)&&void 0!==s?s:0:null!==(a=null!==(n=this._editValues.longitude)&&void 0!==n?n:this._deviceConfig.longitude)&&void 0!==a?a:0);return jl(Pa||(Pa=tl`
      <div class="section-row">
        <div class="form-group-inline">
          <label class="form-label">Latitude</label>
          <input
            type="number"
            class="form-input"
            step="0.000001"
            min="-90"
            max="90"
            .value=${0}
            ?disabled=${0}
            @input=${0}
          />
        </div>
        <div class="form-group-inline">
          <label class="form-label">Longitude</label>
          <input
            type="number"
            class="form-input"
            step="0.000001"
            min="-180"
            max="180"
            .value=${0}
            ?disabled=${0}
            @input=${0}
          />
        </div>
      </div>
      ${0}

      <div class="section-row">
        <div class="form-group-inline">
          <label class="form-label">Location Source</label>
          <select
            class="form-select"
            .value=${0}
            @change=${0}>
            <option value="manual">Manual (coordinates above)</option>
            <option value="gps">GPS (device hardware)</option>
            <option value="ha_location">Home Assistant Zone</option>
          </select>
          <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 4px;">
            How the device determines its coordinates
          </div>
        </div>
      </div>

      <button
        class="apply-button"
        style="width: 100%; margin-top: 12px;"
        ?disabled=${0}
        @click=${0}>
        ${0}
      </button>
    `),u,l,e=>{this._editValues.latitude=Number(e.target.value)},g,l,e=>{this._editValues.longitude=Number(e.target.value)},l?jl(Ha||(Ha=tl`
        <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: -8px; margin-bottom: 8px;">
          Using coordinates from Home Assistant zone.home
        </div>
      `)):"",this._locationSource,e=>{this._locationSource=e.target.value},!p||this._saving,this._applyLocation,this._saving?"Applying...":"Apply Location Settings")}_renderIdentityManagement(){return jl(qa||(qa=tl`
      <div style="display: flex; flex-direction: column;">
        <div class="danger-zone" style="margin-top: 0;">
          <div class="danger-zone-title">Regenerate Identity</div>
          <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 8px;">
            Creates a new key pair. All contacts will need to re-add you. This will change all entity IDs — automations, scripts, and dashboards using current entity IDs will need to be updated.
          </div>
          <button class="danger-button" @click=${0}>
            Regenerate Identity
          </button>
        </div>
        <div class="danger-zone" style="margin-top: 16px;">
          <div class="danger-zone-title">Import Private Key</div>
          <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 8px;">
            Importing a key changes the device identity. This will change all entity IDs — automations, scripts, and dashboards using current entity IDs will need to be updated.
          </div>
          <div class="field-row">
            <input
              type="text"
              class="form-input"
              style="flex: 1; font-family: monospace;"
              placeholder="Hex private key"
              .value=${0}
              @input=${0}
            />
            <button
              class="danger-button"
              ?disabled=${0}
              @click=${0}>
              Import
            </button>
          </div>
        </div>
      </div>
    `),this._showRegenIdentityConfirm,this._importKeyValue,e=>{this._importKeyValue=e.target.value},!this._importKeyValue.trim(),this._handleImportKeyConfirm)}_hasChanges(e,t){return!!this._deviceConfig&&t.some(e=>void 0!==this._editValues[e]&&this._editValues[e]!==this._deviceConfig[e])}async _handleApply(e){var t;if(!this.hass||!this._deviceConfig)return;const i=this._deviceConfigGeneration,o=null===(t=this.config)||void 0===t?void 0:t.entry_id,r=()=>{var e;return i===this._deviceConfigGeneration&&o===(null===(e=this.config)||void 0===e?void 0:e.entry_id)};let s=[];switch(e){case"device-name":s=["name"];break;case"radio-settings":s=["tx_power","frequency","bandwidth","spreading_factor","coding_rate","path_hash_mode"]}const a={};for(const e of s)void 0!==this._editValues[e]&&(a[e]=this._editValues[e]);this._saving=!0;try{const e=await jd(this.hass,a,o);if(!r())return;if(e.success){this._deviceConfig&&(this._deviceConfig={...this._deviceConfig,...a});for(const e of s)delete this._editValues[e];this._editValues={...this._editValues},e.rename?this._renameSuccess=e.rename:this._showStatusMessage(`Saved: ${s.join(", ")}`,"success")}else this._showStatusMessage("Save failed","error")}catch(e){if(!r())return;this._showStatusMessage(`Error: ${String(e)}`,"error")}finally{r()&&(this._saving=!1)}}async _copyToClipboard(e){try{await navigator.clipboard.writeText(e),this._showStatusMessage("Copied to clipboard","success")}catch(e){this._showStatusMessage("Failed to copy","error")}}_showStatusMessage(e,t){this._statusMessage={text:e,type:t},null!==this._statusMessageTimeout&&clearTimeout(this._statusMessageTimeout),this._statusMessageTimeout=window.setTimeout(()=>{this._statusMessage=null,this._statusMessageTimeout=null},5e3)}_handleNameSave(){var e;const t=this._editValues.name,i=null===(e=this._deviceConfig)||void 0===e?void 0:e.name;if(void 0===t||t===i)return;const o=e=>(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,""),r=o(null!=i?i:""),s=o(String(t));this._confirmAction={title:"Rename Device",message:`Renaming the device will rename all entity IDs ending in _${r} to _${s}. Any automations, scripts, or dashboards referencing entity IDs by the old name will need updating. A repair issue will list every renamed entity. Continue?`,onConfirm:async()=>{await this._handleApply("device-name")}},this._confirmDialogOpen=!0}_handleRebootFromModal(){this._settingsModalOpen=!1,this._confirmAction={title:"Reboot Device",message:"Are you sure you want to reboot the device? The device will be temporarily unavailable.",onConfirm:()=>this._executeDeviceCommand("reboot")},this._confirmDialogOpen=!0}async _executeDeviceCommand(e){if(this.hass)try{var t;const i=await Gd(this.hass,e,void 0,null===(t=this.config)||void 0===t?void 0:t.entry_id);i.success?this._showStatusMessage(`Device ${e} initiated`,"success"):this._showStatusMessage(`Command failed: ${i.response}`,"error")}catch(e){this._showStatusMessage(`Error: ${String(e)}`,"error")}}async _applyLocation(){if(this.hass&&this._deviceConfig){this._saving=!0;try{var e;const i=["latitude","longitude"],o={};if("ha_location"===this._locationSource){const e=this.hass.states["zone.home"];if(!e||null==e.attributes.latitude||null==e.attributes.longitude)return void this._showStatusMessage("Could not read zone.home coordinates from Home Assistant","error");o.latitude=e.attributes.latitude,o.longitude=e.attributes.longitude}else for(const e of i)void 0!==this._editValues[e]&&(o[e]=this._editValues[e]);if(Object.keys(o).length>0){var t;if(!(await jd(this.hass,o,null===(t=this.config)||void 0===t?void 0:t.entry_id)).success)return void this._showStatusMessage("Failed to save coordinates","error");this._deviceConfig&&(this._deviceConfig={...this._deviceConfig,...o});for(const e of i)delete this._editValues[e];this._editValues={...this._editValues}}if(!(await async function(e,t,i){try{const o={type:"meshcore_chat/set_location_source",source:t};return i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{success:!1}}}(this.hass,this._locationSource,null===(e=this.config)||void 0===e?void 0:e.entry_id)).success)return void this._showStatusMessage("Failed to update location source","error");await this._loadDeviceConfig(),this._showStatusMessage("Location settings applied","success")}catch(e){this._showStatusMessage(`Error: ${String(e)}`,"error")}finally{this._saving=!1}}}_showRegenIdentityConfirm(){this._confirmAction={title:"Regenerate Identity",message:"This will create a new cryptographic identity, reboot the device, and migrate all entity IDs to the new key prefix. Existing automations referencing entity IDs by the old prefix will need updating. All contacts must re-add this device. This cannot be undone.",requireTyped:"REGENERATE",onConfirm:async()=>{var e;this.hass&&(this._closeKeyManagementModal(),this._startIdentityFlow("regenerate",{type:"meshcore_chat/regenerate_identity",payload:null!==(e=this.config)&&void 0!==e&&e.entry_id?{entry_id:this.config.entry_id}:{}}))}},this._confirmDialogOpen=!0}_handleImportKeyConfirm(){const e=this._importKeyValue.trim().replace(/\s+/g,"");e&&(64===e.length||128===e.length?/^[0-9a-fA-F]+$/.test(e)?(this._confirmAction={title:"Import Private Key",message:"Importing a private key will replace the device identity, reboot the device, and migrate all entity IDs to the new key prefix. Existing automations referencing entity IDs by the old prefix will need updating. All contacts must re-add this device.",requireTyped:"IMPORT",onConfirm:()=>this._importIdentityKey()},this._confirmDialogOpen=!0):this._showStatusMessage("Private key must be hex (0-9, a-f)","error"):this._showStatusMessage("Private key must be 64 or 128 hex characters","error"))}async _importIdentityKey(){var e;if(!this.hass||!this._importKeyValue.trim())return;const t=this._importKeyValue.trim().replace(/\s+/g,"");this._closeKeyManagementModal(),this._importKeyValue="";const i={private_key:t};null!==(e=this.config)&&void 0!==e&&e.entry_id&&(i.entry_id=this.config.entry_id),this._startIdentityFlow("import",{type:"meshcore_chat/import_identity",payload:i})}_startIdentityFlow(e,t){if(!this.hass)return;this._identityFlowUnsubscribe&&(this._identityFlowUnsubscribe(),this._identityFlowUnsubscribe=null),this._identityFlowState={kind:"progress",flow:e,currentStep:"generating",completedSteps:new Set};const{unsubscribe:i}=function(e,t,i,o){let r,s=null;const a=new Promise(e=>{r=e});let n={success:!1,code:"unknown",message:"Identity flow terminated without a result event."};return e.connection.subscribeMessage(e=>{if("done"===e.step&&e.success&&e.old_pubkey&&e.new_pubkey){const t={success:!0,old_pubkey:e.old_pubkey,new_pubkey:e.new_pubkey,warning:e.warning};n=t,o({type:"result",data:t})}else"done"!==e.step&&o({type:"progress",step:e.step})},{type:t,...i}).then(e=>{s=e,r(n)}).catch(e=>{const t={success:!1,code:e.code||"error",message:e.message||"Identity flow failed."};o({type:"error",data:t}),r(t)}),{unsubscribe:()=>{s&&s()},done:a}}(this.hass,t.type,t.payload,t=>{if("progress"===t.type){if("progress"!==this._identityFlowState.kind)return;const e=new Set(this._identityFlowState.completedSteps);e.add(this._identityFlowState.currentStep),this._identityFlowState={...this._identityFlowState,currentStep:t.step,completedSteps:e}}else"result"===t.type?this._identityFlowState={kind:"success",flow:e,oldPubkey:t.data.old_pubkey,newPubkey:t.data.new_pubkey,warning:t.data.warning}:"error"===t.type&&(this._identityFlowState={kind:"failure",flow:e,code:t.data.code,message:t.data.message})});this._identityFlowUnsubscribe=i}_closeIdentityFlowModal(){this._identityFlowUnsubscribe&&(this._identityFlowUnsubscribe(),this._identityFlowUnsubscribe=null);const e="success"===this._identityFlowState.kind;this._identityFlowState={kind:"closed"},e&&this._loadDeviceConfig()}_renderIdentityFlowModal(){const e=this._identityFlowState;if("closed"===e.kind)return Xl;const t="regenerate"===e.flow?"Regenerate Identity":"Import Private Key",i="regenerate"===e.flow?"Regenerating Identity":"Importing Identity",o="regenerate"===e.flow?"Identity Regenerated":"Identity Imported",r="regenerate"===e.flow?"Identity Regeneration Failed":"Identity Import Failed";let s,a;"progress"===e.kind?(s=jl(Ba||(Ba=tl`
        <div style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;">
          This typically takes 5–10 seconds. Please don't close this dialog.
        </div>
        <ul class="identity-steps" style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column;">
          ${0}
        </ul>
      `),Jh.map(t=>{const i=e.completedSteps.has(t.step),o=e.currentStep===t.step;let r="○",s="var(--secondary-text-color)";return i?(r="✓",s="var(--success-color, #28a745)"):o&&(r="⏳",s="var(--primary-color)"),jl(Va||(Va=tl`
              <li style="display: flex; align-items: center; color: ${0}; font-size: 14px;">
                <span style="font-family: monospace; width: 1em; margin-right: 8px;">${0}</span>
                <span>${0}</span>
              </li>
            `),s,r,t.label)})),a=Xl):"success"===e.kind?(s=jl(Ka||(Ka=tl`
        <div style="font-size: 32px; text-align: center; margin-bottom: 8px;">✅</div>
        <div style="font-size: 14px; margin-bottom: 16px;">
          The device's identity has been replaced and verified.
        </div>
        <div style="font-family: monospace; font-size: 12px; background: var(--card-background-color, #f5f5f5); padding: 8px 12px; border-radius: 4px; margin-bottom: 12px;">
          <div><span style="color: var(--secondary-text-color);">Old key:</span> ${0}…</div>
          <div><span style="color: var(--secondary-text-color);">New key:</span> ${0}… <span style="color: var(--success-color, #28a745); font-size: 11px;">(verified after reload)</span></div>
        </div>
        ${0}
      `),e.oldPubkey.slice(0,12),e.newPubkey.slice(0,12),e.warning?jl(Ua||(Ua=tl`
          <div style="font-size: 13px; color: var(--secondary-text-color); margin-top: 12px; padding: 8px 12px; border-left: 3px solid var(--warning-color, #f0ad4e); background: var(--warning-color-bg, rgba(240, 173, 78, 0.08));">
            <strong>Follow-up:</strong>
            <ul style="margin: 4px 0 0 16px; padding: 0;">
              <li>${0}</li>
              <li>Check Settings → Repairs for the entity-ID migration list.</li>
            </ul>
          </div>
        `),e.warning):Xl),a=jl(ja||(ja=tl`
        <button class="modal-action" @click=${0}>Close</button>
      `),this._closeIdentityFlowModal)):(s=jl(Ga||(Ga=tl`
        <div style="font-size: 32px; text-align: center; margin-bottom: 8px;">❌</div>
        <div style="font-size: 14px; margin-bottom: 12px;">
          ${0}
        </div>
        <div style="font-family: monospace; font-size: 12px; background: var(--card-background-color, #f5f5f5); padding: 8px 12px; border-radius: 4px;">
          <div><span style="color: var(--secondary-text-color);">Error code:</span> ${0}</div>
          <div style="margin-top: 4px; word-break: break-word;"><span style="color: var(--secondary-text-color);">Message:</span> ${0}</div>
        </div>
      `),"regenerate"===e.flow?"The device firmware rejected the new key. Your device identity is unchanged.":"The import did not take effect. Your device identity may be unchanged.",e.code,e.message),a=jl(Wa||(Wa=tl`
        <button class="modal-action" @click=${0}>Close</button>
      `),this._closeIdentityFlowModal));const n="progress"===e.kind?i:"success"===e.kind?o:r;return jl(Xa||(Xa=tl`
      <div class="modal-overlay">
        <div class="modal-card" data-a11y="identity-flow"
             role="dialog" aria-modal="true" aria-label=${0}
             style="max-width: 480px;"
             @click=${0}>
          <div class="modal-header">
            <span class="modal-title">${0}</span>
            ${0}
          </div>
          <div class="modal-body" style="padding: 20px;">
            ${0}
            ${0}
          </div>
        </div>
      </div>
    `),t,e=>e.stopPropagation(),n,"progress"===e.kind?Xl:jl(Ya||(Ya=tl`
              <button class="modal-close" aria-label="Close" @click=${0}>&times;</button>
            `),this._closeIdentityFlowModal),s,a?jl(Qa||(Qa=tl`<div style="margin-top: 20px; display: flex; justify-content: flex-end;">${0}</div>`),a):Xl)}_closeRenameSuccessModal(){this._renameSuccess=null,this._loadDeviceConfig(),this.dispatchEvent(new CustomEvent("device-renamed",{bubbles:!0,composed:!0}))}_renderRenameSuccessModal(){const e=this._renameSuccess;return e?jl(Ja||(Ja=tl`
      <div class="dialog-overlay">
        <div class="dialog"
             role="dialog" aria-modal="true" aria-label="Device renamed"
             data-a11y="rename-success"
             @click=${0}>
          <div class="dialog-header">
            <div class="dialog-header-title">Device renamed</div>
          </div>
          <div class="dialog-body">
            <p style="margin: 0 0 12px 0;">
              The MeshCore device was renamed from
              <code>${0}</code> to <code>${0}</code>.
            </p>
            <p style="margin: 0 0 12px 0;">
              ${0}
              ${0}
              automatically migrated from the
              <code>_${0}</code> suffix to
              <code>_${0}</code>.
            </p>
            <p style="margin: 0 0 12px 0;">
              If you have automations, scripts, or dashboards
              referencing the old entity IDs, you will need to
              update them manually to use the new suffix.
            </p>
            <p style="margin: 0; color: var(--secondary-text-color); font-size: 13px;">
              The full list of renamed entity IDs is available in
              Settings → Repairs.
            </p>
          </div>
          <div class="dialog-footer">
            <button class="dialog-button primary"
                    @click=${0}>Close</button>
          </div>
        </div>
      </div>
    `),e=>e.stopPropagation(),e.old_name,e.new_name,e.count,1===e.count?"entity ID was":"entity IDs were",e.old_suffix,e.new_suffix,this._closeRenameSuccessModal):Xl}async _onConfirmAction(){if(this._confirmDialogOpen=!1,this._confirmAction)try{await this._confirmAction.onConfirm()}catch(e){this._error=`Error: ${String(e)}`}this._confirmAction=null}_onConfirmCancel(){this._confirmDialogOpen=!1,this._confirmAction=null}_onCommandDialogClose(){this._commandDialogOpen=!1}async _loadEntityRegistry(){if(this.hass&&!this._entityRegistryLoaded){this._entityRegistryLoaded=!0;try{const{meshcoreDeviceMap:e,deviceEntities:t}=await Lh(this.hass);this._meshcoreDeviceMap=e,this._deviceEntities=t}catch(e){console.error("Failed to load entity registry:",e)}}}_getCompanionEntities(){var e;if(!this.hass||!this.selectedDevice)return[];const t=this._getCompanionDeviceKey(),i=new Set(this._hiddenSensors[t]||[]),o=this.selectedDevice.entry_id,r=this._meshcoreDeviceMap[o];if(r&&this._deviceEntities[r])return this._deviceEntities[r].filter(e=>!i.has(e.entity_id));const s=(null===(e=this.selectedDevice.pubkey_prefix)||void 0===e||null===(e=e.substring(0,6))||void 0===e?void 0:e.toLowerCase())||"";if(!s)return[];const a=[];for(const[e,t]of Object.entries(this._deviceEntities))if(!Object.entries(this._meshcoreDeviceMap).some(([t,i])=>i===e&&(t.includes("_repeater_")||t.includes("_client_"))))for(const e of t)e.entity_id.toLowerCase().includes(s)&&!i.has(e.entity_id)&&a.push(e);return a.sort((e,t)=>e.sortOrder-t.sortOrder)}_getCompanionDeviceKey(){var e;return(null===(e=this.selectedDevice)||void 0===e?void 0:e.entry_id)||"companion"}_companionDescriptor(e){return{type:"companion",name:e.name,pubkey_prefix:e.pubkey_prefix,connected:e.connected,firmware:e.firmware,entry_id:e.entry_id}}_loadHiddenSensors(){try{const e=localStorage.getItem("meshcore-hidden-sensors");e&&(this._hiddenSensors=JSON.parse(e))}catch(e){this._hiddenSensors={}}}_saveHiddenSensors(){try{localStorage.setItem("meshcore-hidden-sensors",JSON.stringify(this._hiddenSensors))}catch(e){}}_hideSensor(e,t){const i=this._hiddenSensors[e]||[];i.includes(t)||(this._hiddenSensors={...this._hiddenSensors,[e]:[...i,t]},this._saveHiddenSensors())}_unhideSensor(e,t){const i=this._hiddenSensors[e]||[];if(this._hiddenSensors={...this._hiddenSensors,[e]:i.filter(e=>e!==t)},0===this._hiddenSensors[e].length){const t={...this._hiddenSensors};delete t[e],this._hiddenSensors=t}this._saveHiddenSensors()}_unhideAllSensors(e){const t={...this._hiddenSensors};delete t[e],this._hiddenSensors=t,this._saveHiddenSensors()}async _executeCompanionAction(e,t,i){if(!this.hass)return;const o=i||e;try{var r;const i=await Gd(this.hass,e,t,null===(r=this.config)||void 0===r?void 0:r.entry_id);this._showStatusMessage(`Companion: ${o} → ${i.response||"OK"}`,"success")}catch(e){this._showStatusMessage(`Companion: ${o} failed — ${String(e)}`,"error")}}_onTileContextMenu(e,t){const{entityId:i,label:o}=e.detail;this._contextMenu={entityId:i,label:o,deviceKey:t},this._overlayPointerStarted=!1}_onOverlayPointerDown(){this._overlayPointerStarted=!0}_closeContextMenu(){this._overlayPointerStarted&&(this._overlayPointerStarted=!1,this._contextMenu=null)}_hideSensorFromContext(){this._contextMenu&&(this._hideSensor(this._contextMenu.deviceKey,this._contextMenu.entityId),this._showStatusMessage(`Hidden: ${this._contextMenu.label}`,"success"),this._contextMenu=null)}_closeSettingsModal(){this._settingsModalOpen=!1}_openHiddenSensorsList(){this._hiddenSensorsModalKey=this._getCompanionDeviceKey(),this._settingsModalOpen=!1}_closeHiddenSensorsModal(){this._hiddenSensorsModalKey=null}_openCommandDialogForCompanion(){this._commandDialogOpen=!0,this._settingsModalOpen=!1}_openKeyManagementModal(){this._keyManagementModalOpen=!0,this._settingsModalOpen=!1}_closeKeyManagementModal(){this._keyManagementModalOpen=!1}};Zh.styles=[ac,vd,ll(Za||(Za=tl`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      .settings-page {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--primary-background-color, #fafafa);
      }

      .settings-container {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        /* The card grid (.settings-grid) already has a 16px bottom margin. */
        padding-bottom: max(0px, var(--mc-bottom-clearance, 0px) - 16px);
      }

      .settings-container::-webkit-scrollbar {
        width: 6px;
      }

      .settings-container::-webkit-scrollbar-track {
        background: transparent;
      }

      .settings-container::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb, var(--scrollbar-thumb-color, #c1c1c1));
        border-radius: 3px;
      }

      /* Flex item spacing on this page uses margins, not flex gap (ignored
         before Safari 14.1 and Chrome 84). In a wrapping row each item
         carries the space on its left and top, and the row pulls back by
         the same amount, so every line starts where it did. */
      .section-row {
        display: flex;
        margin-bottom: 16px;
      }

      .section-row > * + * { margin-left: 12px; }

      .field-row { display: flex; }
      .field-row > * + * { margin-left: 8px; }

      .loading-row {
        display: flex;
        align-items: center;
      }

      .loading-row > * + * { margin-left: 8px; }

      .identity-steps > * + * { margin-top: 8px; }

      .header-controls {
        display: flex;
        align-items: center;
      }

      .header-controls > * + * { margin-left: 4px; }

      .section-row.full {
        flex: 1;
      }

      .form-group-inline {
        flex: 1;
      }

      .danger-zone {
        margin-top: 16px;
        padding: 12px;
        border: 2px solid var(--error-color, #db4437);
        border-radius: 8px;
        background: rgba(219, 68, 55, 0.05);
      }

      .danger-zone-title {
        font-size: 13px;
        font-weight: 600;
        color: var(--error-color, #db4437);
        margin-bottom: 12px;
      }

      .danger-zone-buttons {
        display: flex;
        flex-wrap: wrap;
        margin: -8px 0 0 -8px;
      }

      .danger-zone-buttons > * { margin: 8px 0 0 8px; }

      .info-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .info-row:last-child {
        border-bottom: none;
      }

      .info-label {
        font-size: 13px;
        color: var(--secondary-text-color);
        font-weight: 500;
      }

      .info-value {
        font-size: 13px;
        color: var(--primary-text-color);
        font-family: monospace;
        font-weight: 500;
        word-break: break-all;
      }

      .settings-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-gap: 16px;
        margin-bottom: 16px;
      }

      .settings-grid > .device-section {
        margin-bottom: 0;
      }

      @media (max-width: 768px) {
        .settings-grid {
          grid-template-columns: 1fr;
        }
      }

      .card-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin-bottom: 16px;
      }

      /* ─── Companion Device Card Styles ─── */

      .device-section {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 16px;
      }

      .companion-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: -8px 0 16px -8px;
        flex-wrap: wrap;
      }

      .companion-header > * { margin: 8px 0 0 8px; }

      .section-title {
        display: flex;
        align-items: center;
        min-width: 0;
        flex: 1 1 auto;
      }

      .section-title > * + * { margin-left: 8px; }

      .section-title > div:last-child {
        min-width: 0;
        flex: 1 1 auto;
      }

      .section-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        flex-shrink: 0;
      }

      .section-icon.companion {
        background: rgba(3, 169, 244, 0.12);
        color: #0288d1;
      }

      .device-name {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .device-meta {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }

      .device-meta span {
        margin-right: 12px;
      }

      /* The dot is followed by a text label. */
      .status-badge > .status-dot { margin-right: 4px; }

      .status-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 600;
        flex-shrink: 0;
        white-space: nowrap;
        max-width: 100%;
      }

      .status-badge.online {
        background: rgba(76, 175, 80, 0.12);
        color: #2e7d32;
      }

      .status-badge.offline {
        background: rgba(114, 114, 114, 0.12);
        color: #616161;
      }

      .status-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }

      .status-dot.online {
        background: #4caf50;
      }

      .status-dot.offline {
        background: #9e9e9e;
      }

      .subsection-label {
        font-size: 12px;
        font-weight: 600;
        color: var(--secondary-text-color);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 8px;
        margin-top: 16px;
      }

      .sensor-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        grid-gap: 8px;
      }

      /* A wrapping row: each item carries 6px on its left and bottom, and the
         row pulls back by the same amount. The 16px top margin stays as it
         was, so it still merges with the margin of the block above it. */
      .actions-row {
        display: flex;
        flex-wrap: wrap;
        margin: 16px 0 -6px -6px;
      }

      .actions-row > * { margin: 0 0 6px 6px; }

      /* An icon, when present, is followed by its text label. */
      .action-btn > svg { margin-right: 4px; }

      .action-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 6px 12px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
      }

      .action-btn:hover:not(:disabled) {
        background: var(--secondary-background-color, #f5f5f5);
        border-color: var(--primary-color, #03a9f4);
      }

      .action-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .settings-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        transition: all 0.2s;
        margin-left: 8px;
        flex-shrink: 0;
      }

      .settings-btn:hover {
        background: var(--secondary-background-color, #f0f0f0);
        color: var(--primary-text-color);
      }

      /* Modal overlay */
      .modal-overlay {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.15s ease-out;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .modal-card {
        background: var(--card-background-color, #fff);
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        min-width: 260px;
        max-width: 400px;
        max-height: 80vh;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .modal-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-text-color);
      }

      .modal-close {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        font-size: 18px;
      }

      .modal-close:hover {
        background: var(--secondary-background-color, #f0f0f0);
      }

      .modal-body {
        padding: 8px 0;
        overflow-y: auto;
      }

      /* The icon is followed by the action's text label. */
      .modal-action > .modal-action-icon { margin-right: 10px; }

      .modal-action {
        display: flex;
        align-items: center;
        padding: 12px 20px;
        cursor: pointer;
        transition: background 0.15s;
        color: var(--primary-text-color);
        font-size: 14px;
        border: none;
        background: none;
        width: 100%;
        text-align: left;
      }

      .modal-action:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }

      .modal-action.danger {
        color: var(--error-color, #db4437);
      }

      .modal-action-icon {
        display: flex;
        align-items: center;
        color: var(--secondary-text-color);
        flex-shrink: 0;
      }

      .modal-action.danger .modal-action-icon {
        color: var(--error-color, #db4437);
      }

      .modal-action:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .modal-action:disabled:hover {
        background: none;
      }

      .modal-divider {
        height: 1px;
        background: var(--divider-color, #e0e0e0);
        margin: 4px 0;
      }

      /* Hidden sensors list */
      .hidden-sensor-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 20px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .hidden-sensor-item:last-child {
        border-bottom: none;
      }

      .hidden-sensor-name {
        font-size: 13px;
        color: var(--primary-text-color);
      }

      .hidden-sensor-id {
        font-size: 11px;
        color: var(--secondary-text-color);
        margin-top: 2px;
      }

      .unhide-btn {
        padding: 4px 10px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 4px;
        background: var(--card-background-color, #fff);
        color: var(--primary-color, #03a9f4);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
      }

      .unhide-btn:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }

      .modal-footer {
        padding: 12px 20px;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        display: flex;
        justify-content: flex-end;
      }

      .empty-hidden {
        padding: 20px;
        text-align: center;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      /* Status toast */
      .status-toast {
        position: fixed;
        bottom: 20px;
        left: 20px;
        right: 20px;
        padding: 12px 16px;
        border-radius: 8px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font-size: 13px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
      }

      .status-toast.success {
        border-left: 4px solid #4caf50;
      }

      .status-toast.error {
        border-left: 4px solid var(--error-color, #db4437);
        color: var(--error-color, #db4437);
      }

      @keyframes slideIn {
        from {
          transform: translateY(100%);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
    `))],il([rc({type:Object})],Zh.prototype,"hass",void 0),il([rc({type:Object})],Zh.prototype,"config",void 0),il([rc({type:Boolean})],Zh.prototype,"narrow",void 0),il([rc({type:Object})],Zh.prototype,"selectedDevice",void 0),il([sc()],Zh.prototype,"_deviceConfig",void 0),il([sc()],Zh.prototype,"_loading",void 0),il([sc()],Zh.prototype,"_error",void 0),il([sc()],Zh.prototype,"_editValues",void 0),il([sc()],Zh.prototype,"_saving",void 0),il([sc()],Zh.prototype,"_commandDialogOpen",void 0),il([sc()],Zh.prototype,"_confirmAction",void 0),il([sc()],Zh.prototype,"_confirmDialogOpen",void 0),il([sc()],Zh.prototype,"_locationSource",void 0),il([sc()],Zh.prototype,"_importKeyValue",void 0),il([sc()],Zh.prototype,"_deviceEntities",void 0),il([sc()],Zh.prototype,"_meshcoreDeviceMap",void 0),il([sc()],Zh.prototype,"_entityRegistryLoaded",void 0),il([sc()],Zh.prototype,"_hiddenSensors",void 0),il([sc()],Zh.prototype,"_contextMenu",void 0),il([sc()],Zh.prototype,"_settingsModalOpen",void 0),il([sc()],Zh.prototype,"_keyManagementModalOpen",void 0),il([sc()],Zh.prototype,"_identityFlowState",void 0),il([sc()],Zh.prototype,"_renameSuccess",void 0),il([sc()],Zh.prototype,"_hiddenSensorsModalKey",void 0),il([sc()],Zh.prototype,"_statusMessage",void 0),Zh=il([tc("meshcore-settings-page")],Zh);let ep=class extends hd{constructor(){super(),this.open=!1,this.contactName="",this.result=null,this.error="",this.availableRepeaters=[],this.targetContact=null,this.pathMode="discovery",this.pathHops=[],this.enteredPath="",this._repeaterFilter="",this._running=!1,this._onPathModeChange=e=>{this.pathMode=e.target.value},this._onExplicitPathInput=e=>{this.enteredPath=e.target.value},this._onRunTrace=()=>{if(!this._canRunTrace())return;const e="discovery"===this.pathMode?void 0:this._buildPathString();this._running=!0,this.dispatchEvent(new CustomEvent("trace-requested",{detail:{pathMode:this.pathMode,path:e},bubbles:!0,composed:!0}))},oh(this,{isOpen:()=>this.open,onEscape:()=>this._close()})}willUpdate(e){if(e.has("open")&&this.open&&!e.get("open")){const e=this.targetContact;if(!e||2!==e.type&&3!==e.type&&4!==e.type)this.pathMode="discovery",this.pathHops=[];else{this.pathMode="select";const t=this._resolveCachedHops(e);this.pathHops=t||[]}this.enteredPath="",this._repeaterFilter="",this._running=!1}(e.has("result")&&this.result||e.has("error")&&this.error)&&(this._running=!1)}_resolveCachedHops(e){var t,i;if(1!==(null!==(t=e.out_path_hash_mode)&&void 0!==t?t:0))return null;const o=(e.out_path||"").toLowerCase(),r=null!==(i=e.out_path_len)&&void 0!==i?i:0;if(!o||r<=0)return null;if(o.length<4*r)return null;const s=[];for(let e=0;e<r;e++){const t=o.substring(4*e,4*(e+1)),i=this.availableRepeaters.find(e=>(e.pubkey_prefix||"").toLowerCase().startsWith(t));if(!i)return null;s.push(i)}return s}render(){return this.open?jl(tn||(tn=tl`
      <div class="dialog-backdrop" @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Trace ${0}"
          @click=${0}>
          <div class="dialog-header">
            <div class="dialog-title">Trace ${0}</div>
            <button class="dialog-close" aria-label="Close" @click=${0}>✕</button>
          </div>
          <div class="dialog-content">
            ${0}
          </div>
        </div>
      </div>
    `),this._close,this.contactName,e=>e.stopPropagation(),this.contactName,this._close,this._renderBody()):jl(en||(en=tl``))}_renderBody(){return this.error?jl(on||(on=tl`<div class="error-box">${0}</div>`),this.error):this.result?this._renderResult(this.result):this._running?jl(rn||(rn=tl`<div class="info-value">Tracing…</div>`)):this._renderInput()}_renderInput(){return jl(sn||(sn=tl`
      <div class="form-group">
        <label class="form-label">Path Type</label>
        <select
          class="form-select"
          .value=${0}
          @change=${0}
        >
          <option value="discovery">Path discovery (auto)</option>
          <option value="select">Select repeaters</option>
          <option value="explicit">Enter path</option>
        </select>
      </div>

      ${0}

      ${0}

      <div class="dialog-actions">
        <button
          class="btn-primary"
          ?disabled=${0}
          @click=${0}
        >
          Run Trace
        </button>
      </div>
    `),this.pathMode,this._onPathModeChange,"discovery"===this.pathMode?jl(an||(an=tl`<div class="info-item path-hint">
            Flood path discovery will find a route automatically. May time
            out if the target is many hops away or unreachable by flood.
          </div>`)):"select"===this.pathMode?this._renderRepeaterPicker():this._renderExplicitInput(),"discovery"!==this.pathMode&&this._canRunTrace()?jl(nn||(nn=tl`<div class="info-item">
            <div class="info-label">Resolved Path</div>
            <div class="resolved-path">${0}</div>
          </div>`),this._buildPathString()):jl(ln||(ln=tl``)),!this._canRunTrace(),this._onRunTrace)}_renderRepeaterPicker(){var e,t,i;const o=new Set(this.pathHops.map(e=>e.public_key)),r=this._repeaterFilter.trim().toLowerCase(),s=[...this.availableRepeaters].filter(e=>!o.has(e.public_key)).filter(e=>{if(!r)return!0;const t=(e.adv_name||"").toLowerCase(),i=(e.pubkey_prefix||"").toLowerCase();return t.includes(r)||i.startsWith(r)}).sort((e,t)=>(e.adv_name||"").localeCompare(t.adv_name||"")),a=(null===(e=this.targetContact)||void 0===e?void 0:e.adv_name)||(null===(t=this.targetContact)||void 0===t?void 0:t.pubkey_prefix)||"(no target)",n=(null===(i=this.targetContact)||void 0===i||null===(i=i.pubkey_prefix)||void 0===i?void 0:i.substring(0,2).toUpperCase())||"--";return jl(dn||(dn=tl`
      <div class="info-item">
        <div class="info-label">Repeaters (in order, source → target)</div>
        <div class="repeater-picker">
          <div class="picker-column">
            <div class="picker-column-label">Available</div>
            <input
              type="text"
              class="form-input picker-search"
              placeholder="Filter by name or pubkey prefix…"
              .value=${0}
              @input=${0}
              autocomplete="off"
              spellcheck="false"
            />
            <div class="picker-list">
              ${0}
            </div>
          </div>
          <div class="picker-column">
            <div class="picker-column-label">Path</div>
            <div class="picker-list">
              ${0}
            </div>
          </div>
        </div>
      </div>

      <div class="info-item">
        <div class="info-label">Target</div>
        <div class="target-row">
          <span class="target-name">${0}</span>
          <span class="target-hex">${0}</span>
        </div>
      </div>
    `),this._repeaterFilter,e=>{this._repeaterFilter=e.target.value},0===s.length?jl(cn||(cn=tl`<div class="picker-empty">${0}</div>`),r?"No matches":"No repeaters available"):s.map(e=>jl(hn||(hn=tl`
                      <div
                        class="picker-item"
                        @click=${0}
                        title="Add ${0}"
                      >
                        <span class="name">${0}</span>
                        <span class="hop-hex">${0}</span>
                      </div>
                    `),()=>this._addRepeater(e),e.adv_name,e.adv_name||e.pubkey_prefix,e.pubkey_prefix.substring(0,2).toUpperCase())),0===this.pathHops.length?jl(pn||(pn=tl`<div class="picker-empty">Click a repeater to add (or leave empty for direct-neighbor)</div>`)):this.pathHops.map((e,t)=>jl(un||(un=tl`
                      <div class="picker-item">
                        <span class="ordinal">${0}</span>
                        <span class="name">${0}</span>
                        <span class="hop-hex">${0}</span>
                        <button
                          class="picker-item-btn"
                          ?disabled=${0}
                          @click=${0}
                          title="Move up"
                        >▲</button>
                        <button
                          class="picker-item-btn"
                          ?disabled=${0}
                          @click=${0}
                          title="Move down"
                        >▼</button>
                        <button
                          class="picker-item-btn"
                          @click=${0}
                          title="Remove"
                        >✕</button>
                      </div>
                    `),t+1,e.adv_name||e.pubkey_prefix,e.pubkey_prefix.substring(0,2).toUpperCase(),0===t,()=>this._moveRepeater(t,-1),t===this.pathHops.length-1,()=>this._moveRepeater(t,1),()=>this._removeRepeater(t))),a,n)}_renderExplicitInput(){var e,t,i;const o=!!this.enteredPath&&!this._isValidExplicitHops(),r=(null===(e=this.targetContact)||void 0===e?void 0:e.adv_name)||(null===(t=this.targetContact)||void 0===t?void 0:t.pubkey_prefix)||"(no target)",s=(null===(i=this.targetContact)||void 0===i||null===(i=i.pubkey_prefix)||void 0===i?void 0:i.substring(0,2).toUpperCase())||"--";return jl(gn||(gn=tl`
      <div class="info-item">
        <div class="info-label">Outbound Hops (comma-separated hex)</div>
        <input
          type="text"
          class="form-input"
          placeholder="AE  (or AE,CD for multiple hops, or empty for direct neighbor)"
          .value=${0}
          @input=${0}
          autocomplete="off"
          spellcheck="false"
        />
        <div class="path-hint">
          Enter outbound hops only — the target and return hops are added
          automatically.  For a direct-neighbor target, leave this empty.
          Each hop is 2, 4, or 8 hex chars (1, 2, or 4 bytes); all hops
          must be the same width.  1 byte is recommended — 2-byte and
          4-byte hashes may not complete round-trip in some meshes.
        </div>
        ${0}
      </div>
      <div class="info-item">
        <div class="info-label">Target</div>
        <div class="target-row">
          <span class="target-name">${0}</span>
          <span class="target-hex">${0}</span>
        </div>
      </div>
    `),this.enteredPath,this._onExplicitPathInput,jl(o?mn||(mn=tl`<div class="path-error">
              Invalid format — hex pairs separated by commas, all
              the same width (2, 4, or 8 chars).
            </div>`):vn||(vn=tl``)),r,s)}_addRepeater(e){this.pathHops=[...this.pathHops,e]}_removeRepeater(e){this.pathHops=this.pathHops.filter((t,i)=>i!==e)}_moveRepeater(e,t){const i=e+t;if(i<0||i>=this.pathHops.length)return;const o=[...this.pathHops];[o[e],o[i]]=[o[i],o[e]],this.pathHops=o}_isValidExplicitHops(){const e=this.enteredPath.trim();if(!e)return!0;const t=e.split(",").map(e=>e.trim());if(0===t.length)return!1;const i=t[0].length;if(![2,4,8].includes(i))return!1;const o=/^[0-9a-fA-F]+$/;return t.every(e=>e.length===i&&o.test(e))}_canRunTrace(){return"discovery"===this.pathMode||("select"===this.pathMode?!!this.targetContact:"explicit"===this.pathMode&&!!this.targetContact&&this._isValidExplicitHops())}_buildPathString(){if("select"===this.pathMode){if(!this.targetContact)return"";const e=this.targetContact.pubkey_prefix.substring(0,2).toUpperCase(),t=this.pathHops.map(e=>e.pubkey_prefix.substring(0,2).toUpperCase());return 0===t.length?e:[...t,e,...[...t].reverse()].join(",")}if("explicit"===this.pathMode){if(!this.targetContact)return"";const e=this.targetContact.pubkey_prefix.substring(0,2).toUpperCase(),t=this.enteredPath.trim();if(!t)return e;const i=t.split(",").map(e=>e.trim().toUpperCase());return[...i,e,...[...i].reverse()].join(",")}return""}_renderResult(e){const t=(e.path||[]).filter(e=>e.hash);return jl(fn||(fn=tl`
      <div class="info-item">
        <div class="info-label">Round Trip</div>
        <div class="info-value rtt-value">${0}</div>
      </div>

      <div class="info-item">
        <div class="info-label">Hops</div>
        <div class="info-value">
          ${0}
        </div>
      </div>

      ${0}

      ${0}
    `),e.response_time,0===e.hops?"Direct (0 hops)":`${e.hops}`,null!==e.final_snr&&void 0!==e.final_snr?jl(yn||(yn=tl`
            <div class="info-item">
              <div class="info-label">Final SNR (at this device)</div>
              <div class="info-value">${0} dB</div>
            </div>
          `),e.final_snr.toFixed(2)):jl(bn||(bn=tl``)),t.length>0?jl(_n||(_n=tl`
            <div class="info-item">
              <div class="info-label">Return Path (per-hop SNR)</div>
              <div class="hop-list">
                ${0}
              </div>
            </div>
          `),t.map((e,t)=>jl(xn||(xn=tl`
                    <div class="hop-row">
                      <span>Hop ${0}: ${0}</span>
                      <span>${0} dB</span>
                    </div>
                  `),t+1,e.hash,e.snr.toFixed(2)))):jl(wn||(wn=tl``)))}_close(){this.open=!1,this.dispatchEvent(new CustomEvent("trace-dialog-closed",{bubbles:!0,composed:!0}))}};ep.styles=[ac,ll(kn||(kn=tl`
    :host { display: contents; }

    .dialog-backdrop {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    .dialog {
      background: var(--card-background-color, #fff);
      border-radius: 8px;
      max-width: 700px;
      width: 90%;
      max-height: 85vh;
      overflow-y: auto;
      box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
      animation: slideUp 0.3s;
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .dialog-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .dialog-title { font-size: 18px; font-weight: 600; color: var(--primary-text-color); }

    .dialog-close {
      background: none; border: none; font-size: 20px; cursor: pointer;
      color: var(--secondary-text-color); padding: 0;
      width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center;
    }

    .dialog-close:hover { color: var(--primary-text-color); }

    .dialog-content { padding: 16px; }

    .info-item {
      padding: 8px;
      background: var(--primary-background-color, #fafafa);
      border-radius: 6px;
      margin-bottom: 8px;
    }

    .info-label {
      font-size: 11px; color: var(--secondary-text-color, #727272);
      text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;
    }

    .info-value {
      font-size: 13px; color: var(--primary-text-color);
      margin-top: 4px; font-family: monospace;
    }

    .rtt-value {
      font-size: 24px; font-weight: 600;
      font-family: inherit;
      color: var(--primary-color, #03a9f4);
    }

    .hop-list {
      margin-top: 4px;
      font-family: monospace;
      font-size: 12px;
    }

    .hop-row {
      display: flex;
      justify-content: space-between;
      padding: 2px 0;
    }

    .hop-row + .hop-row {
      border-top: 1px dashed var(--divider-color, #e0e0e0);
    }

    .error-box {
      padding: 12px;
      background: rgba(219, 68, 55, 0.08);
      border: 1px solid rgba(219, 68, 55, 0.2);
      border-radius: 6px;
      color: var(--error-color, #db4437);
      font-size: 13px;
    }

    /* Input phase */

    select, input[type="text"] {
      width: 100%;
      padding: 8px 10px;
      margin-top: 4px;
      font-size: 14px;
      color: var(--primary-text-color);
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      box-sizing: border-box;
      font-family: inherit;
    }

    select:focus, input[type="text"]:focus {
      outline: none;
      border-color: var(--primary-color, #03a9f4);
    }

    input[type="text"] {
      font-family: monospace;
    }

    .path-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      font-style: italic;
      padding: 8px;
    }

    .path-error {
      margin-top: 6px;
      font-size: 12px;
      color: var(--error-color, #db4437);
    }

    .repeater-picker {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-gap: 8px;
    }

    /* Flex item spacing in this file uses margins, not flex gap (ignored
       before Safari 14.1 and Chrome 84); the grid uses grid-gap. */
    .picker-column {
      display: flex;
      flex-direction: column;
    }

    .picker-column > * + * { margin-top: 4px; }

    .picker-column-label {
      font-size: 11px;
      color: var(--secondary-text-color, #727272);
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
      margin-bottom: 2px;
    }

    .picker-list {
      display: flex;
      flex-direction: column;
      min-height: 60px;
      max-height: 200px;
      overflow-y: auto;
      padding: 4px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
    }

    /* Picker-search uses .form-input for sizing / padding
       / border / border-radius (panel-wide form convention).  Local
       .picker-search only supplies picker-column-specific spacing. */
    .picker-search {
      margin-bottom: 4px;
    }

    .picker-list > * + * { margin-top: 4px; }
    .picker-item > * + * { margin-left: 4px; }

    .picker-item {
      display: flex;
      align-items: center;
      padding: 6px 8px;
      background: var(--primary-background-color, #fafafa);
      border-radius: 4px;
      font-size: 12px;
      cursor: pointer;
      user-select: none;
    }

    .picker-item:hover {
      background: var(--secondary-background-color, #eef);
    }

    .picker-item[disabled] {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .picker-item .name {
      flex: 1;
      font-family: inherit;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .picker-item .hop-hex {
      font-family: monospace;
      font-size: 11px;
      color: var(--secondary-text-color, #727272);
    }

    .picker-item .ordinal {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      border-radius: 10px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      font-size: 11px;
      font-weight: 600;
      font-family: inherit;
    }

    .picker-item-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color);
      padding: 2px 4px;
      font-size: 14px;
      line-height: 1;
    }

    .picker-item-btn:hover:not(:disabled) {
      color: var(--primary-text-color);
    }

    .picker-item-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .picker-empty {
      padding: 12px 8px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      font-style: italic;
      text-align: center;
    }

    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      padding-top: 8px;
    }

    .dialog-actions > * + * { margin-left: 8px; }

    .btn-primary {
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary-color, #fff);
      background: var(--primary-color, #03a9f4);
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .btn-primary:hover:not(:disabled) {
      filter: brightness(0.95);
    }

    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .resolved-path {
      margin-top: 4px;
      font-family: monospace;
      font-size: 12px;
      color: var(--primary-text-color);
      background: var(--primary-background-color, #fafafa);
      padding: 6px 8px;
      border-radius: 4px;
      word-break: break-all;
    }

    /* Target row for both Select and Enter-path modes. */
    .target-row > * + * { margin-left: 8px; }

    .target-row {
      display: flex;
      align-items: center;
      padding: 10px 12px;
      background: rgba(3, 169, 244, 0.08);
      border: 1px solid rgba(3, 169, 244, 0.25);
      border-radius: 6px;
      font-size: 13px;
      margin-top: 4px;
    }

    .target-row .target-name {
      flex: 1;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .target-row .target-hex {
      font-family: monospace;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
    }
  `))],il([rc({type:Boolean})],ep.prototype,"open",void 0),il([rc({type:String})],ep.prototype,"contactName",void 0),il([rc({type:Object})],ep.prototype,"result",void 0),il([rc({type:String})],ep.prototype,"error",void 0),il([rc({type:Array})],ep.prototype,"availableRepeaters",void 0),il([rc({type:Object})],ep.prototype,"targetContact",void 0),il([sc()],ep.prototype,"pathMode",void 0),il([sc()],ep.prototype,"pathHops",void 0),il([sc()],ep.prototype,"enteredPath",void 0),il([sc()],ep.prototype,"_repeaterFilter",void 0),il([sc()],ep.prototype,"_running",void 0),ep=il([tc("meshcore-trace-dialog")],ep);let tp=class extends hd{constructor(){super(),this.open=!1,this.contacts=[],this._typeFilter="all",this._search="",this._onTypeChange=e=>{this._typeFilter=e.target.value},this._onSearchInput=e=>{this._search=e.target.value},this._close=()=>{this.dispatchEvent(new CustomEvent("target-picker-closed",{bubbles:!0,composed:!0}))},oh(this,{isOpen:()=>this.open,onEscape:()=>this._close()})}willUpdate(e){e.has("open")&&this.open&&!e.get("open")&&(this._typeFilter="all",this._search="")}render(){if(!this.open)return jl($n||($n=tl``));const e=this._search.trim().toLowerCase(),t=this.contacts.filter(e=>{switch(this._typeFilter){case"all":default:return!0;case"client":return 1===e.type;case"repeater":return 2===e.type;case"room_server":return 3===e.type;case"sensor":return 4===e.type}}).filter(t=>{if(!e)return!0;const i=(t.adv_name||"").toLowerCase(),o=(t.pubkey_prefix||"").toLowerCase();return i.includes(e)||o.startsWith(e)}).sort((e,t)=>(e.adv_name||"").localeCompare(t.adv_name||""));return jl(Cn||(Cn=tl`
      <div class="dialog-backdrop" @click=${0}>
        <div
          class="dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Choose trace target"
          @click=${0}>
          <div class="dialog-header">
            <div class="dialog-title">Choose Trace Target</div>
            <button class="dialog-close" aria-label="Close" @click=${0} title="Close">✕</button>
          </div>
          <div class="dialog-content">
            <div class="filter-row">
              <div class="form-group" style="margin: 0;">
                <label class="form-label">Type</label>
                <select
                  class="form-select"
                  .value=${0}
                  @change=${0}
                >
                  <option value="all">All</option>
                  <option value="client">Companion / Client</option>
                  <option value="repeater">Repeater</option>
                  <option value="room_server">Room Server</option>
                  <option value="sensor">Sensor</option>
                </select>
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="form-label">Search</label>
                <input
                  class="form-input"
                  type="text"
                  placeholder="Name or pubkey prefix…"
                  .value=${0}
                  @input=${0}
                  autocomplete="off"
                  spellcheck="false"
                />
              </div>
            </div>
            <div class="results-list">
              ${0}
            </div>
          </div>
        </div>
      </div>
    `),this._close,e=>e.stopPropagation(),this._close,this._typeFilter,this._onTypeChange,this._search,this._onSearchInput,0===t.length?jl(Sn||(Sn=tl`<div class="empty">No matching contacts</div>`)):t.map(e=>jl(Mn||(Mn=tl`
                    <div
                      class="result-row"
                      @click=${0}
                      title="Trace to ${0}"
                    >
                      <span class="result-icon">${0}</span>
                      <span class="result-name">${0}</span>
                      <span class="result-hex">${0}</span>
                    </div>
                  `),()=>this._select(e),e.adv_name||e.pubkey_prefix,this._iconFor(e.type),e.adv_name||e.pubkey_prefix,(e.pubkey_prefix||"").substring(0,2).toUpperCase())))}_iconFor(e){switch(e){case 2:return jl(An||(An=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V10h4.27c.15-.86.45-1.66.87-2.36l-1.82-1.06a.5.5 0 01-.18-.68l.5-.87a.5.5 0 01.68-.18l1.81 1.05C19.66 4.66 20.78 4 22 4v2c-.8 0-1.54.32-2.08.84l1.5 2.6a.5.5 0 01-.18.68l-.87.5a.5.5 0 01-.68-.18L18.2 7.92c-.14.65-.2 1.33-.2 2.08 0 3.31-2.69 6-6 6s-6-2.69-6-6 2.69-6 6-6z"/></svg>`));case 3:return jl(In||(In=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 6h16v4H4V6zm0 8h16v4H4v-4zm2-6.5A.5.5 0 116 7a.5.5 0 010 .5zm0 8A.5.5 0 116 15a.5.5 0 010 .5z"/></svg>`));case 4:return jl(Tn||(Tn=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2a4 4 0 00-4 4v7.55A5.5 5.5 0 1015.5 20a5.47 5.47 0 00.5-2.45V6a4 4 0 00-4-4zm0 2a2 2 0 012 2v8.1a3.5 3.5 0 11-4 0V6a2 2 0 012-2z"/></svg>`));default:return jl(On||(On=tl`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`))}}_select(e){this.dispatchEvent(new CustomEvent("target-selected",{detail:e,bubbles:!0,composed:!0}))}};tp.styles=[ac,ll(Rn||(Rn=tl`
      :host { display: contents; }

      .dialog-backdrop {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.2s;
      }

      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

      .dialog {
        background: var(--card-background-color, #fff);
        border-radius: 8px;
        max-width: 560px;
        width: 90%;
        max-height: 85vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
        animation: slideUp 0.3s;
      }

      @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }

      .dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }

      .dialog-title {
        font-size: 18px;
        font-weight: 600;
        color: var(--primary-text-color);
      }

      .dialog-close {
        background: none; border: none; font-size: 20px; cursor: pointer;
        color: var(--secondary-text-color); padding: 0;
        width: 32px; height: 32px;
        display: flex; align-items: center; justify-content: center;
      }

      .dialog-close:hover { color: var(--primary-text-color); }

      .dialog-content {
        padding: 16px;
        overflow-y: auto;
      }

      .filter-row {
        display: grid;
        grid-template-columns: minmax(140px, 200px) 1fr;
        grid-gap: 8px;
        margin-bottom: 12px;
      }

      @media (max-width: 520px) {
        .filter-row { grid-template-columns: 1fr; }
      }

      .results-list {
        display: flex;
        flex-direction: column;
        max-height: 50vh;
        overflow-y: auto;
        padding: 4px;
        background: var(--primary-background-color, #fafafa);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 6px;
      }

      /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
         and Chrome 84). */
      .results-list > * + * { margin-top: 4px; }
      .result-row > * + * { margin-left: 8px; }

      .result-row {
        display: flex;
        align-items: center;
        padding: 10px 12px;
        background: var(--card-background-color, #fff);
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        font-size: 14px;
        transition: background 0.15s;
      }

      .result-row:hover {
        background: var(--secondary-background-color, #eef);
      }

      .result-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        color: var(--primary-color, #03a9f4);
        flex-shrink: 0;
      }

      .result-name {
        flex: 1;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .result-hex {
        font-family: monospace;
        font-size: 12px;
        color: var(--secondary-text-color, #727272);
        flex-shrink: 0;
      }

      .empty {
        padding: 24px 12px;
        text-align: center;
        color: var(--secondary-text-color, #727272);
        font-style: italic;
        font-size: 13px;
      }
    `))],il([rc({type:Boolean})],tp.prototype,"open",void 0),il([rc({type:Array})],tp.prototype,"contacts",void 0),il([sc()],tp.prototype,"_typeFilter",void 0),il([sc()],tp.prototype,"_search",void 0),tp=il([tc("meshcore-target-picker")],tp);let ip=class extends hd{constructor(){super(),this.narrow=!1,this._config=null,this._activeTab="chat",this._devices=[],this._contacts=[],this._channels=[],this._selectedEntryId=null,this._loading=!0,this._loadingStarted=!1,this._error=null,this._unsubscribeList=[],this._unread=new nc,this._pendingChatTarget=null,this._activeChatEntityId=null,this._deviceDropdownOpen=!1,this._onDocClickForDropdown=e=>{var t;const i=e.composedPath?e.composedPath():[],o=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector(".device-info-wrap");o&&i.includes(o)||this._closeDeviceDropdown()},this._onDocKeyForDropdown=e=>{"Escape"===e.key&&this._closeDeviceDropdown()},this._traceDialogOpen=!1,this._traceDialogContactName="",this._traceDialogResult=null,this._traceDialogError="",this._traceDialogPubkeyPrefix="",this._traceDialogEntryId=void 0,this._traceDialogTargetContact=null,this._targetPickerOpen=!1,this._pendingTraceEntryId=void 0,this._onLocationChanged=()=>{this._devices.length>0&&this._applyLinkTarget()},this._subscriptionGeneration=0,this._firmwareRefreshToken=0,this._onTraceRequested=async e=>{if(!this.hass)return;const{pathMode:t,path:i}=e.detail;try{const e=await async function(e,t,i,o="discovery",r){const s={type:"meshcore_chat/trace",pubkey_prefix:t};return i&&(s.entry_id=i),"select"!==o&&"explicit"!==o||!r||(s.path=r),e.callWS(s)}(this.hass,this._traceDialogPubkeyPrefix,this._traceDialogEntryId,t,i);this._traceDialogResult=e}catch(e){this._traceDialogError=(null==e?void 0:e.message)||(null==e?void 0:e.code)||"Unknown error"}},this._onCompanionTraceRequested=e=>{var t,i,o;this._pendingTraceEntryId=null!==(t=null!==(i=null===(o=e.detail)||void 0===o?void 0:o.entryId)&&void 0!==i?i:this._selectedEntryId)&&void 0!==t?t:void 0,this._targetPickerOpen=!0},this._onTargetPicked=e=>{const t=e.detail;this._targetPickerOpen=!1,t&&(this._traceDialogPubkeyPrefix=t.pubkey_prefix,this._traceDialogEntryId=this._pendingTraceEntryId,this._traceDialogContactName=t.adv_name||t.pubkey_prefix,this._traceDialogTargetContact=t,this._traceDialogResult=null,this._traceDialogError="",this._traceDialogOpen=!0)},this._unread.onMarkReadRequested(e=>{this._handleMarkReadRequested(e)})}connectedCallback(){super.connectedCallback(),window.addEventListener("location-changed",this._onLocationChanged),this._loadData(),this._setupSubscriptions(),this._devices.length>0&&this._applyLinkTarget()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("location-changed",this._onLocationChanged),this._teardownSubscriptions(),this._closeDeviceDropdown()}async _applyLinkTarget(){var e;const t=new URLSearchParams(window.location.search),i=t.get("entry"),o=t.get("kind"),r=t.get("chat");if(!i||!r||"contact"!==o&&"channel"!==o)return;if(window.history.replaceState(window.history.state,"",window.location.pathname),!this._devices.some(e=>e.entry_id===i))return;i!==this._selectedEntryId&&(this._selectedEntryId=i,this._pendingChatTarget=null,await Promise.all([this._loadDeviceData(),this._loadUnreadCounts()]));let s=null;if("channel"===o)s=this._channels.some(e=>String(e.channel_idx)===r)?r:null;else{const e=r.toLowerCase(),t=this._contacts.find(t=>t.added_to_node&&(t.pubkey_prefix||"").toLowerCase().startsWith(e));s=(null==t?void 0:t.pubkey_prefix)||null}const a=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("meshcore-chat-page");if(this._activeTab="chat",s){var n;if((null==a?void 0:a.selectedId)===s)return this._pendingChatTarget=s,void(null===(n=a.showSelectedConversation)||void 0===n||n.call(a));this._pendingChatTarget=null,await this.updateComplete,this._pendingChatTarget=s}}_toggleDeviceDropdown(){this._deviceDropdownOpen?this._closeDeviceDropdown():this._openDeviceDropdown()}_openDeviceDropdown(){this._deviceDropdownOpen||(this._deviceDropdownOpen=!0,setTimeout(()=>{document.addEventListener("click",this._onDocClickForDropdown,!0),document.addEventListener("keydown",this._onDocKeyForDropdown,!0)},0))}_closeDeviceDropdown(){this._deviceDropdownOpen&&(this._deviceDropdownOpen=!1,document.removeEventListener("click",this._onDocClickForDropdown,!0),document.removeEventListener("keydown",this._onDocKeyForDropdown,!0))}_selectDevice(e){e!==this._selectedEntryId&&(this._selectedEntryId=e,this._pendingChatTarget=null,Promise.all([this._loadDeviceData(),this._loadUnreadCounts()])),this._closeDeviceDropdown()}_setupSubscriptions(){var e;if(this._teardownSubscriptions(),!this.isConnected||null===(e=this.hass)||void 0===e||!e.connection)return;const t=this._subscriptionGeneration;fd(this.hass,["meshcore_channels_updated","meshcore_channel_removed","meshcore_unread_updated"],{},e=>{const t=e.data;if("meshcore_unread_updated"===e.event_type){if(this._activeChatEntityId&&(null==t?void 0:t.entity_id)===this._activeChatEntityId)return;this._loadUnreadCounts()}else(null==t?void 0:t.entry_id)===this._selectedEntryId&&this._loadDeviceData()}).then(e=>this._keepSubscription(e,t)).catch(()=>{}),fd(this.hass,[Zd],{},e=>{const t=e.data;(null==t?void 0:t.entry_id)===this._selectedEntryId&&this._loadUnreadCounts()}).then(e=>this._keepSubscription(e,t)).catch(()=>{}),this.hass.connection.subscribeEvents&&this.hass.connection.subscribeEvents(e=>{var t,i;"create"===(null===(t=e.data)||void 0===t?void 0:t.action)&&null!==(i=e.data.entity_id)&&void 0!==i&&i.startsWith("update.")&&(void 0!==this._firmwareRefreshTimer&&clearTimeout(this._firmwareRefreshTimer),this._firmwareRefreshTimer=setTimeout(()=>{this._firmwareRefreshTimer=void 0,this._refreshFirmwareEntityIds(!0)},500))},"entity_registry_updated").then(e=>this._keepSubscription(e,t)).catch(()=>{})}_keepSubscription(e,t){if(t===this._subscriptionGeneration)this._unsubscribeList.push(e);else try{e()}catch(e){}}_teardownSubscriptions(){this._subscriptionGeneration++,void 0!==this._firmwareRefreshTimer&&(clearTimeout(this._firmwareRefreshTimer),this._firmwareRefreshTimer=void 0),this._unsubscribeList.length>0&&(this._unsubscribeList.forEach(e=>{try{e()}catch(e){}}),this._unsubscribeList=[])}updated(e){e.has("hass")&&this.hass&&!this._config&&!this._loadingStarted&&this._loadData(),e.has("_activeTab")&&void 0!==e.get("_activeTab")&&this._refreshFirmwareEntityIds()}async _refreshFirmwareEntityIds(e=!1){if(!this.hass)return;const t=await Bd(this.hass);if(0===t.length)return;const i=new Map(t.map(e=>[e.entry_id,e]));this._devices=this._devices.map(e=>{const t=i.get(e.entry_id);return t?{...e,firmware_update_entity_id:t.firmware_update_entity_id,repeater_firmware_update_entity_ids:t.repeater_firmware_update_entity_ids}:e}),e&&this._firmwareRefreshToken++}get _selectedDevice(){return this._devices.find(e=>e.entry_id===this._selectedEntryId)}get _settingsTabHasFirmwareUpdate(){var e;return gd(this.hass,[null===(e=this._selectedDevice)||void 0===e?void 0:e.firmware_update_entity_id])}get _devicesTabHasFirmwareUpdate(){var e;return gd(this.hass,null===(e=this._selectedDevice)||void 0===e?void 0:e.repeater_firmware_update_entity_ids)}_firmwareDot(){return jl(Fn||(Fn=tl`<span class="tab-dot" role="img" aria-label="Firmware update available"></span>`))}render(){var e,t,i;if(this._loading)return jl(zn||(zn=tl`
        <div class="panel">
          <div class="center-message">
            <div class="spinner"></div>
          </div>
        </div>
      `));if(this._error&&!this._config){const e="No MeshCore devices found"===this._error;return jl(Dn||(Dn=tl`
        <div class="panel">
          <div class="center-message">
            <div>
              <p>${0}</p>
              <p style="font-size: 12px; margin-top: 8px;">
                ${0}
              </p>
            </div>
          </div>
        </div>
      `),this._error,e?jl(En||(En=tl`Open <a href="/config/repairs">Settings &rarr; System &rarr; Repairs</a>
                         for setup guidance, or add the MeshCore integration via
                         <a href="/config/integrations">Settings &rarr; Devices &amp; Services</a>.`)):"Check that the MeshCore integration is loaded and connected.")}const o=this._selectedDevice;return jl(Nn||(Nn=tl`
      <div class="panel">
        <div class="panel-header">
          <div class="header-left">
            ${0}
            <div class="panel-title">MeshCore Chat</div>
          </div>
          <div class="header-right">
            ${0}
            ${0}
            ${0}
          </div>
        </div>

        ${0}

        <div class="tab-bar">
          <button
            class=${0}
            @click=${0}>
            Chat
          </button>
          <button
            class=${0}
            @click=${0}>
            Devices${0}
          </button>
          <button
            class=${0}
            @click=${0}>
            Nodes
          </button>
          <button
            class=${0}
            @click=${0}>
            Settings${0}
          </button>
        </div>

        <div class="page-container">
          ${0}
        </div>

        <meshcore-trace-dialog
          ?open=${0}
          .contactName=${0}
          .result=${0}
          .error=${0}
          .availableRepeaters=${0}
          .targetContact=${0}
          @trace-requested=${0}
          @trace-dialog-closed=${0}>
        </meshcore-trace-dialog>

        <meshcore-target-picker
          ?open=${0}
          .contacts=${0}
          @target-selected=${0}
          @target-picker-closed=${0}>
        </meshcore-target-picker>
      </div>
    `),this.narrow||"always_hidden"===(null===(e=this.hass)||void 0===e?void 0:e.dockedSidebar)?jl(Ln||(Ln=tl`<button class="menu-icon" @click=${0} aria-label="Toggle sidebar">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
                </button>`),this._toggleMenu):jl(Pn||(Pn=tl``)),o&&null!==this._getNodeStatus(o)?jl(Hn||(Hn=tl`
                  <span class="connection-status ${0}">
                    <span class="status-dot ${0}"></span>
                    ${0}
                  </span>`),"online"===this._getNodeStatus(o)?"online":"offline","online"===this._getNodeStatus(o)?"online":"offline","online"===this._getNodeStatus(o)?"Connected":"Disconnected"):jl(qn||(qn=tl``)),o&&null!==this._getBatteryLevel(o)?jl(Bn||(Bn=tl`
                  <span class="battery-indicator">
                    <span class="battery-icon">
                      <span class="battery-fill ${0}"
                            style="width: ${0}%"></span>
                    </span>
                    <span class="battery-pct">${0}%</span>
                  </span>`),this._getBatteryLevel(o)>50?"high":this._getBatteryLevel(o)>20?"medium":"low",this._getBatteryLevel(o),this._getBatteryLevel(o)):jl(Vn||(Vn=tl``)),this._devices.length>1?jl(Kn||(Kn=tl`
                  <div class="device-info-wrap">
                    <button
                      type="button"
                      class="device-switcher"
                      aria-haspopup="listbox"
                      aria-expanded=${0}
                      @click=${0}>
                      <span class="device-name">${0}</span>
                      <span class="device-prefix">(${0})</span>
                      <span class="device-switcher-caret" aria-hidden="true">▾</span>
                    </button>
                    ${0}
                  </div>
                `),this._deviceDropdownOpen?"true":"false",this._toggleDeviceDropdown,(null==o?void 0:o.name)||"",(null==o||null===(t=o.pubkey_prefix)||void 0===t?void 0:t.substring(0,6))||"",this._deviceDropdownOpen?jl(Un||(Un=tl`
                          <ul class="device-switcher-menu" role="listbox">
                            ${0}
                          </ul>
                        `),this._devices.map(e=>{var t;return jl(jn||(jn=tl`
                                <li
                                  role="option"
                                  aria-selected=${0}
                                  class=${0}
                                  @click=${0}>
                                  <span class="device-name">
                                    ${0}${0}
                                  </span>
                                  <span class="device-prefix">
                                    (${0})
                                  </span>
                                </li>
                              `),e.entry_id===this._selectedEntryId?"true":"false",e.entry_id===this._selectedEntryId?"active":"",()=>this._selectDevice(e.entry_id),e.name,e.connected?"":" — offline",(null===(t=e.pubkey_prefix)||void 0===t?void 0:t.substring(0,6))||"?")})):""):jl(Gn||(Gn=tl`
                  <div class="device-info-wrap">
                    <span class="device-name">${0}</span>
                    <span class="device-prefix">(${0})</span>
                  </div>
                `),(null==o?void 0:o.name)||"",(null==o||null===(i=o.pubkey_prefix)||void 0===i?void 0:i.substring(0,6))||""),this._error?jl(Wn||(Wn=tl`<div class="error-banner">${0}</div>`),this._error):jl(Xn||(Xn=tl``)),"chat"===this._activeTab?"active":"",()=>this._activeTab="chat","devices"===this._activeTab?"active":"",()=>this._activeTab="devices",this._devicesTabHasFirmwareUpdate?this._firmwareDot():Xl,"nodes"===this._activeTab?"active":"",()=>this._activeTab="nodes","settings"===this._activeTab?"active":"",()=>this._activeTab="settings",this._settingsTabHasFirmwareUpdate?this._firmwareDot():Xl,this._renderActivePage(),this._traceDialogOpen,this._traceDialogContactName,this._traceDialogResult,this._traceDialogError,this._contacts.filter(e=>2===e.type||3===e.type||4===e.type),this._traceDialogTargetContact,this._onTraceRequested,()=>{this._traceDialogOpen=!1},this._targetPickerOpen,this._contacts,this._onTargetPicked,()=>{this._targetPickerOpen=!1})}_renderActivePage(){switch(this._activeTab){case"chat":return jl(Yn||(Yn=tl`
          <meshcore-chat-page
            .hass=${0}
            .config=${0}
            .conversations=${0}
            .unread=${0}
            .selectedId=${0}
            .narrow=${0}
            @active-entity-changed=${0}
            @contacts-changed=${0}
            @channels-changed=${0}></meshcore-chat-page>`),this.hass,this._config,[...this._channels,...this._contacts.filter(e=>e.added_to_node)],this._unread,this._pendingChatTarget,this.narrow,this._onActiveEntityChanged,()=>this._loadDeviceData(),()=>this._loadDeviceData());case"devices":return jl(Qn||(Qn=tl`
          <meshcore-devices-page
            .hass=${0}
            .config=${0}
            .selectedDevice=${0}
            .firmwareRefreshToken=${0}
            .narrow=${0}></meshcore-devices-page>`),this.hass,this._config,this._selectedDevice,this._firmwareRefreshToken,this.narrow);case"nodes":return jl(Jn||(Jn=tl`
          <meshcore-nodes-page
            .hass=${0}
            .config=${0}
            .contacts=${0}
            .channels=${0}
            .narrow=${0}
            @node-action=${0}
            @contacts-changed=${0}></meshcore-nodes-page>`),this.hass,this._config,this._contacts,this._channels,this.narrow,this._handleNodeAction,()=>this._loadDeviceData());case"settings":return jl(Zn||(Zn=tl`
          <meshcore-settings-page
            .hass=${0}
            .config=${0}
            .selectedDevice=${0}
            .narrow=${0}
            @companion-trace-requested=${0}
            @device-renamed=${0}></meshcore-settings-page>`),this.hass,this._config,this._selectedDevice,this.narrow,this._onCompanionTraceRequested,this._onDeviceRenamed)}}_toggleMenu(){this.dispatchEvent(new Event("hass-toggle-menu",{bubbles:!0,composed:!0}))}_deviceEntitySuffix(e){return{prefix:(e.pubkey_prefix||e.pubkey||"").substring(0,6).toLowerCase(),name:(e.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}}_getNodeStatus(e){if(!this.hass)return null;const{prefix:t,name:i}=this._deviceEntitySuffix(e),o=`sensor.meshcore_${t}_node_status_${i}`,r=this.hass.states[o];return r?r.state:null}_getBatteryLevel(e){if(!this.hass)return null;const{prefix:t,name:i}=this._deviceEntitySuffix(e),o=`sensor.meshcore_${t}_battery_percentage_${i}`,r=this.hass.states[o];if(!r||"unknown"===r.state||"unavailable"===r.state)return null;const s=parseFloat(r.state);return isNaN(s)?null:Math.round(s)}async _loadData(){if(this.hass&&!this._loadingStarted){this._loadingStarted=!0,this._loading=!0,this._error=null;try{var e;const t=await Bd(this.hass);if(this._devices=t,0===t.length)return this._error="No MeshCore devices found",void(this._loading=!1);const i=t.find(e=>e.connected);this._selectedEntryId=(i||t[0]).entry_id;const o=i||t[0];this._config={node_name:o.name,node_prefix:(null===(e=o.pubkey_prefix)||void 0===e?void 0:e.substring(0,6))||"",entry_id:o.entry_id,...xd,...wd},await this._loadDeviceData(),await this._loadUnreadCounts(),await this._applyLinkTarget()}catch(e){const t=e instanceof Error?e.message:String(e);this._error=`Failed to load: ${t}`,console.error("MeshCore panel load error:",e)}finally{this._loading=!1}}}async _loadDeviceData(){if(this.hass&&this._selectedEntryId)try{const[t,i]=await Promise.all([Vd(this.hass,this._selectedEntryId),Kd(this.hass,this._selectedEntryId)]);this._contacts=t,this._channels=i;const o=this._selectedDevice;var e;o&&this._config&&(this._config={...this._config,node_name:o.name,node_prefix:(null===(e=o.pubkey_prefix)||void 0===e?void 0:e.substring(0,6))||"",entry_id:o.entry_id})}catch(e){console.error("Failed to load device data:",e)}}_onActiveEntityChanged(e){var t;this._activeChatEntityId=(null===(t=e.detail)||void 0===t?void 0:t.entityId)||null}async _onDeviceRenamed(){if(this.hass)try{this._devices=await Bd(this.hass);const t=this._selectedDevice;var e;t&&this._config&&(this._config={...this._config,node_name:t.name,node_prefix:(null===(e=t.pubkey_prefix)||void 0===e?void 0:e.substring(0,6))||"",entry_id:t.entry_id})}catch(e){console.error("Failed to refresh devices after rename:",e)}}async _loadUnreadCounts(){if(this.hass)try{const e=await async function(e,t){try{const i={type:"meshcore_chat/get_unread_counts"};t&&(i.entry_id=t);const o=await e.callWS(i);return{unread:o.unread||{},last_read:o.last_read||{},last_message_at:o.last_message_at||{}}}catch(e){return{unread:{},last_read:{},last_message_at:{}}}}(this.hass,this._selectedEntryId||void 0);this._unread.ingestBackendData(e,this._activeChatEntityId)}catch(e){}}_handleMarkReadRequested(e){e&&this.hass&&(async function(e,t,i){try{const o={type:"meshcore_chat/mark_conversation_read",entity_id:t};return i&&(o.entry_id=i),await e.callWS(o)}catch(e){return{success:!1}}}(this.hass,e,this._selectedEntryId||void 0).catch(()=>{}),this._unread.clearEntity(e),this._loadUnreadCounts())}async _handleNodeAction(e){const{action:t,node:i}=e.detail;if(!this.hass||!i)return;const o=i.public_key||"",r=i.pubkey_prefix||"",s=this._selectedEntryId||void 0;switch(t){case"message":r&&(this._pendingChatTarget=r,this._activeTab="chat");break;case"remove-contact":if(o)try{await Jd(this.hass,o,s),await this._loadDeviceData(),await this._refreshNodesPageAfterMutation(o)}finally{this._clearNodesPagePending()}break;case"add-contact":if(o)try{await Qd(this.hass,o,i.adv_name||void 0,s),await this._loadDeviceData(),await this._refreshNodesPageAfterMutation(o)}finally{this._clearNodesPagePending()}break;case"trace":r&&(this._traceDialogPubkeyPrefix=r,this._traceDialogEntryId=s,this._traceDialogContactName=i.adv_name||r,this._traceDialogTargetContact="adv_name"in i?i:null,this._traceDialogResult=null,this._traceDialogError="",this._traceDialogOpen=!0);break;case"delete":case"remove":o&&(await Jd(this.hass,o,s),await this._loadDeviceData());break;default:console.warn("Unhandled node action:",t)}}async _refreshNodesPageAfterMutation(e){var t;const i=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector("meshcore-nodes-page");if(i&&"function"==typeof i.refreshAfterMutation)try{await i.refreshAfterMutation(e)}catch(e){console.error("Failed to refresh nodes-page after mutation:",e)}}_clearNodesPagePending(){var e;const t=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("meshcore-nodes-page");t&&"function"==typeof t.clearPendingAction&&t.clearPendingAction()}};ip.styles=[ac,ll(el||(el=tl`
      :host {
        display: block;
        width: 100%;
        height: 100vh;
        /* Home Assistant pads the box around a custom panel with its
           --safe-area-inset-* values (an iPhone's clock area and home
           indicator). Fill the height below the top padding, and pull the
           bottom edge down over Home Assistant's bottom padding so the panel
           reaches the screen edge without making the page scroll. The
           message box and the scrolling areas then keep
           --mc-bottom-clearance (below) as their bottom padding, so lists
           scroll under the home indicator and the box stays clear of it.
           Without these values both are 0. */
        height: calc(100dvh - var(--safe-area-inset-top, 0px));
        margin-bottom: calc(-1 * var(--safe-area-inset-bottom, 0px));
        /* Space to keep under the message box and at the end of each list:
           the bottom safe area less 14px (20px on a 34px iPhone inset), so
           the box sits close to the home indicator line without reaching it.
           0 where there is no bottom safe area; each area's own padding is
           then used instead. */
        --mc-bottom-clearance: max(0px, var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)) - 14px);
      }

      .panel {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
        background: var(--primary-background-color, #fafafa);
      }

      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: var(--card-background-color, #fff);
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        flex-shrink: 0;
      }

      /* Flex item spacing in this file uses margins, not flex gap (ignored
         before Safari 14.1 and Chrome 84). */
      .panel-header > * + * { margin-left: 12px; }

      .panel-title {
        font-size: 18px;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .device-info {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      /* The multi-entry device switcher is a custom dropdown (button +
         listbox) instead of a native <select>, so each option can
         render name + pubkey-prefix as separate visual lines and so the
         collapsed display does not duplicate the prefix. The
         single-entry case shares the same wrap class and same
         name+prefix sibling layout. node_name and identity keys are
         independent fields by firmware design; showing both makes the
         distinction visible to the user. */
      .device-info-wrap {
        position: relative; /* anchor for the absolutely-positioned menu */
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        min-width: 0; /* allow children to shrink in narrow header */
      }

      /* 6px between name and prefix in the row layout (the menu list is
         absolutely positioned and takes no spacing). */
      .device-info-wrap > .device-prefix,
      .device-switcher > .device-prefix { margin-left: 6px; }

      .device-switcher {
        position: relative; /* anchor for absolute caret in column mode */
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding: 8px 12px;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color);
        font: inherit;
        font-size: 13px;
        text-align: left;
        box-sizing: border-box;
        min-height: 39px;
        line-height: normal;
        cursor: pointer;
        max-width: 250px;
      }

      .device-switcher:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
      }

      /* 4px of its own plus the 6px between items. */
      .device-switcher-caret {
        margin-left: 10px;
        opacity: 0.6;
        font-size: 11px;
      }

      .device-prefix {
        font-size: 0.85em;
        opacity: 0.75;
        white-space: nowrap;
      }

      .device-switcher-menu {
        position: absolute;
        top: calc(100% + 4px);
        right: 0;
        z-index: 10;
        margin: 0;
        padding: 4px 0;
        list-style: none;
        width: max-content; /* size to widest item, not parent button */
        min-width: 140px; /* small floor so the menu never gets skinny */
        max-width: 280px;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      .device-switcher-menu li {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 8px 12px;
        cursor: pointer;
      }

      .device-switcher-menu li:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
      }

      .device-switcher-menu li.active {
        background: rgba(3, 169, 244, 0.1);
      }

      .device-switcher-menu li .device-name {
        font-size: 13px;
        line-height: 1.2;
      }

      .device-switcher-menu li .device-prefix {
        line-height: 1.1;
      }

      /* Mobile / narrow header: stack name and prefix vertically inside
         the button (multi-entry) and inside the wrap (single-entry).
         The caret is pulled out of the flex column flow and pinned to
         the right edge of the button so it doesn't end up as a third
         row below the prefix. Extra right-padding leaves room for it.
         Two gates fire this: the panel's own [narrow] attribute (set by
         HA's responsive sidebar via the reflected 'narrow' property)
         and a viewport media query as a fallback for desktop browsers
         in narrow viewports. The :host([narrow]) and @media blocks are
         duplicated rather than comma-combined because CSS does not
         allow mixing a selector with an at-rule in a single rule list. */
      :host([narrow]) .device-info-wrap,
      :host([narrow]) .device-switcher {
        flex-direction: column;
        align-items: flex-end;
        justify-content: center;
      }

      :host([narrow]) .device-info-wrap > .device-prefix,
      :host([narrow]) .device-switcher > .device-prefix {
        margin-left: 0;
      }

      :host([narrow]) .device-switcher {
        padding-right: 28px; /* room for the absolutely-positioned caret */
      }

      :host([narrow]) .device-switcher-caret {
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        margin-left: 0;
      }

      :host([narrow]) .device-prefix {
        line-height: 1.1;
      }

      @media (max-width: 480px) {
        .device-info-wrap,
        .device-switcher {
          flex-direction: column;
          align-items: flex-end;
          justify-content: center;
        }
        .device-info-wrap > .device-prefix,
        .device-switcher > .device-prefix {
          margin-left: 0;
        }
        .device-switcher {
          padding-right: 28px;
        }
        .device-switcher-caret {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          margin-left: 0;
        }
        .device-prefix {
          line-height: 1.1;
        }
      }

      .menu-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: none;
        background: none;
        cursor: pointer;
        color: var(--primary-text-color);
        border-radius: 50%;
        padding: 0;
        flex-shrink: 0;
      }

      .menu-icon:hover {
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.1));
      }

      .header-left {
        display: flex;
        align-items: center;
        flex: 1;
      }

      .header-left > * + * { margin-left: 12px; }

      .header-right {
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }

      .header-right > * + * { margin-left: 12px; }

      /* The dot is followed by a text label. */
      .connection-status > .status-dot { margin-right: 6px; }

      .connection-status {
        display: flex;
        align-items: center;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;
        border: 1px solid;
      }

      .connection-status.online {
        color: #4caf50;
        border-color: rgba(76, 175, 80, 0.4);
        background: rgba(76, 175, 80, 0.08);
      }

      .connection-status.offline {
        color: var(--error-color, #db4437);
        border-color: rgba(219, 68, 55, 0.4);
        background: rgba(219, 68, 55, 0.08);
      }

      .status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .status-dot.online {
        background: #4caf50;
      }

      .status-dot.offline {
        background: var(--error-color, #db4437);
      }

      .battery-indicator > * + * { margin-left: 8px; }

      .battery-indicator {
        display: flex;
        align-items: center;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }

      .battery-icon {
        position: relative;
        width: 18px;
        height: 10px;
        border: 1.5px solid var(--secondary-text-color, #888);
        border-radius: 2px;
        display: flex;
        align-items: center;
        padding: 1px;
      }

      .battery-icon::after {
        content: '';
        position: absolute;
        right: -4px;
        top: 50%;
        transform: translateY(-50%);
        width: 2px;
        height: 5px;
        background: var(--secondary-text-color, #888);
        border-radius: 0 1px 1px 0;
      }

      .battery-fill {
        height: 100%;
        border-radius: 1px;
        transition: width 0.3s ease;
      }

      .battery-fill.high {
        background: #4caf50;
      }

      .battery-fill.medium {
        background: #ff9800;
      }

      .battery-fill.low {
        background: var(--error-color, #db4437);
      }

      .battery-pct {
        min-width: 28px;
        text-align: right;
      }

      /* Mobile: compact header indicators */
      @media (max-width: 870px) {
        .connection-status {
          padding: 0;
          border: none;
          background: none !important;
          font-size: 0;
        }

        .connection-status > .status-dot { margin-right: 0; }

        .connection-status .status-dot {
          width: 8px;
          height: 8px;
        }

        .battery-pct {
          display: none;
        }

        .battery-icon {
          width: 13.5px;
          height: 7.5px;
          border-width: 1.25px;
        }

        .battery-icon::after {
          right: -3px;
          width: 1.5px;
          height: 4px;
        }
      }

      .tab-bar {
        display: flex;
        background: var(--card-background-color, #fff);
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        flex-shrink: 0;
      }

      .tab-bar button {
        flex: 1;
        padding: 12px 16px;
        border: none;
        background: transparent;
        color: var(--secondary-text-color, #727272);
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s;
        border-bottom: 3px solid transparent;
        min-height: 48px;
      }

      .tab-bar button:hover {
        color: var(--primary-text-color);
        background: rgba(0, 0, 0, 0.02);
      }

      .tab-bar button.active {
        color: var(--primary-color, #03a9f4);
        border-bottom-color: var(--primary-color, #03a9f4);
      }

      .tab-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-left: 6px;
        border-radius: 50%;
        background: var(--warning-color, #ff9800);
        vertical-align: middle;
      }

      .page-container {
        flex: 1;
        overflow: hidden;
        display: flex;
      }

      .page-container > * {
        flex: 1;
        overflow: hidden;
      }

      .error-banner {
        padding: 12px 16px;
        background: rgba(219, 68, 55, 0.08);
        color: var(--error-color, #db4437);
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
        font-size: 13px;
      }

      .center-message {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: var(--secondary-text-color);
        padding: 24px;
      }

      .spinner {
        width: 32px;
        height: 32px;
        border: 3px solid var(--divider-color, #e0e0e0);
        border-top-color: var(--primary-color, #03a9f4);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `))],il([rc({type:Object})],ip.prototype,"hass",void 0),il([rc({type:Boolean,reflect:!0})],ip.prototype,"narrow",void 0),il([rc({type:Object})],ip.prototype,"panel",void 0),il([sc()],ip.prototype,"_config",void 0),il([sc()],ip.prototype,"_activeTab",void 0),il([sc()],ip.prototype,"_devices",void 0),il([sc()],ip.prototype,"_contacts",void 0),il([sc()],ip.prototype,"_channels",void 0),il([sc()],ip.prototype,"_selectedEntryId",void 0),il([sc()],ip.prototype,"_loading",void 0),il([sc()],ip.prototype,"_loadingStarted",void 0),il([sc()],ip.prototype,"_error",void 0),il([sc()],ip.prototype,"_unsubscribeList",void 0),il([sc()],ip.prototype,"_pendingChatTarget",void 0),il([sc()],ip.prototype,"_deviceDropdownOpen",void 0),il([sc()],ip.prototype,"_traceDialogOpen",void 0),il([sc()],ip.prototype,"_traceDialogContactName",void 0),il([sc()],ip.prototype,"_traceDialogResult",void 0),il([sc()],ip.prototype,"_traceDialogError",void 0),il([sc()],ip.prototype,"_traceDialogPubkeyPrefix",void 0),il([sc()],ip.prototype,"_traceDialogEntryId",void 0),il([sc()],ip.prototype,"_traceDialogTargetContact",void 0),il([sc()],ip.prototype,"_targetPickerOpen",void 0),il([sc()],ip.prototype,"_pendingTraceEntryId",void 0),il([sc()],ip.prototype,"_firmwareRefreshToken",void 0),ip=il([tc("meshcore-chat-panel")],ip);export{ip as MeshCorePanel};
