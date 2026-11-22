import{i as m,n as d,r as h,t as c}from"./chunk-D2RHXWmq.js";import{n as re}from"./chunk-C1fIaW5V.js";import{t as v}from"./chunk-Rf8kMU1U.js";import"./chunk-CYF-RrYF.js";import{$n as pE,A as ao,An as eg,B as so,Bt as Ju,C as Ie$1,Cn as cm,Cr as xa,D as Wl,Dr as s,E as Tt,En as de,Er as r,Et as D,F as kr,Fn as gg,Gn as lD,Gt as Mg,H as va,Hn as kh,Ht as Lh,In as gw,J as Ke$1,Jn as lg,Jt as Nw,L as oa,Lt as I0,M as at,N as bo,P as ca,Pn as fw,Pt as Gh,Q as Qe$2,Qt as RE,R as ot,Rt as II,S as Ba,Sr as x,St as Be,T as Qe$1,Tn as dc,Tt as Cw,U as vi,Un as ki,Ut as Lo,Vt as Ku,W as yi,Wn as kn$1,Wt as M0,X as Ne$1,Xn as nb,Xt as Qe,Y as M,Yn as mw,Yt as Ph,Zn as ne,_r as wI,a as B,an as Uh,ar as qh,at as p,bn as bw,br as wm,bt as Aw,c as j,cn as Xh,ct as vt,d as a,dn as _0,dr as te,en as Se,er as pb,et as gt,fn as _l,ft as Qt$1,gn as at$1,hn as ab,in as Tm,ir as pw,it as no,j as as,jn as er,jt as E0,k as _a,kn as dp,l as q,lr as sm,lt as $s,mn as _w,mr as uw,nn as T0,nr as pn,or as qw,ot as re$1,p as i,pr as ug,q as Io,qn as ld,qt as Nl,s as M$1,st as ue,tn as Sw,tt as ht,u as w,vt as $h,w as Jt$1,x as $r$1,xn as cb,xr as ww,xt as Ay,yn as bm,yr as wl,yt as $r,z as ps,zn as hw,zt as Ih}from"./main-2M6JI4IB.js";var Ne=new x(`MAT_OPTION_PARENT_COMPONENT`);var Ie=new x(`MatOptgroup`);var xe=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}};var le=(()=>{class i{_element=D($r);_changeDetectorRef=D(T0);_parent=D(Ne,{optional:!0});group=D(Ie,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=D(gt).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Be(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Qe;_text;_stateChanges=new te;constructor(){let e=D(M);e.load(Ne$1),e.load(re$1),this._signalDisableRipple=!!this._parent&&kn$1(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let a=this._getHostElement();typeof a.focus==`function`&&a.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!ue(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new xe(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],a=[`mat-icon`,`*`];function d(h,g){if(h&1&&Ph(0,`mat-pseudo-checkbox`,1),h&2){let _=bw();Lh(`disabled`,_.disabled)(`state`,_.selected?`checked`:`unchecked`)}}function u(h,g){if(h&1&&Ph(0,`mat-pseudo-checkbox`,3),h&2){let _=bw();Lh(`disabled`,_.disabled)}}function s(h,g){if(h&1&&(ki(0,`span`,4),nb(1),wl()),h&2){let _=bw();RE(),_l(`(`,_.group.label,`)`)}}return lD({type:i,selectors:[[`mat-option`]],viewQuery:function(g,_){if(g&1&&qh(e,7),g&2){let x;Nw(x=Sw())&&(_._text=x.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(g,_){g&1&&Uh(`click`,function(){return _._selectViaInteraction()})(`keydown`,function(O){return _._handleKeydown(O)}),g&2&&($h(`id`,_.id),kh(`aria-selected`,_.selected)(`aria-disabled`,_.disabled.toString()),eg(`mdc-list-item--selected`,_.selected)(`mat-mdc-option-multiple`,_.multiple)(`mat-mdc-option-active`,_.active)(`mdc-list-item--disabled`,_.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,_0]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:a,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(g,_){g&1&&(Cw(t),uw(0,d,1,2,`mat-pseudo-checkbox`,1),_w(1),ki(2,`span`,2,0),_w(4,1),wl(),uw(5,u,1,1,`mat-pseudo-checkbox`,3),uw(6,s,2,1,`span`,4),Ph(7,`div`,5)),g&2&&(fw(_.multiple?0:-1),RE(5),fw(!_.multiple&&_.selected&&!_.hideSingleSelectionIndicator?5:-1),RE(),fw(_.group&&_.group._inert?6:-1),RE(),Lh(`matRippleTrigger`,_._getHostElement())(`matRippleDisabled`,_.disabled||_.disableRipple))},dependencies:[kr,no],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return i})();function je(i,n,e){if(e.length){let t=n.toArray(),a=e.toArray(),d=0;for(let u=0;u<i+1;u++)t[u].group&&t[u].group===a[d]&&d++;return d}return 0}function Ge(i,n,e,t){return i<e?i:i+n>e+t?Math.max(0,i-t+n):e}var Ht=(()=>{class i{labelPosition=`after`;static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){return lD({type:i,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(a,d){a&2&&eg(`mdc-form-field--align-end`,d.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,d){a&1&&(Cw(),_w(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return i})();var gn=new x(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=D(ne);return()=>bo(i)}});var un=new x(`MAT_SELECT_CONFIG`);var fn=new x(`MatSelectTrigger`);var He=class{source;value;constructor(n,e){this.source=n,this.value=e}};var Yt=(()=>{class i{_viewportRuler=D(Jt$1);_changeDetectorRef=D(T0);_elementRef=D($r);_dir=D(Qt$1,{optional:!0});_idGenerator=D(gt);_renderer=D(dc);_parentFormField=D(so,{optional:!0});ngControl=D(Tt,{self:!0,optional:!0});_liveAnnouncer=D(Ke$1);_defaultOptions=D(un,{optional:!0});_animationsDisabled=$s();_popoverLocation;_initialized=new te;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let a=this.panel.nativeElement,d=je(e,this.options,this.optionGroups),u=t._getHostElement();e===0&&d===1?a.scrollTop=0:a.scrollTop=Ge(u.offsetTop,u.offsetHeight,a.scrollTop,a.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new He(this,e)}_scrollStrategyFactory=D(gn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new te;_errorStateTracker;stateChanges=new te;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Be(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Ie$1.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=sm(()=>{let e=this.options;return e?e.changes.pipe(wm(e),bm(()=>cm(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(bm(()=>this.optionSelectionChanges))});openedChange=new Qe;_openedStream=this.openedChange.pipe(er(e=>e),Se(()=>{}));_closedStream=this.openedChange.pipe(er(e=>!e),Se(()=>{}));selectionChange=new Qe;valueChange=new Qe;constructor(){let e=D(m),t=D(oa,{optional:!0}),a=D(ca,{optional:!0}),d$1=D(new Mg(`tabindex`),{optional:!0}),u=D(yi,{optional:!0}),s=D($r$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new d(e,s||this.ngControl,a,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=d$1==null?0:parseInt(d$1)||0,this._popoverLocation=u?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Qe$1(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Tm(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Tm(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(wm(null),Tm(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let a=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?a.setAttribute(`aria-labelledby`,e):a.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(pn(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(a),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,d=>{d.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),a=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,a=t===40||t===38||t===37||t===39,d=t===13||t===32,u=this._keyManager;if(!u.isTyping()&&d&&!ue(e)||(this.multiple||e.altKey)&&a)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;u.onKeydown(e);let h=this.selected;h&&s!==h&&this._liveAnnouncer.announce(h.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,a=e.keyCode,d=a===40||a===38,u=t.isTyping();if(d&&e.altKey)e.preventDefault(),this.close();else if(!u&&(a===13||a===32)&&t.activeItem&&!ue(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!u&&this._multiple&&a===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(h=>!h.disabled&&!h.selected);this.options.forEach(h=>{h.disabled||(s?h.select():h.deselect())})}else{let s=t.activeItemIndex;t.onKeydown(e),this._multiple&&d&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==s&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!ue(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(a=>{if(this._selectionModel.isSelected(a))return!1;try{return(a.value!=null||this.canSelectNullableOptions)&&this._compareWith(a.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof vi?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new vt(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=cm(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Tm(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),cm(...this.options.map(t=>t._stateChanges)).pipe(Tm(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let a=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(a!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),a!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,a)=>this.sortComparator?this.sortComparator(t,a,e):e.indexOf(t)-e.indexOf(a)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(a=>a.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=p(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],a=[[[`mat-select-trigger`]],`*`],d=[`mat-select-trigger`,`*`];function u(x,O){if(x&1&&(ki(0,`span`,4),nb(1),wl()),x&2){let c=bw();RE(),lg(c.placeholder)}}function s(x,O){x&1&&_w(0)}function h(x,O){if(x&1&&(ki(0,`span`,11),nb(1),wl()),x&2){let c=bw(2);RE(),lg(c.triggerValue)}}function g(x,O){if(x&1&&(ki(0,`span`,5),uw(1,s,1,0)(2,h,2,1,`span`,11),wl()),x&2){let c=bw();RE(),fw(c.customTrigger?1:2)}}function _(x,O){if(x&1){let c=ww();ki(0,`div`,12,1),Uh(`keydown`,function(P){Ku(c);let ln=bw();return Ju(ln._handleKeydown(P))}),_w(2,1),wl()}if(x&2){let c=bw();qw(c.panelClass),eg(`mat-select-panel-animations-enabled`,!c._animationsDisabled)(`mat-primary`,c._parentFormField?.color===`primary`)(`mat-accent`,c._parentFormField?.color===`accent`)(`mat-warn`,c._parentFormField?.color===`warn`)(`mat-undefined`,!c._parentFormField?.color),kh(`id`,c.id+`-panel`)(`aria-multiselectable`,c.multiple)(`aria-label`,c.ariaLabel||null)(`aria-labelledby`,c._getPanelAriaLabelledby())}}return lD({type:i,selectors:[[`mat-select`]],contentQueries:function(O,c,S){if(O&1&&Gh(S,fn,5)(S,le,5)(S,Ie,5),O&2){let P;Nw(P=Sw())&&(c.customTrigger=P.first),Nw(P=Sw())&&(c.options=P),Nw(P=Sw())&&(c.optionGroups=P)}},viewQuery:function(O,c){if(O&1&&qh(e,5)(t,5)(ps,5),O&2){let S;Nw(S=Sw())&&(c.trigger=S.first),Nw(S=Sw())&&(c.panel=S.first),Nw(S=Sw())&&(c._overlayDir=S.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(O,c){O&1&&Uh(`keydown`,function(P){return c._handleKeydown(P)})(`focus`,function(){return c._onFocus()})(`blur`,function(){return c._onBlur()}),O&2&&(kh(`id`,c.id)(`tabindex`,c.disabled?-1:c.tabIndex)(`aria-controls`,c.panelOpen?c.id+`-panel`:null)(`aria-expanded`,c.panelOpen)(`aria-label`,c.ariaLabel||null)(`aria-required`,c.required.toString())(`aria-disabled`,c.disabled.toString())(`aria-invalid`,c.errorState)(`aria-activedescendant`,c._getAriaActiveDescendant()),eg(`mat-mdc-select-disabled`,c.disabled)(`mat-mdc-select-invalid`,c.errorState)(`mat-mdc-select-required`,c.required)(`mat-mdc-select-empty`,c.empty)(`mat-mdc-select-multiple`,c.multiple)(`mat-select-open`,c.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,_0],disableRipple:[2,`disableRipple`,`disableRipple`,_0],tabIndex:[2,`tabIndex`,`tabIndex`,x=>x==null?0:M0(x)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,_0],placeholder:`placeholder`,required:[2,`required`,`required`,_0],multiple:[2,`multiple`,`multiple`,_0],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,_0],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,M0],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,_0]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[pb([{provide:ao,useExisting:i},{provide:Ne,useExisting:i}]),Ay],ngContentSelectors:d,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(O,c){if(O&1&&(Cw(a),ki(0,`div`,2,0),Uh(`click`,function(){return c.open()}),ki(3,`div`,3),uw(4,u,2,1,`span`,4)(5,g,3,1,`span`,5),wl(),ki(6,`div`,6)(7,`div`,7),ld(),ki(8,`svg`,8),Ph(9,`path`,9),wl()()()(),Ih(10,_,3,16,`ng-template`,10),Uh(`detach`,function(){return c.close()})(`backdropClick`,function(){return c.close()})(`overlayKeydown`,function(P){return c._handleOverlayKeydown(P)})),O&2){let S=Aw(1);RE(3),kh(`id`,c._valueId),RE(),fw(c.empty?4:5),RE(6),Lh(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,c._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,c._scrollStrategy)(`cdkConnectedOverlayOrigin`,c._preferredOverlayOrigin||S)(`cdkConnectedOverlayPositions`,c._positions)(`cdkConnectedOverlayWidth`,c._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,c._popoverLocation)}},dependencies:[vi,ps],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return i})();var _n=new x(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var Oe=class{source;checked;constructor(n,e){this.source=n,this.checked=e}};var $t=(()=>{class i{_elementRef=D($r);_focusMonitor=D(ht);_changeDetectorRef=D(T0);defaults=D(_n);_injector=D(ne);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Oe(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=$s();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Qe;toggleChange=new Qe;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){D(M).load(Ne$1);let e=D(new Mg(`tabindex`),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||`accent`,this.id=this._uniqueId=D(gt).getId(`mat-mdc-slide-toggle-`),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get($r$1,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Oe(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`switch`],t=[`*`];function a(d,u){d&1&&(ki(0,`span`,11),ld(),ki(1,`svg`,13),Ph(2,`path`,14),wl(),ki(3,`svg`,15),Ph(4,`path`,16),wl()())}return lD({type:i,selectors:[[`mat-slide-toggle`]],viewQuery:function(u,s){if(u&1&&qh(e,5),u&2){let h;Nw(h=Sw())&&(s._switchElement=h.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(u,s){u&2&&($h(`id`,s.id),kh(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),qw(s.color?`mat-`+s.color:``),eg(`mat-mdc-slide-toggle-focused`,s._focused)(`mat-mdc-slide-toggle-checked`,s.checked)(`mat-slide-toggle-full-width`,s.fullWidth)(`_mat-animation-noopable`,s._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,_0],color:`color`,disabled:[2,`disabled`,`disabled`,_0],fullWidth:[2,`fullWidth`,`fullWidth`,_0],disableRipple:[2,`disableRipple`,`disableRipple`,_0],tabIndex:[2,`tabIndex`,`tabIndex`,d=>d==null?0:M0(d)],checked:[2,`checked`,`checked`,_0],hideIcon:[2,`hideIcon`,`hideIcon`,_0],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,_0]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[pb([{provide:ot,useExisting:Lo(()=>i),multi:!0},{provide:at,useExisting:i,multi:!0}]),Ay],ngContentSelectors:t,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(u,s){if(u&1&&(Cw(),ki(0,`div`,1)(1,`button`,2,0),Uh(`click`,function(){return s._handleClick()}),Ph(3,`div`,3)(4,`span`,4),ki(5,`span`,5)(6,`span`,6)(7,`span`,7),Ph(8,`span`,8),wl(),ki(9,`span`,9),Ph(10,`span`,10),wl(),uw(11,a,5,0,`span`,11),wl()()(),ki(12,`label`,12),Uh(`click`,function(g){return g.stopPropagation()}),_w(13),wl()()),u&2){let h=Aw(2);Lh(`labelPosition`,s.labelPosition),RE(),eg(`mdc-switch--selected`,s.checked)(`mdc-switch--unselected`,!s.checked)(`mdc-switch--checked`,s.checked)(`mdc-switch--disabled`,s.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,s.disabledInteractive),Lh(`tabIndex`,s.disabled&&!s.disabledInteractive?-1:s.tabIndex)(`disabled`,s.disabled&&!s.disabledInteractive),kh(`id`,s.buttonId)(`name`,s.name)(`aria-label`,s.ariaLabel)(`aria-labelledby`,s._getAriaLabelledBy())(`aria-describedby`,s.ariaDescribedby)(`aria-required`,s.required||null)(`aria-checked`,s.checked)(`aria-disabled`,s.disabled&&s.disabledInteractive?`true`:null),RE(9),Lh(`matRippleTrigger`,h)(`matRippleDisabled`,s.disableRipple||s.disabled)(`matRippleCentered`,!0),RE(),fw(s.hideIcon?-1:11),RE(),Lh(`for`,s.buttonId),kh(`id`,s._labelId)}},dependencies:[no,Ht],styles:[`.mdc-switch {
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
`],encapsulation:2})})()}return i})();var Xt=(i,n)=>n.id;var on=(i,n)=>n.value;var bn=(i,n)=>n.cat.id;function vn(i,n){if(i&1&&nb(0),i&2){let e=bw(2);ug(` Question `,e.position(),` of `,e.deckSize(),` `)}}function yn(i,n){if(i&1&&nb(0),i&2){let e=bw(2);ug(` Free practice · `,e.position(),` / `,e.deckSize(),` `)}}function wn(i,n){if(i&1&&(ki(0,`span`,5),uw(1,vn,1,2)(2,yn,1,2),wl()),i&2){let e=bw();RE(),fw(e.isSession()?1:2)}}function kn(i,n){if(i&1&&nb(0),i&2){let e=bw(2);_l(` `,e.timeUp()?`Time's up`:e.clock(),` `)}}function xn(i,n){if(i&1){let e=ww();ki(0,`button`,12),Uh(`click`,function(){Ku(e);let a=bw();return Ju(a.toggleTimer())}),Ph(1,`i`,13),uw(2,kn,1,1),wl()}if(i&2){let e=bw();Lh(`matButton`,e.timeUp()&&!e.revealed()?`tonal`:`outlined`)(`title`,e.timerEnabled()?`Turn timer off (T)`:`Turn timer on (T)`),kh(`data-tone`,e.timeUp()&&!e.revealed()?`warning`:`neutral`)(`aria-pressed`,e.timerEnabled())(`aria-label`,e.timerEnabled()?null:`Timer off`),RE(),qw(`ti `+(e.timerEnabled()?`ti-clock`:`ti-clock-off`)),RE(),fw(e.timerEnabled()?2:-1)}}function Sn(i,n){if(i&1&&(ki(0,`mat-option`,21),nb(1),wl()),i&2){let e=n.$implicit,t=bw(2);Lh(`value`,e),RE(),lg(t.topicName(e))}}function Cn(i,n){if(i&1&&(ki(0,`mat-button-toggle`,21),nb(1),wl()),i&2){let e=n.$implicit;Lh(`value`,e.id),RE(),lg(e.label)}}function Mn(i,n){if(i&1&&(ki(0,`mat-button-toggle`,26),nb(1),wl()),i&2){let e=n.$implicit;Lh(`value`,e.id)(`title`,e.hint),RE(),lg(e.label)}}function Nn(i,n){if(i&1&&(ki(0,`strong`),nb(1),wl(),nb(2)),i&2){let e=bw(2);RE(),lg(e.pool().length),RE(),_l(` question`,e.pool().length===1?``:`s`,` in scope `)}}function In(i,n){if(i&1){let e=ww();ki(0,`button`,29),Uh(`click`,function(){Ku(e);let a=bw(3);return Ju(a.resetScope())}),nb(1),wl()}if(i&2){let e=bw(3);RE(),_l(` Use all `,e.trackLabel(),` questions `)}}function On(i,n){if(i&1&&(nb(0,` No questions match. `),uw(1,In,2,1,`button`,28)),i&2){let e=bw(2);RE(),fw(e.scopeNarrowed()?1:-1)}}function Tn(i,n){if(i&1&&(ki(0,`mat-button-toggle`,21),nb(1),wl()),i&2){let e=n.$implicit;Lh(`value`,e.value),RE(),lg(e.label)}}function En(i,n){if(i&1){let e=ww();ki(0,`section`,30)(1,`h3`,31),nb(2,`Session`),wl(),ki(3,`div`,17)(4,`span`,32),nb(5,`Length`),wl(),ki(6,`mat-button-toggle-group`,33),Uh(`change`,function(a){Ku(e);let d=bw(2);return Ju(d.setSize(a.value))}),gw(7,Tn,2,2,`mat-button-toggle`,21,on),wl()(),ki(9,`div`,17)(10,`span`,34),nb(11,`Timer`),wl(),ki(12,`mat-slide-toggle`,35),Uh(`change`,function(){Ku(e);let a=bw(2);return Ju(a.toggleTimer())}),wl(),ki(13,`span`,36),nb(14),ki(15,`span`,37),nb(16,`2 min per question · 5 for design & coding`),wl()()()(),ki(17,`div`,38)(18,`button`,39),Uh(`click`,function(){Ku(e);let a=bw(2);return Ju(a.startSession())}),Ph(19,`i`,40),nb(20),ki(21,`kbd`,41),nb(22,`Enter`),wl()(),ki(23,`button`,42),Uh(`click`,function(){Ku(e);let a=bw(2);return Ju(a.startFree())}),Ph(24,`i`,43),nb(25,` Free practice `),wl()()}if(i&2){let e=bw(2);RE(6),Lh(`hideSingleSelectionIndicator`,!0)(`value`,e.sizeValue()),RE(),mw(e.sizeChips()),RE(5),Lh(`checked`,e.timerEnabled()),RE(2),_l(` `,e.timerEnabled()?`Thinking timer on`:`Thinking timer off`,` `),RE(6),_l(` Start `,e.effectiveSize(),`-question session `)}}function Dn(i,n){if(i&1){let e=ww();ki(0,`div`,10)(1,`p`,14),nb(2,` Answer out loud, reveal the model answer, then rate yourself. Weak and unmastered questions come up first. `),wl(),ki(3,`section`,15)(4,`h3`,16),nb(5,`Questions from`),wl(),ki(6,`div`,17)(7,`span`,18),nb(8,`Topic`),wl(),ki(9,`mat-form-field`,19)(10,`mat-select`,20),II(),gw(11,Sn,2,2,`mat-option`,21,hw),wl()()(),ki(13,`div`,17)(14,`span`,22),nb(15,`Level`),wl(),ki(16,`mat-button-toggle-group`,23),Uh(`change`,function(a){Ku(e);let d=bw();return Ju(d.setLevel(a.value))}),gw(17,Cn,2,2,`mat-button-toggle`,21,Xt),wl()(),ki(19,`div`,17)(20,`span`,24),nb(21,`Focus`),wl(),ki(22,`mat-button-toggle-group`,25),Uh(`change`,function(a){Ku(e);let d=bw();return Ju(d.setFocus(a.value))}),gw(23,Mn,2,3,`mat-button-toggle`,26,Xt),wl()(),ki(25,`p`,27),uw(26,Nn,3,2)(27,On,2,1),wl()(),uw(28,En,26,5),wl()}if(i&2){let e=bw();RE(10),Lh(`formField`,e.scopeForm.topic),wI(),RE(),mw(e.topicIds()),RE(5),Lh(`hideSingleSelectionIndicator`,!0)(`value`,e.level()),RE(),mw(e.levelOptions),RE(5),Lh(`hideSingleSelectionIndicator`,!0)(`value`,e.focus()),RE(),mw(e.focusOptions),RE(3),fw(e.pool().length?26:27),RE(2),fw(e.pool().length?28:-1)}}function An(i,n){if(i&1&&Ph(0,`mat-progress-bar`,59),i&2){let e=bw(3);eg(`mock-timer--low`,e.secondsLeft()<=30),Lh(`value`,e.secondsLeft()/(e.secondsTotal()||1)*100)}}function Rn(i,n){i&1&&(ki(0,`span`,50),Ph(1,`i`,60),nb(2,` Mastered`),wl())}function Pn(i,n){if(i&1&&(ki(0,`span`,51),nb(1),wl()),i&2){let e=n,t=bw(3);kh(`data-tone`,t.ratingTone[e]),RE(),_l(` Last time: `,t.ratingLabel[e],` `)}}function zn(i,n){if(i&1){let e=ww();ki(0,`button`,65),Uh(`click`,function(){let a=Ku(e).$implicit,d=bw(4);return Ju(d.rate(a.value))}),Ph(1,`i`,13),nb(2),ki(3,`kbd`,66),nb(4),wl()()}if(i&2){let e=n.$implicit,t=bw(4);Lh(`title`,e.key),kh(`data-tone`,t.ratingTone[e.value]),RE(),qw(`ti `+e.icon),RE(),_l(` `,e.label,` `),RE(2),lg(e.key)}}function Fn(i,n){if(i&1&&(ki(0,`div`,61),Ph(1,`app-answer`,62),wl(),ki(2,`div`,63)(3,`span`,34),nb(4,`How did you do?`),wl(),ki(5,`div`,52),gw(6,zn,5,6,`button`,64,on),wl()()),i&2){let e=bw(),t=bw(2);RE(),Lh(`categoryId`,e.cat.id)(`questionId`,e.id),RE(5),mw(t.ratings)}}function Ln(i,n){if(i&1){let e=ww();ki(0,`button`,67),Uh(`click`,function(){Ku(e);let a=bw(3);return Ju(a.end())}),Ph(1,`i`,68),nb(2,` End & see results `),wl()}}function Vn(i,n){if(i&1){let e=ww();uw(0,An,1,3,`mat-progress-bar`,44),ki(1,`div`,45)(2,`p`,46),nb(3,`"`),Ph(4,`app-rich-text`,47),nb(5,`"`),wl(),ki(6,`div`,48)(7,`span`,49),nb(8),wl(),uw(9,Rn,3,0,`span`,50),uw(10,Pn,2,2,`span`,51),wl()(),uw(11,Fn,8,2),ki(12,`div`,52)(13,`button`,53),Uh(`click`,function(){Ku(e);let a=bw(2);return Ju(a.toggleReveal())}),Ph(14,`i`,13),nb(15),wl(),ki(16,`button`,54),Uh(`click`,function(){Ku(e);let a=bw(2);return Ju(a.rate(`skipped`))}),Ph(17,`i`,55),nb(18,` Skip `),wl(),ki(19,`a`,56),Ph(20,`i`,57),nb(21),wl(),uw(22,Ln,3,0,`button`,58),wl()}if(i&2){let e,t=n,a=bw(2);fw(a.timerEnabled()?0:-1),RE(4),Lh(`text`,t.q),RE(3),Xh(`color`,t.cat.color)(`background`,t.cat.color+`18`),RE(),lg(t.cat.title),RE(),fw(a.prepared().has(t.id)?9:-1),RE(),fw((e=a.lastReview(t.id))?10:-1,e),RE(),fw(a.revealed()?11:-1),RE(2),kh(`data-tone`,a.timeUp()&&!a.revealed()?`warning`:`neutral`),RE(),qw(`ti `+(a.revealed()?`ti-eye-off`:`ti-eye`)),RE(),_l(` `,a.revealed()?`Hide Answer`:`Reveal Answer`,` `),RE(4),Lh(`href`,a.docsUrl(t.q),dp),RE(2),_l(` `,a.docsLabel(),` `),RE(),fw(a.results().length?22:-1)}}function Bn(i,n){if(i&1&&uw(0,Vn,23,17),i&2){let e,t=bw();fw((e=t.current())?0:-1,e)}}function qn(i,n){if(i&1&&(ki(0,`span`,76),nb(1),wl()),i&2){bw();let e=cb(0);RE(),_l(``,e.counts.skipped,` skipped`)}}function Wn(i,n){if(i&1&&(ki(0,`span`,84),nb(1),wl()),i&2){let e=n.$implicit;Xh(`color`,e.cat.color)(`background`,e.cat.color+`18`),RE(),ug(``,e.cat.title,` · `,e.missed,` missed`)}}function jn(i,n){if(i&1&&(ki(0,`div`,78)(1,`span`,34),nb(2,`Work on next`),wl(),ki(3,`div`,48),gw(4,Wn,2,6,`span`,83,bn),wl()()),i&2){bw();let e=cb(0);RE(4),mw(e.weakTopics)}}function Gn(i,n){if(i&1&&(ki(0,`li`,80)(1,`span`,85),Ph(2,`app-rich-text`,47),wl(),ki(3,`span`,86)(4,`span`,51),nb(5),wl(),ki(6,`span`,87),nb(7),wl()()()),i&2){let e=n.$implicit,t=bw(2);RE(2),Lh(`text`,e.item.q),RE(2),kh(`data-tone`,t.ratingTone[e.rating]),RE(),lg(t.ratingLabel[e.rating]),RE(2),lg(t.fmt(e.seconds))}}function Hn(i,n){if(i&1){let e=ww();ki(0,`button`,82),Uh(`click`,function(){Ku(e);let a=bw(3);return Ju(a.starMissed())}),Ph(1,`i`,91),nb(2),wl()}if(i&2){bw(2);let e=cb(0);RE(2),_l(` Star `,e.unstarredMissed.length,` missed `)}}function Kn(i,n){if(i&1){let e=ww();ki(0,`button`,88),Uh(`click`,function(){Ku(e);let a=bw(2);return Ju(a.retryMissed())}),Ph(1,`i`,89),nb(2),wl(),uw(3,Hn,3,1,`button`,90)}if(i&2){bw();let e=cb(0);RE(2),_l(` Retry `,e.missed.length,` missed `),RE(),fw(e.unstarredMissed.length?3:-1)}}function Un(i,n){if(i&1){let e=ww();gg(0),ki(1,`div`,11)(2,`div`,69)(3,`div`)(4,`span`,70),nb(5),wl(),ki(6,`span`,71),nb(7,`score`),wl()(),ki(8,`div`,72)(9,`span`,73),nb(10),wl(),ki(11,`span`,74),nb(12),wl(),ki(13,`span`,75),nb(14),wl(),uw(15,qn,2,1,`span`,76),ki(16,`span`,76),Ph(17,`i`,77),nb(18),wl()()(),uw(19,jn,6,0,`div`,78),ki(20,`ol`,79),gw(21,Gn,8,4,`li`,80,pw),wl(),ki(23,`div`,52),uw(24,Kn,4,2),ki(25,`button`,81),Uh(`click`,function(){Ku(e);let a=bw();return Ju(a.phase.set(`setup`))}),Ph(26,`i`,40),nb(27,` New session `),wl(),ki(28,`button`,82),Uh(`click`,function(){Ku(e);let a=bw();return Ju(a.closed.emit())}),nb(29,` Done `),wl()()()}if(i&2){let e=bw(),t=ab(e.summary());RE(5),_l(``,t.score,`%`),RE(5),_l(``,t.counts.nailed,` nailed`),RE(2),_l(``,t.counts.shaky,` shaky`),RE(2),_l(``,t.counts.blanked,` blanked`),RE(),fw(t.counts.skipped?15:-1),RE(3),ug(` `,t.totalTime,` total · `,t.avgTime,` avg `),RE(),fw(t.weakTopics.length?19:-1),RE(2),mw(e.results()),RE(3),fw(t.missed.length?24:-1),RE(),Lh(`matButton`,t.missed.length?`tonal`:`filled`),kh(`data-tone`,t.missed.length?`neutral`:null)}}var Yn=/* @__PURE__ */ new Set([`frontend-system-design`,`coding-round`,`nodejs-system-design`,`nodejs-coding-round`,`fullstack-scenarios`,`lld-design`]);var $n=120;var Xn=300;var se=[5,10,20];var Ke=1e3;var Qt=30;var Zt=`prep_mock_size`;var Jt=`prep_mock_level`;var en=`prep_mock_focus`;var rn=i=>`prep_mock_topic_${i}`;function Qn(i,n){let e=B(rn(i))??``;return n.some(t=>t.id===e)?e:``}var tn=`prep_mock_timer`;var Zn=864e5;var Jn={nailed:`Nailed it`,shaky:`Shaky`,blanked:`Blanked`,skipped:`Skipped`};function nn(i,n){return i.map(e=>({item:e,key:Math.pow(Math.random(),1/n(e))})).sort((e,t)=>t.key-e.key).map(e=>e.item)}function Te(i){let n=Math.max(0,Math.round(i));return`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`}var an=class i$1{topics=I0.required();prepared=I0.required();starred=I0.required();mode=I0(`angular`);docsLabel=at$1(()=>i(this.mode()).docsLabel);trackLabel=at$1(()=>i(this.mode()).label);scopeModel=Nl(()=>({topic:Qn(this.mode(),this.topics())}));scopeForm=Ba(this.scopeModel);topicId=at$1(()=>this.scopeModel().topic||null);level=Be(M$1(Jt,`all`,n=>n===`all`||n===`core`||n===`senior`));focus=Be(M$1(en,`all`,n=>n===`all`||n===`unprepared`||n===`starred`));pool=at$1(()=>{let n=this.topicId(),e=this.level(),t=this.focus(),a$1=this.prepared(),d=this.starred();return(n?this.topics().filter(s=>s.id===n):this.topics()).flatMap(s=>s.questions.filter(h=>(e===`all`||a(h)===e)&&(t===`unprepared`?!a$1.has(h.id):t===`starred`?d.has(h.id):!0)).map(h=>({id:h.id,q:h.text,cat:s})))});scopeNarrowed=at$1(()=>!!this.topicId()||this.level()!==`all`||this.focus()!==`all`);setLevel(n){this.level.set(n),q(Jt,n)}setFocus(n){this.focus.set(n),q(en,n)}levelOptions=[{id:`all`,label:`All levels`},{id:`core`,label:`Core`},{id:`senior`,label:`Senior`}];topicIds=at$1(()=>[``,...this.topics().map(n=>n.id)]);topicName=n=>n?this.topics().find(e=>e.id===n)?.title??n:`All ${this.trackLabel()} topics`;sizeValue=at$1(()=>this.sizeChips().find(n=>n.count===this.effectiveSize())?.value??null);focusOptions=[{id:`all`,label:`Everything`,hint:`All questions; weak and unmastered ones come first`},{id:`unprepared`,label:`Unmastered`,hint:`Only questions you have not mastered`},{id:`starred`,label:`Starred`,hint:`Only questions you starred`}];sizeChips=at$1(()=>{let n=this.pool().length,e=se.filter(t=>t<n).map(t=>({value:t,count:t,label:String(t)}));return n<=Qt&&e.push({value:Ke,count:n,label:`All (${n})`}),e});resetScope(){this.scopeModel.set({topic:``}),this.setLevel(`all`),this.setFocus(`all`)}preparedChange=E0();starQuestions=E0();closed=E0();sizes=se;ratings=h;ratingLabel=Jn;ratingTone={nailed:`positive`,shaky:`warning`,blanked:`negative`,skipped:`neutral`};fmt=Te;phase=Be(`setup`);isSession=Be(!1);sessionSize=Be(M$1(Zt,se[0],n=>n===Ke||se.includes(n)));effectiveSize=at$1(()=>{let n=this.pool().length,e=this.sessionSize();return Math.min(e===Ke&&n>Qt?se[0]:e,n)});current=Be(null);revealed=Be(!1);position=Be(0);deckSize=Be(0);results=Be([]);timerEnabled=Be(!!M$1(tn,!0));secondsLeft=Be(0);secondsTotal=Be(0);timeUp=at$1(()=>this.timerEnabled()&&this.secondsLeft()<=0);clock=at$1(()=>Te(this.secondsLeft()));reviews=Be(M$1(c,{}));deck=[];deckSignature=``;questionStartedAt=0;timerId=null;summary=at$1(()=>{let n=this.results(),e={nailed:0,shaky:0,blanked:0,skipped:0};for(let g of n)e[g.rating]++;let t=e.nailed+e.shaky+e.blanked,a=t?Math.round((e.nailed+e.shaky*.5)/t*100):0,d=n.reduce((g,_)=>g+_.seconds,0),u=n.filter(g=>g.rating!==`nailed`).map(g=>g.item),s=this.starred(),h=/* @__PURE__ */ new Map;for(let g of u){let _=h.get(g.cat.id)??{cat:g.cat,missed:0};_.missed++,h.set(g.cat.id,_)}return{counts:e,score:a,totalTime:Te(d),avgTime:Te(n.length?d/n.length:0),missed:u,unstarredMissed:u.filter(g=>!s.has(g.id)),weakTopics:[...h.values()].sort((g,_)=>_.missed-g.missed).slice(0,3)}});constructor(){xa(()=>w(rn(this.mode()),this.scopeModel().topic));let n=D($r).nativeElement,e=document.activeElement,t=document.body.style.overflow;document.body.style.overflow=`hidden`;let a=[...document.querySelectorAll(`app-nav, #main`)].filter(d=>!d.inert);a.forEach(d=>d.inert=!0),pE(()=>{document.body.appendChild(n),n.focus()}),D(de).onDestroy(()=>{this.stopTimer(),n.remove(),a.forEach(d=>d.inert=!1),document.body.style.overflow=t,e?.focus?.()})}setSize(n){this.sessionSize.set(n),q(Zt,n)}startSession(){let n=this.shuffle(this.pool()).slice(0,this.effectiveSize());this.begin(n,!0)}startFree(){this.begin(this.shuffle(this.pool()),!1),this.deckSignature=this.signatureOf(this.pool())}retryMissed(){let n=this.summary().missed;n.length&&this.begin(nn(n,()=>1),!0)}starMissed(){this.starQuestions.emit(this.summary().unstarredMissed.map(n=>n.id))}toggleReveal(){let n=!this.revealed();this.revealed.set(n),n&&this.stopTimer()}toggleTimer(){let n=!this.timerEnabled();this.timerEnabled.set(n),q(tn,n);let e=this.current();this.phase()!==`question`||!e||(n&&!this.revealed()?this.startTimer(e.cat.id):this.stopTimer())}rate(n){let e=this.current();if(!e)return;let t=(Date.now()-this.questionStartedAt)/1e3;if(this.results.update(a=>[...a,{item:e,rating:n,seconds:t}]),n!==`skipped`){this.reviews.update(d=>s(r({},d),{[e.id]:{r:n,t:Date.now()}})),q(c,this.reviews());let a=this.prepared().has(e.id);n===`nailed`&&!a&&this.preparedChange.emit({id:e.id,prepared:!0}),n===`blanked`&&a&&this.preparedChange.emit({id:e.id,prepared:!1})}this.isSession()&&this.position()>=this.deck.length?this.finish():this.next()}end(){this.results().length?this.finish():this.closed.emit()}lastReview(n){return this.reviews()[n]?.r??null}docsUrl(n){let e=encodeURIComponent(n);return`https://www.google.com/search?q=site%3A${i(this.mode()).docsSite}+${e}`}handleKey(n){if(n.repeat)return n.key===` `||n.key===`Enter`;let e=!!n.target?.closest(`button, a`),t=this.phase();if(n.key===`Escape`)return t===`question`?this.end():this.closed.emit(),!0;if(t===`setup`)return n.key===`Enter`&&!e&&this.pool().length?(this.startSession(),!0):!1;if(t===`summary`)return n.key===`r`&&this.summary().missed.length?(this.retryMissed(),!0):n.key===`Enter`&&!e?(this.phase.set(`setup`),!0):!1;switch(n.key){case` `:return e?!1:(this.toggleReveal(),!0);case`1`:case`2`:case`3`:return this.revealed()?(this.rate(h[Number(n.key)-1].value),!0):!1;case`n`:return this.rate(`skipped`),!0;case`t`:return this.toggleTimer(),!0;default:return!1}}begin(n,e){n.length&&(this.deck=n,this.deckSignature=``,this.isSession.set(e),this.results.set([]),this.position.set(0),this.deckSize.set(n.length),this.phase.set(`question`),this.next())}next(){if(!this.isSession()){let e=this.pool();if(!e.length){this.end();return}let t=this.signatureOf(e);if(t!==this.deckSignature&&this.position()<this.deck.length){let a=new Set(e.map(g=>g.id)),d=new Set(this.deck.map(g=>g.id)),u=this.deck.slice(this.position()).filter(g=>a.has(g.id)),s=this.shuffle(e.filter(g=>!d.has(g.id))),h=this.deck.slice(0,this.position()).filter(g=>a.has(g.id));this.deck=[...h,...u,...s],this.position.set(h.length),this.deckSize.set(this.deck.length),this.deckSignature=t}if(this.position()>=this.deck.length){let a=this.shuffle(e),d=this.current()?.id;a.length>1&&a[0].id===d&&a.push(a.shift()),this.deck=a,this.deckSignature=t,this.position.set(0),this.deckSize.set(a.length)}}let n=this.deck[this.position()];this.position.update(e=>e+1),this.current.set(n),this.revealed.set(!1),this.questionStartedAt=Date.now(),this.startTimer(n.cat.id)}finish(){this.stopTimer(),this.current.set(null),this.phase.set(`summary`)}shuffle(n){let e=this.prepared(),t=this.starred(),a=this.reviews(),d=Date.now();return nn(n,({id:u})=>{let s=e.has(u)?1:4;t.has(u)&&(s+=2);let h=a[u];return h?.r===`blanked`?s*=3:h?.r===`shaky`?s*=2:h?.r===`nailed`&&d-h.t<3*Zn&&(s*=.5),s})}signatureOf(n){return n.map(e=>e.id).join(`\0`)}startTimer(n){this.stopTimer();let e=Yn.has(n)?Xn:$n;this.secondsTotal.set(e),this.secondsLeft.set(e),this.timerEnabled()&&(this.timerId=setInterval(()=>{let t=this.secondsLeft()-1;this.secondsLeft.set(t),t<=0&&this.stopTimer()},1e3))}stopTimer(){this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}static ɵfac=function(e){return new(e||i$1)};static ɵcmp=lD({type:i$1,selectors:[[`app-mock-interview`]],hostAttrs:[`role`,`dialog`,`aria-modal`,`true`,`aria-label`,`Mock interview`,`tabindex`,`-1`],inputs:{topics:[1,`topics`],prepared:[1,`prepared`],starred:[1,`starred`],mode:[1,`mode`]},outputs:{preparedChange:`preparedChange`,starQuestions:`starQuestions`,closed:`closed`},decls:14,vars:4,consts:[[1,`mock-stage`],[1,`glass-panel`,`animate-fade-in`,`spotlight-card`],[1,`flex-between`],[1,`spotlight-label`],[1,`ti`,`ti-dice-5`,`text-[14px]`],[1,`mock-count`],[1,`mock-top-actions`],[`type`,`button`,1,`mock-clock`,`btn-xs`,3,`matButton`,`title`],[`matIconButton`,``,`type`,`button`,`data-tone`,`neutral`,`aria-label`,`Close mock interview`,1,`btn-xs`,3,`click`,`title`],[1,`ti`,`ti-x`],[1,`mock-setup`],[1,`mock-summary`],[`type`,`button`,1,`mock-clock`,`btn-xs`,3,`click`,`matButton`,`title`],[`matButtonIcon`,``],[1,`mock-intro`],[`aria-labelledby`,`mock-scope-title`,1,`mock-group`],[`id`,`mock-scope-title`,1,`mock-group-title`],[1,`mock-field`],[`id`,`mock-topic-label`,1,`mock-field-label`],[1,`mock-select`],[`id`,`mock-topic`,`aria-labelledby`,`mock-topic-label`,3,`formField`],[3,`value`],[`id`,`mock-level-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-level-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[`id`,`mock-focus-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-focus-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[3,`value`,`title`],[`aria-live`,`polite`,1,`mock-scope`],[`type`,`button`,1,`text-link`],[`type`,`button`,1,`text-link`,3,`click`],[`aria-labelledby`,`mock-session-title`,1,`mock-group`],[`id`,`mock-session-title`,1,`mock-group-title`],[`id`,`mock-size-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-size-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[1,`mock-field-label`],[`hideIcon`,``,`aria-label`,`Thinking timer`,3,`change`,`checked`],[1,`mock-switch-text`],[1,`mock-switch-help`],[1,`mock-actions`],[`matButton`,`filled`,`type`,`button`,1,`btn-m`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-player-play`],[1,`mock-kbd-inline`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`btn-m`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-infinity`],[`mode`,`determinate`,`aria-hidden`,`true`,1,`mock-timer`,`progress-xs`,3,`mock-timer--low`,`value`],[1,`spotlight-q-box`],[1,`spotlight-q-text`],[3,`text`],[1,`mock-tags`],[1,`spotlight-cat-tag`],[`data-tone`,`positive`,1,`badge`],[1,`badge`],[1,`flex-wrap-gap`],[`matButton`,`tonal`,`type`,`button`,`title`,`Space`,3,`click`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,`title`,`N`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-player-skip-forward`],[`matButton`,`tonal`,`data-tone`,`neutral`,`target`,`_blank`,`rel`,`noopener`,3,`href`],[`matButtonIcon`,``,1,`ti`,`ti-external-link`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`mock-end`],[`mode`,`determinate`,`aria-hidden`,`true`,1,`mock-timer`,`progress-xs`,3,`value`],[1,`ti`,`ti-circle-check`],[1,`spotlight-answer`,`animate-fade-in`],[3,`categoryId`,`questionId`],[1,`mock-rate`],[`matButton`,`tonal`,`type`,`button`,3,`title`],[`matButton`,`tonal`,`type`,`button`,3,`click`,`title`],[1,`mock-kbd`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`mock-end`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-flag`],[1,`mock-score`],[1,`mock-score-val`],[1,`mock-score-label`],[1,`mock-score-stats`],[1,`mock-stat`,`mock-stat--nailed`],[1,`mock-stat`,`mock-stat--shaky`],[1,`mock-stat`,`mock-stat--blanked`],[1,`mock-stat`],[1,`ti`,`ti-clock`],[1,`mock-field`,`mock-field--col`],[1,`mock-results`],[1,`mock-result`],[`type`,`button`,`title`,`Enter`,3,`click`,`matButton`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,3,`click`],[1,`spotlight-cat-tag`,`mock-weak`,3,`color`,`background`],[1,`spotlight-cat-tag`,`mock-weak`],[1,`mock-result-q`],[1,`mock-result-meta`],[1,`mock-result-time`],[`matButton`,`filled`,`type`,`button`,`title`,`R`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-repeat`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`],[`matButtonIcon`,``,1,`ti`,`ti-star`]],template:function(e,t){if(e&1&&(ki(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`span`,3),Ph(4,`i`,4),nb(5,` Mock Interview `),uw(6,wn,3,1,`span`,5),wl(),ki(7,`div`,6),uw(8,xn,3,8,`button`,7),ki(9,`button`,8),Uh(`click`,function(){return t.phase()===`question`?t.end():t.closed.emit()}),Ph(10,`i`,9),wl()()(),uw(11,Dn,29,7,`div`,10)(12,Bn,1,1)(13,Un,30,12,`div`,11),wl()()),e&2){let a;RE(6),fw(t.phase()===`question`?6:-1),RE(2),fw(t.phase()===`question`?8:-1),RE(),Lh(`title`,t.phase()===`question`&&t.results().length?`End session (Esc)`:`Close (Esc)`),RE(2),fw((a=t.phase())===`setup`?11:a===`question`?12:a===`summary`?13:-1)}},dependencies:[re,Wl,v,Io,_a,va,as,Qe$2,le,j,Yt,$t],styles:[`[_nghost-%COMP%]{position:fixed;inset:0;z-index:110;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:rgb(var(--%NS%c-black) / .6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);overscroll-behavior:contain;outline:none;animation:_ngcontent-%COMP%_mock-backdrop-in .2s ease-out both}.mock-stage[_ngcontent-%COMP%]{width:100%;max-width:680px;max-height:100%;display:flex}.mock-stage[_ngcontent-%COMP%] > .spotlight-card[_ngcontent-%COMP%]{width:100%;max-height:calc(100dvh - 48px);overflow-y:auto;overscroll-behavior:contain;background:var(--%NS%color-surface-1);border:1px solid var(--%NS%color-border-strong);box-shadow:0 24px 64px rgb(var(--%NS%c-black) / .5),0 0 0 1px rgb(var(--%NS%c-rose) / .08)}@keyframes _ngcontent-%COMP%_mock-backdrop-in{0%{opacity:0}}@media(max-width:560px){[_nghost-%COMP%]{padding:12px}.mock-stage[_ngcontent-%COMP%] > .spotlight-card[_ngcontent-%COMP%]{max-height:calc(100dvh - 24px);padding:18px}}.spotlight-answer[_ngcontent-%COMP%]{margin:4px 0}.mock-count[_ngcontent-%COMP%]{margin-left:4px;font:600 .68rem var(--%NS%font-mono);color:var(--%NS%color-text-subtle);letter-spacing:0}.mock-top-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.mock-clock[_ngcontent-%COMP%]{font-family:var(--%NS%font-mono);font-variant-numeric:tabular-nums}.mock-timer[_ngcontent-%COMP%]{margin-top:-8px;--%NS%mat-progress-bar-active-indicator-color: var(--%NS%color-brand)}.mock-timer--low[_ngcontent-%COMP%]{--%NS%mat-progress-bar-active-indicator-color: var(--%NS%color-warning)}.mock-setup[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.mock-intro[_ngcontent-%COMP%]{margin:0;font-size:.82rem;line-height:1.55;color:var(--%NS%color-text-muted)}.mock-group[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:16px;border:1px solid var(--%NS%color-border);border-radius:var(--%NS%radius-lg);background:var(--%NS%color-surface-1)}.mock-group-title[_ngcontent-%COMP%]{margin:0 0 2px;font:700 .85rem var(--%NS%font-display);letter-spacing:-.01em;color:var(--%NS%color-text-primary)}.mock-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:10px}.mock-scope[_ngcontent-%COMP%]{margin:2px 0 0;padding-top:12px;border-top:1px solid var(--%NS%color-border);font-size:.8rem;color:var(--%NS%color-text-muted)}.mock-scope[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--%NS%color-text-primary);font-weight:600}.mock-hint[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%color-text-subtle);line-height:1.5}.mock-field[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.mock-field--col[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}.mock-field-label[_ngcontent-%COMP%]{min-width:64px;font:500 .8rem var(--%NS%font-sans);color:var(--%NS%color-text-subtle)}.mock-tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:10px}.mock-tags[_ngcontent-%COMP%]   .spotlight-cat-tag[_ngcontent-%COMP%]{margin-top:0}.mock-rate[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:var(--%NS%radius-lg);border:1px solid var(--%NS%color-border);background:rgb(var(--%NS%n-950) / .5)}.mock-kbd[_ngcontent-%COMP%]{padding:0 5px;border-radius:4px;border:1px solid currentColor;font:.6rem var(--%NS%font-mono);opacity:.6}.mock-rate[_ngcontent-%COMP%]   .ti[_ngcontent-%COMP%]{font-size:15px}.mock-end[_ngcontent-%COMP%]{margin-left:auto}.mock-summary[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.mock-score[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:16px 24px}.mock-score-val[_ngcontent-%COMP%]{font:800 2rem var(--%NS%font-display);color:var(--%NS%color-text-primary)}.mock-score-label[_ngcontent-%COMP%]{margin-left:6px;font-size:.75rem;color:var(--%NS%color-text-subtle)}.mock-score-stats[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:6px}.mock-stat[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:var(--%NS%radius-pill);font:600 .7rem var(--%NS%font-mono);color:var(--%NS%color-text-muted);background:rgb(var(--%NS%n-800) / .6)}.mock-stat--nailed[_ngcontent-%COMP%]{color:var(--%NS%color-success-light);background:var(--%NS%color-success-bg)}.mock-stat--shaky[_ngcontent-%COMP%]{color:var(--%NS%color-warning-light);background:var(--%NS%color-warning-bg)}.mock-stat--blanked[_ngcontent-%COMP%]{color:var(--%NS%color-danger-text);background:var(--%NS%color-angular-glow)}.mock-results[_ngcontent-%COMP%]{list-style:none;display:flex;flex-direction:column;border-radius:var(--%NS%radius-lg);border:1px solid var(--%NS%color-border);background:rgb(var(--%NS%n-950) / .5);max-height:320px;overflow-y:auto}.mock-result[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;font-size:.8rem;color:var(--%NS%color-text-secondary)}.mock-result[_ngcontent-%COMP%] + .mock-result[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%color-border-muted)}.mock-result-q[_ngcontent-%COMP%]{min-width:0}.mock-result-meta[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;flex-shrink:0}.mock-result-time[_ngcontent-%COMP%]{font:.7rem var(--%NS%font-mono);color:var(--%NS%color-text-subtle);font-variant-numeric:tabular-nums}@media(max-width:560px){.mock-end[_ngcontent-%COMP%]{margin-left:0}.mock-result[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:6px}}.mock-select[_ngcontent-%COMP%]{min-width:0;width:min(320px,100%)}.mock-switch-text[_ngcontent-%COMP%]{display:flex;flex-direction:column;font:600 .78rem var(--%NS%font-sans);color:var(--%NS%color-text-primary)}.mock-switch-help[_ngcontent-%COMP%]{font-weight:400;font-size:.72rem;color:var(--%NS%color-text-subtle)}.mock-kbd-inline[_ngcontent-%COMP%]{margin-left:4px;padding:0 5px;border-radius:4px;border:1px solid rgb(var(--%NS%c-white) / .3);background:rgb(var(--%NS%c-white) / .18);font:.62rem var(--%NS%font-mono);color:inherit}@media(max-width:480px){.mock-group[_ngcontent-%COMP%]   .mock-field[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:6px}.mock-group[_ngcontent-%COMP%]   .mock-select[_ngcontent-%COMP%]{width:100%}}`]})};export{an as MockInterview};