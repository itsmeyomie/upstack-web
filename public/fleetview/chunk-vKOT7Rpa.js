import{n as s,t as r}from"./chunk-C9yOwMO6.js";import{$ as Mi$1,$n as pi,$t as _a,At as Tu$1,Cn as gp,Cr as wr$1,Ct as Sl,Dn as iD,Dr as xh,E as Ep,Er as xe$1,Et as Tm,G as Jt$1,Gt as Yh,H as Ih,I as HI,Ir as z$1,It as Vg,J as Kt$1,Jn as om,K,Kt as Ys,L as HP,Ln as kE,Lt as Vh,Nr as yr,On as jI,Ot as Tp,Pn as jo$1,Q as M,R as Hg,Rr as zP,S as Du$1,Tn as hp,Un as mr$1,Ut as Xt$1,Wt as YP,X as Lh,Xt as Zh,Y as LE,Yn as op,Zt as _,_n as ei,_r as ve$1,an as av,bt as SE,cr as sp,ct as Py,d as Be$1,dr as tl,en as _c,f as Bg,fr as tu,ft as QP,g as Cc,gt as RE,hn as dE,it as On$1,jr as ye$1,jt as UI,k as Fh,kt as Tr$1,l as An$1,ln as bc,lr as sr$1,lt as Q$1,mr as ue,mt as Qh,nn as _i$1,nr as qP,on as b,pr as uE,q as Kp,qn as nu,rn as _n$1,s as AE,tn as _e$1,ut as QE,vt as S,wt as Sp,xn as fp,xt as Sc,y as DE,yt as SD,zn as le,zr as zh}from"./chunk-pwT66qsS.js";import{r as U}from"./chunk-Dy6ybIhh.js";import{a as Pc,c as _e$2,p as os,t as Ce$1}from"./chunk-C6Flyyz2.js";var ln;try{ln=typeof Intl<`u`&&Intl.v8BreakIterator}catch{ln=!1}var w=(()=>{class i{_platformId=b(Vg);isBrowser=this._platformId?Pc(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||ln)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function dt(i){return Array.isArray(i)?i:[i]}var vi=new Set;var ut;var fe=(()=>{class i{_platform=b(w);_nonce=b(Bg,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):Bo}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&Lo(t,this._nonce),this._matchMedia(t)}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function Lo(i,e){if(!vi.has(i))try{ut||(ut=document.createElement(`style`),e&&ut.setAttribute(`nonce`,e),ut.setAttribute(`type`,`text/css`),document.head.appendChild(ut)),ut.sheet&&(ut.sheet.insertRule(`@media ${i.replace(/[{}]/g,``)} {body{ }}`,0),vi.add(i))}catch(t){console.error(t)}}function Bo(i){return{matches:i===`all`||i===``,media:i,addListener:()=>{},removeListener:()=>{}}}var Wt=(()=>{class i{_mediaMatcher=b(fe);_zone=b(xe$1);_queries=new Map;_destroySubject=new K;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(t){return _i(dt(t)).some(o=>this._registerQuery(o).mql.matches)}observe(t){let r=xh(_i(dt(t)).map(a=>this._registerQuery(a).observable));return r=Jt$1(r.pipe(Xt$1(1)),r.pipe(zh(1),Fh(0))),r.pipe(_e$1(a=>{let c={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:d})=>{c.matches=c.matches||l,c.breakpoints[d]=l}),c}))}_registerQuery(t){if(this._queries.has(t))return this._queries.get(t);let n=this._mediaMatcher.matchMedia(t),r={observable:new M(a=>{let c=l=>this._zone.run(()=>a.next(l));return n.addListener(c),()=>{n.removeListener(c)}}).pipe(tl(n),_e$1(({matches:a})=>({query:t,matches:a})),Qh(this._destroySubject)),mql:n};return this._queries.set(t,r),r}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function _i(i){return i.map(e=>e.split(`,`)).reduce((e,t)=>e.concat(t)).map(e=>e.trim())}var yi={XSmall:`(max-width: 599.98px)`,Small:`(min-width: 600px) and (max-width: 959.98px)`,Medium:`(min-width: 960px) and (max-width: 1279.98px)`,Large:`(min-width: 1280px) and (max-width: 1919.98px)`,XLarge:`(min-width: 1920px)`,Handset:`(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)`,Tablet:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,Web:`(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)`,HandsetPortrait:`(max-width: 599.98px) and (orientation: portrait)`,TabletPortrait:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)`,WebPortrait:`(min-width: 840px) and (orientation: portrait)`,HandsetLandscape:`(max-width: 959.98px) and (orientation: landscape)`,TabletLandscape:`(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,WebLandscape:`(min-width: 1280px) and (orientation: landscape)`};function Gt(i){return i.buttons===0||i.detail===0}function Kt(i){let e=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!e&&e.identifier===-1&&(e.radiusX==null||e.radiusX===1)&&(e.radiusY==null||e.radiusY===1)}var dn;function Si(){if(dn==null){let i=typeof document<`u`?document.head:null;dn=!!(i&&(i.createShadowRoot||i.attachShadow))}return dn}function un(i){if(Si()){let e=i.getRootNode?i.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&e instanceof ShadowRoot)return e}return null}function jo(){let i=typeof document<`u`&&document?document.activeElement:null;for(;i&&i.shadowRoot;){let e=i.shadowRoot.activeElement;if(e===i)break;i=e}return i}function F(i){if(i.composedPath)try{return i.composedPath()[0]}catch{}return i.target}var $t;function wi(){if($t==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>$t=!0}))}finally{$t=$t||!1}return $t}function kt(i){return wi()?i:!!i.capture}function be(i,e=0){return Ei(i)?Number(i):arguments.length===2?e:0}function Ei(i){return!isNaN(parseFloat(i))&&!isNaN(Number(i))}function L(i){return i instanceof Tr$1?i.nativeElement:i}var xi=new S(`cdk-input-modality-detector-options`);var Ni={ignoreKeys:[18,17,224,91,16]};var Ri=650;var mn={passive:!0,capture:!0};var Ci=(()=>{class i{_platform=b(w);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new An$1(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(n=>n===t.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=F(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<Ri||(this._modality.next(Gt(t)?`keyboard`:`mouse`),this._mostRecentTarget=F(t))};_onTouchstart=t=>{if(Kt(t)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=F(t)};constructor(){let t=b(xe$1),n=b(sr$1),o=b(xi,{optional:!0});if(this._options=r(r({},Ni),o),this.modalityDetected=this._modality.pipe(zh(1)),this.modalityChanged=this.modalityDetected.pipe(Vh()),this._platform.isBrowser){let r=b(yr).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[r.listen(n,`keydown`,this._onKeydown,mn),r.listen(n,`mousedown`,this._onMousedown,mn),r.listen(n,`touchstart`,this._onTouchstart,mn)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Zt=(function(i){return i[i.IMMEDIATE=0]=`IMMEDIATE`,i[i.EVENTUAL=1]=`EVENTUAL`,i})(Zt||{});var ki=new S(`cdk-focus-monitor-default-options`);var ge=kt({passive:!0,capture:!0});var ve=(()=>{class i{_ngZone=b(xe$1);_platform=b(w);_inputModalityDetector=b(Ci);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=b(sr$1);_stopInputModalityDetector=new K;constructor(){let t=b(ki,{optional:!0});this._detectionMode=t?.detectionMode||Zt.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let n=F(t);for(let o=n;o;o=o.parentElement)t.type===`focus`?this._onFocus(t,o):this._onBlur(t,o)};monitor(t,n=!1){let o=L(t);if(!this._platform.isBrowser||o.nodeType!==1)return Ih();let r=un(o)||this._document,a=this._elementInfo.get(o);if(a)return n&&(a.checkChildren=!0),a.subject;let c={checkChildren:n,subject:new K,rootNode:r};return this._elementInfo.set(o,c),this._registerGlobalListeners(c),c.subject}stopMonitoring(t){let n=L(t),o=this._elementInfo.get(n);o&&(o.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(o))}focusVia(t,n,o){let r=L(t);r===this._document.activeElement?this._getClosestElementsInfo(r).forEach(([c,l])=>this._originChanged(c,n,l)):(this._setOrigin(n),typeof r.focus==`function`&&r.focus(o))}ngOnDestroy(){this._elementInfo.forEach((t,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?`mouse`:`program`}_shouldBeAttributedToTouch(t){return this._detectionMode===Zt.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,n){t.classList.toggle(`cdk-focused`,!!n),t.classList.toggle(`cdk-touch-focused`,n===`touch`),t.classList.toggle(`cdk-keyboard-focused`,n===`keyboard`),t.classList.toggle(`cdk-mouse-focused`,n===`mouse`),t.classList.toggle(`cdk-program-focused`,n===`program`)}_setOrigin(t,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t===`touch`&&n,this._detectionMode===Zt.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?Ri:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(t,n){let o=this._elementInfo.get(n),r=F(t);!o||!o.checkChildren&&n!==r||this._originChanged(n,this._getFocusOrigin(r),o)}_onBlur(t,n){let o=this._elementInfo.get(n);!o||o.checkChildren&&t.relatedTarget instanceof Node&&n.contains(t.relatedTarget)||(this._setClasses(n),this._emitOrigin(o,null))}_emitOrigin(t,n){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(n))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let n=t.rootNode,o=this._rootNodeFocusListenerCount.get(n)||0;o||this._ngZone.runOutsideAngular(()=>{n.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,ge),n.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,ge)}),this._rootNodeFocusListenerCount.set(n,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Qh(this._stopInputModalityDetector)).subscribe(r=>{this._setOrigin(r,!0)}))}_removeGlobalListeners(t){let n=t.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let o=this._rootNodeFocusListenerCount.get(n);o>1?this._rootNodeFocusListenerCount.set(n,o-1):(n.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,ge),n.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,ge),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,n,o){this._setClasses(t,n),this._emitOrigin(o,n),this._lastFocusOrigin=n}_getClosestElementsInfo(t){let n=[];return this._elementInfo.forEach((o,r)=>{(r===t||o.checkChildren&&r.contains(t))&&n.push([r,o])}),n}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:n,mostRecentModality:o}=this._inputModalityDetector;if(o!==`mouse`||!n||n===t||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`||t.disabled)return!1;let r=t.labels;if(r){for(let a=0;a<r.length;a++)if(r[a].contains(n))return!0}return!1}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Uo=(()=>{class i{_elementRef=b(Tr$1);_focusMonitor=b(ve);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new Be$1;get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let t=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(t,t.nodeType===1&&t.hasAttribute(`cdkMonitorSubtreeFocus`)).subscribe(n=>{this._focusOrigin=n,this.cdkFocusChange.emit(n)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdkMonitorElementFocus`,``],[``,`cdkMonitorSubtreeFocus`,``]],outputs:{cdkFocusChange:`cdkFocusChange`},exportAs:[`cdkMonitorFocus`]})}return i})();var _e=new WeakMap;var B=(()=>{class i{_appRef;_injector=b(ye$1);_environmentInjector=b(le);load(t){let n=this._appRef=this._appRef||this._injector.get(Mi$1),o=_e.get(n);o||(o={loaders:new Set,refs:[]},_e.set(n,o),n.onDestroy(()=>{_e.get(n)?.refs.forEach(r=>r.destroy()),_e.delete(n)})),o.loaders.has(t)||(o.loaders.add(t),o.refs.push(YP(t,{environmentInjector:this._environmentInjector})))}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Se=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return i})();var ye;function zo(){if(ye===void 0&&(ye=null,typeof window<`u`)){let i=window;if(i.trustedTypes!==void 0)try{ye=i.trustedTypes.createPolicy(`angular#components`,{createHTML:e=>e})}catch(e){console.error(e)}}return ye}function Vo(i){return zo()?.createHTML(i)||i}function Di(i,e,t){i.innerHTML=Vo(t.sanitize(Q$1.HTML,e)||``)}function Ho(i){if(i.type===`characterData`&&i.target instanceof Comment)return!0;if(i.type===`childList`){for(let e=0;e<i.addedNodes.length;e++)if(!(i.addedNodes[e]instanceof Comment))return!1;for(let e=0;e<i.removedNodes.length;e++)if(!(i.removedNodes[e]instanceof Comment))return!1;return!0}return!1}var Ai=(()=>{class i{create(t){return typeof MutationObserver>`u`?null:new MutationObserver(t)}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Ti=(()=>{class i{_mutationObserverFactory=b(Ai);_observedElements=new Map;_ngZone=b(xe$1);ngOnDestroy(){this._observedElements.forEach((t,n)=>this._cleanupObserver(n))}observe(t){let n=L(t);return new M(o=>{let a=this._observeElement(n).pipe(_e$1(c=>c.filter(l=>!Ho(l))),Kt$1(c=>!!c.length)).subscribe(c=>{this._ngZone.run(()=>{o.next(c)})});return()=>{a.unsubscribe(),this._unobserveElement(n)}})}_observeElement(t){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(t))this._observedElements.get(t).count++;else{let n=new K,o=this._mutationObserverFactory.create(r=>n.next(r));o&&o.observe(t,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(t,{observer:o,stream:n,count:1})}return this._observedElements.get(t).stream})}_unobserveElement(t){this._observedElements.has(t)&&(this._observedElements.get(t).count--,this._observedElements.get(t).count||this._cleanupObserver(t))}_cleanupObserver(t){if(this._observedElements.has(t)){let{observer:n,stream:o}=this._observedElements.get(t);n&&n.disconnect(),o.complete(),this._observedElements.delete(t)}}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var rs=(()=>{class i{_contentObserver=b(Ti);_elementRef=b(Tr$1);event=new Be$1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(t){this._debounce=be(t),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let t=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?t.pipe(Fh(this.debounce)):t).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdkObserveContent`,``]],inputs:{disabled:[2,`cdkObserveContentDisabled`,`disabled`,zP],debounce:`debounce`},outputs:{event:`cdkObserveContent`},exportAs:[`cdkObserveContent`]})}return i})();var Mi=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({providers:[Ai]})}return i})();var Fi=(()=>{class i{_platform=b(w);isDisabled(t){return t.hasAttribute(`disabled`)}isVisible(t){return Wo(t)&&getComputedStyle(t).visibility===`visible`}isTabbable(t){if(!this._platform.isBrowser)return!1;let n=Yo(Jo(t));if(n&&(Ii(n)===-1||!this.isVisible(n)))return!1;let o=t.nodeName.toLowerCase(),r=Ii(t);return t.hasAttribute(`contenteditable`)?r!==-1:o===`iframe`||o===`object`||this._platform.WEBKIT&&this._platform.IOS&&!qo(t)?!1:o===`audio`?t.hasAttribute(`controls`)?r!==-1:!1:o===`video`?r===-1?!1:r!==null?!0:this._platform.FIREFOX||t.hasAttribute(`controls`):t.tabIndex>=0}isFocusable(t,n){return Qo(t)&&!this.isDisabled(t)&&(n?.ignoreVisibility||this.isVisible(t))}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function Yo(i){try{return i.frameElement}catch{return null}}function Wo(i){return!!(i.offsetWidth||i.offsetHeight||typeof i.getClientRects==`function`&&i.getClientRects().length)}function Go(i){let e=i.nodeName.toLowerCase();return e===`input`||e===`select`||e===`button`||e===`textarea`}function Ko(i){return Zo(i)&&i.type==`hidden`}function $o(i){return Xo(i)&&i.hasAttribute(`href`)}function Zo(i){return i.nodeName.toLowerCase()==`input`}function Xo(i){return i.nodeName.toLowerCase()==`a`}function Li(i){if(!i.hasAttribute(`tabindex`)||i.tabIndex===void 0)return!1;let e=i.getAttribute(`tabindex`);return!!(e&&!isNaN(parseInt(e,10)))}function Ii(i){if(!Li(i))return null;let e=parseInt(i.getAttribute(`tabindex`)||``,10);return isNaN(e)?-1:e}function qo(i){let e=i.nodeName.toLowerCase(),t=e===`input`&&i.type;return t===`text`||t===`password`||e===`select`||e===`textarea`}function Qo(i){return Ko(i)?!1:Go(i)||$o(i)||i.hasAttribute(`contenteditable`)||Li(i)}function Jo(i){return i.ownerDocument&&i.ownerDocument.defaultView||window}var we=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(e){this._enabled=e,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(e,this._startAnchor),this._toggleAnchorTabIndex(e,this._endAnchor))}_enabled=!0;constructor(e,t,n,o,r=!1,a){this._element=e,this._checker=t,this._ngZone=n,this._document=o,this._injector=a,r||this.attachAnchors()}destroy(){let e=this._startAnchor,t=this._endAnchor;e&&(e.removeEventListener(`focus`,this.startAnchorListener),e.remove()),t&&(t.removeEventListener(`focus`,this.endAnchorListener),t.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusInitialElement(e)))})}focusFirstTabbableElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusFirstTabbableElement(e)))})}focusLastTabbableElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusLastTabbableElement(e)))})}_getRegionBoundary(e){let t=this._element.querySelectorAll(`[cdk-focus-region-${e}], [cdkFocusRegion${e}], [cdk-focus-${e}]`);return e==`start`?t.length?t[0]:this._getFirstTabbableElement(this._element):t.length?t[t.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(e){let t=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(t){if(!this._checker.isFocusable(t)){let n=this._getFirstTabbableElement(t);return n?.focus(e),!!n}return t.focus(e),!0}return this.focusFirstTabbableElement(e)}focusFirstTabbableElement(e){let t=this._getRegionBoundary(`start`);return t&&t.focus(e),!!t}focusLastTabbableElement(e){let t=this._getRegionBoundary(`end`);return t&&t.focus(e),!!t}hasAttached(){return this._hasAttached}_getFirstTabbableElement(e){if(this._checker.isFocusable(e)&&this._checker.isTabbable(e))return e;let t=e.children;for(let n=0;n<t.length;n++){let o=t[n].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(t[n]):null;if(o)return o}return null}_getLastTabbableElement(e){if(this._checker.isFocusable(e)&&this._checker.isTabbable(e))return e;let t=e.children;for(let n=t.length-1;n>=0;n--){let o=t[n].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(t[n]):null;if(o)return o}return null}_createAnchor(){let e=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,e),e.classList.add(`cdk-visually-hidden`),e.classList.add(`cdk-focus-trap-anchor`),e.setAttribute(`aria-hidden`,`true`),e}_toggleAnchorTabIndex(e,t){e?t.setAttribute(`tabindex`,`0`):t.removeAttribute(`tabindex`)}toggleAnchors(e){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(e,this._startAnchor),this._toggleAnchorTabIndex(e,this._endAnchor))}_executeOnStable(e){Py(e,{injector:this._injector})}};var tr=(()=>{class i{_checker=b(Fi);_ngZone=b(xe$1);_document=b(sr$1);_injector=b(ye$1);constructor(){b(B).load(Se)}create(t,n=!1){return new we(t,this._checker,this._ngZone,this._document,n,this._injector)}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Bi=new S(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var ji=new S(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var er=0;var pn=(()=>{class i{_ngZone=b(xe$1);_defaultOptions=b(ji,{optional:!0});_liveElement;_document=b(sr$1);_sanitizer=b(os);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=b(Bi,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...n){let o=this._defaultOptions,r,a;return n.length===1&&typeof n[0]==`number`?a=n[0]:[r,a]=n,this.clear(),clearTimeout(this._previousTimeout),r||(r=o&&o.politeness?o.politeness:`polite`),a==null&&o&&(a=o.duration),this._liveElement.setAttribute(`aria-live`,r),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(c=>this._currentResolve=c)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t==`string`?this._liveElement.textContent=t:Di(this._liveElement,t,this._sanitizer),typeof a==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t=`cdk-live-announcer-element`,n=this._document.getElementsByClassName(t),o=this._document.createElement(`div`);for(let r=0;r<n.length;r++)n[r].remove();return o.classList.add(t),o.classList.add(`cdk-visually-hidden`),o.setAttribute(`aria-atomic`,`true`),o.setAttribute(`aria-live`,`polite`),o.id=`cdk-live-announcer-${er++}`,this._document.body.appendChild(o),o}_exposeAnnouncerToModals(t){let n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute(`aria-owns`);a?a.indexOf(t)===-1&&r.setAttribute(`aria-owns`,a+` `+t):r.setAttribute(`aria-owns`,t)}}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var et=(function(i){return i[i.NONE=0]=`NONE`,i[i.BLACK_ON_WHITE=1]=`BLACK_ON_WHITE`,i[i.WHITE_ON_BLACK=2]=`WHITE_ON_BLACK`,i})(et||{});var Oi=`cdk-high-contrast-black-on-white`;var Pi=`cdk-high-contrast-white-on-black`;var hn=`cdk-high-contrast-active`;var Ui=(()=>{class i{_platform=b(w);_hasCheckedHighContrastMode=!1;_document=b(sr$1);_breakpointSubscription;constructor(){this._breakpointSubscription=b(Wt).observe(`(forced-colors: active)`).subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return et.NONE;let t=this._document.createElement(`div`);t.style.backgroundColor=`rgb(1,2,3)`,t.style.position=`absolute`,this._document.body.appendChild(t);let n=this._document.defaultView||window,o=n&&n.getComputedStyle?n.getComputedStyle(t):null,r=(o&&o.backgroundColor||``).replace(/ /g,``);switch(t.remove(),r){case`rgb(0,0,0)`:case`rgb(45,50,54)`:case`rgb(32,32,32)`:return et.WHITE_ON_BLACK;case`rgb(255,255,255)`:case`rgb(255,250,239)`:return et.BLACK_ON_WHITE}return et.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let t=this._document.body.classList;t.remove(hn,Oi,Pi),this._hasCheckedHighContrastMode=!0;let n=this.getHighContrastMode();n===et.BLACK_ON_WHITE?t.add(hn,Oi):n===et.WHITE_ON_BLACK&&t.add(hn,Pi)}}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var nr=(()=>{class i{constructor(){b(Ui)._applyBodyHighContrastModeCssClasses()}static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Mi]})}return i})();var ir=200;var Ee=class{_letterKeyStream=new K;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new K;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:ir;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(Yh(t=>this._pressedLetters.push(t)),Fh(e),Kt$1(()=>this._pressedLetters.length>0),_e$1(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(t=>{for(let n=1;n<this._items.length+1;n++){let o=(this._selectedItemIndex+n)%this._items.length,r=this._items[o];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}};function xe(i,...e){return e.length?e.some(t=>i[t]):i.altKey||i.shiftKey||i.ctrlKey||i.metaKey}var Dt=class{_items;_activeItemIndex=jo$1(-1);_activeItem=jo$1(null);_wrap=!1;_typeaheadSubscription=z$1.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof ei?this._itemChangesSubscription=e.changes.subscribe(n=>this._itemsChanged(n.toArray())):Ys(e)&&(this._effectRef=Tu$1(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new K;change=new K;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new Ee(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:n=>this._skipPredicateFn(n)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(n=>{this.setActiveItem(n)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,o=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(r=>!e[r]||this._allowedModifierKeys.indexOf(r)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&o){this.setNextItemActive();break}else return;case 38:if(this._vertical&&o){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&o){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&o){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&o){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&o){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&o){let r=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(r>0?r:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&o){let r=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(r<a?r:a-1,-1);break}else return;default:(o||xe(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),o=t[n];this._activeItem.set(o??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let o=(this._activeItemIndex()+e*n+t.length)%t.length,r=t[o];if(!this._skipPredicateFn(r)){this.setActiveItem(o);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return Ys(this._items)?this._items():this._items instanceof ei?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}};var fn=class extends Dt{setActiveItem(e){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(e),this.activeItem&&this.activeItem.setActiveStyles()}};var bn=class extends Dt{_origin=`program`;setFocusOrigin(e){return this._origin=e,this}setActiveItem(e){super.setActiveItem(e),this.activeItem&&this.activeItem.focus(this._origin)}};var zi=new Map;var mt=class i{_appId=b(Du$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(e,t=!1){this._appId!==`ng`&&(e+=this._appId);let n=zi.get(e);return n===void 0?n=0:n++,zi.set(e,n),`${e}${t?i._infix+`-`:``}${n}`}static ɵfac=function(t){return new(t||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})};var Hi=` `;function or(i,e,t){let n=Re(i,e);t=t.trim(),!n.some(o=>o.trim()===t)&&(n.push(t),i.setAttribute(e,n.join(Hi)))}function rr(i,e,t){let n=Re(i,e);t=t.trim();let o=n.filter(r=>r!==t);o.length?i.setAttribute(e,o.join(Hi)):i.removeAttribute(e)}function Re(i,e){return i.getAttribute(e)?.match(/\S+/g)??[]}var Yi=`cdk-describedby-message`;var Ne=`cdk-describedby-host`;var vn=0;var ic=(()=>{class i{_platform=b(w);_document=b(sr$1);_messageRegistry=new Map;_messagesContainer=null;_id=`${vn++}`;constructor(){b(B).load(Se),this._id=b(Du$1)+`-`+vn++}describe(t,n,o){if(!this._canBeDescribed(t,n))return;let r=gn(n,o);typeof n!=`string`?(Vi(n,this._id),this._messageRegistry.set(r,{messageElement:n,referenceCount:0})):this._messageRegistry.has(r)||this._createMessageElement(n,o),this._isElementDescribedByMessage(t,r)||this._addMessageReference(t,r)}removeDescription(t,n,o){if(!n||!this._isElementNode(t))return;let r=gn(n,o);if(this._isElementDescribedByMessage(t,r)&&this._removeMessageReference(t,r),typeof n==`string`){let a=this._messageRegistry.get(r);a&&a.referenceCount===0&&this._deleteMessageElement(r)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let t=this._document.querySelectorAll(`[${Ne}="${this._id}"]`);for(let n=0;n<t.length;n++)this._removeCdkDescribedByReferenceIds(t[n]),t[n].removeAttribute(Ne);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(t,n){let o=this._document.createElement(`div`);Vi(o,this._id),o.textContent=t,n&&o.setAttribute(`role`,n),this._createMessagesContainer(),this._messagesContainer.appendChild(o),this._messageRegistry.set(gn(t,n),{messageElement:o,referenceCount:0})}_deleteMessageElement(t){this._messageRegistry.get(t)?.messageElement?.remove(),this._messageRegistry.delete(t)}_createMessagesContainer(){if(this._messagesContainer)return;let t=`cdk-describedby-message-container`,n=this._document.querySelectorAll(`.${t}[platform="server"]`);for(let r=0;r<n.length;r++)n[r].remove();let o=this._document.createElement(`div`);o.style.visibility=`hidden`,o.classList.add(t),o.classList.add(`cdk-visually-hidden`),this._platform.isBrowser||o.setAttribute(`platform`,`server`),this._document.body.appendChild(o),this._messagesContainer=o}_removeCdkDescribedByReferenceIds(t){let n=Re(t,`aria-describedby`).filter(o=>o.indexOf(Yi)!=0);t.setAttribute(`aria-describedby`,n.join(` `))}_addMessageReference(t,n){let o=this._messageRegistry.get(n);or(t,`aria-describedby`,o.messageElement.id),t.setAttribute(Ne,this._id),o.referenceCount++}_removeMessageReference(t,n){let o=this._messageRegistry.get(n);o.referenceCount--,rr(t,`aria-describedby`,o.messageElement.id),t.removeAttribute(Ne)}_isElementDescribedByMessage(t,n){let o=Re(t,`aria-describedby`),r=this._messageRegistry.get(n),a=r&&r.messageElement.id;return!!a&&o.indexOf(a)!=-1}_canBeDescribed(t,n){if(!this._isElementNode(t))return!1;if(n&&typeof n==`object`)return!0;let o=n==null?``:`${n}`.trim(),r=t.getAttribute(`aria-label`);return o?!r||r.trim()!==o:!1}_isElementNode(t){return t.nodeType===this._document.ELEMENT_NODE}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function gn(i,e){return typeof i==`string`?`${e||``}/${i}`:i}function Vi(i,e){i.id||(i.id=`${Yi}-${e}-${vn++}`)}var z=(function(i){return i[i.NORMAL=0]=`NORMAL`,i[i.NEGATED=1]=`NEGATED`,i[i.INVERTED=2]=`INVERTED`,i})(z||{});var Ce;var ht;function ke(){if(ht==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return ht=!1,ht;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)ht=!0;else{let i=Element.prototype.scrollTo;i?ht=!/\{\s*\[native code\]\s*\}/.test(i.toString()):ht=!1}}return ht}function At(){if(typeof document!=`object`||!document)return z.NORMAL;if(Ce==null){let i=document.createElement(`div`),e=i.style;i.dir=`rtl`,e.width=`1px`,e.overflow=`auto`,e.visibility=`hidden`,e.pointerEvents=`none`,e.position=`absolute`;let t=document.createElement(`div`),n=t.style;n.width=`2px`,n.height=`1px`,i.appendChild(t),document.body.appendChild(i),Ce=z.NORMAL,i.scrollLeft===0&&(i.scrollLeft=1,Ce=i.scrollLeft===0?z.NEGATED:z.INVERTED),i.remove()}return Ce}function _n(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var Tt;var Wi=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function hc(){if(Tt)return Tt;if(typeof document!=`object`||!document)return Tt=new Set(Wi),Tt;let i=document.createElement(`input`);return Tt=new Set(Wi.filter(e=>(i.setAttribute(`type`,e),i.type===e))),Tt}var ar=new S(`MATERIAL_ANIMATIONS`);var Gi=null;function sr(){return b(ar,{optional:!0})?.animationsDisabled||b(Hg,{optional:!0})===`NoopAnimations`?`di-disabled`:(Gi??=b(fe).matchMedia(`(prefers-reduced-motion)`).matches,Gi?`reduced-motion`:`enabled`)}function q(){return sr()!==`enabled`}function C(i){return i==null?``:typeof i==`string`?i:`${i}px`}function wc(i){return i!=null&&`${i}`!=`false`}var j=(function(i){return i[i.FADING_IN=0]=`FADING_IN`,i[i.VISIBLE=1]=`VISIBLE`,i[i.FADING_OUT=2]=`FADING_OUT`,i[i.HIDDEN=3]=`HIDDEN`,i})(j||{});var yn=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=j.HIDDEN;constructor(e,t,n,o=!1){this._renderer=e,this.element=t,this.config=n,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}};var Ki=kt({passive:!0,capture:!0});var Sn=class{_events=new Map;addHandler(e,t,n,o){let r=this._events.get(t);if(r){let a=r.get(n);a?a.add(o):r.set(n,new Set([o]))}else this._events.set(t,new Map([[n,new Set([o])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Ki)})}removeHandler(e,t,n){let o=this._events.get(e);if(!o)return;let r=o.get(t);r&&(r.delete(n),r.size===0&&o.delete(t),o.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,Ki)))}_delegateEventHandler=e=>{let t=F(e);t&&this._events.get(e.type)?.forEach((n,o)=>{(o===t||o.contains(t))&&n.forEach(r=>r.handleEvent(e))})}};var Xt={enterDuration:225,exitDuration:150};var cr=800;var $i=kt({passive:!0,capture:!0});var Zi=[`mousedown`,`touchstart`];var Xi=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var lr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return i})();var qt=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Sn;constructor(e,t,n,o,r){this._target=e,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=L(n)),r&&r.get(B).load(lr)}fadeInRipple(e,t,n={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),r$1=r(r({},Xt),n.animation);n.centered&&(e=o.left+o.width/2,t=o.top+o.height/2);let a=n.radius||dr(e,t,o),c=e-o.left,l=t-o.top,d=r$1.enterDuration,u=document.createElement(`div`);u.classList.add(`mat-ripple-element`),u.style.left=`${c-a}px`,u.style.top=`${l-a}px`,u.style.height=`${a*2}px`,u.style.width=`${a*2}px`,n.color!=null&&(u.style.backgroundColor=n.color),u.style.transitionDuration=`${d}ms`,this._containerElement.appendChild(u);let p=window.getComputedStyle(u),D=p.transitionProperty,A=p.transitionDuration,k=D===`none`||A===`0s`||A===`0s, 0s`||o.width===0&&o.height===0,R=new yn(this,u,n,k);u.style.transform=`scale3d(1, 1, 1)`,R.state=j.FADING_IN,n.persistent||(this._mostRecentTransientRipple=R);let V=null;return!k&&(d||r$1.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let jt=()=>{V&&(V.fallbackTimer=null),clearTimeout(re),this._finishRippleTransition(R)},vt=()=>this._destroyRipple(R),re=setTimeout(vt,d+100);u.addEventListener(`transitionend`,jt),u.addEventListener(`transitioncancel`,vt),V={onTransitionEnd:jt,onTransitionCancel:vt,fallbackTimer:re}}),this._activeRipples.set(R,V),(k||!d)&&this._finishRippleTransition(R),R}fadeOutRipple(e){if(e.state===j.FADING_OUT||e.state===j.HIDDEN)return;let t=e.element,n=r(r({},Xt),e.config.animation);t.style.transitionDuration=`${n.exitDuration}ms`,t.style.opacity=`0`,e.state=j.FADING_OUT,(e._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=L(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Zi.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,t,this)}))}handleEvent(e){e.type===`mousedown`?this._onMousedown(e):e.type===`touchstart`?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Xi.forEach(t=>{this._triggerElement.addEventListener(t,this,$i)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===j.FADING_IN?this._startFadeOutTransition(e):e.state===j.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:n}=e.config;e.state=j.VISIBLE,!n&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=j.HIDDEN,t!==null&&(e.element.removeEventListener(`transitionend`,t.onTransitionEnd),e.element.removeEventListener(`transitioncancel`,t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=Gt(e),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+cr;!this._target.rippleDisabled&&!t&&!n&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!Kt(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let n=0;n<t.length;n++)this.fadeInRipple(t[n].clientX,t[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===j.VISIBLE||e.config.terminateOnPointerUp&&e.state===j.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&(Zi.forEach(t=>i._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(Xi.forEach(t=>e.removeEventListener(t,this,$i)),this._pointerUpEventsRegistered=!1))}};function dr(i,e,t){let n=Math.max(Math.abs(i-t.left),Math.abs(i-t.right)),o=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(n*n+o*o)}var wn=new S(`mat-ripple-global-options`);var Fc=(()=>{class i{_elementRef=b(Tr$1);_animationsDisabled=q();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=b(xe$1),n=b(w),o=b(wn,{optional:!0}),r=b(ye$1);this._globalOptions=o||{},this._rippleRenderer=new qt(this,t,this._elementRef,n,r)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:r(r(r({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,n=0,o){return typeof t==`number`?this._rippleRenderer.fadeInRipple(t,n,r(r({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,r(r({},this.rippleConfig),t))}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(n,o){n&2&&Sp(`mat-ripple-unbounded`,o.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return i})();var ur={capture:!0};var mr=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var En=`mat-ripple-loader-uninitialized`;var xn=`mat-ripple-loader-class-name`;var qi=`mat-ripple-loader-centered`;var De=`mat-ripple-loader-disabled`;var Qi=(()=>{class i{_document=b(sr$1);_animationsDisabled=q();_globalRippleOptions=b(wn,{optional:!0});_platform=b(w);_ngZone=b(xe$1);_injector=b(ye$1);_eventCleanups;_hosts=new Map;constructor(){let t=b(yr).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>mr.map(n=>t.listen(this._document,n,this._onInteraction,ur)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(En,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(xn))&&t.setAttribute(xn,n.className||``),n.centered&&t.setAttribute(qi,``),n.disabled&&t.setAttribute(De,``)}setDisabled(t,n){let o=this._hosts.get(t);o?(o.target.rippleDisabled=n,!n&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))):n?t.setAttribute(De,``):t.removeAttribute(De)}_onInteraction=t=>{let n=F(t);if(n instanceof HTMLElement){let o=n.closest(`[${En}="${this._globalRippleOptions?.namespace??``}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(xn)),t.append(n);let o=this._globalRippleOptions,r=this._animationsDisabled?0:o?.animation?.enterDuration??Xt.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??Xt.exitDuration,c={rippleDisabled:this._animationsDisabled||o?.disabled||t.hasAttribute(De),rippleConfig:{centered:t.hasAttribute(qi),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:r,exitDuration:a}}},l=new qt(c,this._ngZone,n,this._platform,this._injector),d=!c.rippleDisabled;d&&l.setupTriggerEvents(t),this._hosts.set(t,{target:c,renderer:l,hasSetUpEvents:d}),t.removeAttribute(En)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Ji=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(n,o){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return i})();var hr=[`*`,[[``,`progressIndicator`,``]]];var pr=[`*`,`[progressIndicator]`];function fr(i,e){i&1&&(bc(0,`div`,1),RE(1,1),_c())}var br=new S(`MAT_BUTTON_CONFIG`);function to(i){return i==null?void 0:QP(i)}var Nn=(()=>{class i{_elementRef=b(Tr$1);_ngZone=b(xe$1);_animationsDisabled=q();_config=b(br,{optional:!0});_focusMonitor=b(ve);_cleanupClick;_renderer=b(_a);_rippleLoader=b(Qi);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=HP(!1,{transform:zP});constructor(){b(B).load(Ji);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,o){n&2&&(fp(`disabled`,o._getDisabledAttribute())(`aria-disabled`,o._getAriaDisabled())(`tabindex`,o._getTabIndex()),QE(o.color?`mat-`+o.color:``),Sp(`mat-mdc-button-progress-indicator-shown`,o.showProgress())(`mat-mdc-button-disabled`,o.disabled)(`mat-mdc-button-disabled-interactive`,o.disabledInteractive)(`mat-unthemed`,!o.color)(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,zP],disabled:[2,`disabled`,`disabled`,zP],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,zP],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,zP],tabIndex:[2,`tabIndex`,`tabIndex`,to],_tabindex:[2,`tabindex`,`_tabindex`,to],showProgress:[1,`showProgress`]}})}return i})();var gr=(()=>{class i extends Nn{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[op],ngContentSelectors:pr,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(n,o){n&1&&(AE(hr),gp(0,`span`,0),RE(1),uE(2,fr,2,0,`div`,1),gp(3,`span`,2)(4,`span`,3)),n&2&&(av(2),dE(o.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})}return i})();var vr=new S(`cdk-dir-doc`,{providedIn:`root`,factory:()=>b(sr$1)});var _r=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function eo(i){let e=i?.toLowerCase()||``;return e===`auto`&&typeof navigator<`u`&&navigator?.language?_r.test(navigator.language)?`rtl`:`ltr`:e===`rtl`?`rtl`:`ltr`}var Mt=(()=>{class i{get value(){return this.valueSignal()}valueSignal=jo$1(`ltr`);change=new Be$1;constructor(){let t=b(vr,{optional:!0});if(t){let n=t.body?t.body.dir:null,o=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(eo(n||o||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Q=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({})}return i})();var no=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Q]})}return i})();var Sr=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``]],[[``,`progressIndicator`,``]]];var wr=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]`,`[progressIndicator]`];function Er(i,e){i&1&&(bc(0,`div`,2),RE(1,3),_c())}var io=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var oo=(()=>{class i extends Nn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=xr(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,o=this._appearance?io.get(this._appearance):null,r=io.get(t);o&&n.remove(...o),n.add(...r),this._appearance=t}static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[op],ngContentSelectors:wr,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(n,o){n&1&&(AE(Sr),gp(0,`span`,0),RE(1),bc(2,`span`,1),RE(3,1),_c(),RE(4,2),uE(5,Er,2,0,`div`,2),gp(6,`span`,3)(7,`span`,4)),n&2&&(Sp(`mdc-button__ripple`,!o._isFab)(`mdc-fab__ripple`,o._isFab),av(5),dE(o.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})}return i})();function xr(i){return i.hasAttribute(`mat-raised-button`)?`elevated`:i.hasAttribute(`mat-stroked-button`)?`outlined`:i.hasAttribute(`mat-flat-button`)?`filled`:i.hasAttribute(`mat-button`)?`text`:null}var Nr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[no,Q]})}return i})();var Rr=20;var Qt=(()=>{class i{_ngZone=b(xe$1);_platform=b(w);_renderer=b(yr).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new K;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let n=this.scrollContainers.get(t);n&&(n.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=Rr){return this._platform.isBrowser?new M(n=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let o=t>0?this._scrolled.pipe(Lh(t)).subscribe(n):this._scrolled.subscribe(n);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Ih()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,n)=>this.deregister(n)),this._scrolled.complete()}ancestorScrolled(t,n){let o=this.getAncestorScrollContainers(t);return this.scrolled(n).pipe(Kt$1(r=>!r||o.indexOf(r)>-1))}getAncestorScrollContainers(t){let n=[];return this.scrollContainers.forEach((o,r)=>{this._targetContainsElement(r,t)&&n.push(r)}),n}_targetContainsElement(t,n){let o=L(n),r=t.getElementRef().nativeElement;do if(o==r)return!0;while(o=o.parentElement);return!1}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Cr=(()=>{class i{elementRef=b(Tr$1);scrollDispatcher=b(Qt);ngZone=b(xe$1);dir=b(Mt,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new K;_renderer=b(_a);_cleanupScroll;_elementScrolled=new K;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let n=this.elementRef.nativeElement,o=this.dir&&this.dir.value==`rtl`;t.left??=o?t.end:t.start,t.right??=o?t.start:t.end,t.bottom!=null&&(t.top=n.scrollHeight-n.clientHeight-t.bottom),o&&At()!=z.NORMAL?(t.left!=null&&(t.right=n.scrollWidth-n.clientWidth-t.left),At()==z.INVERTED?t.left=t.right:At()==z.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=n.scrollWidth-n.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let n=this.elementRef.nativeElement;ke()?n.scrollTo(t):(t.top!=null&&(n.scrollTop=t.top),t.left!=null&&(n.scrollLeft=t.left))}measureScrollOffset(t){let n=`left`,o=`right`,r=this.elementRef.nativeElement;if(t==`top`)return r.scrollTop;if(t==`bottom`)return r.scrollHeight-r.clientHeight-r.scrollTop;let a=this.dir&&this.dir.value==`rtl`;return t==`start`?t=a?o:n:t==`end`&&(t=a?n:o),a&&At()==z.INVERTED?t==n?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:a&&At()==z.NEGATED?t==n?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:t==n?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return i})();var kr=20;var It=(()=>{class i{_platform=b(w);_listeners;_viewportSize=null;_change=new K;_document=b(sr$1);constructor(){let t=b(xe$1),n=b(yr).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=r=>this._change.next(r);this._listeners=[n.listen(`window`,`resize`,o),n.listen(`window`,`orientationchange`,o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:n,height:o}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+o,right:t.left+n,height:o,width:n}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,n=this._getWindow(),o=t.documentElement,r=o.getBoundingClientRect();return{top:-r.top||t.body?.scrollTop||n.scrollY||o.scrollTop||0,left:-r.left||t.body?.scrollLeft||n.scrollX||o.scrollLeft||0}}change(t=kr){return t>0?this._change.pipe(Lh(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Rn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({})}return i})();var Cn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Q,Rn,Q,Rn]})}return i})();var Jt=class{_attachedHost=null;attach(e){return this._attachedHost=e,e.attach(this)}detach(){let e=this._attachedHost;e!=null&&(this._attachedHost=null,e.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(e){this._attachedHost=e}};var Ot=class extends Jt{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(e,t,n,o,r,a){super(),this.component=e,this.viewContainerRef=t,this.injector=n,this.projectableNodes=o,this.bindings=r||null,this.directives=a||null}};var nt=class extends Jt{templateRef;viewContainerRef;context;injector;constructor(e,t,n,o){super(),this.templateRef=e,this.viewContainerRef=t,this.context=n,this.injector=o}get origin(){return this.templateRef.elementRef}attach(e,t=this.context){return this.context=t,super.attach(e)}detach(){return this.context=void 0,super.detach()}};var kn=class extends Jt{element;constructor(e){super(),this.element=e instanceof Tr$1?e.nativeElement:e}};var Pt=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(e){if(e instanceof Ot)return this._attachedPortal=e,this.attachComponentPortal(e);if(e instanceof nt)return this._attachedPortal=e,this.attachTemplatePortal(e);if(this.attachDomPortal&&e instanceof kn)return this._attachedPortal=e,this.attachDomPortal(e)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(e){this._disposeFn=e}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var Ae=class extends Pt{outletElement;_appRef;_defaultInjector;constructor(e,t,n){super(),this.outletElement=e,this._appRef=t,this._defaultInjector=n}attachComponentPortal(e){let t;if(e.viewContainerRef){let n=e.injector||e.viewContainerRef.injector,o=n.get(_n$1,null,{optional:!0})||void 0;t=e.viewContainerRef.createComponent(e.component,{index:e.viewContainerRef.length,injector:n,ngModuleRef:o,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let n=this._appRef,o=e.injector||this._defaultInjector||ye$1.NULL,r=o.get(le,n.injector);t=YP(e.component,{elementInjector:o,environmentInjector:r,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),n.attachView(t.hostView),this.setDisposeFn(()=>{n.viewCount>0&&n.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=e,t}attachTemplatePortal(e){let t=e.viewContainerRef,n=t.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return n.rootNodes.forEach(o=>this.outletElement.appendChild(o)),n.detectChanges(),this.setDisposeFn(()=>{let o=t.indexOf(n);o!==-1&&t.remove(o)}),this._attachedPortal=e,n}attachDomPortal=e=>{let t=e.element;t.parentNode;let n=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(n,t),this.outletElement.appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{n.parentNode&&n.parentNode.replaceChild(t,n)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(e){return e.hostView.rootNodes[0]}};var Wl=(()=>{class i extends nt{constructor(){let t=b(mr$1),n=b(_i$1);super(t,n)}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdkPortal`,``]],exportAs:[`cdkPortal`],features:[op]})}return i})();var Dn=(()=>{class i extends Pt{_moduleRef=b(_n$1,{optional:!0});_document=b(sr$1);_viewContainerRef=b(_i$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new Be$1;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let n=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,o=n.createComponent(t.component,{index:n.length,injector:t.injector||n.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return n!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=t,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(t){t.setAttachedHost(this);let n=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=n,this.attached.emit(n),n}attachDomPortal=t=>{let n=t.element;n.parentNode;let o=this._document.createComment(`dom-portal`);t.setAttachedHost(this),n.parentNode.insertBefore(o,n),this._getRootNode().appendChild(n),this._attachedPortal=t,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(n,o)})};_getRootNode(){let t=this._viewContainerRef.element.nativeElement;return t.nodeType===t.ELEMENT_NODE?t:t.parentNode}static ɵfac=(()=>{let t;return function(o){return(t||(t=Tm(i)))(o||i)}})();static ɵdir=UI({type:i,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[op]})}return i})();var An=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({})}return i})();var ro=ke();function ho(i){return new Te(i.get(It),i.get(sr$1))}var Te=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(e,t){this._viewportRuler=e,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let e=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=e.style.left||``,this._previousHTMLStyles.top=e.style.top||``,e.style.left=C(-this._previousScrollPosition.left),e.style.top=C(-this._previousScrollPosition.top),e.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let e=this._document.documentElement,t=this._document.body,n=e.style,o=t.style,r=n.scrollBehavior||``,a=o.scrollBehavior||``;this._isEnabled=!1,n.left=this._previousHTMLStyles.left,n.top=this._previousHTMLStyles.top,e.classList.remove(`cdk-global-scrollblock`),ro&&(n.scrollBehavior=o.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),ro&&(n.scrollBehavior=r,o.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,n=this._viewportRuler.getViewportSize();return t.scrollHeight>n.height||t.scrollWidth>n.width}};function po(i,e){return new Me(i.get(Qt),i.get(xe$1),i.get(It),e)}var Me=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(e,t,n,o){this._scrollDispatcher=e,this._ngZone=t,this._viewportRuler=n,this._config=o}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(this._scrollSubscription)return;let e=this._scrollDispatcher.scrolled(0).pipe(Kt$1(t=>!t||!this._overlayRef.overlayElement.contains(t.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=e.subscribe(()=>{let t=this._viewportRuler.getViewportScrollPosition().top;Math.abs(t-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=e.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var te=class{enable(){}disable(){}attach(){}};function Tn(i,e){return e.some(t=>{let n=i.bottom<t.top,o=i.top>t.bottom,r=i.right<t.left,a=i.left>t.right;return n||o||r||a})}function ao(i,e){return e.some(t=>{let n=i.top<t.top,o=i.bottom>t.bottom,r=i.left<t.left,a=i.right>t.right;return n||o||r||a})}function On(i,e){return new Ie(i.get(Qt),i.get(It),i.get(xe$1),e)}var Ie=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(e,t,n,o){this._scrollDispatcher=e,this._viewportRuler=t,this._ngZone=n,this._config=o}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(!this._scrollSubscription){let e=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(e).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:n,height:o}=this._viewportRuler.getViewportSize();Tn(t,[{width:n,height:o,bottom:o,right:n,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var fo=(()=>{class i{_injector=b(ye$1);noop=()=>new te;close=t=>po(this._injector,t);block=()=>ho(this._injector);reposition=t=>On(this._injector,t);static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var ft=class{positionStrategy;scrollStrategy=new te;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(e){if(e){let t=Object.keys(e);for(let n of t)e[n]!==void 0&&(this[n]=e[n])}}};var Oe=class{connectionPair;scrollableViewProperties;constructor(e,t){this.connectionPair=e,this.scrollableViewProperties=t}};var bo=(()=>{class i{_attachedOverlays=[];_document=b(sr$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let n=this._attachedOverlays.indexOf(t);n>-1&&this._attachedOverlays.splice(n,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,n,o){return o.observers.length<1?!1:t.eventPredicate?t.eventPredicate(n):!0}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var go=(()=>{class i extends bo{_ngZone=b(xe$1);_renderer=b(yr).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let n=this._attachedOverlays;for(let o=n.length-1;o>-1;o--){let r=n[o];if(this.canReceiveEvent(r,t,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(t));break}}};static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var vo=(()=>{class i extends bo{_platform=b(w);_ngZone=b(xe$1);_renderer=b(yr).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let n=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(n,`pointerdown`,this._pointerDownListener,o),r.listen(n,`click`,this._clickListener,o),r.listen(n,`auxclick`,this._clickListener,o),r.listen(n,`contextmenu`,this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=n.style.cursor,n.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=F(t)};_clickListener=t=>{let n=F(t),o=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:n;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let a=r.length-1;a>-1;a--){let c=r[a],l=c._outsidePointerEvents;if(!(!c.hasAttached()||!this.canReceiveEvent(c,t,l))){if(so(c.overlayElement,n)||so(c.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>l.next(t)):l.next(t)}}};static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();function so(i,e){let t=typeof ShadowRoot<`u`&&ShadowRoot,n=e;for(;n;){if(n===i)return!0;n=t&&n instanceof ShadowRoot?n.host:n.parentNode}return!1}var _o=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return i})();var yo=(()=>{class i{_platform=b(w);_containerElement;_document=b(sr$1);_styleLoader=b(B);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||_n()){let o=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let n=this._document.createElement(`div`);n.classList.add(t),_n()?n.setAttribute(`platform`,`test`):this._platform.isBrowser||n.setAttribute(`platform`,`server`),this._document.body.appendChild(n),this._containerElement=n}_loadStyles(){this._styleLoader.load(_o)}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Mn=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(e,t,n,o){this._renderer=t,this._ngZone=n,this.element=e.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,o)}detach(){this._ngZone.runOutsideAngular(()=>{let e=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),e.style.pointerEvents=`none`,e.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Pn(i){return i&&i.nodeType===1}var Pe=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new K;_attachments=new K;_detachments=new K;_positionStrategy;_scrollStrategy;_locationChanges=z$1.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new K;_outsidePointerEvents=new K;_afterNextRenderRef;constructor(e,t,n,o,r,a,c,l,d,u=!1,p,D){this._portalOutlet=e,this._host=t,this._pane=n,this._config=o,this._ngZone=r,this._keyboardDispatcher=a,this._document=c,this._location=l,this._outsideClickDispatcher=d,this._animationsDisabled=u,this._injector=p,this._renderer=D,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(e){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(e);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Py(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let e=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),e}dispose(){if(this._disposed)return;let e=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,e&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(e){e!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=e,this.hasAttached()&&(e.attach(this),this.updatePosition()))}updateSize(e){this._config=r(r({},this._config),e),this._updateElementSize()}setDirection(e){this._config=s(r({},this._config),{direction:e}),this._updateElementDirection()}addPanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!0)}removePanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!1)}getDirection(){let e=this._config.direction;return e?typeof e==`string`?e:e.value:`ltr`}updateScrollStrategy(e){e!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=e,this.hasAttached()&&(e.attach(this),e.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let e=this._pane.style;e.width=C(this._config.width),e.height=C(this._config.height),e.minWidth=C(this._config.minWidth),e.minHeight=C(this._config.minHeight),e.maxWidth=C(this._config.maxWidth),e.maxHeight=C(this._config.maxHeight)}_togglePointerEvents(e){this._pane.style.pointerEvents=e?``:`none`}_attachHost(){if(!this._host.parentElement){let e=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Pn(e)?e.after(this._host):e?.type===`parent`?e.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let e=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new Mn(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(e))}):this._backdropRef.element.classList.add(e)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(e,t,n){let o=dt(t||[]).filter(r=>!!r);o.length&&(n?e.classList.add(...o):e.classList.remove(...o))}_detachContentWhenEmpty(){let e=!1;try{this._detachContentAfterRenderRef=Py(()=>{e=!0,this._detachContent()},{injector:this._injector})}catch(t){if(e)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let e=this._scrollStrategy;e?.disable(),e?.detach?.()}};var co=`cdk-overlay-connected-position-bounding-box`;var Dr=/([A-Za-z%]+)$/;function Fn(i,e){return new Fe(e,i.get(It),i.get(sr$1),i.get(w),i.get(yo))}var Fe=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new K;_resizeSubscription=z$1.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(e,t,n,o,r){this._viewportRuler=t,this._document=n,this._platform=o,this._overlayContainer=r,this.setOrigin(e)}attach(e){this._overlayRef&&this._overlayRef,this._validatePositions(),e.hostElement.classList.add(co),this._overlayRef=e,this._boundingBox=e.hostElement,this._pane=e.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let e=this._originRect,t=this._overlayRect,n=this._viewportRect,o=this._containerRect,r=[],a;for(let c of this._preferredPositions){let l=this._getOriginPoint(e,o,c),d=this._getOverlayPoint(l,t,c),u=this._getOverlayFit(d,t,n,c);if(u.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(c,l);return}if(this._canFitWithFlexibleDimensions(u,d,n)){r.push({position:c,origin:l,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(l,c)});continue}(!a||a.overlayFit.visibleArea<u.visibleArea)&&(a={overlayFit:u,overlayPoint:d,originPoint:l,position:c,overlayRect:t})}if(r.length){let c=null,l=-1;for(let d of r){let u=d.boundingBoxRect.width*d.boundingBoxRect.height*(d.position.weight||1);u>l&&(l=u,c=d)}this._isPushed=!1,this._applyPosition(c.position,c.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&pt(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(co),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let e=this._lastPosition;e?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(e,this._getOriginPoint(this._originRect,this._containerRect,e))):this.apply()}withScrollableContainers(e){return this._scrollables=e,this}withPositions(e){return this._preferredPositions=e,e.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(e){return this._viewportMargin=e,this}withFlexibleDimensions(e=!0){return this._hasFlexibleDimensions=e,this}withGrowAfterOpen(e=!0){return this._growAfterOpen=e,this}withPush(e=!0){return this._canPush=e,this}withLockedPosition(e=!0){return this._positionLocked=e,this}setOrigin(e){return this._origin=e,this}withDefaultOffsetX(e){return this._offsetX=e,this}withDefaultOffsetY(e){return this._offsetY=e,this}withTransformOriginOn(e){return this._transformOriginSelector=e,this}withPopoverLocation(e){return this._popoverLocation=e,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof Tr$1?this._origin.nativeElement:Pn(this._origin)?this._origin:null}_getOriginPoint(e,t,n){let o;if(n.originX==`center`)o=e.left+e.width/2;else{let a=this._isRtl()?e.right:e.left,c=this._isRtl()?e.left:e.right;o=n.originX==`start`?a:c}t.left<0&&(o-=t.left);let r;return n.originY==`center`?r=e.top+e.height/2:r=n.originY==`top`?e.top:e.bottom,t.top<0&&(r-=t.top),{x:o,y:r}}_getOverlayPoint(e,t,n){let o;n.overlayX==`center`?o=-t.width/2:n.overlayX===`start`?o=this._isRtl()?-t.width:0:o=this._isRtl()?0:-t.width;let r;return n.overlayY==`center`?r=-t.height/2:r=n.overlayY==`top`?0:-t.height,{x:e.x+o,y:e.y+r}}_getOverlayFit(e,t,n,o){let r=uo(t),{x:a,y:c}=e,l=this._getOffset(o,`x`),d=this._getOffset(o,`y`);l&&(a+=l),d&&(c+=d);let u=0-a,p=a+r.width-n.width,D=0-c,A=c+r.height-n.height,k=this._subtractOverflows(r.width,u,p),R=this._subtractOverflows(r.height,D,A),V=k*R;return{visibleArea:V,isCompletelyWithinViewport:r.width*r.height===V,fitsInViewportVertically:R===r.height,fitsInViewportHorizontally:k==r.width}}_canFitWithFlexibleDimensions(e,t,n){if(this._hasFlexibleDimensions){let o=n.bottom-t.y,r=n.right-t.x,a=lo(this._overlayRef.getConfig().minHeight),c=lo(this._overlayRef.getConfig().minWidth),l=e.fitsInViewportVertically||a!=null&&a<=o,d=e.fitsInViewportHorizontally||c!=null&&c<=r;return l&&d}return!1}_pushOverlayOnScreen(e,t,n){if(this._previousPushAmount&&this._positionLocked)return{x:e.x+this._previousPushAmount.x,y:e.y+this._previousPushAmount.y};let o=uo(t),r=this._viewportRect,a=Math.max(e.x+o.width-r.width,0),c=Math.max(e.y+o.height-r.height,0),l=Math.max(r.top-n.top-e.y,0),d=Math.max(r.left-n.left-e.x,0),u=0,p=0;return o.width<=r.width?u=d||-a:u=e.x<this._getViewportMarginStart()?r.left-n.left-e.x:0,o.height<=r.height?p=l||-c:p=e.y<this._getViewportMarginTop()?r.top-n.top-e.y:0,this._previousPushAmount={x:u,y:p},{x:e.x+u,y:e.y+p}}_applyPosition(e,t){if(this._setTransformOrigin(e),this._setOverlayElementStyles(t,e),this._setBoundingBoxStyles(t,e),e.panelClass&&this._addPanelClasses(e.panelClass),this._positionChanges.observers.length){let n=this._getScrollVisibility();if(e!==this._lastPosition||!this._lastScrollVisibility||!Ar(this._lastScrollVisibility,n)){let o=new Oe(e,n);this._positionChanges.next(o)}this._lastScrollVisibility=n}this._lastPosition=e,this._isInitialRender=!1}_setTransformOrigin(e){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),n,o=e.overlayY;e.overlayX===`center`?n=`center`:this._isRtl()?n=e.overlayX===`start`?`right`:`left`:n=e.overlayX===`start`?`left`:`right`;for(let r=0;r<t.length;r++)t[r].style.transformOrigin=`${n} ${o}`}_calculateBoundingBoxRect(e,t){let n=this._viewportRect,o=this._isRtl(),r,a,c;if(t.overlayY===`top`)a=e.y,r=n.height-a+this._getViewportMarginBottom();else if(t.overlayY===`bottom`)c=n.height-e.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),r=n.height-c+this._getViewportMarginTop();else{let A=Math.min(n.bottom-e.y+n.top,e.y),k=this._lastBoundingBoxSize.height;r=A*2,a=e.y-A,r>k&&!this._isInitialRender&&!this._growAfterOpen&&(a=e.y-k/2)}let l=t.overlayX===`start`&&!o||t.overlayX===`end`&&o,d=t.overlayX===`end`&&!o||t.overlayX===`start`&&o,u,p,D;if(d)D=n.width-e.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),u=e.x-this._getViewportMarginStart();else if(l)p=e.x,u=n.right-e.x-this._getViewportMarginEnd();else{let A=Math.min(n.right-e.x+n.left,e.x),k=this._lastBoundingBoxSize.width;u=A*2,p=e.x-A,u>k&&!this._isInitialRender&&!this._growAfterOpen&&(p=e.x-k/2)}return{top:a,left:p,bottom:c,right:D,width:u,height:r}}_setBoundingBoxStyles(e,t){let n=this._calculateBoundingBoxRect(e,t);!this._isInitialRender&&!this._growAfterOpen&&(n.height=Math.min(n.height,this._lastBoundingBoxSize.height),n.width=Math.min(n.width,this._lastBoundingBoxSize.width));let o={};if(this._hasExactPosition())o.top=o.left=`0`,o.bottom=o.right=`auto`,o.maxHeight=o.maxWidth=``,o.width=o.height=`100%`;else{let r=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;o.width=C(n.width),o.height=C(n.height),o.top=C(n.top)||`auto`,o.bottom=C(n.bottom)||`auto`,o.left=C(n.left)||`auto`,o.right=C(n.right)||`auto`,t.overlayX===`center`?o.alignItems=`center`:o.alignItems=t.overlayX===`end`?`flex-end`:`flex-start`,t.overlayY===`center`?o.justifyContent=`center`:o.justifyContent=t.overlayY===`bottom`?`flex-end`:`flex-start`,r&&(o.maxHeight=C(r)),a&&(o.maxWidth=C(a))}this._lastBoundingBoxSize=n,pt(this._boundingBox.style,o)}_resetBoundingBoxStyles(){pt(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){pt(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(e,t){let n={},o=this._hasExactPosition(),r=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(o){let u=this._viewportRuler.getViewportScrollPosition();pt(n,this._getExactOverlayY(t,e,u)),pt(n,this._getExactOverlayX(t,e,u))}else n.position=`static`;let c=``,l=this._getOffset(t,`x`),d=this._getOffset(t,`y`);l&&(c+=`translateX(${l}px) `),d&&(c+=`translateY(${d}px)`),n.transform=c.trim(),a.maxHeight&&(o?n.maxHeight=C(a.maxHeight):r&&(n.maxHeight=``)),a.maxWidth&&(o?n.maxWidth=C(a.maxWidth):r&&(n.maxWidth=``)),pt(this._pane.style,n)}_getExactOverlayY(e,t,n){let o={top:``,bottom:``},r=this._getOverlayPoint(t,this._overlayRect,e);if(this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n)),e.overlayY===`bottom`)o.bottom=`${this._document.documentElement.clientHeight-(r.y+this._overlayRect.height)}px`;else o.top=C(r.y);return o}_getExactOverlayX(e,t,n){let o={left:``,right:``},r=this._getOverlayPoint(t,this._overlayRect,e);this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n));let a;if(this._isRtl()?a=e.overlayX===`end`?`left`:`right`:a=e.overlayX===`end`?`right`:`left`,a===`right`)o.right=`${this._document.documentElement.clientWidth-(r.x+this._overlayRect.width)}px`;else o.left=C(r.x);return o}_getScrollVisibility(){let e=this._getOriginRect(),t=this._pane.getBoundingClientRect(),n=this._scrollables.map(o=>o.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:ao(e,n),isOriginOutsideView:Tn(e,n),isOverlayClipped:ao(t,n),isOverlayOutsideView:Tn(t,n)}}_subtractOverflows(e,...t){return t.reduce((n,o)=>n-Math.max(o,0),e)}_getNarrowedViewportRect(){let e=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,n=this._viewportRuler.getViewportScrollPosition();return{top:n.top+this._getViewportMarginTop(),left:n.left+this._getViewportMarginStart(),right:n.left+e-this._getViewportMarginEnd(),bottom:n.top+t-this._getViewportMarginBottom(),width:e-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(e,t){return t===`x`?e.offsetX==null?this._offsetX:e.offsetX:e.offsetY==null?this._offsetY:e.offsetY}_validatePositions(){}_addPanelClasses(e){this._pane&&dt(e).forEach(t=>{t!==``&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(e=>{this._pane.classList.remove(e)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let e=this._origin;if(e instanceof Tr$1)return e.nativeElement.getBoundingClientRect();if(e instanceof Element)return e.getBoundingClientRect();let t=e.width||0,n=e.height||0;return{top:e.y,bottom:e.y+n,left:e.x,right:e.x+t,height:n,width:t}}_getContainerRect(){let e=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,t=this._overlayContainer.getContainerElement();e&&(t.style.display=`block`);let n=t.getBoundingClientRect();return e&&(t.style.display=``),n}};function pt(i,e){for(let t in e)e.hasOwnProperty(t)&&(i[t]=e[t]);return i}function lo(i){if(typeof i!=`number`&&i!=null){let[e,t]=i.split(Dr);return!t||t===`px`?parseFloat(e):null}return i||null}function uo(i){return{top:Math.floor(i.top),right:Math.floor(i.right),bottom:Math.floor(i.bottom),left:Math.floor(i.left),width:Math.floor(i.width),height:Math.floor(i.height)}}function Ar(i,e){return i===e?!0:i.isOriginClipped===e.isOriginClipped&&i.isOriginOutsideView===e.isOriginOutsideView&&i.isOverlayClipped===e.isOverlayClipped&&i.isOverlayOutsideView===e.isOverlayOutsideView}var mo=`cdk-global-overlay-wrapper`;function Be(i){return new Le}var Le=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(e){let t=e.getConfig();this._overlayRef=e,this._width&&!t.width&&e.updateSize({width:this._width}),this._height&&!t.height&&e.updateSize({height:this._height}),e.hostElement.classList.add(mo),this._isDisposed=!1}top(e=``){return this._bottomOffset=``,this._topOffset=e,this._alignItems=`flex-start`,this}left(e=``){return this._xOffset=e,this._xPosition=`left`,this}bottom(e=``){return this._topOffset=``,this._bottomOffset=e,this._alignItems=`flex-end`,this}right(e=``){return this._xOffset=e,this._xPosition=`right`,this}start(e=``){return this._xOffset=e,this._xPosition=`start`,this}end(e=``){return this._xOffset=e,this._xPosition=`end`,this}width(e=``){return this._overlayRef?this._overlayRef.updateSize({width:e}):this._width=e,this}height(e=``){return this._overlayRef?this._overlayRef.updateSize({height:e}):this._height=e,this}centerHorizontally(e=``){return this.left(e),this._xPosition=`center`,this}centerVertically(e=``){return this.top(e),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:o,height:r,maxWidth:a,maxHeight:c}=this._overlayRef.getConfig(),l=(o===`100%`||o===`100vw`)&&(!a||a===`100%`||a===`100vw`),d=(r===`100%`||r===`100vh`)&&(!c||c===`100%`||c===`100vh`),u=this._xPosition,p=this._xOffset,D=this._overlayRef.getConfig().direction===`rtl`,A=``,k=``,R=``;l?R=`flex-start`:u===`center`?(R=`center`,D?k=p:A=p):D?u===`left`||u===`end`?(R=`flex-end`,A=p):(u===`right`||u===`start`)&&(R=`flex-start`,k=p):u===`left`||u===`start`?(R=`flex-start`,A=p):(u===`right`||u===`end`)&&(R=`flex-end`,k=p),e.position=this._cssPosition,e.marginLeft=l?`0`:A,e.marginTop=d?`0`:this._topOffset,e.marginBottom=this._bottomOffset,e.marginRight=l?`0`:k,t.justifyContent=R,t.alignItems=d?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,n=t.style;t.classList.remove(mo),n.justifyContent=n.alignItems=e.marginTop=e.marginBottom=e.marginLeft=e.marginRight=e.position=``,this._overlayRef=null,this._isDisposed=!0}};var So=(()=>{class i{_injector=b(ye$1);global(){return Be()}flexibleConnectedTo(t){return Fn(this._injector,t)}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Ln=new S(`OVERLAY_DEFAULT_CONFIG`);function ee(i,e){i.get(B).load(_o);let t=i.get(yo),n=i.get(sr$1),o=i.get(mt),r=i.get(Mi$1),a=i.get(Mt),c=i.get(_a,null,{optional:!0})||i.get(yr).createRenderer(null,null),l=new ft(e),d=i.get(Ln,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!n.body||!(`showPopover`in n.body)?l.usePopover=!1:l.usePopover=e?.usePopover??d;let u=n.createElement(`div`),p=n.createElement(`div`);u.id=o.getId(`cdk-overlay-`),u.classList.add(`cdk-overlay-pane`),p.appendChild(u),l.usePopover&&(p.setAttribute(`popover`,`manual`),p.classList.add(`cdk-overlay-popover`));let D=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Pn(D)?D.after(p):D?.type===`parent`?D.element.appendChild(p):t.getContainerElement().appendChild(p),new Pe(new Ae(u,r,i),p,u,l,i.get(xe$1),i.get(go),n,i.get(_e$2),i.get(vo),e?.disableAnimations??i.get(Hg,null,{optional:!0})===`NoopAnimations`,i.get(le),c)}var wo=(()=>{class i{scrollStrategies=b(fo);_positionBuilder=b(So);_injector=b(ye$1);create(t){return ee(this._injector,t)}position(){return this._positionBuilder}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Tr=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var Mr=new S(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=b(ye$1);return()=>On(i)}});var In=(()=>{class i{elementRef=b(Tr$1);static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return i})();var Eo=new S(`cdk-connected-overlay-default-config`);var Ir=(()=>{class i{_dir=b(Mt,{optional:!0});_injector=b(ye$1);_overlayRef;_templatePortal;_backdropSubscription=z$1.EMPTY;_attachSubscription=z$1.EMPTY;_detachSubscription=z$1.EMPTY;_positionSubscription=z$1.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=b(Mr);_ngZone=b(xe$1);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!=`string`&&this._assignConfig(t)}backdropClick=new Be$1;positionChange=new Be$1;attach=new Be$1;detach=new Be$1;overlayKeydown=new Be$1;overlayOutsideClick=new Be$1;constructor(){let t=b(mr$1),n=b(_i$1),o=b(Eo,{optional:!0}),r=b(Ln,{optional:!0});this.usePopover=r?.usePopover===!1?null:`global`,this._templatePortal=new nt(t,n),this.scrollStrategy=this._scrollStrategyFactory(),o&&this._assignConfig(o)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=Tr);let t=this._overlayRef=ee(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(n=>{this.overlayKeydown.next(n),n.keyCode===27&&!this.disableClose&&!xe(n)&&(n.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(n=>{let o=this._getOriginElement(),r=F(n);(!o||o!==r&&!o.contains(r))&&this.overlayOutsideClick.next(n)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),n=new ft({direction:this._dir||`ltr`,positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(n.height=this.height),(this.minWidth||this.minWidth===0)&&(n.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(n.minHeight=this.minHeight),this.backdropClass&&(n.backdropClass=this.backdropClass),this.panelClass&&(n.panelClass=this.panelClass),n}_updatePositionStrategy(t){let n=this.positions.map(o=>({originX:o.originX,originY:o.originY,overlayX:o.overlayX,overlayY:o.overlayY,offsetX:o.offsetX||this.offsetX,offsetY:o.offsetY||this.offsetY,panelClass:o.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(n).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let t=Fn(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof In?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof In?this.origin.elementRef.nativeElement:this.origin instanceof Tr$1?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(n=>this.backdropClick.emit(n)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Zh(()=>this.positionChange.observers.length>0)).subscribe(n=>{this._ngZone.run(()=>this.positionChange.emit(n)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,zP],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,zP],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,zP],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,zP],push:[2,`cdkConnectedOverlayPush`,`push`,zP],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,zP],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,zP],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[om]})}return i})();var xo=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=HI({type:i});static ɵinj=Sl({providers:[wo],imports:[Q,An,Cn,Cn]})}return i})();function Or(i,e){if(i&1){let t=DE();pi(0,`div`,1)(1,`button`,2),Ep(`click`,function(){tu(t);return nu(SE().action())}),iD(2),Cc()()}if(i&2){let t=SE();av(2),Sc(` `,t.data.action,` `)}}var Pr=[`label`];function Fr(i,e){}var Lr=Math.pow(2,31)-1;var ne=class{_overlayRef;instance;containerInstance;_afterDismissed=new K;_afterOpened=new K;_onAction=new K;_durationTimeoutId;_dismissedByAction=!1;constructor(e,t){this._overlayRef=t,this.containerInstance=e,e._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(e){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(e,Lr))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var No=new S(`MatSnackBarData`);var Ft=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var Br=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return i})();var jr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return i})();var Ur=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=UI({type:i,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return i})();var zr=(()=>{class i{snackBarRef=b(ne);data=b(No);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(n,o){n&1&&(pi(0,`div`,0),iD(1),Cc(),uE(2,Or,3,1,`div`,1)),n&2&&(av(),Sc(` `,o.data.message,`
`),av(),dE(o.hasAction?2:-1))},dependencies:[oo,Br,jr,Ur],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})}return i})();var Bn=`_mat-snack-bar-enter`;var jn=`_mat-snack-bar-exit`;var Vr=(()=>{class i extends Pt{_ngZone=b(xe$1);_elementRef=b(Tr$1);_changeDetectorRef=b(qP);_platform=b(w);_animationsDisabled=q();snackBarConfig=b(Ft);_document=b(sr$1);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=b(ye$1);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new K;_onExit=new K;_onEnter=new K;_animationState=`void`;_live;_label;_role;_liveElementId=b(mt).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===jn?this._completeExit():t===Bn&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Py(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Bn)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Bn)},200)))}exit(){return this._destroyed?Ih(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Py(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(jn)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(jn),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(a=>t.classList.add(a)):t.classList.add(n)),this._exposeToModals();let o=this._label.nativeElement,r=`mdc-snackbar__label`;o.classList.toggle(r,!o.querySelector(`.${r}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute(`aria-owns`);this._trackedModals.add(r),a?a.indexOf(t)===-1&&r.setAttribute(`aria-owns`,a+` `+t):r.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let o=n.replace(this._liveElementId,``).trim();o.length>0?t.setAttribute(`aria-owns`,o):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),o=t.querySelector(`[aria-live]`);if(n&&o){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(r=document.activeElement),n.removeAttribute(`aria-hidden`),o.appendChild(n),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||i)};static ɵcmp=jI({type:i,selectors:[[`mat-snack-bar-container`]],viewQuery:function(n,o){if(n&1&&Tp(Dn,7)(Pr,7),n&2){let r;kE(r=LE())&&(o._portalOutlet=r.first),kE(r=LE())&&(o._label=r.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(n,o){n&1&&Ep(`animationend`,function(a){return o.onAnimationEnd(a.animationName)})(`animationcancel`,function(a){return o.onAnimationEnd(a.animationName)}),n&2&&Sp(`mat-snack-bar-container-enter`,o._animationState===`visible`)(`mat-snack-bar-container-exit`,o._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!o._animationsDisabled)},features:[op],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(n,o){n&1&&(pi(0,`div`,1)(1,`div`,2,0)(3,`div`,3),sp(4,Fr,0,0,`ng-template`,4),Cc(),hp(5,`div`),Cc()()),n&2&&(av(5),fp(`aria-live`,o._live)(`role`,o._role)(`id`,o._liveElementId))},dependencies:[Dn],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})}return i})();var Hr=new S(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new Ft});var je=(()=>{class i{_live=b(pn);_injector=b(ye$1);_breakpointObserver=b(Wt);_parentSnackBar=b(i,{optional:!0,skipSelf:!0});_defaultConfig=b(Hr);_animationsDisabled=q();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=zr;snackBarContainerComponent=Vr;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,o){let r$2=r(r({},this._defaultConfig),o);return r$2.data={message:t,action:n},r$2.announcementMessage===t&&(r$2.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r$2)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let o=n&&n.viewContainerRef&&n.viewContainerRef.injector,r=ye$1.create({parent:o||this._injector,providers:[{provide:Ft,useValue:n}]}),a=new Ot(this.snackBarContainerComponent,n.viewContainerRef,r),c=t.attach(a);return c.instance.snackBarConfig=n,c.instance}_attach(t,n){let o=r(r(r({},new Ft),this._defaultConfig),n),r$3=this._createOverlay(o),a=this._attachSnackBarContainer(r$3,o),c=new ne(a,r$3);if(t instanceof mr$1){let l=new nt(t,null,{$implicit:o.data,snackBarRef:c});c.instance=a.attachTemplatePortal(l)}else{let d=new Ot(t,void 0,this._createInjector(o,c));c.instance=a.attachComponentPortal(d).instance}return this._breakpointObserver.observe(yi.HandsetPortrait).pipe(Qh(r$3.detachments())).subscribe(l=>{r$3.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),o.announcementMessage&&a._onAnnounce.subscribe(()=>{this._live.announce(o.announcementMessage,o.politeness)}),this._animateSnackBar(c,o),this._openedSnackBarRef=c,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new ft;n.direction=t.direction;let o=Be(this._injector),r=t.direction===`rtl`,a=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!r||t.horizontalPosition===`end`&&r,c=!a&&t.horizontalPosition!==`center`;return a?o.left(`0`):c?o.right(`0`):o.centerHorizontally(),t.verticalPosition===`top`?o.top(`0`):o.bottom(`0`),n.positionStrategy=o,n.disableAnimations=this._animationsDisabled,ee(this._injector,n)}_createInjector(t,n){let o=t&&t.viewContainerRef&&t.viewContainerRef.injector;return ye$1.create({parent:o||this._injector,providers:[{provide:ne,useValue:n},{provide:No,useValue:t.data}]})}static ɵfac=function(n){return new(n||i)};static ɵprov=wr$1({token:i,factory:i.ɵfac})}return i})();var Un=(c=>(c.SUPER_ADMIN=`SUPER_ADMIN`,c.FLEET_MANAGER=`FLEET_MANAGER`,c.MECHANIC=`MECHANIC`,c.FINANCE=`FINANCE`,c.DRIVER=`DRIVER`,c.MANAGEMENT=`MANAGEMENT`,c.VIEWER=`VIEWER`,c))(Un||{});var zn={production:!0,apiUrl:`/fleetview/api`,apiUrlNative:`https://www.upstack.co.ke/fleetview/api`};var Vn=`fleetview.token`;var ie=class extends Error{constructor(t,n){super(n);this.status=t}status};var Lt=class i{base=(U.isNativePlatform()?zn.apiUrlNative:zn.apiUrl).replace(/\/$/,``);onUnauthorized=null;get token(){try{return localStorage.getItem(Vn)}catch{return null}}set token(e){try{e?localStorage.setItem(Vn,e):localStorage.removeItem(Vn)}catch{}}get(e){return this.request(`GET`,e)}post(e,t){return this.request(`POST`,e,t)}put(e,t){return this.request(`PUT`,e,t)}delete(e){return this.request(`DELETE`,e)}async request(e,t,n){let o={Accept:`application/json`};n!==void 0&&(o[`Content-Type`]=`application/json`);let r=this.token;r&&(o.Authorization=`Bearer ${r}`);let a;try{a=await fetch(this.base+t,{method:e,headers:o,body:n===void 0?void 0:JSON.stringify(n)})}catch{throw new ie(0,`Cannot reach the FleetView server. Check your internet connection.`)}let c=await a.text(),l=null;if(c)try{l=JSON.parse(c)}catch{throw new ie(a.status,`The server sent an unexpected reply. Please try again.`)}if(!a.ok){let d=l?.error??`Request failed (${a.status}).`;throw a.status===401&&r&&t!==`/auth/login`&&this.onUnauthorized?.(),new ie(a.status,d)}return l}static ɵfac=function(t){return new(t||i)};static ɵprov=ve$1({token:i,factory:i.ɵfac,providedIn:`root`})};var Ro=[{id:`part-cat-1`,category:`ENGINE_OIL`,name:`Engine Oil (5W-30 Synthetic, 5L)`,brand:`Shell Helix`,partNumber:`SH-5W30-5L`,specification:`5W-30 Synthetic, 5L`,defaultUnitCost:5200},{id:`part-cat-2`,category:`ENGINE_OIL`,name:`Engine Oil (15W-40 Heavy Duty, 10L)`,brand:`Shell Rimula`,partNumber:`SR-15W40-10L`,specification:`15W-40 Heavy Duty, 10L`,defaultUnitCost:9e3},{id:`part-cat-3`,category:`OIL_FILTER`,name:`Oil Filter (Passenger/Pickup)`,brand:`Toyota Genuine`,partNumber:`OF-90915-YZZD4`,specification:`Hilux 2.4/2.8L`,defaultUnitCost:1200},{id:`part-cat-4`,category:`OIL_FILTER`,name:`Oil Filter (Heavy Duty)`,brand:`Isuzu Genuine`,partNumber:`OF-8-98008305-0`,specification:`NPR Heavy Duty`,defaultUnitCost:1800},{id:`part-cat-5`,category:`AIR_FILTER`,name:`Air Filter (Passenger/Pickup)`,brand:`Toyota Genuine`,partNumber:`AF-17801-0L040`,specification:`Hilux 2.4/2.8L`,defaultUnitCost:1800},{id:`part-cat-6`,category:`AIR_FILTER`,name:`Air Filter (Heavy Duty)`,brand:`Isuzu Genuine`,partNumber:`AF-8-97365-762-0`,specification:`NPR Heavy Duty`,defaultUnitCost:2600},{id:`part-cat-7`,category:`FUEL_FILTER`,name:`Fuel Filter`,brand:`Isuzu Genuine`,partNumber:`FF-8-97319374-0`,specification:`NPR Diesel`,defaultUnitCost:2200},{id:`part-cat-8`,category:`SPARK_PLUGS`,name:`Spark Plug Set (4pc)`,brand:`NGK`,partNumber:`SP-BKR6E-11`,specification:`Standard petrol engine`,defaultUnitCost:3200},{id:`part-cat-9`,category:`COOLANT`,name:`Coolant (Long Life, 1L)`,brand:`Toyota Genuine`,partNumber:`CL-08889-80075`,specification:`Concentrate, 1L`,defaultUnitCost:1100},{id:`part-cat-10`,category:`BRAKE_PADS`,name:`Brake Pads (Front Set)`,brand:`Bosch`,partNumber:`BP-0986TB2779`,specification:`Front axle set`,defaultUnitCost:4200},{id:`part-cat-11`,category:`BRAKE_PADS`,name:`Brake Pads (Rear Set)`,brand:`Bosch`,partNumber:`BP-0986TB2891`,specification:`Rear axle set`,defaultUnitCost:5400},{id:`part-cat-12`,category:`BRAKE_DISCS`,name:`Brake Discs (Pair)`,brand:`Brembo`,partNumber:`BD-09.A755.11`,specification:`Front axle pair`,defaultUnitCost:8800},{id:`part-cat-13`,category:`BRAKE_FLUID`,name:`Brake Fluid (DOT 4, 1L)`,brand:`Castrol`,partNumber:`BF-DOT4-1L`,specification:`DOT 4, 1L`,defaultUnitCost:900},{id:`part-cat-14`,category:`TIMING_BELT`,name:`Timing Belt Kit`,brand:`Gates`,partNumber:`TB-K025667XS`,specification:`Includes tensioner + idler`,defaultUnitCost:8500},{id:`part-cat-15`,category:`TIMING_CHAIN`,name:`Timing Chain Kit`,brand:`INA`,partNumber:`TC-559004430`,specification:`Includes guides + tensioner`,defaultUnitCost:12500},{id:`part-cat-16`,category:`TRANSMISSION_FLUID`,name:`Transmission Fluid (ATF, 5L)`,brand:`Castrol`,partNumber:`TF-ATF-DX3-5L`,specification:`ATF DX III, 5L`,defaultUnitCost:3e3},{id:`part-cat-17`,category:`CLUTCH_PLATE`,name:`Clutch Plate`,brand:`Exedy`,partNumber:`CP-TYC-2044`,specification:`Diesel pickup/SUV`,defaultUnitCost:6200},{id:`part-cat-18`,category:`PRESSURE_PLATE`,name:`Pressure Plate`,brand:`Exedy`,partNumber:`PP-TYC-6044`,specification:`Diesel pickup/SUV`,defaultUnitCost:5e3},{id:`part-cat-19`,category:`RELEASE_BEARING`,name:`Release Bearing`,brand:`Exedy`,partNumber:`RB-TYC-6044`,specification:`Diesel pickup/SUV`,defaultUnitCost:3e3},{id:`part-cat-20`,category:`SHOCK_ABSORBERS`,name:`Shock Absorbers (Pair)`,brand:`KYB`,partNumber:`SA-334455`,specification:`Front axle pair`,defaultUnitCost:9600},{id:`part-cat-21`,category:`BATTERY`,name:`Battery (12V 75Ah)`,brand:`Exide`,partNumber:`BT-75D26L`,specification:`12V, 75Ah`,defaultUnitCost:12800},{id:`part-cat-22`,category:`ALTERNATOR`,name:`Alternator`,brand:`Denso`,partNumber:`AL-104210-3800`,specification:`12V 90A`,defaultUnitCost:15500},{id:`part-cat-23`,category:`STARTER_MOTOR`,name:`Starter Motor`,brand:`Denso`,partNumber:`SM-228000-6640`,specification:`12V`,defaultUnitCost:13200},{id:`part-cat-24`,category:`WIPERS`,name:`Wiper Blade Set`,brand:`Bosch`,partNumber:`WB-3397014115`,specification:`Front pair`,defaultUnitCost:1800},{id:`part-cat-25`,category:`WHEEL_BEARINGS`,name:`Wheel Bearing`,brand:`SKF`,partNumber:`WB-VKBA3454`,specification:`Front, single`,defaultUnitCost:3600},{id:`part-cat-26`,category:`BELTS`,name:`Serpentine Belt`,brand:`Gates`,partNumber:`BL-6PK1815`,specification:`Accessory drive belt`,defaultUnitCost:2400}];var Co=`2026-01-01T00:00:00.000Z`,Bt={createdAt:Co,updatedAt:Co,createdBy:`system`},{SUPER_ADMIN:Yr,FLEET_MANAGER:Hn,MECHANIC:Ue,FINANCE:ko,DRIVER:ze,MANAGEMENT:Do,VIEWER:Wr}=Un,Ve=[r({id:`course-1`,title:`Defensive Driving`,category:`DEFENSIVE_DRIVING`,description:`Hazard perception, safe following distance, night and wet-weather driving.`,durationHours:8,validityMonths:24,provider:`Kenya Driving Academy`,audience:[ze],active:!0},Bt),r({id:`course-2`,title:`Workshop Safety`,category:`SAFETY`,description:`Lifting, jacking, PPE and hazardous fluid handling in the workshop.`,durationHours:4,validityMonths:12,provider:`Internal`,audience:[Ue],active:!0},Bt),r({id:`course-3`,title:`Pre-Trip Vehicle Inspection`,category:`VEHICLE_CARE`,description:`Daily walk-around checks: tyres, fluids, lights, brakes and reporting defects.`,durationHours:2,validityMonths:12,provider:`Internal`,audience:[ze,Ue],active:!0},Bt),r({id:`course-4`,title:`First Aid & Accident Response`,category:`FIRST_AID`,description:`Scene safety, basic first aid and what to record after an accident.`,durationHours:6,validityMonths:36,provider:`Red Cross Kenya`,audience:[ze,Ue,Hn],active:!0},Bt),r({id:`course-5`,title:`Fleet Compliance Basics`,category:`COMPLIANCE`,description:`Insurance, speed governor and inspection requirements, and document renewal.`,durationHours:3,validityMonths:24,provider:`Internal`,audience:[Hn,ko,Do],active:!0},Bt),r({id:`course-6`,title:`FleetView System Onboarding`,category:`SYSTEM`,description:`How to use FleetView for your role. One-time; never expires.`,durationHours:1.5,provider:`Internal`,audience:[Yr,Hn,Ue,ko,ze,Do,Wr],active:!0},Bt)];var He=[{id:`tc-nmr-1`,vehicleModel:`NMR`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-nmr-2`,vehicleModel:`NMR`,brand:`Michelin`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:22800},{id:`tc-nmr-3`,vehicleModel:`NMR`,brand:`Triangle`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:13200},{id:`tc-nmr-4`,vehicleModel:`NMR`,brand:`Sailun`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-nmr-5`,vehicleModel:`NMR`,brand:`Windforce`,size:`650R16`,plyRating:`12PR`,defaultUnitCost:11800},{id:`tc-frr-1`,vehicleModel:`FRR`,brand:`Bridgestone`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:32500},{id:`tc-frr-2`,vehicleModel:`FRR`,brand:`Michelin`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:38900},{id:`tc-frr-3`,vehicleModel:`FRR`,brand:`Aeolus`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:21200},{id:`tc-frr-4`,vehicleModel:`FRR`,brand:`Triangle`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:19800},{id:`tc-frr-5`,vehicleModel:`FRR`,brand:`GT Radial`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:27600},{id:`tc-nqr-1`,vehicleModel:`NQR`,brand:`Bridgestone`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:24500},{id:`tc-nqr-2`,vehicleModel:`NQR`,brand:`Yokohama`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:26800},{id:`tc-nqr-3`,vehicleModel:`NQR`,brand:`Triangle`,size:`7.50R16`,plyRating:`14PR`,defaultUnitCost:17200},{id:`tc-nqr-4`,vehicleModel:`NQR`,brand:`Windforce`,size:`7.50R16`,plyRating:`14PR`,defaultUnitCost:15600},{id:`tc-nqr-5`,vehicleModel:`NQR`,brand:`Sailun`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:18400},{id:`tc-probox-1`,vehicleModel:`Probox`,brand:`Bridgestone`,size:`175/70R14`,defaultUnitCost:7200},{id:`tc-probox-2`,vehicleModel:`Probox`,brand:`Dunlop`,size:`175/70R14`,defaultUnitCost:6800},{id:`tc-probox-3`,vehicleModel:`Probox`,brand:`Yokohama`,size:`175/65R14`,defaultUnitCost:8100},{id:`tc-probox-4`,vehicleModel:`Probox`,brand:`Maxxis`,size:`165R13`,defaultUnitCost:5400},{id:`tc-probox-5`,vehicleModel:`Probox`,brand:`Duraturn`,size:`175/70R14`,defaultUnitCost:5900},{id:`tc-hd65-1`,vehicleModel:`HD65`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-hd65-2`,vehicleModel:`HD65`,brand:`Hankook`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:21600},{id:`tc-hd65-3`,vehicleModel:`HD65`,brand:`Triangle`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:14800},{id:`tc-hd65-4`,vehicleModel:`HD65`,brand:`Aeolus`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:13600},{id:`tc-hd65-5`,vehicleModel:`HD65`,brand:`Sailun`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-mighty-1`,vehicleModel:`Mighty`,brand:`Bridgestone`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:24500},{id:`tc-mighty-2`,vehicleModel:`Mighty`,brand:`Hankook`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:25800},{id:`tc-mighty-3`,vehicleModel:`Mighty`,brand:`GT Radial`,size:`825R16`,plyRating:`16PR`,defaultUnitCost:19200},{id:`tc-mighty-4`,vehicleModel:`Mighty`,brand:`Windforce`,size:`825R16`,plyRating:`16PR`,defaultUnitCost:16800},{id:`tc-mighty-5`,vehicleModel:`Mighty`,brand:`Triangle`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:19800},{id:`tc-bolero-1`,vehicleModel:`Bolero`,brand:`MRF`,size:`235/70R16`,defaultUnitCost:13500},{id:`tc-bolero-2`,vehicleModel:`Bolero`,brand:`Bridgestone`,size:`235/70R16`,defaultUnitCost:16800},{id:`tc-bolero-3`,vehicleModel:`Bolero`,brand:`Apollo`,size:`205R16`,defaultUnitCost:10200},{id:`tc-bolero-4`,vehicleModel:`Bolero`,brand:`Triangle`,size:`235/70R16`,defaultUnitCost:11400},{id:`tc-bolero-5`,vehicleModel:`Bolero`,brand:`Windforce`,size:`205R16`,defaultUnitCost:8600},{id:`tc-hilux-1`,vehicleModel:`Hilux`,brand:`Bridgestone`,size:`265/65R17`,defaultUnitCost:18500},{id:`tc-hilux-2`,vehicleModel:`Hilux`,brand:`Michelin`,size:`265/65R17`,defaultUnitCost:22400},{id:`tc-hilux-3`,vehicleModel:`Hilux`,brand:`Yokohama`,size:`265/65R17`,defaultUnitCost:19800},{id:`tc-hilux-4`,vehicleModel:`Hilux`,brand:`Triangle`,size:`265/65R17`,defaultUnitCost:12800},{id:`tc-npr-1`,vehicleModel:`NPR`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-npr-2`,vehicleModel:`NPR`,brand:`Sailun`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-npr-3`,vehicleModel:`NPR`,brand:`Triangle`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:14800},{id:`tc-lc-1`,vehicleModel:`Land Cruiser`,brand:`Bridgestone`,size:`265/65R17`,defaultUnitCost:18500},{id:`tc-lc-2`,vehicleModel:`Land Cruiser`,brand:`Michelin`,size:`285/65R17`,defaultUnitCost:27600},{id:`tc-lc-3`,vehicleModel:`Land Cruiser`,brand:`Goodyear`,size:`265/65R17`,defaultUnitCost:23400},{id:`tc-nv350-1`,vehicleModel:`NV350`,brand:`Bridgestone`,size:`195R14C`,defaultUnitCost:10800},{id:`tc-nv350-2`,vehicleModel:`NV350`,brand:`Dunlop`,size:`195R14C`,defaultUnitCost:9600},{id:`tc-nv350-3`,vehicleModel:`NV350`,brand:`Maxxis`,size:`195R15C`,defaultUnitCost:8900}];var Gr=4e3;var Kr=3e4;var Ye=class i{api=b(Lt);snackBar=b(je);loaded=jo$1(!1);pendingSaves=jo$1(0);revision=jo$1(0);lastSyncedAt=jo$1(null);online=jo$1(!0);syncCursor=null;syncTimer=null;syncing=!1;usersSubject=new An$1([]);vehiclesSubject=new An$1([]);departmentsSubject=new An$1([]);driversSubject=new An$1([]);mechanicsSubject=new An$1([]);garagesSubject=new An$1([]);notificationsSubject=new An$1([]);mileageRecordsSubject=new An$1([]);tripsSubject=new An$1([]);fuelTransactionsSubject=new An$1([]);serviceRecordsSubject=new An$1([]);repairsSubject=new An$1([]);tyresSubject=new An$1([]);insurancePoliciesSubject=new An$1([]);insuranceClaimsSubject=new An$1([]);expensesSubject=new An$1([]);documentsSubject=new An$1([]);tyreCatalogSubject=new An$1(He);speedGovernorsSubject=new An$1([]);trainingCoursesSubject=new An$1(Ve);trainingRecordsSubject=new An$1([]);approvalsSubject=new An$1([]);settingsSubject=new An$1([]);webhooksSubject=new An$1([]);webhookDeliveriesSubject=new An$1([]);subjects={vehicles:this.vehiclesSubject,departments:this.departmentsSubject,drivers:this.driversSubject,mechanics:this.mechanicsSubject,garages:this.garagesSubject,notifications:this.notificationsSubject,mileageRecords:this.mileageRecordsSubject,trips:this.tripsSubject,fuelTransactions:this.fuelTransactionsSubject,serviceRecords:this.serviceRecordsSubject,repairs:this.repairsSubject,tyres:this.tyresSubject,tyreCatalog:this.tyreCatalogSubject,insurancePolicies:this.insurancePoliciesSubject,insuranceClaims:this.insuranceClaimsSubject,speedGovernors:this.speedGovernorsSubject,expenses:this.expensesSubject,documents:this.documentsSubject,trainingCourses:this.trainingCoursesSubject,trainingRecords:this.trainingRecordsSubject,approvals:this.approvalsSubject,settings:this.settingsSubject,webhooks:this.webhooksSubject,webhookDeliveries:this.webhookDeliveriesSubject};users$=this.usersSubject.asObservable();vehicles$=this.vehiclesSubject.asObservable();departments$=this.departmentsSubject.asObservable();drivers$=this.driversSubject.asObservable();mechanics$=this.mechanicsSubject.asObservable();garages$=this.garagesSubject.asObservable();notifications$=this.notificationsSubject.asObservable();mileageRecords$=this.mileageRecordsSubject.asObservable();trips$=this.tripsSubject.asObservable();fuelTransactions$=this.fuelTransactionsSubject.asObservable();serviceRecords$=this.serviceRecordsSubject.asObservable();repairs$=this.repairsSubject.asObservable();tyres$=this.tyresSubject.asObservable();insurancePolicies$=this.insurancePoliciesSubject.asObservable();insuranceClaims$=this.insuranceClaimsSubject.asObservable();expenses$=this.expensesSubject.asObservable();documents$=this.documentsSubject.asObservable();approvals$=this.approvalsSubject.asObservable();constructor(){for(let t of[this.usersSubject,...Object.values(this.subjects)])t.subscribe(()=>this.revision.update(n=>n+1));let e=()=>{document.visibilityState===`visible`&&this.syncNow()};document.addEventListener(`visibilitychange`,e),window.addEventListener(`focus`,e),window.addEventListener(`online`,e),b(ue).onDestroy(()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`focus`,e),window.removeEventListener(`online`,e),this.stopSync()})}async load(){let e=await this.api.get(`/changes`).catch(()=>null),t=await this.api.get(`/data`);this.syncCursor=e?.cursor??null,this.usersSubject.next(t.users??[]);for(let n of Object.keys(this.subjects)){let o=t[n]??[];n===`tyreCatalog`?this.subjects[n].next([...He,...o]):n===`trainingCourses`?this.subjects[n].next($r(Ve,o)):this.subjects[n].next(o)}this.loaded.set(!0),this.scheduleSync()}async syncNow(){if(!(!this.loaded()||this.syncing||!this.syncCursor)){if(this.pendingSaves()>0)return this.scheduleSync();this.syncing=!0;try{let e=await this.api.get(`/changes?since=${encodeURIComponent(this.syncCursor)}`);this.applyChanges(e),this.syncCursor=e.cursor,this.online.set(!0),this.lastSyncedAt.set(new Date)}catch{this.online.set(!1)}finally{this.syncing=!1,this.scheduleSync()}}}applyChanges(e){for(let[t,n]of Object.entries(e.records??{})){let o=this.subjects[t];if(!o||!n?.length)continue;let r=new Map(n.map(d=>[d.id,d])),a=o.value.map(d=>r.get(d.id)??d),c=new Set(o.value.map(d=>d.id)),l=n.filter(d=>!c.has(d.id));n.every(d=>c.has(d.id)&&JSON.stringify(o.value.find(u=>u.id===d.id))===JSON.stringify(d))||o.next(t===`approvals`||t===`notifications`||t===`webhookDeliveries`?[...l,...a]:[...a,...l])}for(let[t,n]of Object.entries(e.deleted??{})){let o=this.subjects[t];if(!o||!n?.length)continue;let r=new Set(n);o.value.some(a=>r.has(a.id))&&o.next(o.value.filter(a=>!r.has(a.id)))}for(let t of e.users??[])this.upsertUser(t)}scheduleSync(){if(this.syncTimer&&clearTimeout(this.syncTimer),!this.loaded())return;let e=typeof document<`u`&&document.visibilityState===`hidden`?Kr:Gr;this.syncTimer=setTimeout(()=>{this.syncNow()},e)}stopSync(){this.syncTimer&&clearTimeout(this.syncTimer),this.syncTimer=null,this.syncCursor=null}clear(){this.stopSync(),this.usersSubject.next([]);for(let e of Object.keys(this.subjects))e===`tyreCatalog`?this.subjects[e].next(He):e===`trainingCourses`?this.subjects[e].next(Ve):this.subjects[e].next([]);this.loaded.set(!1)}get users(){return this.usersSubject.value}get vehicles(){return this.vehiclesSubject.value}get drivers(){return this.driversSubject.value}get mechanics(){return this.mechanicsSubject.value}get approvals(){return this.approvalsSubject.value}get trainingCourses(){return this.trainingCoursesSubject.value}get trainingRecords(){return this.trainingRecordsSubject.value}get garages(){return this.garagesSubject.value}get departments(){return this.departmentsSubject.value}get mileageRecords(){return this.mileageRecordsSubject.value}get trips(){return this.tripsSubject.value}get fuelTransactions(){return this.fuelTransactionsSubject.value}get serviceRecords(){return this.serviceRecordsSubject.value}get repairs(){return this.repairsSubject.value}get tyres(){return this.tyresSubject.value}get insurancePolicies(){return this.insurancePoliciesSubject.value}get insuranceClaims(){return this.insuranceClaimsSubject.value}get expenses(){return this.expensesSubject.value}get documents(){return this.documentsSubject.value}get partsCatalog(){return Ro}get tyreCatalog(){return this.tyreCatalogSubject.value}get speedGovernors(){return this.speedGovernorsSubject.value}get notifications(){return this.notificationsSubject.value}get approvalPolicy(){return this.settingsSubject.value.find(e=>e.id===`approvalPolicy`)}get webhooks(){return this.webhooksSubject.value}get webhookDeliveries(){return this.webhookDeliveriesSubject.value}findUserByEmail(e){return this.usersSubject.value.find(t=>t.email.toLowerCase()===e.toLowerCase())}findUserById(e){return this.usersSubject.value.find(t=>t.id===e)}addVehicle(e){this.create(`vehicles`,e)}updateVehicle(e){this.update(`vehicles`,e)}addRepair(e){this.create(`repairs`,e)}addFuelTransaction(e){this.create(`fuelTransactions`,e)}addMileageRecord(e){this.create(`mileageRecords`,e)}addTrip(e){this.create(`trips`,e)}addServiceRecord(e){this.create(`serviceRecords`,e)}addTyre(e){this.create(`tyres`,e)}addInsurancePolicy(e){this.create(`insurancePolicies`,e)}addExpense(e){this.create(`expenses`,e)}addSpeedGovernor(e){this.create(`speedGovernors`,e)}addMechanic(e){this.create(`mechanics`,e)}addDriver(e){this.create(`drivers`,e)}addGarage(e){this.create(`garages`,e)}addDocument(e){this.create(`documents`,e)}addTyreCatalogItem(e){this.create(`tyreCatalog`,e)}addTrainingCourse(e){this.create(`trainingCourses`,e)}addTrainingRecord(e){this.create(`trainingRecords`,e)}addApproval(e){this.create(`approvals`,e,!0)}list(e){return this.subjects[e].value}updateRecord(e,t){this.update(e,t)}addRecord(e,t,n=!1){this.create(e,t,n)}saveRecord(e,t){this.subjects[e].value.some(n=>n.id===t.id)?this.update(e,t):this.create(e,t)}async addRecordAndWait(e,t){let n=this.subjects[e];n.next([t,...n.value]),this.pendingSaves.update(o=>o+1);try{let o=await this.api.post(`/records/${e}`,t);return n.next(n.value.map(r=>r.id===t.id?o:r)),o}catch(o){return n.next(n.value.filter(r=>r.id!==t.id)),this.snackBar.open(`Not saved: ${o.message}`,`OK`,{duration:8e3}),null}finally{this.pendingSaves.update(o=>o-1)}}async updateRecordAndWait(e,t){let n=this.subjects[e],o=n.value.find(r=>r.id===t.id);n.next(n.value.map(r=>r.id===t.id?t:r)),this.pendingSaves.update(r=>r+1);try{let r=await this.api.put(`/records/${e}/${encodeURIComponent(t.id)}`,t);return n.next(n.value.map(a=>a.id===t.id?r:a)),r}catch(r){return o&&n.next(n.value.map(a=>a.id===t.id?o:a)),this.snackBar.open(`Not saved: ${r.message}`,`OK`,{duration:8e3}),null}finally{this.pendingSaves.update(r=>r-1)}}deleteRecord(e,t){let n=new Map,o=(r,a)=>{let c=this.subjects[r];n.has(r)||n.set(r,c.value),c.next(c.value.filter(l=>a(l)))};if(o(e,r=>r.id!==t),e===`vehicles`)for(let r of Object.keys(this.subjects))r!==`vehicles`&&r!==`notifications`&&o(r,a=>a.vehicleId!==t);return this.pendingSaves.update(r=>r+1),this.api.delete(`/records/${e}/${encodeURIComponent(t)}`).then(()=>!0).catch(r=>{for(let[a,c]of n)this.subjects[a].next(c);return this.snackBar.open(`Not deleted: ${r.message}`,`OK`,{duration:8e3}),!1}).finally(()=>this.pendingSaves.update(r=>r-1))}updateApproval(e){this.update(`approvals`,e)}markNotificationRead(e){let t=this.notificationsSubject.value.find(n=>n.id===e);t&&!t.read&&this.update(`notifications`,s(r({},t),{read:!0}))}markAllNotificationsRead(e){let t=this.notificationsSubject.value;this.notificationsSubject.next(t.map(n=>n.userId===e?s(r({},n),{read:!0}):n)),this.track(this.api.post(`/notifications/read-all`),()=>this.notificationsSubject.next(t))}upsertUser(e){let t=this.usersSubject.value,n=t.some(o=>o.id===e.id);this.usersSubject.next(n?t.map(o=>o.id===e.id?e:o):[...t,e])}create(e,t,n=!1){let o=this.subjects[e],r=o.value;o.next(n?[t,...r]:[...r,t]),this.track(this.api.post(`/records/${e}`,t),()=>o.next(o.value.filter(a=>a.id!==t.id)))}update(e,t){let n=this.subjects[e],o=n.value.find(r=>r.id===t.id);n.next(n.value.map(r=>r.id===t.id?t:r)),this.track(this.api.put(`/records/${e}/${encodeURIComponent(t.id)}`,t),()=>{o&&n.next(n.value.map(r=>r.id===t.id?o:r))})}track(e,t){this.pendingSaves.update(n=>n+1),e.catch(n=>{t(),this.snackBar.open(`Not saved: ${n.message}`,`OK`,{duration:8e3})}).finally(()=>this.pendingSaves.update(n=>n-1))}static ɵfac=function(t){return new(t||i)};static ɵprov=ve$1({token:i,factory:i.ɵfac,providedIn:`root`})};function $r(i,e){let t=new Set(e.map(n=>n.id));return[...i.filter(n=>!t.has(n.id)),...e]}var it={currency:`KES`,distanceUnit:`km`,volumeUnit:`L`,dateFormat:`DD/MM/YYYY`,timeZone:`Africa/Nairobi`};var Du=[{value:`km`,label:`Kilometres (km)`},{value:`mi`,label:`Miles (mi)`}];var Au=[{value:`L`,label:`Litres (L)`},{value:`galUS`,label:`US gallons (gal)`},{value:`galUK`,label:`UK gallons (gal)`}];var Tu=[{value:`DD/MM/YYYY`,example:`31/12/2026`},{value:`MM/DD/YYYY`,example:`12/31/2026`},{value:`YYYY-MM-DD`,example:`2026-12-31`},{value:`D MMM YYYY`,example:`31 Dec 2026`}];var Yn=`fleetview.locale`;function Zr(){try{let i=JSON.parse(localStorage.getItem(Yn)??`null`);if(i&&typeof i==`object`)return r(r({},it),i)}catch{}return it}var bt=jo$1(Zr());function Mo(i){let e=r(r({},it),i??{});bt.set(e);try{i?localStorage.setItem(Yn,JSON.stringify(e)):localStorage.removeItem(Yn)}catch{}}function Io(i,e=bt()){let t=e.volumeUnit!==`L`;switch(i){case`distance`:return e.distanceUnit;case`volume`:return t?`gal`:`L`;case`volumeName`:return t?`Gallons`:`Litres`;case`volumeOne`:return t?`Gallon`:`Litre`;case`efficiency`:return e.distanceUnit===`mi`&&t?`mpg`:`${e.distanceUnit}/${t?`gal`:`L`}`;case`currency`:return Gn(e.currency)}}function Gn(i){if(i===`KES`)return`KSh`;try{return new Intl.NumberFormat(`en`,{style:`currency`,currency:i,currencyDisplay:`narrowSymbol`}).formatToParts(0).find(t=>t.type===`currency`)?.value??i}catch{return i}}var Ao=new Map;function Xr(i){try{return new Intl.NumberFormat(`en`,{style:`currency`,currency:i}).resolvedOptions().maximumFractionDigits??2}catch{return 2}}function To(i,e=bt().currency){let t=i==null||Number.isNaN(i)?0:i,n=Ao.get(e);if(!n){let a=Xr(e);n=new Intl.NumberFormat(`en`,{minimumFractionDigits:a,maximumFractionDigits:a}),Ao.set(e,n)}let o=Gn(e),r=/[A-Za-z]$/.test(o)?` `:``;return`${t<0?`-`:``}${o}${r}${n.format(Math.abs(t))}`}function Mu(i,e=bt().currency){let t=Gn(e);return[...t].every(o=>o.charCodeAt(0)<=255||o===`€`)?To(i,e):To(i,e).replace(t,`${e} `)}function Iu(i,e=0){return`${Oo(i,e)} ${Io(`distance`)}`}function Ou(i,e=1){return`${Oo(i,e)} ${Io(`volume`)}`}function Oo(i,e=0){return(i==null||Number.isNaN(i)?0:i).toLocaleString(`en`,{minimumFractionDigits:e,maximumFractionDigits:e})}var qr=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function Pu(i,e=bt()){if(!i)return``;let t=i;i.length>10&&!Number.isNaN(Date.parse(i))&&(t=Kn(new Date(i),e.timeZone));let n=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!n)return i;let[,o,r,a]=n;switch(e.dateFormat){case`MM/DD/YYYY`:return`${r}/${a}/${o}`;case`YYYY-MM-DD`:return t;case`D MMM YYYY`:return`${Number(a)} ${qr[Number(r)-1]} ${o}`;default:return`${a}/${r}/${o}`}}function Kn(i,e){try{return new Intl.DateTimeFormat(`en-CA`,{timeZone:e,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(i)}catch{let t=n=>String(n).padStart(2,`0`);return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}}var Wn={KE:`KES`,UG:`UGX`,TZ:`TZS`,RW:`RWF`,BI:`BIF`,ET:`ETB`,SO:`SOS`,SS:`SSP`,SD:`SDG`,NG:`NGN`,GH:`GHS`,ZA:`ZAR`,ZM:`ZMW`,ZW:`USD`,MW:`MWK`,MZ:`MZN`,BW:`BWP`,NA:`NAD`,EG:`EGP`,MA:`MAD`,DZ:`DZD`,TN:`TND`,SN:`XOF`,CI:`XOF`,CM:`XAF`,CD:`CDF`,AO:`AOA`,US:`USD`,CA:`CAD`,MX:`MXN`,BR:`BRL`,AR:`ARS`,CL:`CLP`,CO:`COP`,PE:`PEN`,GB:`GBP`,IE:`EUR`,DE:`EUR`,FR:`EUR`,ES:`EUR`,IT:`EUR`,NL:`EUR`,BE:`EUR`,PT:`EUR`,AT:`EUR`,FI:`EUR`,GR:`EUR`,CH:`CHF`,SE:`SEK`,NO:`NOK`,DK:`DKK`,PL:`PLN`,CZ:`CZK`,TR:`TRY`,RU:`RUB`,UA:`UAH`,AE:`AED`,SA:`SAR`,QA:`QAR`,KW:`KWD`,IL:`ILS`,IN:`INR`,PK:`PKR`,BD:`BDT`,LK:`LKR`,NP:`NPR`,CN:`CNY`,HK:`HKD`,JP:`JPY`,KR:`KRW`,SG:`SGD`,MY:`MYR`,ID:`IDR`,TH:`THB`,VN:`VND`,PH:`PHP`,AU:`AUD`,NZ:`NZD`};var Qr=new Set([`US`,`GB`,`LR`,`MM`]);var Jr=new Set([`US`,`PH`]);var ta=new Set([`CN`,`JP`,`KR`,`TW`,`HU`,`LT`,`SE`,`CA`,`MN`,`IR`]);function Fu(){let i=it.timeZone,e=``;try{i=Intl.DateTimeFormat().resolvedOptions().timeZone||i;for(let t of navigator.languages??[navigator.language])if(e=new Intl.Locale(t).maximize().region??``,e)break}catch{}return!e||!Wn[e]?i===it.timeZone?it:s(r({},it),{timeZone:i}):{currency:Wn[e],distanceUnit:Qr.has(e)?`mi`:`km`,volumeUnit:e===`US`?`galUS`:`L`,dateFormat:Jr.has(e)?`MM/DD/YYYY`:ta.has(e)?`YYYY-MM-DD`:`DD/MM/YYYY`,timeZone:i}}function Lu(){let i=[`KES`,`UGX`,`TZS`,`RWF`,`NGN`,`GHS`,`ZAR`,`USD`,`EUR`,`GBP`,`AED`,`INR`],e=[];try{e=Intl.supportedValuesOf(`currency`)}catch{e=Object.values(Wn)}let t=(()=>{try{return new Intl.DisplayNames([`en`],{type:`currency`})}catch{return null}})();return[...i,...[...new Set(e)].filter(o=>!i.includes(o)).sort()].map(o=>({code:o,name:t?.of(o)??o}))}function Bu(){try{return Intl.supportedValuesOf(`timeZone`)}catch{return[it.timeZone,`UTC`]}}var Hu=[{name:`FleetView blue`,color:null},{name:`Forest green`,color:`#15803d`},{name:`Teal`,color:`#0f766e`},{name:`Maroon`,color:`#7b1e2e`},{name:`Red`,color:`#b91c1c`},{name:`Orange`,color:`#c2410c`},{name:`Gold`,color:`#b45309`},{name:`Purple`,color:`#6d28d9`},{name:`Pink`,color:`#be185d`},{name:`Charcoal`,color:`#334155`}];var $n=`fleetview.brandColor`;var We=class i{color=jo$1(null);constructor(){try{let e=localStorage.getItem($n);e&&/^#[0-9a-f]{6}$/i.test(e)&&this.apply(e)}catch{}}apply(e){let t=document.documentElement.style,n=e&&/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():null;this.color.set(n);try{n?localStorage.setItem($n,n):localStorage.removeItem($n)}catch{}let o=[`--company-primary`,`--company-primary-bright`,`--company-on-primary`,`--company-primary-on-dark`,`--company-primary-container`,`--company-primary-container-dark`,`--company-gradient`,`--company-gradient-soft`,`--company-glow`];if(!n){o.forEach(re=>t.removeProperty(re));return}let[r,a,c]=ea(n),l=gt(r,a,oe(c,22,48)),d=gt(r,a,oe(c+14,40,62)),u=gt(r,Math.min(a,85),oe(c+28,62,74)),p=gt(r,a,oe(c-10,14,36)),D=gt((r+28)%360,Math.min(a+5,90),oe(c+12,38,56)),[A,k,R]=Ge(l),[V,jt,vt]=Ge(d);t.setProperty(`--company-primary`,l),t.setProperty(`--company-primary-bright`,d),t.setProperty(`--company-on-primary`,na(l)>.45?`#0b1533`:`#ffffff`),t.setProperty(`--company-primary-on-dark`,u),t.setProperty(`--company-primary-container`,gt(r,Math.min(a,70),92)),t.setProperty(`--company-primary-container-dark`,gt(r,Math.min(a,60),22)),t.setProperty(`--company-gradient`,`linear-gradient(135deg, ${p} 0%, ${l} 45%, ${D} 100%)`),t.setProperty(`--company-gradient-soft`,`linear-gradient(135deg, rgba(${A}, ${k}, ${R}, 0.14) 0%, rgba(${V}, ${jt}, ${vt}, 0.14) 100%)`),t.setProperty(`--company-glow`,`0 0 0 1px rgba(${V}, ${jt}, ${vt}, 0.35), 0 8px 24px -6px rgba(${A}, ${k}, ${R}, 0.55)`)}static ɵfac=function(t){return new(t||i)};static ɵprov=ve$1({token:i,factory:i.ɵfac,providedIn:`root`})};function oe(i,e,t){return Math.max(e,Math.min(t,i))}function Ge(i){let e=parseInt(i.slice(1),16);return[e>>16&255,e>>8&255,e&255]}function ea(i){let[e,t,n]=Ge(i).map(d=>d/255),o=Math.max(e,t,n),r=Math.min(e,t,n),a=(o+r)/2,c=0,l=0;if(o!==r){let d=o-r;l=a>.5?d/(2-o-r):d/(o+r),c=o===e?(t-n)/d+(t<n?6:0):o===t?(n-e)/d+2:(e-t)/d+4,c*=60}return[c,l*100,a*100]}function gt(i,e,t){e/=100,t/=100;let n=a=>(a+i/30)%12,o=e*Math.min(t,1-t),r=a=>t-o*Math.max(-1,Math.min(n(a)-3,Math.min(9-n(a),1)));return`#`+[r(0),r(8),r(4)].map(a=>Math.round(a*255).toString(16).padStart(2,`0`)).join(``)}function na(i){let[e,t,n]=Ge(i).map(o=>{let r=o/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)});return .2126*e+.7152*t+.0722*n}function em(i,e){let t=e?.injector??b(ye$1),n=new On$1(1),o=Tu$1(()=>{let r;try{r=i()}catch(a){Kp(()=>n.error(a));return}Kp(()=>n.next(r))},{injector:t,manualCleanup:!0});return t.get(ue).onDestroy(()=>{o.destroy(),n.complete()}),n.asObservable()}function Zn(i,e){let n=!e?.manualCleanup?e?.injector?.get(ue)??b(ue):null,o=ia(e?.equal),r;e?.requireSync?r=jo$1({kind:0},{equal:o}):r=jo$1({kind:1,value:e?.initialValue},{equal:o});let a,c=i.subscribe({next:l=>r.set({kind:1,value:l}),error:l=>{r.set({kind:2,error:l}),a?.()},complete:()=>{a?.()}});if(e?.requireSync&&r().kind===0)throw new _(601,!1);return a=n?.onDestroy(c.unsubscribe.bind(c)),SD(()=>{let l=r();switch(l.kind){case 1:return l.value;case 2:throw l.error;case 0:throw new _(601,!1)}},{equal:e?.equal})}function ia(i=Object.is){return(e,t)=>e.kind===1&&t.kind===1&&i(e.value,t.value)}function oa(i){let e=t=>String(t).padStart(2,`0`);return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`}function Ke(){return Kn(new Date,bt().timeZone)}function rm(){return Ke().slice(0,8)+`01`}function am(i,e){let t=new Date(`${i}T00:00:00`);return t.setDate(t.getDate()+e),oa(t)}var Po=[{id:`STARTER`,name:`Starter`,priceMonthly:0,maxVehicles:5,maxUsers:3,features:[`Vehicles, fuel, service and repairs`,`Basic reports`,`Approvals`]},{id:`GROWTH`,name:`Growth`,priceMonthly:4900,maxVehicles:25,maxUsers:15,features:[`Everything in Starter`,`Webhooks`,`PDF report export`,`Training records`]},{id:`BUSINESS`,name:`Business`,priceMonthly:14900,maxVehicles:100,maxUsers:Infinity,features:[`Everything in Growth`,`Unlimited users`,`Priority support`]}];var Fo=class i{store=b(Ye);api=b(Lt);snackBar=b(je);router=b(Ce$1);brand=b(We);plans=Po;organization=jo$1({id:``,name:``,createdAt:``});subscription=jo$1({organizationId:``,planId:`STARTER`,status:`TRIALING`,cancelAtPeriodEnd:!1});suspended=jo$1(!1);requestedPlan=jo$1(null);vehicles=Zn(this.store.vehicles$,{initialValue:this.store.vehicles});users=Zn(this.store.users$,{initialValue:this.store.users});vehicleCount=SD(()=>this.vehicles().length);userCount=SD(()=>this.users().filter(e=>!e.platformAdmin).length);effectivePlan=SD(()=>{let e=this.subscription(),t=Ke(),n=e.status===`TRIALING`&&!!e.trialEndsAt&&e.trialEndsAt<t||e.cancelAtPeriodEnd&&!!e.currentPeriodEnd&&e.currentPeriodEnd<t||e.status===`ACTIVE`&&!!e.currentPeriodEnd&&e.currentPeriodEnd<t||e.status===`CANCELED`;return this.planById(n?`STARTER`:e.planId)});trialDaysLeft=SD(()=>{let e=this.subscription();if(e.status!==`TRIALING`||!e.trialEndsAt)return null;let t=new Date(`${e.trialEndsAt}T00:00:00`).getTime()-new Date(`${Ke()}T00:00:00`).getTime();return Math.max(0,Math.round(t/864e5))});canAddVehicle=SD(()=>!this.suspended()&&this.vehicleCount()<this.effectivePlan().maxVehicles);canAddUser=SD(()=>!this.suspended()&&this.userCount()<this.effectivePlan().maxUsers);applyCompany(e){this.organization.set(e.organization),this.brand.apply(e.organization.brandColor),Mo(e.organization.locale),this.subscription.set(s(r({},e.subscription),{trialEndsAt:e.subscription.trialEndsAt??void 0,currentPeriodEnd:e.subscription.currentPeriodEnd??void 0})),this.suspended.set(e.suspended),this.requestedPlan.set(e.requestedPlan)}requireCapacity(e){if(e===`vehicle`?this.canAddVehicle():this.canAddUser())return!0;let t=this.suspended()?`This company is suspended. Contact Upstack to add more.`:`Your ${this.effectivePlan().name} plan limit for ${e}s is reached.`;return this.snackBar.open(t,`Upgrade`,{duration:6e3}).onAction().subscribe(()=>this.router.navigateByUrl(`/billing`)),!1}planById(e){return this.plans.find(t=>t.id===e)??this.plans[0]}async requestPlan(e,t=``){let n=this.planById(e);if(this.vehicleCount()>n.maxVehicles)return{ok:!1,error:`You have ${this.vehicleCount()} vehicles; ${n.name} allows ${n.maxVehicles}.`};if(this.userCount()>n.maxUsers)return{ok:!1,error:`You have ${this.userCount()} users; ${n.name} allows ${n.maxUsers}.`};try{let o=await this.api.post(`/company/upgrade-request`,{planId:e,message:t});return this.applyCompany(o),{ok:!0}}catch(o){return{ok:!1,error:o.message}}}async setBrandColor(e){try{return this.applyCompany(await this.api.put(`/company`,{brandColor:e})),{ok:!0}}catch(t){return this.brand.apply(this.organization().brandColor),{ok:!1,error:t.message}}}async setLocale(e){try{return this.applyCompany(await this.api.put(`/company`,{locale:e})),{ok:!0}}catch(t){return{ok:!1,error:t.message}}}async renameCompany(e){try{return this.applyCompany(await this.api.put(`/company`,{name:e})),{ok:!0}}catch(t){return{ok:!1,error:t.message}}}static ɵfac=function(t){return new(t||i)};static ɵprov=ve$1({token:i,factory:i.ɵfac,providedIn:`root`})};export{Zn as $,Mo as A,wc as At,Pu as B,Ke as C,q as Ct,Lt as D,tr as Dt,Ln as E,sr as Et,Ot as F,To as G,Qt as H,Ou as I,Uo as J,Tu as K,Pe as L,Mu as M,xo as Mt,Nr as N,yi as Nt,Lu as O,ve as Ot,On as P,yo as Pt,Ye as Q,Po as R,Ji as S,pn as St,L as T,rs as Tt,Rn as U,Q as V,Se as W,Wl as X,We as Y,Wt as Z,In as _,mt as _t,Bu as a,ee as at,It as b,nt as bt,Du as c,fn as ct,Fi as d,hc as dt,am as et,Fn as f,ho as ft,Hu as g,jo as gt,Gt as h,je as ht,Be as i,dt as it,Mt as j,xe as jt,Mi as k,w as kt,F as l,ft as lt,Fu as m,ie as mt,Au as n,bn as nt,Cr as o,em as ot,Fo as p,ic as pt,Un as q,B as r,bt as rt,Dn as s,fe as st,An as t,be as tt,Fc as u,gr as ut,Io as v,no as vt,Kt as w,rm as wt,Iu as x,oo as xt,Ir as y,nr as yt,Pt as z};