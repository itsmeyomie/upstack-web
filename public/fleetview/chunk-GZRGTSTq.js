import{n as s,t as r}from"./chunk-C9yOwMO6.js";import{$n as q,A as G,Ar as xn$1,Bt as Yo$1,Cn as jI,Dt as Uh,Fn as li$1,Fr as zs,G as M,Gn as nu,H as Lg,Ht as Zt$1,It as Wh,K as ME,Kn as nv,Lt as Xg,Mn as ko$1,Mt as Ve,On as kg,Or as xh,Pr as zp,Q as OI,Qn as pp,R as Ir$1,Rn as mE,Sn as ip,Sr as wi$1,St as Tc,Tr as xE,Ut as _,V as LI,Vn as mp,Vt as Yt$1,Wn as nl,Wt as _E,X as Ne$1,Xt as b,Yn as or$1,Yt as ap,Zt as bh,_n as he$1,_t as SE,ar as sE,b as Dp,bn as hr$1,br as wc,c as BP,d as CE,f as Cc,fn as ge$1,g as Cp,gr as vm,gt as S,h as Cn$1,hn as gr$1,ht as Rn$1,i as AP,ir as ru,jr as xp,jt as VP,kn as kh,kr as xl,lt as Qt$1,m as Ci$1,mn as gp,mt as Rh,n as $h,nt as PP,o as Ay,on as eD,p as Ce$1,pn as gh,q as Mc,qt as ae,rt as Pg,tn as bu$1,tr as qh,w as Er$1,wn as jP,wr as wu,wt as UE,xn as iE,xt as TD,yr as wa,zn as me$1,zt as Y}from"./chunk-CW8jYFGx.js";import{r as U}from"./chunk-Dy6ybIhh.js";import{h as ss,n as Ce$2,o as Pc,u as _e$1}from"./chunk-DcVSTp7M.js";var tn;try{tn=typeof Intl<`u`&&Intl.v8BreakIterator}catch{tn=!1}var y=(()=>{class i{_platformId=b(kg);isBrowser=this._platformId?Pc(this._platformId):typeof document==`object`&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||tn)&&typeof CSS<`u`&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(`MSStream`in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function st(i){return Array.isArray(i)?i:[i]}var si=new Set;var ct;var ce=(()=>{class i{_platform=b(y);_nonce=b(Pg,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):xo}matchMedia(t){return(this._platform.WEBKIT||this._platform.BLINK)&&wo(t,this._nonce),this._matchMedia(t)}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function wo(i,e){if(!si.has(i))try{ct||(ct=document.createElement(`style`),e&&ct.setAttribute(`nonce`,e),ct.setAttribute(`type`,`text/css`),document.head.appendChild(ct)),ct.sheet&&(ct.sheet.insertRule(`@media ${i.replace(/[{}]/g,``)} {body{ }}`,0),si.add(i))}catch(t){console.error(t)}}function xo(i){return{matches:i===`all`||i===``,media:i,addListener:()=>{},removeListener:()=>{}}}var zt=(()=>{class i{_mediaMatcher=b(ce);_zone=b(Ne$1);_queries=new Map;_destroySubject=new Y;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(t){return ci(st(t)).some(o=>this._registerQuery(o).mql.matches)}observe(t){let r=bh(ci(st(t)).map(a=>this._registerQuery(a).observable));return r=Zt$1(r.pipe(Yt$1(1)),r.pipe($h(1),Rh(0))),r.pipe(Ce$1(a=>{let c={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:u})=>{c.matches=c.matches||l,c.breakpoints[u]=l}),c}))}_registerQuery(t){if(this._queries.has(t))return this._queries.get(t);let n=this._mediaMatcher.matchMedia(t),r={observable:new _(a=>{let c=l=>this._zone.run(()=>a.next(l));return n.addListener(c),()=>{n.removeListener(c)}}).pipe(nl(n),Ce$1(({matches:a})=>({query:t,matches:a})),Uh(this._destroySubject)),mql:n};return this._queries.set(t,r),r}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function ci(i){return i.map(e=>e.split(`,`)).reduce((e,t)=>e.concat(t)).map(e=>e.trim())}var li={XSmall:`(max-width: 599.98px)`,Small:`(min-width: 600px) and (max-width: 959.98px)`,Medium:`(min-width: 960px) and (max-width: 1279.98px)`,Large:`(min-width: 1280px) and (max-width: 1919.98px)`,XLarge:`(min-width: 1920px)`,Handset:`(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)`,Tablet:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,Web:`(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)`,HandsetPortrait:`(max-width: 599.98px) and (orientation: portrait)`,TabletPortrait:`(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)`,WebPortrait:`(min-width: 840px) and (orientation: portrait)`,HandsetLandscape:`(max-width: 959.98px) and (orientation: landscape)`,TabletLandscape:`(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)`,WebLandscape:`(min-width: 1280px) and (orientation: landscape)`};function Vt(i){return i.buttons===0||i.detail===0}function Ut(i){let e=i.touches&&i.touches[0]||i.changedTouches&&i.changedTouches[0];return!!e&&e.identifier===-1&&(e.radiusX==null||e.radiusX===1)&&(e.radiusY==null||e.radiusY===1)}var en;function di(){if(en==null){let i=typeof document<`u`?document.head:null;en=!!(i&&(i.createShadowRoot||i.attachShadow))}return en}function nn(i){if(di()){let e=i.getRootNode?i.getRootNode():null;if(typeof ShadowRoot<`u`&&ShadowRoot&&e instanceof ShadowRoot)return e}return null}function Eo(){let i=typeof document<`u`&&document?document.activeElement:null;for(;i&&i.shadowRoot;){let e=i.shadowRoot.activeElement;if(e===i)break;i=e}return i}function F(i){if(i.composedPath)try{return i.composedPath()[0]}catch{}return i.target}var Ht;function ui(){if(Ht==null&&typeof window<`u`)try{window.addEventListener(`test`,null,Object.defineProperty({},"passive",{get:()=>Ht=!0}))}finally{Ht=Ht||!1}return Ht}function xt(i){return ui()?i:!!i.capture}function le(i,e=0){return mi(i)?Number(i):arguments.length===2?e:0}function mi(i){return!isNaN(parseFloat(i))&&!isNaN(Number(i))}function L(i){return i instanceof Er$1?i.nativeElement:i}var hi=new S(`cdk-input-modality-detector-options`);var pi={ignoreKeys:[18,17,224,91,16]};var fi=650;var on={passive:!0,capture:!0};var bi=(()=>{class i{_platform=b(y);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new xn$1(null);_options;_lastTouchMs=0;_onKeydown=t=>{this._options?.ignoreKeys?.some(n=>n===t.keyCode)||(this._modality.next(`keyboard`),this._mostRecentTarget=F(t))};_onMousedown=t=>{Date.now()-this._lastTouchMs<fi||(this._modality.next(Vt(t)?`keyboard`:`mouse`),this._mostRecentTarget=F(t))};_onTouchstart=t=>{if(Ut(t)){this._modality.next(`keyboard`);return}this._lastTouchMs=Date.now(),this._modality.next(`touch`),this._mostRecentTarget=F(t)};constructor(){let t=b(Ne$1),n=b(or$1),o=b(hi,{optional:!0});if(this._options=r(r({},pi),o),this.modalityDetected=this._modality.pipe($h(1)),this.modalityChanged=this.modalityDetected.pipe(kh()),this._platform.isBrowser){let r=b(gr$1).createRenderer(null,null);this._listenerCleanups=t.runOutsideAngular(()=>[r.listen(n,`keydown`,this._onKeydown,on),r.listen(n,`mousedown`,this._onMousedown,on),r.listen(n,`touchstart`,this._onTouchstart,on)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(t=>t())}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Wt=(function(i){return i[i.IMMEDIATE=0]=`IMMEDIATE`,i[i.EVENTUAL=1]=`EVENTUAL`,i})(Wt||{});var gi=new S(`cdk-focus-monitor-default-options`);var de=xt({passive:!0,capture:!0});var ue=(()=>{class i{_ngZone=b(Ne$1);_platform=b(y);_inputModalityDetector=b(bi);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=b(or$1);_stopInputModalityDetector=new Y;constructor(){let t=b(gi,{optional:!0});this._detectionMode=t?.detectionMode||Wt.IMMEDIATE}_rootNodeFocusAndBlurListener=t=>{let n=F(t);for(let o=n;o;o=o.parentElement)t.type===`focus`?this._onFocus(t,o):this._onBlur(t,o)};monitor(t,n=!1){let o=L(t);if(!this._platform.isBrowser||o.nodeType!==1)return gh();let r=nn(o)||this._document,a=this._elementInfo.get(o);if(a)return n&&(a.checkChildren=!0),a.subject;let c={checkChildren:n,subject:new Y,rootNode:r};return this._elementInfo.set(o,c),this._registerGlobalListeners(c),c.subject}stopMonitoring(t){let n=L(t),o=this._elementInfo.get(n);o&&(o.subject.complete(),this._setClasses(n),this._elementInfo.delete(n),this._removeGlobalListeners(o))}focusVia(t,n,o){let r=L(t);r===this._document.activeElement?this._getClosestElementsInfo(r).forEach(([c,l])=>this._originChanged(c,n,l)):(this._setOrigin(n),typeof r.focus==`function`&&r.focus(o))}ngOnDestroy(){this._elementInfo.forEach((t,n)=>this.stopMonitoring(n))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(t){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(t)?`touch`:`program`:this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:t&&this._isLastInteractionFromInputLabel(t)?`mouse`:`program`}_shouldBeAttributedToTouch(t){return this._detectionMode===Wt.EVENTUAL||!!t?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(t,n){t.classList.toggle(`cdk-focused`,!!n),t.classList.toggle(`cdk-touch-focused`,n===`touch`),t.classList.toggle(`cdk-keyboard-focused`,n===`keyboard`),t.classList.toggle(`cdk-mouse-focused`,n===`mouse`),t.classList.toggle(`cdk-program-focused`,n===`program`)}_setOrigin(t,n=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=t,this._originFromTouchInteraction=t===`touch`&&n,this._detectionMode===Wt.IMMEDIATE){clearTimeout(this._originTimeoutId);let o=this._originFromTouchInteraction?fi:1;this._originTimeoutId=setTimeout(()=>this._origin=null,o)}})}_onFocus(t,n){let o=this._elementInfo.get(n),r=F(t);!o||!o.checkChildren&&n!==r||this._originChanged(n,this._getFocusOrigin(r),o)}_onBlur(t,n){let o=this._elementInfo.get(n);!o||o.checkChildren&&t.relatedTarget instanceof Node&&n.contains(t.relatedTarget)||(this._setClasses(n),this._emitOrigin(o,null))}_emitOrigin(t,n){t.subject.observers.length&&this._ngZone.run(()=>t.subject.next(n))}_registerGlobalListeners(t){if(!this._platform.isBrowser)return;let n=t.rootNode,o=this._rootNodeFocusListenerCount.get(n)||0;o||this._ngZone.runOutsideAngular(()=>{n.addEventListener(`focus`,this._rootNodeFocusAndBlurListener,de),n.addEventListener(`blur`,this._rootNodeFocusAndBlurListener,de)}),this._rootNodeFocusListenerCount.set(n,o+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener(`focus`,this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(Uh(this._stopInputModalityDetector)).subscribe(r=>{this._setOrigin(r,!0)}))}_removeGlobalListeners(t){let n=t.rootNode;if(this._rootNodeFocusListenerCount.has(n)){let o=this._rootNodeFocusListenerCount.get(n);o>1?this._rootNodeFocusListenerCount.set(n,o-1):(n.removeEventListener(`focus`,this._rootNodeFocusAndBlurListener,de),n.removeEventListener(`blur`,this._rootNodeFocusAndBlurListener,de),this._rootNodeFocusListenerCount.delete(n))}--this._monitoredElementCount||(this._getWindow().removeEventListener(`focus`,this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(t,n,o){this._setClasses(t,n),this._emitOrigin(o,n),this._lastFocusOrigin=n}_getClosestElementsInfo(t){let n=[];return this._elementInfo.forEach((o,r)=>{(r===t||o.checkChildren&&r.contains(t))&&n.push([r,o])}),n}_isLastInteractionFromInputLabel(t){let{_mostRecentTarget:n,mostRecentModality:o}=this._inputModalityDetector;if(o!==`mouse`||!n||n===t||t.nodeName!==`INPUT`&&t.nodeName!==`TEXTAREA`||t.disabled)return!1;let r=t.labels;if(r){for(let a=0;a<r.length;a++)if(r[a].contains(n))return!0}return!1}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Ro=(()=>{class i{_elementRef=b(Er$1);_focusMonitor=b(ue);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new Ve;get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let t=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(t,t.nodeType===1&&t.hasAttribute(`cdkMonitorSubtreeFocus`)).subscribe(n=>{this._focusOrigin=n,this.cdkFocusChange.emit(n)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdkMonitorElementFocus`,``],[``,`cdkMonitorSubtreeFocus`,``]],outputs:{cdkFocusChange:`cdkFocusChange`},exportAs:[`cdkMonitorFocus`]})}return i})();var me=new WeakMap;var B=(()=>{class i{_appRef;_injector=b(he$1);_environmentInjector=b(ae);load(t){let n=this._appRef=this._appRef||this._injector.get(Ci$1),o=me.get(n);o||(o={loaders:new Set,refs:[]},me.set(n,o),n.onDestroy(()=>{me.get(n)?.refs.forEach(r=>r.destroy()),me.delete(n)})),o.loaders.has(t)||(o.loaders.add(t),o.refs.push(BP(t,{environmentInjector:this._environmentInjector})))}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var pe=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`ng-component`]],exportAs:[`cdkVisuallyHidden`],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-visually-hidden {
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
`],encapsulation:2})}return i})();var he;function No(){if(he===void 0&&(he=null,typeof window<`u`)){let i=window;if(i.trustedTypes!==void 0)try{he=i.trustedTypes.createPolicy(`angular#components`,{createHTML:e=>e})}catch(e){console.error(e)}}return he}function Co(i){return No()?.createHTML(i)||i}function _i(i,e,t){i.innerHTML=Co(t.sanitize(G.HTML,e)||``)}function ko(i){if(i.type===`characterData`&&i.target instanceof Comment)return!0;if(i.type===`childList`){for(let e=0;e<i.addedNodes.length;e++)if(!(i.addedNodes[e]instanceof Comment))return!1;for(let e=0;e<i.removedNodes.length;e++)if(!(i.removedNodes[e]instanceof Comment))return!1;return!0}return!1}var vi=(()=>{class i{create(t){return typeof MutationObserver>`u`?null:new MutationObserver(t)}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var yi=(()=>{class i{_mutationObserverFactory=b(vi);_observedElements=new Map;_ngZone=b(Ne$1);ngOnDestroy(){this._observedElements.forEach((t,n)=>this._cleanupObserver(n))}observe(t){let n=L(t);return new _(o=>{let a=this._observeElement(n).pipe(Ce$1(c=>c.filter(l=>!ko(l))),Qt$1(c=>!!c.length)).subscribe(c=>{this._ngZone.run(()=>{o.next(c)})});return()=>{a.unsubscribe(),this._unobserveElement(n)}})}_observeElement(t){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(t))this._observedElements.get(t).count++;else{let n=new Y,o=this._mutationObserverFactory.create(r=>n.next(r));o&&o.observe(t,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(t,{observer:o,stream:n,count:1})}return this._observedElements.get(t).stream})}_unobserveElement(t){this._observedElements.has(t)&&(this._observedElements.get(t).count--,this._observedElements.get(t).count||this._cleanupObserver(t))}_cleanupObserver(t){if(this._observedElements.has(t)){let{observer:n,stream:o}=this._observedElements.get(t);n&&n.disconnect(),o.complete(),this._observedElements.delete(t)}}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Ma=(()=>{class i{_contentObserver=b(yi);_elementRef=b(Er$1);event=new Ve;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(t){this._debounce=le(t),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let t=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?t.pipe(Rh(this.debounce)):t).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdkObserveContent`,``]],inputs:{disabled:[2,`cdkObserveContentDisabled`,`disabled`,jP],debounce:`debounce`},outputs:{event:`cdkObserveContent`},exportAs:[`cdkObserveContent`]})}return i})();var Si=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({providers:[vi]})}return i})();var Ri=(()=>{class i{_platform=b(y);isDisabled(t){return t.hasAttribute(`disabled`)}isVisible(t){return Do(t)&&getComputedStyle(t).visibility===`visible`}isTabbable(t){if(!this._platform.isBrowser)return!1;let n=Ao(Bo(t));if(n&&(wi(n)===-1||!this.isVisible(n)))return!1;let o=t.nodeName.toLowerCase(),r=wi(t);return t.hasAttribute(`contenteditable`)?r!==-1:o===`iframe`||o===`object`||this._platform.WEBKIT&&this._platform.IOS&&!Fo(t)?!1:o===`audio`?t.hasAttribute(`controls`)?r!==-1:!1:o===`video`?r===-1?!1:r!==null?!0:this._platform.FIREFOX||t.hasAttribute(`controls`):t.tabIndex>=0}isFocusable(t,n){return Lo(t)&&!this.isDisabled(t)&&(n?.ignoreVisibility||this.isVisible(t))}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function Ao(i){try{return i.frameElement}catch{return null}}function Do(i){return!!(i.offsetWidth||i.offsetHeight||typeof i.getClientRects==`function`&&i.getClientRects().length)}function Io(i){let e=i.nodeName.toLowerCase();return e===`input`||e===`select`||e===`button`||e===`textarea`}function To(i){return Oo(i)&&i.type==`hidden`}function Mo(i){return Po(i)&&i.hasAttribute(`href`)}function Oo(i){return i.nodeName.toLowerCase()==`input`}function Po(i){return i.nodeName.toLowerCase()==`a`}function Ni(i){if(!i.hasAttribute(`tabindex`)||i.tabIndex===void 0)return!1;let e=i.getAttribute(`tabindex`);return!!(e&&!isNaN(parseInt(e,10)))}function wi(i){if(!Ni(i))return null;let e=parseInt(i.getAttribute(`tabindex`)||``,10);return isNaN(e)?-1:e}function Fo(i){let e=i.nodeName.toLowerCase(),t=e===`input`&&i.type;return t===`text`||t===`password`||e===`select`||e===`textarea`}function Lo(i){return To(i)?!1:Io(i)||Mo(i)||i.hasAttribute(`contenteditable`)||Ni(i)}function Bo(i){return i.ownerDocument&&i.ownerDocument.defaultView||window}var fe=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(e){this._enabled=e,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(e,this._startAnchor),this._toggleAnchorTabIndex(e,this._endAnchor))}_enabled=!0;constructor(e,t,n,o,r=!1,a){this._element=e,this._checker=t,this._ngZone=n,this._document=o,this._injector=a,r||this.attachAnchors()}destroy(){let e=this._startAnchor,t=this._endAnchor;e&&(e.removeEventListener(`focus`,this.startAnchorListener),e.remove()),t&&(t.removeEventListener(`focus`,this.endAnchorListener),t.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener(`focus`,this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener(`focus`,this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusInitialElement(e)))})}focusFirstTabbableElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusFirstTabbableElement(e)))})}focusLastTabbableElementWhenReady(e){return new Promise(t=>{this._executeOnStable(()=>t(this.focusLastTabbableElement(e)))})}_getRegionBoundary(e){let t=this._element.querySelectorAll(`[cdk-focus-region-${e}], [cdkFocusRegion${e}], [cdk-focus-${e}]`);return e==`start`?t.length?t[0]:this._getFirstTabbableElement(this._element):t.length?t[t.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(e){let t=this._element.querySelector(`[cdk-focus-initial], [cdkFocusInitial]`);if(t){if(!this._checker.isFocusable(t)){let n=this._getFirstTabbableElement(t);return n?.focus(e),!!n}return t.focus(e),!0}return this.focusFirstTabbableElement(e)}focusFirstTabbableElement(e){let t=this._getRegionBoundary(`start`);return t&&t.focus(e),!!t}focusLastTabbableElement(e){let t=this._getRegionBoundary(`end`);return t&&t.focus(e),!!t}hasAttached(){return this._hasAttached}_getFirstTabbableElement(e){if(this._checker.isFocusable(e)&&this._checker.isTabbable(e))return e;let t=e.children;for(let n=0;n<t.length;n++){let o=t[n].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(t[n]):null;if(o)return o}return null}_getLastTabbableElement(e){if(this._checker.isFocusable(e)&&this._checker.isTabbable(e))return e;let t=e.children;for(let n=t.length-1;n>=0;n--){let o=t[n].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(t[n]):null;if(o)return o}return null}_createAnchor(){let e=this._document.createElement(`div`);return this._toggleAnchorTabIndex(this._enabled,e),e.classList.add(`cdk-visually-hidden`),e.classList.add(`cdk-focus-trap-anchor`),e.setAttribute(`aria-hidden`,`true`),e}_toggleAnchorTabIndex(e,t){e?t.setAttribute(`tabindex`,`0`):t.removeAttribute(`tabindex`)}toggleAnchors(e){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(e,this._startAnchor),this._toggleAnchorTabIndex(e,this._endAnchor))}_executeOnStable(e){Ay(e,{injector:this._injector})}};var jo=(()=>{class i{_checker=b(Ri);_ngZone=b(Ne$1);_document=b(or$1);_injector=b(he$1);constructor(){b(B).load(pe)}create(t,n=!1){return new fe(t,this._checker,this._ngZone,this._document,n,this._injector)}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Ci=new S(`liveAnnouncerElement`,{providedIn:`root`,factory:()=>null});var ki=new S(`LIVE_ANNOUNCER_DEFAULT_OPTIONS`);var zo=0;var an=(()=>{class i{_ngZone=b(Ne$1);_defaultOptions=b(ki,{optional:!0});_liveElement;_document=b(or$1);_sanitizer=b(ss);_previousTimeout;_currentPromise;_currentResolve;constructor(){let t=b(Ci,{optional:!0});this._liveElement=t||this._createLiveElement()}announce(t,...n){let o=this._defaultOptions,r,a;return n.length===1&&typeof n[0]==`number`?a=n[0]:[r,a]=n,this.clear(),clearTimeout(this._previousTimeout),r||(r=o&&o.politeness?o.politeness:`polite`),a==null&&o&&(a=o.duration),this._liveElement.setAttribute(`aria-live`,r),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(c=>this._currentResolve=c)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!t||typeof t==`string`?this._liveElement.textContent=t:_i(this._liveElement,t,this._sanitizer),typeof a==`number`&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent=``)}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let t=`cdk-live-announcer-element`,n=this._document.getElementsByClassName(t),o=this._document.createElement(`div`);for(let r=0;r<n.length;r++)n[r].remove();return o.classList.add(t),o.classList.add(`cdk-visually-hidden`),o.setAttribute(`aria-atomic`,`true`),o.setAttribute(`aria-live`,`polite`),o.id=`cdk-live-announcer-${zo++}`,this._document.body.appendChild(o),o}_exposeAnnouncerToModals(t){let n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute(`aria-owns`);a?a.indexOf(t)===-1&&r.setAttribute(`aria-owns`,a+` `+t):r.setAttribute(`aria-owns`,t)}}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var J=(function(i){return i[i.NONE=0]=`NONE`,i[i.BLACK_ON_WHITE=1]=`BLACK_ON_WHITE`,i[i.WHITE_ON_BLACK=2]=`WHITE_ON_BLACK`,i})(J||{});var xi=`cdk-high-contrast-black-on-white`;var Ei=`cdk-high-contrast-white-on-black`;var rn=`cdk-high-contrast-active`;var Ai=(()=>{class i{_platform=b(y);_hasCheckedHighContrastMode=!1;_document=b(or$1);_breakpointSubscription;constructor(){this._breakpointSubscription=b(zt).observe(`(forced-colors: active)`).subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return J.NONE;let t=this._document.createElement(`div`);t.style.backgroundColor=`rgb(1,2,3)`,t.style.position=`absolute`,this._document.body.appendChild(t);let n=this._document.defaultView||window,o=n&&n.getComputedStyle?n.getComputedStyle(t):null,r=(o&&o.backgroundColor||``).replace(/ /g,``);switch(t.remove(),r){case`rgb(0,0,0)`:case`rgb(45,50,54)`:case`rgb(32,32,32)`:return J.WHITE_ON_BLACK;case`rgb(255,255,255)`:case`rgb(255,250,239)`:return J.BLACK_ON_WHITE}return J.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let t=this._document.body.classList;t.remove(rn,xi,Ei),this._hasCheckedHighContrastMode=!0;let n=this.getHighContrastMode();n===J.BLACK_ON_WHITE?t.add(rn,xi):n===J.WHITE_ON_BLACK&&t.add(rn,Ei)}}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Vo=(()=>{class i{constructor(){b(Ai)._applyBodyHighContrastModeCssClasses()}static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({imports:[Si]})}return i})();var Uo=200;var be=class{_letterKeyStream=new Y;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new Y;selectedItem=this._selectedItem;constructor(e,t){let n=typeof t?.debounceInterval==`number`?t.debounceInterval:Uo;t?.skipPredicate&&(this._skipPredicateFn=t.skipPredicate),this.setItems(e),this._setupKeyHandler(n)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(e){this._selectedItemIndex=e}setItems(e){this._items=e}handleKey(e){let t=e.keyCode;e.key&&e.key.length===1?this._letterKeyStream.next(e.key.toLocaleUpperCase()):(t>=65&&t<=90||t>=48&&t<=57)&&this._letterKeyStream.next(String.fromCharCode(t))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(e){this._letterKeyStream.pipe(qh(t=>this._pressedLetters.push(t)),Rh(e),Qt$1(()=>this._pressedLetters.length>0),Ce$1(()=>this._pressedLetters.join(``).toLocaleUpperCase())).subscribe(t=>{for(let n=1;n<this._items.length+1;n++){let o=(this._selectedItemIndex+n)%this._items.length,r=this._items[o];if(!this._skipPredicateFn?.(r)&&r.getLabel?.().toLocaleUpperCase().trim().indexOf(t)===0){this._selectedItem.next(r);break}}this._pressedLetters=[]})}};function ge(i,...e){return e.length?e.some(t=>i[t]):i.altKey||i.shiftKey||i.ctrlKey||i.metaKey}var Et=class{_items;_activeItemIndex=ko$1(-1);_activeItem=ko$1(null);_wrap=!1;_typeaheadSubscription=q.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=e=>e.disabled;constructor(e,t){this._items=e,e instanceof Yo$1?this._itemChangesSubscription=e.changes.subscribe(n=>this._itemsChanged(n.toArray())):zs(e)&&(this._effectRef=bu$1(()=>this._itemsChanged(e()),{injector:t}))}tabOut=new Y;change=new Y;skipPredicate(e){return this._skipPredicateFn=e,this}withWrap(e=!0){return this._wrap=e,this}withVerticalOrientation(e=!0){return this._vertical=e,this}withHorizontalOrientation(e){return this._horizontal=e,this}withAllowedModifierKeys(e){return this._allowedModifierKeys=e,this}withTypeAhead(e=200){this._typeaheadSubscription.unsubscribe();let t=this._getItemsArray();return this._typeahead=new be(t,{debounceInterval:typeof e==`number`?e:void 0,skipPredicate:n=>this._skipPredicateFn(n)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(n=>{this.setActiveItem(n)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(e=!0){return this._homeAndEnd=e,this}withPageUpDown(e=!0,t=10){return this._pageUpAndDown={enabled:e,delta:t},this}setActiveItem(e){let t=this._activeItem();this.updateActiveItem(e),this._activeItem()!==t&&this.change.next(this._activeItemIndex())}onKeydown(e){let t=e.keyCode,o=[`altKey`,`ctrlKey`,`metaKey`,`shiftKey`].every(r=>!e[r]||this._allowedModifierKeys.indexOf(r)>-1);switch(t){case 9:this.tabOut.next();return;case 40:if(this._vertical&&o){this.setNextItemActive();break}else return;case 38:if(this._vertical&&o){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&o){this._horizontal===`rtl`?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&o){this._horizontal===`rtl`?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&o){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&o){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&o){let r=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(r>0?r:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&o){let r=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(r<a?r:a-1,-1);break}else return;default:(o||ge(e,`shiftKey`))&&this._typeahead?.handleKey(e);return}this._typeahead?.reset(),e.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(e){let t=this._getItemsArray(),n=typeof e==`number`?e:t.indexOf(e),o=t[n];this._activeItem.set(o??null),this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(e){this._wrap?this._setActiveInWrapMode(e):this._setActiveInDefaultMode(e)}_setActiveInWrapMode(e){let t=this._getItemsArray();for(let n=1;n<=t.length;n++){let o=(this._activeItemIndex()+e*n+t.length)%t.length,r=t[o];if(!this._skipPredicateFn(r)){this.setActiveItem(o);return}}}_setActiveInDefaultMode(e){this._setActiveItemByIndex(this._activeItemIndex()+e,e)}_setActiveItemByIndex(e,t){let n=this._getItemsArray();if(n[e]){for(;this._skipPredicateFn(n[e]);)if(e+=t,!n[e])return;this.setActiveItem(e)}}_getItemsArray(){return zs(this._items)?this._items():this._items instanceof Yo$1?this._items.toArray():this._items}_itemsChanged(e){this._typeahead?.setItems(e);let t=this._activeItem();if(t){let n=e.indexOf(t);n>-1&&n!==this._activeItemIndex()&&(this._activeItemIndex.set(n),this._typeahead?.setCurrentSelectedItemIndex(n))}}};var sn=class extends Et{setActiveItem(e){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(e),this.activeItem&&this.activeItem.setActiveStyles()}};var cn=class extends Et{_origin=`program`;setFocusOrigin(e){return this._origin=e,this}setActiveItem(e){super.setActiveItem(e),this.activeItem&&this.activeItem.focus(this._origin)}};var Di=new Map;var lt=class i{_appId=b(wu);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(e,t=!1){this._appId!==`ng`&&(e+=this._appId);let n=Di.get(e);return n===void 0?n=0:n++,Di.set(e,n),`${e}${t?i._infix+`-`:``}${n}`}static ɵfac=function(t){return new(t||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})};var Ti=` `;function Ho(i,e,t){let n=ve(i,e);t=t.trim(),!n.some(o=>o.trim()===t)&&(n.push(t),i.setAttribute(e,n.join(Ti)))}function Wo(i,e,t){let n=ve(i,e);t=t.trim();let o=n.filter(r=>r!==t);o.length?i.setAttribute(e,o.join(Ti)):i.removeAttribute(e)}function ve(i,e){return i.getAttribute(e)?.match(/\S+/g)??[]}var Mi=`cdk-describedby-message`;var _e=`cdk-describedby-host`;var dn=0;var Is=(()=>{class i{_platform=b(y);_document=b(or$1);_messageRegistry=new Map;_messagesContainer=null;_id=`${dn++}`;constructor(){b(B).load(pe),this._id=b(wu)+`-`+dn++}describe(t,n,o){if(!this._canBeDescribed(t,n))return;let r=ln(n,o);typeof n!=`string`?(Ii(n,this._id),this._messageRegistry.set(r,{messageElement:n,referenceCount:0})):this._messageRegistry.has(r)||this._createMessageElement(n,o),this._isElementDescribedByMessage(t,r)||this._addMessageReference(t,r)}removeDescription(t,n,o){if(!n||!this._isElementNode(t))return;let r=ln(n,o);if(this._isElementDescribedByMessage(t,r)&&this._removeMessageReference(t,r),typeof n==`string`){let a=this._messageRegistry.get(r);a&&a.referenceCount===0&&this._deleteMessageElement(r)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let t=this._document.querySelectorAll(`[${_e}="${this._id}"]`);for(let n=0;n<t.length;n++)this._removeCdkDescribedByReferenceIds(t[n]),t[n].removeAttribute(_e);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(t,n){let o=this._document.createElement(`div`);Ii(o,this._id),o.textContent=t,n&&o.setAttribute(`role`,n),this._createMessagesContainer(),this._messagesContainer.appendChild(o),this._messageRegistry.set(ln(t,n),{messageElement:o,referenceCount:0})}_deleteMessageElement(t){this._messageRegistry.get(t)?.messageElement?.remove(),this._messageRegistry.delete(t)}_createMessagesContainer(){if(this._messagesContainer)return;let t=`cdk-describedby-message-container`,n=this._document.querySelectorAll(`.${t}[platform="server"]`);for(let r=0;r<n.length;r++)n[r].remove();let o=this._document.createElement(`div`);o.style.visibility=`hidden`,o.classList.add(t),o.classList.add(`cdk-visually-hidden`),this._platform.isBrowser||o.setAttribute(`platform`,`server`),this._document.body.appendChild(o),this._messagesContainer=o}_removeCdkDescribedByReferenceIds(t){let n=ve(t,`aria-describedby`).filter(o=>o.indexOf(Mi)!=0);t.setAttribute(`aria-describedby`,n.join(` `))}_addMessageReference(t,n){let o=this._messageRegistry.get(n);Ho(t,`aria-describedby`,o.messageElement.id),t.setAttribute(_e,this._id),o.referenceCount++}_removeMessageReference(t,n){let o=this._messageRegistry.get(n);o.referenceCount--,Wo(t,`aria-describedby`,o.messageElement.id),t.removeAttribute(_e)}_isElementDescribedByMessage(t,n){let o=ve(t,`aria-describedby`),r=this._messageRegistry.get(n),a=r&&r.messageElement.id;return!!a&&o.indexOf(a)!=-1}_canBeDescribed(t,n){if(!this._isElementNode(t))return!1;if(n&&typeof n==`object`)return!0;let o=n==null?``:`${n}`.trim(),r=t.getAttribute(`aria-label`);return o?!r||r.trim()!==o:!1}_isElementNode(t){return t.nodeType===this._document.ELEMENT_NODE}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function ln(i,e){return typeof i==`string`?`${e||``}/${i}`:i}function Ii(i,e){i.id||(i.id=`${Mi}-${e}-${dn++}`)}var V=(function(i){return i[i.NORMAL=0]=`NORMAL`,i[i.NEGATED=1]=`NEGATED`,i[i.INVERTED=2]=`INVERTED`,i})(V||{});var ye;var dt;function Se(){if(dt==null){if(typeof document!=`object`||!document||typeof Element!=`function`||!Element)return dt=!1,dt;if(document.documentElement?.style&&`scrollBehavior`in document.documentElement.style)dt=!0;else{let i=Element.prototype.scrollTo;i?dt=!/\{\s*\[native code\]\s*\}/.test(i.toString()):dt=!1}}return dt}function Rt(){if(typeof document!=`object`||!document)return V.NORMAL;if(ye==null){let i=document.createElement(`div`),e=i.style;i.dir=`rtl`,e.width=`1px`,e.overflow=`auto`,e.visibility=`hidden`,e.pointerEvents=`none`,e.position=`absolute`;let t=document.createElement(`div`),n=t.style;n.width=`2px`,n.height=`1px`,i.appendChild(t),document.body.appendChild(i),ye=V.NORMAL,i.scrollLeft===0&&(i.scrollLeft=1,ye=i.scrollLeft===0?V.NEGATED:V.INVERTED),i.remove()}return ye}function un(){return typeof __karma__<`u`&&!!__karma__||typeof jasmine<`u`&&!!jasmine||typeof jest<`u`&&!!jest||typeof Mocha<`u`&&!!Mocha}var Nt;var Oi=[`color`,`button`,`checkbox`,`date`,`datetime-local`,`email`,`file`,`hidden`,`image`,`month`,`number`,`password`,`radio`,`range`,`reset`,`search`,`submit`,`tel`,`text`,`time`,`url`,`week`];function Vs(){if(Nt)return Nt;if(typeof document!=`object`||!document)return Nt=new Set(Oi),Nt;let i=document.createElement(`input`);return Nt=new Set(Oi.filter(e=>(i.setAttribute(`type`,e),i.type===e))),Nt}var Go=new S(`MATERIAL_ANIMATIONS`);var Pi=null;function Yo(){return b(Go,{optional:!0})?.animationsDisabled||b(Lg,{optional:!0})===`NoopAnimations`?`di-disabled`:(Pi??=b(ce).matchMedia(`(prefers-reduced-motion)`).matches,Pi?`reduced-motion`:`enabled`)}function $(){return Yo()!==`enabled`}function R(i){return i==null?``:typeof i==`string`?i:`${i}px`}function Zs(i){return i!=null&&`${i}`!=`false`}var j=(function(i){return i[i.FADING_IN=0]=`FADING_IN`,i[i.VISIBLE=1]=`VISIBLE`,i[i.FADING_OUT=2]=`FADING_OUT`,i[i.HIDDEN=3]=`HIDDEN`,i})(j||{});var mn=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=j.HIDDEN;constructor(e,t,n,o=!1){this._renderer=e,this.element=t,this.config=n,this._animationForciblyDisabledThroughCss=o}fadeOut(){this._renderer.fadeOutRipple(this)}};var Fi=xt({passive:!0,capture:!0});var hn=class{_events=new Map;addHandler(e,t,n,o){let r=this._events.get(t);if(r){let a=r.get(n);a?a.add(o):r.set(n,new Set([o]))}else this._events.set(t,new Map([[n,new Set([o])]])),e.runOutsideAngular(()=>{document.addEventListener(t,this._delegateEventHandler,Fi)})}removeHandler(e,t,n){let o=this._events.get(e);if(!o)return;let r=o.get(t);r&&(r.delete(n),r.size===0&&o.delete(t),o.size===0&&(this._events.delete(e),document.removeEventListener(e,this._delegateEventHandler,Fi)))}_delegateEventHandler=e=>{let t=F(e);t&&this._events.get(e.type)?.forEach((n,o)=>{(o===t||o.contains(t))&&n.forEach(r=>r.handleEvent(e))})}};var Gt={enterDuration:225,exitDuration:150};var Ko=800;var Li=xt({passive:!0,capture:!0});var Bi=[`mousedown`,`touchstart`];var ji=[`mouseup`,`mouseleave`,`touchend`,`touchcancel`];var Xo=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`ng-component`]],hostAttrs:[`mat-ripple-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`.mat-ripple {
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
`],encapsulation:2})}return i})();var Yt=class i{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new hn;constructor(e,t,n,o,r){this._target=e,this._ngZone=t,this._platform=o,o.isBrowser&&(this._containerElement=L(n)),r&&r.get(B).load(Xo)}fadeInRipple(e,t,n={}){let o=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),r$1=r(r({},Gt),n.animation);n.centered&&(e=o.left+o.width/2,t=o.top+o.height/2);let a=n.radius||$o(e,t,o),c=e-o.left,l=t-o.top,u=r$1.enterDuration,d=document.createElement(`div`);d.classList.add(`mat-ripple-element`),d.style.left=`${c-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,n.color!=null&&(d.style.backgroundColor=n.color),d.style.transitionDuration=`${u}ms`,this._containerElement.appendChild(d);let f=window.getComputedStyle(d),T=f.transitionProperty,O=f.transitionDuration,D=T===`none`||O===`0s`||O===`0s, 0s`||o.width===0&&o.height===0,N=new mn(this,d,n,D);d.style.transform=`scale3d(1, 1, 1)`,N.state=j.FADING_IN,n.persistent||(this._mostRecentTransientRipple=N);let et=null;return!D&&(u||r$1.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let Ln=()=>{et&&(et.fallbackTimer=null),clearTimeout(Bn),this._finishRippleTransition(N)},je=()=>this._destroyRipple(N),Bn=setTimeout(je,u+100);d.addEventListener(`transitionend`,Ln),d.addEventListener(`transitioncancel`,je),et={onTransitionEnd:Ln,onTransitionCancel:je,fallbackTimer:Bn}}),this._activeRipples.set(N,et),(D||!u)&&this._finishRippleTransition(N),N}fadeOutRipple(e){if(e.state===j.FADING_OUT||e.state===j.HIDDEN)return;let t=e.element,n=r(r({},Gt),e.config.animation);t.style.transitionDuration=`${n.exitDuration}ms`,t.style.opacity=`0`,e.state=j.FADING_OUT,(e._animationForciblyDisabledThroughCss||!n.exitDuration)&&this._finishRippleTransition(e)}fadeOutAll(){this._getActiveRipples().forEach(e=>e.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(e=>{e.config.persistent||e.fadeOut()})}setupTriggerEvents(e){let t=L(e);!this._platform.isBrowser||!t||t===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=t,Bi.forEach(n=>{i._eventManager.addHandler(this._ngZone,n,t,this)}))}handleEvent(e){e.type===`mousedown`?this._onMousedown(e):e.type===`touchstart`?this._onTouchStart(e):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{ji.forEach(t=>{this._triggerElement.addEventListener(t,this,Li)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(e){e.state===j.FADING_IN?this._startFadeOutTransition(e):e.state===j.FADING_OUT&&this._destroyRipple(e)}_startFadeOutTransition(e){let t=e===this._mostRecentTransientRipple,{persistent:n}=e.config;e.state=j.VISIBLE,!n&&(!t||!this._isPointerDown)&&e.fadeOut()}_destroyRipple(e){let t=this._activeRipples.get(e)??null;this._activeRipples.delete(e),this._activeRipples.size||(this._containerRect=null),e===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),e.state=j.HIDDEN,t!==null&&(e.element.removeEventListener(`transitionend`,t.onTransitionEnd),e.element.removeEventListener(`transitioncancel`,t.onTransitionCancel),t.fallbackTimer!==null&&clearTimeout(t.fallbackTimer)),e.element.remove()}_onMousedown(e){let t=Vt(e),n=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Ko;!this._target.rippleDisabled&&!t&&!n&&(this._isPointerDown=!0,this.fadeInRipple(e.clientX,e.clientY,this._target.rippleConfig))}_onTouchStart(e){if(!this._target.rippleDisabled&&!Ut(e)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let t=e.changedTouches;if(t)for(let n=0;n<t.length;n++)this.fadeInRipple(t[n].clientX,t[n].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(e=>{let t=e.state===j.VISIBLE||e.config.terminateOnPointerUp&&e.state===j.FADING_IN;!e.config.persistent&&t&&e.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let e=this._triggerElement;e&&(Bi.forEach(t=>i._eventManager.removeHandler(t,e,this)),this._pointerUpEventsRegistered&&(ji.forEach(t=>e.removeEventListener(t,this,Li)),this._pointerUpEventsRegistered=!1))}};function $o(i,e,t){let n=Math.max(Math.abs(i-t.left),Math.abs(i-t.right)),o=Math.max(Math.abs(e-t.top),Math.abs(e-t.bottom));return Math.sqrt(n*n+o*o)}var pn=new S(`mat-ripple-global-options`);var dc=(()=>{class i{_elementRef=b(Er$1);_animationsDisabled=$();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(t){t&&this.fadeOutAllNonPersistent(),this._disabled=t,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(t){this._trigger=t,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let t=b(Ne$1),n=b(y),o=b(pn,{optional:!0}),r=b(he$1);this._globalOptions=o||{},this._rippleRenderer=new Yt(this,t,this._elementRef,n,r)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:r(r(r({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(t,n=0,o){return typeof t==`number`?this._rippleRenderer.fadeInRipple(t,n,r(r({},this.rippleConfig),o)):this._rippleRenderer.fadeInRipple(0,0,r(r({},this.rippleConfig),t))}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`mat-ripple`,``],[``,`matRipple`,``]],hostAttrs:[1,`mat-ripple`],hostVars:2,hostBindings:function(n,o){n&2&&xp(`mat-ripple-unbounded`,o.unbounded)},inputs:{color:[0,`matRippleColor`,`color`],unbounded:[0,`matRippleUnbounded`,`unbounded`],centered:[0,`matRippleCentered`,`centered`],radius:[0,`matRippleRadius`,`radius`],animation:[0,`matRippleAnimation`,`animation`],disabled:[0,`matRippleDisabled`,`disabled`],trigger:[0,`matRippleTrigger`,`trigger`]},exportAs:[`matRipple`]})}return i})();var Zo={capture:!0};var qo=[`focus`,`mousedown`,`mouseenter`,`touchstart`];var fn=`mat-ripple-loader-uninitialized`;var bn=`mat-ripple-loader-class-name`;var zi=`mat-ripple-loader-centered`;var we=`mat-ripple-loader-disabled`;var Vi=(()=>{class i{_document=b(or$1);_animationsDisabled=$();_globalRippleOptions=b(pn,{optional:!0});_platform=b(y);_ngZone=b(Ne$1);_injector=b(he$1);_eventCleanups;_hosts=new Map;constructor(){let t=b(gr$1).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>qo.map(n=>t.listen(this._document,n,this._onInteraction,Zo)))}ngOnDestroy(){let t=this._hosts.keys();for(let n of t)this.destroyRipple(n);this._eventCleanups.forEach(n=>n())}configureRipple(t,n){t.setAttribute(fn,this._globalRippleOptions?.namespace??``),(n.className||!t.hasAttribute(bn))&&t.setAttribute(bn,n.className||``),n.centered&&t.setAttribute(zi,``),n.disabled&&t.setAttribute(we,``)}setDisabled(t,n){let o=this._hosts.get(t);o?(o.target.rippleDisabled=n,!n&&!o.hasSetUpEvents&&(o.hasSetUpEvents=!0,o.renderer.setupTriggerEvents(t))):n?t.setAttribute(we,``):t.removeAttribute(we)}_onInteraction=t=>{let n=F(t);if(n instanceof HTMLElement){let o=n.closest(`[${fn}="${this._globalRippleOptions?.namespace??``}"]`);o&&this._createRipple(o)}};_createRipple(t){if(!this._document||this._hosts.has(t))return;t.querySelector(`.mat-ripple`)?.remove();let n=this._document.createElement(`span`);n.classList.add(`mat-ripple`,t.getAttribute(bn)),t.append(n);let o=this._globalRippleOptions,r=this._animationsDisabled?0:o?.animation?.enterDuration??Gt.enterDuration,a=this._animationsDisabled?0:o?.animation?.exitDuration??Gt.exitDuration,c={rippleDisabled:this._animationsDisabled||o?.disabled||t.hasAttribute(we),rippleConfig:{centered:t.hasAttribute(zi),terminateOnPointerUp:o?.terminateOnPointerUp,animation:{enterDuration:r,exitDuration:a}}},l=new Yt(c,this._ngZone,n,this._platform,this._injector),u=!c.rippleDisabled;u&&l.setupTriggerEvents(t),this._hosts.set(t,{target:c,renderer:l,hasSetUpEvents:u}),t.removeAttribute(fn)}destroyRipple(t){let n=this._hosts.get(t);n&&(n.renderer._removeTriggerEvents(),this._hosts.delete(t))}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Ui=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`structural-styles`]],decls:0,vars:0,template:function(n,o){},styles:[`.mat-focus-indicator {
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
`],encapsulation:2})}return i})();var Qo=[`*`,[[``,`progressIndicator`,``]]];var Jo=[`*`,`[progressIndicator]`];function tr(i,e){i&1&&(wc(0,`div`,1),ME(1,1),Cc())}var er=new S(`MAT_BUTTON_CONFIG`);function Hi(i){return i==null?void 0:VP(i)}var gn=(()=>{class i{_elementRef=b(Er$1);_ngZone=b(Ne$1);_animationsDisabled=$();_config=b(er,{optional:!0});_focusMonitor=b(ue);_cleanupClick;_renderer=b(wa);_rippleLoader=b(Vi);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=t,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(t){this.tabIndex=t}showProgress=AP(!1,{transform:jP});constructor(){b(B).load(Ui);let t=this._elementRef.nativeElement;this._isAnchor=t.tagName===`A`,this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(t,{className:`mat-mdc-button-ripple`})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(t=`program`,n){t?this._focusMonitor.focusVia(this._elementRef.nativeElement,t,n):this._elementRef.nativeElement.focus(n)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`click`,t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())}))}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,hostAttrs:[1,`mat-mdc-button-base`],hostVars:15,hostBindings:function(n,o){n&2&&(pp(`disabled`,o._getDisabledAttribute())(`aria-disabled`,o._getAriaDisabled())(`tabindex`,o._getTabIndex()),UE(o.color?`mat-`+o.color:``),xp(`mat-mdc-button-progress-indicator-shown`,o.showProgress())(`mat-mdc-button-disabled`,o.disabled)(`mat-mdc-button-disabled-interactive`,o.disabledInteractive)(`mat-unthemed`,!o.color)(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{color:`color`,disableRipple:[2,`disableRipple`,`disableRipple`,jP],disabled:[2,`disabled`,`disabled`,jP],ariaDisabled:[2,`aria-disabled`,`ariaDisabled`,jP],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,jP],tabIndex:[2,`tabIndex`,`tabIndex`,Hi],_tabindex:[2,`tabindex`,`_tabindex`,Hi],showProgress:[1,`showProgress`]}})}return i})();var nr=(()=>{class i extends gn{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`button`,`mat-icon-button`,``],[`a`,`mat-icon-button`,``],[`button`,`matIconButton`,``],[`a`,`matIconButton`,``]],hostAttrs:[1,`mdc-icon-button`,`mat-mdc-icon-button`],exportAs:[`matButton`,`matAnchor`],features:[ip],ngContentSelectors:Jo,decls:5,vars:1,consts:[[1,`mat-mdc-button-persistent-ripple`,`mdc-icon-button__ripple`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(n,o){n&1&&(_E(Qo),mp(0,`span`,0),ME(1),iE(2,tr,2,0,`div`,1),mp(3,`span`,2)(4,`span`,3)),n&2&&(nv(2),sE(o.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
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
`],encapsulation:2})}return i})();var ir=new S(`cdk-dir-doc`,{providedIn:`root`,factory:()=>b(or$1)});var or=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Wi(i){let e=i?.toLowerCase()||``;return e===`auto`&&typeof navigator<`u`&&navigator?.language?or.test(navigator.language)?`rtl`:`ltr`:e===`rtl`?`rtl`:`ltr`}var Ct=(()=>{class i{get value(){return this.valueSignal()}valueSignal=ko$1(`ltr`);change=new Ve;constructor(){let t=b(ir,{optional:!0});if(t){let n=t.body?t.body.dir:null,o=t.documentElement?t.documentElement.dir:null;this.valueSignal.set(Wi(n||o||`ltr`))}}ngOnDestroy(){this.change.complete()}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Z=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({})}return i})();var Gi=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({imports:[Z]})}return i})();var ar=[[[``,8,`material-icons`,3,`iconPositionEnd`,``],[`mat-icon`,3,`iconPositionEnd`,``],[``,`matButtonIcon`,``,3,`iconPositionEnd`,``]],`*`,[[``,`iconPositionEnd`,``,8,`material-icons`],[`mat-icon`,`iconPositionEnd`,``],[``,`matButtonIcon`,``,`iconPositionEnd`,``]],[[``,`progressIndicator`,``]]];var sr=[`.material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])`,`*`,`.material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]`,`[progressIndicator]`];function cr(i,e){i&1&&(wc(0,`div`,2),ME(1,3),Cc())}var Yi=new Map([[`text`,[`mat-mdc-button`]],[`filled`,[`mdc-button--unelevated`,`mat-mdc-unelevated-button`]],[`elevated`,[`mdc-button--raised`,`mat-mdc-raised-button`]],[`outlined`,[`mdc-button--outlined`,`mat-mdc-outlined-button`]],[`tonal`,[`mat-tonal-button`]]]);var Ki=(()=>{class i extends gn{get appearance(){return this._appearance}set appearance(t){this.setAppearance(t||this._config?.defaultAppearance||`text`)}_appearance=null;constructor(){super();let t=lr(this._elementRef.nativeElement);t&&this.setAppearance(t)}setAppearance(t){if(t===this._appearance)return;let n=this._elementRef.nativeElement.classList,o=this._appearance?Yi.get(this._appearance):null,r=Yi.get(t);o&&n.remove(...o),n.add(...r),this._appearance=t}static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`button`,`matButton`,``],[`a`,`matButton`,``],[`button`,`mat-button`,``],[`button`,`mat-raised-button`,``],[`button`,`mat-flat-button`,``],[`button`,`mat-stroked-button`,``],[`a`,`mat-button`,``],[`a`,`mat-raised-button`,``],[`a`,`mat-flat-button`,``],[`a`,`mat-stroked-button`,``]],hostAttrs:[1,`mdc-button`],inputs:{appearance:[0,`matButton`,`appearance`]},exportAs:[`matButton`,`matAnchor`],features:[ip],ngContentSelectors:sr,decls:8,vars:5,consts:[[1,`mat-mdc-button-persistent-ripple`],[1,`mdc-button__label`],[1,`mat-mdc-button-progress-indicator-container`],[1,`mat-focus-indicator`],[1,`mat-mdc-button-touch-target`]],template:function(n,o){n&1&&(_E(ar),mp(0,`span`,0),ME(1),wc(2,`span`,1),ME(3,1),Cc(),ME(4,2),iE(5,cr,2,0,`div`,2),mp(6,`span`,3)(7,`span`,4)),n&2&&(xp(`mdc-button__ripple`,!o._isFab)(`mdc-fab__ripple`,o._isFab),nv(5),sE(o.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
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
`],encapsulation:2})}return i})();function lr(i){return i.hasAttribute(`mat-raised-button`)?`elevated`:i.hasAttribute(`mat-stroked-button`)?`outlined`:i.hasAttribute(`mat-flat-button`)?`filled`:i.hasAttribute(`mat-button`)?`text`:null}var dr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({imports:[Gi,Z]})}return i})();var ur=20;var Kt=(()=>{class i{_ngZone=b(Ne$1);_platform=b(y);_renderer=b(gr$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new Y;_scrolledCount=0;scrollContainers=new Map;register(t){this.scrollContainers.has(t)||this.scrollContainers.set(t,t.elementScrolled().subscribe(()=>this._scrolled.next(t)))}deregister(t){let n=this.scrollContainers.get(t);n&&(n.unsubscribe(),this.scrollContainers.delete(t))}scrolled(t=ur){return this._platform.isBrowser?new _(n=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen(`document`,`scroll`,()=>this._scrolled.next())));let o=t>0?this._scrolled.pipe(xh(t)).subscribe(n):this._scrolled.subscribe(n);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):gh()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((t,n)=>this.deregister(n)),this._scrolled.complete()}ancestorScrolled(t,n){let o=this.getAncestorScrollContainers(t);return this.scrolled(n).pipe(Qt$1(r=>!r||o.indexOf(r)>-1))}getAncestorScrollContainers(t){let n=[];return this.scrollContainers.forEach((o,r)=>{this._targetContainsElement(r,t)&&n.push(r)}),n}_targetContainsElement(t,n){let o=L(n),r=t.getElementRef().nativeElement;do if(o==r)return!0;while(o=o.parentElement);return!1}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var mr=(()=>{class i{elementRef=b(Er$1);scrollDispatcher=b(Kt);ngZone=b(Ne$1);dir=b(Ct,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new Y;_renderer=b(wa);_cleanupScroll;_elementScrolled=new Y;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,`scroll`,t=>this._elementScrolled.next(t))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(t){let n=this.elementRef.nativeElement,o=this.dir&&this.dir.value==`rtl`;t.left??=o?t.end:t.start,t.right??=o?t.start:t.end,t.bottom!=null&&(t.top=n.scrollHeight-n.clientHeight-t.bottom),o&&Rt()!=V.NORMAL?(t.left!=null&&(t.right=n.scrollWidth-n.clientWidth-t.left),Rt()==V.INVERTED?t.left=t.right:Rt()==V.NEGATED&&(t.left=t.right?-t.right:t.right)):t.right!=null&&(t.left=n.scrollWidth-n.clientWidth-t.right),this._applyScrollToOptions(t)}_applyScrollToOptions(t){let n=this.elementRef.nativeElement;Se()?n.scrollTo(t):(t.top!=null&&(n.scrollTop=t.top),t.left!=null&&(n.scrollLeft=t.left))}measureScrollOffset(t){let n=`left`,o=`right`,r=this.elementRef.nativeElement;if(t==`top`)return r.scrollTop;if(t==`bottom`)return r.scrollHeight-r.clientHeight-r.scrollTop;let a=this.dir&&this.dir.value==`rtl`;return t==`start`?t=a?o:n:t==`end`&&(t=a?n:o),a&&Rt()==V.INVERTED?t==n?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:a&&Rt()==V.NEGATED?t==n?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:t==n?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdk-scrollable`,``],[``,`cdkScrollable`,``]]})}return i})();var hr=20;var kt=(()=>{class i{_platform=b(y);_listeners;_viewportSize=null;_change=new Y;_document=b(or$1);constructor(){let t=b(Ne$1),n=b(gr$1).createRenderer(null,null);t.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=r=>this._change.next(r);this._listeners=[n.listen(`window`,`resize`,o),n.listen(`window`,`orientationchange`,o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(t=>t()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let t={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),t}getViewportRect(){let t=this.getViewportScrollPosition(),{width:n,height:o}=this.getViewportSize();return{top:t.top,left:t.left,bottom:t.top+o,right:t.left+n,height:o,width:n}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let t=this._document,n=this._getWindow(),o=t.documentElement,r=o.getBoundingClientRect();return{top:-r.top||t.body?.scrollTop||n.scrollY||o.scrollTop||0,left:-r.left||t.body?.scrollLeft||n.scrollX||o.scrollLeft||0}}change(t=hr){return t>0?this._change.pipe(xh(t)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let t=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:t.innerWidth,height:t.innerHeight}:{width:0,height:0}}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var _n=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({})}return i})();var vn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({imports:[Z,_n,Z,_n]})}return i})();var Xt=class{_attachedHost=null;attach(e){return this._attachedHost=e,e.attach(this)}detach(){let e=this._attachedHost;e!=null&&(this._attachedHost=null,e.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(e){this._attachedHost=e}};var At=class extends Xt{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(e,t,n,o,r,a){super(),this.component=e,this.viewContainerRef=t,this.injector=n,this.projectableNodes=o,this.bindings=r||null,this.directives=a||null}};var tt=class extends Xt{templateRef;viewContainerRef;context;injector;constructor(e,t,n,o){super(),this.templateRef=e,this.viewContainerRef=t,this.context=n,this.injector=o}get origin(){return this.templateRef.elementRef}attach(e,t=this.context){return this.context=t,super.attach(e)}detach(){return this.context=void 0,super.detach()}};var yn=class extends Xt{element;constructor(e){super(),this.element=e instanceof Er$1?e.nativeElement:e}};var Dt=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(e){if(e instanceof At)return this._attachedPortal=e,this.attachComponentPortal(e);if(e instanceof tt)return this._attachedPortal=e,this.attachTemplatePortal(e);if(this.attachDomPortal&&e instanceof yn)return this._attachedPortal=e,this.attachDomPortal(e)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(e){this._disposeFn=e}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}};var xe=class extends Dt{outletElement;_appRef;_defaultInjector;constructor(e,t,n){super(),this.outletElement=e,this._appRef=t,this._defaultInjector=n}attachComponentPortal(e){let t;if(e.viewContainerRef){let n=e.injector||e.viewContainerRef.injector,o=n.get(Cn$1,null,{optional:!0})||void 0;t=e.viewContainerRef.createComponent(e.component,{index:e.viewContainerRef.length,injector:n,ngModuleRef:o,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),this.setDisposeFn(()=>t.destroy())}else{let n=this._appRef,o=e.injector||this._defaultInjector||he$1.NULL,r=o.get(ae,n.injector);t=BP(e.component,{elementInjector:o,environmentInjector:r,projectableNodes:e.projectableNodes||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0}),n.attachView(t.hostView),this.setDisposeFn(()=>{n.viewCount>0&&n.detachView(t.hostView),t.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(t)),this._attachedPortal=e,t}attachTemplatePortal(e){let t=e.viewContainerRef,n=t.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return n.rootNodes.forEach(o=>this.outletElement.appendChild(o)),n.detectChanges(),this.setDisposeFn(()=>{let o=t.indexOf(n);o!==-1&&t.remove(o)}),this._attachedPortal=e,n}attachDomPortal=e=>{let t=e.element;t.parentNode;let n=this.outletElement.ownerDocument.createComment(`dom-portal`);t.parentNode.insertBefore(n,t),this.outletElement.appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{n.parentNode&&n.parentNode.replaceChild(t,n)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(e){return e.hostView.rootNodes[0]}};var vl=(()=>{class i extends tt{constructor(){let t=b(hr$1),n=b(wi$1);super(t,n)}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdkPortal`,``]],exportAs:[`cdkPortal`],features:[ip]})}return i})();var Sn=(()=>{class i extends Dt{_moduleRef=b(Cn$1,{optional:!0});_document=b(or$1);_viewContainerRef=b(wi$1);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(t){this.hasAttached()&&!t&&!this._isInitialized||(this.hasAttached()&&super.detach(),t&&super.attach(t),this._attachedPortal=t||null)}attached=new Ve;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(t){t.setAttachedHost(this);let n=t.viewContainerRef!=null?t.viewContainerRef:this._viewContainerRef,o=n.createComponent(t.component,{index:n.length,injector:t.injector||n.injector,projectableNodes:t.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0});return n!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=t,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(t){t.setAttachedHost(this);let n=this._viewContainerRef.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=t,this._attachedRef=n,this.attached.emit(n),n}attachDomPortal=t=>{let n=t.element;n.parentNode;let o=this._document.createComment(`dom-portal`);t.setAttachedHost(this),n.parentNode.insertBefore(o,n),this._getRootNode().appendChild(n),this._attachedPortal=t,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(n,o)})};_getRootNode(){let t=this._viewContainerRef.element.nativeElement;return t.nodeType===t.ELEMENT_NODE?t:t.parentNode}static ɵfac=(()=>{let t;return function(o){return(t||(t=vm(i)))(o||i)}})();static ɵdir=jI({type:i,selectors:[[``,`cdkPortalOutlet`,``]],inputs:{portal:[0,`cdkPortalOutlet`,`portal`]},outputs:{attached:`attached`},exportAs:[`cdkPortalOutlet`],features:[ip]})}return i})();var wn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({})}return i})();var Xi=Se();function eo(i){return new Ee(i.get(kt),i.get(or$1))}var Ee=class{_viewportRuler;_previousHTMLStyles={top:``,left:``};_previousScrollPosition;_isEnabled=!1;_document;constructor(e,t){this._viewportRuler=e,this._document=t}attach(){}enable(){if(this._canBeEnabled()){let e=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=e.style.left||``,this._previousHTMLStyles.top=e.style.top||``,e.style.left=R(-this._previousScrollPosition.left),e.style.top=R(-this._previousScrollPosition.top),e.classList.add(`cdk-global-scrollblock`),this._isEnabled=!0}}disable(){if(this._isEnabled){let e=this._document.documentElement,t=this._document.body,n=e.style,o=t.style,r=n.scrollBehavior||``,a=o.scrollBehavior||``;this._isEnabled=!1,n.left=this._previousHTMLStyles.left,n.top=this._previousHTMLStyles.top,e.classList.remove(`cdk-global-scrollblock`),Xi&&(n.scrollBehavior=o.scrollBehavior=`auto`),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),Xi&&(n.scrollBehavior=r,o.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains(`cdk-global-scrollblock`)||this._isEnabled)return!1;let t=this._document.documentElement,n=this._viewportRuler.getViewportSize();return t.scrollHeight>n.height||t.scrollWidth>n.width}};function no(i,e){return new Re(i.get(Kt),i.get(Ne$1),i.get(kt),e)}var Re=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(e,t,n,o){this._scrollDispatcher=e,this._ngZone=t,this._viewportRuler=n,this._config=o}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(this._scrollSubscription)return;let e=this._scrollDispatcher.scrolled(0).pipe(Qt$1(t=>!t||!this._overlayRef.overlayElement.contains(t.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=e.subscribe(()=>{let t=this._viewportRuler.getViewportScrollPosition().top;Math.abs(t-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=e.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var $t=class{enable(){}disable(){}attach(){}};function xn(i,e){return e.some(t=>{let n=i.bottom<t.top,o=i.top>t.bottom,r=i.right<t.left,a=i.left>t.right;return n||o||r||a})}function $i(i,e){return e.some(t=>{let n=i.top<t.top,o=i.bottom>t.bottom,r=i.left<t.left,a=i.right>t.right;return n||o||r||a})}function Nn(i,e){return new Ne(i.get(Kt),i.get(kt),i.get(Ne$1),e)}var Ne=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(e,t,n,o){this._scrollDispatcher=e,this._viewportRuler=t,this._ngZone=n,this._config=o}attach(e){this._overlayRef,this._overlayRef=e}enable(){if(!this._scrollSubscription){let e=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(e).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let t=this._overlayRef.overlayElement.getBoundingClientRect(),{width:n,height:o}=this._viewportRuler.getViewportSize();xn(t,[{width:n,height:o,bottom:o,right:n,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var io=(()=>{class i{_injector=b(he$1);noop=()=>new $t;close=t=>no(this._injector,t);block=()=>eo(this._injector);reposition=t=>Nn(this._injector,t);static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var mt=class{positionStrategy;scrollStrategy=new $t;panelClass=``;hasBackdrop=!1;backdropClass=`cdk-overlay-dark-backdrop`;disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(e){if(e){let t=Object.keys(e);for(let n of t)e[n]!==void 0&&(this[n]=e[n])}}};var Ce=class{connectionPair;scrollableViewProperties;constructor(e,t){this.connectionPair=e,this.scrollableViewProperties=t}};var oo=(()=>{class i{_attachedOverlays=[];_document=b(or$1);_isAttached=!1;ngOnDestroy(){this.detach()}add(t){this.remove(t),this._attachedOverlays.push(t)}remove(t){let n=this._attachedOverlays.indexOf(t);n>-1&&this._attachedOverlays.splice(n,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(t,n,o){return o.observers.length<1?!1:t.eventPredicate?t.eventPredicate(n):!0}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var ro=(()=>{class i extends oo{_ngZone=b(Ne$1);_renderer=b(gr$1).createRenderer(null,null);_cleanupKeydown;add(t){super.add(t),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen(`body`,`keydown`,this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=t=>{let n=this._attachedOverlays;for(let o=n.length-1;o>-1;o--){let r=n[o];if(this.canReceiveEvent(r,t,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(t));break}}};static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var ao=(()=>{class i extends oo{_platform=b(y);_ngZone=b(Ne$1);_renderer=b(gr$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(t){if(super.add(t),!this._isAttached){let n=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(n,`pointerdown`,this._pointerDownListener,o),r.listen(n,`click`,this._clickListener,o),r.listen(n,`auxclick`,this._clickListener,o),r.listen(n,`contextmenu`,this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=n.style.cursor,n.style.cursor=`pointer`,this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(t=>t()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=t=>{this._pointerDownEventTarget=F(t)};_clickListener=t=>{let n=F(t),o=t.type===`click`&&this._pointerDownEventTarget?this._pointerDownEventTarget:n;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let a=r.length-1;a>-1;a--){let c=r[a],l=c._outsidePointerEvents;if(!(!c.hasAttached()||!this.canReceiveEvent(c,t,l))){if(Zi(c.overlayElement,n)||Zi(c.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>l.next(t)):l.next(t)}}};static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();function Zi(i,e){let t=typeof ShadowRoot<`u`&&ShadowRoot,n=e;for(;n;){if(n===i)return!0;n=t&&n instanceof ShadowRoot?n.host:n.parentNode}return!1}var so=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`ng-component`]],hostAttrs:[`cdk-overlay-style-loader`,``],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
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
`],encapsulation:2})}return i})();var co=(()=>{class i{_platform=b(y);_containerElement;_document=b(or$1);_styleLoader=b(B);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=`cdk-overlay-container`;if(this._platform.isBrowser||un()){let o=this._document.querySelectorAll(`.${t}[platform="server"], .${t}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let n=this._document.createElement(`div`);n.classList.add(t),un()?n.setAttribute(`platform`,`test`):this._platform.isBrowser||n.setAttribute(`platform`,`server`),this._document.body.appendChild(n),this._containerElement=n}_loadStyles(){this._styleLoader.load(so)}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var En=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(e,t,n,o){this._renderer=t,this._ngZone=n,this.element=e.createElement(`div`),this.element.classList.add(`cdk-overlay-backdrop`),this._cleanupClick=t.listen(this.element,`click`,o)}detach(){this._ngZone.runOutsideAngular(()=>{let e=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),e.style.pointerEvents=`none`,e.classList.remove(`cdk-overlay-backdrop-showing`)})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Cn(i){return i&&i.nodeType===1}var ke=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new Y;_attachments=new Y;_detachments=new Y;_positionStrategy;_scrollStrategy;_locationChanges=q.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new Y;_outsidePointerEvents=new Y;_afterNextRenderRef;constructor(e,t,n,o,r,a,c,l,u,d=!1,f,T){this._portalOutlet=e,this._host=t,this._pane=n,this._config=o,this._ngZone=r,this._keyboardDispatcher=a,this._document=c,this._location=l,this._outsideClickDispatcher=u,this._animationsDisabled=d,this._injector=f,this._renderer=T,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(e){if(this._disposed)return null;this._attachHost();let t=this._portalOutlet.attach(e);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Ay(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof t?.onDestroy==`function`&&t.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),t}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let e=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),e}dispose(){if(this._disposed)return;let e=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,e&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(e){e!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=e,this.hasAttached()&&(e.attach(this),this.updatePosition()))}updateSize(e){this._config=r(r({},this._config),e),this._updateElementSize()}setDirection(e){this._config=s(r({},this._config),{direction:e}),this._updateElementDirection()}addPanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!0)}removePanelClass(e){this._pane&&this._toggleClasses(this._pane,e,!1)}getDirection(){let e=this._config.direction;return e?typeof e==`string`?e:e.value:`ltr`}updateScrollStrategy(e){e!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=e,this.hasAttached()&&(e.attach(this),e.enable()))}_updateElementDirection(){this._host.setAttribute(`dir`,this.getDirection())}_updateElementSize(){if(!this._pane)return;let e=this._pane.style;e.width=R(this._config.width),e.height=R(this._config.height),e.minWidth=R(this._config.minWidth),e.minHeight=R(this._config.minHeight),e.maxWidth=R(this._config.maxWidth),e.maxHeight=R(this._config.maxHeight)}_togglePointerEvents(e){this._pane.style.pointerEvents=e?``:`none`}_attachHost(){if(!this._host.parentElement){let e=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Cn(e)?e.after(this._host):e?.type===`parent`?e.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let e=`cdk-overlay-backdrop-showing`;this._backdropRef?.dispose(),this._backdropRef=new En(this._document,this._renderer,this._ngZone,t=>{this._backdropClick.next(t)}),this._animationsDisabled&&this._backdropRef.element.classList.add(`cdk-overlay-backdrop-noop-animation`),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<`u`?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(e))}):this._backdropRef.element.classList.add(e)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(e,t,n){let o=st(t||[]).filter(r=>!!r);o.length&&(n?e.classList.add(...o):e.classList.remove(...o))}_detachContentWhenEmpty(){let e=!1;try{this._detachContentAfterRenderRef=Ay(()=>{e=!0,this._detachContent()},{injector:this._injector})}catch(t){if(e)throw t;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let e=this._scrollStrategy;e?.disable(),e?.detach?.()}};var qi=`cdk-overlay-connected-position-bounding-box`;var pr=/([A-Za-z%]+)$/;function kn(i,e){return new Ae(e,i.get(kt),i.get(or$1),i.get(y),i.get(co))}var Ae=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new Y;_resizeSubscription=q.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation=`global`;positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(e,t,n,o,r){this._viewportRuler=t,this._document=n,this._platform=o,this._overlayContainer=r,this.setOrigin(e)}attach(e){this._overlayRef&&this._overlayRef,this._validatePositions(),e.hostElement.classList.add(qi),this._overlayRef=e,this._boundingBox=e.hostElement,this._pane=e.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let e=this._originRect,t=this._overlayRect,n=this._viewportRect,o=this._containerRect,r=[],a;for(let c of this._preferredPositions){let l=this._getOriginPoint(e,o,c),u=this._getOverlayPoint(l,t,c),d=this._getOverlayFit(u,t,n,c);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(c,l);return}if(this._canFitWithFlexibleDimensions(d,u,n)){r.push({position:c,origin:l,overlayRect:t,boundingBoxRect:this._calculateBoundingBoxRect(l,c)});continue}(!a||a.overlayFit.visibleArea<d.visibleArea)&&(a={overlayFit:d,overlayPoint:u,originPoint:l,position:c,overlayRect:t})}if(r.length){let c=null,l=-1;for(let u of r){let d=u.boundingBoxRect.width*u.boundingBoxRect.height*(u.position.weight||1);d>l&&(l=d,c=u)}this._isPushed=!1,this._applyPosition(c.position,c.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&ut(this._boundingBox.style,{top:``,left:``,right:``,bottom:``,height:``,width:``,alignItems:``,justifyContent:``}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(qi),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let e=this._lastPosition;e?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(e,this._getOriginPoint(this._originRect,this._containerRect,e))):this.apply()}withScrollableContainers(e){return this._scrollables=e,this}withPositions(e){return this._preferredPositions=e,e.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(e){return this._viewportMargin=e,this}withFlexibleDimensions(e=!0){return this._hasFlexibleDimensions=e,this}withGrowAfterOpen(e=!0){return this._growAfterOpen=e,this}withPush(e=!0){return this._canPush=e,this}withLockedPosition(e=!0){return this._positionLocked=e,this}setOrigin(e){return this._origin=e,this}withDefaultOffsetX(e){return this._offsetX=e,this}withDefaultOffsetY(e){return this._offsetY=e,this}withTransformOriginOn(e){return this._transformOriginSelector=e,this}withPopoverLocation(e){return this._popoverLocation=e,this}getPopoverInsertionPoint(){return this._popoverLocation===`global`?null:this._popoverLocation!==`inline`?this._popoverLocation:this._origin instanceof Er$1?this._origin.nativeElement:Cn(this._origin)?this._origin:null}_getOriginPoint(e,t,n){let o;if(n.originX==`center`)o=e.left+e.width/2;else{let a=this._isRtl()?e.right:e.left,c=this._isRtl()?e.left:e.right;o=n.originX==`start`?a:c}t.left<0&&(o-=t.left);let r;return n.originY==`center`?r=e.top+e.height/2:r=n.originY==`top`?e.top:e.bottom,t.top<0&&(r-=t.top),{x:o,y:r}}_getOverlayPoint(e,t,n){let o;n.overlayX==`center`?o=-t.width/2:n.overlayX===`start`?o=this._isRtl()?-t.width:0:o=this._isRtl()?0:-t.width;let r;return n.overlayY==`center`?r=-t.height/2:r=n.overlayY==`top`?0:-t.height,{x:e.x+o,y:e.y+r}}_getOverlayFit(e,t,n,o){let r=Ji(t),{x:a,y:c}=e,l=this._getOffset(o,`x`),u=this._getOffset(o,`y`);l&&(a+=l),u&&(c+=u);let d=0-a,f=a+r.width-n.width,T=0-c,O=c+r.height-n.height,D=this._subtractOverflows(r.width,d,f),N=this._subtractOverflows(r.height,T,O),et=D*N;return{visibleArea:et,isCompletelyWithinViewport:r.width*r.height===et,fitsInViewportVertically:N===r.height,fitsInViewportHorizontally:D==r.width}}_canFitWithFlexibleDimensions(e,t,n){if(this._hasFlexibleDimensions){let o=n.bottom-t.y,r=n.right-t.x,a=Qi(this._overlayRef.getConfig().minHeight),c=Qi(this._overlayRef.getConfig().minWidth),l=e.fitsInViewportVertically||a!=null&&a<=o,u=e.fitsInViewportHorizontally||c!=null&&c<=r;return l&&u}return!1}_pushOverlayOnScreen(e,t,n){if(this._previousPushAmount&&this._positionLocked)return{x:e.x+this._previousPushAmount.x,y:e.y+this._previousPushAmount.y};let o=Ji(t),r=this._viewportRect,a=Math.max(e.x+o.width-r.width,0),c=Math.max(e.y+o.height-r.height,0),l=Math.max(r.top-n.top-e.y,0),u=Math.max(r.left-n.left-e.x,0),d=0,f=0;return o.width<=r.width?d=u||-a:d=e.x<this._getViewportMarginStart()?r.left-n.left-e.x:0,o.height<=r.height?f=l||-c:f=e.y<this._getViewportMarginTop()?r.top-n.top-e.y:0,this._previousPushAmount={x:d,y:f},{x:e.x+d,y:e.y+f}}_applyPosition(e,t){if(this._setTransformOrigin(e),this._setOverlayElementStyles(t,e),this._setBoundingBoxStyles(t,e),e.panelClass&&this._addPanelClasses(e.panelClass),this._positionChanges.observers.length){let n=this._getScrollVisibility();if(e!==this._lastPosition||!this._lastScrollVisibility||!fr(this._lastScrollVisibility,n)){let o=new Ce(e,n);this._positionChanges.next(o)}this._lastScrollVisibility=n}this._lastPosition=e,this._isInitialRender=!1}_setTransformOrigin(e){if(!this._transformOriginSelector)return;let t=this._boundingBox.querySelectorAll(this._transformOriginSelector),n,o=e.overlayY;e.overlayX===`center`?n=`center`:this._isRtl()?n=e.overlayX===`start`?`right`:`left`:n=e.overlayX===`start`?`left`:`right`;for(let r=0;r<t.length;r++)t[r].style.transformOrigin=`${n} ${o}`}_calculateBoundingBoxRect(e,t){let n=this._viewportRect,o=this._isRtl(),r,a,c;if(t.overlayY===`top`)a=e.y,r=n.height-a+this._getViewportMarginBottom();else if(t.overlayY===`bottom`)c=n.height-e.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),r=n.height-c+this._getViewportMarginTop();else{let O=Math.min(n.bottom-e.y+n.top,e.y),D=this._lastBoundingBoxSize.height;r=O*2,a=e.y-O,r>D&&!this._isInitialRender&&!this._growAfterOpen&&(a=e.y-D/2)}let l=t.overlayX===`start`&&!o||t.overlayX===`end`&&o,u=t.overlayX===`end`&&!o||t.overlayX===`start`&&o,d,f,T;if(u)T=n.width-e.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=e.x-this._getViewportMarginStart();else if(l)f=e.x,d=n.right-e.x-this._getViewportMarginEnd();else{let O=Math.min(n.right-e.x+n.left,e.x),D=this._lastBoundingBoxSize.width;d=O*2,f=e.x-O,d>D&&!this._isInitialRender&&!this._growAfterOpen&&(f=e.x-D/2)}return{top:a,left:f,bottom:c,right:T,width:d,height:r}}_setBoundingBoxStyles(e,t){let n=this._calculateBoundingBoxRect(e,t);!this._isInitialRender&&!this._growAfterOpen&&(n.height=Math.min(n.height,this._lastBoundingBoxSize.height),n.width=Math.min(n.width,this._lastBoundingBoxSize.width));let o={};if(this._hasExactPosition())o.top=o.left=`0`,o.bottom=o.right=`auto`,o.maxHeight=o.maxWidth=``,o.width=o.height=`100%`;else{let r=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;o.width=R(n.width),o.height=R(n.height),o.top=R(n.top)||`auto`,o.bottom=R(n.bottom)||`auto`,o.left=R(n.left)||`auto`,o.right=R(n.right)||`auto`,t.overlayX===`center`?o.alignItems=`center`:o.alignItems=t.overlayX===`end`?`flex-end`:`flex-start`,t.overlayY===`center`?o.justifyContent=`center`:o.justifyContent=t.overlayY===`bottom`?`flex-end`:`flex-start`,r&&(o.maxHeight=R(r)),a&&(o.maxWidth=R(a))}this._lastBoundingBoxSize=n,ut(this._boundingBox.style,o)}_resetBoundingBoxStyles(){ut(this._boundingBox.style,{top:`0`,left:`0`,right:`0`,bottom:`0`,height:``,width:``,alignItems:``,justifyContent:``})}_resetOverlayElementStyles(){ut(this._pane.style,{top:``,left:``,bottom:``,right:``,position:``,transform:``})}_setOverlayElementStyles(e,t){let n={},o=this._hasExactPosition(),r=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(o){let d=this._viewportRuler.getViewportScrollPosition();ut(n,this._getExactOverlayY(t,e,d)),ut(n,this._getExactOverlayX(t,e,d))}else n.position=`static`;let c=``,l=this._getOffset(t,`x`),u=this._getOffset(t,`y`);l&&(c+=`translateX(${l}px) `),u&&(c+=`translateY(${u}px)`),n.transform=c.trim(),a.maxHeight&&(o?n.maxHeight=R(a.maxHeight):r&&(n.maxHeight=``)),a.maxWidth&&(o?n.maxWidth=R(a.maxWidth):r&&(n.maxWidth=``)),ut(this._pane.style,n)}_getExactOverlayY(e,t,n){let o={top:``,bottom:``},r=this._getOverlayPoint(t,this._overlayRect,e);if(this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n)),e.overlayY===`bottom`)o.bottom=`${this._document.documentElement.clientHeight-(r.y+this._overlayRect.height)}px`;else o.top=R(r.y);return o}_getExactOverlayX(e,t,n){let o={left:``,right:``},r=this._getOverlayPoint(t,this._overlayRect,e);this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n));let a;if(this._isRtl()?a=e.overlayX===`end`?`left`:`right`:a=e.overlayX===`end`?`right`:`left`,a===`right`)o.right=`${this._document.documentElement.clientWidth-(r.x+this._overlayRect.width)}px`;else o.left=R(r.x);return o}_getScrollVisibility(){let e=this._getOriginRect(),t=this._pane.getBoundingClientRect(),n=this._scrollables.map(o=>o.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:$i(e,n),isOriginOutsideView:xn(e,n),isOverlayClipped:$i(t,n),isOverlayOutsideView:xn(t,n)}}_subtractOverflows(e,...t){return t.reduce((n,o)=>n-Math.max(o,0),e)}_getNarrowedViewportRect(){let e=this._document.documentElement.clientWidth,t=this._document.documentElement.clientHeight,n=this._viewportRuler.getViewportScrollPosition();return{top:n.top+this._getViewportMarginTop(),left:n.left+this._getViewportMarginStart(),right:n.left+e-this._getViewportMarginEnd(),bottom:n.top+t-this._getViewportMarginBottom(),width:e-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:t-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()===`rtl`}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(e,t){return t===`x`?e.offsetX==null?this._offsetX:e.offsetX:e.offsetY==null?this._offsetY:e.offsetY}_validatePositions(){}_addPanelClasses(e){this._pane&&st(e).forEach(t=>{t!==``&&this._appliedPanelClasses.indexOf(t)===-1&&(this._appliedPanelClasses.push(t),this._pane.classList.add(t))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(e=>{this._pane.classList.remove(e)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin==`number`?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let e=this._origin;if(e instanceof Er$1)return e.nativeElement.getBoundingClientRect();if(e instanceof Element)return e.getBoundingClientRect();let t=e.width||0,n=e.height||0;return{top:e.y,bottom:e.y+n,left:e.x,right:e.x+t,height:n,width:t}}_getContainerRect(){let e=this._overlayRef.getConfig().usePopover&&this._popoverLocation!==`global`,t=this._overlayContainer.getContainerElement();e&&(t.style.display=`block`);let n=t.getBoundingClientRect();return e&&(t.style.display=``),n}};function ut(i,e){for(let t in e)e.hasOwnProperty(t)&&(i[t]=e[t]);return i}function Qi(i){if(typeof i!=`number`&&i!=null){let[e,t]=i.split(pr);return!t||t===`px`?parseFloat(e):null}return i||null}function Ji(i){return{top:Math.floor(i.top),right:Math.floor(i.right),bottom:Math.floor(i.bottom),left:Math.floor(i.left),width:Math.floor(i.width),height:Math.floor(i.height)}}function fr(i,e){return i===e?!0:i.isOriginClipped===e.isOriginClipped&&i.isOriginOutsideView===e.isOriginOutsideView&&i.isOverlayClipped===e.isOverlayClipped&&i.isOverlayOutsideView===e.isOverlayOutsideView}var to=`cdk-global-overlay-wrapper`;function Ie(i){return new De}var De=class{_overlayRef;_cssPosition=`static`;_topOffset=``;_bottomOffset=``;_alignItems=``;_xPosition=``;_xOffset=``;_width=``;_height=``;_isDisposed=!1;attach(e){let t=e.getConfig();this._overlayRef=e,this._width&&!t.width&&e.updateSize({width:this._width}),this._height&&!t.height&&e.updateSize({height:this._height}),e.hostElement.classList.add(to),this._isDisposed=!1}top(e=``){return this._bottomOffset=``,this._topOffset=e,this._alignItems=`flex-start`,this}left(e=``){return this._xOffset=e,this._xPosition=`left`,this}bottom(e=``){return this._topOffset=``,this._bottomOffset=e,this._alignItems=`flex-end`,this}right(e=``){return this._xOffset=e,this._xPosition=`right`,this}start(e=``){return this._xOffset=e,this._xPosition=`start`,this}end(e=``){return this._xOffset=e,this._xPosition=`end`,this}width(e=``){return this._overlayRef?this._overlayRef.updateSize({width:e}):this._width=e,this}height(e=``){return this._overlayRef?this._overlayRef.updateSize({height:e}):this._height=e,this}centerHorizontally(e=``){return this.left(e),this._xPosition=`center`,this}centerVertically(e=``){return this.top(e),this._alignItems=`center`,this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement.style,{width:o,height:r,maxWidth:a,maxHeight:c}=this._overlayRef.getConfig(),l=(o===`100%`||o===`100vw`)&&(!a||a===`100%`||a===`100vw`),u=(r===`100%`||r===`100vh`)&&(!c||c===`100%`||c===`100vh`),d=this._xPosition,f=this._xOffset,T=this._overlayRef.getConfig().direction===`rtl`,O=``,D=``,N=``;l?N=`flex-start`:d===`center`?(N=`center`,T?D=f:O=f):T?d===`left`||d===`end`?(N=`flex-end`,O=f):(d===`right`||d===`start`)&&(N=`flex-start`,D=f):d===`left`||d===`start`?(N=`flex-start`,O=f):(d===`right`||d===`end`)&&(N=`flex-end`,D=f),e.position=this._cssPosition,e.marginLeft=l?`0`:O,e.marginTop=u?`0`:this._topOffset,e.marginBottom=this._bottomOffset,e.marginRight=l?`0`:D,t.justifyContent=N,t.alignItems=u?`flex-start`:this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let e=this._overlayRef.overlayElement.style,t=this._overlayRef.hostElement,n=t.style;t.classList.remove(to),n.justifyContent=n.alignItems=e.marginTop=e.marginBottom=e.marginLeft=e.marginRight=e.position=``,this._overlayRef=null,this._isDisposed=!0}};var lo=(()=>{class i{_injector=b(he$1);global(){return Ie()}flexibleConnectedTo(t){return kn(this._injector,t)}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var An=new S(`OVERLAY_DEFAULT_CONFIG`);function Zt(i,e){i.get(B).load(so);let t=i.get(co),n=i.get(or$1),o=i.get(lt),r=i.get(Ci$1),a=i.get(Ct),c=i.get(wa,null,{optional:!0})||i.get(gr$1).createRenderer(null,null),l=new mt(e),u=i.get(An,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,!n.body||!(`showPopover`in n.body)?l.usePopover=!1:l.usePopover=e?.usePopover??u;let d=n.createElement(`div`),f=n.createElement(`div`);d.id=o.getId(`cdk-overlay-`),d.classList.add(`cdk-overlay-pane`),f.appendChild(d),l.usePopover&&(f.setAttribute(`popover`,`manual`),f.classList.add(`cdk-overlay-popover`));let T=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Cn(T)?T.after(f):T?.type===`parent`?T.element.appendChild(f):t.getContainerElement().appendChild(f),new ke(new xe(d,r,i),f,d,l,i.get(Ne$1),i.get(ro),n,i.get(_e$1),i.get(ao),e?.disableAnimations??i.get(Lg,null,{optional:!0})===`NoopAnimations`,i.get(ae),c)}var uo=(()=>{class i{scrollStrategies=b(io);_positionBuilder=b(lo);_injector=b(he$1);create(t){return Zt(this._injector,t)}position(){return this._positionBuilder}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var br=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}];var gr=new S(`cdk-connected-overlay-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=b(he$1);return()=>Nn(i)}});var Rn=(()=>{class i{elementRef=b(Er$1);static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdk-overlay-origin`,``],[``,`overlay-origin`,``],[``,`cdkOverlayOrigin`,``]],exportAs:[`cdkOverlayOrigin`]})}return i})();var mo=new S(`cdk-connected-overlay-default-config`);var _r=(()=>{class i{_dir=b(Ct,{optional:!0});_injector=b(he$1);_overlayRef;_templatePortal;_backdropSubscription=q.EMPTY;_attachSubscription=q.EMPTY;_detachSubscription=q.EMPTY;_positionSubscription=q.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=b(gr);_ngZone=b(Ne$1);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(t){this._offsetX=t,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(t){this._offsetY=t,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(t){typeof t!=`string`&&this._assignConfig(t)}backdropClick=new Ve;positionChange=new Ve;attach=new Ve;detach=new Ve;overlayKeydown=new Ve;overlayOutsideClick=new Ve;constructor(){let t=b(hr$1),n=b(wi$1),o=b(mo,{optional:!0}),r=b(An,{optional:!0});this.usePopover=r?.usePopover===!1?null:`global`,this._templatePortal=new tt(t,n),this.scrollStrategy=this._scrollStrategyFactory(),o&&this._assignConfig(o)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:`ltr`}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(t){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),t.origin&&this.open&&this._position.apply()),t.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=br);let t=this._overlayRef=Zt(this._injector,this._buildConfig());this._attachSubscription=t.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=t.detachments().subscribe(()=>this.detach.emit()),t.keydownEvents().subscribe(n=>{this.overlayKeydown.next(n),n.keyCode===27&&!this.disableClose&&!ge(n)&&(n.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(n=>{let o=this._getOriginElement(),r=F(n);(!o||o!==r&&!o.contains(r))&&this.overlayOutsideClick.next(n)})}_buildConfig(){let t=this._position=this.positionStrategy||this._createPositionStrategy(),n=new mt({direction:this._dir||`ltr`,positionStrategy:t,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(n.height=this.height),(this.minWidth||this.minWidth===0)&&(n.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(n.minHeight=this.minHeight),this.backdropClass&&(n.backdropClass=this.backdropClass),this.panelClass&&(n.panelClass=this.panelClass),n}_updatePositionStrategy(t){let n=this.positions.map(o=>({originX:o.originX,originY:o.originY,overlayX:o.overlayX,overlayY:o.overlayY,offsetX:o.offsetX||this.offsetX,offsetY:o.offsetY||this.offsetY,panelClass:o.panelClass||void 0}));return t.setOrigin(this._getOrigin()).withPositions(n).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?`global`:this.usePopover)}_createPositionStrategy(){let t=kn(this._injector,this._getOrigin());return this._updatePositionStrategy(t),t}_getOrigin(){return this.origin instanceof Rn?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Rn?this.origin.elementRef.nativeElement:this.origin instanceof Er$1?this.origin.nativeElement:typeof Element<`u`&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let t=this._overlayRef;t.getConfig().hasBackdrop=this.hasBackdrop,t.updateSize({width:this._getWidth()}),t.hasAttached()||t.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=t.backdropClick().subscribe(n=>this.backdropClick.emit(n)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(Wh(()=>this.positionChange.observers.length>0)).subscribe(n=>{this._ngZone.run(()=>this.positionChange.emit(n)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(t){this.origin=t.origin??this.origin,this.positions=t.positions??this.positions,this.positionStrategy=t.positionStrategy??this.positionStrategy,this.offsetX=t.offsetX??this.offsetX,this.offsetY=t.offsetY??this.offsetY,this.width=t.width??this.width,this.height=t.height??this.height,this.minWidth=t.minWidth??this.minWidth,this.minHeight=t.minHeight??this.minHeight,this.backdropClass=t.backdropClass??this.backdropClass,this.panelClass=t.panelClass??this.panelClass,this.viewportMargin=t.viewportMargin??this.viewportMargin,this.scrollStrategy=t.scrollStrategy??this.scrollStrategy,this.disableClose=t.disableClose??this.disableClose,this.transformOriginSelector=t.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=t.hasBackdrop??this.hasBackdrop,this.lockPosition=t.lockPosition??this.lockPosition,this.flexibleDimensions=t.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=t.growAfterOpen??this.growAfterOpen,this.push=t.push??this.push,this.disposeOnNavigation=t.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=t.usePopover??this.usePopover,this.matchWidth=t.matchWidth??this.matchWidth}static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`cdk-connected-overlay`,``],[``,`connected-overlay`,``],[``,`cdkConnectedOverlay`,``]],inputs:{origin:[0,`cdkConnectedOverlayOrigin`,`origin`],positions:[0,`cdkConnectedOverlayPositions`,`positions`],positionStrategy:[0,`cdkConnectedOverlayPositionStrategy`,`positionStrategy`],offsetX:[0,`cdkConnectedOverlayOffsetX`,`offsetX`],offsetY:[0,`cdkConnectedOverlayOffsetY`,`offsetY`],width:[0,`cdkConnectedOverlayWidth`,`width`],height:[0,`cdkConnectedOverlayHeight`,`height`],minWidth:[0,`cdkConnectedOverlayMinWidth`,`minWidth`],minHeight:[0,`cdkConnectedOverlayMinHeight`,`minHeight`],backdropClass:[0,`cdkConnectedOverlayBackdropClass`,`backdropClass`],panelClass:[0,`cdkConnectedOverlayPanelClass`,`panelClass`],viewportMargin:[0,`cdkConnectedOverlayViewportMargin`,`viewportMargin`],scrollStrategy:[0,`cdkConnectedOverlayScrollStrategy`,`scrollStrategy`],open:[0,`cdkConnectedOverlayOpen`,`open`],disableClose:[0,`cdkConnectedOverlayDisableClose`,`disableClose`],transformOriginSelector:[0,`cdkConnectedOverlayTransformOriginOn`,`transformOriginSelector`],hasBackdrop:[2,`cdkConnectedOverlayHasBackdrop`,`hasBackdrop`,jP],lockPosition:[2,`cdkConnectedOverlayLockPosition`,`lockPosition`,jP],flexibleDimensions:[2,`cdkConnectedOverlayFlexibleDimensions`,`flexibleDimensions`,jP],growAfterOpen:[2,`cdkConnectedOverlayGrowAfterOpen`,`growAfterOpen`,jP],push:[2,`cdkConnectedOverlayPush`,`push`,jP],disposeOnNavigation:[2,`cdkConnectedOverlayDisposeOnNavigation`,`disposeOnNavigation`,jP],usePopover:[0,`cdkConnectedOverlayUsePopover`,`usePopover`],matchWidth:[2,`cdkConnectedOverlayMatchWidth`,`matchWidth`,jP],_config:[0,`cdkConnectedOverlay`,`_config`]},outputs:{backdropClick:`backdropClick`,positionChange:`positionChange`,attach:`attach`,detach:`detach`,overlayKeydown:`overlayKeydown`,overlayOutsideClick:`overlayOutsideClick`},exportAs:[`cdkConnectedOverlay`],features:[Xg]})}return i})();var ho=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=LI({type:i});static ɵinj=xl({providers:[uo],imports:[Z,wn,vn,vn]})}return i})();function vr(i,e){if(i&1){let t=mE();li$1(0,`div`,1)(1,`button`,2),Dp(`click`,function(){nu(t);return ru(CE().action())}),eD(2),Tc()()}if(i&2){let t=CE();nv(2),Mc(` `,t.data.action,` `)}}var yr=[`label`];function Sr(i,e){}var wr=Math.pow(2,31)-1;var qt=class{_overlayRef;instance;containerInstance;_afterDismissed=new Y;_afterOpened=new Y;_onAction=new Y;_durationTimeoutId;_dismissedByAction=!1;constructor(e,t){this._overlayRef=t,this.containerInstance=e,e._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(e){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(e,wr))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}};var po=new S(`MatSnackBarData`);var It=class{politeness=`polite`;announcementMessage=``;viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition=`center`;verticalPosition=`bottom`};var xr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`matSnackBarLabel`,``]],hostAttrs:[1,`mat-mdc-snack-bar-label`,`mdc-snackbar__label`]})}return i})();var Er=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`matSnackBarActions`,``]],hostAttrs:[1,`mat-mdc-snack-bar-actions`,`mdc-snackbar__actions`]})}return i})();var Rr=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵdir=jI({type:i,selectors:[[``,`matSnackBarAction`,``]],hostAttrs:[1,`mat-mdc-snack-bar-action`,`mdc-snackbar__action`]})}return i})();var Nr=(()=>{class i{snackBarRef=b(qt);data=b(po);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`simple-snack-bar`]],hostAttrs:[1,`mat-mdc-simple-snack-bar`],exportAs:[`matSnackBar`],decls:3,vars:2,consts:[[`matSnackBarLabel`,``],[`matSnackBarActions`,``],[`matButton`,``,`matSnackBarAction`,``,3,`click`]],template:function(n,o){n&1&&(li$1(0,`div`,0),eD(1),Tc(),iE(2,vr,3,1,`div`,1)),n&2&&(nv(),Mc(` `,o.data.message,`
`),nv(),sE(o.hasAction?2:-1))},dependencies:[Ki,xr,Er,Rr],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})}return i})();var Dn=`_mat-snack-bar-enter`;var In=`_mat-snack-bar-exit`;var Cr=(()=>{class i extends Dt{_ngZone=b(Ne$1);_elementRef=b(Er$1);_changeDetectorRef=b(PP);_platform=b(y);_animationsDisabled=$();snackBarConfig=b(It);_document=b(or$1);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=b(he$1);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new Y;_onExit=new Y;_onEnter=new Y;_animationState=`void`;_live;_label;_role;_liveElementId=b(lt).getId(`mat-snack-bar-container-live-`);constructor(){super();let t=this.snackBarConfig;t.politeness===`assertive`&&!t.announcementMessage?this._live=`assertive`:t.politeness===`off`?this._live=`off`:this._live=`polite`,this._platform.FIREFOX&&(this._live===`polite`&&(this._role=`status`),this._live===`assertive`&&(this._role=`alert`))}attachComponentPortal(t){this._assertNotAttached();let n=this._portalOutlet.attachComponentPortal(t);return this._afterPortalAttached(),n}attachTemplatePortal(t){this._assertNotAttached();let n=this._portalOutlet.attachTemplatePortal(t);return this._afterPortalAttached(),n}attachDomPortal=t=>{this._assertNotAttached();let n=this._portalOutlet.attachDomPortal(t);return this._afterPortalAttached(),n};onAnimationEnd(t){t===In?this._completeExit():t===Dn&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState=`visible`,this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?Ay(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Dn)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-snack-bar-fallback-visible`),this.onAnimationEnd(Dn)},200)))}exit(){return this._destroyed?gh(void 0):(this._ngZone.run(()=>{this._animationState=`hidden`,this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute(`mat-exit`,``),clearTimeout(this._announceTimeoutId),this._animationsDisabled?Ay(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(In)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(In),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let t=this._elementRef.nativeElement,n=this.snackBarConfig.panelClass;n&&(Array.isArray(n)?n.forEach(a=>t.classList.add(a)):t.classList.add(n)),this._exposeToModals();let o=this._label.nativeElement,r=`mdc-snackbar__label`;o.classList.toggle(r,!o.querySelector(`.${r}`))}_exposeToModals(){let t=this._liveElementId,n=this._document.querySelectorAll(`body > .cdk-overlay-container [aria-modal="true"]`);for(let o=0;o<n.length;o++){let r=n[o],a=r.getAttribute(`aria-owns`);this._trackedModals.add(r),a?a.indexOf(t)===-1&&r.setAttribute(`aria-owns`,a+` `+t):r.setAttribute(`aria-owns`,t)}}_clearFromModals(){this._trackedModals.forEach(t=>{let n=t.getAttribute(`aria-owns`);if(n){let o=n.replace(this._liveElementId,``).trim();o.length>0?t.setAttribute(`aria-owns`,o):t.removeAttribute(`aria-owns`)}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let t=this._elementRef.nativeElement,n=t.querySelector(`[aria-hidden]`),o=t.querySelector(`[aria-live]`);if(n&&o){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&n.contains(document.activeElement)&&(r=document.activeElement),n.removeAttribute(`aria-hidden`),o.appendChild(n),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static ɵfac=function(n){return new(n||i)};static ɵcmp=OI({type:i,selectors:[[`mat-snack-bar-container`]],viewQuery:function(n,o){if(n&1&&Cp(Sn,7)(yr,7),n&2){let r;SE(r=xE())&&(o._portalOutlet=r.first),SE(r=xE())&&(o._label=r.first)}},hostAttrs:[1,`mdc-snackbar`,`mat-mdc-snack-bar-container`],hostVars:6,hostBindings:function(n,o){n&1&&Dp(`animationend`,function(a){return o.onAnimationEnd(a.animationName)})(`animationcancel`,function(a){return o.onAnimationEnd(a.animationName)}),n&2&&xp(`mat-snack-bar-container-enter`,o._animationState===`visible`)(`mat-snack-bar-container-exit`,o._animationState===`hidden`)(`mat-snack-bar-container-animations-enabled`,!o._animationsDisabled)},features:[ip],decls:6,vars:3,consts:[[`label`,``],[1,`mdc-snackbar__surface`,`mat-mdc-snackbar-surface`],[1,`mat-mdc-snack-bar-label`],[`aria-hidden`,`true`],[`cdkPortalOutlet`,``]],template:function(n,o){n&1&&(li$1(0,`div`,1)(1,`div`,2,0)(3,`div`,3),ap(4,Sr,0,0,`ng-template`,4),Tc(),gp(5,`div`),Tc()()),n&2&&(nv(5),pp(`aria-live`,o._live)(`role`,o._role)(`id`,o._liveElementId))},dependencies:[Sn],styles:[`@keyframes _mat-snack-bar-enter {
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
`],encapsulation:2,changeDetection:1})}return i})();var kr=new S(`mat-snack-bar-default-options`,{providedIn:`root`,factory:()=>new It});var Te=(()=>{class i{_live=b(an);_injector=b(he$1);_breakpointObserver=b(zt);_parentSnackBar=b(i,{optional:!0,skipSelf:!0});_defaultConfig=b(kr);_animationsDisabled=$();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Nr;snackBarContainerComponent=Cr;handsetCssClass=`mat-mdc-snack-bar-handset`;get _openedSnackBarRef(){let t=this._parentSnackBar;return t?t._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(t){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=t:this._snackBarRefAtThisLevel=t}openFromComponent(t,n){return this._attach(t,n)}openFromTemplate(t,n){return this._attach(t,n)}open(t,n=``,o){let r$2=r(r({},this._defaultConfig),o);return r$2.data={message:t,action:n},r$2.announcementMessage===t&&(r$2.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r$2)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(t,n){let o=n&&n.viewContainerRef&&n.viewContainerRef.injector,r=he$1.create({parent:o||this._injector,providers:[{provide:It,useValue:n}]}),a=new At(this.snackBarContainerComponent,n.viewContainerRef,r),c=t.attach(a);return c.instance.snackBarConfig=n,c.instance}_attach(t,n){let o=r(r(r({},new It),this._defaultConfig),n),r$3=this._createOverlay(o),a=this._attachSnackBarContainer(r$3,o),c=new qt(a,r$3);if(t instanceof hr$1){let l=new tt(t,null,{$implicit:o.data,snackBarRef:c});c.instance=a.attachTemplatePortal(l)}else{let u=new At(t,void 0,this._createInjector(o,c));c.instance=a.attachComponentPortal(u).instance}return this._breakpointObserver.observe(li.HandsetPortrait).pipe(Uh(r$3.detachments())).subscribe(l=>{r$3.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),o.announcementMessage&&a._onAnnounce.subscribe(()=>{this._live.announce(o.announcementMessage,o.politeness)}),this._animateSnackBar(c,o),this._openedSnackBarRef=c,this._openedSnackBarRef}_animateSnackBar(t,n){t.afterDismissed().subscribe(()=>{this._openedSnackBarRef==t&&(this._openedSnackBarRef=null),n.announcementMessage&&this._live.clear()}),n.duration&&n.duration>0&&t.afterOpened().subscribe(()=>t._dismissAfter(n.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{t.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):t.containerInstance.enter()}_createOverlay(t){let n=new mt;n.direction=t.direction;let o=Ie(this._injector),r=t.direction===`rtl`,a=t.horizontalPosition===`left`||t.horizontalPosition===`start`&&!r||t.horizontalPosition===`end`&&r,c=!a&&t.horizontalPosition!==`center`;return a?o.left(`0`):c?o.right(`0`):o.centerHorizontally(),t.verticalPosition===`top`?o.top(`0`):o.bottom(`0`),n.positionStrategy=o,n.disableAnimations=this._animationsDisabled,Zt(this._injector,n)}_createInjector(t,n){let o=t&&t.viewContainerRef&&t.viewContainerRef.injector;return he$1.create({parent:o||this._injector,providers:[{provide:qt,useValue:n},{provide:po,useValue:t.data}]})}static ɵfac=function(n){return new(n||i)};static ɵprov=Ir$1({token:i,factory:i.ɵfac})}return i})();var Tn=(c=>(c.SUPER_ADMIN=`SUPER_ADMIN`,c.FLEET_MANAGER=`FLEET_MANAGER`,c.MECHANIC=`MECHANIC`,c.FINANCE=`FINANCE`,c.DRIVER=`DRIVER`,c.MANAGEMENT=`MANAGEMENT`,c.VIEWER=`VIEWER`,c))(Tn||{});var Mn={production:!0,apiUrl:`/fleetview/api`,apiUrlNative:`https://www.upstack.co.ke/fleetview/api`};var On=`fleetview.token`;var Qt=class extends Error{constructor(t,n){super(n);this.status=t}status};var Tt=class i{base=(U.isNativePlatform()?Mn.apiUrlNative:Mn.apiUrl).replace(/\/$/,``);onUnauthorized=null;get token(){try{return localStorage.getItem(On)}catch{return null}}set token(e){try{e?localStorage.setItem(On,e):localStorage.removeItem(On)}catch{}}get(e){return this.request(`GET`,e)}post(e,t){return this.request(`POST`,e,t)}put(e,t){return this.request(`PUT`,e,t)}async request(e,t,n){let o={Accept:`application/json`};n!==void 0&&(o[`Content-Type`]=`application/json`);let r=this.token;r&&(o.Authorization=`Bearer ${r}`);let a;try{a=await fetch(this.base+t,{method:e,headers:o,body:n===void 0?void 0:JSON.stringify(n)})}catch{throw new Qt(0,`Cannot reach the FleetView server. Check your internet connection.`)}let c=await a.text(),l=null;if(c)try{l=JSON.parse(c)}catch{throw new Qt(a.status,`The server sent an unexpected reply. Please try again.`)}if(!a.ok){let u=l?.error??`Request failed (${a.status}).`;throw a.status===401&&r&&t!==`/auth/login`&&this.onUnauthorized?.(),new Qt(a.status,u)}return l}static ɵfac=function(t){return new(t||i)};static ɵprov=me$1({token:i,factory:i.ɵfac,providedIn:`root`})};var fo=[{id:`part-cat-1`,category:`ENGINE_OIL`,name:`Engine Oil (5W-30 Synthetic, 5L)`,brand:`Shell Helix`,partNumber:`SH-5W30-5L`,specification:`5W-30 Synthetic, 5L`,defaultUnitCost:5200},{id:`part-cat-2`,category:`ENGINE_OIL`,name:`Engine Oil (15W-40 Heavy Duty, 10L)`,brand:`Shell Rimula`,partNumber:`SR-15W40-10L`,specification:`15W-40 Heavy Duty, 10L`,defaultUnitCost:9e3},{id:`part-cat-3`,category:`OIL_FILTER`,name:`Oil Filter (Passenger/Pickup)`,brand:`Toyota Genuine`,partNumber:`OF-90915-YZZD4`,specification:`Hilux 2.4/2.8L`,defaultUnitCost:1200},{id:`part-cat-4`,category:`OIL_FILTER`,name:`Oil Filter (Heavy Duty)`,brand:`Isuzu Genuine`,partNumber:`OF-8-98008305-0`,specification:`NPR Heavy Duty`,defaultUnitCost:1800},{id:`part-cat-5`,category:`AIR_FILTER`,name:`Air Filter (Passenger/Pickup)`,brand:`Toyota Genuine`,partNumber:`AF-17801-0L040`,specification:`Hilux 2.4/2.8L`,defaultUnitCost:1800},{id:`part-cat-6`,category:`AIR_FILTER`,name:`Air Filter (Heavy Duty)`,brand:`Isuzu Genuine`,partNumber:`AF-8-97365-762-0`,specification:`NPR Heavy Duty`,defaultUnitCost:2600},{id:`part-cat-7`,category:`FUEL_FILTER`,name:`Fuel Filter`,brand:`Isuzu Genuine`,partNumber:`FF-8-97319374-0`,specification:`NPR Diesel`,defaultUnitCost:2200},{id:`part-cat-8`,category:`SPARK_PLUGS`,name:`Spark Plug Set (4pc)`,brand:`NGK`,partNumber:`SP-BKR6E-11`,specification:`Standard petrol engine`,defaultUnitCost:3200},{id:`part-cat-9`,category:`COOLANT`,name:`Coolant (Long Life, 1L)`,brand:`Toyota Genuine`,partNumber:`CL-08889-80075`,specification:`Concentrate, 1L`,defaultUnitCost:1100},{id:`part-cat-10`,category:`BRAKE_PADS`,name:`Brake Pads (Front Set)`,brand:`Bosch`,partNumber:`BP-0986TB2779`,specification:`Front axle set`,defaultUnitCost:4200},{id:`part-cat-11`,category:`BRAKE_PADS`,name:`Brake Pads (Rear Set)`,brand:`Bosch`,partNumber:`BP-0986TB2891`,specification:`Rear axle set`,defaultUnitCost:5400},{id:`part-cat-12`,category:`BRAKE_DISCS`,name:`Brake Discs (Pair)`,brand:`Brembo`,partNumber:`BD-09.A755.11`,specification:`Front axle pair`,defaultUnitCost:8800},{id:`part-cat-13`,category:`BRAKE_FLUID`,name:`Brake Fluid (DOT 4, 1L)`,brand:`Castrol`,partNumber:`BF-DOT4-1L`,specification:`DOT 4, 1L`,defaultUnitCost:900},{id:`part-cat-14`,category:`TIMING_BELT`,name:`Timing Belt Kit`,brand:`Gates`,partNumber:`TB-K025667XS`,specification:`Includes tensioner + idler`,defaultUnitCost:8500},{id:`part-cat-15`,category:`TIMING_CHAIN`,name:`Timing Chain Kit`,brand:`INA`,partNumber:`TC-559004430`,specification:`Includes guides + tensioner`,defaultUnitCost:12500},{id:`part-cat-16`,category:`TRANSMISSION_FLUID`,name:`Transmission Fluid (ATF, 5L)`,brand:`Castrol`,partNumber:`TF-ATF-DX3-5L`,specification:`ATF DX III, 5L`,defaultUnitCost:3e3},{id:`part-cat-17`,category:`CLUTCH_PLATE`,name:`Clutch Plate`,brand:`Exedy`,partNumber:`CP-TYC-2044`,specification:`Diesel pickup/SUV`,defaultUnitCost:6200},{id:`part-cat-18`,category:`PRESSURE_PLATE`,name:`Pressure Plate`,brand:`Exedy`,partNumber:`PP-TYC-6044`,specification:`Diesel pickup/SUV`,defaultUnitCost:5e3},{id:`part-cat-19`,category:`RELEASE_BEARING`,name:`Release Bearing`,brand:`Exedy`,partNumber:`RB-TYC-6044`,specification:`Diesel pickup/SUV`,defaultUnitCost:3e3},{id:`part-cat-20`,category:`SHOCK_ABSORBERS`,name:`Shock Absorbers (Pair)`,brand:`KYB`,partNumber:`SA-334455`,specification:`Front axle pair`,defaultUnitCost:9600},{id:`part-cat-21`,category:`BATTERY`,name:`Battery (12V 75Ah)`,brand:`Exide`,partNumber:`BT-75D26L`,specification:`12V, 75Ah`,defaultUnitCost:12800},{id:`part-cat-22`,category:`ALTERNATOR`,name:`Alternator`,brand:`Denso`,partNumber:`AL-104210-3800`,specification:`12V 90A`,defaultUnitCost:15500},{id:`part-cat-23`,category:`STARTER_MOTOR`,name:`Starter Motor`,brand:`Denso`,partNumber:`SM-228000-6640`,specification:`12V`,defaultUnitCost:13200},{id:`part-cat-24`,category:`WIPERS`,name:`Wiper Blade Set`,brand:`Bosch`,partNumber:`WB-3397014115`,specification:`Front pair`,defaultUnitCost:1800},{id:`part-cat-25`,category:`WHEEL_BEARINGS`,name:`Wheel Bearing`,brand:`SKF`,partNumber:`WB-VKBA3454`,specification:`Front, single`,defaultUnitCost:3600},{id:`part-cat-26`,category:`BELTS`,name:`Serpentine Belt`,brand:`Gates`,partNumber:`BL-6PK1815`,specification:`Accessory drive belt`,defaultUnitCost:2400}];var bo=`2026-01-01T00:00:00.000Z`,Mt={createdAt:bo,updatedAt:bo,createdBy:`system`},{SUPER_ADMIN:Ar,FLEET_MANAGER:Pn,MECHANIC:Me,FINANCE:go,DRIVER:Oe,MANAGEMENT:_o,VIEWER:Dr}=Tn,Pe=[r({id:`course-1`,title:`Defensive Driving`,category:`DEFENSIVE_DRIVING`,description:`Hazard perception, safe following distance, night and wet-weather driving.`,durationHours:8,validityMonths:24,provider:`Kenya Driving Academy`,audience:[Oe],active:!0},Mt),r({id:`course-2`,title:`Workshop Safety`,category:`SAFETY`,description:`Lifting, jacking, PPE and hazardous fluid handling in the workshop.`,durationHours:4,validityMonths:12,provider:`Internal`,audience:[Me],active:!0},Mt),r({id:`course-3`,title:`Pre-Trip Vehicle Inspection`,category:`VEHICLE_CARE`,description:`Daily walk-around checks: tyres, fluids, lights, brakes and reporting defects.`,durationHours:2,validityMonths:12,provider:`Internal`,audience:[Oe,Me],active:!0},Mt),r({id:`course-4`,title:`First Aid & Accident Response`,category:`FIRST_AID`,description:`Scene safety, basic first aid and what to record after an accident.`,durationHours:6,validityMonths:36,provider:`Red Cross Kenya`,audience:[Oe,Me,Pn],active:!0},Mt),r({id:`course-5`,title:`Fleet Compliance Basics`,category:`COMPLIANCE`,description:`Insurance, speed governor and inspection requirements, and document renewal.`,durationHours:3,validityMonths:24,provider:`Internal`,audience:[Pn,go,_o],active:!0},Mt),r({id:`course-6`,title:`FleetView System Onboarding`,category:`SYSTEM`,description:`How to use FleetView for your role. One-time; never expires.`,durationHours:1.5,provider:`Internal`,audience:[Ar,Pn,Me,go,Oe,_o,Dr],active:!0},Mt)];var Fe=[{id:`tc-nmr-1`,vehicleModel:`NMR`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-nmr-2`,vehicleModel:`NMR`,brand:`Michelin`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:22800},{id:`tc-nmr-3`,vehicleModel:`NMR`,brand:`Triangle`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:13200},{id:`tc-nmr-4`,vehicleModel:`NMR`,brand:`Sailun`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-nmr-5`,vehicleModel:`NMR`,brand:`Windforce`,size:`650R16`,plyRating:`12PR`,defaultUnitCost:11800},{id:`tc-frr-1`,vehicleModel:`FRR`,brand:`Bridgestone`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:32500},{id:`tc-frr-2`,vehicleModel:`FRR`,brand:`Michelin`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:38900},{id:`tc-frr-3`,vehicleModel:`FRR`,brand:`Aeolus`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:21200},{id:`tc-frr-4`,vehicleModel:`FRR`,brand:`Triangle`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:19800},{id:`tc-frr-5`,vehicleModel:`FRR`,brand:`GT Radial`,size:`10.00R20`,plyRating:`16PR`,defaultUnitCost:27600},{id:`tc-nqr-1`,vehicleModel:`NQR`,brand:`Bridgestone`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:24500},{id:`tc-nqr-2`,vehicleModel:`NQR`,brand:`Yokohama`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:26800},{id:`tc-nqr-3`,vehicleModel:`NQR`,brand:`Triangle`,size:`7.50R16`,plyRating:`14PR`,defaultUnitCost:17200},{id:`tc-nqr-4`,vehicleModel:`NQR`,brand:`Windforce`,size:`7.50R16`,plyRating:`14PR`,defaultUnitCost:15600},{id:`tc-nqr-5`,vehicleModel:`NQR`,brand:`Sailun`,size:`8.25R16`,plyRating:`14PR`,defaultUnitCost:18400},{id:`tc-probox-1`,vehicleModel:`Probox`,brand:`Bridgestone`,size:`175/70R14`,defaultUnitCost:7200},{id:`tc-probox-2`,vehicleModel:`Probox`,brand:`Dunlop`,size:`175/70R14`,defaultUnitCost:6800},{id:`tc-probox-3`,vehicleModel:`Probox`,brand:`Yokohama`,size:`175/65R14`,defaultUnitCost:8100},{id:`tc-probox-4`,vehicleModel:`Probox`,brand:`Maxxis`,size:`165R13`,defaultUnitCost:5400},{id:`tc-probox-5`,vehicleModel:`Probox`,brand:`Duraturn`,size:`175/70R14`,defaultUnitCost:5900},{id:`tc-hd65-1`,vehicleModel:`HD65`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-hd65-2`,vehicleModel:`HD65`,brand:`Hankook`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:21600},{id:`tc-hd65-3`,vehicleModel:`HD65`,brand:`Triangle`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:14800},{id:`tc-hd65-4`,vehicleModel:`HD65`,brand:`Aeolus`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:13600},{id:`tc-hd65-5`,vehicleModel:`HD65`,brand:`Sailun`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-mighty-1`,vehicleModel:`Mighty`,brand:`Bridgestone`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:24500},{id:`tc-mighty-2`,vehicleModel:`Mighty`,brand:`Hankook`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:25800},{id:`tc-mighty-3`,vehicleModel:`Mighty`,brand:`GT Radial`,size:`825R16`,plyRating:`16PR`,defaultUnitCost:19200},{id:`tc-mighty-4`,vehicleModel:`Mighty`,brand:`Windforce`,size:`825R16`,plyRating:`16PR`,defaultUnitCost:16800},{id:`tc-mighty-5`,vehicleModel:`Mighty`,brand:`Triangle`,size:`8.25R16`,plyRating:`16PR`,defaultUnitCost:19800},{id:`tc-bolero-1`,vehicleModel:`Bolero`,brand:`MRF`,size:`235/70R16`,defaultUnitCost:13500},{id:`tc-bolero-2`,vehicleModel:`Bolero`,brand:`Bridgestone`,size:`235/70R16`,defaultUnitCost:16800},{id:`tc-bolero-3`,vehicleModel:`Bolero`,brand:`Apollo`,size:`205R16`,defaultUnitCost:10200},{id:`tc-bolero-4`,vehicleModel:`Bolero`,brand:`Triangle`,size:`235/70R16`,defaultUnitCost:11400},{id:`tc-bolero-5`,vehicleModel:`Bolero`,brand:`Windforce`,size:`205R16`,defaultUnitCost:8600},{id:`tc-hilux-1`,vehicleModel:`Hilux`,brand:`Bridgestone`,size:`265/65R17`,defaultUnitCost:18500},{id:`tc-hilux-2`,vehicleModel:`Hilux`,brand:`Michelin`,size:`265/65R17`,defaultUnitCost:22400},{id:`tc-hilux-3`,vehicleModel:`Hilux`,brand:`Yokohama`,size:`265/65R17`,defaultUnitCost:19800},{id:`tc-hilux-4`,vehicleModel:`Hilux`,brand:`Triangle`,size:`265/65R17`,defaultUnitCost:12800},{id:`tc-npr-1`,vehicleModel:`NPR`,brand:`Bridgestone`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:19500},{id:`tc-npr-2`,vehicleModel:`NPR`,brand:`Sailun`,size:`750R16`,plyRating:`14PR`,defaultUnitCost:12500},{id:`tc-npr-3`,vehicleModel:`NPR`,brand:`Triangle`,size:`7.00R16`,plyRating:`14PR`,defaultUnitCost:14800},{id:`tc-lc-1`,vehicleModel:`Land Cruiser`,brand:`Bridgestone`,size:`265/65R17`,defaultUnitCost:18500},{id:`tc-lc-2`,vehicleModel:`Land Cruiser`,brand:`Michelin`,size:`285/65R17`,defaultUnitCost:27600},{id:`tc-lc-3`,vehicleModel:`Land Cruiser`,brand:`Goodyear`,size:`265/65R17`,defaultUnitCost:23400},{id:`tc-nv350-1`,vehicleModel:`NV350`,brand:`Bridgestone`,size:`195R14C`,defaultUnitCost:10800},{id:`tc-nv350-2`,vehicleModel:`NV350`,brand:`Dunlop`,size:`195R14C`,defaultUnitCost:9600},{id:`tc-nv350-3`,vehicleModel:`NV350`,brand:`Maxxis`,size:`195R15C`,defaultUnitCost:8900}];var Le=class i{api=b(Tt);snackBar=b(Te);loaded=ko$1(!1);pendingSaves=ko$1(0);usersSubject=new xn$1([]);vehiclesSubject=new xn$1([]);departmentsSubject=new xn$1([]);driversSubject=new xn$1([]);mechanicsSubject=new xn$1([]);garagesSubject=new xn$1([]);notificationsSubject=new xn$1([]);mileageRecordsSubject=new xn$1([]);tripsSubject=new xn$1([]);fuelTransactionsSubject=new xn$1([]);serviceRecordsSubject=new xn$1([]);repairsSubject=new xn$1([]);tyresSubject=new xn$1([]);insurancePoliciesSubject=new xn$1([]);insuranceClaimsSubject=new xn$1([]);expensesSubject=new xn$1([]);documentsSubject=new xn$1([]);tyreCatalogSubject=new xn$1(Fe);speedGovernorsSubject=new xn$1([]);trainingCoursesSubject=new xn$1(Pe);trainingRecordsSubject=new xn$1([]);approvalsSubject=new xn$1([]);subjects={vehicles:this.vehiclesSubject,departments:this.departmentsSubject,drivers:this.driversSubject,mechanics:this.mechanicsSubject,garages:this.garagesSubject,notifications:this.notificationsSubject,mileageRecords:this.mileageRecordsSubject,trips:this.tripsSubject,fuelTransactions:this.fuelTransactionsSubject,serviceRecords:this.serviceRecordsSubject,repairs:this.repairsSubject,tyres:this.tyresSubject,tyreCatalog:this.tyreCatalogSubject,insurancePolicies:this.insurancePoliciesSubject,insuranceClaims:this.insuranceClaimsSubject,speedGovernors:this.speedGovernorsSubject,expenses:this.expensesSubject,documents:this.documentsSubject,trainingCourses:this.trainingCoursesSubject,trainingRecords:this.trainingRecordsSubject,approvals:this.approvalsSubject};users$=this.usersSubject.asObservable();vehicles$=this.vehiclesSubject.asObservable();departments$=this.departmentsSubject.asObservable();drivers$=this.driversSubject.asObservable();mechanics$=this.mechanicsSubject.asObservable();garages$=this.garagesSubject.asObservable();notifications$=this.notificationsSubject.asObservable();mileageRecords$=this.mileageRecordsSubject.asObservable();trips$=this.tripsSubject.asObservable();fuelTransactions$=this.fuelTransactionsSubject.asObservable();serviceRecords$=this.serviceRecordsSubject.asObservable();repairs$=this.repairsSubject.asObservable();tyres$=this.tyresSubject.asObservable();insurancePolicies$=this.insurancePoliciesSubject.asObservable();insuranceClaims$=this.insuranceClaimsSubject.asObservable();expenses$=this.expensesSubject.asObservable();documents$=this.documentsSubject.asObservable();approvals$=this.approvalsSubject.asObservable();async load(){let e=await this.api.get(`/data`);this.usersSubject.next(e.users??[]);for(let t of Object.keys(this.subjects)){let n=e[t]??[];t===`tyreCatalog`?this.subjects[t].next([...Fe,...n]):t===`trainingCourses`?this.subjects[t].next(Ir(Pe,n)):this.subjects[t].next(n)}this.loaded.set(!0)}clear(){this.usersSubject.next([]);for(let e of Object.keys(this.subjects))e===`tyreCatalog`?this.subjects[e].next(Fe):e===`trainingCourses`?this.subjects[e].next(Pe):this.subjects[e].next([]);this.loaded.set(!1)}get users(){return this.usersSubject.value}get vehicles(){return this.vehiclesSubject.value}get drivers(){return this.driversSubject.value}get mechanics(){return this.mechanicsSubject.value}get approvals(){return this.approvalsSubject.value}get trainingCourses(){return this.trainingCoursesSubject.value}get trainingRecords(){return this.trainingRecordsSubject.value}get garages(){return this.garagesSubject.value}get departments(){return this.departmentsSubject.value}get mileageRecords(){return this.mileageRecordsSubject.value}get trips(){return this.tripsSubject.value}get fuelTransactions(){return this.fuelTransactionsSubject.value}get serviceRecords(){return this.serviceRecordsSubject.value}get repairs(){return this.repairsSubject.value}get tyres(){return this.tyresSubject.value}get insurancePolicies(){return this.insurancePoliciesSubject.value}get insuranceClaims(){return this.insuranceClaimsSubject.value}get expenses(){return this.expensesSubject.value}get documents(){return this.documentsSubject.value}get partsCatalog(){return fo}get tyreCatalog(){return this.tyreCatalogSubject.value}get speedGovernors(){return this.speedGovernorsSubject.value}get notifications(){return this.notificationsSubject.value}findUserByEmail(e){return this.usersSubject.value.find(t=>t.email.toLowerCase()===e.toLowerCase())}findUserById(e){return this.usersSubject.value.find(t=>t.id===e)}addVehicle(e){this.create(`vehicles`,e)}updateVehicle(e){this.update(`vehicles`,e)}addRepair(e){this.create(`repairs`,e)}addFuelTransaction(e){this.create(`fuelTransactions`,e)}addMileageRecord(e){this.create(`mileageRecords`,e)}addTrip(e){this.create(`trips`,e)}addServiceRecord(e){this.create(`serviceRecords`,e)}addTyre(e){this.create(`tyres`,e)}addInsurancePolicy(e){this.create(`insurancePolicies`,e)}addExpense(e){this.create(`expenses`,e)}addSpeedGovernor(e){this.create(`speedGovernors`,e)}addMechanic(e){this.create(`mechanics`,e)}addDriver(e){this.create(`drivers`,e)}addGarage(e){this.create(`garages`,e)}addDocument(e){this.create(`documents`,e)}addTyreCatalogItem(e){this.create(`tyreCatalog`,e)}addTrainingCourse(e){this.create(`trainingCourses`,e)}addTrainingRecord(e){this.create(`trainingRecords`,e)}addApproval(e){this.create(`approvals`,e,!0)}updateApproval(e){this.update(`approvals`,e)}markNotificationRead(e){let t=this.notificationsSubject.value.find(n=>n.id===e);t&&!t.read&&this.update(`notifications`,s(r({},t),{read:!0}))}markAllNotificationsRead(e){let t=this.notificationsSubject.value;this.notificationsSubject.next(t.map(n=>n.userId===e?s(r({},n),{read:!0}):n)),this.track(this.api.post(`/notifications/read-all`),()=>this.notificationsSubject.next(t))}upsertUser(e){let t=this.usersSubject.value,n=t.some(o=>o.id===e.id);this.usersSubject.next(n?t.map(o=>o.id===e.id?e:o):[...t,e])}create(e,t,n=!1){let o=this.subjects[e],r=o.value;o.next(n?[t,...r]:[...r,t]),this.track(this.api.post(`/records/${e}`,t),()=>o.next(o.value.filter(a=>a.id!==t.id)))}update(e,t){let n=this.subjects[e],o=n.value.find(r=>r.id===t.id);n.next(n.value.map(r=>r.id===t.id?t:r)),this.track(this.api.put(`/records/${e}/${encodeURIComponent(t.id)}`,t),()=>{o&&n.next(n.value.map(r=>r.id===t.id?o:r))})}track(e,t){this.pendingSaves.update(n=>n+1),e.catch(n=>{t(),this.snackBar.open(`Not saved: ${n.message}`,`OK`,{duration:8e3})}).finally(()=>this.pendingSaves.update(n=>n-1))}static ɵfac=function(t){return new(t||i)};static ɵprov=me$1({token:i,factory:i.ɵfac,providedIn:`root`})};function Ir(i,e){let t=new Set(e.map(n=>n.id));return[...i.filter(n=>!t.has(n.id)),...e]}function mu(i,e){let t=e?.injector??b(he$1),n=new Rn$1(1),o=bu$1(()=>{let r;try{r=i()}catch(a){zp(()=>n.error(a));return}zp(()=>n.next(r))},{injector:t,manualCleanup:!0});return t.get(ge$1).onDestroy(()=>{o.destroy(),n.complete()}),n.asObservable()}function Fn(i,e){let n=!e?.manualCleanup?e?.injector?.get(ge$1)??b(ge$1):null,o=Tr(e?.equal),r;e?.requireSync?r=ko$1({kind:0},{equal:o}):r=ko$1({kind:1,value:e?.initialValue},{equal:o});let a,c=i.subscribe({next:l=>r.set({kind:1,value:l}),error:l=>{r.set({kind:2,error:l}),a?.()},complete:()=>{a?.()}});if(e?.requireSync&&r().kind===0)throw new M(601,!1);return a=n?.onDestroy(c.unsubscribe.bind(c)),TD(()=>{let l=r();switch(l.kind){case 1:return l.value;case 2:throw l.error;case 0:throw new M(601,!1)}},{equal:e?.equal})}function Tr(i=Object.is){return(e,t)=>e.kind===1&&t.kind===1&&i(e.value,t.value)}function vo(i){let e=t=>String(t).padStart(2,`0`);return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())}`}function Be(){return vo(new Date)}function fu(){return Be().slice(0,8)+`01`}function bu(i,e){let t=new Date(`${i}T00:00:00`);return t.setDate(t.getDate()+e),vo(t)}var yo=[{id:`STARTER`,name:`Starter`,priceMonthly:0,maxVehicles:5,maxUsers:3,features:[`Vehicles, fuel, service and repairs`,`Basic reports`,`Approvals`]},{id:`GROWTH`,name:`Growth`,priceMonthly:4900,maxVehicles:25,maxUsers:15,features:[`Everything in Starter`,`Webhooks`,`PDF report export`,`Training records`]},{id:`BUSINESS`,name:`Business`,priceMonthly:14900,maxVehicles:100,maxUsers:Infinity,features:[`Everything in Growth`,`Unlimited users`,`Priority support`]}];var So=class i{store=b(Le);api=b(Tt);snackBar=b(Te);router=b(Ce$2);plans=yo;organization=ko$1({id:``,name:``,createdAt:``});subscription=ko$1({organizationId:``,planId:`STARTER`,status:`TRIALING`,cancelAtPeriodEnd:!1});suspended=ko$1(!1);requestedPlan=ko$1(null);vehicles=Fn(this.store.vehicles$,{initialValue:this.store.vehicles});users=Fn(this.store.users$,{initialValue:this.store.users});vehicleCount=TD(()=>this.vehicles().length);userCount=TD(()=>this.users().filter(e=>!e.platformAdmin).length);effectivePlan=TD(()=>{let e=this.subscription(),t=Be(),n=e.status===`TRIALING`&&!!e.trialEndsAt&&e.trialEndsAt<t||e.cancelAtPeriodEnd&&!!e.currentPeriodEnd&&e.currentPeriodEnd<t||e.status===`ACTIVE`&&!!e.currentPeriodEnd&&e.currentPeriodEnd<t||e.status===`CANCELED`;return this.planById(n?`STARTER`:e.planId)});trialDaysLeft=TD(()=>{let e=this.subscription();if(e.status!==`TRIALING`||!e.trialEndsAt)return null;let t=new Date(`${e.trialEndsAt}T00:00:00`).getTime()-new Date(`${Be()}T00:00:00`).getTime();return Math.max(0,Math.round(t/864e5))});canAddVehicle=TD(()=>!this.suspended()&&this.vehicleCount()<this.effectivePlan().maxVehicles);canAddUser=TD(()=>!this.suspended()&&this.userCount()<this.effectivePlan().maxUsers);applyCompany(e){this.organization.set(e.organization),this.subscription.set(s(r({},e.subscription),{trialEndsAt:e.subscription.trialEndsAt??void 0,currentPeriodEnd:e.subscription.currentPeriodEnd??void 0})),this.suspended.set(e.suspended),this.requestedPlan.set(e.requestedPlan)}requireCapacity(e){if(e===`vehicle`?this.canAddVehicle():this.canAddUser())return!0;let t=this.suspended()?`This company is suspended. Contact Upstack to add more.`:`Your ${this.effectivePlan().name} plan limit for ${e}s is reached.`;return this.snackBar.open(t,`Upgrade`,{duration:6e3}).onAction().subscribe(()=>this.router.navigateByUrl(`/billing`)),!1}planById(e){return this.plans.find(t=>t.id===e)??this.plans[0]}async requestPlan(e,t=``){let n=this.planById(e);if(this.vehicleCount()>n.maxVehicles)return{ok:!1,error:`You have ${this.vehicleCount()} vehicles; ${n.name} allows ${n.maxVehicles}.`};if(this.userCount()>n.maxUsers)return{ok:!1,error:`You have ${this.userCount()} users; ${n.name} allows ${n.maxUsers}.`};try{let o=await this.api.post(`/company/upgrade-request`,{planId:e,message:t});return this.applyCompany(o),{ok:!0}}catch(o){return{ok:!1,error:o.message}}}async renameCompany(e){try{return this.applyCompany(await this.api.put(`/company`,{name:e})),{ok:!0}}catch(t){return{ok:!1,error:t.message}}}static ɵfac=function(t){return new(t||i)};static ɵprov=me$1({token:i,factory:i.ɵfac,providedIn:`root`})};export{ke as $,Ui as A,_r as B,Ro as C,Te as D,So as E,Yo as F,co as G,bu as H,Z as I,eo as J,dc as K,Zs as L,Vo as M,Vs as N,Tn as O,Vt as P,jo as Q,Zt as R,Rn as S,Sn as T,ce as U,an as V,cn as W,ge as X,fu as Y,ho as Z,Le as _,yo as _t,Be as a,mr as at,Qt as b,Eo as c,nr as ct,Gi as d,st as dt,kn as et,Ie as f,tt as ft,L as g,y as gt,Kt as h,wn as ht,B as i,lt as it,Ut as j,Tt as k,F as l,pe as lt,Ki as m,vl as mt,An as n,le as nt,Ct as o,mt as ot,Is as p,ue as pt,dr as q,At as r,li as rt,Dt as s,mu as st,$ as t,kt as tt,Fn as u,sn as ut,Ma as v,zt as vt,Si as w,Ri as x,Nn as y,_n as z};