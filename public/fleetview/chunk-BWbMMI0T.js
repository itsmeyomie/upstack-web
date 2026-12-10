import{$n as pp,Ct as S,Dt as Sl,E as FI,En as ip,Ft as VI,Ir as zP,It as VP,Mt as Tu,Nt as UI,On as iv,Pn as kE,Pr as zE,Sr as wr,Un as mp,_n as fp,an as b$1,at as Mp,cn as bi,dt as Np,er as pu,ft as OE,gn as fi,gr as ve,ht as PE,m as Cc,pn as dp,st as NE,t as $I,vr as wD,wn as hu,xr as wp,yn as gr}from"./chunk-BQ4AX4Ra.js";import{o as To}from"./chunk-C95ULTFA.js";import{Dt as sr,V as Q,ht as jn}from"./chunk-Doqoa1Vk.js";import{t as y}from"./chunk-JphyIsb9.js";var{SUPER_ADMIN:n,FLEET_MANAGER:a,MECHANIC:u,FINANCE:g,DRIVER:_}=jn,J={vehicles:[n,a],mileage:[n,a,_],trips:[n,a,_],fuel:[n,a,_],maintenance:[n,a,u],repairs:[n,a,u],tyres:[n,a,u],insurance:[n,a,g],expenses:[n,a,g],documents:[n,a,g,u],mechanics:[n,a],garages:[n,a],drivers:[n,a],users:[n],training:[n,a],approvalRequests:[n,a,u,g,_],approvals:[n,a,g],webhooks:[n,a]},b=class t{auth=b$1(y);canWrite(s){let e=this.auth.currentUser()?.role;return!!e&&J[s].includes(e)}canDelete(s){let e=this.auth.currentUser()?.role;return!e||e===_?!1:s===`approvals`||s===`approvalRequests`?e===n||e===a:J[s].includes(e)}static ɵfac=function(e){return new(e||t)};static ɵprov=ve({token:t,factory:t.ɵfac,providedIn:`root`})};var X=class t{permissions=b$1(b);template=b$1(gr);container=b$1(bi);appCan=VP.required();constructor(){Tu(()=>{let s=this.permissions.canWrite(this.appCan());this.container.clear(),s&&this.container.createEmbeddedView(this.template)})}static ɵfac=function(e){return new(e||t)};static ɵdir=$I({type:t,selectors:[[``,`appCan`,``]],inputs:{appCan:[1,`appCan`]}})};var re=[`determinateSpinner`];function te(t,s){if(t&1&&(pu(),fi(0,`svg`,11),pp(1,`circle`,12),Cc()),t&2){let e=NE();dp(`viewBox`,e._viewBox()),iv(),Mp(`stroke-dasharray`,e._strokeCircumference(),`px`)(`stroke-dashoffset`,e._strokeCircumference()/2,`px`)(`stroke-width`,e._circleStrokeWidth(),`%`),dp(`r`,e._circleRadius())}}var ie=new S(`mat-progress-spinner-default-options`,{providedIn:`root`,factory:()=>({diameter:Y})});var Y=100;var ne=10;var Me=(()=>{class t{_elementRef=b$1(wr);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;_determinateCircle;constructor(){let e=b$1(ie),r=sr(),i=this._elementRef.nativeElement;this._noopAnimations=r===`di-disabled`&&!!e&&!e._forceAnimations,this.mode=i.nodeName.toLowerCase()===`mat-spinner`?`indeterminate`:`determinate`,!this._noopAnimations&&r===`reduced-motion`&&i.classList.add(`mat-progress-spinner-reduced-motion`),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode===`determinate`?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=Y;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-ne)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode===`determinate`?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static ɵfac=function(r){return new(r||t)};static ɵcmp=FI({type:t,selectors:[[`mat-progress-spinner`],[`mat-spinner`]],viewQuery:function(r,i){if(r&1&&wp(re,5),r&2){let l;OE(l=kE())&&(i._determinateCircle=l.first)}},hostAttrs:[`role`,`progressbar`,`tabindex`,`-1`,1,`mat-mdc-progress-spinner`,`mdc-circular-progress`],hostVars:18,hostBindings:function(r,i){r&2&&(dp(`aria-valuemin`,0)(`aria-valuemax`,100)(`aria-valuenow`,i.mode===`determinate`?i.value:null)(`mode`,i.mode),zE(`mat-`+i.color),Mp(`width`,i.diameter,`px`)(`height`,i.diameter,`px`)(`--%NS%mat-progress-spinner-size`,i.diameter+`px`)(`--%NS%mat-progress-spinner-active-indicator-width`,i.diameter+`px`),Np(`_mat-animation-noopable`,i._noopAnimations)(`mdc-circular-progress--indeterminate`,i.mode===`indeterminate`))},inputs:{color:`color`,mode:`mode`,value:[2,`value`,`value`,zP],diameter:[2,`diameter`,`diameter`,zP],strokeWidth:[2,`strokeWidth`,`strokeWidth`,zP]},exportAs:[`matProgressSpinner`],decls:14,vars:11,consts:[[`circle`,``],[`determinateSpinner`,``],[`aria-hidden`,`true`,1,`mdc-circular-progress__determinate-container`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__determinate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`,1,`mdc-circular-progress__determinate-circle`],[`aria-hidden`,`true`,1,`mdc-circular-progress__indeterminate-container`],[1,`mdc-circular-progress__spinner-layer`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-left`],[3,`ngTemplateOutlet`],[1,`mdc-circular-progress__gap-patch`],[1,`mdc-circular-progress__circle-clipper`,`mdc-circular-progress__circle-right`],[`xmlns`,`http://www.w3.org/2000/svg`,`focusable`,`false`,1,`mdc-circular-progress__indeterminate-circle-graphic`],[`cx`,`50%`,`cy`,`50%`]],template:function(r,i){if(r&1&&(ip(0,te,2,8,`ng-template`,null,0,wD),fi(2,`div`,2,1),pu(),fi(4,`svg`,3),pp(5,`circle`,4),Cc()(),hu(),fi(6,`div`,5)(7,`div`,6)(8,`div`,7),mp(9,8),Cc(),fi(10,`div`,9),mp(11,8),Cc(),fi(12,`div`,10),mp(13,8),Cc()()()),r&2){let l=PE(1);iv(4),dp(`viewBox`,i._viewBox()),iv(),Mp(`stroke-dasharray`,i._strokeCircumference(),`px`)(`stroke-dashoffset`,i._strokeDashOffset(),`px`)(`stroke-width`,i._circleStrokeWidth(),`%`),dp(`r`,i._circleRadius()),iv(4),fp(`ngTemplateOutlet`,l),iv(2),fp(`ngTemplateOutlet`,l),iv(2),fp(`ngTemplateOutlet`,l)}},dependencies:[To],styles:[`.mat-mdc-progress-spinner {
  --%NS%mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--%NS%mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --%NS%mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--%NS%mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--%NS%mat-progress-spinner-active-indicator-color, var(--%NS%mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--%NS%mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2})}return t})();var Ce=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵmod=VI({type:t});static ɵinj=Sl({imports:[Q]})}return t})();var ee=class t{transform(s,e=`Check the format of this value`){let r=s?.errors;return r?r.required?`This field is required`:r.email?`Enter a valid email address`:r.min?`Must be at least ${r.min.min}`:r.max?`Must be at most ${r.max.max}`:r.minlength?`Enter at least ${r.minlength.requiredLength} characters`:r.maxlength?`Enter at most ${r.maxlength.requiredLength} characters`:r.pattern?e:typeof r.message==`string`?r.message:`This value is not valid`:``}static ɵfac=function(e){return new(e||t)};static ɵpipe=UI({name:`fieldError`,type:t,pure:!1})};export{ee as a,b as i,Me as n,X as r,Ce as t};