import{i as y,n as E,r as m,t as A}from"./chunk-BirzudKD.js";import{r as se$1}from"./chunk-DncgAU88.js";import{t as v}from"./chunk-ZiUane8x.js";import"./chunk-CIfqJDLH.js";import{$ as gt,$n as s0,$t as Xn$1,A as Si,An as h0,At as Hh,B as un$1,Bt as On$1,C as Br,Ct as D,D as Ie$1,Dn as fw,Et as Fh,Gn as ot,Gt as Qw,H as wi,Hn as nw,I as jt$1,In as lE,It as NE,J as M,Jt as Sh,K as Io,Kn as p0,Kt as Ro,L as li,Ln as lg,Lt as Ne$1,M as Wt,Mn as hw,N as Yt$1,Nt as JD,O as Mr,Ot as Ge$1,P as dn$1,Pt as My,Qn as rm,Qt as XD,R as qr,Rt as Nh,S as Bn$1,St as Cl,Tt as Em,U as zr,V as vt,Vn as ne,Vt as Ph,Wn as og,Wt as Qh,Xn as re$1,Xt as Vh,Y as Ne,Yt as Ve,Z as Qe,Zn as rg,_r as ym,_t as $w,a as B,at as re,bn as de,br as zh,c as j,cn as ad,cr as tw,ct as $s,d as a,dr as wg,dt as Qt$1,en as Xw,et as ht,g as r,hn as cc,hr as xi,in as Zu,it as p,j as Ta,jn as hh,jt as Hr,k as Rr,kn as gw,l as q,lr as un$2,mr as xh,nn as YI,or as te,ot as ue,pr as x,q as Ke,qt as Rw,rn as Yu,rr as sp,rt as no,s as M$1,sn as a0,sr as tm,st as vt$1,tn as YD,u as w,ur as vm,vn as cw,vr as yw,w as Fi,wn as ew,wt as Dl,xn as dw,xr as zw,xt as Ca,yn as d0,z as to,zn as lw}from"./main-RORFUTZX.js";var Ie=new x(`MAT_OPTION_PARENT_COMPONENT`);var Oe=new x(`MatOptgroup`);var Ce=class{source;isUserInput;constructor(n,e=!1){this.source=n,this.isUserInput=e}};var le=(()=>{class i{_element=D(Hr);_changeDetectorRef=D(d0);_parent=D(Ie,{optional:!0});group=D(Oe,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=D(gt).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Ve(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Ge$1;_text;_stateChanges=new te;constructor(){let e=D(M);e.load(Ne),e.load(re),this._signalDisableRipple=!!this._parent&&On$1(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let a=this._getHostElement();typeof a.focus==`function`&&a.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!ue(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Ce(this,e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],a=[`mat-icon`,`*`];function m(h,u){if(h&1&&xh(0,`mat-pseudo-checkbox`,1),h&2){let f=lw();Sh(`disabled`,f.disabled)(`state`,f.selected?`checked`:`unchecked`)}}function _(h,u){if(h&1&&xh(0,`mat-pseudo-checkbox`,3),h&2){let f=lw();Sh(`disabled`,f.disabled)}}function d(h,u){if(h&1&&(xi(0,`span`,4),$w(1),Dl()),h&2){let f=lw();NE(),Cl(`(`,f.group.label,`)`)}}return YI({type:i,selectors:[[`mat-option`]],viewQuery:function(u,f){if(u&1&&Hh(e,7),u&2){let x;hw(x=gw())&&(f._text=x.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(u,f){u&1&&Fh(`click`,function(){return f._selectViaInteraction()})(`keydown`,function(O){return f._handleKeydown(O)}),u&2&&(Ph(`id`,f.id),Nh(`aria-selected`,f.selected)(`aria-disabled`,f.disabled.toString()),Qh(`mdc-list-item--selected`,f.selected)(`mat-mdc-option-multiple`,f.multiple)(`mat-mdc-option-active`,f.active)(`mdc-list-item--disabled`,f.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,p0]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:a,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(u,f){u&1&&(dw(t),YD(0,m,1,2,`mat-pseudo-checkbox`,1),fw(1),xi(2,`span`,2,0),fw(4,1),Dl(),YD(5,_,1,1,`mat-pseudo-checkbox`,3),YD(6,d,2,1,`span`,4),xh(7,`div`,5)),u&2&&(JD(f.multiple?0:-1),NE(5),JD(!f.multiple&&f.selected&&!f.hideSingleSelectionIndicator?5:-1),NE(),JD(f.group&&f.group._inert?6:-1),NE(),Sh(`matRippleTrigger`,f._getHostElement())(`matRippleDisabled`,f.disabled||f.disableRipple))},dependencies:[li,no],styles:[`.mat-mdc-option {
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
`],encapsulation:2})})()}return i})();function qe(i,n,e){if(e.length){let t=n.toArray(),a=e.toArray(),m=0;for(let _=0;_<i+1;_++)t[_].group&&t[_].group===a[m]&&m++;return m}return 0}function We(i,n,e,t){return i<e?i:i+n>e+t?Math.max(0,i-t+n):e}var Bt=(()=>{class i{labelPosition=`after`;static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){return YI({type:i,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(a,m){a&2&&Qh(`mdc-form-field--align-end`,m.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,m){a&1&&(dw(),fw(0))},styles:[`.mat-internal-form-field {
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
`],encapsulation:2})})()}return i})();var dn=new x(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=D(ne);return()=>Fi(i)}});var mn=new x(`MAT_SELECT_CONFIG`);var pn=new x(`MatSelectTrigger`);var je=class{source;value;constructor(n,e){this.source=n,this.value=e}};var jt=(()=>{class i{_viewportRuler=D(vt);_changeDetectorRef=D(d0);_elementRef=D(Hr);_dir=D(Qt$1,{optional:!0});_idGenerator=D(gt);_renderer=D(cc);_parentFormField=D(wi,{optional:!0});ngControl=D(Bn$1,{self:!0,optional:!0});_liveAnnouncer=D(Ke);_defaultOptions=D(mn,{optional:!0});_animationsDisabled=$s();_popoverLocation;_initialized=new te;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let a=this.panel.nativeElement,m=qe(e,this.options,this.optionGroups),_=t._getHostElement();e===0&&m===1?a.scrollTop=0:a.scrollTop=We(_.offsetTop,_.offsetHeight,a.scrollTop,a.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new je(this,e)}_scrollStrategyFactory=D(dn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new te;_errorStateTracker;stateChanges=new te;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Ve(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(jt$1.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=tm(()=>{let e=this.options;return e?e.changes.pipe(ym(e),vm(()=>rm(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(vm(()=>this.optionSelectionChanges))});openedChange=new Ge$1;_openedStream=this.openedChange.pipe(Xn$1(e=>e),Ne$1(()=>{}));_closedStream=this.openedChange.pipe(Xn$1(e=>!e),Ne$1(()=>{}));selectionChange=new Ge$1;valueChange=new Ge$1;constructor(){let e=D(A),t=D(Mr,{optional:!0}),a=D(Rr,{optional:!0}),m$1=D(new wg(`tabindex`),{optional:!0}),_=D(un$1,{optional:!0}),d=D(Ta,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new m(e,d||this.ngControl,a,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=m$1==null?0:parseInt(m$1)||0,this._popoverLocation=_?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Ie$1(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Em(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Em(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(ym(null),Em(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let a=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?a.setAttribute(`aria-labelledby`,e):a.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(un$2(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(a),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,m=>{m.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),a=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,a=t===40||t===38||t===37||t===39,m=t===13||t===32,_=this._keyManager;if(!_.isTyping()&&m&&!ue(e)||(this.multiple||e.altKey)&&a)e.preventDefault(),this.open();else if(!this.multiple){let d=this.selected;_.onKeydown(e);let h=this.selected;h&&d!==h&&this._liveAnnouncer.announce(h.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,a=e.keyCode,m=a===40||a===38,_=t.isTyping();if(m&&e.altKey)e.preventDefault(),this.close();else if(!_&&(a===13||a===32)&&t.activeItem&&!ue(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!_&&this._multiple&&a===65&&e.ctrlKey){e.preventDefault();let d=this.options.some(h=>!h.disabled&&!h.selected);this.options.forEach(h=>{h.disabled||(d?h.select():h.deselect())})}else{let d=t.activeItemIndex;t.onKeydown(e),this._multiple&&m&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==d&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!ue(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(a=>{if(this._selectionModel.isSelected(a))return!1;try{return(a.value!=null||this.canSelectNullableOptions)&&this._compareWith(a.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof dn$1?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new vt$1(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=rm(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Em(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),rm(...this.options.map(t=>t._stateChanges)).pipe(Em(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let a=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(a!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),a!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,a)=>this.sortComparator?this.sortComparator(t,a,e):e.indexOf(t)-e.indexOf(a)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(a=>a.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=p(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],a=[[[`mat-select-trigger`]],`*`],m=[`mat-select-trigger`,`*`];function _(x,O){if(x&1&&(xi(0,`span`,4),$w(1),Dl()),x&2){let s=lw();NE(),rg(s.placeholder)}}function d(x,O){x&1&&fw(0)}function h(x,O){if(x&1&&(xi(0,`span`,11),$w(1),Dl()),x&2){let s=lw(2);NE(),rg(s.triggerValue)}}function u(x,O){if(x&1&&(xi(0,`span`,5),YD(1,d,1,0)(2,h,2,1,`span`,11),Dl()),x&2){let s=lw();NE(),JD(s.customTrigger?1:2)}}function f(x,O){if(x&1){let s=cw();xi(0,`div`,12,1),Fh(`keydown`,function(P){Zu(s);let nn=lw();return Yu(nn._handleKeydown(P))}),fw(2,1),Dl()}if(x&2){let s=lw();Rw(s.panelClass),Qh(`mat-select-panel-animations-enabled`,!s._animationsDisabled)(`mat-primary`,s._parentFormField?.color===`primary`)(`mat-accent`,s._parentFormField?.color===`accent`)(`mat-warn`,s._parentFormField?.color===`warn`)(`mat-undefined`,!s._parentFormField?.color),Nh(`id`,s.id+`-panel`)(`aria-multiselectable`,s.multiple)(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,s._getPanelAriaLabelledby())}}return YI({type:i,selectors:[[`mat-select`]],contentQueries:function(O,s,C){if(O&1&&Vh(C,pn,5)(C,le,5)(C,Oe,5),O&2){let P;hw(P=gw())&&(s.customTrigger=P.first),hw(P=gw())&&(s.options=P),hw(P=gw())&&(s.optionGroups=P)}},viewQuery:function(O,s){if(O&1&&Hh(e,5)(t,5)(to,5),O&2){let C;hw(C=gw())&&(s.trigger=C.first),hw(C=gw())&&(s.panel=C.first),hw(C=gw())&&(s._overlayDir=C.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(O,s){O&1&&Fh(`keydown`,function(P){return s._handleKeydown(P)})(`focus`,function(){return s._onFocus()})(`blur`,function(){return s._onBlur()}),O&2&&(Nh(`id`,s.id)(`tabindex`,s.disabled?-1:s.tabIndex)(`aria-controls`,s.panelOpen?s.id+`-panel`:null)(`aria-expanded`,s.panelOpen)(`aria-label`,s.ariaLabel||null)(`aria-required`,s.required.toString())(`aria-disabled`,s.disabled.toString())(`aria-invalid`,s.errorState)(`aria-activedescendant`,s._getAriaActiveDescendant()),Qh(`mat-mdc-select-disabled`,s.disabled)(`mat-mdc-select-invalid`,s.errorState)(`mat-mdc-select-required`,s.required)(`mat-mdc-select-empty`,s.empty)(`mat-mdc-select-multiple`,s.multiple)(`mat-select-open`,s.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,p0],disableRipple:[2,`disableRipple`,`disableRipple`,p0],tabIndex:[2,`tabIndex`,`tabIndex`,x=>x==null?0:h0(x)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,p0],placeholder:`placeholder`,required:[2,`required`,`required`,p0],multiple:[2,`multiple`,`multiple`,p0],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,p0],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,h0],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,p0]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[Xw([{provide:Si,useExisting:i},{provide:Ie,useExisting:i}]),My],ngContentSelectors:m,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(O,s){if(O&1&&(dw(a),xi(0,`div`,2,0),Fh(`click`,function(){return s.open()}),xi(3,`div`,3),YD(4,_,2,1,`span`,4)(5,u,3,1,`span`,5),Dl(),xi(6,`div`,6)(7,`div`,7),ad(),xi(8,`svg`,8),xh(9,`path`,9),Dl()()()(),hh(10,f,3,16,`ng-template`,10),Fh(`detach`,function(){return s.close()})(`backdropClick`,function(){return s.close()})(`overlayKeydown`,function(P){return s._handleOverlayKeydown(P)})),O&2){let C=yw(1);NE(3),Nh(`id`,s._valueId),NE(),JD(s.empty?4:5),NE(6),Sh(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,s._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,s._scrollStrategy)(`cdkConnectedOverlayOrigin`,s._preferredOverlayOrigin||C)(`cdkConnectedOverlayPositions`,s._positions)(`cdkConnectedOverlayWidth`,s._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,s._popoverLocation)}},dependencies:[dn$1,to],styles:[`@keyframes _mat-select-enter {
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
`],encapsulation:2})})()}return i})();var hn=new x(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var Te=class{source;checked;constructor(n,e){this.source=n,this.checked=e}};var Gt=(()=>{class i{_elementRef=D(Hr);_focusMonitor=D(ht);_changeDetectorRef=D(d0);defaults=D(hn);_injector=D(ne);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Te(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=$s();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Ge$1;toggleChange=new Ge$1;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){D(M).load(Ne);let e=D(new wg(`tabindex`),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||`accent`,this.id=this._uniqueId=D(gt).getId(`mat-mdc-slide-toggle-`),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Ta,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Te(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`switch`],t=[`*`];function a(m,_){m&1&&(xi(0,`span`,11),ad(),xi(1,`svg`,13),xh(2,`path`,14),Dl(),xi(3,`svg`,15),xh(4,`path`,16),Dl()())}return YI({type:i,selectors:[[`mat-slide-toggle`]],viewQuery:function(_,d){if(_&1&&Hh(e,5),_&2){let h;hw(h=gw())&&(d._switchElement=h.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(_,d){_&2&&(Ph(`id`,d.id),Nh(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),Rw(d.color?`mat-`+d.color:``),Qh(`mat-mdc-slide-toggle-focused`,d._focused)(`mat-mdc-slide-toggle-checked`,d.checked)(`mat-slide-toggle-full-width`,d.fullWidth)(`_mat-animation-noopable`,d._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,p0],color:`color`,disabled:[2,`disabled`,`disabled`,p0],fullWidth:[2,`fullWidth`,`fullWidth`,p0],disableRipple:[2,`disableRipple`,`disableRipple`,p0],tabIndex:[2,`tabIndex`,`tabIndex`,m=>m==null?0:h0(m)],checked:[2,`checked`,`checked`,p0],hideIcon:[2,`hideIcon`,`hideIcon`,p0],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,p0]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[Xw([{provide:Wt,useExisting:Ro(()=>i),multi:!0},{provide:Yt$1,useExisting:i,multi:!0}]),My],ngContentSelectors:t,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(_,d){if(_&1&&(dw(),xi(0,`div`,1)(1,`button`,2,0),Fh(`click`,function(){return d._handleClick()}),xh(3,`div`,3)(4,`span`,4),xi(5,`span`,5)(6,`span`,6)(7,`span`,7),xh(8,`span`,8),Dl(),xi(9,`span`,9),xh(10,`span`,10),Dl(),YD(11,a,5,0,`span`,11),Dl()()(),xi(12,`label`,12),Fh(`click`,function(u){return u.stopPropagation()}),fw(13),Dl()()),_&2){let h=yw(2);Sh(`labelPosition`,d.labelPosition),NE(),Qh(`mdc-switch--selected`,d.checked)(`mdc-switch--unselected`,!d.checked)(`mdc-switch--checked`,d.checked)(`mdc-switch--disabled`,d.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,d.disabledInteractive),Sh(`tabIndex`,d.disabled&&!d.disabledInteractive?-1:d.tabIndex)(`disabled`,d.disabled&&!d.disabledInteractive),Nh(`id`,d.buttonId)(`name`,d.name)(`aria-label`,d.ariaLabel)(`aria-labelledby`,d._getAriaLabelledBy())(`aria-describedby`,d.ariaDescribedby)(`aria-required`,d.required||null)(`aria-checked`,d.checked)(`aria-disabled`,d.disabled&&d.disabledInteractive?`true`:null),NE(9),Sh(`matRippleTrigger`,h)(`matRippleDisabled`,d.disableRipple||d.disabled)(`matRippleCentered`,!0),NE(),JD(d.hideIcon?-1:11),NE(),Sh(`for`,d.buttonId),Nh(`id`,d._labelId)}},dependencies:[no,Bt],styles:[`.mdc-switch {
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
`],encapsulation:2})})()}return i})();var gn=/* @__PURE__ */ new Set([`frontend-system-design`,`coding-round`,`nodejs-system-design`,`nodejs-coding-round`,`fullstack-scenarios`,`lld-design`]);var un=120;var fn=300;var Ee=[5,10,20];var Ge=1e3;var Ht=30;var _n=864e5;var Kt=`prep_mock_size`;var Ut=`prep_mock_level`;var Yt=`prep_mock_focus`;var $t=`prep_mock_timer`;var Xt=i=>`prep_mock_topic_${i}`;function Qt(i,n){return i.map(e=>({item:e,key:Math.pow(Math.random(),1/n(e))})).sort((e,t)=>t.key-e.key).map(e=>e.item)}function bn(i,n){let e=n.prepared.has(i)?1:4;n.starred.has(i)&&(e+=2);let t=n.reviews[i];return t?.r===`blanked`?e*=3:t?.r===`shaky`?e*=2:t?.r===`nailed`&&n.now-t.t<3*_n&&(e*=.5),e}function se(i){let n=Math.max(0,Math.round(i));return`${Math.floor(n/60)}:${String(n%60).padStart(2,`0`)}`}function vn(i){return gn.has(i)?fn:un}var yn=i=>i===`all`||i===`core`||i===`senior`;var wn=i=>i===`all`||i===`unprepared`||i===`starred`;var kn=i=>i===Ge||Ee.includes(i);var ce=class i{progress=D(y);track=Ve(`angular`);topics=Ve([]);mode=this.track.asReadonly();topic=Ve(``);level=Ve(M$1(Ut,`all`,yn));focus=Ve(M$1(Yt,`all`,wn));sessionSize=Ve(M$1(Kt,Ee[0],kn));timerEnabled=Ve(!!M$1($t,!0));pool=ot(()=>{let n=this.topic(),e=this.level(),t=this.focus(),a$1=this.progress.prepared(),m=this.progress.starred();return(n?this.topics().filter(d=>d.id===n):this.topics()).flatMap(d=>d.questions.filter(h=>(e===`all`||a(h)===e)&&(t===`unprepared`?!a$1.has(h.id):t===`starred`?m.has(h.id):!0)).map(h=>({id:h.id,q:h.text,cat:d})))});scopeNarrowed=ot(()=>!!this.topic()||this.level()!==`all`||this.focus()!==`all`);sizeChips=ot(()=>{let n=this.pool().length,e=Ee.filter(t=>t<n).map(t=>({value:t,count:t,label:String(t)}));return n<=Ht&&e.push({value:Ge,count:n,label:`All (${n})`}),e});effectiveSize=ot(()=>{let n=this.pool().length,e=this.sessionSize();return Math.min(e===Ge&&n>Ht?Ee[0]:e,n)});sizeValue=ot(()=>this.sizeChips().find(n=>n.count===this.effectiveSize())?.value??null);phase=Ve(`setup`);isSession=Ve(!1);current=Ve(null);revealed=Ve(!1);position=Ve(0);deckSize=Ve(0);results=Ve([]);secondsLeft=Ve(0);secondsTotal=Ve(0);timeUp=ot(()=>this.timerEnabled()&&this.secondsLeft()<=0);clock=ot(()=>se(this.secondsLeft()));deck=[];deckSignature=``;questionStartedAt=0;timerId=null;summary=ot(()=>{let n=this.results(),e={nailed:0,shaky:0,blanked:0,skipped:0};for(let u of n)e[u.rating]++;let t=e.nailed+e.shaky+e.blanked,a=t?Math.round((e.nailed+e.shaky*.5)/t*100):0,m=n.reduce((u,f)=>u+f.seconds,0),_=n.filter(u=>u.rating!==`nailed`).map(u=>u.item),d=this.progress.starred(),h=/* @__PURE__ */ new Map;for(let u of _){let f=h.get(u.cat.id)??{cat:u.cat,missed:0};f.missed++,h.set(u.cat.id,f)}return{counts:e,score:a,totalTime:se(m),avgTime:se(n.length?m/n.length:0),missed:_,unstarredMissed:_.filter(u=>!d.has(u.id)),weakTopics:[...h.values()].sort((u,f)=>f.missed-u.missed).slice(0,3)}});constructor(){D(de).onDestroy(()=>this.stopTimer())}setContext(n,e){this.track.set(n),this.topics.set(e);let t=B(Xt(n))??``;this.topic.set(e.some(a=>a.id===t)?t:``)}setTopic(n){this.topic.set(n),w(Xt(this.track()),n)}setLevel(n){this.level.set(n),q(Ut,n)}setFocus(n){this.focus.set(n),q(Yt,n)}setSize(n){this.sessionSize.set(n),q(Kt,n)}resetScope(){this.setTopic(``),this.setLevel(`all`),this.setFocus(`all`)}startSession(){this.begin(this.shuffle(this.pool()).slice(0,this.effectiveSize()),!0)}startFree(){this.begin(this.shuffle(this.pool()),!1),this.deckSignature=Zt(this.pool())}retryMissed(){let n=this.summary().missed;n.length&&this.begin(Qt(n,()=>1),!0)}starMissed(){this.progress.starAll(this.summary().unstarredMissed.map(n=>n.id))}newSession(){this.phase.set(`setup`)}toggleReveal(){let n=!this.revealed();this.revealed.set(n),n&&this.stopTimer()}toggleTimer(){let n=!this.timerEnabled();this.timerEnabled.set(n),q($t,n);let e=this.current();this.phase()!==`question`||!e||(n&&!this.revealed()?this.startTimer(e.cat.id):this.stopTimer())}rate(n){let e=this.current();if(!e)return;let t=(Date.now()-this.questionStartedAt)/1e3;this.results.update(a=>[...a,{item:e,rating:n,seconds:t}]),n!==`skipped`&&this.progress.rate(e.id,n),this.isSession()&&this.position()>=this.deck.length?this.finish():this.next()}end(){return this.results().length?(this.finish(),!1):!0}lastRating(n){return this.progress.lastRating(n)}isPrepared(n){return this.progress.prepared().has(n)}handleKey(n,e={}){if(e.repeat)return n===` `||n===`Enter`?`handled`:`ignored`;let t=this.phase();if(n===`Escape`)return t===`question`&&!this.end()?`handled`:`close`;if(t===`setup`)return n===`Enter`&&!e.onControl&&this.pool().length?(this.startSession(),`handled`):`ignored`;if(t===`summary`)return n===`r`&&this.summary().missed.length?(this.retryMissed(),`handled`):n===`Enter`&&!e.onControl?(this.newSession(),`handled`):`ignored`;switch(n){case` `:return e.onControl?`ignored`:(this.toggleReveal(),`handled`);case`1`:case`2`:case`3`:return this.revealed()?(this.rate(E[Number(n)-1].value),`handled`):`ignored`;case`n`:return this.rate(`skipped`),`handled`;case`t`:return this.toggleTimer(),`handled`;default:return`ignored`}}begin(n,e){n.length&&(this.deck=n,this.deckSignature=``,this.isSession.set(e),this.results.set([]),this.position.set(0),this.deckSize.set(n.length),this.phase.set(`question`),this.next())}next(){if(!this.isSession()){let e=this.pool();if(!e.length){this.end();return}let t=Zt(e);if(t!==this.deckSignature&&this.position()<this.deck.length){let a=new Set(e.map(u=>u.id)),m=new Set(this.deck.map(u=>u.id)),_=this.deck.slice(this.position()).filter(u=>a.has(u.id)),d=this.shuffle(e.filter(u=>!m.has(u.id))),h=this.deck.slice(0,this.position()).filter(u=>a.has(u.id));this.deck=[...h,..._,...d],this.position.set(h.length),this.deckSize.set(this.deck.length),this.deckSignature=t}if(this.position()>=this.deck.length){let a=this.shuffle(e),m=this.current()?.id;a.length>1&&a[0].id===m&&a.push(a.shift()),this.deck=a,this.deckSignature=t,this.position.set(0),this.deckSize.set(a.length)}}let n=this.deck[this.position()];this.position.update(e=>e+1),this.current.set(n),this.revealed.set(!1),this.questionStartedAt=Date.now(),this.startTimer(n.cat.id)}finish(){this.stopTimer(),this.current.set(null),this.phase.set(`summary`)}shuffle(n){let e={prepared:this.progress.prepared(),starred:this.progress.starred(),reviews:this.progress.reviews(),now:Date.now()};return Qt(n,({id:t})=>bn(t,e))}startTimer(n){this.stopTimer();let e=vn(n);this.secondsTotal.set(e),this.secondsLeft.set(e),this.timerEnabled()&&(this.timerId=setInterval(()=>{let t=this.secondsLeft()-1;this.secondsLeft.set(t),t<=0&&this.stopTimer()},1e3))}stopTimer(){this.timerId!==null&&(clearInterval(this.timerId),this.timerId=null)}static ɵfac=function(e){return new(e||i)};static ɵprov=re$1({token:i,factory:i.ɵfac})};function Zt(i){return i.map(n=>n.id).join(`\0`)}var Jt=(i,n)=>n.id;var tn=(i,n)=>n.value;var xn=(i,n)=>n.cat.id;function Sn(i,n){if(i&1&&$w(0),i&2){let e=lw(2);og(` Question `,e.store.position(),` of `,e.store.deckSize(),` `)}}function Cn(i,n){if(i&1&&$w(0),i&2){let e=lw(2);og(` Free practice · `,e.store.position(),` / `,e.store.deckSize(),` `)}}function Mn(i,n){if(i&1&&(xi(0,`span`,5),YD(1,Sn,1,2)(2,Cn,1,2),Dl()),i&2){let e=lw();NE(),JD(e.store.isSession()?1:2)}}function Nn(i,n){if(i&1&&$w(0),i&2){let e=lw(2);Cl(` `,e.store.timeUp()?`Time's up`:e.store.clock(),` `)}}function In(i,n){if(i&1){let e=cw();xi(0,`button`,12),Fh(`click`,function(){Zu(e);let a=lw();return Yu(a.store.toggleTimer())}),xh(1,`i`,13),YD(2,Nn,1,1),Dl()}if(i&2){let e=lw();Sh(`matButton`,e.store.timeUp()&&!e.store.revealed()?`tonal`:`outlined`)(`title`,e.store.timerEnabled()?`Turn timer off (T)`:`Turn timer on (T)`),Nh(`data-tone`,e.store.timeUp()&&!e.store.revealed()?`warning`:`neutral`)(`aria-pressed`,e.store.timerEnabled())(`aria-label`,e.store.timerEnabled()?null:`Timer off`),NE(),Rw(`ti `+(e.store.timerEnabled()?`ti-clock`:`ti-clock-off`)),NE(),JD(e.store.timerEnabled()?2:-1)}}function On(i,n){if(i&1&&(xi(0,`mat-option`,21),$w(1),Dl()),i&2){let e=n.$implicit,t=lw(2);Sh(`value`,e),NE(),rg(t.topicName(e))}}function Tn(i,n){if(i&1&&(xi(0,`mat-button-toggle`,21),$w(1),Dl()),i&2){let e=n.$implicit;Sh(`value`,e.id),NE(),rg(e.label)}}function En(i,n){if(i&1&&(xi(0,`mat-button-toggle`,26),$w(1),Dl()),i&2){let e=n.$implicit;Sh(`value`,e.id)(`title`,e.hint),NE(),rg(e.label)}}function Dn(i,n){if(i&1&&(xi(0,`strong`),$w(1),Dl(),$w(2)),i&2){let e=lw(2);NE(),rg(e.store.pool().length),NE(),Cl(` question`,e.store.pool().length===1?``:`s`,` in scope `)}}function Rn(i,n){if(i&1){let e=cw();xi(0,`button`,29),Fh(`click`,function(){Zu(e);let a=lw(3);return Yu(a.store.resetScope())}),$w(1),Dl()}if(i&2){let e=lw(3);NE(),Cl(` Use all `,e.trackLabel(),` questions `)}}function An(i,n){if(i&1&&($w(0,` No questions match. `),YD(1,Rn,2,1,`button`,28)),i&2){let e=lw(2);NE(),JD(e.store.scopeNarrowed()?1:-1)}}function Pn(i,n){if(i&1&&(xi(0,`mat-button-toggle`,21),$w(1),Dl()),i&2){let e=n.$implicit;Sh(`value`,e.value),NE(),rg(e.label)}}function zn(i,n){if(i&1){let e=cw();xi(0,`section`,30)(1,`h3`,31),$w(2,`Session`),Dl(),xi(3,`div`,17)(4,`span`,32),$w(5,`Length`),Dl(),xi(6,`mat-button-toggle-group`,33),Fh(`change`,function(a){Zu(e);let m=lw(2);return Yu(m.store.setSize(a.value))}),tw(7,Pn,2,2,`mat-button-toggle`,21,tn),Dl()(),xi(9,`div`,17)(10,`span`,34),$w(11,`Timer`),Dl(),xi(12,`mat-slide-toggle`,35),Fh(`change`,function(){Zu(e);let a=lw(2);return Yu(a.store.toggleTimer())}),Dl(),xi(13,`span`,36),$w(14),xi(15,`span`,37),$w(16,`2 min per question · 5 for design & coding`),Dl()()()(),xi(17,`div`,38)(18,`button`,39),Fh(`click`,function(){Zu(e);let a=lw(2);return Yu(a.store.startSession())}),xh(19,`i`,40),$w(20),xi(21,`kbd`,41),$w(22,`Enter`),Dl()(),xi(23,`button`,42),Fh(`click`,function(){Zu(e);let a=lw(2);return Yu(a.store.startFree())}),xh(24,`i`,43),$w(25,` Free practice `),Dl()()}if(i&2){let e=lw(2);NE(6),Sh(`hideSingleSelectionIndicator`,!0)(`value`,e.store.sizeValue()),NE(),nw(e.store.sizeChips()),NE(5),Sh(`checked`,e.store.timerEnabled()),NE(2),Cl(` `,e.store.timerEnabled()?`Thinking timer on`:`Thinking timer off`,` `),NE(6),Cl(` Start `,e.store.effectiveSize(),`-question session `)}}function Ln(i,n){if(i&1){let e=cw();xi(0,`div`,10)(1,`p`,14),$w(2,` Answer out loud, reveal the model answer, then rate yourself. Weak and unmastered questions come up first. `),Dl(),xi(3,`section`,15)(4,`h3`,16),$w(5,`Questions from`),Dl(),xi(6,`div`,17)(7,`span`,18),$w(8,`Topic`),Dl(),xi(9,`mat-form-field`,19)(10,`mat-select`,20),Fh(`selectionChange`,function(a){Zu(e);let m=lw();return Yu(m.store.setTopic(a.value))}),tw(11,On,2,2,`mat-option`,21,ew),Dl()()(),xi(13,`div`,17)(14,`span`,22),$w(15,`Level`),Dl(),xi(16,`mat-button-toggle-group`,23),Fh(`change`,function(a){Zu(e);let m=lw();return Yu(m.store.setLevel(a.value))}),tw(17,Tn,2,2,`mat-button-toggle`,21,Jt),Dl()(),xi(19,`div`,17)(20,`span`,24),$w(21,`Focus`),Dl(),xi(22,`mat-button-toggle-group`,25),Fh(`change`,function(a){Zu(e);let m=lw();return Yu(m.store.setFocus(a.value))}),tw(23,En,2,3,`mat-button-toggle`,26,Jt),Dl()(),xi(25,`p`,27),YD(26,Dn,3,2)(27,An,2,1),Dl()(),YD(28,zn,26,5),Dl()}if(i&2){let e=lw();NE(10),Sh(`value`,e.store.topic()),NE(),nw(e.topicIds()),NE(5),Sh(`hideSingleSelectionIndicator`,!0)(`value`,e.store.level()),NE(),nw(e.levelOptions),NE(5),Sh(`hideSingleSelectionIndicator`,!0)(`value`,e.store.focus()),NE(),nw(e.focusOptions),NE(3),JD(e.store.pool().length?26:27),NE(2),JD(e.store.pool().length?28:-1)}}function Fn(i,n){if(i&1&&xh(0,`mat-progress-bar`,59),i&2){let e=lw(3);Qh(`mock-timer--low`,e.store.secondsLeft()<=30),Sh(`value`,e.store.secondsLeft()/(e.store.secondsTotal()||1)*100)}}function Vn(i,n){i&1&&(xi(0,`span`,50),xh(1,`i`,60),$w(2,` Mastered`),Dl())}function Bn(i,n){if(i&1&&(xi(0,`span`,51),$w(1),Dl()),i&2){let e=n,t=lw(3);Nh(`data-tone`,t.ratingTone[e]),NE(),Cl(` Last time: `,t.ratingLabel[e],` `)}}function qn(i,n){if(i&1){let e=cw();xi(0,`button`,65),Fh(`click`,function(){let a=Zu(e).$implicit,m=lw(4);return Yu(m.store.rate(a.value))}),xh(1,`i`,13),$w(2),xi(3,`kbd`,66),$w(4),Dl()()}if(i&2){let e=n.$implicit,t=lw(4);Sh(`title`,e.key),Nh(`data-tone`,t.ratingTone[e.value]),NE(),Rw(`ti `+e.icon),NE(),Cl(` `,e.label,` `),NE(2),rg(e.key)}}function Wn(i,n){if(i&1&&(xi(0,`div`,61),xh(1,`app-answer`,62),Dl(),xi(2,`div`,63)(3,`span`,34),$w(4,`How did you do?`),Dl(),xi(5,`div`,52),tw(6,qn,5,6,`button`,64,tn),Dl()()),i&2){let e=lw(),t=lw(2);NE(),Sh(`categoryId`,e.cat.id)(`questionId`,e.id),NE(5),nw(t.ratings)}}function jn(i,n){if(i&1){let e=cw();xi(0,`button`,67),Fh(`click`,function(){Zu(e);let a=lw(3);return Yu(a.end())}),xh(1,`i`,68),$w(2,` End & see results `),Dl()}}function Gn(i,n){if(i&1){let e=cw();YD(0,Fn,1,3,`mat-progress-bar`,44),xi(1,`div`,45)(2,`p`,46),$w(3,`"`),xh(4,`app-rich-text`,47),$w(5,`"`),Dl(),xi(6,`div`,48)(7,`span`,49),$w(8),Dl(),YD(9,Vn,3,0,`span`,50),YD(10,Bn,2,2,`span`,51),Dl()(),YD(11,Wn,8,2),xi(12,`div`,52)(13,`button`,53),Fh(`click`,function(){Zu(e);let a=lw(2);return Yu(a.store.toggleReveal())}),xh(14,`i`,13),$w(15),Dl(),xi(16,`button`,54),Fh(`click`,function(){Zu(e);let a=lw(2);return Yu(a.store.rate(`skipped`))}),xh(17,`i`,55),$w(18,` Skip `),Dl(),xi(19,`a`,56),xh(20,`i`,57),$w(21),Dl(),YD(22,jn,3,0,`button`,58),Dl()}if(i&2){let e,t=n,a=lw(2);JD(a.store.timerEnabled()?0:-1),NE(4),Sh(`text`,t.q),NE(3),zh(`color`,t.cat.color)(`background`,t.cat.color+`18`),NE(),rg(t.cat.title),NE(),JD(a.store.isPrepared(t.id)?9:-1),NE(),JD((e=a.store.lastRating(t.id))?10:-1,e),NE(),JD(a.store.revealed()?11:-1),NE(2),Nh(`data-tone`,a.store.timeUp()&&!a.store.revealed()?`warning`:`neutral`),NE(),Rw(`ti `+(a.store.revealed()?`ti-eye-off`:`ti-eye`)),NE(),Cl(` `,a.store.revealed()?`Hide Answer`:`Reveal Answer`,` `),NE(4),Sh(`href`,a.docsUrl(t.q),sp),NE(2),Cl(` `,a.docsLabel(),` `),NE(),JD(a.store.results().length?22:-1)}}function Hn(i,n){if(i&1&&YD(0,Gn,23,17),i&2){let e,t=lw();JD((e=t.store.current())?0:-1,e)}}function Kn(i,n){if(i&1&&(xi(0,`span`,76),$w(1),Dl()),i&2){lw();let e=Qw(0);NE(),Cl(``,e.counts.skipped,` skipped`)}}function Un(i,n){if(i&1&&(xi(0,`span`,84),$w(1),Dl()),i&2){let e=n.$implicit;zh(`color`,e.cat.color)(`background`,e.cat.color+`18`),NE(),og(``,e.cat.title,` · `,e.missed,` missed`)}}function Yn(i,n){if(i&1&&(xi(0,`div`,78)(1,`span`,34),$w(2,`Work on next`),Dl(),xi(3,`div`,48),tw(4,Un,2,6,`span`,83,xn),Dl()()),i&2){lw();let e=Qw(0);NE(4),nw(e.weakTopics)}}function $n(i,n){if(i&1&&(xi(0,`li`,80)(1,`span`,85),xh(2,`app-rich-text`,47),Dl(),xi(3,`span`,86)(4,`span`,51),$w(5),Dl(),xi(6,`span`,87),$w(7),Dl()()()),i&2){let e=n.$implicit,t=lw(2);NE(2),Sh(`text`,e.item.q),NE(2),Nh(`data-tone`,t.ratingTone[e.rating]),NE(),rg(t.ratingLabel[e.rating]),NE(2),rg(t.fmt(e.seconds))}}function Xn(i,n){if(i&1){let e=cw();xi(0,`button`,82),Fh(`click`,function(){Zu(e);let a=lw(3);return Yu(a.store.starMissed())}),xh(1,`i`,91),$w(2),Dl()}if(i&2){lw(2);let e=Qw(0);NE(2),Cl(` Star `,e.unstarredMissed.length,` missed `)}}function Qn(i,n){if(i&1){let e=cw();xi(0,`button`,88),Fh(`click`,function(){Zu(e);let a=lw(2);return Yu(a.store.retryMissed())}),xh(1,`i`,89),$w(2),Dl(),YD(3,Xn,3,1,`button`,90)}if(i&2){lw();let e=Qw(0);NE(2),Cl(` Retry `,e.missed.length,` missed `),NE(),JD(e.unstarredMissed.length?3:-1)}}function Zn(i,n){if(i&1){let e=cw();lg(0),xi(1,`div`,11)(2,`div`,69)(3,`div`)(4,`span`,70),$w(5),Dl(),xi(6,`span`,71),$w(7,`score`),Dl()(),xi(8,`div`,72)(9,`span`,73),$w(10),Dl(),xi(11,`span`,74),$w(12),Dl(),xi(13,`span`,75),$w(14),Dl(),YD(15,Kn,2,1,`span`,76),xi(16,`span`,76),xh(17,`i`,77),$w(18),Dl()()(),YD(19,Yn,6,0,`div`,78),xi(20,`ol`,79),tw(21,$n,8,4,`li`,80,XD),Dl(),xi(23,`div`,52),YD(24,Qn,4,2),xi(25,`button`,81),Fh(`click`,function(){Zu(e);let a=lw();return Yu(a.store.newSession())}),xh(26,`i`,40),$w(27,` New session `),Dl(),xi(28,`button`,82),Fh(`click`,function(){Zu(e);let a=lw();return Yu(a.closed.emit())}),$w(29,` Done `),Dl()()()}if(i&2){let e=lw(),t=zw(e.store.summary());NE(5),Cl(``,t.score,`%`),NE(5),Cl(``,t.counts.nailed,` nailed`),NE(2),Cl(``,t.counts.shaky,` shaky`),NE(2),Cl(``,t.counts.blanked,` blanked`),NE(),JD(t.counts.skipped?15:-1),NE(3),og(` `,t.totalTime,` total · `,t.avgTime,` avg `),NE(),JD(t.weakTopics.length?19:-1),NE(2),nw(e.store.results()),NE(3),JD(t.missed.length?24:-1),NE(),Sh(`matButton`,t.missed.length?`tonal`:`filled`),Nh(`data-tone`,t.missed.length?`neutral`:null)}}var Jn={nailed:`Nailed it`,shaky:`Shaky`,blanked:`Blanked`,skipped:`Skipped`};var en=class i{store=D(ce);topics=a0.required();mode=a0(`angular`);closed=s0();docsLabel=ot(()=>r(this.mode()).docsLabel);trackLabel=ot(()=>r(this.mode()).label);levelOptions=[{id:`all`,label:`All levels`},{id:`core`,label:`Core`},{id:`senior`,label:`Senior`}];focusOptions=[{id:`all`,label:`Everything`,hint:`All questions; weak and unmastered ones come first`},{id:`unprepared`,label:`Unmastered`,hint:`Only questions you have not mastered`},{id:`starred`,label:`Starred`,hint:`Only questions you starred`}];topicIds=ot(()=>[``,...this.topics().map(n=>n.id)]);topicName=n=>n?this.topics().find(e=>e.id===n)?.title??n:`All ${this.trackLabel()} topics`;ratings=E;ratingLabel=Jn;ratingTone={nailed:`positive`,shaky:`warning`,blanked:`negative`,skipped:`neutral`};fmt=se;constructor(){Ca(()=>this.store.setContext(this.mode(),this.topics()));let n=D(Hr).nativeElement,e=document.activeElement,t=document.body.style.overflow;document.body.style.overflow=`hidden`;let a=[...document.querySelectorAll(`app-nav, #main`)].filter(m=>!m.inert);a.forEach(m=>m.inert=!0),lE(()=>{document.body.appendChild(n),n.focus()}),D(de).onDestroy(()=>{n.remove(),a.forEach(m=>m.inert=!1),document.body.style.overflow=t,e?.focus?.()})}end(){this.store.end()&&this.closed.emit()}docsUrl(n){let e=encodeURIComponent(n);return`https://www.google.com/search?q=site%3A${r(this.mode()).docsSite}+${e}`}handleKey(n){let e=!!n.target?.closest(`button, a`),t=this.store.handleKey(n.key,{repeat:n.repeat,onControl:e});return t===`close`&&this.closed.emit(),t!==`ignored`}static ɵfac=function(e){return new(e||i)};static ɵcmp=YI({type:i,selectors:[[`app-mock-interview`]],hostAttrs:[`role`,`dialog`,`aria-modal`,`true`,`aria-label`,`Mock interview`,`tabindex`,`-1`],inputs:{topics:[1,`topics`],mode:[1,`mode`]},outputs:{closed:`closed`},features:[Xw([ce])],decls:14,vars:4,consts:[[1,`mock-stage`],[1,`glass-panel`,`animate-fade-in`,`spotlight-card`],[1,`flex-between`],[1,`spotlight-label`],[1,`ti`,`ti-dice-5`,`text-[14px]`],[1,`mock-count`],[1,`mock-top-actions`],[`type`,`button`,1,`mock-clock`,`btn-xs`,3,`matButton`,`title`],[`matIconButton`,``,`type`,`button`,`data-tone`,`neutral`,`aria-label`,`Close mock interview`,1,`btn-xs`,3,`click`,`title`],[1,`ti`,`ti-x`],[1,`mock-setup`],[1,`mock-summary`],[`type`,`button`,1,`mock-clock`,`btn-xs`,3,`click`,`matButton`,`title`],[`matButtonIcon`,``],[1,`mock-intro`],[`aria-labelledby`,`mock-scope-title`,1,`mock-group`],[`id`,`mock-scope-title`,1,`mock-group-title`],[1,`mock-field`],[`id`,`mock-topic-label`,1,`mock-field-label`],[1,`mock-select`],[`id`,`mock-topic`,`aria-labelledby`,`mock-topic-label`,3,`selectionChange`,`value`],[3,`value`],[`id`,`mock-level-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-level-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[`id`,`mock-focus-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-focus-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[3,`value`,`title`],[`aria-live`,`polite`,1,`mock-scope`],[`type`,`button`,1,`text-link`],[`type`,`button`,1,`text-link`,3,`click`],[`aria-labelledby`,`mock-session-title`,1,`mock-group`],[`id`,`mock-session-title`,1,`mock-group-title`],[`id`,`mock-size-label`,1,`mock-field-label`],[`aria-labelledby`,`mock-size-label`,3,`change`,`hideSingleSelectionIndicator`,`value`],[1,`mock-field-label`],[`hideIcon`,``,`aria-label`,`Thinking timer`,3,`change`,`checked`],[1,`mock-switch-text`],[1,`mock-switch-help`],[1,`mock-actions`],[`matButton`,`filled`,`type`,`button`,1,`btn-m`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-player-play`],[1,`mock-kbd-inline`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`btn-m`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-infinity`],[`mode`,`determinate`,`aria-hidden`,`true`,1,`mock-timer`,`progress-xs`,3,`mock-timer--low`,`value`],[1,`spotlight-q-box`],[1,`spotlight-q-text`],[3,`text`],[1,`mock-tags`],[1,`spotlight-cat-tag`],[`data-tone`,`positive`,1,`badge`],[1,`badge`],[1,`flex-wrap-gap`],[`matButton`,`tonal`,`type`,`button`,`title`,`Space`,3,`click`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,`title`,`N`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-player-skip-forward`],[`matButton`,`tonal`,`data-tone`,`neutral`,`target`,`_blank`,`rel`,`noopener`,3,`href`],[`matButtonIcon`,``,1,`ti`,`ti-external-link`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`mock-end`],[`mode`,`determinate`,`aria-hidden`,`true`,1,`mock-timer`,`progress-xs`,3,`value`],[1,`ti`,`ti-circle-check`],[1,`spotlight-answer`,`animate-fade-in`],[3,`categoryId`,`questionId`],[1,`mock-rate`],[`matButton`,`tonal`,`type`,`button`,3,`title`],[`matButton`,`tonal`,`type`,`button`,3,`click`,`title`],[1,`mock-kbd`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,1,`mock-end`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-flag`],[1,`mock-score`],[1,`mock-score-val`],[1,`mock-score-label`],[1,`mock-score-stats`],[1,`mock-stat`,`mock-stat--nailed`],[1,`mock-stat`,`mock-stat--shaky`],[1,`mock-stat`,`mock-stat--blanked`],[1,`mock-stat`],[1,`ti`,`ti-clock`],[1,`mock-field`,`mock-field--col`],[1,`mock-results`],[1,`mock-result`],[`type`,`button`,`title`,`Enter`,3,`click`,`matButton`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`,3,`click`],[1,`spotlight-cat-tag`,`mock-weak`,3,`color`,`background`],[1,`spotlight-cat-tag`,`mock-weak`],[1,`mock-result-q`],[1,`mock-result-meta`],[1,`mock-result-time`],[`matButton`,`filled`,`type`,`button`,`title`,`R`,3,`click`],[`matButtonIcon`,``,1,`ti`,`ti-repeat`],[`matButton`,`tonal`,`data-tone`,`neutral`,`type`,`button`],[`matButtonIcon`,``,1,`ti`,`ti-star`]],template:function(e,t){if(e&1&&(xi(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`span`,3),xh(4,`i`,4),$w(5,` Mock Interview `),YD(6,Mn,3,1,`span`,5),Dl(),xi(7,`div`,6),YD(8,In,3,8,`button`,7),xi(9,`button`,8),Fh(`click`,function(){return t.store.phase()===`question`?t.end():t.closed.emit()}),xh(10,`i`,9),Dl()()(),YD(11,Ln,29,7,`div`,10)(12,Hn,1,1)(13,Zn,30,12,`div`,11),Dl()()),e&2){let a;NE(6),JD(t.store.phase()===`question`?6:-1),NE(2),JD(t.store.phase()===`question`?8:-1),NE(),Sh(`title`,t.store.phase()===`question`&&t.store.results().length?`End session (Esc)`:`Close (Esc)`),NE(2),JD((a=t.store.phase())===`setup`?11:a===`question`?12:a===`summary`?13:-1)}},dependencies:[se$1,v,Io,zr,Br,qr,Qe,le,j,jt,Gt],styles:[`[_nghost-%COMP%]{position:fixed;inset:0;z-index:110;display:flex;align-items:center;justify-content:center;padding:24px 16px;background:rgb(var(--%NS%c-black) / .6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);overscroll-behavior:contain;outline:none;animation:_ngcontent-%COMP%_mock-backdrop-in .2s ease-out both}.mock-stage[_ngcontent-%COMP%]{width:100%;max-width:680px;max-height:100%;display:flex}.mock-stage[_ngcontent-%COMP%] > .spotlight-card[_ngcontent-%COMP%]{width:100%;max-height:calc(100dvh - 48px);overflow-y:auto;overscroll-behavior:contain;background:var(--%NS%color-surface-1);border:1px solid var(--%NS%color-border-strong);box-shadow:0 24px 64px rgb(var(--%NS%c-black) / .5),0 0 0 1px rgb(var(--%NS%c-rose) / .08)}@keyframes _ngcontent-%COMP%_mock-backdrop-in{0%{opacity:0}}@media(max-width:560px){[_nghost-%COMP%]{padding:12px}.mock-stage[_ngcontent-%COMP%] > .spotlight-card[_ngcontent-%COMP%]{max-height:calc(100dvh - 24px);padding:18px}}.spotlight-answer[_ngcontent-%COMP%]{margin:4px 0}.mock-count[_ngcontent-%COMP%]{margin-left:4px;font:600 .68rem var(--%NS%font-mono);color:var(--%NS%color-text-subtle);letter-spacing:0}.mock-top-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.mock-clock[_ngcontent-%COMP%]{font-family:var(--%NS%font-mono);font-variant-numeric:tabular-nums}.mock-timer[_ngcontent-%COMP%]{margin-top:-8px;--%NS%mat-progress-bar-active-indicator-color: var(--%NS%color-brand)}.mock-timer--low[_ngcontent-%COMP%]{--%NS%mat-progress-bar-active-indicator-color: var(--%NS%color-warning)}.mock-setup[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.mock-intro[_ngcontent-%COMP%]{margin:0;font-size:.82rem;line-height:1.55;color:var(--%NS%color-text-muted)}.mock-group[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;padding:16px;border:1px solid var(--%NS%color-border);border-radius:var(--%NS%radius-lg);background:var(--%NS%color-surface-1)}.mock-group-title[_ngcontent-%COMP%]{margin:0 0 2px;font:700 .85rem var(--%NS%font-display);letter-spacing:-.01em;color:var(--%NS%color-text-primary)}.mock-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:10px}.mock-scope[_ngcontent-%COMP%]{margin:2px 0 0;padding-top:12px;border-top:1px solid var(--%NS%color-border);font-size:.8rem;color:var(--%NS%color-text-muted)}.mock-scope[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--%NS%color-text-primary);font-weight:600}.mock-hint[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%color-text-subtle);line-height:1.5}.mock-field[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.mock-field--col[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}.mock-field-label[_ngcontent-%COMP%]{min-width:64px;font:500 .8rem var(--%NS%font-sans);color:var(--%NS%color-text-subtle)}.mock-tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:10px}.mock-tags[_ngcontent-%COMP%]   .spotlight-cat-tag[_ngcontent-%COMP%]{margin-top:0}.mock-rate[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:var(--%NS%radius-lg);border:1px solid var(--%NS%color-border);background:rgb(var(--%NS%n-950) / .5)}.mock-kbd[_ngcontent-%COMP%]{padding:0 5px;border-radius:4px;border:1px solid currentColor;font:.6rem var(--%NS%font-mono);opacity:.6}.mock-rate[_ngcontent-%COMP%]   .ti[_ngcontent-%COMP%]{font-size:15px}.mock-end[_ngcontent-%COMP%]{margin-left:auto}.mock-summary[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.mock-score[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;gap:16px 24px}.mock-score-val[_ngcontent-%COMP%]{font:800 2rem var(--%NS%font-display);color:var(--%NS%color-text-primary)}.mock-score-label[_ngcontent-%COMP%]{margin-left:6px;font-size:.75rem;color:var(--%NS%color-text-subtle)}.mock-score-stats[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:6px}.mock-stat[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:var(--%NS%radius-pill);font:600 .7rem var(--%NS%font-mono);color:var(--%NS%color-text-muted);background:rgb(var(--%NS%n-800) / .6)}.mock-stat--nailed[_ngcontent-%COMP%]{color:var(--%NS%color-success-light);background:var(--%NS%color-success-bg)}.mock-stat--shaky[_ngcontent-%COMP%]{color:var(--%NS%color-warning-light);background:var(--%NS%color-warning-bg)}.mock-stat--blanked[_ngcontent-%COMP%]{color:var(--%NS%color-danger-text);background:var(--%NS%color-angular-glow)}.mock-results[_ngcontent-%COMP%]{list-style:none;display:flex;flex-direction:column;border-radius:var(--%NS%radius-lg);border:1px solid var(--%NS%color-border);background:rgb(var(--%NS%n-950) / .5);max-height:320px;overflow-y:auto}.mock-result[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;font-size:.8rem;color:var(--%NS%color-text-secondary)}.mock-result[_ngcontent-%COMP%] + .mock-result[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%color-border-muted)}.mock-result-q[_ngcontent-%COMP%]{min-width:0}.mock-result-meta[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;flex-shrink:0}.mock-result-time[_ngcontent-%COMP%]{font:.7rem var(--%NS%font-mono);color:var(--%NS%color-text-subtle);font-variant-numeric:tabular-nums}@media(max-width:560px){.mock-end[_ngcontent-%COMP%]{margin-left:0}.mock-result[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:6px}}.mock-select[_ngcontent-%COMP%]{min-width:0;width:min(320px,100%)}.mock-switch-text[_ngcontent-%COMP%]{display:flex;flex-direction:column;font:600 .78rem var(--%NS%font-sans);color:var(--%NS%color-text-primary)}.mock-switch-help[_ngcontent-%COMP%]{font-weight:400;font-size:.72rem;color:var(--%NS%color-text-subtle)}.mock-kbd-inline[_ngcontent-%COMP%]{margin-left:4px;padding:0 5px;border-radius:4px;border:1px solid rgb(var(--%NS%c-white) / .3);background:rgb(var(--%NS%c-white) / .18);font:.62rem var(--%NS%font-mono);color:inherit}@media(max-width:480px){.mock-group[_ngcontent-%COMP%]   .mock-field[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:6px}.mock-group[_ngcontent-%COMP%]   .mock-select[_ngcontent-%COMP%]{width:100%}}`]})};export{en as MockInterview};