import{n as s,t as r}from"./chunk-C9yOwMO6.js";import{$n as pi,A as Fp,Ar as yD,C as ED,Ct as Sl,D as FE,Dn as iD,E as Ep,Fn as jp,Hn as mo,I as HI,Jn as om,Ln as kE,On as jI,Ot as Tp,Pn as jo,Qn as pE,Rr as zP,Sn as gE,Tn as hp,V as Hp,W as Jp,Y as LE,_r as ve,an as av,bn as fE,bt as SE,cr as sp,d as Be,er as pp,fr as tu,ft as QP,g as Cc,gr as vD,gt as RE,hn as dE,ht as Qv,kt as Tr,nr as qP,on as b,pr as uE,qn as nu,qt as Yv,s as AE,st as Pp,tr as pu,ut as QE,vr as vp,vt as S,wn as hE,wt as Sp,xn as fp,xt as Sc,y as DE,yr as wD,yt as SD}from"./chunk-pwT66qsS.js";import"./chunk-Z_y1hBA4.js";import"./chunk-Dy6ybIhh.js";import{l as dn}from"./chunk-C6Flyyz2.js";import{$ as Zn,Ct as q,D as Lt,G as To,I as Ou,N as Nr,Ot as ve$1,Q as Ye,S as Ji,V as Q,_t as mt,ht as je,r as B,u as Fc,ut as gr,x as Iu,xt as oo}from"./chunk-vKOT7Rpa.js";import{t as y}from"./chunk-LpMblm8Z.js";import{d as $,f as B$1,p as G}from"./main-GMPCICQ7.js";import{t as x}from"./chunk-BwDDJI3c.js";import{t as h}from"./chunk-M1A0_77O.js";import{i as m,n as f,r as l}from"./chunk-B06znyui.js";import{A as zr,E as tt,O as xa,S as jn,T as sr,b as hi$1,c as Ii$1,d as Nn,f as Pi$1,g as en,k as yt,m as _t,n as Ca,o as Gr,p as U,s as Hr,t as Br,u as Lr,v as ge,x as ht,y as gt}from"./chunk-Bp5K_7qs.js";import{n as te,r as ve$2,t as J}from"./chunk-IsaJaycP.js";import{a as ee,i as b$1,n as Me,r as X,t as Ce$1}from"./chunk-D22rfOyS.js";import{a as Vt,c as zt,i as T,n as Bt,o as ee$1,r as Ht$1,s as jt$1,t as $e}from"./chunk-Bb502f_V.js";import{a as X$1,n as Ai$1,r as Ti}from"./chunk-BqJIPW71.js";import{t as y$1}from"./chunk-CXMT32Hu.js";import{t as i}from"./chunk-Bvc7kyNn.js";import{t as y$2}from"./chunk-Dgm4NIPM.js";var jt=[{value:`approval.requested`,label:`Approval requested`},{value:`approval.approved`,label:`Request approved`},{value:`approval.rejected`,label:`Request rejected`},{value:`record.created`,label:`Any record added (fuel, repair, trip …)`},{value:`record.updated`,label:`Any record changed`},{value:`record.deleted`,label:`Any record deleted`}];var _e=class i{store=b(Ye);api=b(Lt);endpoints=SD(()=>(this.store.revision(),this.store.webhooks));deliveries=SD(()=>(this.store.revision(),[...this.store.webhookDeliveries].sort((t,e)=>e.at.localeCompare(t.at))));addEndpoint(t,e,a){let r={id:`hook-${Date.now()}`,url:t.trim(),secret:a?.trim()||void 0,events:e,active:!0};this.store.addRecord(`webhooks`,r)}removeEndpoint(t){this.store.deleteRecord(`webhooks`,t)}toggleEndpoint(t){let e=this.store.webhooks.find(a=>a.id===t);e&&this.store.updateRecord(`webhooks`,s(r({},e),{active:!e.active}))}async test(t){await this.api.post(`/webhooks/${encodeURIComponent(t.id)}/test`),setTimeout(()=>{this.store.syncNow()},1500)}static ɵfac=function(e){return new(e||i)};static ɵprov=ve({token:i,factory:i.ɵfac,providedIn:`root`})};var Ht=(i,t)=>t.value;var Gt=(i,t)=>t.id;function Kt(i,t){i&1&&(pi(0,`mat-error`),iD(1,`Enter a full http(s) URL`),Cc())}function Qt(i,t){if(i&1){let e=DE();pi(0,`mat-checkbox`,19),Ep(`change`,function(r){let u=tu(e).$implicit;return nu(SE().toggleEvent(u.value,r.checked))}),iD(1),Cc()}if(i&2){let e=t.$implicit;pp(`checked`,SE().form.controls.events.value.includes(e.value)),av(),Pp(e.label)}}function Jt(i,t){if(i&1){let e=DE();pi(0,`div`,15)(1,`div`,20)(2,`strong`),iD(3),Cc(),pi(4,`span`,16),iD(5),Cc()(),pi(6,`button`,18),Ep(`click`,function(){let r=tu(e).$implicit;return nu(SE().test(r))}),iD(7,`Test`),Cc(),pi(8,`button`,18),Ep(`click`,function(){let r=tu(e).$implicit;return nu(SE().webhooks.toggleEndpoint(r.id))}),iD(9),Cc(),pi(10,`button`,18),Ep(`click`,function(){let r=tu(e).$implicit;return nu(SE().webhooks.removeEndpoint(r.id))}),iD(11,`Delete`),Cc()()}if(i&2){let e=t.$implicit;av(3),Pp(e.url),av(2),jp(``,e.events.join(`, `),``,e.secret?` · signed`:``,``,e.active?``:` · paused`),av(4),Pp(e.active?`Pause`:`Resume`)}}function Yt(i,t){i&1&&(pi(0,`p`,16),iD(1,`No endpoints yet.`),Cc())}function Zt(i,t){if(i&1&&(pi(0,`div`,15),hp(1,`span`,21),pi(2,`div`,20)(3,`strong`),iD(4),Cc(),pi(5,`span`,16),iD(6),ED(7,`appDate`),Cc()()()),i&2){let e=t.$implicit;av(),Sp(`dot--ok`,e.ok),av(3),Pp(e.event),av(2),Hp(``,wD(7,8,e.at),` `,e.at.slice(11,19),` UTC · `,e.url,` · `,e.detail,``,e.ms!==void 0?` · `+e.ms+` ms`:``)}}function ei(i,t){i&1&&(pi(0,`p`,16),iD(1,`Nothing sent yet.`),Cc())}var be=class i{fb=b(Hr);dialogRef=b(T);webhooks=b(_e);events=jt;form=this.fb.nonNullable.group({url:[``,[ge.required,ge.pattern(/^https?:\/\/.+/i)]],secret:[``],events:[[`approval.requested`,`approval.approved`,`approval.rejected`]]});add(){if(this.form.invalid){this.form.markAllAsTouched();return}let t=this.form.getRawValue();t.events.length!==0&&(this.webhooks.addEndpoint(t.url,t.events,t.secret),this.form.reset())}toggleEvent(t,e){let a=this.form.controls.events;a.setValue(e?[...new Set([...a.value,t])]:a.value.filter(r=>r!==t))}test(t){this.webhooks.test(t)}close(){this.dialogRef.close()}static ɵfac=function(e){return new(e||i)};static ɵcmp=jI({type:i,selectors:[[`app-webhooks-dialog`]],decls:43,vars:4,consts:[[1,`dialog-header`],[1,`dialog-header__title`],[1,`material-symbols-rounded`],[`mat-dialog-title`,``],[1,`dialog-header__subtitle`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Close dialog`,3,`click`],[1,`dialog-content`],[3,`ngSubmit`,`formGroup`],[`appearance`,`outline`,1,`full-width`],[`matInput`,``,`type`,`url`,`formControlName`,`url`,`placeholder`,`https://example.com/hooks/fleetview`],[`matInput`,``,`formControlName`,`secret`,`autocomplete`,`off`],[1,`events`],[3,`checked`],[`mat-flat-button`,``,`color`,`primary`,`type`,`submit`],[1,`section`],[1,`row`],[1,`muted`],[`align`,`end`],[`mat-button`,``,`type`,`button`,3,`click`],[3,`change`,`checked`],[1,`row__main`],[1,`dot`]],template:function(e,a){e&1&&(pi(0,`div`,0)(1,`div`,1)(2,`span`,2),iD(3,`webhook`),Cc(),pi(4,`div`)(5,`h2`,3),iD(6,`Webhooks`),Cc(),pi(7,`span`,4),iD(8,`The server POSTs events to your systems the moment they happen`),Cc()()(),pi(9,`button`,5),Ep(`click`,function(){return a.close()}),pi(10,`span`,2),iD(11,`close`),Cc()()(),pi(12,`mat-dialog-content`,6)(13,`form`,7),Ep(`ngSubmit`,function(){return a.add()}),pi(14,`mat-form-field`,8)(15,`mat-label`),iD(16,`Endpoint URL`),Cc(),hp(17,`input`,9),Qv(),uE(18,Kt,2,0,`mat-error`),Cc(),pi(19,`mat-form-field`,8)(20,`mat-label`),iD(21,`Signing secret (optional)`),Cc(),hp(22,`input`,10),Qv(),pi(23,`mat-hint`),iD(24,`Adds an X-FleetView-Signature (HMAC-SHA256) header`),Cc()(),pi(25,`div`,11),hE(26,Qt,2,2,`mat-checkbox`,12,Ht),Cc(),pi(28,`button`,13),iD(29,`Add endpoint`),Cc()(),pi(30,`h3`,14),iD(31,`Endpoints`),Cc(),hE(32,Jt,12,5,`div`,15,Gt,!1,Yt,2,0,`p`,16),pi(35,`h3`,14),iD(36,`Recent deliveries`),Cc(),hE(37,Zt,8,10,`div`,15,Gt,!1,ei,2,0,`p`,16),Cc(),pi(40,`mat-dialog-actions`,17)(41,`button`,18),Ep(`click`,function(){return a.close()}),iD(42,`Close`),Cc()()),e&2&&(av(13),pp(`formGroup`,a.form),av(4),Yv(),av(),dE(a.form.get(`url`)?.invalid&&a.form.get(`url`)?.touched?18:-1),av(4),Yv(),av(4),gE(a.events),av(6),gE(a.webhooks.endpoints()),av(5),gE(a.webhooks.deliveries()))},dependencies:[Gr,zr,en,Lr,Br,ht,Pi$1,Ht$1,jt$1,zt,Vt,yt,jn,gt,_t,sr,Ca,xa,Nr,oo,gr,ve$2,te,l],styles:[`[_nghost-%COMP%]{display:block;width:100%}.dialog-header[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;padding:20px 12px 4px 24px}.dialog-header__title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.dialog-header__title[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:26px;color:#fff;background:var(--%NS%mat-sys-primary);border-radius:10px;padding:8px}.dialog-header__title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:18px;font-weight:700;letter-spacing:-.01em}.dialog-header__subtitle[_ngcontent-%COMP%]{display:block;font-size:12.5px;font-weight:500;color:var(--%NS%mat-sys-on-surface-variant);margin-top:1px}.dialog-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:16px 24px 8px}.form-grid[_ngcontent-%COMP%]{display:grid;gap:4px 14px}.form-grid[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{min-width:0}.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.full-width[_ngcontent-%COMP%]{width:100%}.active-toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:4px 0 12px;cursor:pointer;font-size:13.5px}mat-dialog-actions[_ngcontent-%COMP%]{padding:14px 24px 20px;border-top:1px solid var(--%NS%mat-sys-outline-variant)}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:6px}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]   mat-progress-spinner[_ngcontent-%COMP%]{--%NS%mdc-circular-progress-active-indicator-color: white}@media(max-width:640px){.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:1fr}}.events[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:4px 16px;margin-bottom:8px}.section[_ngcontent-%COMP%]{margin:20px 0 6px;font-size:14px}.row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;padding:8px 0;border-top:1px solid var(--%NS%mat-sys-outline-variant)}.row__main[_ngcontent-%COMP%]{flex:1;min-width:0;display:flex;flex-direction:column;word-break:break-all}.muted[_ngcontent-%COMP%]{font-size:12.5px;color:var(--%NS%mat-sys-on-surface-variant)}.dot[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;background:#d33;flex:none}.dot--ok[_ngcontent-%COMP%]{background:#2a9d4b}`]})};var ti=(i,t)=>t.id;function ii(i,t){if(i&1&&(pi(0,`mat-option`,11),iD(1),ED(2,`enumLabel`),Cc()),i&2){let e=t.$implicit;pp(`value`,e),av(),Pp(wD(2,2,e))}}function ni(i,t){if(i&1&&(pi(0,`mat-option`,11),iD(1),Cc()),i&2){let e=t.$implicit;pp(`value`,e.id),av(),jp(``,e.registrationNumber,` — `,e.make,` `,e.model)}}function ai(i,t){i&1&&hp(0,`mat-progress-spinner`,21)}function oi(i,t){i&1&&(pi(0,`span`,2),iD(1,`send`),Cc())}var Se=class i$1{fb=b(Hr);vehicleService=b(G);auth=b(y);dialogRef=b(T);submitting=jo(!1);types=Object.values($);vehicles=this.vehicleService.getVehicles();form=this.fb.nonNullable.group({type:[`REPAIR`,ge.required],title:[``,ge.required],vehicleId:[``],amount:[null,[ge.required,ge.min(1)]],description:[``]});submit(){let t=this.auth.currentUser();if(this.form.invalid||!t){this.form.markAllAsTouched();return}this.submitting.set(!0);let e=this.form.getRawValue();this.vehicleService.createApproval({type:e.type,title:e.title,vehicleId:e.vehicleId||void 0,amount:e.amount??0,description:e.description||void 0,requestedById:t.id,requestedByName:t.fullName}),this.dialogRef.close(!0)}cancel(){this.dialogRef.close(!1)}static ɵfac=function(e){return new(e||i$1)};static ɵcmp=jI({type:i$1,selectors:[[`app-request-approval-dialog`]],decls:55,vars:12,consts:[[1,`dialog-header`],[1,`dialog-header__title`],[1,`material-symbols-rounded`],[`mat-dialog-title`,``],[1,`dialog-header__subtitle`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Close dialog`,3,`click`],[3,`ngSubmit`,`formGroup`],[1,`dialog-content`],[1,`form-grid`,`form-grid--2`],[`appearance`,`outline`],[`formControlName`,`type`],[3,`value`],[`matInput`,``,`type`,`number`,`min`,`1`,`formControlName`,`amount`],[`appearance`,`outline`,1,`full-width`],[`matInput`,``,`formControlName`,`title`],[`formControlName`,`vehicleId`],[`value`,``],[`matInput`,``,`rows`,`3`,`formControlName`,`description`],[`align`,`end`],[`mat-button`,``,`type`,`button`,3,`click`],[`mat-flat-button`,``,`color`,`primary`,`type`,`submit`,3,`disabled`],[`diameter`,`18`,`mode`,`indeterminate`]],template:function(e,a){e&1&&(pi(0,`div`,0)(1,`div`,1)(2,`span`,2),iD(3,`fact_check`),Cc(),pi(4,`div`)(5,`h2`,3),iD(6,`Request Approval`),Cc(),pi(7,`span`,4),iD(8,`Ask a manager to sign off on a spend`),Cc()()(),pi(9,`button`,5),Ep(`click`,function(){return a.cancel()}),pi(10,`span`,2),iD(11,`close`),Cc()()(),pi(12,`form`,6),Ep(`ngSubmit`,function(){return a.submit()}),pi(13,`mat-dialog-content`,7)(14,`div`,8)(15,`mat-form-field`,9)(16,`mat-label`),iD(17,`Type`),Cc(),pi(18,`mat-select`,10),hE(19,ii,3,4,`mat-option`,11,pE),Cc(),Qv(),Cc(),pi(21,`mat-form-field`,9)(22,`mat-label`),iD(23),ED(24,`unit`),Cc(),hp(25,`input`,12),Qv(),pi(26,`mat-error`),iD(27),ED(28,`fieldError`),Cc()()(),pi(29,`mat-form-field`,13)(30,`mat-label`),iD(31,`Title`),Cc(),hp(32,`input`,14),Qv(),pi(33,`mat-error`),iD(34),ED(35,`fieldError`),Cc()(),pi(36,`mat-form-field`,13)(37,`mat-label`),iD(38,`Vehicle (optional)`),Cc(),pi(39,`mat-select`,15)(40,`mat-option`,16),iD(41,`None`),Cc(),hE(42,ni,2,4,`mat-option`,11,ti),Cc(),Qv(),Cc(),pi(44,`mat-form-field`,13)(45,`mat-label`),iD(46,`Details`),Cc(),hp(47,`textarea`,17),Qv(),Cc()(),pi(48,`mat-dialog-actions`,18)(49,`button`,19),Ep(`click`,function(){return a.cancel()}),iD(50,`Cancel`),Cc(),pi(51,`button`,20),uE(52,ai,1,0,`mat-progress-spinner`,21)(53,oi,2,0,`span`,2),iD(54,` Submit Request `),Cc()()()),e&2&&(av(12),pp(`formGroup`,a.form),av(6),Yv(),av(),gE(a.types),av(4),Sc(`Amount (`,wD(24,6,`currency`),`)`),av(2),Yv(),av(2),Pp(wD(28,8,a.form.get(`amount`))),av(5),Yv(),av(2),Pp(wD(35,10,a.form.get(`title`))),av(5),Yv(),av(3),gE(a.vehicles),av(5),Yv(),av(4),pp(`disabled`,a.submitting()),av(),dE(a.submitting()?52:53))},dependencies:[Gr,zr,en,Ii$1,Lr,Br,hi$1,ht,Pi$1,Ht$1,jt$1,zt,Vt,yt,jn,gt,sr,Ca,xa,Ai$1,Ti,X$1,Nr,oo,gr,Ce$1,Me,m,ee,i],styles:[`[_nghost-%COMP%]{display:block;width:100%}.dialog-header[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;padding:20px 12px 4px 24px}.dialog-header__title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.dialog-header__title[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:26px;color:#fff;background:var(--%NS%mat-sys-primary);border-radius:10px;padding:8px}.dialog-header__title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:18px;font-weight:700;letter-spacing:-.01em}.dialog-header__subtitle[_ngcontent-%COMP%]{display:block;font-size:12.5px;font-weight:500;color:var(--%NS%mat-sys-on-surface-variant);margin-top:1px}.dialog-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:16px 24px 8px}.form-grid[_ngcontent-%COMP%]{display:grid;gap:4px 14px}.form-grid[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{min-width:0}.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.full-width[_ngcontent-%COMP%]{width:100%}.active-toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:4px 0 12px;cursor:pointer;font-size:13.5px}mat-dialog-actions[_ngcontent-%COMP%]{padding:14px 24px 20px;border-top:1px solid var(--%NS%mat-sys-outline-variant)}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:6px}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]   mat-progress-spinner[_ngcontent-%COMP%]{--%NS%mdc-circular-progress-active-indicator-color: white}@media(max-width:640px){.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:1fr}}`]})};function ri(i,t){if(i&1&&iD(0),i&2)Sc(` for `,SE().data.request.vehicleRegistration,` `)}function li(i,t){i&1&&(pi(0,`p`,8),iD(1,`Approving adds this to the vehicle's records, costs and reports right away.`),Cc())}var ke=class i{fb=b(Hr);vehicleService=b(G);auth=b(y);dialogRef=b(T);data=b($e);form=this.fb.nonNullable.group({note:[``]});busy=jo(!1);async confirm(){let t=this.auth.currentUser();if(!t||this.busy())return;this.busy.set(!0);let e=await this.vehicleService.decideApproval(this.data.request.id,this.data.approve,t.id,t.fullName,this.form.getRawValue().note.trim());this.busy.set(!1),e&&this.dialogRef.close(!0)}cancel(){this.dialogRef.close(!1)}static ɵfac=function(e){return new(e||i)};static ɵcmp=jI({type:i,selectors:[[`app-decide-approval-dialog`]],decls:28,vars:12,consts:[[1,`dialog-header`],[1,`dialog-header__title`],[1,`material-symbols-rounded`],[`mat-dialog-title`,``],[1,`dialog-header__subtitle`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Close dialog`,3,`click`],[3,`ngSubmit`,`formGroup`],[1,`dialog-content`],[1,`meta`],[`appearance`,`outline`,1,`full-width`],[`matInput`,``,`rows`,`3`,`formControlName`,`note`],[`align`,`end`],[`mat-button`,``,`type`,`button`,3,`click`],[`mat-flat-button`,``,`color`,`primary`,`type`,`submit`,3,`disabled`]],template:function(e,a){e&1&&(pi(0,`div`,0)(1,`div`,1)(2,`span`,2),iD(3),Cc(),pi(4,`div`)(5,`h2`,3),iD(6),Cc(),pi(7,`span`,4),iD(8),ED(9,`money`),Cc()()(),pi(10,`button`,5),Ep(`click`,function(){return a.cancel()}),pi(11,`span`,2),iD(12,`close`),Cc()()(),pi(13,`form`,6),Ep(`ngSubmit`,function(){return a.confirm()}),pi(14,`mat-dialog-content`,7)(15,`p`,8),iD(16),uE(17,ri,1,1),Cc(),uE(18,li,2,0,`p`,8),pi(19,`mat-form-field`,9)(20,`mat-label`),iD(21,`Note (optional)`),Cc(),hp(22,`textarea`,10),Qv(),Cc()(),pi(23,`mat-dialog-actions`,11)(24,`button`,12),Ep(`click`,function(){return a.cancel()}),iD(25,`Cancel`),Cc(),pi(26,`button`,13),iD(27),Cc()()()),e&2&&(av(3),Pp(a.data.approve?`check_circle`:`cancel`),av(3),Sc(``,a.data.approve?`Approve`:`Reject`,` request`),av(2),Fp(``,a.data.request.title,` · `,wD(9,10,a.data.request.amount)),av(5),pp(`formGroup`,a.form),av(3),Sc(` Requested by `,a.data.request.requestedByName,` `),av(),dE(a.data.request.vehicleRegistration?17:-1),av(),dE(a.data.approve&&a.data.request.payload?18:-1),av(4),Yv(),av(4),pp(`disabled`,a.busy()),av(),Pp(a.busy()?`Saving…`:a.data.approve?`Approve`:`Reject`))},dependencies:[Gr,zr,en,Lr,Br,ht,Pi$1,Ht$1,jt$1,zt,Vt,yt,jn,gt,Ca,xa,Nr,oo,gr,f],styles:[`[_nghost-%COMP%]{display:block;width:100%}.dialog-header[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;padding:20px 12px 4px 24px}.dialog-header__title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.dialog-header__title[_ngcontent-%COMP%]   .material-symbols-rounded[_ngcontent-%COMP%]{font-size:26px;color:#fff;background:var(--%NS%mat-sys-primary);border-radius:10px;padding:8px}.dialog-header__title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:18px;font-weight:700;letter-spacing:-.01em}.dialog-header__subtitle[_ngcontent-%COMP%]{display:block;font-size:12.5px;font-weight:500;color:var(--%NS%mat-sys-on-surface-variant);margin-top:1px}.dialog-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;padding:16px 24px 8px}.form-grid[_ngcontent-%COMP%]{display:grid;gap:4px 14px}.form-grid[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{min-width:0}.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.full-width[_ngcontent-%COMP%]{width:100%}.active-toggle[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:4px 0 12px;cursor:pointer;font-size:13.5px}mat-dialog-actions[_ngcontent-%COMP%]{padding:14px 24px 20px;border-top:1px solid var(--%NS%mat-sys-outline-variant)}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:6px}mat-dialog-actions[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]   mat-progress-spinner[_ngcontent-%COMP%]{--%NS%mdc-circular-progress-active-indicator-color: white}@media(max-width:640px){.form-grid--2[_ngcontent-%COMP%]{grid-template-columns:1fr}}.meta[_ngcontent-%COMP%]{margin:0 0 8px;font-size:13px;color:var(--%NS%mat-sys-on-surface-variant)}`]})};var si=[`switch`];var di=[`*`];function ci(i,t){i&1&&(pi(0,`span`,11),pu(),pi(1,`svg`,13),hp(2,`path`,14),Cc(),pi(3,`svg`,15),hp(4,`path`,16),Cc()())}var mi=new S(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var Ce=class{source;checked;constructor(t,e){this.source=t,this.checked=e}};var Ie=(()=>{class i{_elementRef=b(Tr);_focusMonitor=b(ve$1);_changeDetectorRef=b(qP);defaults=b(mi);_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Ce(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=q();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Be;toggleChange=new Be;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){b(B).load(Ji);let e=b(new Jp(`tabindex`),{optional:!0}),a=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=a.color||`accent`,this.id=this._uniqueId=b(mt).getId(`mat-mdc-slide-toggle-`),this.hideIcon=a.hideIcon??!1,this.disabledInteractive=a.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Ce(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(a){return new(a||i)};static ɵcmp=jI({type:i,selectors:[[`mat-slide-toggle`]],viewQuery:function(a,r){if(a&1&&Tp(si,5),a&2){let u;kE(u=LE())&&(r._switchElement=u.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(a,r){a&2&&(vp(`id`,r.id),fp(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),QE(r.color?`mat-`+r.color:``),Sp(`mat-mdc-slide-toggle-focused`,r._focused)(`mat-mdc-slide-toggle-checked`,r.checked)(`mat-slide-toggle-full-width`,r.fullWidth)(`_mat-animation-noopable`,r._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,zP],color:`color`,disabled:[2,`disabled`,`disabled`,zP],fullWidth:[2,`fullWidth`,`fullWidth`,zP],disableRipple:[2,`disableRipple`,`disableRipple`,zP],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:QP(e)],checked:[2,`checked`,`checked`,zP],hideIcon:[2,`hideIcon`,`hideIcon`,zP],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,zP]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[yD([{provide:tt,useExisting:mo(()=>i),multi:!0},{provide:U,useExisting:i,multi:!0}]),om],ngContentSelectors:di,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(a,r){if(a&1&&(AE(),pi(0,`div`,1)(1,`button`,2,0),Ep(`click`,function(){return r._handleClick()}),hp(3,`div`,3)(4,`span`,4),pi(5,`span`,5)(6,`span`,6)(7,`span`,7),hp(8,`span`,8),Cc(),pi(9,`span`,9),hp(10,`span`,10),Cc(),uE(11,ci,5,0,`span`,11),Cc()()(),pi(12,`label`,12),Ep(`click`,function(C){return C.stopPropagation()}),RE(13),Cc()()),a&2){let u=FE(2);pp(`labelPosition`,r.labelPosition),av(),Sp(`mdc-switch--selected`,r.checked)(`mdc-switch--unselected`,!r.checked)(`mdc-switch--checked`,r.checked)(`mdc-switch--disabled`,r.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,r.disabledInteractive),pp(`tabIndex`,r.disabled&&!r.disabledInteractive?-1:r.tabIndex)(`disabled`,r.disabled&&!r.disabledInteractive),fp(`id`,r.buttonId)(`name`,r.name)(`aria-label`,r.ariaLabel)(`aria-labelledby`,r._getAriaLabelledBy())(`aria-describedby`,r.ariaDescribedby)(`aria-required`,r.required||null)(`aria-checked`,r.checked)(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null),av(9),pp(`matRippleTrigger`,u)(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleCentered`,!0),av(),dE(r.hideIcon?-1:11),av(),pp(`for`,r.buttonId),fp(`id`,r._labelId)}},dependencies:[Fc,J],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})}return i})();var Ut=(()=>{class i{static ɵfac=function(a){return new(a||i)};static ɵmod=HI({type:i});static ɵinj=Sl({imports:[Ie,Q]})}return i})();var ui=(i,t)=>t.kind;function gi(i,t){if(i&1&&(pi(0,`div`,3)(1,`span`,8),iD(2),Cc(),pi(3,`mat-slide-toggle`,9),iD(4),Cc(),Qv(),pi(5,`mat-form-field`,10)(6,`mat-label`),iD(7),ED(8,`unit`),Cc(),hp(9,`input`,11),Qv(),Cc()()),i&2){let e=t.$implicit;pp(`formGroupName`,e.kind),av(2),Pp(e.icon),av(),Yv(),av(),Pp(e.label),av(3),Sc(`Only from (`,wD(8,4,`currency`),`)`),av(2),Yv()}}var Ne=class i{fb=b(Hr);vehicleService=b(G);dialogRef=b(T);kinds=B$1;policy=this.vehicleService.getApprovalPolicy();form=this.fb.nonNullable.group(Object.fromEntries(B$1.map(({kind:t})=>[t,this.fb.nonNullable.group({required:[this.policy.rules[t].required],threshold:[this.policy.rules[t].threshold,[ge.min(0)]]})])));save(){if(this.form.invalid)return;let t=this.form.getRawValue(),e=Object.fromEntries(B$1.map(({kind:a})=>[a,{required:!!t[a].required,threshold:Math.max(0,Number(t[a].threshold)||0)}]));this.vehicleService.saveApprovalPolicy({id:`approvalPolicy`,rules:e}),this.dialogRef.close(!0)}static ɵfac=function(e){return new(e||i)};static ɵcmp=jI({type:i,selectors:[[`app-approval-rules-dialog`]],decls:15,vars:1,consts:[[`mat-dialog-title`,``],[1,`intro`],[1,`rules`,3,`formGroup`],[1,`rule`,3,`formGroupName`],[1,`hint`],[`align`,`end`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`material-symbols-rounded`],[`formControlName`,`required`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`number`,`min`,`0`,`formControlName`,`threshold`]],template:function(e,a){e&1&&(pi(0,`h2`,0),iD(1,`Approval rules`),Cc(),pi(2,`mat-dialog-content`)(3,`p`,1),iD(4,` When a driver, mechanic or finance user records one of these, it goes to a Fleet Manager or Super Admin first. Approving it adds it to the vehicle, its costs and reports straight away; rejecting adds nothing. Managers' own entries never need approval. `),Cc(),pi(5,`form`,2),hE(6,gi,10,6,`div`,3,ui),Cc(),pi(8,`p`,4),iD(9,`"Only from 0" means every entry needs approval.`),Cc()(),pi(10,`mat-dialog-actions`,5)(11,`button`,6),iD(12,`Cancel`),Cc(),pi(13,`button`,7),Ep(`click`,function(){return a.save()}),iD(14,`Save rules`),Cc()()),e&2&&(av(5),pp(`formGroup`,a.form),av(),gE(a.kinds))},dependencies:[Gr,zr,en,Ii$1,Lr,Br,hi$1,ht,Pi$1,Nn,Ht$1,Bt,jt$1,zt,Vt,Nr,oo,yt,jn,gt,Ca,xa,Ut,Ie,m],styles:[`.intro[_ngcontent-%COMP%], .hint[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);line-height:1.5;margin:0 0 12px}.rules[_ngcontent-%COMP%]{display:grid;gap:10px}.rule[_ngcontent-%COMP%]{display:grid;grid-template-columns:28px 1fr 170px;align-items:center;gap:10px}@media(max-width:520px){.rule[_ngcontent-%COMP%]{grid-template-columns:28px 1fr}.rule[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{grid-column:2}}`]})};var hi=i=>[`/vehicles`,i];var fi=(i,t)=>t.value;var vi=(i,t)=>t.id;function _i(i,t){if(i&1){let e=DE();pi(0,`button`,13),Ep(`click`,function(){tu(e);return nu(SE().openRules())}),pi(1,`span`,14),iD(2,`rule`),Cc(),iD(3,` Approval rules `),Cc()}}function bi(i,t){if(i&1){let e=DE();pi(0,`button`,13),Ep(`click`,function(){tu(e);return nu(SE().openWebhooks())}),pi(1,`span`,14),iD(2,`webhook`),Cc(),iD(3,` Webhooks `),Cc()}}function yi(i,t){if(i&1){let e=DE();pi(0,`button`,15),Ep(`click`,function(){tu(e);return nu(SE().openRequestDialog())}),pi(1,`span`,14),iD(2,`add`),Cc(),iD(3,` Request Approval `),Cc()}}function wi(i,t){if(i&1){let e=DE();pi(0,`button`,16),Ep(`click`,function(){let r=tu(e).$implicit;return nu(SE().filter.set(r.value))}),iD(1),Cc()}if(i&2){let e=t.$implicit,a=SE();Sp(`active`,a.filter()===e.value),fp(`aria-selected`,a.filter()===e.value),av(),Sc(` `,e.label,` `)}}function xi(i,t){i&1&&(pi(0,`div`,11),hp(1,`app-empty-state`,17),Cc())}function Si(i,t){if(i&1&&iD(0),i&2){let e=SE().$implicit;Sc(` · `,e.vehicleRegistration,` `)}}function ki(i,t){if(i&1&&(pi(0,`div`)(1,`dt`),iD(2),Cc(),pi(3,`dd`),iD(4),Cc()()),i&2){let e=t.$implicit;av(2),Pp(e.label),av(2),Pp(e.value)}}function Ci(i,t){if(i&1&&(pi(0,`dl`,24),hE(1,ki,5,2,`div`,null,fE),Cc()),i&2){let e=SE().$implicit,a=SE(2);av(),gE(a.details(e))}}function Ni(i,t){if(i&1&&(pi(0,`p`,25),iD(1),Cc()),i&2){let e=SE().$implicit;av(),Pp(e.description)}}function Mi(i,t){if(i&1&&iD(0),i&2){let e=SE(2).$implicit;Sc(` — “`,e.decisionNote,`” `)}}function Ei(i,t){if(i&1&&(iD(0,` · `),pi(1,`a`,28),iD(2,`Recorded on the vehicle`),Cc()),i&2){let e=SE(2).$implicit;av(),pp(`routerLink`,vD(1,hi,e.vehicleId))}}function Di(i,t){if(i&1&&(pi(0,`p`,26),iD(1),ED(2,`enumLabel`),uE(3,Mi,1,1),uE(4,Ei,3,3),Cc()),i&2){let e=SE().$implicit;av(),jp(` `,wD(2,5,e.status),` by `,e.decidedByName,` on `,e.decidedAt?.slice(0,10),` `),av(2),dE(e.decisionNote?3:-1),av(),dE(e.recordId&&e.vehicleId?4:-1)}}function Pi(i,t){if(i&1){let e=DE();pi(0,`div`,27)(1,`button`,29),Ep(`click`,function(){tu(e);let r=SE().$implicit;return nu(SE(2).decide(r,!1))}),iD(2,`Reject`),Cc(),pi(3,`button`,30),Ep(`click`,function(){tu(e);let r=SE().$implicit;return nu(SE(2).decide(r,!0))}),iD(4,`Approve`),Cc()()}}function Ai(i,t){if(i&1&&(pi(0,`article`,18)(1,`header`,19)(2,`div`)(3,`h3`),iD(4),Cc(),pi(5,`p`,20),iD(6),ED(7,`enumLabel`),uE(8,Si,1,1),iD(9),Cc()(),pi(10,`div`,21)(11,`strong`,22),iD(12),ED(13,`money`),Cc(),hp(14,`app-status-badge`,23),ED(15,`enumLabel`),Cc()(),uE(16,Ci,3,0,`dl`,24)(17,Ni,2,1,`p`,25),uE(18,Di,5,7,`p`,26)(19,Pi,5,0,`div`,27),Cc()),i&2){let e=t.$implicit,a=SE(2);av(4),Pp(e.title),av(2),Sc(` `,wD(7,10,e.type),` `),av(2),dE(e.vehicleRegistration?8:-1),av(),Fp(` · by `,e.requestedByName,` on `,e.requestedAt.slice(0,10),` `),av(3),Pp(wD(13,12,e.amount)),av(2),pp(`label`,wD(15,14,e.status))(`tone`,a.tone(e.status)),av(2),dE(a.details(e).length?16:e.description?17:-1),av(2),dE(a.isPending(e)?a.canDecide()?19:-1:18)}}function Oi(i,t){if(i&1&&(pi(0,`div`,12),hE(1,Ai,20,16,`article`,18,vi),Cc()),i&2){let e=SE();av(),gE(e.visible())}}var Ii={PENDING:`warning`,APPROVED:`success`,REJECTED:`critical`};var Xt=class i$2{vehicleService=b(G);permissions=b(b$1);dialog=b(ee$1);store=b(Ye);snackBar=b(je);live=Zn(this.store.approvals$,{initialValue:this.store.approvals});filter=jo(`PENDING`);filters=[{value:`PENDING`,label:`Pending`},{value:`APPROVED`,label:`Approved`},{value:`REJECTED`,label:`Rejected`},{value:`ALL`,label:`All`}];requests=SD(()=>[...this.live()].sort((t,e)=>e.requestedAt.localeCompare(t.requestedAt)));visible=SD(()=>{let t=this.filter();return this.requests().filter(e=>t===`ALL`||e.status===t)});count(t){return this.requests().filter(e=>e.status===t).length}pending=SD(()=>this.count(`PENDING`));approved=SD(()=>this.count(`APPROVED`));rejected=SD(()=>this.count(`REJECTED`));pendingValue=SD(()=>this.requests().filter(t=>t.status===`PENDING`).reduce((t,e)=>t+e.amount,0));canDecide=SD(()=>this.vehicleService.isApprover());details(t){let e=t.payload;if(!e)return[];let a=[],r=(C,ee)=>{ee!=null&&ee!==``&&a.push({label:C,value:String(ee)})},u=(C,ee)=>C.find(Me=>Me.id===ee)?.name??C.find(Me=>Me.id===ee)?.fullName;switch(t.recordCollection){case`fuelTransactions`:r(`Date`,e.date),r(`Odometer`,Iu(Number(e.odometer))),r(`Fuel`,`${Ou(Number(e.litres))} \xD7 ${To(Number(e.pricePerLitre))}`),r(`Station`,e.fuelStation),r(`Full tank`,e.fullTank===!1?`No (part fill)`:`Yes`),r(`Driver`,u(this.vehicleService.getAllDrivers(),e.driverId));break;case`serviceRecords`:case`repairs`:r(`Date`,e.serviceDate??e.repairDate),r(`Garage`,u(this.vehicleService.getAllGarages(),e.garageId)),r(`Mechanic`,u(this.vehicleService.getAllMechanics(),e.mechanicId)),r(`Labour`,To(Number(e.labourCost)));for(let C of e.parts??[])r(`Part`,`${C.quantity} \xD7 ${C.name} @ ${To(C.unitCost)}`);break;case`tyres`:r(`Tyre`,`${e.brand} ${e.size}`),r(`Position`,e.position),r(`Fitted`,e.installationDate);break;case`expenses`:r(`Date`,e.date),r(`Category`,e.category),r(`Vendor`,e.vendor);break}return a}openRules(){this.dialog.open(Ne,{autoFocus:!1,width:`600px`,maxWidth:`94vw`}).afterClosed().subscribe(t=>t&&this.snackBar.open(`Approval rules saved`,`OK`,{duration:3e3}))}tone(t){return Ii[t]}isPending(t){return t.status===`PENDING`}openRequestDialog(){this.dialog.open(Se,{autoFocus:!1,width:`560px`,maxWidth:`92vw`}).afterClosed().subscribe(t=>t&&this.snackBar.open(`Request submitted`,`OK`,{duration:3e3}))}decide(t,e){this.dialog.open(ke,{data:{request:t,approve:e},autoFocus:!1,width:`480px`,maxWidth:`92vw`}).afterClosed().subscribe(a=>a&&this.snackBar.open(`${t.title} ${e?`approved`:`rejected`}`,`OK`,{duration:3e3}))}openWebhooks(){this.dialog.open(be,{autoFocus:!1,width:`640px`,maxWidth:`94vw`})}static ɵfac=function(e){return new(e||i$2)};static ɵcmp=jI({type:i$2,selectors:[[`app-approvals-list`]],decls:15,vars:10,consts:[[`title`,`Approvals`,`subtitle`,`Fuel, spare parts, garage work and other spending waiting for sign-off`],[`mat-stroked-button`,``],[`mat-stroked-button`,``,3,`click`,4,`appCan`],[`mat-flat-button`,``,`color`,`primary`,3,`click`,4,`appCan`],[1,`stat-grid`],[`label`,`Pending`,`icon`,`hourglass_top`,`tone`,`warning`,3,`value`],[`label`,`Pending Value`,`icon`,`payments`,`tone`,`neutral`,3,`value`],[`label`,`Approved`,`icon`,`check_circle`,`tone`,`success`,3,`value`],[`label`,`Rejected`,`icon`,`cancel`,`tone`,`critical`,3,`value`],[`role`,`tablist`,1,`tabs`],[`type`,`button`,`role`,`tab`,3,`active`],[1,`card-surface`],[1,`request-list`],[`mat-stroked-button`,``,3,`click`],[1,`material-symbols-rounded`],[`mat-flat-button`,``,`color`,`primary`,3,`click`],[`type`,`button`,`role`,`tab`,3,`click`],[`icon`,`fact_check`,`title`,`Nothing here`,`message`,`No requests match this filter.`],[1,`request`,`card-surface`],[1,`request__head`],[1,`meta`],[1,`request__side`],[1,`amount`],[3,`label`,`tone`],[1,`details`],[1,`desc`],[1,`decision`],[1,`actions`],[3,`routerLink`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`mat-flat-button`,``,`color`,`primary`,`type`,`button`,3,`click`]],template:function(e,a){e&1&&(pi(0,`app-page-header`,0),uE(1,_i,4,0,`button`,1),sp(2,bi,4,0,`button`,2)(3,yi,4,0,`button`,3),Cc(),pi(4,`div`,4),hp(5,`app-stat-card`,5)(6,`app-stat-card`,6),ED(7,`money`),hp(8,`app-stat-card`,7)(9,`app-stat-card`,8),Cc(),pi(10,`div`,9),hE(11,wi,2,4,`button`,10,fi),Cc(),uE(13,xi,2,0,`div`,11)(14,Oi,3,0,`div`,12)),e&2&&(av(),dE(a.canDecide()?1:-1),av(),pp(`appCan`,`webhooks`),av(),pp(`appCan`,`approvalRequests`),av(2),pp(`value`,a.pending()+``),av(),pp(`value`,wD(7,8,a.pendingValue())),av(2),pp(`value`,a.approved()+``),av(),pp(`value`,a.rejected()+``),av(2),gE(a.filters),av(2),dE(a.visible().length===0?13:14))},dependencies:[dn,X,h,x,y$1,y$2,Nr,oo,i,f],styles:[`.tabs[_ngcontent-%COMP%]{display:flex;gap:4px;margin:4px 0 14px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);overflow-x:auto}.tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:none;border:0;border-bottom:2px solid transparent;padding:10px 14px;font:inherit;font-weight:600;cursor:pointer;white-space:nowrap;color:var(--%NS%mat-sys-on-surface-variant)}.tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary);border-bottom-color:var(--%NS%mat-sys-primary)}.request-list[_ngcontent-%COMP%]{display:grid;gap:12px}.request[_ngcontent-%COMP%]{padding:16px 18px}.request__head[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.request__head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:16px}.request__side[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-end;gap:6px}.amount[_ngcontent-%COMP%]{font-size:18px}.meta[_ngcontent-%COMP%], .desc[_ngcontent-%COMP%], .decision[_ngcontent-%COMP%]{margin:4px 0 0;font-size:13px;color:var(--%NS%mat-sys-on-surface-variant)}.decision[_ngcontent-%COMP%]{margin-top:10px}.actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}.details[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px 16px;margin:10px 0 4px}.details[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{min-width:0}.details[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:12px;color:var(--%NS%mat-sys-on-surface-variant)}.details[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;font-weight:500;overflow-wrap:anywhere}`]})};export{Xt as ApprovalsList};