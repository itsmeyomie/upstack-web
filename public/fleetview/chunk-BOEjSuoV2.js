import{$n as pi,$t as _a,Ar as yD,At as Tu,C as ED,Ct as Sl,D as FE,Dn as iD,E as Ep,Er as xe$1,Et as Tm,H as Ih,I as HI,J as Kt$1,K,Kn as nl,Ln as kE,Mn as jh,On as jI,Ot as Tp,Pn as jo,Rn as kh,Sn as gE,Sr as wp,Tn as hp,Ut as Xt$1,Y as LE,Yn as op,_n as ei,an as av,bt as SE,ct as Py,d as Be,dr as tl,er as pp,fr as tu,g as Cc,gt as RE,hn as dE,jr as ye$1,k as Fh,kt as Tr,lr as sr,mt as Qh,nr as qP,on as b,pr as uE,qn as nu,s as AE,st as Pp,tn as _e,tt as Np,vt as S,wn as hE,wt as Sp,xn as fp,xt as Sc,y as DE,yr as wD,yt as SD,z as Hi}from"./chunk-pwT66qsS.js";import{t as d}from"./chunk-Z_y1hBA4.js";import"./chunk-Dy6ybIhh.js";import{d as ja,f as ne$1,l as dn,m as q,t as Ce,u as fr}from"./chunk-C6Flyyz2.js";import{$ as Zn,At as wc,Ct as q$1,Dt as tr,N as Nr,Nt as yi,Ot as ve$1,Q as Ye,U as Rn,V as Q,Z as Wt$1,b as It$1,d as Fi,ht as je,j as Mt$1,jt as xe$2,kt as w,o as Cr,ot as em,tt as be$1}from"./chunk-vKOT7Rpa.js";import{t as y}from"./chunk-LpMblm8Z.js";import{a as f,c as s,i as R,l as u,n as L,o as i,p as G,r as N,s as p,u as v}from"./main-GMPCICQ7.js";import{n as mt,t as Yt$1}from"./chunk-BfLYhjRu.js";import{t as i$1}from"./chunk-Bvc7kyNn.js";import"./chunk-CGfMwSkN2.js";import{t as $}from"./chunk-DWous-mE2.js";import{t as c}from"./chunk-B4cKHEP02.js";import{i as Lt$1,n as G$1,r as I,t as Bt$1}from"./chunk-Bvg9HNne2.js";var gt=(()=>{class i{get vertical(){return this._vertical}set vertical(e){this._vertical=wc(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=wc(e)}_inset=!1;static ɵfac=function(t){return new(t||i)};static ɵcmp=jI({type:i,selectors:[[`mat-divider`]],hostAttrs:[`role`,`separator`,1,`mat-divider`],hostVars:7,hostBindings:function(t,n){t&2&&(fp(`aria-orientation`,n.vertical?`vertical`:`horizontal`),Sp(`mat-divider-vertical`,n.vertical)(`mat-divider-horizontal`,!n.vertical)(`mat-divider-inset`,n.inset))},inputs:{vertical:`vertical`,inset:`inset`},decls:0,vars:0,template:function(t,n){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-top-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-right-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2})}return i})();var ft=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Q]})}return i})();var ie=[`*`];var Dt=[`content`];var vt=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`];var bt=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function Pt(i,r){if(i&1){let e=DE();pi(0,`div`,1),Ep(`click`,function(){tu(e);return nu(SE()._onBackdropClicked())}),Cc()}if(i&2)Sp(`mat-drawer-shown`,SE()._isShowingBackdrop())}function Et(i,r){i&1&&(pi(0,`mat-drawer-content`),RE(1,2),Cc())}function Tt(i,r){if(i&1){let e=DE();pi(0,`div`,1),Ep(`click`,function(){tu(e);return nu(SE()._onBackdropClicked())}),Cc()}if(i&2)Sp(`mat-drawer-shown`,SE()._isShowingBackdrop())}function It(i,r){i&1&&(pi(0,`mat-sidenav-content`),RE(1,2),Cc())}var Ft=`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`;var Bt=new S(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var we=new S(`MAT_DRAWER_CONTAINER`);var U=(()=>{class i extends Cr{_platform=b(w);_changeDetectorRef=b(qP);_element=b(Tr);_ngZone=b(xe$1);_isInert=!1;_container=b(be);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(jh(50),Xt$1(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let t=this._element.nativeElement;this._isInert=e,e?t.setAttribute(`inert`,`true`):t.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:t}=this._container;return e!=null&&e.mode!==`over`&&e.opened||t!=null&&t.mode!==`over`&&t.opened}static ɵfac=(()=>{let e;return function(n){return(e||(e=Tm(i)))(n||i)}})();static ɵcmp=jI({type:i,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(t,n){t&2&&(Np(`margin-left`,n._container._contentMargins.left,`px`)(`margin-right`,n._container._contentMargins.right,`px`),Sp(`mat-drawer-content-hidden`,n._shouldBeHidden()))},features:[yD([{provide:Cr,useExisting:i}]),op],ngContentSelectors:ie,decls:1,vars:0,template:function(t,n){t&1&&(AE(),RE(0))},encapsulation:2})}return i})();var ve=(()=>{class i{_elementRef=b(Tr);_focusTrapFactory=b(tr);_focusMonitor=b(ve$1);_platform=b(w);_ngZone=b(xe$1);_renderer=b(_a);_interactivityChecker=b(Fi);_doc=b(sr);_isAnimating=!1;_container=b(we,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e===`end`?`end`:`start`,e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=wc(e)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(e){(e===`true`||e===`false`||e==null)&&(e=wc(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(wc(e))}_opened=jo(!1);_openedVia=null;_animationStarted=new K;_animationEnd=new K;openedChange=new Be(!0);_openedStream=this.openedChange.pipe(Kt$1(e=>e),_e(()=>{}));openedStart=this._animationStarted.pipe(Kt$1(()=>this.opened),Hi(void 0));_closedStream=this.openedChange.pipe(Kt$1(e=>!e),_e(()=>{}));closedStart=this._animationStarted.pipe(Kt$1(()=>!this.opened),Hi(void 0));_destroyed=new K;onPositionChanged=new Be;_content;_modeChanged=new K;_injector=b(ye$1);_changeDetectorRef=b(qP);constructor(){this.openedChange.pipe(Qh(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,t=this._elementRef.nativeElement;return[e.listen(t,`keydown`,n=>{n.keyCode===27&&!this.disableClose&&!xe$2(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),e.listen(t,`transitionend`,this._handleTransitionEvent),e.listen(t,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,t){let n=this._elementRef.nativeElement.querySelector(e);n&&(this._interactivityChecker.isFocusable(n)||(n.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let c=()=>{g(),kt(),n.removeAttribute(`tabindex`)},g=this._renderer.listen(n,`blur`,c),kt=this._renderer.listen(n,`mousedown`,c)})),n.focus(t))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:Py(()=>{let t=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(t)&&typeof e.focus==`function`&&e.focus(t)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(e){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(e=!this.opened,t){e&&t&&(this._openedVia=t);let n=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||`program`);return e||(this._openedVia=null),n}_setOpen(e,t,n){return e===this.opened?Promise.resolve(e?`open`:`close`):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,e),!e&&t&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(c=>{this.openedChange.pipe(Xt$1(1)).subscribe(g=>c(g?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){e!==this._isAnimating&&(this._isAnimating=e,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,e))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let t=this._elementRef.nativeElement,n=t.parentNode;e===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),n.insertBefore(this._anchor,t)),n.appendChild(t)):this._anchor&&this._anchor.parentNode.insertBefore(t,this._anchor)}_handleTransitionEvent=e=>{let t=this._elementRef.nativeElement;e.target===t&&this._ngZone.run(()=>{e.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static ɵfac=function(t){return new(t||i)};static ɵcmp=jI({type:i,selectors:[[`mat-drawer`]],viewQuery:function(t,n){if(t&1&&Tp(Dt,5),t&2){let c;kE(c=LE())&&(n._content=c.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(t,n){t&2&&(fp(`align`,null)(`tabIndex`,n.mode!==`side`?`-1`:null),Np(`visibility`,!n._container&&!n.opened?`hidden`:null),Sp(`mat-drawer-end`,n.position===`end`)(`mat-drawer-over`,n.mode===`over`)(`mat-drawer-push`,n.mode===`push`)(`mat-drawer-side`,n.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:ie,decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(t,n){t&1&&(AE(),pi(0,`div`,1,0),RE(2),Cc())},dependencies:[Cr],encapsulation:2})}return i})();var be=(()=>{class i{_dir=b(Mt$1,{optional:!0});_element=b(Tr);_ngZone=b(xe$1);_changeDetectorRef=b(qP);_animationDisabled=q$1();_transitionsEnabled=!1;_allDrawers;_drawers=new ei;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=wc(e)}_autosize=b(Bt);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:wc(e)}_backdropOverride=null;backdropClick=new Be;_start=null;_end=null;_left=null;_right=null;_destroyed=new K;_doCheckSubject=new K;_contentMargins={left:null,right:null};_contentMarginChanges=new K;get scrollable(){return this._userContent||this._content}_injector=b(ye$1);constructor(){let e=b(w),t=b(It$1);this._dir?.change.pipe(Qh(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),t.change().pipe(Qh(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(tl(this._allDrawers),Qh(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(t=>!t._container||t._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(tl(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Fh(10),Qh(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,t=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)e+=this._left._getWidth();else if(this._left.mode==`push`){let n=this._left._getWidth();e+=n,t-=n}}if(this._right&&this._right.opened){if(this._right.mode==`side`)t+=this._right._getWidth();else if(this._right.mode==`push`){let n=this._right._getWidth();t+=n,e-=n}}e=e||null,t=t||null,(e!==this._contentMargins.left||t!==this._contentMargins.right)&&(this._contentMargins={left:e,right:t},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(Qh(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!==`side`&&e.openedChange.pipe(Qh(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(Qh(this._drawers.changes)).subscribe(()=>{Py({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(Qh(kh(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let t=this._element.nativeElement.classList,n=`mat-drawer-container-has-open`;e?t.add(n):t.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position==`end`?(this._end,this._end=e):(this._start,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!==`side`:this._backdropOverride}static ɵfac=function(t){return new(t||i)};static ɵcmp=jI({type:i,selectors:[[`mat-drawer-container`]],contentQueries:function(t,n,c){if(t&1&&wp(c,U,5)(c,ve,5),t&2){let g;kE(g=LE())&&(n._content=g.first),kE(g=LE())&&(n._allDrawers=g)}},viewQuery:function(t,n){if(t&1&&Tp(U,5),t&2){let c;kE(c=LE())&&(n._userContent=c.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(t,n){t&2&&Sp(`mat-drawer-container-explicit-backdrop`,n._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[yD([{provide:we,useExisting:i}])],ngContentSelectors:bt,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(t,n){t&1&&(AE(vt),uE(0,Pt,1,2,`div`,0),RE(1),RE(2,1),uE(3,Et,2,0,`mat-drawer-content`)),t&2&&(dE(n.hasBackdrop?0:-1),av(3),dE(n._content?-1:3))},dependencies:[U],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})}return i})();var ne=(()=>{class i extends U{static ɵfac=(()=>{let e;return function(n){return(e||(e=Tm(i)))(n||i)}})();static ɵcmp=jI({type:i,selectors:[[`mat-sidenav-content`]],hostAttrs:[1,`mat-drawer-content`,`mat-sidenav-content`],features:[yD([{provide:Cr,useExisting:i},{provide:U,useExisting:i}]),op],ngContentSelectors:ie,decls:1,vars:0,template:function(t,n){t&1&&(AE(),RE(0))},encapsulation:2})}return i})();var xe=(()=>{class i extends ve{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=wc(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=be$1(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=be$1(e)}_fixedBottomGap=0;static ɵfac=(()=>{let e;return function(n){return(e||(e=Tm(i)))(n||i)}})();static ɵcmp=jI({type:i,selectors:[[`mat-sidenav`]],hostAttrs:[1,`mat-drawer`,`mat-sidenav`],hostVars:16,hostBindings:function(t,n){t&2&&(fp(`tabIndex`,n.mode!==`side`?`-1`:null)(`align`,null),Np(`top`,n.fixedInViewport?n.fixedTopGap:null,`px`)(`bottom`,n.fixedInViewport?n.fixedBottomGap:null,`px`),Sp(`mat-drawer-end`,n.position===`end`)(`mat-drawer-over`,n.mode===`over`)(`mat-drawer-push`,n.mode===`push`)(`mat-drawer-side`,n.mode===`side`)(`mat-sidenav-fixed`,n.fixedInViewport))},inputs:{fixedInViewport:`fixedInViewport`,fixedTopGap:`fixedTopGap`,fixedBottomGap:`fixedBottomGap`},exportAs:[`matSidenav`],features:[yD([{provide:ve,useExisting:i}]),op],ngContentSelectors:ie,decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(t,n){t&1&&(AE(),pi(0,`div`,1,0),RE(2),Cc())},dependencies:[Cr],encapsulation:2})}return i})();var wt=(()=>{class i extends be{_allDrawers=void 0;_content=void 0;static ɵfac=(()=>{let e;return function(n){return(e||(e=Tm(i)))(n||i)}})();static ɵcmp=jI({type:i,selectors:[[`mat-sidenav-container`]],contentQueries:function(t,n,c){if(t&1&&wp(c,ne,5)(c,xe,5),t&2){let g;kE(g=LE())&&(n._content=g.first),kE(g=LE())&&(n._allDrawers=g)}},hostAttrs:[1,`mat-drawer-container`,`mat-sidenav-container`],hostVars:2,hostBindings:function(t,n){t&2&&Sp(`mat-drawer-container-explicit-backdrop`,n._backdropOverride)},exportAs:[`matSidenavContainer`],features:[yD([{provide:we,useExisting:i},{provide:be,useExisting:i}]),op],ngContentSelectors:bt,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(t,n){t&1&&(AE(vt),uE(0,Tt,1,2,`div`,0),RE(1),RE(2,1),uE(3,It,2,0,`mat-sidenav-content`)),t&2&&(dE(n.hasBackdrop?0:-1),av(3),dE(n._content?-1:3))},dependencies:[ne],styles:[Ft],encapsulation:2})}return i})();var xt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Rn,Q,Rn]})}return i})();var yt={activity:`Activity`,workspace:`Workspace`,directory:`Directory`};var ye=[{label:`Notifications`,icon:`notifications`,route:`/notifications`,group:`activity`},{label:`Dashboard`,icon:`space_dashboard`,route:`/dashboard`,group:`workspace`},{label:`Vehicles`,icon:`directions_car`,route:`/vehicles`,group:`workspace`},{label:`Mileage`,icon:`speed`,route:`/mileage`,roles:s,group:`workspace`},{label:`Trips`,icon:`route`,route:`/trips`,roles:s,group:`workspace`},{label:`Fuel`,icon:`local_gas_station`,route:`/fuel`,roles:v,group:`workspace`},{label:`Maintenance`,icon:`build`,route:`/maintenance`,roles:i,group:`workspace`},{label:`Repairs`,icon:`car_repair`,route:`/repairs`,roles:i,group:`workspace`},{label:`Tyres`,icon:`tire_repair`,route:`/tyres`,roles:i,group:`workspace`},{label:`Insurance`,icon:`shield`,route:`/insurance`,roles:u,group:`workspace`},{label:`Expenses`,icon:`receipt_long`,route:`/expenses`,roles:u,group:`workspace`},{label:`Documents`,icon:`description`,route:`/documents`,group:`workspace`},{label:`Approvals`,icon:`fact_check`,route:`/approvals`,roles:N,group:`workspace`},{label:`Reports`,icon:`bar_chart`,route:`/reports`,roles:R,group:`workspace`},{label:`Mechanics`,icon:`engineering`,route:`/mechanics`,roles:p,group:`directory`},{label:`Garages`,icon:`garage`,route:`/garages`,roles:p,group:`directory`},{label:`Drivers`,icon:`badge`,route:`/drivers`,roles:L,group:`directory`},{label:`Users`,icon:`group`,route:`/users`,roles:f,group:`directory`},{label:`Training`,icon:`school`,route:`/training`,group:`directory`},{label:`Plan & Billing`,icon:`credit_card`,route:`/billing`,roles:[`SUPER_ADMIN`],group:`directory`},{label:`Platform admin`,icon:`admin_panel_settings`,route:`/platform`,platformOnly:!0,group:`directory`},{label:`Settings`,icon:`settings`,route:`/settings`,group:`directory`}];var St=[{label:`Dashboard`,icon:`space_dashboard`,route:`/dashboard`,group:`workspace`},{label:`Vehicles`,icon:`directions_car`,route:`/vehicles`,group:`workspace`},{label:`Fuel`,icon:`local_gas_station`,route:`/fuel`,roles:v,group:`workspace`},{label:`Reports`,icon:`bar_chart`,route:`/reports`,roles:R,group:`workspace`}];var Rt=(i,r)=>r.group;var Mt=(i,r)=>r.route;function Lt(i,r){i&1&&hp(0,`app-scene-bg`)}function zt(i,r){if(i&1&&(pi(0,`div`,6)(1,`span`,33),iD(2,`FleetView`),Cc(),pi(3,`span`,34),iD(4),Cc()()),i&2){let e=SE();av(4),Pp(e.currentUser()?.fullName)}}function Vt(i,r){if(i&1){let e=DE();pi(0,`button`,35),Ep(`click`,function(){tu(e);return nu(SE().toggleRail())}),pi(1,`span`,5),iD(2),Cc()()}if(i&2){let e=SE();fp(`aria-label`,e.railMode()?`Expand navigation`:`Collapse navigation`),av(2),Pp(e.railMode()?`keyboard_double_arrow_right`:`keyboard_double_arrow_left`)}}function jt(i,r){if(i&1&&(pi(0,`span`,40),iD(1),Cc()),i&2){let e=SE().$implicit;av(),Pp(e.label)}}function Ut(i,r){if(i&1&&(pi(0,`span`,42),iD(1),Cc()),i&2){let e=SE(3);Sp(`nav__count--dot`,e.collapsed()),av(),Pp(e.unreadNotifications())}}function Gt(i,r){if(i&1&&(pi(0,`span`,42),iD(1),Cc()),i&2){let e=SE(3);Sp(`nav__count--dot`,e.collapsed()),av(),Pp(e.pendingApprovals())}}function Wt(i,r){if(i&1&&(pi(0,`a`,37)(1,`span`,39),iD(2),Cc(),uE(3,jt,2,1,`span`,40),uE(4,Ut,2,3,`span`,41),uE(5,Gt,2,3,`span`,41),Cc()),i&2){let e=r.$implicit,t=SE(2);pp(`routerLink`,e.route)(`matTooltip`,t.collapsed()?e.label:``),av(2),Pp(e.icon),av(),dE(t.collapsed()?-1:3),av(),dE(e.route===`/notifications`&&t.unreadNotifications()>0?4:-1),av(),dE(e.route===`/approvals`&&t.pendingApprovals()>0?5:-1)}}function Qt(i,r){i&1&&hp(0,`hr`,38)}function Zt(i,r){if(i&1&&(pi(0,`div`,36),hE(1,Wt,6,6,`a`,37,Mt),Cc(),uE(3,Qt,1,0,`hr`,38)),i&2){let e=r.$implicit,t=r.$index,n=r.$count;av(),gE(e.items),av(2),dE(t!==n-1?3:-1)}}function Ht(i,r){i&1&&(pi(0,`div`,9),hp(1,`span`,43),pi(2,`span`),iD(3,`All systems online`),Cc()())}function $t(i,r){if(i&1){let e=DE();pi(0,`button`,44),Ep(`click`,function(){tu(e);return nu(SE().toggleSidenav())}),pi(1,`span`,5),iD(2,`menu`),Cc()()}}function qt(i,r){i&1&&(pi(0,`div`,18)(1,`span`,5),iD(2,`search`),Cc(),hp(3,`input`,45),pi(4,`kbd`),iD(5,`/`),Cc()())}function Xt(i,r){if(i&1&&(pi(0,`span`,23),iD(1),Cc()),i&2){let e=SE();av(),Pp(e.unreadNotifications())}}function Kt(i,r){if(i&1&&(pi(0,`a`,46)(1,`span`,5),iD(2),Cc(),pi(3,`span`),iD(4),Cc()()),i&2){let e=r.$implicit;pp(`routerLink`,e.route),av(2),Pp(e.icon),av(2),Pp(e.label)}}function Yt(i,r){if(i&1){let e=DE();pi(0,`nav`,32),hE(1,Kt,5,3,`a`,46,Mt),pi(3,`button`,47),Ep(`click`,function(){tu(e);return nu(SE().toggleSidenav())}),pi(4,`span`,5),iD(5,`more_horiz`),Cc(),pi(6,`span`),iD(7,`More`),Cc()()()}if(i&2){let e=SE();av(),gE(e.mobileNavItems())}}var Ct=class i{breakpointObserver=b(Wt$1);themeService=b(c);router=b(Ce);route=b(ne$1);authService=b(y);vehicleService=b(G);store=b(Ye);snackBar=b(je);pendingApprovals=SD(()=>(this.store.revision(),this.vehicleService.isApprover()?this.store.approvals.filter(r=>r.status===`PENDING`).length:0));seenNotifications=new Set;notificationsPrimed=!1;announce=Tu(()=>{this.store.revision();let r=this.currentUser()?.id,e=this.store.notifications.filter(c=>c.userId===r);if(!this.store.loaded())return;let t=e.filter(c=>!this.seenNotifications.has(c.id));for(let c of e)this.seenNotifications.add(c.id);if(!this.notificationsPrimed){this.notificationsPrimed=!0;return}let n=t.filter(c=>!c.read).at(-1);n&&this.snackBar.open(`${n.title}: ${n.message}`,n.approvalId?`Open`:`OK`,{duration:8e3}).onAction().subscribe(()=>n.approvalId&&this.router.navigate([`/approvals`]))});settings=b(d);currentUser=this.authService.currentUser;navItems=SD(()=>{let r=this.currentUser()?.role,e=this.currentUser()?.platformAdmin===!0;return ye.filter(t=>(!t.platformOnly||e)&&(!t.roles||r&&t.roles.includes(r)))});mobileNavItems=SD(()=>{let r=this.currentUser()?.role;return St.filter(e=>!e.roles||r&&e.roles.includes(r))});userInitials=SD(()=>(this.currentUser()?.fullName??``).split(` `).map(e=>e[0]).slice(0,2).join(``).toUpperCase());mobileDrawerOpen=jo(!1);railMode=jo(!1);unreadNotifications=Zn(em(this.currentUser).pipe(nl(r=>r?this.vehicleService.unreadNotificationCount$(r.id):Ih(0))),{initialValue:0});layoutMode=Zn(this.breakpointObserver.observe([yi.XSmall,yi.Small,yi.Medium]).pipe(_e(r=>r.breakpoints[yi.XSmall]||r.breakpoints[yi.Small]?`mobile`:r.breakpoints[yi.Medium]?`tablet`:`desktop`)),{initialValue:`desktop`});isMobile=SD(()=>this.layoutMode()===`mobile`);isTablet=SD(()=>this.layoutMode()===`tablet`);sidenavMode=SD(()=>this.isMobile()?`over`:`side`);sidenavOpen=SD(()=>this.isMobile()?this.mobileDrawerOpen():!0);collapsed=SD(()=>this.railMode()&&!this.isMobile());navSections=SD(()=>{let r=this.navItems();return[`activity`,`workspace`,`directory`].map(e=>({group:e,items:r.filter(t=>t.group===e)})).filter(e=>e.items.length>0)});routeInfo=Zn(this.router.events.pipe(Kt$1(r=>r instanceof q),tl(null),_e(()=>{let r=this.route;for(;r?.firstChild;)r=r.firstChild;let e=ye.find(c=>this.router.url.startsWith(c.route)),t=r?.snapshot?.data?.title??e?.label??`Dashboard`;return{title:t,crumb:e&&e.label!==t?e.label:e?yt[e.group]:`FleetView`}})),{initialValue:{title:`Dashboard`,crumb:`Workspace`}});toggleSidenav(){this.mobileDrawerOpen.update(r=>!r)}onSidenavOpenedChange(r){this.isMobile()&&this.mobileDrawerOpen.set(r)}toggleRail(){this.railMode.update(r=>!r)}toggleTheme(){this.themeService.toggle()}async signOut(){await this.authService.logout(),this.router.navigateByUrl(`/auth/login`)}static ɵfac=function(e){return new(e||i)};static ɵcmp=jI({type:i,selectors:[[`app-main-layout`]],decls:63,vars:24,consts:[[`userMenu`,`matMenu`],[1,`shell`],[1,`sidebar`,3,`openedChange`,`mode`,`opened`],[1,`brand`],[`aria-hidden`,`true`,1,`brand__logo`],[1,`material-symbols-rounded`],[1,`brand__text`],[1,`brand__collapse`],[1,`nav`],[1,`sidebar__footer`],[1,`content`],[1,`header`],[`aria-label`,`Toggle navigation`,1,`icon-btn`],[`aria-label`,`Breadcrumb`,1,`crumbs`],[1,`crumbs__parent`],[1,`crumbs__sep`],[1,`crumbs__current`],[1,`flex-spacer`],[1,`header__search`],[1,`live-pill`,3,`matTooltip`],[1,`live-pill__dot`],[`aria-label`,`Toggle theme`,`matTooltip`,`Toggle theme`,1,`icon-btn`,3,`click`],[`routerLink`,`/notifications`,`aria-label`,`Notifications`,`matTooltip`,`Notifications`,1,`icon-btn`],[1,`icon-btn__badge`],[`aria-label`,`User menu`,1,`avatar-btn`,3,`matMenuTriggerFor`],[1,`avatar`],[1,`menu-user`],[1,`menu-user__name`],[1,`menu-user__role`],[`mat-menu-item`,``,`routerLink`,`/settings`],[`mat-menu-item`,``,3,`click`],[1,`page`],[1,`mobile-nav`],[1,`brand__name`],[1,`brand__user`],[1,`brand__collapse`,3,`click`],[1,`nav__section`],[`routerLinkActive`,`nav__link--active`,`matTooltipPosition`,`right`,1,`nav__link`,3,`routerLink`,`matTooltip`],[1,`nav__divider`],[1,`material-symbols-rounded`,`nav__icon`],[1,`nav__label`],[1,`nav__count`,3,`nav__count--dot`],[1,`nav__count`],[1,`sidebar__pulse`],[`aria-label`,`Toggle navigation`,1,`icon-btn`,3,`click`],[`type`,`text`,`placeholder`,`Search vehicles, drivers, records…`],[`routerLinkActive`,`mobile-nav__link--active`,1,`mobile-nav__link`,3,`routerLink`],[1,`mobile-nav__link`,3,`click`]],template:function(e,t){if(e&1&&(uE(0,Lt,1,0,`app-scene-bg`),pi(1,`mat-sidenav-container`,1)(2,`mat-sidenav`,2),Ep(`openedChange`,function(c){return t.onSidenavOpenedChange(c)}),pi(3,`div`,3)(4,`div`,4)(5,`span`,5),iD(6,`local_shipping`),Cc()(),uE(7,zt,5,1,`div`,6),uE(8,Vt,3,2,`button`,7),Cc(),pi(9,`nav`,8),hE(10,Zt,4,1,null,null,Rt),Cc(),uE(12,Ht,4,0,`div`,9),Cc(),pi(13,`mat-sidenav-content`,10)(14,`header`,11),uE(15,$t,3,0,`button`,12),pi(16,`nav`,13)(17,`span`,14),iD(18),Cc(),pi(19,`span`,15),iD(20,`/`),Cc(),pi(21,`span`,16),iD(22),Cc()(),hp(23,`span`,17),uE(24,qt,6,0,`div`,18),pi(25,`span`,19),hp(26,`span`,20),iD(27),Cc(),pi(28,`button`,21),Ep(`click`,function(){return t.toggleTheme()}),pi(29,`span`,5),iD(30,`contrast`),Cc()(),pi(31,`button`,22)(32,`span`,5),iD(33,`notifications`),Cc(),uE(34,Xt,2,1,`span`,23),Cc(),pi(35,`button`,24)(36,`span`,25),iD(37),Cc()(),pi(38,`mat-menu`,null,0)(40,`div`,26)(41,`span`,27),iD(42),Cc(),pi(43,`span`,28),iD(44),ED(45,`enumLabel`),Cc()(),hp(46,`mat-divider`),pi(47,`button`,29)(48,`span`,5),iD(49,`person`),Cc(),iD(50,` Profile `),Cc(),pi(51,`button`,29)(52,`span`,5),iD(53,`settings`),Cc(),iD(54,` Settings `),Cc(),hp(55,`mat-divider`),pi(56,`button`,30),Ep(`click`,function(){return t.signOut()}),pi(57,`span`,5),iD(58,`logout`),Cc(),iD(59,` Sign out `),Cc()()(),pi(60,`main`,31),hp(61,`router-outlet`),Cc(),uE(62,Yt,8,0,`nav`,32),Cc()()),e&2){let n=FE(39);dE(t.settings.scene3d()?0:-1),av(2),Sp(`sidebar--rail`,t.collapsed()),pp(`mode`,t.sidenavMode())(`opened`,t.sidenavOpen()),av(5),dE(t.collapsed()?-1:7),av(),dE(!t.isMobile()&&!t.isTablet()?8:-1),av(2),gE(t.navSections()),av(2),dE(t.collapsed()?-1:12),av(3),dE(t.isMobile()||t.isTablet()?15:-1),av(3),Pp(t.routeInfo().crumb),av(4),Pp(t.routeInfo().title),av(2),dE(t.isMobile()?-1:24),av(),Sp(`live-pill--off`,!t.store.online()),pp(`matTooltip`,t.store.online()?`Live: changes by anyone in your company show here within seconds`:`Offline: reconnecting…`),av(2),Sc(``,t.store.online()?`Live`:`Offline`,` `),av(7),dE(t.unreadNotifications()>0?34:-1),av(),pp(`matMenuTriggerFor`,n),av(2),Pp(t.userInitials()),av(5),Pp(t.currentUser()?.fullName),av(2),Pp(wD(45,22,t.currentUser()?.role)),av(18),dE(t.isMobile()?62:-1)}},dependencies:[$,fr,dn,ja,xt,xe,wt,ne,Nr,Lt$1,I,G$1,Bt$1,ft,gt,Yt$1,mt,i$1],styles:[`[_nghost-%COMP%]{display:block;height:100%;position:relative;z-index:1}.shell[_ngcontent-%COMP%]{height:100%;background:transparent;--%NS%mat-sidenav-content-background-color: transparent;--%NS%mat-sidenav-container-background-color: transparent;--%NS%mat-sidenav-container-shape: 0;--%NS%mat-sidenav-container-divider-color: transparent}.sidebar[_ngcontent-%COMP%]{width:var(--%NS%sidebar-width);overflow-x:hidden;background:var(--%NS%glass-bg)!important;backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-right:1px solid var(--%NS%glass-border)!important;box-shadow:var(--%NS%depth-2);transition:width var(--%NS%transition-base)}.sidebar[_ngcontent-%COMP%]     .mat-drawer-inner-container{display:flex;flex-direction:column}.sidebar--rail[_ngcontent-%COMP%]{width:var(--%NS%sidebar-width-collapsed)}.sidebar--rail[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]{flex-direction:column;padding:10px 6px;margin:14px 10px 6px}.sidebar--rail[_ngcontent-%COMP%]   .nav[_ngcontent-%COMP%]{padding:8px 10px}.sidebar--rail[_ngcontent-%COMP%]   .nav__link[_ngcontent-%COMP%]{justify-content:center;padding:10px 0}.brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin:14px 12px 6px;padding:10px;border-radius:12px;background:var(--%NS%glass-bg-strong);border:1px solid var(--%NS%glass-border);box-shadow:var(--%NS%bevel),var(--%NS%depth-1)}.brand__logo[_ngcontent-%COMP%]{display:grid;place-items:center;width:38px;height:38px;flex-shrink:0;border-radius:10px;color:#fff;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 45%),var(--%NS%brand-gradient);box-shadow:inset 0 -3px 6px #0b15334d,0 6px 14px -4px #2563eb99;transform:perspective(200px) rotateX(8deg)}.brand__logo[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:21px;text-shadow:0 2px 3px rgba(11,21,51,.35)}.brand__text[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:0;flex:1}.brand__name[_ngcontent-%COMP%]{font-family:var(--%NS%font-display);font-weight:700;font-size:15.5px;letter-spacing:-.01em;line-height:1.2}.brand__user[_ngcontent-%COMP%]{font-size:11.5px;color:var(--%NS%mat-sys-on-surface-variant);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.brand__collapse[_ngcontent-%COMP%]{display:grid;place-items:center;width:26px;height:26px;border-radius:7px;border:1px solid var(--%NS%mat-sys-outline-variant);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface-variant);cursor:pointer;flex-shrink:0}.brand__collapse[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:16px}.brand__collapse[_ngcontent-%COMP%]:hover{color:var(--%NS%brand-blue);border-color:var(--%NS%brand-blue-bright)}.nav[_ngcontent-%COMP%]{flex:1 1 auto;overflow-y:auto;padding:8px 12px}.nav__section[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px}.nav__divider[_ngcontent-%COMP%]{border:none;height:1px;margin:10px 4px;background:linear-gradient(90deg,transparent,var(--%NS%mat-sys-outline),transparent)}.nav__link[_ngcontent-%COMP%]{position:relative;display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:8px;color:var(--%NS%mat-sys-on-surface);opacity:.8;text-decoration:none;font-size:13.5px;font-weight:500;white-space:nowrap;transition:background var(--%NS%transition-fast),opacity var(--%NS%transition-fast),transform var(--%NS%transition-fast)}.nav__link[_ngcontent-%COMP%]:hover{opacity:1;background:var(--%NS%glass-bg-strong);transform:translate(2px)}.nav__link--active[_ngcontent-%COMP%], .nav__link--%NS%active[_ngcontent-%COMP%]:hover{opacity:1;color:#fff;font-weight:600;background:linear-gradient(135deg,#0b1533,#16306f);box-shadow:inset 0 1px #ffffff24,0 8px 18px -6px #0b153399}.nav__link--%NS%active[_ngcontent-%COMP%]:before, .nav__link--%NS%active[_ngcontent-%COMP%]:hover:before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:var(--%NS%brand-gradient);box-shadow:0 0 10px #10b981e6}.nav__link--active[_ngcontent-%COMP%]   .nav__icon[_ngcontent-%COMP%], .nav__link--%NS%active[_ngcontent-%COMP%]:hover   .nav__icon[_ngcontent-%COMP%]{color:#5eead4;text-shadow:0 0 10px rgba(45,212,191,.7)}.nav__icon[_ngcontent-%COMP%]{font-size:20px;flex-shrink:0}.nav__label[_ngcontent-%COMP%]{flex:1}.nav__count[_ngcontent-%COMP%]{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:999px;font-size:11px;font-weight:700;color:#fff;background:linear-gradient(135deg,#f97316,#ea580c);box-shadow:0 4px 10px -2px #ea580c99}.nav__count--dot[_ngcontent-%COMP%]{position:absolute;top:2px;right:6px;min-width:16px;height:16px;font-size:9.5px;padding:0 4px}.sidebar__footer[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin:8px 12px 14px;padding:10px 12px;border-radius:10px;font-size:11.5px;font-weight:600;color:var(--%NS%mat-sys-on-surface-variant);background:var(--%NS%brand-gradient-soft);border:1px solid var(--%NS%glass-border)}.sidebar__pulse[_ngcontent-%COMP%]{width:8px;height:8px;border-radius:50%;background:var(--%NS%brand-green-bright);box-shadow:0 0 #22c55eb3;animation:_ngcontent-%COMP%_pulse 2s infinite}@keyframes _ngcontent-%COMP%_pulse{70%{box-shadow:0 0 0 8px #22c55e00}to{box-shadow:0 0 #22c55e00}}@media(prefers-reduced-motion:reduce){.sidebar__pulse[_ngcontent-%COMP%]{animation:none}}.content[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;height:var(--%NS%header-height);padding:0 24px;flex-shrink:0;background:var(--%NS%glass-bg);backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-bottom:1px solid var(--%NS%glass-border);position:relative;z-index:2}.crumbs[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;font-size:13.5px;white-space:nowrap;min-width:0}.crumbs__parent[_ngcontent-%COMP%], .crumbs__sep[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.crumbs__current[_ngcontent-%COMP%]{font-weight:600;overflow:hidden;text-overflow:ellipsis}.header__search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;height:36px;width:300px;max-width:30vw;padding:0 8px 0 12px;box-sizing:border-box;border-radius:8px;background:var(--%NS%glass-bg-strong);border:1px solid var(--%NS%glass-border);box-shadow:var(--%NS%bevel),var(--%NS%depth-1);color:var(--%NS%mat-sys-on-surface-variant)}.header__search[_ngcontent-%COMP%]:focus-within{box-shadow:var(--%NS%bevel),var(--%NS%glow-blue)}.header__search[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:19px}.header__search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:13px;color:var(--%NS%mat-sys-on-surface);font-family:inherit}.header__search[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%]{font-family:var(--%NS%font-mono);font-size:11px;padding:1px 6px;border-radius:4px;border:1px solid var(--%NS%mat-sys-outline-variant);box-shadow:0 1px 0 var(--%NS%mat-sys-outline-variant)}.icon-btn[_ngcontent-%COMP%]{position:relative;display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;border-radius:8px;border:1px solid var(--%NS%glass-border);background:var(--%NS%glass-bg-strong);box-shadow:var(--%NS%bevel),var(--%NS%depth-1);color:var(--%NS%mat-sys-on-surface);cursor:pointer;transition:transform var(--%NS%transition-fast),color var(--%NS%transition-fast)}.icon-btn[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:19px}.icon-btn[_ngcontent-%COMP%]:hover{transform:translateY(-1px);color:var(--%NS%brand-blue)}.icon-btn__badge[_ngcontent-%COMP%]{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:999px;display:grid;place-items:center;font-size:10px;font-weight:700;color:#fff;background:linear-gradient(135deg,#f97316,#ea580c);box-shadow:0 0 0 2px var(--%NS%mat-sys-surface)}.avatar-btn[_ngcontent-%COMP%]{border:none;background:none;padding:0;margin-left:4px;cursor:pointer}.avatar[_ngcontent-%COMP%]{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;font-size:12px;font-weight:700;color:#fff;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.5),transparent 45%),var(--%NS%brand-gradient);box-shadow:inset 0 -3px 6px #0b15334d,0 0 0 2px var(--%NS%mat-sys-surface),0 0 0 3px #2563eb66}.menu-user[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:10px 16px;min-width:160px}.menu-user__name[_ngcontent-%COMP%]{font-size:13.5px;font-weight:600}.menu-user__role[_ngcontent-%COMP%]{font-size:11.5px;color:var(--%NS%mat-sys-on-surface-variant);text-transform:capitalize}.page[_ngcontent-%COMP%]{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;padding:24px 28px 40px;max-width:var(--%NS%content-max-width);width:100%;margin:0 auto;box-sizing:border-box}.mobile-nav[_ngcontent-%COMP%]{height:var(--%NS%mobile-nav-height);display:flex;align-items:stretch;flex-shrink:0;background:var(--%NS%glass-bg-strong);backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-top:1px solid var(--%NS%glass-border)}.mobile-nav__link[_ngcontent-%COMP%]{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:none;background:none;color:var(--%NS%mat-sys-on-surface-variant);text-decoration:none;font-size:11px;font-family:inherit}.mobile-nav__link[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:22px}.mobile-nav__link--active[_ngcontent-%COMP%]{color:var(--%NS%brand-blue);font-weight:600}@media(max-width:599px){.page[_ngcontent-%COMP%]{padding:16px}.header[_ngcontent-%COMP%]{padding:0 12px}}.live-pill[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;color:var(--%NS%status-success, #15803d);background:color-mix(in srgb,var(--%NS%status-success, #15803d) 12%,transparent)}.live-pill__dot[_ngcontent-%COMP%]{width:8px;height:8px;border-radius:50%;background:currentColor;animation:_ngcontent-%COMP%_live-pulse 2s ease-in-out infinite}.live-pill--off[_ngcontent-%COMP%]{color:var(--%NS%status-critical, #b91c1c);background:color-mix(in srgb,var(--%NS%status-critical, #b91c1c) 12%,transparent)}.live-pill--off[_ngcontent-%COMP%]   .live-pill__dot[_ngcontent-%COMP%]{animation:none}@keyframes _ngcontent-%COMP%_live-pulse{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.live-pill__dot[_ngcontent-%COMP%]{animation:none}}@media(max-width:599px){.live-pill[_ngcontent-%COMP%]{padding:4px 6px;font-size:0;gap:0}}`]})};export{Ct as MainLayout};