import{Bt as Yo,Cr as wp,Dt as Uh,Fn as li,Gn as nu,K as ME,Kn as nv,Mn as ko,Mt as Ve,Pn as lE,Q as OI,Qn as pp,Rn as mE,Sn as ip,St as Tc,Tr as xE,V as LI,Vt as Yt,Wn as nl,Wt as _E,X as Ne,Xn as pD,Xt as b,Yn as or,_n as he,_t as SE,ar as sE,b as Dp,bt as Sp,d as CE,dn as gD,dr as uE,et as Oh,g as Cp,gr as vm,gt as S,ir as ru,it as Pi,jr as xp,k as Fp,kr as xl,lt as Qt$1,mn as gp,mt as Rh,nn as cD,nt as PP,o as Ay,on as eD,p as Ce,pn as gh,rr as rl,ut as RE,vt as Sh,w as Er,xn as iE,xt as TD,yn as hp,yr as wa,zt as Y}from"./chunk-CW8jYFGx.js";import{t as d}from"./chunk-DYtpGE4a.js";import"./chunk-Dy6ybIhh.js";import{d as dn,f as gr,m as q,n as Ce$1,p as ne$1,t as $a}from"./chunk-DcVSTp7M.js";import{B as Wo,I as S$1,J as be$1,Q as fr,U as Z,_t as we$1,ct as pe,d as Dt$1,et as gr$1,f as En,ft as q$1,it as ic,l as Di,lt as pi,r as At$1,v as Hn,y as Ht$1,yt as xu}from"./chunk-B5E7LFkI.js";import{t as d$1}from"./chunk-BsQhCTdZ.js";import{_ as T,a as f,c as s,l as u,n as L,o as i,r as N,s as p,t as C,u as v}from"./main-WJXW7DUH.js";import"./chunk-CGfMwSkN.js";import{t as $}from"./chunk-DDmi3OB4.js";import{t as i$1}from"./chunk-DVOILFdP.js";import{n as mt$1,t as Yt$1}from"./chunk-Bjhn2XWd2.js";import{t as c}from"./chunk-D50RvVu42.js";import{i as Lt$1,n as G,r as I,t as Bt$1}from"./chunk-CRUFgUXn2.js";var mt=(()=>{class r{get vertical(){return this._vertical}set vertical(e){this._vertical=ic(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=ic(e)}_inset=!1;static ɵfac=function(t){return new(t||r)};static ɵcmp=OI({type:r,selectors:[[`mat-divider`]],hostAttrs:[`role`,`separator`,1,`mat-divider`],hostVars:7,hostBindings:function(t,n){t&2&&(pp(`aria-orientation`,n.vertical?`vertical`:`horizontal`),xp(`mat-divider-vertical`,n.vertical)(`mat-divider-horizontal`,!n.vertical)(`mat-divider-inset`,n.inset))},inputs:{vertical:`vertical`,inset:`inset`},decls:0,vars:0,template:function(t,n){},styles:[`.mat-divider {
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
`],encapsulation:2})}return r})();var ut=(()=>{class r{static ɵfac=function(t){return new(t||r)};static ɵmod=LI({type:r});static ɵinj=xl({imports:[q$1]})}return r})();var re=[`*`];var Mt=[`content`];var _t=[[[`mat-drawer`],[`mat-sidenav`]],[[`mat-drawer-content`],[`mat-sidenav-content`]],`*`];var ht=[`mat-drawer, mat-sidenav`,`mat-drawer-content, mat-sidenav-content`,`*`];function kt(r,i){if(r&1){let e=mE();li(0,`div`,1),Dp(`click`,function(){nu(e);return ru(CE()._onBackdropClicked())}),Tc()}if(r&2)xp(`mat-drawer-shown`,CE()._isShowingBackdrop())}function Nt(r,i){r&1&&(li(0,`mat-drawer-content`),ME(1,2),Tc())}function Dt(r,i){if(r&1){let e=mE();li(0,`div`,1),Dp(`click`,function(){nu(e);return ru(CE()._onBackdropClicked())}),Tc()}if(r&2)xp(`mat-drawer-shown`,CE()._isShowingBackdrop())}function Ot(r,i){r&1&&(li(0,`mat-sidenav-content`),ME(1,2),Tc())}var Et=`.mat-drawer-container {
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
`;var Pt=new S(`MAT_DRAWER_DEFAULT_AUTOSIZE`,{providedIn:`root`,factory:()=>!1});var we=new S(`MAT_DRAWER_CONTAINER`);var U=(()=>{class r extends gr$1{_platform=b(S$1);_changeDetectorRef=b(PP);_element=b(Er);_ngZone=b(Ne);_isInert=!1;_container=b(ve);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(Oh(50),Yt(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let t=this._element.nativeElement;this._isInert=e,e?t.setAttribute(`inert`,`true`):t.removeAttribute(`inert`)}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:t}=this._container;return e!=null&&e.mode!==`over`&&e.opened||t!=null&&t.mode!==`over`&&t.opened}static ɵfac=(()=>{let e;return function(n){return(e||(e=vm(r)))(n||r)}})();static ɵcmp=OI({type:r,selectors:[[`mat-drawer-content`]],hostAttrs:[1,`mat-drawer-content`],hostVars:6,hostBindings:function(t,n){t&2&&(Sp(`margin-left`,n._container._contentMargins.left,`px`)(`margin-right`,n._container._contentMargins.right,`px`),xp(`mat-drawer-content-hidden`,n._shouldBeHidden()))},features:[cD([{provide:gr$1,useExisting:r}]),ip],ngContentSelectors:re,decls:1,vars:0,template:function(t,n){t&1&&(_E(),ME(0))},encapsulation:2})}return r})();var be=(()=>{class r{_elementRef=b(Er);_focusTrapFactory=b(Wo);_focusMonitor=b(be$1);_platform=b(S$1);_ngZone=b(Ne);_renderer=b(wa);_interactivityChecker=b(Di);_doc=b(or);_isAnimating=!1;_container=b(we,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e===`end`?`end`:`start`,e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position=`start`;get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode=`over`;get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=ic(e)}_disableClose=!1;get autoFocus(){return this._autoFocus??(this.mode===`side`?`dialog`:`first-tabbable`)}set autoFocus(e){(e===`true`||e===`false`||e==null)&&(e=ic(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(ic(e))}_opened=ko(!1);_openedVia=null;_animationStarted=new Y;_animationEnd=new Y;openedChange=new Ve(!0);_openedStream=this.openedChange.pipe(Qt$1(e=>e),Ce(()=>{}));openedStart=this._animationStarted.pipe(Qt$1(()=>this.opened),Pi(void 0));_closedStream=this.openedChange.pipe(Qt$1(e=>!e),Ce(()=>{}));closedStart=this._animationStarted.pipe(Qt$1(()=>!this.opened),Pi(void 0));_destroyed=new Y;onPositionChanged=new Ve;_content;_modeChanged=new Y;_injector=b(he);_changeDetectorRef=b(PP);constructor(){this.openedChange.pipe(Uh(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||`program`)}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,t=this._elementRef.nativeElement;return[e.listen(t,`keydown`,n=>{n.keyCode===27&&!this.disableClose&&!we$1(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),e.listen(t,`transitionend`,this._handleTransitionEvent),e.listen(t,`transitioncancel`,this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,t){let n=this._elementRef.nativeElement.querySelector(e);n&&(this._interactivityChecker.isFocusable(n)||(n.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let c=()=>{h(),yt(),n.removeAttribute(`tabindex`)},h=this._renderer.listen(n,`blur`,c),yt=this._renderer.listen(n,`mousedown`,c)})),n.focus(t))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case`dialog`:return;case!0:case`first-tabbable`:Ay(()=>{let t=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(t)&&typeof e.focus==`function`&&e.focus(t)},{injector:this._injector});break;case`first-heading`:this._focusByCssSelector(`h1, h2, h3, h4, h5, h6, [role="heading"]`);break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(e){this.autoFocus!==`dialog`&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position===`end`&&this._updatePositionInParent(`end`),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,`mouse`)}toggle(e=!this.opened,t){e&&t&&(this._openedVia=t);let n=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||`program`);return e||(this._openedVia=null),n}_setOpen(e,t,n){return e===this.opened?Promise.resolve(e?`open`:`close`):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle(`mat-drawer-opened`,e),!e&&t&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(c=>{this.openedChange.pipe(Yt(1)).subscribe(h=>c(h?`open`:`close`))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){e!==this._isAnimating&&(this._isAnimating=e,this._elementRef.nativeElement.classList.toggle(`mat-drawer-animating`,e))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let t=this._elementRef.nativeElement,n=t.parentNode;e===`end`?(this._anchor||(this._anchor=this._doc.createComment(`mat-drawer-anchor`),n.insertBefore(this._anchor,t)),n.appendChild(t)):this._anchor&&this._anchor.parentNode.insertBefore(t,this._anchor)}_handleTransitionEvent=e=>{let t=this._elementRef.nativeElement;e.target===t&&this._ngZone.run(()=>{e.type===`transitionend`&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static ɵfac=function(t){return new(t||r)};static ɵcmp=OI({type:r,selectors:[[`mat-drawer`]],viewQuery:function(t,n){if(t&1&&Cp(Mt,5),t&2){let c;SE(c=xE())&&(n._content=c.first)}},hostAttrs:[1,`mat-drawer`],hostVars:12,hostBindings:function(t,n){t&2&&(pp(`align`,null)(`tabIndex`,n.mode!==`side`?`-1`:null),Sp(`visibility`,!n._container&&!n.opened?`hidden`:null),xp(`mat-drawer-end`,n.position===`end`)(`mat-drawer-over`,n.mode===`over`)(`mat-drawer-push`,n.mode===`push`)(`mat-drawer-side`,n.mode===`side`))},inputs:{position:`position`,mode:`mode`,disableClose:`disableClose`,autoFocus:`autoFocus`,opened:`opened`},outputs:{openedChange:`openedChange`,_openedStream:`opened`,openedStart:`openedStart`,_closedStream:`closed`,closedStart:`closedStart`,onPositionChanged:`positionChanged`},exportAs:[`matDrawer`],ngContentSelectors:re,decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(t,n){t&1&&(_E(),li(0,`div`,1,0),ME(2),Tc())},dependencies:[gr$1],encapsulation:2})}return r})();var ve=(()=>{class r{_dir=b(At$1,{optional:!0});_element=b(Er);_ngZone=b(Ne);_changeDetectorRef=b(PP);_animationDisabled=Z();_transitionsEnabled=!1;_allDrawers;_drawers=new Yo;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=ic(e)}_autosize=b(Pt);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:ic(e)}_backdropOverride=null;backdropClick=new Ve;_start=null;_end=null;_left=null;_right=null;_destroyed=new Y;_doCheckSubject=new Y;_contentMargins={left:null,right:null};_contentMarginChanges=new Y;get scrollable(){return this._userContent||this._content}_injector=b(he);constructor(){let e=b(S$1),t=b(Dt$1);this._dir?.change.pipe(Uh(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),t.change().pipe(Uh(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add(`mat-drawer-transition`),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(nl(this._allDrawers),Uh(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(t=>!t._container||t._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(nl(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Rh(10),Uh(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,t=0;if(this._left&&this._left.opened){if(this._left.mode==`side`)e+=this._left._getWidth();else if(this._left.mode==`push`){let n=this._left._getWidth();e+=n,t-=n}}if(this._right&&this._right.opened){if(this._right.mode==`side`)t+=this._right._getWidth();else if(this._right.mode==`push`){let n=this._right._getWidth();t+=n,e-=n}}e=e||null,t=t||null,(e!==this._contentMargins.left||t!==this._contentMargins.right)&&(this._contentMargins={left:e,right:t},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(Uh(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!==`side`&&e.openedChange.pipe(Uh(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(Uh(this._drawers.changes)).subscribe(()=>{Ay({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(Uh(Sh(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let t=this._element.nativeElement.classList,n=`mat-drawer-container-has-open`;e?t.add(n):t.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position==`end`?(this._end,this._end=e):(this._start,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value===`rtl`?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!=`over`||this._isDrawerOpen(this._end)&&this._end.mode!=`over`}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!==`side`:this._backdropOverride}static ɵfac=function(t){return new(t||r)};static ɵcmp=OI({type:r,selectors:[[`mat-drawer-container`]],contentQueries:function(t,n,c){if(t&1&&wp(c,U,5)(c,be,5),t&2){let h;SE(h=xE())&&(n._content=h.first),SE(h=xE())&&(n._allDrawers=h)}},viewQuery:function(t,n){if(t&1&&Cp(U,5),t&2){let c;SE(c=xE())&&(n._userContent=c.first)}},hostAttrs:[1,`mat-drawer-container`],hostVars:2,hostBindings:function(t,n){t&2&&xp(`mat-drawer-container-explicit-backdrop`,n._backdropOverride)},inputs:{autosize:`autosize`,hasBackdrop:`hasBackdrop`},outputs:{backdropClick:`backdropClick`},exportAs:[`matDrawerContainer`],features:[cD([{provide:we,useExisting:r}])],ngContentSelectors:ht,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(t,n){t&1&&(_E(_t),iE(0,kt,1,2,`div`,0),ME(1),ME(2,1),iE(3,Nt,2,0,`mat-drawer-content`)),t&2&&(sE(n.hasBackdrop?0:-1),nv(3),sE(n._content?-1:3))},dependencies:[U],styles:[`.mat-drawer-container {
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
`],encapsulation:2})}return r})();var ne=(()=>{class r extends U{static ɵfac=(()=>{let e;return function(n){return(e||(e=vm(r)))(n||r)}})();static ɵcmp=OI({type:r,selectors:[[`mat-sidenav-content`]],hostAttrs:[1,`mat-drawer-content`,`mat-sidenav-content`],features:[cD([{provide:gr$1,useExisting:r},{provide:U,useExisting:r}]),ip],ngContentSelectors:re,decls:1,vars:0,template:function(t,n){t&1&&(_E(),ME(0))},encapsulation:2})}return r})();var xe=(()=>{class r extends be{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=ic(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=pe(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=pe(e)}_fixedBottomGap=0;static ɵfac=(()=>{let e;return function(n){return(e||(e=vm(r)))(n||r)}})();static ɵcmp=OI({type:r,selectors:[[`mat-sidenav`]],hostAttrs:[1,`mat-drawer`,`mat-sidenav`],hostVars:16,hostBindings:function(t,n){t&2&&(pp(`tabIndex`,n.mode!==`side`?`-1`:null)(`align`,null),Sp(`top`,n.fixedInViewport?n.fixedTopGap:null,`px`)(`bottom`,n.fixedInViewport?n.fixedBottomGap:null,`px`),xp(`mat-drawer-end`,n.position===`end`)(`mat-drawer-over`,n.mode===`over`)(`mat-drawer-push`,n.mode===`push`)(`mat-drawer-side`,n.mode===`side`)(`mat-sidenav-fixed`,n.fixedInViewport))},inputs:{fixedInViewport:`fixedInViewport`,fixedTopGap:`fixedTopGap`,fixedBottomGap:`fixedBottomGap`},exportAs:[`matSidenav`],features:[cD([{provide:be,useExisting:r}]),ip],ngContentSelectors:re,decls:3,vars:0,consts:[[`content`,``],[`cdkScrollable`,``,1,`mat-drawer-inner-container`]],template:function(t,n){t&1&&(_E(),li(0,`div`,1,0),ME(2),Tc())},dependencies:[gr$1],encapsulation:2})}return r})();var gt=(()=>{class r extends ve{_allDrawers=void 0;_content=void 0;static ɵfac=(()=>{let e;return function(n){return(e||(e=vm(r)))(n||r)}})();static ɵcmp=OI({type:r,selectors:[[`mat-sidenav-container`]],contentQueries:function(t,n,c){if(t&1&&wp(c,ne,5)(c,xe,5),t&2){let h;SE(h=xE())&&(n._content=h.first),SE(h=xE())&&(n._allDrawers=h)}},hostAttrs:[1,`mat-drawer-container`,`mat-sidenav-container`],hostVars:2,hostBindings:function(t,n){t&2&&xp(`mat-drawer-container-explicit-backdrop`,n._backdropOverride)},exportAs:[`matSidenavContainer`],features:[cD([{provide:we,useExisting:r},{provide:ve,useExisting:r}]),ip],ngContentSelectors:ht,decls:4,vars:2,consts:[[1,`mat-drawer-backdrop`,3,`mat-drawer-shown`],[1,`mat-drawer-backdrop`,3,`click`]],template:function(t,n){t&1&&(_E(_t),iE(0,Dt,1,2,`div`,0),ME(1),ME(2,1),iE(3,Ot,2,0,`mat-sidenav-content`)),t&2&&(sE(n.hasBackdrop?0:-1),nv(3),sE(n._content?-1:3))},dependencies:[ne],styles:[Et],encapsulation:2})}return r})();var ft=(()=>{class r{static ɵfac=function(t){return new(t||r)};static ɵmod=LI({type:r});static ɵinj=xl({imports:[En,q$1,En]})}return r})();var bt={activity:`Activity`,workspace:`Workspace`,directory:`Directory`};var ye=[{label:`Notifications`,icon:`notifications`,route:`/notifications`,group:`activity`},{label:`Dashboard`,icon:`space_dashboard`,route:`/dashboard`,group:`workspace`},{label:`Vehicles`,icon:`directions_car`,route:`/vehicles`,group:`workspace`},{label:`Mileage`,icon:`speed`,route:`/mileage`,roles:s,group:`workspace`},{label:`Trips`,icon:`route`,route:`/trips`,roles:s,group:`workspace`},{label:`Fuel`,icon:`local_gas_station`,route:`/fuel`,roles:v,group:`workspace`},{label:`Maintenance`,icon:`build`,route:`/maintenance`,roles:i,group:`workspace`},{label:`Repairs`,icon:`car_repair`,route:`/repairs`,roles:i,group:`workspace`},{label:`Tyres`,icon:`tire_repair`,route:`/tyres`,roles:i,group:`workspace`},{label:`Insurance`,icon:`shield`,route:`/insurance`,roles:u,group:`workspace`},{label:`Expenses`,icon:`receipt_long`,route:`/expenses`,roles:u,group:`workspace`},{label:`Documents`,icon:`description`,route:`/documents`,group:`workspace`},{label:`Approvals`,icon:`fact_check`,route:`/approvals`,roles:N,group:`workspace`},{label:`Reports`,icon:`bar_chart`,route:`/reports`,roles:L,group:`workspace`},{label:`Mechanics`,icon:`engineering`,route:`/mechanics`,roles:p,group:`directory`},{label:`Garages`,icon:`garage`,route:`/garages`,roles:p,group:`directory`},{label:`Drivers`,icon:`badge`,route:`/drivers`,roles:f,group:`directory`},{label:`Users`,icon:`group`,route:`/users`,roles:C,group:`directory`},{label:`Training`,icon:`school`,route:`/training`,group:`directory`},{label:`Plan & Billing`,icon:`credit_card`,route:`/billing`,roles:[`SUPER_ADMIN`],group:`directory`},{label:`Platform admin`,icon:`admin_panel_settings`,route:`/platform`,platformOnly:!0,group:`directory`},{label:`Settings`,icon:`settings`,route:`/settings`,group:`directory`}];var vt=[{label:`Dashboard`,icon:`space_dashboard`,route:`/dashboard`,group:`workspace`},{label:`Vehicles`,icon:`directions_car`,route:`/vehicles`,group:`workspace`},{label:`Fuel`,icon:`local_gas_station`,route:`/fuel`,roles:v,group:`workspace`},{label:`Reports`,icon:`bar_chart`,route:`/reports`,roles:L,group:`workspace`}];var It=(r,i)=>i.group;var xt=(r,i)=>i.route;function Ft(r,i){r&1&&gp(0,`app-scene-bg`)}function Bt(r,i){if(r&1&&(li(0,`div`,6)(1,`span`,31),eD(2,`FleetView`),Tc(),li(3,`span`,32),eD(4),Tc()()),r&2){let e=CE();nv(4),Fp(e.currentUser()?.fullName)}}function At(r,i){if(r&1){let e=mE();li(0,`button`,33),Dp(`click`,function(){nu(e);return ru(CE().toggleRail())}),li(1,`span`,5),eD(2),Tc()()}if(r&2){let e=CE();pp(`aria-label`,e.railMode()?`Expand navigation`:`Collapse navigation`),nv(2),Fp(e.railMode()?`keyboard_double_arrow_right`:`keyboard_double_arrow_left`)}}function Rt(r,i){if(r&1&&(li(0,`span`,38),eD(1),Tc()),r&2){let e=CE().$implicit;nv(),Fp(e.label)}}function Vt(r,i){if(r&1&&(li(0,`span`,40),eD(1),Tc()),r&2){let e=CE(3);xp(`nav__count--dot`,e.collapsed()),nv(),Fp(e.unreadNotifications())}}function Lt(r,i){if(r&1&&(li(0,`a`,35)(1,`span`,37),eD(2),Tc(),iE(3,Rt,2,1,`span`,38),iE(4,Vt,2,3,`span`,39),Tc()),r&2){let e=i.$implicit,t=CE(2);hp(`routerLink`,e.route)(`matTooltip`,t.collapsed()?e.label:``),nv(2),Fp(e.icon),nv(),sE(t.collapsed()?-1:3),nv(),sE(e.route===`/notifications`&&t.unreadNotifications()>0?4:-1)}}function zt(r,i){r&1&&gp(0,`hr`,36)}function jt(r,i){if(r&1&&(li(0,`div`,34),lE(1,Lt,5,5,`a`,35,xt),Tc(),iE(3,zt,1,0,`hr`,36)),r&2){let e=i.$implicit,t=i.$index,n=i.$count;nv(),uE(e.items),nv(2),sE(t!==n-1?3:-1)}}function Ut(r,i){r&1&&(li(0,`div`,9),gp(1,`span`,41),li(2,`span`),eD(3,`All systems online`),Tc()())}function Wt(r,i){if(r&1){let e=mE();li(0,`button`,42),Dp(`click`,function(){nu(e);return ru(CE().toggleSidenav())}),li(1,`span`,5),eD(2,`menu`),Tc()()}}function Gt(r,i){r&1&&(li(0,`div`,18)(1,`span`,5),eD(2,`search`),Tc(),gp(3,`input`,43),li(4,`kbd`),eD(5,`/`),Tc()())}function Qt(r,i){if(r&1&&(li(0,`span`,21),eD(1),Tc()),r&2){let e=CE();nv(),Fp(e.unreadNotifications())}}function Zt(r,i){if(r&1&&(li(0,`a`,44)(1,`span`,5),eD(2),Tc(),li(3,`span`),eD(4),Tc()()),r&2){let e=i.$implicit;hp(`routerLink`,e.route),nv(2),Fp(e.icon),nv(2),Fp(e.label)}}function Ht(r,i){if(r&1){let e=mE();li(0,`nav`,30),lE(1,Zt,5,3,`a`,44,xt),li(3,`button`,45),Dp(`click`,function(){nu(e);return ru(CE().toggleSidenav())}),li(4,`span`,5),eD(5,`more_horiz`),Tc(),li(6,`span`),eD(7,`More`),Tc()()()}if(r&2){let e=CE();nv(),uE(e.mobileNavItems())}}var wt=class r{breakpointObserver=b(Ht$1);themeService=b(c);router=b(Ce$1);route=b(ne$1);authService=b(d$1);vehicleService=b(T);settings=b(d);currentUser=this.authService.currentUser;navItems=TD(()=>{let i=this.currentUser()?.role,e=this.currentUser()?.platformAdmin===!0;return ye.filter(t=>(!t.platformOnly||e)&&(!t.roles||i&&t.roles.includes(i)))});mobileNavItems=TD(()=>{let i=this.currentUser()?.role;return vt.filter(e=>!e.roles||i&&e.roles.includes(i))});userInitials=TD(()=>(this.currentUser()?.fullName??``).split(` `).map(e=>e[0]).slice(0,2).join(``).toUpperCase());mobileDrawerOpen=ko(!1);railMode=ko(!1);unreadNotifications=Hn(xu(this.currentUser).pipe(rl(i=>i?this.vehicleService.unreadNotificationCount$(i.id):gh(0))),{initialValue:0});layoutMode=Hn(this.breakpointObserver.observe([pi.XSmall,pi.Small,pi.Medium]).pipe(Ce(i=>i.breakpoints[pi.XSmall]||i.breakpoints[pi.Small]?`mobile`:i.breakpoints[pi.Medium]?`tablet`:`desktop`)),{initialValue:`desktop`});isMobile=TD(()=>this.layoutMode()===`mobile`);isTablet=TD(()=>this.layoutMode()===`tablet`);sidenavMode=TD(()=>this.isMobile()?`over`:`side`);sidenavOpen=TD(()=>this.isMobile()?this.mobileDrawerOpen():!0);collapsed=TD(()=>this.railMode()&&!this.isMobile());navSections=TD(()=>{let i=this.navItems();return[`activity`,`workspace`,`directory`].map(e=>({group:e,items:i.filter(t=>t.group===e)})).filter(e=>e.items.length>0)});routeInfo=Hn(this.router.events.pipe(Qt$1(i=>i instanceof q),nl(null),Ce(()=>{let i=this.route;for(;i?.firstChild;)i=i.firstChild;let e=ye.find(c=>this.router.url.startsWith(c.route)),t=i?.snapshot?.data?.title??e?.label??`Dashboard`;return{title:t,crumb:e&&e.label!==t?e.label:e?bt[e.group]:`FleetView`}})),{initialValue:{title:`Dashboard`,crumb:`Workspace`}});toggleSidenav(){this.mobileDrawerOpen.update(i=>!i)}onSidenavOpenedChange(i){this.isMobile()&&this.mobileDrawerOpen.set(i)}toggleRail(){this.railMode.update(i=>!i)}toggleTheme(){this.themeService.toggle()}async signOut(){await this.authService.logout(),this.router.navigateByUrl(`/auth/login`)}static ɵfac=function(e){return new(e||r)};static ɵcmp=OI({type:r,selectors:[[`app-main-layout`]],decls:60,vars:20,consts:[[`userMenu`,`matMenu`],[1,`shell`],[1,`sidebar`,3,`openedChange`,`mode`,`opened`],[1,`brand`],[`aria-hidden`,`true`,1,`brand__logo`],[1,`material-symbols-rounded`],[1,`brand__text`],[1,`brand__collapse`],[1,`nav`],[1,`sidebar__footer`],[1,`content`],[1,`header`],[`aria-label`,`Toggle navigation`,1,`icon-btn`],[`aria-label`,`Breadcrumb`,1,`crumbs`],[1,`crumbs__parent`],[1,`crumbs__sep`],[1,`crumbs__current`],[1,`flex-spacer`],[1,`header__search`],[`aria-label`,`Toggle theme`,`matTooltip`,`Toggle theme`,1,`icon-btn`,3,`click`],[`routerLink`,`/notifications`,`aria-label`,`Notifications`,`matTooltip`,`Notifications`,1,`icon-btn`],[1,`icon-btn__badge`],[`aria-label`,`User menu`,1,`avatar-btn`,3,`matMenuTriggerFor`],[1,`avatar`],[1,`menu-user`],[1,`menu-user__name`],[1,`menu-user__role`],[`mat-menu-item`,``,`routerLink`,`/settings`],[`mat-menu-item`,``,3,`click`],[1,`page`],[1,`mobile-nav`],[1,`brand__name`],[1,`brand__user`],[1,`brand__collapse`,3,`click`],[1,`nav__section`],[`routerLinkActive`,`nav__link--active`,`matTooltipPosition`,`right`,1,`nav__link`,3,`routerLink`,`matTooltip`],[1,`nav__divider`],[1,`material-symbols-rounded`,`nav__icon`],[1,`nav__label`],[1,`nav__count`,3,`nav__count--dot`],[1,`nav__count`],[1,`sidebar__pulse`],[`aria-label`,`Toggle navigation`,1,`icon-btn`,3,`click`],[`type`,`text`,`placeholder`,`Search vehicles, drivers, records…`],[`routerLinkActive`,`mobile-nav__link--active`,1,`mobile-nav__link`,3,`routerLink`],[1,`mobile-nav__link`,3,`click`]],template:function(e,t){if(e&1&&(iE(0,Ft,1,0,`app-scene-bg`),li(1,`mat-sidenav-container`,1)(2,`mat-sidenav`,2),Dp(`openedChange`,function(c){return t.onSidenavOpenedChange(c)}),li(3,`div`,3)(4,`div`,4)(5,`span`,5),eD(6,`local_shipping`),Tc()(),iE(7,Bt,5,1,`div`,6),iE(8,At,3,2,`button`,7),Tc(),li(9,`nav`,8),lE(10,jt,4,1,null,null,It),Tc(),iE(12,Ut,4,0,`div`,9),Tc(),li(13,`mat-sidenav-content`,10)(14,`header`,11),iE(15,Wt,3,0,`button`,12),li(16,`nav`,13)(17,`span`,14),eD(18),Tc(),li(19,`span`,15),eD(20,`/`),Tc(),li(21,`span`,16),eD(22),Tc()(),gp(23,`span`,17),iE(24,Gt,6,0,`div`,18),li(25,`button`,19),Dp(`click`,function(){return t.toggleTheme()}),li(26,`span`,5),eD(27,`contrast`),Tc()(),li(28,`button`,20)(29,`span`,5),eD(30,`notifications`),Tc(),iE(31,Qt,2,1,`span`,21),Tc(),li(32,`button`,22)(33,`span`,23),eD(34),Tc()(),li(35,`mat-menu`,null,0)(37,`div`,24)(38,`span`,25),eD(39),Tc(),li(40,`span`,26),eD(41),pD(42,`enumLabel`),Tc()(),gp(43,`mat-divider`),li(44,`button`,27)(45,`span`,5),eD(46,`person`),Tc(),eD(47,` Profile `),Tc(),li(48,`button`,27)(49,`span`,5),eD(50,`settings`),Tc(),eD(51,` Settings `),Tc(),gp(52,`mat-divider`),li(53,`button`,28),Dp(`click`,function(){return t.signOut()}),li(54,`span`,5),eD(55,`logout`),Tc(),eD(56,` Sign out `),Tc()()(),li(57,`main`,29),gp(58,`router-outlet`),Tc(),iE(59,Ht,8,0,`nav`,30),Tc()()),e&2){let n=RE(36);sE(t.settings.scene3d()?0:-1),nv(2),xp(`sidebar--rail`,t.collapsed()),hp(`mode`,t.sidenavMode())(`opened`,t.sidenavOpen()),nv(5),sE(t.collapsed()?-1:7),nv(),sE(!t.isMobile()&&!t.isTablet()?8:-1),nv(2),uE(t.navSections()),nv(2),sE(t.collapsed()?-1:12),nv(3),sE(t.isMobile()||t.isTablet()?15:-1),nv(3),Fp(t.routeInfo().crumb),nv(4),Fp(t.routeInfo().title),nv(2),sE(t.isMobile()?-1:24),nv(7),sE(t.unreadNotifications()>0?31:-1),nv(),hp(`matMenuTriggerFor`,n),nv(2),Fp(t.userInitials()),nv(5),Fp(t.currentUser()?.fullName),nv(2),Fp(gD(42,18,t.currentUser()?.role)),nv(18),sE(t.isMobile()?59:-1)}},dependencies:[$,gr,dn,$a,ft,xe,gt,ne,fr,Lt$1,I,G,Bt$1,ut,mt,Yt$1,mt$1,i$1],styles:[`[_nghost-%COMP%]{display:block;height:100%;position:relative;z-index:1}.shell[_ngcontent-%COMP%]{height:100%;background:transparent;--%NS%mat-sidenav-content-background-color: transparent;--%NS%mat-sidenav-container-background-color: transparent;--%NS%mat-sidenav-container-shape: 0;--%NS%mat-sidenav-container-divider-color: transparent}.sidebar[_ngcontent-%COMP%]{width:var(--%NS%sidebar-width);overflow-x:hidden;background:var(--%NS%glass-bg)!important;backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-right:1px solid var(--%NS%glass-border)!important;box-shadow:var(--%NS%depth-2);transition:width var(--%NS%transition-base)}.sidebar[_ngcontent-%COMP%]     .mat-drawer-inner-container{display:flex;flex-direction:column}.sidebar--rail[_ngcontent-%COMP%]{width:var(--%NS%sidebar-width-collapsed)}.sidebar--rail[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%]{flex-direction:column;padding:10px 6px;margin:14px 10px 6px}.sidebar--rail[_ngcontent-%COMP%]   .nav[_ngcontent-%COMP%]{padding:8px 10px}.sidebar--rail[_ngcontent-%COMP%]   .nav__link[_ngcontent-%COMP%]{justify-content:center;padding:10px 0}.brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;margin:14px 12px 6px;padding:10px;border-radius:12px;background:var(--%NS%glass-bg-strong);border:1px solid var(--%NS%glass-border);box-shadow:var(--%NS%bevel),var(--%NS%depth-1)}.brand__logo[_ngcontent-%COMP%]{display:grid;place-items:center;width:38px;height:38px;flex-shrink:0;border-radius:10px;color:#fff;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.55),transparent 45%),var(--%NS%brand-gradient);box-shadow:inset 0 -3px 6px #0b15334d,0 6px 14px -4px #2563eb99;transform:perspective(200px) rotateX(8deg)}.brand__logo[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:21px;text-shadow:0 2px 3px rgba(11,21,51,.35)}.brand__text[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:0;flex:1}.brand__name[_ngcontent-%COMP%]{font-family:var(--%NS%font-display);font-weight:700;font-size:15.5px;letter-spacing:-.01em;line-height:1.2}.brand__user[_ngcontent-%COMP%]{font-size:11.5px;color:var(--%NS%mat-sys-on-surface-variant);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.brand__collapse[_ngcontent-%COMP%]{display:grid;place-items:center;width:26px;height:26px;border-radius:7px;border:1px solid var(--%NS%mat-sys-outline-variant);background:var(--%NS%mat-sys-surface);color:var(--%NS%mat-sys-on-surface-variant);cursor:pointer;flex-shrink:0}.brand__collapse[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:16px}.brand__collapse[_ngcontent-%COMP%]:hover{color:var(--%NS%brand-blue);border-color:var(--%NS%brand-blue-bright)}.nav[_ngcontent-%COMP%]{flex:1 1 auto;overflow-y:auto;padding:8px 12px}.nav__section[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:2px}.nav__divider[_ngcontent-%COMP%]{border:none;height:1px;margin:10px 4px;background:linear-gradient(90deg,transparent,var(--%NS%mat-sys-outline),transparent)}.nav__link[_ngcontent-%COMP%]{position:relative;display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:8px;color:var(--%NS%mat-sys-on-surface);opacity:.8;text-decoration:none;font-size:13.5px;font-weight:500;white-space:nowrap;transition:background var(--%NS%transition-fast),opacity var(--%NS%transition-fast),transform var(--%NS%transition-fast)}.nav__link[_ngcontent-%COMP%]:hover{opacity:1;background:var(--%NS%glass-bg-strong);transform:translate(2px)}.nav__link--active[_ngcontent-%COMP%], .nav__link--%NS%active[_ngcontent-%COMP%]:hover{opacity:1;color:#fff;font-weight:600;background:linear-gradient(135deg,#0b1533,#16306f);box-shadow:inset 0 1px #ffffff24,0 8px 18px -6px #0b153399}.nav__link--%NS%active[_ngcontent-%COMP%]:before, .nav__link--%NS%active[_ngcontent-%COMP%]:hover:before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:var(--%NS%brand-gradient);box-shadow:0 0 10px #10b981e6}.nav__link--active[_ngcontent-%COMP%]   .nav__icon[_ngcontent-%COMP%], .nav__link--%NS%active[_ngcontent-%COMP%]:hover   .nav__icon[_ngcontent-%COMP%]{color:#5eead4;text-shadow:0 0 10px rgba(45,212,191,.7)}.nav__icon[_ngcontent-%COMP%]{font-size:20px;flex-shrink:0}.nav__label[_ngcontent-%COMP%]{flex:1}.nav__count[_ngcontent-%COMP%]{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:999px;font-size:11px;font-weight:700;color:#fff;background:linear-gradient(135deg,#f97316,#ea580c);box-shadow:0 4px 10px -2px #ea580c99}.nav__count--dot[_ngcontent-%COMP%]{position:absolute;top:2px;right:6px;min-width:16px;height:16px;font-size:9.5px;padding:0 4px}.sidebar__footer[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin:8px 12px 14px;padding:10px 12px;border-radius:10px;font-size:11.5px;font-weight:600;color:var(--%NS%mat-sys-on-surface-variant);background:var(--%NS%brand-gradient-soft);border:1px solid var(--%NS%glass-border)}.sidebar__pulse[_ngcontent-%COMP%]{width:8px;height:8px;border-radius:50%;background:var(--%NS%brand-green-bright);box-shadow:0 0 #22c55eb3;animation:_ngcontent-%COMP%_pulse 2s infinite}@keyframes _ngcontent-%COMP%_pulse{70%{box-shadow:0 0 0 8px #22c55e00}to{box-shadow:0 0 #22c55e00}}@media(prefers-reduced-motion:reduce){.sidebar__pulse[_ngcontent-%COMP%]{animation:none}}.content[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%}.header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;height:var(--%NS%header-height);padding:0 24px;flex-shrink:0;background:var(--%NS%glass-bg);backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-bottom:1px solid var(--%NS%glass-border);position:relative;z-index:2}.crumbs[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;font-size:13.5px;white-space:nowrap;min-width:0}.crumbs__parent[_ngcontent-%COMP%], .crumbs__sep[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.crumbs__current[_ngcontent-%COMP%]{font-weight:600;overflow:hidden;text-overflow:ellipsis}.header__search[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;height:36px;width:300px;max-width:30vw;padding:0 8px 0 12px;box-sizing:border-box;border-radius:8px;background:var(--%NS%glass-bg-strong);border:1px solid var(--%NS%glass-border);box-shadow:var(--%NS%bevel),var(--%NS%depth-1);color:var(--%NS%mat-sys-on-surface-variant)}.header__search[_ngcontent-%COMP%]:focus-within{box-shadow:var(--%NS%bevel),var(--%NS%glow-blue)}.header__search[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:19px}.header__search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:13px;color:var(--%NS%mat-sys-on-surface);font-family:inherit}.header__search[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%]{font-family:var(--%NS%font-mono);font-size:11px;padding:1px 6px;border-radius:4px;border:1px solid var(--%NS%mat-sys-outline-variant);box-shadow:0 1px 0 var(--%NS%mat-sys-outline-variant)}.icon-btn[_ngcontent-%COMP%]{position:relative;display:grid;place-items:center;width:36px;height:36px;flex-shrink:0;border-radius:8px;border:1px solid var(--%NS%glass-border);background:var(--%NS%glass-bg-strong);box-shadow:var(--%NS%bevel),var(--%NS%depth-1);color:var(--%NS%mat-sys-on-surface);cursor:pointer;transition:transform var(--%NS%transition-fast),color var(--%NS%transition-fast)}.icon-btn[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:19px}.icon-btn[_ngcontent-%COMP%]:hover{transform:translateY(-1px);color:var(--%NS%brand-blue)}.icon-btn__badge[_ngcontent-%COMP%]{position:absolute;top:-5px;right:-5px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:999px;display:grid;place-items:center;font-size:10px;font-weight:700;color:#fff;background:linear-gradient(135deg,#f97316,#ea580c);box-shadow:0 0 0 2px var(--%NS%mat-sys-surface)}.avatar-btn[_ngcontent-%COMP%]{border:none;background:none;padding:0;margin-left:4px;cursor:pointer}.avatar[_ngcontent-%COMP%]{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;font-size:12px;font-weight:700;color:#fff;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.5),transparent 45%),var(--%NS%brand-gradient);box-shadow:inset 0 -3px 6px #0b15334d,0 0 0 2px var(--%NS%mat-sys-surface),0 0 0 3px #2563eb66}.menu-user[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:10px 16px;min-width:160px}.menu-user__name[_ngcontent-%COMP%]{font-size:13.5px;font-weight:600}.menu-user__role[_ngcontent-%COMP%]{font-size:11.5px;color:var(--%NS%mat-sys-on-surface-variant);text-transform:capitalize}.page[_ngcontent-%COMP%]{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;padding:24px 28px 40px;max-width:var(--%NS%content-max-width);width:100%;margin:0 auto;box-sizing:border-box}.mobile-nav[_ngcontent-%COMP%]{height:var(--%NS%mobile-nav-height);display:flex;align-items:stretch;flex-shrink:0;background:var(--%NS%glass-bg-strong);backdrop-filter:var(--%NS%glass-blur);-webkit-backdrop-filter:var(--%NS%glass-blur);border-top:1px solid var(--%NS%glass-border)}.mobile-nav__link[_ngcontent-%COMP%]{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:none;background:none;color:var(--%NS%mat-sys-on-surface-variant);text-decoration:none;font-size:11px;font-family:inherit}.mobile-nav__link[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:22px}.mobile-nav__link--active[_ngcontent-%COMP%]{color:var(--%NS%brand-blue);font-weight:600}@media(max-width:599px){.page[_ngcontent-%COMP%]{padding:16px}.header[_ngcontent-%COMP%]{padding:0 12px}}`]})};export{wt as MainLayout};