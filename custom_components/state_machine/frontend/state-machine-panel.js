// \0rolldown/runtime.js
var o = Object.create, s = Object.defineProperty, l = Object.getOwnPropertyDescriptor, te = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), t = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) s(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || s(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, c = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of te(t)) !a.call(e, i) && i !== n && (r = l(t, i), s(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, n = (e, t, n) => (n = e == null ? {} : o(i(e)), c(t || !e || !e.__esModule || !a.call(e, "default") ? s(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), 
// node_modules/@lit/reactive-element/css-tag.js
u = globalThis, d = u.ShadowRoot && (u.ShadyCSS === void 0 || u.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, f = Symbol(), p = /* @__PURE__ */ new WeakMap(), m = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== f) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (d && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = p.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && p.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, h = (e) => new m(typeof e == "string" ? e : e + "", void 0, f), g = (e, ...t) => new m(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, f), _ = (e, t) => {
	if (d) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = u.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, v = d ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return h(t);
})(e) : e, 
// node_modules/@lit/reactive-element/reactive-element.js
{ is: y, defineProperty: b, getOwnPropertyDescriptor: x, getOwnPropertyNames: S, getOwnPropertySymbols: C, getPrototypeOf: ee } = Object, r = globalThis, ne = r.trustedTypes, re = ne ? ne.emptyScript : "", ie = r.reactiveElementPolyfillSupport, ae = (e, t) => e, oe = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, se = (e, t) => !y(e, t), ce = {
	attribute: !0,
	type: String,
	converter: oe,
	reflect: !1,
	useDefault: !1,
	hasChanged: se
};
Symbol.metadata ??= Symbol("metadata"), r.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var le = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ce) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && b(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = x(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ce;
	}
	static _$Ei() {
		if (this.hasOwnProperty(ae("elementProperties"))) return;
		let e = ee(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(ae("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ae("properties"))) {
			let e = this.properties, t = [...S(e), ...C(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(v(e));
		} else e !== void 0 && t.push(v(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return _(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? oe : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? oe : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? se)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
le.elementStyles = [], le.shadowRootOptions = { mode: "open" }, le[ae("elementProperties")] = /* @__PURE__ */ new Map(), le[ae("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: le }), (r.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var ue = globalThis, de = (e) => e, fe = ue.trustedTypes, pe = fe ? fe.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, me = "$lit$", he = `lit$${Math.random().toFixed(9).slice(2)}$`, ge = "?" + he, _e = `<${ge}>`, ve = document, ye = () => ve.createComment(""), be = (e) => e === null || typeof e != "object" && typeof e != "function", xe = Array.isArray, Se = "[ 	\n\f\r]", w = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, T = /-->/g, Ce = />/g, we = RegExp(`>|${Se}(?:([^\\s"'>=/]+)(${Se}*=${Se}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), E = /'/g, Te = /"/g, Ee = /^(?:script|style|textarea|title)$/i, D = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), et = Symbol.for("lit-noChange"), O = Symbol.for("lit-nothing"), tt = /* @__PURE__ */ new WeakMap(), nt = ve.createTreeWalker(ve, 129);
function rt(e, t) {
	if (!xe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return pe === void 0 ? t : pe.createHTML(t);
}
var it = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = w;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === w ? c[1] === "!--" ? o = T : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = we) : (Ee.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = we) : o = Ce : o === we ? c[0] === ">" ? (o = i ?? w, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? we : c[3] === "\"" ? Te : E) : o === Te || o === E ? o = we : o === T || o === Ce ? o = w : (o = we, i = void 0);
		let d = o === we && e[t + 1].startsWith("/>") ? " " : "";
		a += o === w ? n + _e : l >= 0 ? (r.push(s), n.slice(0, l) + me + n.slice(l) + he + d) : n + he + (l === -2 ? t : d);
	}
	return [rt(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, at = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = it(t, n);
		if (this.el = e.createElement(l, r), nt.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = nt.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(me)) {
					let t = u[o++], n = i.getAttribute(e).split(he), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? lt : r[1] === "?" ? ut : r[1] === "@" ? dt : ct
					}), i.removeAttribute(e);
				} else e.startsWith(he) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (Ee.test(i.tagName)) {
					let e = i.textContent.split(he), t = e.length - 1;
					if (t > 0) {
						i.textContent = fe ? fe.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ye()), nt.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ye());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ge) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(he, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += he.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = ve.createElement("template");
		return n.innerHTML = e, n;
	}
};
function ot(e, t, n = e, r) {
	if (t === et) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = be(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ot(e, i._$AS(e, t.values), i, r)), t;
}
var st = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? ve).importNode(t, !0);
		nt.currentNode = r;
		let i = nt.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new k(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ft(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = nt.nextNode(), a++);
		}
		return nt.currentNode = ve, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, k = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = O, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = ot(this, e, t), be(e) ? e === O || e == null || e === "" ? (this._$AH !== O && this._$AR(), this._$AH = O) : e !== this._$AH && e !== et && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ((e) => xe(e) || typeof e?.[Symbol.iterator] == "function")(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== O && be(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ve.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = at.createElement(rt(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new st(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = tt.get(e.strings);
		return t === void 0 && tt.set(e.strings, t = new at(e)), t;
	}
	k(t) {
		xe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(ye()), this.O(ye()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = de(e).nextSibling;
			de(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ct = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = O, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = O;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ot(this, e, t, 0), (a = !be(e) || e !== this._$AH && e !== et) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = ot(this, r[n + o], t, o)) === et && (s = this._$AH[o]), a ||= !be(s) || s !== this._$AH[o], s === O ? e = O : e !== O && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === O ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, lt = class extends ct {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === O ? void 0 : e;
	}
}, ut = class extends ct {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== O);
	}
}, dt = class extends ct {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ot(this, e, t, 0) ?? O) === et) return;
		let n = this._$AH, r = e === O && n !== O || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== O && (n === O || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ft = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ot(this, e);
	}
};
(0, ue.litHtmlPolyfillSupport)?.(at, k), (ue.litHtmlVersions ??= []).push("3.3.3");
var pt = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new k(t.insertBefore(ye(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
mt = globalThis, ht = class extends le {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = pt(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return et;
	}
};
ht._$litElement$ = !0, ht.finalized = !0, mt.litElementHydrateSupport?.({ LitElement: ht }), (0, mt.litElementPolyfillSupport)?.({ LitElement: ht }), (mt.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var gt = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, _t = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, 
// node_modules/lit-html/directives/unsafe-html.js
vt = class extends _t {
	constructor(e) {
		if (super(e), this.it = O, e.type !== gt.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === O || e == null) return this._t = void 0, this.it = e;
		if (e === et) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
vt.directiveName = "unsafeHTML", vt.resultType = 1;
var yt = ((e) => (...t) => ({
	_$litDirective$: e,
	values: t
}))(vt);
// src/diagram.ts
function bt(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
// node_modules/@marijn/find-cluster-break/src/index.js
var xt = [], St = [];
{
	let e = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map((e) => e ? parseInt(e, 36) : 1);
	for (let t = 0, n = 0; t < e.length; t++) (t % 2 ? St : xt).push(n += e[t]);
}
function Ct(e) {
	if (e < 768) return !1;
	for (let t = 0, n = xt.length;;) {
		let r = t + n >> 1;
		if (e < xt[r]) n = r;
		else if (e >= St[r]) t = r + 1;
		else return !0;
		if (t == n) return !1;
	}
}
function wt(e) {
	return e >= 127462 && e <= 127487;
}
var Tt = 8205;
function Et(e, t, n = !0, r = !0) {
	return (n ? en : function(e, t, n) {
		for (; t > 1;) {
			let r = en(e, t - 2, n);
			if (r < t) return r;
			t--;
		}
		return 0;
	})(e, t, r);
}
function en(e, t, n) {
	if (t == e.length) return t;
	t && nn(e.charCodeAt(t)) && rn(e.charCodeAt(t - 1)) && t--;
	let r = tn(e, t);
	for (t += an(r); t < e.length;) {
		let i = tn(e, t);
		if (r == Tt || i == Tt || n && Ct(i)) t += an(i), r = i;
		else if (wt(i)) {
			let n = 0, r = t - 2;
			for (; r >= 0 && wt(tn(e, r));) n++, r -= 2;
			if (n % 2 == 0) break;
			t += 2;
		} else break;
	}
	return t;
}
function tn(e, t) {
	let n = e.charCodeAt(t);
	if (!rn(n) || t + 1 == e.length) return n;
	let r = e.charCodeAt(t + 1);
	return nn(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n;
}
function nn(e) {
	return e >= 56320 && e < 57344;
}
function rn(e) {
	return e >= 55296 && e < 56320;
}
function an(e) {
	return e < 65536 ? 1 : 2;
}
// node_modules/@codemirror/state/dist/index.js
var A = class e {
	lineAt(e) {
		if (e < 0 || e > this.length) throw RangeError(`Invalid position ${e} in document of length ${this.length}`);
		return this.lineInner(e, !1, 1, 0);
	}
	line(e) {
		if (e < 1 || e > this.lines) throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`);
		return this.lineInner(e, !0, 1, 0);
	}
	replace(e, t, n) {
		[e, t] = hn(this, e, t);
		let r = [];
		return this.decompose(0, e, r, 2), n.length && n.decompose(0, n.length, r, 3), this.decompose(t, this.length, r, 1), sn.from(r, this.length - (t - e) + n.length);
	}
	append(e) {
		return this.replace(this.length, this.length, e);
	}
	slice(e, t = this.length) {
		[e, t] = hn(this, e, t);
		let n = [];
		return this.decompose(e, t, n, 0), sn.from(n, t - e);
	}
	eq(e) {
		if (e == this) return !0;
		if (e.length != this.length || e.lines != this.lines) return !1;
		let t = this.scanIdentical(e, 1), n = this.length - this.scanIdentical(e, -1), r = new dn(this), i = new dn(e);
		for (let e = t, a = t;;) {
			if (r.next(e), i.next(e), e = 0, r.lineBreak != i.lineBreak || r.done != i.done || r.value != i.value) return !1;
			if (a += r.value.length, r.done || a >= n) return !0;
		}
	}
	iter(e = 1) {
		return new dn(this, e);
	}
	iterRange(e, t = this.length) {
		return new fn(this, e, t);
	}
	iterLines(e, t) {
		let n;
		if (e == null) n = this.iter();
		else {
			t ??= this.lines + 1;
			let r = this.line(e).from;
			n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to));
		}
		return new pn(n);
	}
	toString() {
		return this.sliceString(0);
	}
	toJSON() {
		let e = [];
		return this.flatten(e), e;
	}
	constructor() {}
	static of(t) {
		if (t.length == 0) throw RangeError("A document must have at least one line");
		return t.length == 1 && !t[0] ? e.empty : t.length <= 32 ? new on(t) : sn.from(on.split(t, []));
	}
}, on = class e extends A {
	constructor(e, t = cn(e)) {
		super(), this.text = e, this.length = t;
	}
	get lines() {
		return this.text.length;
	}
	get children() {
		return null;
	}
	lineInner(e, t, n, r) {
		for (let i = 0;; i++) {
			let a = this.text[i], o = r + a.length;
			if ((t ? n : o) >= e) return new mn(r, o, n, a);
			r = o + 1, n++;
		}
	}
	decompose(t, n, r, i) {
		let a = t <= 0 && n >= this.length ? this : new e(un(this.text, t, n), Math.min(n, this.length) - Math.max(0, t));
		if (i & 1) {
			let t = r.pop(), n = ln(a.text, t.text.slice(), 0, a.length);
			if (n.length <= 32) r.push(new e(n, t.length + a.length));
			else {
				let t = n.length >> 1;
				r.push(new e(n.slice(0, t)), new e(n.slice(t)));
			}
		} else r.push(a);
	}
	replace(t, n, r) {
		if (!(r instanceof e)) return super.replace(t, n, r);
		[t, n] = hn(this, t, n);
		let i = ln(this.text, ln(r.text, un(this.text, 0, t)), n), a = this.length + r.length - (n - t);
		return i.length <= 32 ? new e(i, a) : sn.from(e.split(i, []), a);
	}
	sliceString(e, t = this.length, n = "\n") {
		[e, t] = hn(this, e, t);
		let r = "";
		for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
			let o = this.text[a], s = i + o.length;
			i > e && a && (r += n), e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)), i = s + 1;
		}
		return r;
	}
	flatten(e) {
		for (let t of this.text) e.push(t);
	}
	scanIdentical() {
		return 0;
	}
	static split(t, n) {
		let r = [], i = -1;
		for (let a of t) r.push(a), i += a.length + 1, r.length == 32 && (n.push(new e(r, i)), r = [], i = -1);
		return i > -1 && n.push(new e(r, i)), n;
	}
}, sn = class e extends A {
	constructor(e, t) {
		super(), this.children = e, this.length = t, this.lines = 0;
		for (let t of e) this.lines += t.lines;
	}
	lineInner(e, t, n, r) {
		for (let i = 0;; i++) {
			let a = this.children[i], o = r + a.length, s = n + a.lines - 1;
			if ((t ? s : o) >= e) return a.lineInner(e, t, n, r);
			r = o + 1, n = s + 1;
		}
	}
	decompose(e, t, n, r) {
		for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
			let o = this.children[i], s = a + o.length;
			if (e <= s && t >= a) {
				let i = r & (a <= e | (s >= t ? 2 : 0));
				a >= e && s <= t && !i ? n.push(o) : o.decompose(e - a, t - a, n, i);
			}
			a = s + 1;
		}
	}
	replace(t, n, r) {
		if ([t, n] = hn(this, t, n), r.lines < this.lines) for (let i = 0, a = 0; i < this.children.length; i++) {
			let o = this.children[i], s = a + o.length;
			if (t >= a && n <= s) {
				let c = o.replace(t - a, n - a, r), l = this.lines - o.lines + c.lines;
				if (c.lines < l >> 4 && c.lines > l >> 6) {
					let a = this.children.slice();
					return a[i] = c, new e(a, this.length - (n - t) + r.length);
				}
				return super.replace(a, s, c);
			}
			a = s + 1;
		}
		return super.replace(t, n, r);
	}
	sliceString(e, t = this.length, n = "\n") {
		[e, t] = hn(this, e, t);
		let r = "";
		for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
			let o = this.children[i], s = a + o.length;
			a > e && i && (r += n), e < s && t > a && (r += o.sliceString(e - a, t - a, n)), a = s + 1;
		}
		return r;
	}
	flatten(e) {
		for (let t of this.children) t.flatten(e);
	}
	scanIdentical(t, n) {
		if (!(t instanceof e)) return 0;
		let r = 0, [i, a, o, s] = n > 0 ? [
			0,
			0,
			this.children.length,
			t.children.length
		] : [
			this.children.length - 1,
			t.children.length - 1,
			-1,
			-1
		];
		for (;; i += n, a += n) {
			if (i == o || a == s) return r;
			let e = this.children[i], c = t.children[a];
			if (e != c) return r + e.scanIdentical(c, n);
			r += e.length + 1;
		}
	}
	static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) {
		let r = 0;
		for (let e of t) r += e.lines;
		if (r < 32) {
			let e = [];
			for (let n of t) n.flatten(e);
			return new on(e, n);
		}
		let i = Math.max(32, r >> 5), a = i << 1, o = i >> 1, s = [], c = 0, l = -1, u = [];
		function d(t) {
			let n;
			if (t.lines > a && t instanceof e) for (let e of t.children) d(e);
			else t.lines > o && (c > o || !c) ? (f(), s.push(t)) : t instanceof on && c && (n = u[u.length - 1]) instanceof on && t.lines + n.lines <= 32 ? (c += t.lines, l += t.length + 1, u[u.length - 1] = new on(n.text.concat(t.text), n.length + 1 + t.length)) : (c + t.lines > i && f(), c += t.lines, l += t.length + 1, u.push(t));
		}
		function f() {
			c != 0 && (s.push(u.length == 1 ? u[0] : e.from(u, l)), l = -1, c = u.length = 0);
		}
		for (let e of t) d(e);
		return f(), s.length == 1 ? s[0] : new e(s, n);
	}
};
A.empty = /*@__PURE__*/ new on([""], 0);
function cn(e) {
	let t = -1;
	for (let n of e) t += n.length + 1;
	return t;
}
function ln(e, t, n = 0, r = 1e9) {
	for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
		let s = e[a], c = i + s.length;
		c >= n && (c > r && (s = s.slice(0, r - i)), i < n && (s = s.slice(n - i)), o ? (t[t.length - 1] += s, o = !1) : t.push(s)), i = c + 1;
	}
	return t;
}
function un(e, t, n) {
	return ln(e, [""], t, n);
}
var dn = class {
	constructor(e, t = 1) {
		this.dir = t, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [e], this.offsets = [t > 0 ? 1 : (e instanceof on ? e.text.length : e.children.length) << 1];
	}
	nextInner(e, t) {
		for (this.done = this.lineBreak = !1;;) {
			let n = this.nodes.length - 1, r = this.nodes[n], i = this.offsets[n], a = i >> 1, o = r instanceof on ? r.text.length : r.children.length;
			if (a == (t > 0 ? o : 0)) {
				if (n == 0) return this.done = !0, this.value = "", this;
				t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop();
			} else if ((i & 1) == (t > 0 ? 0 : 1)) {
				if (this.offsets[n] += t, e == 0) return this.lineBreak = !0, this.value = "\n", this;
				e--;
			} else if (r instanceof on) {
				let i = r.text[a + (t < 0 ? -1 : 0)];
				if (this.offsets[n] += t, i.length > Math.max(0, e)) return this.value = e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e), this;
				e -= i.length;
			} else {
				let i = r.children[a + (t < 0 ? -1 : 0)];
				e > i.length ? (e -= i.length, this.offsets[n] += t) : (t < 0 && this.offsets[n]--, this.nodes.push(i), this.offsets.push(t > 0 ? 1 : (i instanceof on ? i.text.length : i.children.length) << 1));
			}
		}
	}
	next(e = 0) {
		return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir);
	}
}, fn = class {
	constructor(e, t, n) {
		this.value = "", this.done = !1, this.cursor = new dn(e, t > n ? -1 : 1), this.pos = t > n ? e.length : 0, this.from = Math.min(t, n), this.to = Math.max(t, n);
	}
	nextInner(e, t) {
		if (t < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
		e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos);
		let n = t < 0 ? this.pos - this.from : this.to - this.pos;
		e > n && (e = n), n -= e;
		let { value: r } = this.cursor.next(e);
		return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this;
	}
	next(e = 0) {
		return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir);
	}
	get lineBreak() {
		return this.cursor.lineBreak && this.value != "";
	}
}, pn = class {
	constructor(e) {
		this.inner = e, this.afterBreak = !0, this.value = "", this.done = !1;
	}
	next(e = 0) {
		let { done: t, lineBreak: n, value: r } = this.inner.next(e);
		return t && this.afterBreak ? (this.value = "", this.afterBreak = !1) : t ? (this.done = !0, this.value = "") : n ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = r, this.afterBreak = !1), this;
	}
	get lineBreak() {
		return !1;
	}
};
typeof Symbol < "u" && (A.prototype[Symbol.iterator] = function() {
	return this.iter();
}, dn.prototype[Symbol.iterator] = fn.prototype[Symbol.iterator] = pn.prototype[Symbol.iterator] = function() {
	return this;
});
var mn = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.number = n, this.text = r;
	}
	get length() {
		return this.to - this.from;
	}
};
function hn(e, t, n) {
	return t = Math.max(0, Math.min(e.length, t)), [t, Math.max(t, Math.min(e.length, n))];
}
function gn(e, t, n = !0, r = !0) {
	return Et(e, t, n, r);
}
function _n(e, t) {
	let n = e.charCodeAt(t);
	if (!(n >= 55296 && n < 56320) || t + 1 == e.length) return n;
	let r = e.charCodeAt(t + 1);
	return r >= 56320 && r < 57344 ? (n - 55296 << 10) + (r - 56320) + 65536 : n;
}
function vn(e) {
	return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
}
function yn(e) {
	return e < 65536 ? 1 : 2;
}
var bn = /\r\n?|\n/, xn = /*@__PURE__*/ (function(e) {
	return e[e.Simple = 0] = "Simple", e[e.TrackDel = 1] = "TrackDel", e[e.TrackBefore = 2] = "TrackBefore", e[e.TrackAfter = 3] = "TrackAfter", e;
})(xn ||= {}), Sn = class e {
	constructor(e) {
		this.sections = e;
	}
	get length() {
		let e = 0;
		for (let t = 0; t < this.sections.length; t += 2) e += this.sections[t];
		return e;
	}
	get newLength() {
		let e = 0;
		for (let t = 0; t < this.sections.length; t += 2) {
			let n = this.sections[t + 1];
			e += n < 0 ? this.sections[t] : n;
		}
		return e;
	}
	get empty() {
		return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0;
	}
	iterGaps(e) {
		for (let t = 0, n = 0, r = 0; t < this.sections.length;) {
			let i = this.sections[t++], a = this.sections[t++];
			a < 0 ? (e(n, r, i), r += i) : r += a, n += i;
		}
	}
	iterChangedRanges(e, t = !1) {
		En(this, e, t);
	}
	get invertedDesc() {
		let t = [];
		for (let e = 0; e < this.sections.length;) {
			let n = this.sections[e++], r = this.sections[e++];
			r < 0 ? t.push(n, r) : t.push(r, n);
		}
		return new e(t);
	}
	composeDesc(e) {
		return this.empty ? e : e.empty ? this : tr(this, e);
	}
	mapDesc(e, t = !1) {
		return e.empty ? this : er(this, e, t);
	}
	mapPos(e, t = -1, n = xn.Simple) {
		let r = 0, i = 0;
		for (let a = 0; a < this.sections.length;) {
			let o = this.sections[a++], s = this.sections[a++], c = r + o;
			if (s < 0) {
				if (c > e) return i + (e - r);
				i += o;
			} else {
				if (n != xn.Simple && c >= e && (n == xn.TrackDel && r < e && c > e || n == xn.TrackBefore && r < e || n == xn.TrackAfter && c > e)) return null;
				if (c > e || c == e && t < 0 && !o) return e == r || t < 0 ? i : i + s;
				i += s;
			}
			r = c;
		}
		if (e > r) throw RangeError(`Position ${e} is out of range for changeset of length ${r}`);
		return i;
	}
	touchesRange(e, t = e) {
		for (let n = 0, r = 0; n < this.sections.length && r <= t;) {
			let i = this.sections[n++], a = this.sections[n++], o = r + i;
			if (a >= 0 && r <= t && o >= e) return r < e && o > t ? "cover" : !0;
			r = o;
		}
		return !1;
	}
	toString() {
		let e = "";
		for (let t = 0; t < this.sections.length;) {
			let n = this.sections[t++], r = this.sections[t++];
			e += (e ? " " : "") + n + (r >= 0 ? ":" + r : "");
		}
		return e;
	}
	toJSON() {
		return this.sections;
	}
	static fromJSON(t) {
		if (!Array.isArray(t) || t.length % 2 || t.some((e) => typeof e != "number")) throw RangeError("Invalid JSON representation of ChangeDesc");
		return new e(t);
	}
	static create(t) {
		return new e(t);
	}
}, Cn = class e extends Sn {
	constructor(e, t) {
		super(e), this.inserted = t;
	}
	apply(e) {
		if (this.length != e.length) throw RangeError("Applying change set to a document with the wrong length");
		return En(this, (t, n, r, i, a) => e = e.replace(r, r + (n - t), a), !1), e;
	}
	mapDesc(e, t = !1) {
		return er(this, e, t, !0);
	}
	invert(t) {
		let n = this.sections.slice(), r = [];
		for (let e = 0, i = 0; e < n.length; e += 2) {
			let a = n[e], o = n[e + 1];
			if (o >= 0) {
				n[e] = o, n[e + 1] = a;
				let s = e >> 1;
				for (; r.length < s;) r.push(A.empty);
				r.push(a ? t.slice(i, i + a) : A.empty);
			}
			i += a;
		}
		return new e(n, r);
	}
	compose(e) {
		return this.empty ? e : e.empty ? this : tr(this, e, !0);
	}
	map(e, t = !1) {
		return e.empty ? this : er(this, e, t, !0);
	}
	iterChanges(e, t = !1) {
		En(this, e, t);
	}
	get desc() {
		return Sn.create(this.sections);
	}
	filter(t) {
		let n = [], r = [], i = [], a = new nr(this);
		e: for (let e = 0, o = 0;;) {
			let s = e == t.length ? 1e9 : t[e++];
			for (; o < s || o == s && a.len == 0;) {
				if (a.done) break e;
				let e = Math.min(a.len, s - o);
				wn(i, e, -1);
				let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0;
				wn(n, e, t), t > 0 && Tn(r, n, a.text), a.forward(e), o += e;
			}
			let c = t[e++];
			for (; o < c;) {
				if (a.done) break e;
				let e = Math.min(a.len, c - o);
				wn(n, e, -1), wn(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(e), o += e;
			}
		}
		return {
			changes: new e(n, r),
			filtered: Sn.create(i)
		};
	}
	toJSON() {
		let e = [];
		for (let t = 0; t < this.sections.length; t += 2) {
			let n = this.sections[t], r = this.sections[t + 1];
			r < 0 ? e.push(n) : r == 0 ? e.push([n]) : e.push([n].concat(this.inserted[t >> 1].toJSON()));
		}
		return e;
	}
	static of(t, n, r) {
		let i = [], a = [], o = 0, s = null;
		function c(t = !1) {
			if (!t && !i.length) return;
			o < n && wn(i, n - o, -1);
			let r = new e(i, a);
			s = s ? s.compose(r.map(s)) : r, i = [], a = [], o = 0;
		}
		function l(t) {
			if (Array.isArray(t)) for (let e of t) l(e);
			else if (t instanceof e) {
				if (t.length != n) throw RangeError(`Mismatched change set length (got ${t.length}, expected ${n})`);
				c(), s = s ? s.compose(t.map(s)) : t;
			} else {
				let { from: e, to: s = e, insert: l } = t;
				if (e > s || e < 0 || s > n) throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${n})`);
				let u = l ? typeof l == "string" ? A.of(l.split(r || bn)) : l : A.empty, d = u.length;
				if (e == s && d == 0) return;
				e < o && c(), e > o && wn(i, e - o, -1), wn(i, s - e, d), Tn(a, i, u), o = s;
			}
		}
		return l(t), c(!s), s;
	}
	static empty(t) {
		return new e(t ? [t, -1] : [], []);
	}
	static fromJSON(t) {
		if (!Array.isArray(t)) throw RangeError("Invalid JSON representation of ChangeSet");
		let n = [], r = [];
		for (let e = 0; e < t.length; e++) {
			let i = t[e];
			if (typeof i == "number") n.push(i, -1);
			else if (!Array.isArray(i) || typeof i[0] != "number" || i.some((e, t) => t && typeof e != "string")) throw RangeError("Invalid JSON representation of ChangeSet");
			else if (i.length == 1) n.push(i[0], 0);
			else {
				for (; r.length < e;) r.push(A.empty);
				r[e] = A.of(i.slice(1)), n.push(i[0], r[e].length);
			}
		}
		return new e(n, r);
	}
	static createSet(t, n) {
		return new e(t, n);
	}
};
function wn(e, t, n, r = !1) {
	if (t == 0 && n <= 0) return;
	let i = e.length - 2;
	i >= 0 && n <= 0 && n == e[i + 1] ? e[i] += t : i >= 0 && t == 0 && e[i] == 0 ? e[i + 1] += n : r ? (e[i] += t, e[i + 1] += n) : e.push(t, n);
}
function Tn(e, t, n) {
	if (n.length == 0) return;
	let r = t.length - 2 >> 1;
	if (r < e.length) e[e.length - 1] = e[e.length - 1].append(n);
	else {
		for (; e.length < r;) e.push(A.empty);
		e.push(n);
	}
}
function En(e, t, n) {
	let r = e.inserted;
	for (let i = 0, a = 0, o = 0; o < e.sections.length;) {
		let s = e.sections[o++], c = e.sections[o++];
		if (c < 0) i += s, a += s;
		else {
			let l = i, u = a, d = A.empty;
			for (; l += s, u += c, c && r && (d = d.append(r[o - 2 >> 1])), !(n || o == e.sections.length || e.sections[o + 1] < 0);) s = e.sections[o++], c = e.sections[o++];
			t(i, l, a, u, d), i = l, a = u;
		}
	}
}
function er(e, t, n, r = !1) {
	let i = [], a = r ? [] : null, o = new nr(e), s = new nr(t);
	for (let e = -1;;) if (o.done && s.len || s.done && o.len) throw Error("Mismatched change set lengths");
	else if (o.ins == -1 && s.ins == -1) {
		let e = Math.min(o.len, s.len);
		wn(i, e, -1), o.forward(e), s.forward(e);
	} else if (s.ins >= 0 && (o.ins < 0 || e == o.i || o.off == 0 && (s.len < o.len || s.len == o.len && !n))) {
		let t = s.len;
		for (wn(i, s.ins, -1); t;) {
			let n = Math.min(o.len, t);
			o.ins >= 0 && e < o.i && o.len <= n && (wn(i, 0, o.ins), a && Tn(a, i, o.text), e = o.i), o.forward(n), t -= n;
		}
		s.next();
	} else if (o.ins >= 0) {
		let t = 0, n = o.len;
		for (; n;) if (s.ins == -1) {
			let e = Math.min(n, s.len);
			t += e, n -= e, s.forward(e);
		} else if (s.ins == 0 && s.len < n) n -= s.len, s.next();
		else break;
		wn(i, t, e < o.i ? o.ins : 0), a && e < o.i && Tn(a, i, o.text), e = o.i, o.forward(o.len - n);
	} else if (o.done && s.done) return a ? Cn.createSet(i, a) : Sn.create(i);
	else throw Error("Mismatched change set lengths");
}
function tr(e, t, n = !1) {
	let r = [], i = n ? [] : null, a = new nr(e), o = new nr(t);
	for (let e = !1;;) if (a.done && o.done) return i ? Cn.createSet(r, i) : Sn.create(r);
	else if (a.ins == 0) wn(r, a.len, 0, e), a.next();
	else if (o.len == 0 && !o.done) wn(r, 0, o.ins, e), i && Tn(i, r, o.text), o.next();
	else if (a.done || o.done) throw Error("Mismatched change set lengths");
	else {
		let t = Math.min(a.len2, o.len), n = r.length;
		if (a.ins == -1) {
			let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins;
			wn(r, t, n, e), i && n && Tn(i, r, o.text);
		} else o.ins == -1 ? (wn(r, a.off ? 0 : a.len, t, e), i && Tn(i, r, a.textBit(t))) : (wn(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e), i && !o.off && Tn(i, r, o.text));
		e = (a.ins > t || o.ins >= 0 && o.len > t) && (e || r.length > n), a.forward2(t), o.forward(t);
	}
}
var nr = class {
	constructor(e) {
		this.set = e, this.i = 0, this.next();
	}
	next() {
		let { sections: e } = this.set;
		this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0;
	}
	get done() {
		return this.ins == -2;
	}
	get len2() {
		return this.ins < 0 ? this.len : this.ins;
	}
	get text() {
		let { inserted: e } = this.set, t = this.i - 2 >> 1;
		return t >= e.length ? A.empty : e[t];
	}
	textBit(e) {
		let { inserted: t } = this.set, n = this.i - 2 >> 1;
		return n >= t.length && !e ? A.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e);
	}
	forward(e) {
		e == this.len ? this.next() : (this.len -= e, this.off += e);
	}
	forward2(e) {
		this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e);
	}
}, rr = class e {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.flags = n, this.goalColumn = r;
	}
	get anchor() {
		return this.flags & 32 ? this.to : this.from;
	}
	get head() {
		return this.flags & 32 ? this.from : this.to;
	}
	get empty() {
		return this.from == this.to;
	}
	get assoc() {
		return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0;
	}
	get undirectional() {
		return (this.flags & 64) > 0;
	}
	get bidiLevel() {
		let e = this.flags & 7;
		return e == 7 ? null : e;
	}
	map(t, n = -1) {
		let r, i;
		return this.empty ? r = i = t.mapPos(this.from, n) : (r = t.mapPos(this.from, 1), i = t.mapPos(this.to, -1)), r == this.from && i == this.to ? this : new e(r, i, this.flags, this.goalColumn);
	}
	extend(e, t = e, n = 0) {
		if (e <= this.anchor && t >= this.anchor) return j.range(e, t, void 0, void 0, n);
		let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t;
		return j.range(this.anchor, r, void 0, void 0, n);
	}
	eq(e, t = !1) {
		return this.anchor == e.anchor && this.head == e.head && this.goalColumn == e.goalColumn && (!t || !this.empty || this.assoc == e.assoc);
	}
	toJSON() {
		return {
			anchor: this.anchor,
			head: this.head
		};
	}
	static fromJSON(e) {
		if (!e || typeof e.anchor != "number" || typeof e.head != "number") throw RangeError("Invalid JSON representation for SelectionRange");
		return j.range(e.anchor, e.head);
	}
	static create(t, n, r, i) {
		return new e(t, n, r, i);
	}
}, j = class e {
	constructor(e, t) {
		this.ranges = e, this.mainIndex = t;
	}
	map(t, n = -1) {
		return t.empty ? this : e.create(this.ranges.map((e) => e.map(t, n)), this.mainIndex);
	}
	eq(e, t = !1) {
		if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex) return !1;
		for (let n = 0; n < this.ranges.length; n++) if (!this.ranges[n].eq(e.ranges[n], t)) return !1;
		return !0;
	}
	get main() {
		return this.ranges[this.mainIndex];
	}
	asSingle() {
		return this.ranges.length == 1 ? this : new e([this.main], 0);
	}
	addRange(t, n = !0) {
		return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1);
	}
	replaceRange(t, n = this.mainIndex) {
		let r = this.ranges.slice();
		return r[n] = t, e.create(r, this.mainIndex);
	}
	toJSON() {
		return {
			ranges: this.ranges.map((e) => e.toJSON()),
			main: this.mainIndex
		};
	}
	static fromJSON(t) {
		if (!t || !Array.isArray(t.ranges) || typeof t.main != "number" || t.main >= t.ranges.length) throw RangeError("Invalid JSON representation for EditorSelection");
		return new e(t.ranges.map((e) => rr.fromJSON(e)), t.main);
	}
	static single(t, n = t) {
		return new e([e.range(t, n)], 0);
	}
	static create(t, n = 0) {
		if (t.length == 0) throw RangeError("A selection needs at least one range");
		for (let r = 0, i = 0; i < t.length; i++) {
			let a = t[i];
			if (a.empty ? a.from <= r : a.from < r) return e.normalized(t.slice(), n);
			r = a.to;
		}
		return new e(t, n);
	}
	static cursor(e, t = 0, n, r) {
		return rr.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)), r);
	}
	static range(e, t, n, r, i) {
		let a = r == null ? 7 : Math.min(6, r);
		return !i && e != t && (i = t < e ? 1 : -1), i && (a |= i < 0 ? 8 : 16), t < e ? rr.create(t, e, a | 32, n) : rr.create(e, t, a, n);
	}
	static undirectionalRange(e, t) {
		return rr.create(e, t, 64, void 0);
	}
	static normalized(t, n = 0) {
		let r = t[n];
		t.sort((e, t) => e.from - t.from), n = t.indexOf(r);
		for (let r = 1; r < t.length; r++) {
			let i = t[r], a = t[r - 1];
			if (i.empty ? i.from <= a.to : i.from < a.to) {
				let o = a.from, s = Math.max(i.to, a.to);
				r <= n && n--, t.splice(--r, 2, i.anchor > i.head ? e.range(s, o) : e.range(o, s));
			}
		}
		return new e(t, n);
	}
};
function ir(e, t) {
	for (let n of e.ranges) if (n.to > t) throw RangeError("Selection points outside of document");
}
var ar = 0, M = class e {
	constructor(e, t, n, r, i) {
		this.combine = e, this.compareInput = t, this.compare = n, this.isStatic = r, this.id = ar++, this.default = e([]), this.extensions = typeof i == "function" ? i(this) : i;
	}
	get reader() {
		return this;
	}
	static define(t = {}) {
		return new e(t.combine || ((e) => e), t.compareInput || ((e, t) => e === t), t.compare || (t.combine ? (e, t) => e === t : or), !!t.static, t.enables);
	}
	of(e) {
		return new sr([], this, 0, e);
	}
	compute(e, t) {
		if (this.isStatic) throw Error("Can't compute a static facet");
		return new sr(e, this, 1, t);
	}
	computeN(e, t) {
		if (this.isStatic) throw Error("Can't compute a static facet");
		return new sr(e, this, 2, t);
	}
	from(e, t) {
		return t ||= (e) => e, this.compute([e], (n) => t(n.field(e)));
	}
};
function or(e, t) {
	return e == t || e.length == t.length && e.every((e, n) => e === t[n]);
}
var sr = class {
	constructor(e, t, n, r) {
		this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = ar++;
	}
	dynamicSlot(e) {
		let t = this.value, n = this.facet.compareInput, r = this.id, i = e[r] >> 1, a = this.type == 2, o = !1, s = !1, c = [];
		for (let t of this.dependencies) t == "doc" ? o = !0 : t == "selection" ? s = !0 : (e[t.id] ?? 1) & 1 || c.push(e[t.id]);
		return {
			create(e) {
				return e.values[i] = t(e), 1;
			},
			update(e, r) {
				if (o && r.docChanged || s && (r.docChanged || r.selection) || lr(e, c)) {
					let r = t(e);
					if (a ? !cr(r, e.values[i], n) : !n(r, e.values[i])) return e.values[i] = r, 1;
				}
				return 0;
			},
			reconfigure: (e, o) => {
				let s, c = o.config.address[r];
				if (c != null) {
					let r = Sr(o, c);
					if (this.dependencies.every((t) => t instanceof M ? o.facet(t) === e.facet(t) : t instanceof fr ? o.field(t, !1) == e.field(t, !1) : !0) || (a ? cr(s = t(e), r, n) : n(s = t(e), r))) return e.values[i] = r, 0;
				} else s = t(e);
				return e.values[i] = s, 1;
			}
		};
	}
	get extension() {
		return this;
	}
};
function cr(e, t, n) {
	if (e.length != t.length) return !1;
	for (let r = 0; r < e.length; r++) if (!n(e[r], t[r])) return !1;
	return !0;
}
function lr(e, t) {
	let n = !1;
	for (let r of t) xr(e, r) & 1 && (n = !0);
	return n;
}
function ur(e, t, n) {
	let r = n.map((t) => e[t.id]), i = n.map((e) => e.type), a = r.filter((e) => !(e & 1)), o = e[t.id] >> 1;
	function s(e) {
		let n = [];
		for (let t = 0; t < r.length; t++) {
			let a = Sr(e, r[t]);
			if (i[t] == 2) for (let e of a) n.push(e);
			else n.push(a);
		}
		return t.combine(n);
	}
	return {
		create(e) {
			for (let t of r) xr(e, t);
			return e.values[o] = s(e), 1;
		},
		update(e, n) {
			if (!lr(e, a)) return 0;
			let r = s(e);
			return t.compare(r, e.values[o]) ? 0 : (e.values[o] = r, 1);
		},
		reconfigure(e, i) {
			let a = lr(e, r), c = i.config.facets[t.id], l = i.facet(t);
			if (c && !a && or(n, c)) return e.values[o] = l, 0;
			let u = s(e);
			return t.compare(u, l) ? (e.values[o] = l, 0) : (e.values[o] = u, 1);
		}
	};
}
var dr = /*@__PURE__*/ M.define({ static: !0 }), fr = class e {
	constructor(e, t, n, r, i) {
		this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = i, this.provides = void 0;
	}
	static define(t) {
		let n = new e(ar++, t.create, t.update, t.compare || ((e, t) => e === t), t);
		return t.provide && (n.provides = t.provide(n)), n;
	}
	create(e) {
		return (e.facet(dr).find((e) => e.field == this)?.create || this.createF)(e);
	}
	slot(e) {
		let t = e[this.id] >> 1;
		return {
			create: (e) => (e.values[t] = this.create(e), 1),
			update: (e, n) => {
				let r = e.values[t], i = this.updateF(r, n);
				return this.compareF(r, i) ? 0 : (e.values[t] = i, 1);
			},
			reconfigure: (e, n) => {
				let r = e.facet(dr), i = n.facet(dr), a;
				return (a = r.find((e) => e.field == this)) && a != i.find((e) => e.field == this) ? (e.values[t] = a.create(e), 1) : n.config.address[this.id] == null ? (e.values[t] = this.create(e), 1) : (e.values[t] = n.field(this), 0);
			}
		};
	}
	init(e) {
		return [this, dr.of({
			field: this,
			create: e
		})];
	}
	get extension() {
		return this;
	}
}, pr = {
	lowest: 4,
	low: 3,
	default: 2,
	high: 1,
	highest: 0
};
function mr(e) {
	return (t) => new gr(t, e);
}
var hr = {
	highest: /*@__PURE__*/ mr(pr.highest),
	high: /*@__PURE__*/ mr(pr.high),
	default: /*@__PURE__*/ mr(pr.default),
	low: /*@__PURE__*/ mr(pr.low),
	lowest: /*@__PURE__*/ mr(pr.lowest)
}, gr = class {
	constructor(e, t) {
		this.inner = e, this.prec = t;
	}
	get extension() {
		return this;
	}
}, _r = class e {
	of(e) {
		return new vr(this, e);
	}
	reconfigure(t) {
		return e.reconfigure.of({
			compartment: this,
			extension: t
		});
	}
	get(e) {
		return e.config.compartments.get(this);
	}
}, vr = class {
	constructor(e, t) {
		this.compartment = e, this.inner = t;
	}
	get extension() {
		return this;
	}
}, yr = class e {
	constructor(e, t, n, r, i, a) {
		for (this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = i, this.facets = a, this.statusTemplate = []; this.statusTemplate.length < n.length;) this.statusTemplate.push(0);
	}
	staticFacet(e) {
		let t = this.address[e.id];
		return t == null ? e.default : this.staticValues[t >> 1];
	}
	static resolve(t, n, r) {
		let i = [], a = Object.create(null), o = /* @__PURE__ */ new Map();
		for (let e of br(t, n, o)) e instanceof fr ? i.push(e) : (a[e.facet.id] || (a[e.facet.id] = [])).push(e);
		let s = Object.create(null), c = [], l = [];
		for (let e of i) s[e.id] = l.length << 1, l.push((t) => e.slot(t));
		let u = r?.config.facets;
		for (let e in a) {
			let t = a[e], n = t[0].facet, i = u && u[e] || [];
			if (t.every((e) => e.type == 0)) {
				if (s[n.id] = c.length << 1 | 1, or(i, t)) c.push(r.facet(n));
				else {
					let e = n.combine(t.map((e) => e.value));
					c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e);
				}
			} else {
				for (let e of t) e.type == 0 ? (s[e.id] = c.length << 1 | 1, c.push(e.value)) : (s[e.id] = l.length << 1, l.push((t) => e.dynamicSlot(t)));
				s[n.id] = l.length << 1, l.push((e) => ur(e, n, t));
			}
		}
		let d = l.map((e) => e(s));
		return new e(t, o, d, s, c, a);
	}
};
function br(e, t, n) {
	let r = [
		[],
		[],
		[],
		[],
		[]
	], i = /* @__PURE__ */ new Map();
	function a(e, o) {
		let s = i.get(e);
		if (s != null) {
			if (s <= o) return;
			let t = r[s].indexOf(e);
			t > -1 && r[s].splice(t, 1), e instanceof vr && n.delete(e.compartment);
		}
		if (i.set(e, o), Array.isArray(e)) for (let t of e) a(t, o);
		else if (e instanceof vr) {
			if (n.has(e.compartment)) throw RangeError("Duplicate use of compartment in extensions");
			let r = t.get(e.compartment) || e.inner;
			n.set(e.compartment, r), a(r, o);
		} else if (e instanceof gr) a(e.inner, e.prec);
		else if (e instanceof fr) r[o].push(e), e.provides && a(e.provides, o);
		else if (e instanceof sr) r[o].push(e), e.facet.extensions && a(e.facet.extensions, pr.default);
		else {
			let t = e.extension;
			if (!t) throw Error(`Unrecognized extension value in extension set (${e}).`);
			if (t == e) throw Error(`Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
			a(t, o);
		}
	}
	return a(e, pr.default), r.reduce((e, t) => e.concat(t));
}
function xr(e, t) {
	if (t & 1) return 2;
	let n = t >> 1, r = e.status[n];
	if (r == 4) throw Error("Cyclic dependency between fields and/or facets");
	if (r & 2) return r;
	e.status[n] = 4;
	let i = e.computeSlot(e, e.config.dynamicSlots[n]);
	return e.status[n] = 2 | i;
}
function Sr(e, t) {
	return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1];
}
var Cr = /*@__PURE__*/ M.define(), wr = /*@__PURE__*/ M.define({
	combine: (e) => e.some((e) => e),
	static: !0
}), Tr = /*@__PURE__*/ M.define({
	combine: (e) => e.length ? e[0] : void 0,
	static: !0
}), Er = /*@__PURE__*/ M.define(), ei = /*@__PURE__*/ M.define(), ti = /*@__PURE__*/ M.define(), ni = /*@__PURE__*/ M.define({ combine: (e) => e.length ? e[0] : !1 }), ri = class {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	static define() {
		return new ii();
	}
}, ii = class {
	of(e) {
		return new ri(this, e);
	}
}, ai = class {
	constructor(e) {
		this.map = e;
	}
	of(e) {
		return new N(this, e);
	}
}, N = class e {
	constructor(e, t) {
		this.type = e, this.value = t;
	}
	map(t) {
		let n = this.type.map(this.value, t);
		return n === void 0 ? void 0 : n == this.value ? this : new e(this.type, n);
	}
	is(e) {
		return this.type == e;
	}
	static define(e = {}) {
		return new ai(e.map || ((e) => e));
	}
	static mapEffects(e, t) {
		if (!e.length) return e;
		let n = [];
		for (let r of e) {
			let e = r.map(t);
			e && n.push(e);
		}
		return n;
	}
};
N.reconfigure = /*@__PURE__*/ N.define(), N.appendConfig = /*@__PURE__*/ N.define();
var oi = class e {
	constructor(t, n, r, i, a, o) {
		this.startState = t, this.changes = n, this.selection = r, this.effects = i, this.annotations = a, this.scrollIntoView = o, this._doc = null, this._state = null, r && ir(r, n.newLength), a.some((t) => t.type == e.time) || (this.annotations = a.concat(e.time.of(Date.now())));
	}
	static create(t, n, r, i, a, o) {
		return new e(t, n, r, i, a, o);
	}
	get newDoc() {
		return this._doc ||= this.changes.apply(this.startState.doc);
	}
	get newSelection() {
		return this.selection || this.startState.selection.map(this.changes);
	}
	get state() {
		return this._state || this.startState.applyTransaction(this), this._state;
	}
	annotation(e) {
		for (let t of this.annotations) if (t.type == e) return t.value;
	}
	get docChanged() {
		return !this.changes.empty;
	}
	get reconfigured() {
		return this.startState.config != this.state.config;
	}
	isUserEvent(t) {
		let n = this.annotation(e.userEvent);
		return !!(n && (n == t || n.length > t.length && n.slice(0, t.length) == t && n[t.length] == "."));
	}
};
oi.time = /*@__PURE__*/ ri.define(), oi.userEvent = /*@__PURE__*/ ri.define(), oi.addToHistory = /*@__PURE__*/ ri.define(), oi.remote = /*@__PURE__*/ ri.define();
function si(e, t) {
	let n = [];
	for (let r = 0, i = 0;;) {
		let a, o;
		if (r < e.length && (i == t.length || t[i] >= e[r])) a = e[r++], o = e[r++];
		else if (i < t.length) a = t[i++], o = t[i++];
		else return n;
		!n.length || n[n.length - 1] < a ? n.push(a, o) : n[n.length - 1] < o && (n[n.length - 1] = o);
	}
}
function ci(e, t, n) {
	let r, i, a;
	return n ? (r = t.changes, i = Cn.empty(t.changes.length), a = e.changes.compose(t.changes)) : (r = t.changes.map(e.changes), i = e.changes.mapDesc(t.changes, !0), a = e.changes.compose(r)), {
		changes: a,
		selection: t.selection ? t.selection.map(i) : e.selection?.map(r),
		effects: N.mapEffects(e.effects, r).concat(N.mapEffects(t.effects, i)),
		annotations: e.annotations.length ? e.annotations.concat(t.annotations) : t.annotations,
		scrollIntoView: e.scrollIntoView || t.scrollIntoView
	};
}
function li(e, t, n) {
	let r = t.selection, i = fi(t.annotations);
	return t.userEvent && (i = i.concat(oi.userEvent.of(t.userEvent))), {
		changes: t.changes instanceof Cn ? t.changes : Cn.of(t.changes || [], n, e.facet(Tr)),
		selection: r && (r instanceof j ? r : j.single(r.anchor, r.head)),
		effects: fi(t.effects),
		annotations: i,
		scrollIntoView: !!t.scrollIntoView
	};
}
function ui(e, t, n) {
	let r = li(e, t.length ? t[0] : {}, e.doc.length);
	t.length && t[0].filter === !1 && (n = !1);
	for (let i = 1; i < t.length; i++) {
		t[i].filter === !1 && (n = !1);
		let a = !!t[i].sequential;
		r = ci(r, li(e, t[i], a ? r.changes.newLength : e.doc.length), a);
	}
	let i = oi.create(e, r.changes, r.selection, r.effects, r.annotations, r.scrollIntoView);
	return function(e) {
		let t = e.startState, n = t.facet(ti), r = e;
		for (let i = n.length - 1; i >= 0; i--) {
			let a = n[i](e);
			a && Object.keys(a).length && (r = ci(r, li(t, a, e.changes.newLength), !0));
		}
		return r == e ? e : oi.create(t, e.changes, e.selection, r.effects, r.annotations, r.scrollIntoView);
	}(n ? function(e) {
		let t = e.startState, n = !0;
		for (let r of t.facet(Er)) {
			let t = r(e);
			if (t === !1) {
				n = !1;
				break;
			}
			Array.isArray(t) && (n = n === !0 ? t : si(n, t));
		}
		if (n !== !0) {
			let r, i;
			if (n === !1) i = e.changes.invertedDesc, r = Cn.empty(t.doc.length);
			else {
				let t = e.changes.filter(n);
				r = t.changes, i = t.filtered.mapDesc(t.changes).invertedDesc;
			}
			e = oi.create(t, r, e.selection && e.selection.map(i), N.mapEffects(e.effects, i), e.annotations, e.scrollIntoView);
		}
		let r = t.facet(ei);
		for (let n = r.length - 1; n >= 0; n--) {
			let i = r[n](e);
			e = i instanceof oi ? i : Array.isArray(i) && i.length == 1 && i[0] instanceof oi ? i[0] : ui(t, fi(i), !1);
		}
		return e;
	}(i) : i);
}
var di = [];
function fi(e) {
	return e == null ? di : Array.isArray(e) ? e : [e];
}
var pi = /*@__PURE__*/ (function(e) {
	return e[e.Word = 0] = "Word", e[e.Space = 1] = "Space", e[e.Other = 2] = "Other", e;
})(pi ||= {}), mi = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/, hi;
try {
	hi = /* @__PURE__ */ RegExp("[\\p{Alphabetic}\\p{Number}_]", "u");
} catch {}
var gi = class e {
	constructor(e, t, n, r, i, a) {
		this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = i, a && (a._state = this);
		for (let e = 0; e < this.config.dynamicSlots.length; e++) xr(this, e << 1);
		this.computeSlot = null;
	}
	field(e, t = !0) {
		let n = this.config.address[e.id];
		if (n == null) {
			if (t) throw RangeError("Field is not present in this state");
		} else return xr(this, n), Sr(this, n);
	}
	update(...e) {
		return ui(this, e, !0);
	}
	applyTransaction(t) {
		let n = this.config, { base: r, compartments: i } = n, a;
		for (let e of t.effects) e.is(_r.reconfigure) ? (n &&= (i = /* @__PURE__ */ new Map(), n.compartments.forEach((e, t) => i.set(t, e)), null), i.set(e.value.compartment, e.value.extension)) : e.is(N.reconfigure) ? (n = null, r = e.value) : e.is(N.appendConfig) && (n = null, r = fi(r).concat(e.value));
		n ? a = t.startState.values.slice() : (n = yr.resolve(r, i, this), a = new e(n, this.doc, this.selection, n.dynamicSlots.map(() => null), (e, t) => t.reconfigure(e, this), null).values);
		let o = t.startState.facet(wr) ? t.newSelection : t.newSelection.asSingle();
		new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t);
	}
	replaceSelection(e) {
		return typeof e == "string" && (e = this.toText(e)), this.changeByRange((t) => ({
			changes: {
				from: t.from,
				to: t.to,
				insert: e
			},
			range: j.cursor(t.from + e.length, -1)
		}));
	}
	changeByRange(e) {
		let t = this.selection, n = e(t.ranges[0]), r = this.changes(n.changes), i = [n.range], a = fi(n.effects);
		for (let n = 1; n < t.ranges.length; n++) {
			let o = e(t.ranges[n]), s = this.changes(o.changes), c = s.map(r);
			for (let e = 0; e < n; e++) i[e] = i[e].map(c);
			let l = r.mapDesc(s, !0);
			i.push(o.range.map(l)), r = r.compose(c), a = N.mapEffects(a, c).concat(N.mapEffects(fi(o.effects), l));
		}
		return {
			changes: r,
			selection: j.create(i, t.mainIndex),
			effects: a
		};
	}
	changes(t = []) {
		return t instanceof Cn ? t : Cn.of(t, this.doc.length, this.facet(e.lineSeparator));
	}
	toText(t) {
		return A.of(t.split(this.facet(e.lineSeparator) || bn));
	}
	sliceDoc(e = 0, t = this.doc.length) {
		return this.doc.sliceString(e, t, this.lineBreak);
	}
	facet(e) {
		let t = this.config.address[e.id];
		return t == null ? e.default : (xr(this, t), Sr(this, t));
	}
	toJSON(e) {
		let t = {
			doc: this.sliceDoc(),
			selection: this.selection.toJSON()
		};
		if (e) for (let n in e) {
			let r = e[n];
			r instanceof fr && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this));
		}
		return t;
	}
	static fromJSON(t, n = {}, r) {
		if (!t || typeof t.doc != "string") throw RangeError("Invalid JSON representation for EditorState");
		let i = [];
		if (r) {
			for (let e in r) if (Object.prototype.hasOwnProperty.call(t, e)) {
				let n = r[e], a = t[e];
				i.push(n.init((e) => n.spec.fromJSON(a, e)));
			}
		}
		return e.create({
			doc: t.doc,
			selection: j.fromJSON(t.selection),
			extensions: n.extensions ? i.concat([n.extensions]) : i
		});
	}
	static create(t = {}) {
		let n = yr.resolve(t.extensions || [], /* @__PURE__ */ new Map()), r = t.doc instanceof A ? t.doc : A.of((t.doc || "").split(n.staticFacet(e.lineSeparator) || bn)), i = t.selection ? t.selection instanceof j ? t.selection : j.single(t.selection.anchor, t.selection.head) : j.single(0);
		return ir(i, r.length), n.staticFacet(wr) || (i = i.asSingle()), new e(n, r, i, n.dynamicSlots.map(() => null), (e, t) => t.create(e), null);
	}
	get tabSize() {
		return this.facet(e.tabSize);
	}
	get lineBreak() {
		return this.facet(e.lineSeparator) || "\n";
	}
	get readOnly() {
		return this.facet(ni);
	}
	phrase(t, ...n) {
		for (let n of this.facet(e.phrases)) if (Object.prototype.hasOwnProperty.call(n, t)) {
			t = n[t];
			break;
		}
		return n.length && (t = t.replace(/\$(\$|\d*)/g, (e, t) => {
			if (t == "$") return "$";
			let r = +(t || 1);
			return !r || r > n.length ? e : n[r - 1];
		})), t;
	}
	languageDataAt(e, t, n = -1) {
		let r = [];
		for (let i of this.facet(Cr)) for (let a of i(this, t, n)) Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e]);
		return r;
	}
	charCategorizer(e) {
		let t = this.languageDataAt("wordChars", e);
		return function(e) {
			return (t) => {
				if (!/\S/.test(t)) return pi.Space;
				if (function(e) {
					if (hi) return hi.test(e);
					for (let t = 0; t < e.length; t++) {
						let n = e[t];
						if (/\w/.test(n) || n > "" && (n.toUpperCase() != n.toLowerCase() || mi.test(n))) return !0;
					}
					return !1;
				}(t)) return pi.Word;
				for (let n = 0; n < e.length; n++) if (t.indexOf(e[n]) > -1) return pi.Word;
				return pi.Other;
			};
		}(t.length ? t[0] : "");
	}
	wordAt(e) {
		let { text: t, from: n, length: r } = this.doc.lineAt(e), i = this.charCategorizer(e), a = e - n, o = e - n;
		for (; a > 0;) {
			let e = gn(t, a, !1);
			if (i(t.slice(e, a)) != pi.Word) break;
			a = e;
		}
		for (; o < r;) {
			let e = gn(t, o);
			if (i(t.slice(o, e)) != pi.Word) break;
			o = e;
		}
		return a == o ? null : j.range(a + n, o + n);
	}
};
gi.allowMultipleSelections = wr, gi.tabSize = /*@__PURE__*/ M.define({ combine: (e) => e.length ? e[0] : 4 }), gi.lineSeparator = Tr, gi.readOnly = ni, gi.phrases = /*@__PURE__*/ M.define({ compare(e, t) {
	let n = Object.keys(e), r = Object.keys(t);
	return n.length == r.length && n.every((n) => e[n] == t[n]);
} }), gi.languageData = Cr, gi.changeFilter = Er, gi.transactionFilter = ei, gi.transactionExtender = ti, _r.reconfigure = /*@__PURE__*/ N.define();
function _i(e, t, n = {}) {
	let r = {};
	for (let t of e) for (let e of Object.keys(t)) {
		let i = t[e], a = r[e];
		if (a === void 0) r[e] = i;
		else if (a !== i && i !== void 0) {
			if (Object.hasOwnProperty.call(n, e)) r[e] = n[e](a, i);
			else throw Error("Config merge conflict for field " + e);
		}
	}
	for (let e in t) r[e] === void 0 && (r[e] = t[e]);
	return r;
}
var vi = class {
	eq(e) {
		return this == e;
	}
	range(e, t = e) {
		return bi.create(e, t, this);
	}
};
vi.prototype.startSide = vi.prototype.endSide = 0, vi.prototype.point = !1, vi.prototype.mapMode = xn.TrackDel;
function yi(e, t) {
	return e == t || e.constructor == t.constructor && e.eq(t);
}
var bi = class e {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.value = n;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
};
function xi(e, t) {
	return e.from - t.from || e.value.startSide - t.value.startSide;
}
var Si = class e {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.value = n, this.maxPoint = r;
	}
	get length() {
		return Ci(this.to);
	}
	findIndex(e, t, n, r = 0) {
		let i = n ? this.to : this.from;
		for (let a = r, o = i.length;;) {
			if (a == o) return a;
			let r = a + o >> 1, s = i[r] - e || (n ? this.value[r].endSide : this.value[r].startSide) - t;
			if (r == a) return s >= 0 ? a : o;
			s >= 0 ? o = r : a = r + 1;
		}
	}
	between(e, t, n, r) {
		for (let i = this.findIndex(t, -1e9, !0), a = this.findIndex(n, 1e9, !1, i); i < a; i++) if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1) return !1;
	}
	map(t, n, r, i, a) {
		let o = [], s = [], c = [], l = -1, u = -1;
		e: for (let e = 0; e < this.value.length; e++) {
			let d = this.value[e], f = this.from[e] + t, p = this.to[e] + t, m, h;
			if (f == p) {
				let e = n.mapPos(f, d.startSide, d.mapMode);
				if (e == null || (m = h = e, d.startSide != d.endSide && (h = n.mapPos(f, d.endSide)) < m)) continue;
			} else if (m = n.mapPos(f, d.startSide), h = n.mapPos(p, d.endSide), m > h || m == h && d.startSide > 0 && d.endSide <= 0) continue;
			if (!((h - m || d.endSide - d.startSide) < 0)) {
				if (l < 0 && (l = m), d.point && (u = Math.max(u, h - m)), (m - r || d.startSide - i) >= 0) o.push(d), s.push(m - l), c.push(h - l), r = h, i = d.endSide;
				else {
					if (m == h) for (let e = o.length; e > 0; e--) {
						if ((m - (c[e - 1] + l) || d.startSide - o[e - 1].endSide) >= 0) {
							o.splice(e, 0, d), s.splice(e, 0, m - l), c.splice(e, 0, h - l);
							continue e;
						}
						if ((m - (s[e - 1] + l) || d.endSide - o[e - 1].startSide) > 0) break;
					}
					a(m, h, d);
				}
			}
		}
		return {
			mapped: o.length ? new e(s, c, o, u) : null,
			pos: l
		};
	}
}, P = class e {
	constructor(e, t, n, r) {
		this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r;
	}
	static create(t, n, r, i) {
		return new e(t, n, r, i);
	}
	get length() {
		let e = this.chunk.length - 1;
		return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length);
	}
	get size() {
		if (this.isEmpty) return 0;
		let e = this.nextLayer.size;
		for (let t of this.chunk) e += t.value.length;
		return e;
	}
	chunkEnd(e) {
		return this.chunkPos[e] + this.chunk[e].length;
	}
	update(t) {
		let { add: n = [], sort: r = !1, filterFrom: i = 0, filterTo: a = this.length } = t, o = t.filter;
		if (n.length == 0 && !o) return this;
		if (r && (n = n.slice().sort(xi)), this.isEmpty) return n.length ? e.of(n) : this;
		let s = new ea(this, null, -1).goto(0), c = 0, l = [], u = new Ti();
		for (; s.value || c < n.length;) if (c < n.length && (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0) {
			let e = n[c++];
			u.addInner(e.from, e.to, e.value, !1) || l.push(e);
		} else s.rangeIndex == 1 && s.chunkIndex < this.chunk.length && (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) && (!o || i > this.chunkEnd(s.chunkIndex) || a < this.chunkPos[s.chunkIndex]) && u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex]) ? s.nextChunk() : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) && (u.addInner(s.from, s.to, s.value, !1) || l.push(bi.create(s.from, s.to, s.value))), s.next());
		return u.finishInner(this.nextLayer.isEmpty && !l.length ? e.empty : this.nextLayer.update({
			add: l,
			filter: o,
			filterFrom: i,
			filterTo: a
		}));
	}
	map(t) {
		if (t.empty || this.isEmpty) return this;
		let n = [], r = [], i = -1, a, o = (e, t, n) => {
			(a ||= new Ti()).addRange(e, t, n, !1);
		};
		for (let e = 0; e < this.chunk.length; e++) {
			let a = this.chunkPos[e], s = this.chunk[e], c = t.touchesRange(a, a + s.length);
			if (c === !1) i = Math.max(i, s.maxPoint), n.push(s), r.push(t.mapPos(a));
			else if (c === !0) {
				let [e, c] = n.length ? [Ci(r) + Ci(n).length, Ci(Ci(n).value).endSide] : [-1, -1], { mapped: l, pos: u } = s.map(a, t, e, c, o);
				l && (i = Math.max(i, l.maxPoint), n.push(l), r.push(u));
			}
		}
		let s = this.nextLayer.map(t);
		return a && (s = a.finishInner(s)), n.length == 0 ? s : new e(r, n, s || e.empty, i);
	}
	between(e, t, n) {
		if (!this.isEmpty) {
			for (let r = 0; r < this.chunk.length; r++) {
				let i = this.chunkPos[r], a = this.chunk[r];
				if (t >= i && e <= i + a.length && a.between(i, e - i, t - i, n) === !1) return;
			}
			this.nextLayer.between(e, t, n);
		}
	}
	iter(e = 0) {
		return ta.from([this]).goto(e);
	}
	get isEmpty() {
		return this.nextLayer == this;
	}
	static iter(e, t = 0) {
		return ta.from(e).goto(t);
	}
	static compare(e, t, n, r, i = -1) {
		let a = e.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), o = t.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i), s = Ei(a, o, n), c = new ra(a, s, i), l = new ra(o, s, i);
		n.iterGaps((e, t, n) => ia(c, e, l, t, n, r)), n.empty && n.length == 0 && ia(c, 0, l, 0, 0, r);
	}
	static eq(e, t, n = 0, r) {
		r ??= 1e9 - 1;
		let i = e.filter((e) => !e.isEmpty && t.indexOf(e) < 0), a = t.filter((t) => !t.isEmpty && e.indexOf(t) < 0);
		if (i.length != a.length) return !1;
		if (!i.length) return !0;
		let o = Ei(i, a), s = new ra(i, o, 0).goto(n), c = new ra(a, o, 0).goto(n);
		for (;;) {
			if (s.to != c.to || !aa(s.active, c.active) || s.point && (!c.point || !yi(s.point, c.point))) return !1;
			if (s.to > r) return !0;
			s.next(), c.next();
		}
	}
	static spans(e, t, n, r, i = -1) {
		let a = new ra(e, null, i).goto(t), o = t, s = a.openStart;
		for (;;) {
			let e = Math.min(a.to, n);
			if (a.point) {
				let n = a.activeForPoint(a.to), i = a.pointFrom < t ? n.length + 1 : a.point.startSide < 0 ? n.length : Math.min(n.length, s);
				r.point(o, e, a.point, n, i, a.pointRank), s = Math.min(a.openEnd(e), n.length);
			} else e > o && (r.span(o, e, a.active, s), s = a.openEnd(e));
			if (a.to > n) return s + (a.point && a.to > n ? 1 : 0);
			o = a.to, a.next();
		}
	}
	static of(e, t = !1) {
		let n = new Ti();
		for (let r of e instanceof bi ? [e] : t ? wi(e) : e) n.add(r.from, r.to, r.value);
		return n.finish();
	}
	static join(t) {
		if (!t.length) return e.empty;
		let n = Ci(t);
		for (let r = t.length - 2; r >= 0; r--) for (let i = t[r]; i != e.empty; i = i.nextLayer) n = new e(i.chunkPos, i.chunk, n, Math.max(i.maxPoint, n.maxPoint));
		return n;
	}
};
function Ci(e) {
	return e[e.length - 1];
}
function wi(e) {
	if (e.length > 1) for (let t = e[0], n = 1; n < e.length; n++) {
		let r = e[n];
		if (xi(t, r) > 0) return e.slice().sort(xi);
		t = r;
	}
	return e;
}
P.empty = /*@__PURE__*/ new P([], [], null, -1), P.empty.nextLayer = P.empty;
var Ti = class e {
	finishChunk(e) {
		this.chunks.push(new Si(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, e && (this.from = [], this.to = [], this.value = []);
	}
	constructor() {
		this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null;
	}
	add(e, t, n) {
		this.addRange(e, t, n, !0);
	}
	addRange(t, n, r, i) {
		this.addInner(t, n, r, i) || (this.nextLayer ||= new e()).addRange(t, n, r, i);
	}
	addInner(e, t, n, r) {
		let i = e - this.lastTo || n.startSide - this.last.endSide;
		if (r && i <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0) throw Error("Ranges must be added sorted by `from` position and `startSide`");
		return i < 0 ? !1 : (this.from.length == 250 && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = e), this.from.push(e - this.chunkStart), this.to.push(t - this.chunkStart), this.last = n, this.lastFrom = e, this.lastTo = t, this.value.push(n), n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)), !0);
	}
	addChunk(e, t) {
		if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0) return !1;
		this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e);
		let n = t.value.length - 1;
		return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, !0;
	}
	finish() {
		return this.finishInner(P.empty);
	}
	finishInner(e) {
		if (this.from.length && this.finishChunk(!1), this.chunks.length == 0) return e;
		let t = P.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint);
		return this.from = null, t;
	}
};
function Ei(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let t of e) for (let e = 0; e < t.chunk.length; e++) t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e]);
	let i = /* @__PURE__ */ new Set();
	for (let e of t) for (let t = 0; t < e.chunk.length; t++) {
		let a = r.get(e.chunk[t]);
		a != null && (n ? n.mapPos(a) : a) == e.chunkPos[t] && !n?.touchesRange(a, a + e.chunk[t].length) && i.add(e.chunk[t]);
	}
	return i;
}
var ea = class {
	constructor(e, t, n, r = 0) {
		this.layer = e, this.skip = t, this.minPoint = n, this.rank = r;
	}
	get startSide() {
		return this.value ? this.value.startSide : 0;
	}
	get endSide() {
		return this.value ? this.value.endSide : 0;
	}
	goto(e, t = -1e9) {
		return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, !1), this;
	}
	gotoInner(e, t, n) {
		for (; this.chunkIndex < this.layer.chunk.length;) {
			let t = this.layer.chunk[this.chunkIndex];
			if (!(this.skip && this.skip.has(t) || this.layer.chunkEnd(this.chunkIndex) < e || t.maxPoint < this.minPoint)) break;
			this.chunkIndex++, n = !1;
		}
		if (this.chunkIndex < this.layer.chunk.length) {
			let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, !0);
			(!n || this.rangeIndex < r) && this.setRangeIndex(r);
		}
		this.next();
	}
	forward(e, t) {
		(this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0);
	}
	next() {
		for (;;) if (this.chunkIndex == this.layer.chunk.length) {
			this.from = this.to = 1e9, this.value = null;
			break;
		} else {
			let e = this.layer.chunkPos[this.chunkIndex], t = this.layer.chunk[this.chunkIndex], n = e + t.from[this.rangeIndex];
			if (this.from = n, this.to = e + t.to[this.rangeIndex], this.value = t.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break;
		}
	}
	setRangeIndex(e) {
		if (e == this.layer.chunk[this.chunkIndex].value.length) {
			if (this.chunkIndex++, this.skip) for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
			this.rangeIndex = 0;
		} else this.rangeIndex = e;
	}
	nextChunk() {
		this.chunkIndex++, this.rangeIndex = 0, this.next();
	}
	compare(e) {
		return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide;
	}
}, ta = class e {
	constructor(e) {
		this.heap = e;
	}
	static from(t, n = null, r = -1) {
		let i = [];
		for (let e = 0; e < t.length; e++) for (let a = t[e]; !a.isEmpty; a = a.nextLayer) a.maxPoint >= r && i.push(new ea(a, n, r, e));
		return i.length == 1 ? i[0] : new e(i);
	}
	get startSide() {
		return this.value ? this.value.startSide : 0;
	}
	goto(e, t = -1e9) {
		for (let n of this.heap) n.goto(e, t);
		for (let e = this.heap.length >> 1; e >= 0; e--) na(this.heap, e);
		return this.next(), this;
	}
	forward(e, t) {
		for (let n of this.heap) n.forward(e, t);
		for (let e = this.heap.length >> 1; e >= 0; e--) na(this.heap, e);
		(this.to - e || this.value.endSide - t) < 0 && this.next();
	}
	next() {
		if (this.heap.length == 0) this.from = this.to = 1e9, this.value = null, this.rank = -1;
		else {
			let e = this.heap[0];
			this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), na(this.heap, 0);
		}
	}
};
function na(e, t) {
	for (let n = e[t];;) {
		let r = (t << 1) + 1;
		if (r >= e.length) break;
		let i = e[r];
		if (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && (i = e[r + 1], r++), n.compare(i) < 0) break;
		e[r] = n, e[t] = i, t = r;
	}
}
var ra = class {
	constructor(e, t, n) {
		this.minPoint = n, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = ta.from(e, t, n);
	}
	goto(e, t = -1e9) {
		return this.cursor.goto(e, t), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = e, this.endSide = t, this.openStart = -1, this.next(), this;
	}
	forward(e, t) {
		for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0;) this.removeActive(this.minActive);
		this.cursor.forward(e, t);
	}
	removeActive(e) {
		oa(this.active, e), oa(this.activeTo, e), oa(this.activeRank, e), this.minActive = ca(this.active, this.activeTo);
	}
	addActive(e) {
		let t = 0, { value: n, to: r, rank: i } = this.cursor;
		for (; t < this.activeRank.length && (i - this.activeRank[t] || r - this.activeTo[t]) > 0;) t++;
		sa(this.active, t, n), sa(this.activeTo, t, r), sa(this.activeRank, t, i), e && sa(e, t, this.cursor.from), this.minActive = ca(this.active, this.activeTo);
	}
	next() {
		let e = this.to, t = this.point;
		this.point = null;
		let n = this.openStart < 0 ? [] : null;
		for (;;) {
			let r = this.minActive;
			if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
				if (this.activeTo[r] > e) {
					this.to = this.activeTo[r], this.endSide = this.active[r].endSide;
					break;
				}
				this.removeActive(r), n && oa(n, r);
			} else if (!this.cursor.value) {
				this.to = this.endSide = 1e9;
				break;
			} else if (this.cursor.from > e) {
				this.to = this.cursor.from, this.endSide = this.cursor.startSide;
				break;
			} else {
				let e = this.cursor.value;
				if (!e.point) this.addActive(n), this.cursor.next();
				else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to) this.cursor.next();
				else {
					this.point = e, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = e.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
					break;
				}
			}
		}
		if (n) {
			this.openStart = 0;
			for (let t = n.length - 1; t >= 0 && n[t] < e; t--) this.openStart++;
		}
	}
	activeForPoint(e) {
		if (!this.active.length) return this.active;
		let t = [];
		for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--) (this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n]);
		return t.reverse();
	}
	openEnd(e) {
		let t = 0;
		for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--) t++;
		return t;
	}
};
function ia(e, t, n, r, i, a) {
	e.goto(t), n.goto(r);
	let o = r + i, s = r, c = r - t, l = !!a.boundChange;
	for (let t = !1;;) {
		let r = e.to + c - n.to, i = r || e.endSide - n.endSide, u = i < 0 ? e.to + c : n.to, d = Math.min(u, o);
		if (e.point || n.point ? (e.point && n.point && yi(e.point, n.point) && aa(e.activeForPoint(e.to), n.activeForPoint(n.to)) || a.comparePoint(s, d, e.point, n.point), t = !1) : (t &&= (a.boundChange(s), !1), d > s && !aa(e.active, n.active) && a.compareRange(s, d, e.active, n.active), l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)), u > o) break;
		s = u, i <= 0 && e.next(), i >= 0 && n.next();
	}
}
function aa(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] != t[n] && !yi(e[n], t[n])) return !1;
	return !0;
}
function oa(e, t) {
	for (let n = t, r = e.length - 1; n < r; n++) e[n] = e[n + 1];
	e.pop();
}
function sa(e, t, n) {
	for (let n = e.length - 1; n >= t; n--) e[n + 1] = e[n];
	e[t] = n;
}
function ca(e, t) {
	let n = -1, r = 1e9;
	for (let i = 0; i < t.length; i++) (t[i] - r || e[i].endSide - e[n].endSide) < 0 && (n = i, r = t[i]);
	return n;
}
function la(e, t, n = e.length) {
	let r = 0;
	for (let i = 0; i < n && i < e.length;) e.charCodeAt(i) == 9 ? (r += t - r % t, i++) : (r++, i = gn(e, i));
	return r;
}
// node_modules/style-mod/src/style-mod.js
var ua = "ͼ", da = typeof Symbol > "u" ? "__ͼ" : Symbol.for(ua), fa = typeof Symbol > "u" ? "__styleSet" + Math.floor(Math.random() * 1e8) : Symbol("styleSet"), pa = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {}, ma = class {
	constructor(e, t) {
		this.rules = [];
		let { finish: n } = t || {};
		function r(e, t, i, a) {
			let o = [], s = /^@(\w+)\b/.exec(e[0]), c = s && s[1] == "keyframes";
			if (s && t == null) return i.push(e[0] + ";");
			for (let n in t) {
				let a = t[n];
				if (/&/.test(n)) r(n.split(/,\s*/).map((t) => e.map((e) => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), a, i);
				else if (a && typeof a == "object") {
					if (!s) throw RangeError("The value of a property (" + n + ") should be a primitive value.");
					r(ha(n), a, o, c);
				} else a != null && (/^--/.test(n) || (n = n.replace(/_.*/, "").replace(/[A-Z]/g, (e) => "-" + e.toLowerCase())), o.push(n + ": " + a + ";"));
			}
			(o.length || c) && i.push((n && !s && !a ? e.map(n) : e).join(", ") + " {" + o.join(" ") + "}");
		}
		for (let t in e) r(ha(t), e[t], this.rules);
	}
	getRules() {
		return this.rules.join("\n");
	}
	static newName() {
		let e = pa[da] || 1;
		return pa[da] = e + 1, ua + e.toString(36);
	}
	static mount(e, t, n) {
		let r = e[fa], i = n && n.nonce;
		r ? i && r.setNonce(i) : r = new _a(e, i), r.mount(Array.isArray(t) ? t : [t], e);
	}
};
function ha(e) {
	if (/^@/.test(e)) return [e];
	let t = [], n = 0, r = null, i = 0, a = 0;
	for (let o = 0; o < e.length; o++) {
		let s = e[o];
		s == "\\" ? o++ : s == "\"" || s == "'" ? s == r ? r = !1 : r ||= s : (s == "[" || s == "(") && !r ? n++ : (s == "]" || s == ")") && !r ? n-- : s == "," && !n && !r && (t.push(e.slice(a, i)), a = o + 1), /\S/.test(s) ? i = o + 1 : o == a && a++;
	}
	return t.push(e.slice(a, i)), t;
}
for (var ga = /* @__PURE__ */ new Map(), _a = class {
	constructor(e, t) {
		let n = e.ownerDocument || e, r = n.defaultView;
		if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
			let t = ga.get(n);
			if (t) return e[fa] = t;
			this.sheet = new r.CSSStyleSheet(), ga.set(n, this);
		} else this.styleTag = n.createElement("style"), t && this.styleTag.setAttribute("nonce", t);
		this.modules = [], e[fa] = this;
	}
	mount(e, t) {
		let n = this.sheet, r = 0, i = 0, a = !1;
		for (let t = 0; t < e.length; t++) {
			let o = e[t], s = this.modules.indexOf(o);
			if (s < i && s > -1 && (this.modules.splice(s, 1), a = !0, i--, s = -1), s == -1) {
				if (this.modules.splice(i++, 0, o), a = !0, n) for (let e = 0; e < o.rules.length; e++) n.insertRule(o.rules[e], r++);
			} else {
				for (; i < s;) r += this.modules[i++].rules.length;
				r += o.rules.length, i++;
			}
		}
		if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
		else {
			if (a) {
				let e = "";
				for (let t = 0; t < this.modules.length; t++) e += this.modules[t].getRules() + "\n";
				this.styleTag.textContent = e;
			}
			let e = t.head || t;
			this.styleTag.parentNode != e && e.insertBefore(this.styleTag, e.firstChild);
		}
	}
	setNonce(e) {
		this.styleTag && this.styleTag.getAttribute("nonce") != e && this.styleTag.setAttribute("nonce", e);
	}
}, 
// node_modules/w3c-keyname/index.js
va = {
	8: "Backspace",
	9: "Tab",
	10: "Enter",
	12: "NumLock",
	13: "Enter",
	16: "Shift",
	17: "Control",
	18: "Alt",
	20: "CapsLock",
	27: "Escape",
	32: " ",
	33: "PageUp",
	34: "PageDown",
	35: "End",
	36: "Home",
	37: "ArrowLeft",
	38: "ArrowUp",
	39: "ArrowRight",
	40: "ArrowDown",
	44: "PrintScreen",
	45: "Insert",
	46: "Delete",
	59: ";",
	61: "=",
	91: "Meta",
	92: "Meta",
	106: "*",
	107: "+",
	108: ",",
	109: "-",
	110: ".",
	111: "/",
	144: "NumLock",
	145: "ScrollLock",
	160: "Shift",
	161: "Shift",
	162: "Control",
	163: "Control",
	164: "Alt",
	165: "Alt",
	173: "-",
	186: ";",
	187: "=",
	188: ",",
	189: "-",
	190: ".",
	191: "/",
	192: "`",
	219: "[",
	220: "\\",
	221: "]",
	222: "'"
}, ya = {
	48: ")",
	49: "!",
	50: "@",
	51: "#",
	52: "$",
	53: "%",
	54: "^",
	55: "&",
	56: "*",
	57: "(",
	59: ":",
	61: "+",
	173: "_",
	186: ":",
	187: "+",
	188: "<",
	189: "_",
	190: ">",
	191: "?",
	192: "~",
	219: "{",
	220: "|",
	221: "}",
	222: "\""
}, ba = typeof navigator < "u" && /Mac/.test(navigator.platform), xa = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Sa = 0; Sa < 10; Sa++) va[48 + Sa] = va[96 + Sa] = String(Sa);
for (var Sa = 1; Sa <= 24; Sa++) va[Sa + 111] = "F" + Sa;
for (var Sa = 65; Sa <= 90; Sa++) va[Sa] = String.fromCharCode(Sa + 32), ya[Sa] = String.fromCharCode(Sa);
for (var Ca in va) ya.hasOwnProperty(Ca) || (ya[Ca] = va[Ca]);
// node_modules/crelt/index.js
function wa() {
	var e = arguments[0];
	typeof e == "string" && (e = document.createElement(e));
	var t = 1, n = arguments[1];
	if (n && typeof n == "object" && n.nodeType == null && !Array.isArray(n)) {
		for (var r in n) if (Object.prototype.hasOwnProperty.call(n, r)) {
			var i = n[r];
			typeof i == "string" ? e.setAttribute(r, i) : i != null && (e[r] = i);
		}
		t++;
	}
	for (; t < arguments.length; t++) Ta(e, arguments[t]);
	return e;
}
function Ta(e, t) {
	if (typeof t == "string") e.appendChild(document.createTextNode(t));
	else if (t != null) {
		if (t.nodeType != null) e.appendChild(t);
		else if (Array.isArray(t)) for (var n = 0; n < t.length; n++) Ta(e, t[n]);
		else throw RangeError("Unsupported child node: " + t);
	}
}
// node_modules/@codemirror/view/dist/index.js
var Ea = typeof navigator < "u" ? navigator : {
	userAgent: "",
	vendor: "",
	platform: ""
}, eo = typeof document < "u" ? document : { documentElement: { style: {} } }, to = /*@__PURE__*/ /Edge\/(\d+)/.exec(Ea.userAgent), no = /*@__PURE__*/ /MSIE \d/.test(Ea.userAgent), ro = /*@__PURE__*/ /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Ea.userAgent), io = !!(no || ro || to), ao = !io && /*@__PURE__*/ /gecko\/(\d+)/i.test(Ea.userAgent), oo = !io && /*@__PURE__*/ /Chrome\/(\d+)/.exec(Ea.userAgent), so = "webkitFontSmoothing" in eo.documentElement.style, co = !io && /*@__PURE__*/ /Apple Computer/.test(Ea.vendor), lo = co && (/*@__PURE__*/ /Mobile\/\w+/.test(Ea.userAgent) || Ea.maxTouchPoints > 2), F = {
	mac: lo || /*@__PURE__*/ /Mac/.test(Ea.platform),
	windows: /*@__PURE__*/ /Win/.test(Ea.platform),
	linux: /*@__PURE__*/ /Linux|X11/.test(Ea.platform),
	ie: io,
	ie_version: no ? eo.documentMode || 6 : ro ? +ro[1] : to ? +to[1] : 0,
	gecko: ao,
	gecko_version: ao ? +(/*@__PURE__*/ /Firefox\/(\d+)/.exec(Ea.userAgent) || [0, 0])[1] : 0,
	chrome: !!oo,
	chrome_version: oo ? +oo[1] : 0,
	ios: lo,
	android: /*@__PURE__*/ /Android\b/.test(Ea.userAgent),
	webkit: so,
	webkit_version: so ? +(/*@__PURE__*/ /\bAppleWebKit\/(\d+)/.exec(Ea.userAgent) || [0, 0])[1] : 0,
	safari: co,
	safari_version: co ? +(/*@__PURE__*/ /\bVersion\/(\d+(\.\d+)?)/.exec(Ea.userAgent) || [0, 0])[1] : 0,
	tabSize: eo.documentElement.style.tabSize == null ? "-moz-tab-size" : "tab-size"
};
function uo(e, t) {
	for (let n in e) n == "class" && t.class ? t.class += " " + e.class : n == "style" && t.style ? t.style += ";" + e.style : t[n] = e[n];
	return t;
}
var fo = /*@__PURE__*/ Object.create(null);
function po(e, t, n) {
	if (e == t) return !0;
	e ||= fo, t ||= fo;
	let r = Object.keys(e), i = Object.keys(t);
	if (+r.length != +i.length) return !1;
	for (let a of r) if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a])) return !1;
	return !0;
}
function mo(e, t, n) {
	let r = !1;
	if (t) for (let i in t) n && i in n || (r = !0, i == "style" ? e.style.cssText = "" : e.removeAttribute(i));
	if (n) for (let i in n) t && t[i] == n[i] || (r = !0, i == "style" ? e.style.cssText = n[i] : e.setAttribute(i, n[i]));
	return r;
}
function ho(e) {
	let t = Object.create(null);
	for (let n = 0; n < e.attributes.length; n++) {
		let r = e.attributes[n];
		t[r.name] = r.value;
	}
	return t;
}
var go = class {
	eq(e) {
		return !1;
	}
	updateDOM(e, t, n) {
		return !1;
	}
	compare(e) {
		return this == e || this.constructor == e.constructor && this.eq(e);
	}
	get estimatedHeight() {
		return -1;
	}
	get lineBreaks() {
		return 0;
	}
	ignoreEvent(e) {
		return !0;
	}
	coordsAt(e, t, n) {
		return null;
	}
	get isHidden() {
		return !1;
	}
	get editable() {
		return !1;
	}
	destroy(e) {}
}, _o = /*@__PURE__*/ (function(e) {
	return e[e.Text = 0] = "Text", e[e.WidgetBefore = 1] = "WidgetBefore", e[e.WidgetAfter = 2] = "WidgetAfter", e[e.WidgetRange = 3] = "WidgetRange", e;
})(_o ||= {}), I = class extends vi {
	constructor(e, t, n, r) {
		super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r;
	}
	get heightRelevant() {
		return !1;
	}
	static mark(e) {
		return new vo(e);
	}
	static widget(e) {
		let t = Math.max(-1e4, Math.min(1e4, e.side || 0)), n = !!e.block;
		return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new bo(e, t, t, n, e.widget || null, !1);
	}
	static replace(e) {
		let t = !!e.block, n, r;
		if (e.isBlockGap) n = -5e8, r = 4e8;
		else {
			let { start: i, end: a } = xo(e, t);
			n = (i ? t ? -3e8 : -1 : 5e8) - 1, r = (a ? t ? 2e8 : 1 : -6e8) + 1;
		}
		return new bo(e, n, r, t, e.widget || null, !0);
	}
	static line(e) {
		return new yo(e);
	}
	static set(e, t = !1) {
		return P.of(e, t);
	}
	hasHeight() {
		return this.widget ? this.widget.estimatedHeight > -1 : !1;
	}
};
I.none = P.empty;
var vo = class e extends I {
	constructor(e) {
		let { start: t, end: n } = xo(e);
		super(t ? -1 : 5e8, n ? 1 : -6e8, null, e), this.tagName = e.tagName || "span", this.attrs = e.class && e.attributes ? uo(e.attributes, { class: e.class }) : e.class ? { class: e.class } : e.attributes || fo;
	}
	eq(t) {
		return this == t || t instanceof e && this.tagName == t.tagName && po(this.attrs, t.attrs);
	}
	range(e, t = e) {
		if (e >= t) throw RangeError("Mark decorations may not be empty");
		return super.range(e, t);
	}
};
vo.prototype.point = !1;
var yo = class e extends I {
	constructor(e) {
		super(-2e8, -2e8, null, e);
	}
	eq(t) {
		return t instanceof e && this.spec.class == t.spec.class && po(this.spec.attributes, t.spec.attributes);
	}
	range(e, t = e) {
		if (t != e) throw RangeError("Line decoration ranges must be zero-length");
		return super.range(e, t);
	}
};
yo.prototype.mapMode = xn.TrackBefore, yo.prototype.point = !0;
var bo = class e extends I {
	constructor(e, t, n, r, i, a) {
		super(t, n, i, e), this.block = r, this.isReplace = a, this.mapMode = r ? t <= 0 ? xn.TrackBefore : xn.TrackAfter : xn.TrackDel;
	}
	get type() {
		return this.startSide == this.endSide ? this.startSide <= 0 ? _o.WidgetBefore : _o.WidgetAfter : _o.WidgetRange;
	}
	get heightRelevant() {
		return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0);
	}
	eq(t) {
		return t instanceof e && function(e, t) {
			return e == t || !!(e && t && e.compare(t));
		}(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide;
	}
	range(e, t = e) {
		if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0)) throw RangeError("Invalid range for replacement decoration");
		if (!this.isReplace && t != e) throw RangeError("Widget decorations can only have zero-length ranges");
		return super.range(e, t);
	}
};
bo.prototype.point = !0;
function xo(e, t = !1) {
	let { inclusiveStart: n, inclusiveEnd: r } = e;
	return n ??= e.inclusive, r ??= e.inclusive, {
		start: n ?? t,
		end: r ?? t
	};
}
function So(e, t, n, r = 0) {
	let i = n.length - 1;
	i >= 0 && n[i] + r >= e ? n[i] = Math.max(n[i], t) : n.push(e, t);
}
var Co = class e extends vi {
	constructor(e, t, n) {
		super(), this.tagName = e, this.attributes = t, this.rank = n;
	}
	eq(t) {
		return t == this || t instanceof e && this.tagName == t.tagName && po(this.attributes, t.attributes);
	}
	static create(t) {
		return new e(t.tagName, t.attributes || fo, t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100)));
	}
	static set(e, t = !1) {
		return P.of(e, t);
	}
};
Co.prototype.startSide = Co.prototype.endSide = -1;
var wo = (e) => e.nodeType == 1, To = (e) => e.nodeType == 3;
function Eo(e) {
	return (e.nodeType == 11 ? e.getSelection ? e : e.ownerDocument : e).getSelection();
}
function es(e, t) {
	return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1;
}
function ts(e, t) {
	if (!t.anchorNode) return !1;
	try {
		return es(e, t.anchorNode);
	} catch {
		return !1;
	}
}
function ns(e) {
	return To(e) ? ys(e, 0, e.nodeValue.length).getClientRects() : wo(e) ? e.getClientRects() : [];
}
function rs(e, t, n, r) {
	return n ? os(e, t, n, r, -1) || os(e, t, n, r, 1) : !1;
}
function is(e) {
	for (var t = 0;; t++) if (!(e = e.previousSibling)) return t;
}
function as(e) {
	return wo(e) && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName);
}
function os(e, t, n, r, i) {
	for (;;) {
		if (e == n && t == r) return !0;
		if (t == (i < 0 ? 0 : ss(e))) {
			if (e.nodeName == "DIV") return !1;
			let n = e.parentNode;
			if (!n || !wo(n)) return !1;
			t = is(e) + (i < 0 ? 0 : 1), e = n;
		} else if (wo(e)) {
			if (e = e.childNodes[t + (i < 0 ? -1 : 0)], wo(e) && (e.nodeName == "IMG" || e.nodeName == "BR" || e.contentEditable == "false")) return !1;
			t = i < 0 ? ss(e) : 0;
		} else return !1;
	}
}
function ss(e) {
	return To(e) ? e.nodeValue.length : e.childNodes.length;
}
function cs(e, t) {
	let { left: n, right: r } = e;
	if (n == r) return e;
	let i = t ? n : r;
	return {
		left: i,
		right: i,
		top: e.top,
		bottom: e.bottom
	};
}
function ls(e, t) {
	let { left: n, right: r, top: i, bottom: a } = e;
	for (let e of t) e.left != null && (n = Math.max(n, e.left)), e.right != null && (r = Math.min(r, e.right)), e.top != null && (i = Math.max(i, e.top)), e.bottom != null && (a = Math.min(a, e.bottom));
	return {
		left: n,
		right: r,
		top: i,
		bottom: a
	};
}
function us(e) {
	let t = e.visualViewport;
	return t ? {
		left: 0,
		right: t.width,
		top: 0,
		bottom: t.height
	} : {
		left: 0,
		right: e.innerWidth,
		top: 0,
		bottom: e.innerHeight
	};
}
function ds(e, t) {
	let n = t.width / e.offsetWidth, r = t.height / e.offsetHeight;
	return (n > .995 && n < 1.005 || !isFinite(n) || Math.abs(t.width - e.offsetWidth) < 1) && (n = 1), (r > .995 && r < 1.005 || !isFinite(r) || Math.abs(t.height - e.offsetHeight) < 1) && (r = 1), {
		scaleX: n,
		scaleY: r
	};
}
function fs(e, t = !0) {
	let n = e.ownerDocument, r = null, i = null;
	for (let a = e.parentNode; a && !(a == n.body || (!t || r) && i);) if (wo(a)) !i && a.scrollHeight > a.clientHeight && /scroll|auto/.test(getComputedStyle(a).overflowY) && (i = a), t && !r && a.scrollWidth > a.clientWidth && /scroll|auto/.test(getComputedStyle(a).overflowX) && (r = a), a = a.assignedSlot || a.parentNode;
	else if (a.nodeType == 11) a = a.host;
	else break;
	return {
		x: r,
		y: i
	};
}
var ps = class {
	constructor() {
		this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0;
	}
	eq(e) {
		return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset;
	}
	setRange(e) {
		let { anchorNode: t, focusNode: n } = e;
		this.set(t, Math.min(e.anchorOffset, t ? ss(t) : 0), n, Math.min(e.focusOffset, n ? ss(n) : 0));
	}
	set(e, t, n, r) {
		this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r;
	}
};
function ms(e) {
	let t = [];
	for (let n = e; n; n = n.nodeType == 11 ? n.host : n.parentNode) wo(n) && t.push({
		node: n,
		left: n.scrollLeft,
		top: n.scrollTop
	});
	return t;
}
function hs(e, t = !0) {
	for (let { node: n, left: r, top: i } of e) t && n.scrollTop != i && (n.scrollTop = i), n.scrollLeft != r && (n.scrollLeft = r);
}
var gs = null;
F.safari && F.safari_version >= 26 && (gs = !1);
function _s(e) {
	if (e.setActive) return e.setActive();
	if (gs) return e.focus(gs);
	let t = ms(e);
	e.focus(gs == null ? { get preventScroll() {
		return gs = { preventScroll: !0 }, !0;
	} } : void 0), gs || (gs = !1, hs(t));
}
var vs;
function ys(e, t, n = t) {
	let r = vs ||= document.createRange();
	return r.setEnd(e, n), r.setStart(e, t), r;
}
function bs(e, t, n, r) {
	let i = {
		key: t,
		code: t,
		keyCode: n,
		which: n,
		cancelable: !0
	};
	r && ({altKey: i.altKey, ctrlKey: i.ctrlKey, shiftKey: i.shiftKey, metaKey: i.metaKey} = r);
	let a = new KeyboardEvent("keydown", i);
	a.synthetic = !0, e.dispatchEvent(a);
	let o = new KeyboardEvent("keyup", i);
	return o.synthetic = !0, e.dispatchEvent(o), a.defaultPrevented || o.defaultPrevented;
}
function xs(e) {
	return e instanceof Window ? e.pageYOffset > Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4) : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4);
}
function Ss(e, t) {
	for (let n = e, r = t;;) if (To(n) && r > 0) return {
		node: n,
		offset: r
	};
	else if (wo(n) && r > 0) {
		if (n.contentEditable == "false") return null;
		n = n.childNodes[r - 1], r = ss(n);
	} else if (n.parentNode && !as(n)) r = is(n), n = n.parentNode;
	else return null;
}
function Cs(e, t) {
	for (let n = e, r = t;;) if (To(n) && r < n.nodeValue.length) return {
		node: n,
		offset: r
	};
	else if (wo(n) && r < n.childNodes.length) {
		if (n.contentEditable == "false") return null;
		n = n.childNodes[r], r = 0;
	} else if (n.parentNode && !as(n)) r = is(n) + 1, n = n.parentNode;
	else return null;
}
var ws = class e {
	constructor(e, t, n = !0) {
		this.node = e, this.offset = t, this.precise = n;
	}
	static before(t, n) {
		return new e(t.parentNode, is(t), n);
	}
	static after(t, n) {
		return new e(t.parentNode, is(t) + 1, n);
	}
}, L = /*@__PURE__*/ (function(e) {
	return e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL", e;
})(L ||= {}), Ts = L.LTR, Es = L.RTL;
function ec(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t.push(1 << e[n]);
	return t;
}
var tc = /*@__PURE__*/ ec("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"), nc = /*@__PURE__*/ ec("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"), rc = /*@__PURE__*/ Object.create(null), ic = [];
for (let e of [
	"()",
	"[]",
	"{}"
]) {
	let t = /*@__PURE__*/ e.charCodeAt(0), n = /*@__PURE__*/ e.charCodeAt(1);
	rc[t] = n, rc[n] = -t;
}
function ac(e) {
	return e <= 247 ? tc[e] : 1424 <= e && e <= 1524 ? 2 : 1536 <= e && e <= 1785 ? nc[e - 1536] : 1774 <= e && e <= 2220 ? 4 : 8192 <= e && e <= 8204 ? 256 : 64336 <= e && e <= 65023 ? 4 : 1;
}
var oc = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/, sc = class {
	get dir() {
		return this.level % 2 ? Es : Ts;
	}
	constructor(e, t, n) {
		this.from = e, this.to = t, this.level = n;
	}
	side(e, t) {
		return this.dir == t == e ? this.to : this.from;
	}
	forward(e, t) {
		return e == (this.dir == t);
	}
	static find(e, t, n, r) {
		let i = -1;
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			if (o.from <= t && o.to >= t) {
				if (o.level == n) return a;
				(i < 0 || (r == 0 ? e[i].level > o.level : r < 0 ? o.from < t : o.to > t)) && (i = a);
			}
		}
		if (i < 0) throw RangeError("Index out of range");
		return i;
	}
};
function cc(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n];
		if (r.from != i.from || r.to != i.to || r.direction != i.direction || !cc(r.inner, i.inner)) return !1;
	}
	return !0;
}
var R = [];
function lc(e, t, n, r, i, a, o) {
	let s = r % 2 ? 2 : 1;
	if (r % 2 == i % 2) for (let c = t, l = 0; c < n;) {
		let t = !0, u = !1;
		if (l == a.length || c < a[l].from) {
			let e = R[c];
			e != s && (t = !1, u = e == 16);
		}
		let d = !t && s == 1 ? [] : null, f = t ? r : r + 1, p = c;
		e: for (;;) if (l < a.length && p == a[l].from) {
			if (u) break;
			let m = a[l];
			if (!t) for (let e = m.to, t = l + 1;;) {
				if (e == n) break e;
				if (t < a.length && a[t].from == e) e = a[t++].to;
				else if (R[e] == s) break e;
				else break;
			}
			l++, d ? d.push(m) : (m.from > c && o.push(new sc(c, m.from, f)), uc(e, m.direction == Ts == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.to), p = m.to;
		} else if (p == n || (t ? R[p] != s : R[p] == s)) break;
		else p++;
		d ? lc(e, c, p, r + 1, i, d, o) : c < p && o.push(new sc(c, p, f)), c = p;
	}
	else for (let c = n, l = a.length; c > t;) {
		let n = !0, u = !1;
		if (!l || c > a[l - 1].to) {
			let e = R[c - 1];
			e != s && (n = !1, u = e == 16);
		}
		let d = !n && s == 1 ? [] : null, f = n ? r : r + 1, p = c;
		e: for (;;) if (l && p == a[l - 1].to) {
			if (u) break;
			let m = a[--l];
			if (!n) for (let e = m.from, n = l;;) {
				if (e == t) break e;
				if (n && a[n - 1].to == e) e = a[--n].from;
				else if (R[e - 1] == s) break e;
				else break;
			}
			d ? d.push(m) : (m.to < c && o.push(new sc(m.to, c, f)), uc(e, m.direction == Ts == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.from), p = m.from;
		} else if (p == t || (n ? R[p - 1] != s : R[p - 1] == s)) break;
		else p--;
		d ? lc(e, p, c, r + 1, i, d, o) : p < c && o.push(new sc(p, c, f)), c = p;
	}
}
function uc(e, t, n, r, i, a, o) {
	let s = t % 2 ? 2 : 1;
	(function(e, t, n, r, i) {
		for (let a = 0; a <= r.length; a++) {
			let o = a ? r[a - 1].to : t, s = a < r.length ? r[a].from : n, c = a ? 256 : i;
			for (let t = o, n = c, r = c; t < s; t++) {
				let i = ac(e.charCodeAt(t));
				i == 512 ? i = n : i == 8 && r == 4 && (i = 16), R[t] = i == 4 ? 2 : i, i & 7 && (r = i), n = i;
			}
			for (let e = o, t = c, r = c; e < s; e++) {
				let i = R[e];
				if (i == 128) e < s - 1 && t == R[e + 1] && t & 24 ? i = R[e] = t : R[e] = 256;
				else if (i == 64) {
					let i = e + 1;
					for (; i < s && R[i] == 64;) i++;
					let a = e && t == 8 || i < n && R[i] == 8 ? r == 1 ? 1 : 8 : 256;
					for (let t = e; t < i; t++) R[t] = a;
					e = i - 1;
				} else i == 8 && r == 1 && (R[e] = 1);
				t = i, i & 7 && (r = i);
			}
		}
	})(e, i, a, r, s), function(e, t, n, r, i) {
		let a = i == 1 ? 2 : 1;
		for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
			let l = o ? r[o - 1].to : t, u = o < r.length ? r[o].from : n;
			for (let t = l, n, r, o; t < u; t++) if (r = rc[n = e.charCodeAt(t)]) {
				if (r < 0) {
					for (let e = s - 3; e >= 0; e -= 3) if (ic[e + 1] == -r) {
						let n = ic[e + 2], r = n & 2 ? i : n & 4 ? n & 1 ? a : i : 0;
						r && (R[t] = R[ic[e]] = r), s = e;
						break;
					}
				} else if (ic.length == 189) break;
				else ic[s++] = t, ic[s++] = n, ic[s++] = c;
			} else if ((o = R[t]) == 2 || o == 1) {
				let e = o == i;
				c = +!e;
				for (let t = s - 3; t >= 0; t -= 3) {
					let n = ic[t + 2];
					if (n & 2) break;
					if (e) ic[t + 2] |= 2;
					else {
						if (n & 4) break;
						ic[t + 2] |= 4;
					}
				}
			}
		}
	}(e, i, a, r, s), function(e, t, n, r) {
		for (let i = 0, a = r; i <= n.length; i++) {
			let o = i ? n[i - 1].to : e, s = i < n.length ? n[i].from : t;
			for (let c = o; c < s;) {
				let o = R[c];
				if (o == 256) {
					let o = c + 1;
					for (;;) if (o == s) {
						if (i == n.length) break;
						o = n[i++].to, s = i < n.length ? n[i].from : t;
					} else if (R[o] == 256) o++;
					else break;
					let l = a == 1, u = l == ((o < t ? R[o] : r) == 1) ? l ? 1 : 2 : r;
					for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c;) t == a && (t = n[--r].from, a = r ? n[r - 1].to : e), R[--t] = u;
					c = o;
				} else a = o, c++;
			}
		}
	}(i, a, r, s), lc(e, i, a, t, n, r, o);
}
function dc(e) {
	return [new sc(0, e, 0)];
}
var fc = "";
function pc(e, t, n, r, i) {
	if (!e.length) return null;
	let a = r.head - e.from, o;
	if (r.head == e.from && r.assoc < 0) {
		if (!i) return null;
		a = t[o = 0].side(!1, n);
	} else if (r.head == e.to && r.assoc > 0) {
		if (i) return null;
		a = t[o = t.length - 1].side(!0, n);
	} else o = sc.find(t, a, r.bidiLevel ?? -1, r.assoc);
	let s = t[o], c = s.side(i, n);
	if (a == c) {
		let e = o += i ? 1 : -1;
		if (e < 0 || e >= t.length) return null;
		s = t[o = e], a = s.side(!i, n), c = s.side(i, n);
	}
	let l = gn(e.text, a, s.forward(i, n));
	(l < s.from || l > s.to) && (l = c), fc = e.text.slice(Math.min(a, l), Math.max(a, l));
	let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)];
	if (l == c) {
		if (!u) return i ? j.cursor(e.to, 1) : j.cursor(e.from, -1);
		if (u.level + +!i < s.level) return j.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level);
	}
	return j.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level);
}
function mc(e, t, n) {
	for (let r = t; r < n; r++) {
		let t = ac(e.charCodeAt(r));
		if (t == 1) return Ts;
		if (t == 2 || t == 4) return Es;
	}
}
var hc = /*@__PURE__*/ M.define(), gc = /*@__PURE__*/ M.define(), _c = /*@__PURE__*/ M.define(), vc = /*@__PURE__*/ M.define(), yc = /*@__PURE__*/ M.define(), bc = /*@__PURE__*/ M.define(), xc = /*@__PURE__*/ M.define(), Sc = /*@__PURE__*/ M.define(), Cc = /*@__PURE__*/ M.define(), wc = /*@__PURE__*/ M.define({ combine: (e) => e.some((e) => e) }), Tc = /*@__PURE__*/ M.define({ combine: (e) => e.some((e) => e) }), Ec = /*@__PURE__*/ M.define(), el = class e {
	constructor(e, t, n, r, i, a = !1) {
		this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = i, this.isSnapshot = a;
	}
	map(t) {
		return t.empty ? this : new e(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
	}
	clip(t) {
		return this.range.to <= t.doc.length ? this : new e(j.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot);
	}
}, tl = /*@__PURE__*/ N.define({ map: (e, t) => e.map(t) }), nl = /*@__PURE__*/ N.define();
function rl(e, t, n) {
	let r = e.facet(vc);
	r.length ? r[0](t) : window.onerror && window.onerror(String(t), n, void 0, void 0, t) || (n ? console.error(n + ":", t) : console.error(t));
}
var il = /*@__PURE__*/ M.define({ combine: (e) => !e.length || e[0] }), al = 0, ol = /*@__PURE__*/ M.define({ combine(e) {
	return e.filter((t, n) => {
		for (let r = 0; r < n; r++) if (e[r].plugin == t.plugin) return !1;
		return !0;
	});
} }), sl = class e {
	constructor(e, t, n, r, i) {
		this.id = e, this.create = t, this.domEventHandlers = n, this.domEventObservers = r, this.baseExtensions = i(this), this.extension = this.baseExtensions.concat(ol.of({
			plugin: this,
			arg: void 0
		}));
	}
	of(e) {
		return this.baseExtensions.concat(ol.of({
			plugin: this,
			arg: e
		}));
	}
	static define(t, n) {
		let { eventHandlers: r, eventObservers: i, provide: a, decorations: o } = n || {};
		return new e(al++, t, r, i, (e) => {
			let t = [];
			return o && t.push(dl.of((t) => {
				let n = t.plugin(e);
				return n ? o(n) : I.none;
			})), a && t.push(a(e)), t;
		});
	}
	static fromClass(t, n) {
		return e.define((e, n) => new t(e, n), n);
	}
}, cl = class {
	constructor(e) {
		this.spec = e, this.mustUpdate = null, this.value = null;
	}
	get plugin() {
		return this.spec && this.spec.plugin;
	}
	update(e) {
		if (!this.value) {
			if (this.spec) try {
				this.value = this.spec.plugin.create(e, this.spec.arg);
			} catch (t) {
				rl(e.state, t, "CodeMirror plugin crashed"), this.deactivate();
			}
		} else if (this.mustUpdate) {
			let e = this.mustUpdate;
			if (this.mustUpdate = null, this.value.update) try {
				this.value.update(e);
			} catch (t) {
				if (rl(e.state, t, "CodeMirror plugin crashed"), this.value.destroy) try {
					this.value.destroy();
				} catch {}
				this.deactivate();
			}
		}
		return this;
	}
	destroy(e) {
		if (this.value?.destroy) try {
			this.value.destroy();
		} catch (t) {
			rl(e.state, t, "CodeMirror plugin crashed");
		}
	}
	deactivate() {
		this.spec = this.value = null;
	}
}, ll = /*@__PURE__*/ M.define(), ul = /*@__PURE__*/ M.define(), dl = /*@__PURE__*/ M.define(), fl = /*@__PURE__*/ M.define(), pl = /*@__PURE__*/ M.define(), ml = /*@__PURE__*/ M.define(), hl = /*@__PURE__*/ M.define();
function gl(e, t) {
	let n = e.state.facet(hl);
	if (!n.length) return n;
	let r = n.map((t) => t instanceof Function ? t(e) : t), i = [];
	return P.spans(r, t.from, t.to, {
		point() {},
		span(e, n, r, a) {
			let o = e - t.from, s = n - t.from, c = i;
			for (let e = r.length - 1; e >= 0; e--, a--) {
				let t = r[e].spec.bidiIsolate, n;
				if (a > 0 && c.length && (n = c[c.length - 1]).to == o && n.direction == t) n.to = s, c = n.inner;
				else {
					let e = {
						from: o,
						to: s,
						direction: t,
						inner: []
					};
					c.push(e), c = e.inner;
				}
			}
		}
	}), _l(t.text, i);
}
function _l(e, t) {
	for (let n of t) {
		if (n.direction == null) {
			for (let t = n.from, r = 0; t < n.to; r++) {
				let i = r < n.inner.length ? n.inner[r] : null, a = mc(e, t, i ? i.from : n.to);
				if (a != null) {
					n.direction = a;
					break;
				}
				if (!i) break;
				t = i.to;
			}
			n.direction ??= L.LTR;
		}
		_l(e, n.inner);
	}
	return t;
}
var vl = /*@__PURE__*/ M.define(), yl = /*@__PURE__*/ M.define();
function bl(e) {
	let t = [];
	for (let n of e.state.facet(yl)) {
		let r = n(e);
		r && t.push(r);
	}
	for (let n of e.state.facet(vl)) {
		let r = n(e);
		if (r) {
			let { win: n } = e, i = 0, a = n.innerWidth, o = 0, s = n.innerHeight;
			if (e.viewState.scrollParent) {
				let t = e.viewState.scrollParent.getBoundingClientRect();
				i = Math.max(t.left, i), a = Math.min(t.right, a), o = Math.max(t.top, o), s = Math.min(t.bottom, s);
			}
			let c = { elt: e.dom };
			r.left != null && (c.left = i + r.left), r.right != null && (c.right = a - r.right), r.top != null && (c.top = o + r.top), r.bottom != null && (c.bottom = s - r.bottom), t.push(c);
		}
	}
	return t;
}
var xl = /*@__PURE__*/ M.define(), Sl = class e {
	constructor(e, t, n, r) {
		this.fromA = e, this.toA = t, this.fromB = n, this.toB = r;
	}
	join(t) {
		return new e(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB));
	}
	addToSet(e) {
		let t = e.length, n = this;
		for (; t > 0; t--) {
			let r = e[t - 1];
			if (!(r.fromA > n.toA)) {
				if (r.toA < n.fromA) break;
				n = n.join(r), e.splice(t - 1, 1);
			}
		}
		return e.splice(t, 0, n), e;
	}
	static extendWithRanges(t, n) {
		if (n.length == 0) return t;
		let r = [];
		for (let i = 0, a = 0, o = 0;;) {
			let s = i < t.length ? t[i].fromB : 1e9, c = a < n.length ? n[a] : 1e9, l = Math.min(s, c);
			if (l == 1e9) break;
			let u = l + o, d = l, f = u;
			for (;;) if (a < n.length && n[a] <= d) {
				let e = n[a + 1];
				a += 2, d = Math.max(d, e);
				for (let e = i; e < t.length && t[e].fromB <= d; e++) o = t[e].toA - t[e].toB;
				f = Math.max(f, e + o);
			} else if (i < t.length && t[i].fromB <= d) {
				let e = t[i++];
				d = Math.max(d, e.toB), f = Math.max(f, e.toA), o = e.toA - e.toB;
			} else break;
			r.push(new e(u, f, l, d));
		}
		return r;
	}
}, Cl = class e {
	constructor(e, t, n) {
		this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = Cn.empty(this.startState.doc.length);
		for (let e of n) this.changes = this.changes.compose(e.changes);
		let r = [];
		this.changes.iterChangedRanges((e, t, n, i) => r.push(new Sl(e, t, n, i))), this.changedRanges = r;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
	get viewportChanged() {
		return (this.flags & 4) > 0;
	}
	get viewportMoved() {
		return (this.flags & 8) > 0;
	}
	get heightChanged() {
		return (this.flags & 2) > 0;
	}
	get geometryChanged() {
		return this.docChanged || (this.flags & 18) > 0;
	}
	get focusChanged() {
		return (this.flags & 1) > 0;
	}
	get docChanged() {
		return !this.changes.empty;
	}
	get selectionSet() {
		return this.transactions.some((e) => e.selection);
	}
	get empty() {
		return this.flags == 0 && this.transactions.length == 0;
	}
}, wl = [], Tl = class {
	constructor(e, t, n = 0) {
		this.dom = e, this.length = t, this.flags = n, this.parent = null, e.cmTile = this;
	}
	get breakAfter() {
		return this.flags & 1;
	}
	get children() {
		return wl;
	}
	isWidget() {
		return !1;
	}
	get isHidden() {
		return !1;
	}
	isComposite() {
		return !1;
	}
	isLine() {
		return !1;
	}
	isText() {
		return !1;
	}
	isBlock() {
		return !1;
	}
	get domAttrs() {
		return null;
	}
	sync(e) {
		if (this.flags |= 2, this.flags & 4) {
			this.flags &= -5;
			let e = this.domAttrs;
			e && function(e, t) {
				for (let n = e.attributes.length - 1; n >= 0; n--) {
					let r = e.attributes[n].name;
					t[r] ?? e.removeAttribute(r);
				}
				for (let n in t) {
					let r = t[n];
					n == "style" ? e.style.cssText = r : e.getAttribute(n) != r && e.setAttribute(n, r);
				}
			}(this.dom, e);
		}
	}
	toString() {
		return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "");
	}
	destroy() {
		this.parent = null;
	}
	setDOM(e) {
		this.dom = e, e.cmTile = this;
	}
	get posAtStart() {
		return this.parent ? this.parent.posBefore(this) : 0;
	}
	get posAtEnd() {
		return this.posAtStart + this.length;
	}
	posBefore(e, t = this.posAtStart) {
		let n = t;
		for (let t of this.children) {
			if (t == e) return n;
			n += t.length + t.breakAfter;
		}
		throw RangeError("Invalid child in posBefore");
	}
	posAfter(e) {
		return this.posBefore(e) + e.length;
	}
	covers(e) {
		return !0;
	}
	coordsIn(e, t, n) {
		return null;
	}
	domPosFor(e, t) {
		let n = is(this.dom), r = this.length ? e > 0 : t > 0;
		return new ws(this.parent.dom, n + +!!r, e == 0 || e == this.length);
	}
	markDirty(e) {
		this.flags &= -3, e && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1);
	}
	get overrideDOMText() {
		return null;
	}
	get root() {
		for (let e = this; e; e = e.parent) if (e instanceof tu) return e;
		return null;
	}
	static get(e) {
		return e.cmTile;
	}
}, El = class extends Tl {
	constructor(e) {
		super(e, 0), this._children = [];
	}
	isComposite() {
		return !0;
	}
	get children() {
		return this._children;
	}
	get lastChild() {
		return this.children.length ? this.children[this.children.length - 1] : null;
	}
	append(e) {
		this.children.push(e), e.parent = this;
	}
	sync(e) {
		if (this.flags & 2) return;
		super.sync(e);
		let t = this.dom, n = null, r, i = e?.node == t ? e : null, a = 0;
		for (let o of this.children) {
			if (o.sync(e), a += o.length + o.breakAfter, r = n ? n.nextSibling : t.firstChild, i && r != o.dom && (i.written = !0), o.dom.parentNode == t) for (; r && r != o.dom;) r = eu(r);
			else t.insertBefore(o.dom, r);
			n = o.dom;
		}
		for (r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0); r;) r = eu(r);
		this.length = a;
	}
};
function eu(e) {
	let t = e.nextSibling;
	return e.parentNode.removeChild(e), t;
}
var tu = class extends El {
	constructor(e, t) {
		super(t), this.view = e;
	}
	owns(e) {
		for (; e; e = e.parent) if (e == this) return !0;
		return !1;
	}
	isBlock() {
		return !0;
	}
	nearest(e) {
		for (;;) {
			if (!e) return null;
			let t = Tl.get(e);
			if (t && this.owns(t)) return t;
			e = e.parentNode;
		}
	}
	blockTiles(e) {
		for (let t = [], n = this, r = 0, i = 0;;) if (r == n.children.length) {
			if (!t.length) return;
			n = n.parent, n.breakAfter && i++, r = t.pop();
		} else {
			let a = n.children[r++];
			if (a instanceof nu) t.push(r), n = a, r = 0;
			else {
				let t = i + a.length, n = e(a, i);
				if (n !== void 0) return n;
				i = t + a.breakAfter;
			}
		}
	}
	resolveBlock(e, t) {
		let n, r = -1, i, a = -1;
		if (this.blockTiles((o, s) => {
			let c = s + o.length;
			if (e >= s && e <= c) {
				if (o.isWidget() && t >= -1 && t <= 1) {
					if (o.flags & 32) return !0;
					o.flags & 16 && (n = void 0);
				}
				(s < e || e == c && (t < -1 ? o.length : o.covers(1))) && (!n || !o.isWidget() && n.isWidget()) && (n = o, r = e - s), (c > e || e == s && (t > 1 ? o.length : o.covers(-1))) && (!i || !o.isWidget() && i.isWidget()) && (i = o, a = e - s);
			}
		}), !n && !i) throw Error("No tile at position " + e);
		return n && t < 0 || !i ? {
			tile: n,
			offset: r
		} : {
			tile: i,
			offset: a
		};
	}
}, nu = class e extends El {
	constructor(e, t, n) {
		super(e), this.wrapper = t, this._attrs = n ? uo(this.wrapper.attributes, { class: "cm-wrapper-partial-top" }) : this.wrapper.attributes, this.flags |= 4;
	}
	setPartialBottom() {
		this._attrs = uo(this._attrs, { class: "cm-wrapper-partial-bottom" });
	}
	isBlock() {
		return !0;
	}
	covers(e) {
		return this.children.length ? e < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1;
	}
	get domAttrs() {
		return this._attrs;
	}
	static of(t, n, r) {
		return new e(r || document.createElement(t.tagName), t, n);
	}
}, ru = class e extends El {
	constructor(e, t) {
		super(e), this.attrs = t;
	}
	isLine() {
		return !0;
	}
	static start(t, n, r) {
		let i = new e(n || document.createElement("div"), t);
		return n && r || (i.flags |= 4), i;
	}
	get domAttrs() {
		return this.attrs;
	}
	resolveInline(e, t, n = !1) {
		let r = null, i = -1, a = null, o = -1;
		function s(e, c) {
			for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
				let d = e.children[l], f = u + d.length;
				f >= c && (d.isComposite() ? s(d, c - u) : (!a || n && a.isHidden && (t > 0 && !(a.flags & 32) || n && iu(a, d))) && (f > c || d.flags & 32 && t <= 1) ? (a = d, o = c - u) : (u < c || d.flags & 16 && !(n && d.isHidden) && t >= -1) && (r = d, i = c - u)), u = f;
			}
		}
		s(this, e);
		let c = (t < 0 ? r : a) || r || a;
		return c ? {
			tile: c,
			offset: c == r ? i : o
		} : null;
	}
	coordsIn(e, t, n) {
		let r = this.resolveInline(e, t, !0);
		return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : function(e) {
			let t = e.dom.lastChild;
			if (!t) return e.dom.getBoundingClientRect();
			let n = ns(t);
			return n[n.length - 1] || null;
		}(this);
	}
	domIn(e, t) {
		let n = this.resolveInline(e, t);
		if (n) {
			let { tile: e, offset: r } = n;
			if (this.dom.contains(e.dom)) return e.isText() ? new ws(e.dom, Math.min(e.dom.nodeValue.length, r)) : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t);
			let i = n.tile.parent, a = !1;
			for (let e of i.children) {
				if (a) return new ws(e.dom, 0);
				e == n.tile && (a = !0);
			}
		}
		return new ws(this.dom, 0);
	}
};
function iu(e, t) {
	let n = e.coordsIn(0, 1), r = t.coordsIn(0, 1);
	return n && r && r.top < n.bottom;
}
var au = class e extends El {
	constructor(e, t) {
		super(e), this.mark = t;
	}
	get domAttrs() {
		return this.mark.attrs;
	}
	static of(t, n) {
		let r = new e(n || document.createElement(t.tagName), t);
		return n || (r.flags |= 4), r;
	}
}, ou = class e extends Tl {
	constructor(e, t) {
		super(e, t.length), this.text = t;
	}
	sync(e) {
		this.flags & 2 || (super.sync(e), this.dom.nodeValue != this.text && (e && e.node == this.dom && (e.written = !0), this.dom.nodeValue = this.text));
	}
	isText() {
		return !0;
	}
	toString() {
		return JSON.stringify(this.text);
	}
	coordsIn(e, t, n) {
		let r = this.dom.nodeValue.length;
		e > r && (e = r);
		let i = e, a = e, o = 0;
		e == 0 && t < 0 || e == r && t >= 0 ? F.chrome || F.gecko || (e ? (i--, o = 1) : a < r && (a++, o = -1)) : t < 0 ? i-- : a < r && a++;
		let s = ys(this.dom, i, a).getClientRects();
		if (!s.length) return null;
		let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1];
		return F.safari && !o && c.width == 0 && (c = Array.prototype.find.call(s, (e) => e.width) || c), n == null ? c : cs(c, (o ? o > 0 : t < 0) == n);
	}
	static of(t, n) {
		let r = new e(n || document.createTextNode(t), t);
		return n || (r.flags |= 2), r;
	}
}, su = class e extends Tl {
	constructor(e, t, n, r) {
		super(e, t, r), this.widget = n;
	}
	isWidget() {
		return !0;
	}
	get isHidden() {
		return this.widget.isHidden;
	}
	covers(e) {
		return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0;
	}
	coordsIn(e, t) {
		return this.coordsInWidget(e, t, !1);
	}
	coordsInWidget(e, t, n) {
		let r = this.widget.coordsAt(this.dom, e, t);
		if (r) return r;
		if (n) return cs(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0);
		{
			let t = this.dom.getClientRects(), n = null;
			if (!t.length) return null;
			let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0;
			for (let i = r ? t.length - 1 : 0; n = t[i], !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom); i += r ? -1 : 1);
			return cs(n, !r);
		}
	}
	get overrideDOMText() {
		if (!this.length) return A.empty;
		let { root: e } = this;
		if (!e) return A.empty;
		let t = this.posAtStart;
		return e.view.state.doc.slice(t, t + this.length);
	}
	destroy() {
		super.destroy(), this.widget.destroy(this.dom);
	}
	static of(t, n, r, i, a) {
		return a || (a = t.toDOM(n), t.editable || (a.contentEditable = "false")), new e(a, r, t, i);
	}
}, cu = class extends Tl {
	constructor(e) {
		let t = document.createElement("img");
		t.className = "cm-widgetBuffer", t.setAttribute("aria-hidden", "true"), super(t, 0, e);
	}
	get isHidden() {
		return !0;
	}
	get overrideDOMText() {
		return A.empty;
	}
	coordsIn(e, t, n) {
		let r = this.dom.getBoundingClientRect();
		return n == null ? r : cs(r, t > 0 == n);
	}
}, lu = class {
	constructor(e) {
		this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = e;
	}
	advance(e, t, n) {
		let { tile: r, index: i, beforeBreak: a, parents: o } = this;
		for (; e || t > 0;) if (!r.isComposite()) {
			let t = r.length;
			if (i < t && e) {
				let a = Math.min(e, t - i);
				n && n.skip(r, i, i + a), e -= a, i += a;
			}
			if (i == t) a = !!r.breakAfter, {tile: r, index: i} = o.pop(), i++;
			else if (!e) break;
		} else if (a) {
			if (!e) break;
			n && n.break(), e--, a = !1;
		} else if (i == r.children.length) {
			if (!e && !o.length) break;
			n && n.leave(r), a = !!r.breakAfter, {tile: r, index: i} = o.pop(), i++;
		} else {
			let s = r.children[i], c = s.breakAfter;
			(t > 0 ? s.length <= e : s.length < e) && (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite) ? (a = !!c, i++, e -= s.length) : (o.push({
				tile: r,
				index: i
			}), r = s, i = 0, n && s.isComposite() && n.enter(s));
		}
		return this.tile = r, this.index = i, this.beforeBreak = a, this;
	}
	get root() {
		return this.parents.length ? this.parents[0].tile : this.tile;
	}
}, uu = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.wrapper = n, this.rank = r;
	}
}, du = class {
	constructor(e, t) {
		this.tile = e, this.to = t;
	}
}, fu = class {
	constructor(e, t, n) {
		this.cache = e, this.root = t, this.blockWrappers = n, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.activeWrappers = [], this.wrapperPos = 0, this.openWrappers = [], this.lastGapEnd = 0;
	}
	addText(e, t, n, r) {
		this.flushBuffer();
		let i = this.ensureMarks(t, n), a = i.lastChild;
		if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
			this.cache.reused.set(a, 2);
			let t = i.children[i.children.length - 1] = new ou(a.dom, a.text + e);
			t.parent = i;
		} else i.append(r || ou.of(e, this.cache.find(ou)?.dom));
		this.pos += e.length, this.afterWidget = null;
	}
	addComposition(e, t) {
		let n = this.curLine;
		n.dom != t.line.dom && (n.setDOM(this.cache.reused.has(t.line) ? yu(t.line.dom) : t.line.dom), this.cache.reused.set(t.line, 2));
		let r = n;
		for (let e = t.marks.length - 1; e >= 0; e--) {
			let n = t.marks[e], i = r.lastChild;
			if (i instanceof au && i.mark.eq(n.mark)) i.dom != n.dom && i.setDOM(yu(n.dom)), r = i;
			else {
				let { dom: e } = n;
				this.cache.reused.get(n) && Tl.get(n.dom) && (e = yu(n.dom));
				let t = au.of(n.mark, e);
				r.append(t), r = t;
			}
			this.cache.reused.set(n, 2);
		}
		let i = Tl.get(e.text);
		i && this.cache.reused.set(i, 2);
		let a = new ou(e.text, e.text.nodeValue);
		a.flags |= 8, this.pos = e.range.toB, r.append(a);
	}
	addInlineWidget(e, t, n) {
		let r = this.afterWidget && e.flags & 48 && (this.afterWidget.flags & 48) == (e.flags & 48);
		r || this.flushBuffer();
		let i = this.ensureMarks(t, n);
		!r && !(e.flags & 16) && i.append(this.getBuffer(1)), i.append(e), this.pos += e.length, this.afterWidget = e;
	}
	addMark(e, t, n) {
		this.flushBuffer(), this.ensureMarks(t, n).append(e), this.pos += e.length, this.afterWidget = null;
	}
	addBlockWidget(e) {
		if (e.widget instanceof Su) {
			for (; this.openWrappers.length;) this.openWrappers.pop().tile.setPartialBottom();
			this.root.append(e), this.lastGapEnd = this.pos;
		} else this.getBlockPos().append(e);
		this.pos += e.length, this.lastBlock = e, this.endLine();
	}
	continueWidget(e) {
		let t = this.afterWidget || this.lastBlock;
		t.length += e, this.pos += e;
	}
	addLineStart(e, t) {
		e ||= vu;
		let n = ru.start(e, t || this.cache.find(ru)?.dom, !!t);
		this.getBlockPos().append(this.lastBlock = this.curLine = n);
	}
	addLine(e) {
		this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine();
	}
	addBreak() {
		this.lastBlock.flags |= 1, this.endLine(), this.pos++;
	}
	addLineStartIfNotCovered(e) {
		this.blockPosCovered() || this.addLineStart(e);
	}
	ensureLine(e) {
		this.curLine || this.addLineStart(e);
	}
	ensureMarks(e, t) {
		let n = this.curLine;
		for (let r = e.length - 1; r >= 0; r--) {
			let i = e[r], a;
			if (t > 0 && (a = n.lastChild) && a instanceof au && a.mark.eq(i)) n = a, t--;
			else {
				let e = au.of(i, this.cache.find(au, (e) => e.mark.eq(i))?.dom);
				n.append(e), n = e, t = 0;
			}
		}
		return n;
	}
	endLine() {
		if (this.curLine) {
			this.flushBuffer();
			let e = this.curLine.lastChild;
			(!e || !_u(this.curLine, !1) || e.dom.nodeName != "BR" && e.isWidget() && !(F.ios && _u(this.curLine, !0))) && this.curLine.append(this.cache.findWidget(xu, 0, 32) || new su(xu.toDOM(), 0, xu, 32)), this.curLine = this.afterWidget = null;
		}
	}
	updateActiveWrappers() {
		let e = this.activeWrappers;
		this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), e.length = 0);
		for (let t = e.length - 1; t >= 0; t--) e[t].to < this.pos && e.splice(t, 1);
		for (let t = this.blockWrappers; t.value && t.from <= this.pos; t.next()) if (t.to >= this.pos) {
			let n = t.rank * 102 + t.value.rank, r = new uu(t.from, t.to, t.value, n), i = e.length;
			for (; i > 0 && (e[i - 1].rank - r.rank || e[i - 1].to - r.to) < 0;) i--;
			e.splice(i, 0, r);
		}
		this.wrapperPos = this.pos;
	}
	updateOpenWrappers() {
		for (; this.openWrappers.length > this.activeWrappers.length;) this.openWrappers.pop();
		let e = this.root;
		for (let t = 0, n = !0; t < this.activeWrappers.length; t++) {
			let r = this.activeWrappers[t], i = n && t < this.openWrappers.length ? this.openWrappers[t] : null;
			if (i && i.to >= this.pos && i.tile.wrapper.eq(r.wrapper)) e = this.openWrappers[t].tile;
			else {
				let i = this.cache.find(nu, (e) => e.wrapper.eq(r.wrapper)), a = nu.of(r.wrapper, r.from < this.lastGapEnd, i?.dom);
				this.openWrappers[t] = new du(a, r.to), e.append(a), e = a, n = !1;
			}
		}
		return e;
	}
	getBlockPos() {
		return this.updateActiveWrappers(), this.updateOpenWrappers();
	}
	blockPosCovered() {
		let e = this.lastBlock;
		return e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0);
	}
	getBuffer(e) {
		let t = 2 | (e < 0 ? 16 : 32), n = this.cache.find(cu, void 0, 1);
		return n && (n.flags = t), n || new cu(t);
	}
	flushBuffer() {
		this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null);
	}
}, pu = class {
	constructor(e) {
		this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = e.iter();
	}
	skip(e) {
		this.textOff + e <= this.text.length ? this.textOff += e : (this.skipCount += e - (this.text.length - this.textOff), this.text = "", this.textOff = 0);
	}
	next(e) {
		if (this.textOff == this.text.length) {
			let { value: t, lineBreak: n, done: r } = this.cursor.next(this.skipCount);
			if (this.skipCount = 0, r) throw Error("Ran out of text content when drawing inline views");
			this.text = t;
			let i = this.textOff = Math.min(e, t.length);
			return n ? null : t.slice(0, i);
		}
		let t = Math.min(this.text.length, this.textOff + e), n = this.text.slice(this.textOff, t);
		return this.textOff = t, n;
	}
}, mu = [
	su,
	ru,
	ou,
	au,
	cu,
	nu,
	tu
];
for (let e = 0; e < mu.length; e++) mu[e].bucket = e;
var hu = class {
	constructor(e) {
		this.view = e, this.buckets = mu.map(() => []), this.index = mu.map(() => 0), this.reused = /* @__PURE__ */ new Map(), this.dir = 1;
	}
	add(e) {
		let t = e.constructor.bucket, n = this.buckets[t];
		n.length < 6 ? n.push(e) : n[this.index[t] = (this.index[t] + 1) % 6] = e;
	}
	find(e, t, n = 2) {
		let r = e.bucket, i = this.buckets[r], a = this.index[r], [o, s, c] = this.dir > 0 ? [
			0,
			i.length,
			1
		] : [
			i.length - 1,
			-1,
			-1
		];
		for (let e = o; e != s; e += c) {
			let o = (e + a) % i.length, s = i[o];
			if ((!t || t(s)) && !this.reused.has(s)) return i.splice(o, 1), o < a && this.index[r]--, this.reused.set(s, n), s;
		}
		return null;
	}
	findWidget(e, t, n) {
		let r = this.buckets[0];
		if (r.length) for (let i = 0, a = 0;; i++) {
			if (i == r.length) {
				if (a) return null;
				a = 1, i = 0;
			}
			let o = r[i];
			if (!this.reused.has(o) && (a == 0 ? o.widget.compare(e) : o.widget.constructor == e.constructor && e.updateDOM(o.dom, this.view, o.widget))) return r.splice(i, 1), i < this.index[0] && this.index[0]--, o.widget == e && o.length == t && (o.flags & 497) == n ? (this.reused.set(o, 1), o) : (this.reused.set(o, 2), new su(o.dom, t, e, o.flags & -498 | n));
		}
	}
	reuse(e) {
		return this.reused.set(e, 1), e;
	}
	maybeReuse(e, t = 2) {
		if (!this.reused.has(e)) return this.reused.set(e, t), e.dom;
	}
	clear() {
		for (let e = 0; e < this.buckets.length; e++) this.buckets[e].length = this.index[e] = 0;
	}
}, gu = class {
	constructor(e, t, n, r, i) {
		this.view = e, this.decorations = r, this.disallowBlockEffectsFor = i, this.openWidget = !1, this.openMarks = 0, this.cache = new hu(e), this.text = new pu(e.state.doc), this.builder = new fu(this.cache, new tu(e, e.contentDOM), P.iter(n)), this.cache.reused.set(t, 2), this.old = new lu(t), this.reuseWalker = {
			skip: (e, t, n) => {
				if (this.cache.add(e), e.isComposite()) return !1;
			},
			enter: (e) => this.cache.add(e),
			leave: () => {},
			break: () => {}
		};
	}
	run(e, t) {
		let n = t && this.getCompositionContext(t.text);
		for (let r = 0, i = 0, a = 0;;) {
			let o = a < e.length ? e[a++] : null, s = o ? o.fromA : this.old.root.length;
			if (s > r) {
				let e = s - r;
				this.cache.dir = -1, this.preserve(e, !a, !o), this.cache.dir = 1, r = s, i += e;
			}
			if (!o) break;
			t && o.fromA <= t.range.fromA && o.toA >= t.range.toA ? (this.forward(o.fromA, t.range.fromA, t.range.fromA < t.range.toA ? 1 : -1), this.emit(i, t.range.fromB), this.builder.flushBuffer(), this.cache.clear(), this.builder.addComposition(t, n), this.text.skip(t.range.toB - t.range.fromB), this.forward(t.range.fromA, o.toA), this.emit(t.range.toB, o.toB)) : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)), i = o.toB, r = o.toA;
		}
		return this.builder.curLine && this.builder.endLine(), this.builder.root;
	}
	preserve(e, t, n) {
		let r = function(e) {
			let t = [];
			for (let n = e.parents.length; n > 1; n--) {
				let r = n == e.parents.length ? e.tile : e.parents[n].tile;
				r instanceof au && t.push(r.mark);
			}
			return t;
		}(this.old), i = this.openMarks;
		this.old.advance(e, n ? 1 : -1, {
			skip: (e, t, n) => {
				if (e.isWidget()) {
					if (this.openWidget) this.builder.continueWidget(n - t);
					else {
						let a = n > 0 || t < e.length ? su.of(e.widget, this.view, n - t, e.flags & 496, this.cache.maybeReuse(e)) : this.cache.reuse(e);
						a.flags & 256 ? (a.flags &= -2, this.builder.addBlockWidget(a)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(a, r, i), i = r.length);
					}
				} else if (e.isText()) this.builder.ensureLine(null), !t && n == e.length && !this.cache.reused.has(e) ? this.builder.addText(e.text, r, i, this.cache.reuse(e)) : (this.cache.add(e), this.builder.addText(e.text.slice(t, n), r, i)), i = r.length;
				else if (e.isLine()) e.flags &= -2, this.cache.reused.set(e, 1), this.builder.addLine(e);
				else if (e instanceof cu) this.cache.add(e);
				else if (e instanceof au) this.builder.ensureLine(null), this.builder.addMark(e, r, i), this.cache.reused.set(e, 1), i = r.length;
				else return !1;
				this.openWidget = !1;
			},
			enter: (e) => {
				e.isLine() ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e)) : (this.cache.add(e), e instanceof au && r.unshift(e.mark)), this.openWidget = !1;
			},
			leave: (e) => {
				e.isLine() ? r.length &&= i = 0 : e instanceof au && (r.shift(), i = Math.min(i, r.length));
			},
			break: () => {
				this.builder.addBreak(), this.openWidget = !1;
			}
		}), this.text.skip(e);
	}
	emit(e, t) {
		let n = null, r = this.builder, i = -1, a = P.spans(this.decorations, e, t, {
			point: (e, t, a, o, s, c) => {
				if (a instanceof bo) {
					if (this.disallowBlockEffectsFor[c]) {
						if (a.block) throw RangeError("Block decorations may not be specified via plugins");
						if (t > this.view.state.doc.lineAt(e).to) throw RangeError("Decorations that replace line breaks may not be specified via plugins");
					}
					if (i = o.length, s > o.length) r.continueWidget(t - e);
					else {
						let i = a.widget || (a.block ? bu.block : bu.inline), c = function(e) {
							let t = e.isReplace ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0) : e.startSide > 0 ? 32 : 16;
							return e.block && (t |= 256), t;
						}(a), l = this.cache.findWidget(i, t - e, c) || su.of(i, this.view, t - e, c);
						a.block ? (a.startSide > 0 && r.addLineStartIfNotCovered(n), r.addBlockWidget(l)) : (r.ensureLine(n), r.addInlineWidget(l, o, s));
					}
					n = null;
				} else n = function(e, t) {
					let n = t.spec.attributes, r = t.spec.class;
					return !n && !r || (e ||= { class: "cm-line" }, n && uo(n, e), r && (e.class += " " + r)), e;
				}(n, a);
				t > e && this.text.skip(t - e);
			},
			span: (e, t, a, o) => {
				for (let i = e; i < t;) {
					let s = this.text.next(Math.min(512, t - i));
					s == null ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++) : (r.ensureLine(n), r.addText(s, a, i == e ? o : a.length), i += s.length), n = null;
				}
				i = a.length;
			}
		});
		i > -1 && (this.openWidget = a > i), this.openWidget || r.addLineStartIfNotCovered(n), this.openMarks = a;
	}
	forward(e, t, n = 1) {
		t - e <= 10 ? this.old.advance(t - e, n, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(t - e - 10, -1), this.old.advance(5, n, this.reuseWalker));
	}
	getCompositionContext(e) {
		let t = [], n = null;
		for (let r = e.parentNode;; r = r.parentNode) {
			let e = Tl.get(r);
			if (r == this.view.contentDOM) break;
			e instanceof au ? t.push(e) : e?.isLine() ? n = e : e instanceof nu || (r.nodeName == "DIV" && !n ? n = new ru(r, vu) : n || t.push(au.of(new vo({
				tagName: r.nodeName.toLowerCase(),
				attributes: ho(r)
			}), r)));
		}
		return n ? {
			line: n,
			marks: t
		} : null;
	}
};
function _u(e, t) {
	let n = (e) => {
		for (let r of e.children) if ((t ? r.isText() : r.length) || n(r)) return !0;
		return !1;
	};
	return n(e);
}
var vu = { class: "cm-line" };
function yu(e) {
	let t = Tl.get(e);
	return t && t.setDOM(e.cloneNode()), e;
}
var bu = class extends go {
	constructor(e) {
		super(), this.tag = e;
	}
	eq(e) {
		return e.tag == this.tag;
	}
	toDOM() {
		return document.createElement(this.tag);
	}
	updateDOM(e) {
		return e.nodeName.toLowerCase() == this.tag;
	}
	get isHidden() {
		return !0;
	}
};
bu.inline = /*@__PURE__*/ new bu("span"), bu.block = /*@__PURE__*/ new bu("div");
var xu = /*@__PURE__*/ new class extends go {
	toDOM() {
		return document.createElement("br");
	}
	get isHidden() {
		return !0;
	}
	get editable() {
		return !0;
	}
}(), Su = class extends go {
	constructor(e) {
		super(), this.height = e;
	}
	toDOM() {
		let e = document.createElement("div");
		return e.className = "cm-gap", this.updateDOM(e), e;
	}
	eq(e) {
		return e.height == this.height;
	}
	updateDOM(e) {
		return e.style.height = this.height + "px", !0;
	}
	get editable() {
		return !0;
	}
	get estimatedHeight() {
		return this.height;
	}
	ignoreEvent() {
		return !1;
	}
}, Cu = class {
	constructor(e) {
		this.view = e, this.decorations = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = I.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new tu(e, e.contentDOM), this.updateInner([new Sl(0, 0, 0, e.state.doc.length)], null);
	}
	update(e) {
		let t = e.changedRanges;
		this.minWidth > 0 && t.length && (t.every(({ fromA: e, toA: t }) => t < this.minWidthFrom || e > this.minWidthTo) ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e);
		let n = -1;
		this.view.inputState.composing >= 0 && !this.view.observer.editContext && (this.domChanged?.newSel ? n = this.domChanged.newSel.head : !function(e, t) {
			let n = !1;
			return t && e.iterChangedRanges((e, r) => {
				e < t.to && r > t.from && (n = !0);
			}), n;
		}(e.changes, this.hasComposition) && !e.selectionSet && (n = e.state.selection.main.head));
		let r = n > -1 ? function(e, t, n) {
			let r = Tu(e, n);
			if (!r) return null;
			let { node: i, from: a, to: o } = r, s = i.nodeValue;
			if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s) return null;
			let c = t.invertedDesc;
			return {
				range: new Sl(c.mapPos(a), c.mapPos(o), a, o),
				text: i
			};
		}(this.view, e.changes, n) : null;
		if (this.domChanged = null, this.hasComposition) {
			let { from: n, to: r } = this.hasComposition;
			t = new Sl(n, r, e.changes.mapPos(n, -1), e.changes.mapPos(r, 1)).addToSet(t.slice());
		}
		this.hasComposition = r ? {
			from: r.range.fromB,
			to: r.range.toB
		} : null, (F.ie || F.chrome) && !r && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = !0);
		let i = this.decorations, a = this.blockWrappers;
		this.updateDeco();
		let o = function(e, t, n) {
			let r = new Eu();
			return P.compare(e, t, n, r), r.changes;
		}(i, this.decorations, e.changes);
		o.length && (t = Sl.extendWithRanges(t, o));
		let s = function(e, t, n) {
			let r = new ed();
			return P.compare(e, t, n, r), r.changes;
		}(a, this.blockWrappers, e.changes);
		return s.length && (t = Sl.extendWithRanges(t, s)), r && !t.some((e) => e.fromA <= r.range.fromA && e.toA >= r.range.toA) && (t = r.range.addToSet(t.slice())), this.tile.flags & 2 && t.length == 0 ? !1 : (this.updateInner(t, r), e.transactions.length && (this.lastUpdate = Date.now()), !0);
	}
	updateInner(e, t) {
		this.view.viewState.setMustMeasure();
		let { observer: n } = this.view;
		n.ignore(() => {
			if (t || e.length) {
				let n = this.tile, r = new gu(this.view, n, this.blockWrappers, this.decorations, this.dynamicDecorationMap);
				t && Tl.get(t.text) && r.cache.reused.set(Tl.get(t.text), 2), this.tile = r.run(e, t), wu(n, r.cache.reused);
			}
			this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
			let r = F.chrome || F.ios ? {
				node: n.selectionRange.focusNode,
				written: !1
			} : void 0;
			this.tile.sync(r), r && (r.written || n.selectionRange.focusNode != r.node || !this.tile.dom.contains(r.node)) && (this.forceSelection = !0), this.tile.dom.style.height = "";
		});
		let r = [];
		if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length) for (let e of this.tile.children) e.isWidget() && e.widget instanceof Su && r.push(e.dom);
		n.updateGaps(r);
	}
	updateEditContextFormatting(e) {
		this.editContextFormatting = this.editContextFormatting.map(e.changes);
		for (let t of e.transactions) for (let e of t.effects) e.is(nl) && (this.editContextFormatting = e.value);
	}
	updateSelection(e = !1, t = !1) {
		var n;
		let { view: r } = this, i = r.state.selection.main;
		(e || !r.observer.selectionRange.focusNode) && r.observer.readSelectionRange();
		let { dom: a } = this.tile, o = r.root.activeElement, s = o == a, c = !s && !(r.state.facet(il) || a.tabIndex > -1) && ts(a, r.observer.selectionRange) && !(o && a.contains(o));
		if (!(s || t || c)) return;
		if (r.inputState.androidSelection > -1) {
			r.inputState.androidSelectionNeedsFlush = !0;
			return;
		}
		let l = this.forceSelection;
		this.forceSelection = !1;
		let u, d;
		if (i.empty ? d = u = this.inlineDOMNearPos(i.anchor, i.assoc || 1) : (d = this.inlineDOMNearPos(i.head, i.head == i.from ? 1 : -1), u = this.inlineDOMNearPos(i.anchor, i.anchor == i.from ? 1 : -1)), F.gecko && i.empty && !this.hasComposition && (n = u, wo(n.node) && n.node.firstChild && (n.offset == 0 || n.node.childNodes[n.offset - 1].contentEditable == "false") && (n.offset == n.node.childNodes.length || n.node.childNodes[n.offset].contentEditable == "false"))) {
			let e = document.createTextNode("");
			r.observer.ignore(() => u.node.insertBefore(e, u.node.childNodes[u.offset] || null)), u = d = new ws(e, 0), l = !0;
		}
		let f = r.observer.selectionRange;
		!l && f.focusNode && (rs(u.node, u.offset, f.anchorNode, f.anchorOffset) && rs(d.node, d.offset, f.focusNode, f.focusOffset) || this.suppressWidgetCursorChange(f, i)) || (r.observer.ignore(() => {
			F.android && F.chrome && a.contains(f.focusNode) && function(e, t) {
				for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode) if (wo(n) && n.contentEditable == "false") return !0;
				return !1;
			}(f.focusNode, a) && (a.blur(), a.focus({ preventScroll: !0 }));
			let e = Eo(r.root);
			if (e) {
				if (i.empty) {
					if (F.gecko) {
						let e = function(e, t) {
							return wo(e) ? (t && e.childNodes[t - 1].contentEditable == "false" ? 1 : 0) | (t < e.childNodes.length && e.childNodes[t].contentEditable == "false" ? 2 : 0) : 0;
						}(u.node, u.offset);
						if (e && e != 3) {
							let t = (e == 1 ? Ss : Cs)(u.node, u.offset);
							t && (u = new ws(t.node, t.offset));
						}
					}
					e.collapse(u.node, u.offset), i.bidiLevel != null && e.caretBidiLevel !== void 0 && (e.caretBidiLevel = i.bidiLevel);
				} else if (e.extend) {
					e.collapse(u.node, u.offset);
					try {
						e.extend(d.node, d.offset);
					} catch {}
				} else {
					let t = document.createRange();
					i.anchor > i.head && ([u, d] = [d, u]), t.setEnd(d.node, d.offset), t.setStart(u.node, u.offset), e.removeAllRanges(), e.addRange(t);
				}
			}
			c && r.root.activeElement == a && (a.blur(), o && o.focus());
		}), r.observer.setSelectionRange(u, d)), this.impreciseAnchor = u.precise ? null : new ws(f.anchorNode, f.anchorOffset), this.impreciseHead = d.precise ? null : new ws(f.focusNode, f.focusOffset);
	}
	suppressWidgetCursorChange(e, t) {
		return this.hasComposition && t.empty && rs(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) && this.posFromDOM(e.focusNode, e.focusOffset) == t.head;
	}
	enforceCursorAssoc() {
		if (this.hasComposition) return;
		let { view: e } = this, t = e.state.selection.main, n = Eo(e.root), { anchorNode: r, anchorOffset: i } = e.observer.selectionRange;
		if (!n || !t.empty || !t.assoc || !n.modify) return;
		let a = this.lineAt(t.head, t.assoc);
		if (!a) return;
		let o = a.posAtStart;
		if (t.head == o || t.head == o + a.length) return;
		let s = this.coordsAt(t.head, -1), c = this.coordsAt(t.head, 1);
		if (!s || !c || s.bottom > c.top) return;
		let l = this.domAtPos(t.head + t.assoc, t.assoc);
		n.collapse(l.node, l.offset), n.modify("move", t.assoc < 0 ? "forward" : "backward", "lineboundary"), e.observer.readSelectionRange();
		let u = e.observer.selectionRange;
		e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from && n.collapse(r, i);
	}
	posFromDOM(e, t) {
		let n = this.tile.nearest(e);
		if (!n) return this.tile.dom.compareDocumentPosition(e) & 2 ? 0 : this.view.state.doc.length;
		let r = n.posAtStart;
		if (n.isComposite()) {
			let i;
			if (e == n.dom) i = n.dom.childNodes[t];
			else {
				let r = ss(e) == 0 ? 0 : t == 0 ? -1 : 1;
				for (;;) {
					let t = e.parentNode;
					if (t == n.dom) break;
					r == 0 && t.firstChild != t.lastChild && (r = e == t.firstChild ? -1 : 1), e = t;
				}
				i = r < 0 ? e : e.nextSibling;
			}
			if (i == n.dom.firstChild) return r;
			for (; i && !Tl.get(i);) i = i.nextSibling;
			if (!i) return r + n.length;
			for (let e = 0, t = r;; e++) {
				let r = n.children[e];
				if (r.dom == i) return t;
				t += r.length + r.breakAfter;
			}
		} else if (n.isText()) return e == n.dom ? r + t : r + (t ? n.length : 0);
		else return r;
	}
	domAtPos(e, t) {
		let { tile: n, offset: r } = this.tile.resolveBlock(e, t);
		return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t);
	}
	inlineDOMNearPos(e, t) {
		let n, r = -1, i = !1, a, o = -1, s = !1;
		return this.tile.blockTiles((t, c) => {
			if (t.isWidget()) {
				if (t.flags & 32 && c >= e) return !0;
				t.flags & 16 && (i = !0);
			} else {
				let l = c + t.length;
				if (c <= e && (n = t, r = e - c, i = l < e), l >= e && !a && (a = t, o = e - c, s = c > e), c > e && a) return !0;
			}
		}), !n && !a ? this.domAtPos(e, t) : (i && a ? n = null : s && n && (a = null), n && t < 0 || !a ? n.domIn(r, t) : a.domIn(o, t));
	}
	coordsAt(e, t, n) {
		let { tile: r, offset: i } = this.tile.resolveBlock(e, t);
		return r.isWidget() ? r.widget instanceof Su ? null : r.coordsInWidget(i, t, !0) : r.coordsIn(i, t, n);
	}
	lineAt(e, t) {
		let { tile: n } = this.tile.resolveBlock(e, t);
		return n.isLine() ? n : null;
	}
	coordsForChar(e) {
		let { tile: t, offset: n } = this.tile.resolveBlock(e, 1);
		if (!t.isLine()) return null;
		function r(e, t) {
			if (e.isComposite()) for (let n of e.children) {
				if (n.length >= t) {
					let e = r(n, t);
					if (e) return e;
				}
				if ((t -= n.length) < 0) break;
			}
			else if (e.isText() && t < e.length) {
				let n = gn(e.text, t);
				if (n == t) return null;
				let r = ys(e.dom, t, n).getClientRects();
				for (let e = 0; e < r.length; e++) {
					let t = r[e];
					if (e == r.length - 1 || t.top < t.bottom && t.left < t.right) return t;
				}
			}
			return null;
		}
		return r(t, n);
	}
	measureVisibleLineHeights(e) {
		let t = [], { from: n, to: r } = e, i = this.view.contentDOM.clientWidth, a = i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1, o = -1, s = this.view.textDirection == L.LTR, c = 0, l = (e, u, d) => {
			for (let f = 0; f < e.children.length && !(u > r); f++) {
				let r = e.children[f], p = u + r.length, m = r.dom.getBoundingClientRect(), { height: h } = m;
				if (d && !f && (c += m.top - d.top), r instanceof nu) p > n && l(r, u, m);
				else if (u >= n && (c > 0 && t.push(-c), t.push(h + c), c = 0, a)) {
					let e = r.dom.lastChild, t = e ? ns(e) : [];
					if (t.length) {
						let e = t[t.length - 1], n = s ? e.right - m.left : m.right - e.left;
						n > o && (o = n, this.minWidth = i, this.minWidthFrom = u, this.minWidthTo = p);
					}
				}
				d && f == e.children.length - 1 && (c += d.bottom - m.bottom), u = p + r.breakAfter;
			}
		};
		return l(this.tile, 0, null), t;
	}
	textDirectionAt(e) {
		let { tile: t } = this.tile.resolveBlock(e, 1);
		return getComputedStyle(t.dom).direction == "rtl" ? L.RTL : L.LTR;
	}
	measureTextSize() {
		let e = this.tile.blockTiles((e) => {
			if (e.isLine() && e.children.length && e.length <= 20) {
				let t = 0, n;
				for (let r of e.children) {
					if (!r.isText() || /[^ -~]/.test(r.text)) return;
					let e = ns(r.dom);
					if (e.length != 1) return;
					t += e[0].width, n = e[0].height;
				}
				if (t) return {
					lineHeight: e.dom.getBoundingClientRect().height,
					charWidth: t / e.length,
					textHeight: n
				};
			}
		});
		if (e) return e;
		let t = document.createElement("div"), n, r, i;
		return t.className = "cm-line", t.style.width = "99999px", t.style.position = "absolute", t.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore(() => {
			this.tile.dom.appendChild(t);
			let e = ns(t.firstChild)[0];
			n = t.getBoundingClientRect().height, r = e && e.width ? e.width / 27 : 7, i = e && e.height ? e.height : n, t.remove();
		}), {
			lineHeight: n,
			charWidth: r,
			textHeight: i
		};
	}
	computeBlockGapDeco() {
		let e = [], t = this.view.viewState;
		for (let n = 0, r = 0;; r++) {
			let i = r == t.viewports.length ? null : t.viewports[r], a = i ? i.from - 1 : this.view.state.doc.length;
			if (a > n) {
				let r = (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) / this.view.scaleY;
				e.push(I.replace({
					widget: new Su(r),
					block: !0,
					inclusive: !0,
					isBlockGap: !0
				}).range(n, a));
			}
			if (!i) break;
			n = i.to + 1;
		}
		return I.set(e);
	}
	updateDeco() {
		let e = 1, t = this.view.state.facet(dl).map((t) => (this.dynamicDecorationMap[e++] = typeof t == "function") ? t(this.view) : t), n = !1, r = this.view.state.facet(pl).map((e, t) => {
			let r = typeof e == "function";
			return r && (n = !0), r ? e(this.view) : e;
		});
		for (r.length && (this.dynamicDecorationMap[e++] = n, t.push(P.join(r))), this.decorations = [
			this.editContextFormatting,
			...t,
			this.computeBlockGapDeco(),
			this.view.viewState.lineGapDeco
		]; e < this.decorations.length;) this.dynamicDecorationMap[e++] = !1;
		this.blockWrappers = this.view.state.facet(fl).map((e) => typeof e == "function" ? e(this.view) : e);
	}
	scrollIntoView(e) {
		if (e.isSnapshot) {
			let t = this.view.viewState.lineBlockAt(e.range.head);
			this.view.scrollDOM.scrollTop = t.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin;
			return;
		}
		for (let t of this.view.state.facet(Ec)) try {
			if (t(this.view, e.range, e)) return !0;
		} catch (e) {
			rl(this.view.state, e, "scroll handler");
		}
		let { range: t } = e, n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)), r;
		if (!n) return;
		!t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) && (n = {
			left: Math.min(n.left, r.left),
			top: Math.min(n.top, r.top),
			right: Math.max(n.right, r.right),
			bottom: Math.max(n.bottom, r.bottom)
		});
		let { offsetWidth: i, offsetHeight: a } = this.view.scrollDOM;
		if (function(e, t, n, r, i, a, o, s, c) {
			let l = e.ownerDocument, u = l.defaultView || window;
			for (let d = e, f = !1; d && !f;) if (wo(d)) {
				let e, p = d == l.body, m = 1, h = 1, g = !0, _ = !0;
				if (p) e = us(u);
				else {
					let t = getComputedStyle(d);
					if (/^(fixed|sticky)$/.test(t.position) && (f = !0), (d.scrollHeight <= d.clientHeight || !/auto|scroll/.test(t.overflowY)) && (_ = !1), (d.scrollWidth <= d.clientWidth || !/auto|scroll/.test(t.overflowX)) && (g = !1), !g && !_) {
						d = d.assignedSlot || d.parentNode;
						continue;
					}
					let n = d.getBoundingClientRect();
					({scaleX: m, scaleY: h} = ds(d, n)), e = {
						left: n.left,
						right: n.left + d.clientWidth * m,
						top: n.top,
						bottom: n.top + d.clientHeight * h
					};
				}
				let v = ls(e, n), y = 0, b = 0;
				if (_) {
					if (a == "nearest") t.top < v.top + s ? (b = t.top - (v.top + s), r > 0 && t.bottom > v.bottom + b && (b = t.bottom - v.bottom + s)) : t.bottom > v.bottom - s && (b = t.bottom - v.bottom + s, r < 0 && t.top - b < v.top && (b = t.top - (v.top + s)));
					else {
						let e = t.bottom - t.top, n = v.bottom - v.top;
						b = (a == "center" && e <= n ? t.top + e / 2 - n / 2 : a == "start" || a == "center" && r < 0 ? t.top - s : t.bottom - n + s) - v.top;
					}
				}
				if (g && (i == "nearest" ? t.left < v.left + o ? (y = t.left - (v.left + o), r > 0 && t.right > v.right + y && (y = t.right - v.right + o)) : t.right > v.right - o && (y = t.right - v.right + o, r < 0 && t.left < v.left + y && (y = t.left - (v.left + o))) : y = (i == "center" ? t.left + (t.right - t.left) / 2 - (v.right - v.left) / 2 : i == "start" == c ? t.left - o : t.right - (v.right - v.left) + o) - v.left), y || b) {
					if (p) u.scrollBy(y, b);
					else {
						let e = 0, n = 0;
						if (b) {
							let e = d.scrollTop;
							d.scrollTop += b / h, n = (d.scrollTop - e) * h;
						}
						if (y) {
							let t = d.scrollLeft;
							d.scrollLeft += y / m, e = (d.scrollLeft - t) * m;
						}
						t = {
							left: t.left - e,
							top: t.top - n,
							right: t.right - e,
							bottom: t.bottom - n
						}, e && Math.abs(e - y) < 1 && (i = "nearest"), n && Math.abs(n - b) < 1 && (a = "nearest");
					}
				}
				if (p) break;
				(t.top < e.top || t.bottom > e.bottom || t.left < e.left || t.right > e.right) && (t = {
					left: Math.max(t.left, e.left),
					right: Math.min(t.right, e.right),
					top: Math.max(t.top, e.top),
					bottom: Math.min(t.bottom, e.bottom)
				}), n = n.filter((e) => !d.contains(e.elt)), d = d.assignedSlot || d.parentNode;
			} else if (d.nodeType == 11) d = d.host;
			else break;
		}(this.view.scrollDOM, n, bl(this.view), t.head < t.anchor ? -1 : 1, e.x, e.y, Math.max(Math.min(e.xMargin, i), -i), Math.max(Math.min(e.yMargin, a), -a), this.view.textDirection == L.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (n.top > window.visualViewport.offsetTop + window.visualViewport.height || n.bottom < window.visualViewport.offsetTop)) {
			let e = this.view.docView.lineAt(t.head, 1);
			if (e) {
				let t = ms(e.dom);
				e.dom.scrollIntoView({ block: "nearest" }), hs(t, !1);
			}
		}
	}
	lineHasWidget(e) {
		let t = (e) => e.isWidget() || e.children.some(t);
		return t(this.tile.resolveBlock(e, 1).tile);
	}
	destroy() {
		wu(this.tile);
	}
};
function wu(e, t) {
	let n = t?.get(e);
	if (n != 1) {
		n ?? e.destroy();
		for (let n of e.children) wu(n, t);
	}
}
function Tu(e, t) {
	let n = e.observer.selectionRange;
	if (!n.focusNode) return null;
	let r = Ss(n.focusNode, n.focusOffset), i = Cs(n.focusNode, n.focusOffset), a = r || i;
	if (i && r && i.node != r.node) {
		let t = Tl.get(i.node);
		if (!t || t.isText() && t.text != i.node.nodeValue) a = i;
		else if (e.docView.lastCompositionAfterCursor) {
			let e = Tl.get(r.node);
			!e || e.isText() && e.text != r.node.nodeValue || (a = i);
		}
	}
	if (e.docView.lastCompositionAfterCursor = a != r, !a) return null;
	let o = t - a.offset;
	return {
		from: o,
		to: o + a.node.nodeValue.length,
		node: a.node
	};
}
var Eu = class {
	constructor() {
		this.changes = [];
	}
	compareRange(e, t) {
		So(e, t, this.changes);
	}
	comparePoint(e, t) {
		So(e, t, this.changes);
	}
	boundChange(e) {
		So(e, e, this.changes);
	}
}, ed = class {
	constructor() {
		this.changes = [];
	}
	compareRange(e, t) {
		So(e, t, this.changes);
	}
	comparePoint() {}
	boundChange(e) {
		So(e, e, this.changes);
	}
};
function td(e, t, n = 1) {
	let r = e.charCategorizer(t), i = e.doc.lineAt(t), a = t - i.from;
	if (i.length == 0) return j.cursor(t);
	a == 0 ? n = 1 : a == i.length && (n = -1);
	let o = a, s = a;
	n < 0 ? o = gn(i.text, a, !1) : s = gn(i.text, a);
	let c = r(i.text.slice(o, s));
	for (; o > 0;) {
		let e = gn(i.text, o, !1);
		if (r(i.text.slice(e, o)) != c) break;
		o = e;
	}
	for (; s < i.length;) {
		let e = gn(i.text, s);
		if (r(i.text.slice(s, e)) != c) break;
		s = e;
	}
	return j.undirectionalRange(o + i.from, s + i.from);
}
function nd(e, t, n) {
	let r = e.lineBlockAt(t);
	if (Array.isArray(r.type)) {
		let e;
		for (let i of r.type) {
			if (i.from > t) break;
			if (!(i.to < t)) {
				if (i.from < t && i.to > t) return i;
				(!e || i.type == _o.Text && (e.type != i.type || (n < 0 ? i.from < t : i.to > t))) && (e = i);
			}
		}
		return e || r;
	}
	return r;
}
function rd(e, t, n, r) {
	let i = e.state.doc.lineAt(t.head), a = e.bidiSpans(i), o = e.textDirectionAt(i.from);
	for (let s = t, c = null;;) {
		let t = pc(i, a, o, s, n), l = fc;
		if (!t) {
			if (i.number == (n ? e.state.doc.lines : 1)) return s;
			l = "\n", i = e.state.doc.line(i.number + (n ? 1 : -1)), a = e.bidiSpans(i), t = n ? j.cursor(i.from, -1) : j.cursor(i.to, 1);
		}
		if (!c) {
			if (!r) return t;
			c = r(l);
		} else if (!c(l)) return s;
		s = t;
	}
}
function id(e, t, n) {
	for (;;) {
		let r = 0;
		for (let i of e) i.between(t - 1, t + 1, (e, i, a) => {
			if (t > e && t < i) {
				let a = r || n || (t - e < i - t ? -1 : 1);
				t = a < 0 ? e : i, r = a;
			}
		});
		if (!r) return t;
	}
}
function ad(e, t) {
	let n = null;
	for (let r = 0; r < t.ranges.length; r++) {
		let i = t.ranges[r], a = null;
		if (i.empty) {
			let t = id(e, i.from, 0);
			t != i.from && (a = j.cursor(t, -1));
		} else {
			let t = id(e, i.from, -1), n = id(e, i.to, 1);
			(t != i.from || n != i.to) && (a = i.undirectional ? j.undirectionalRange(i.from, i.to) : j.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n));
		}
		a && (n ||= t.ranges.slice(), n[r] = a);
	}
	return n ? j.create(n, t.mainIndex) : t;
}
function od(e, t, n) {
	let r = id(e.state.facet(ml).map((t) => t(e)), n.from, t.head > n.from ? -1 : 1);
	return r == n.from ? n : j.cursor(r, r < n.from ? 1 : -1);
}
var sd = class {
	constructor(e, t) {
		this.pos = e, this.assoc = t;
	}
};
function cd(e, t, n, r) {
	let i = e.contentDOM.getBoundingClientRect(), a = i.top + e.viewState.paddingTop, { x: o, y: s } = t, c = s - a, l;
	for (;;) {
		if (c < 0) return new sd(0, 1);
		if (c > e.viewState.docHeight) return new sd(e.state.doc.length, -1);
		if (l = e.elementAtHeight(c), r == null) break;
		if (l.type == _o.Text) {
			if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to) break;
			let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1);
			if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a)) break;
		}
		let t = e.viewState.heightOracle.textHeight / 2;
		c = r > 0 ? l.bottom + t : l.top - t;
	}
	if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
		if (n) return null;
		if (l.type == _o.Text) {
			let t = function(e, t, n, r, i) {
				let a = Math.round((r - t.left) * e.defaultCharacterWidth);
				if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
					let t = e.viewState.heightOracle.textHeight, r = Math.floor((i - n.top - (e.defaultLineHeight - t) * .5) / t);
					a += r * e.viewState.heightOracle.lineLength;
				}
				let o = e.state.sliceDoc(n.from, n.to);
				return n.from + function(e, t, n, r) {
					for (let r = 0, i = 0;;) {
						if (i >= t) return r;
						if (r == e.length) break;
						i += e.charCodeAt(r) == 9 ? n - i % n : 1, r = gn(e, r);
					}
					return e.length;
				}(o, a, e.state.tabSize);
			}(e, i, l, o, s);
			return new sd(t, t == l.from ? 1 : -1);
		}
	}
	if (l.type != _o.Text) return c < (l.top + l.bottom) / 2 ? new sd(l.from, 1) : new sd(l.to, -1);
	let u = e.docView.lineAt(l.from, 2);
	return u && u.length == l.length || (u = e.docView.lineAt(l.from, -2)), new ld(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from);
}
var ld = class {
	constructor(e, t, n, r) {
		this.view = e, this.x = t, this.y = n, this.baseDir = r, this.line = null, this.spans = null;
	}
	bidiSpansAt(e) {
		return (!this.line || this.line.from > e || this.line.to < e) && (this.line = this.view.state.doc.lineAt(e), this.spans = this.view.bidiSpans(this.line)), this;
	}
	baseDirAt(e, t) {
		let { line: n, spans: r } = this.bidiSpansAt(e);
		return r[sc.find(r, e - n.from, -1, t)].level == this.baseDir;
	}
	dirAt(e, t) {
		let { line: n, spans: r } = this.bidiSpansAt(e);
		return r[sc.find(r, e - n.from, -1, t)].dir;
	}
	bidiIn(e, t) {
		let { spans: n, line: r } = this.bidiSpansAt(e);
		return n.length > 1 || n.length && (n[0].level != this.baseDir || n[0].to + r.from < t);
	}
	scan(e, t, n = !1) {
		let r = 0, i = e.length - 1, a = /* @__PURE__ */ new Set(), o = this.bidiIn(e[0], e[i]), s, c, l = -1, u = 1e9, d;
		for (; r < i;) {
			let n = i - r, f = r + i >> 1;
			e: if (a.has(f)) {
				for (let e = 1; e < n; e++) {
					let t = f + e;
					if (t >= i && (t -= n), !a.has(t)) {
						f = t;
						break e;
					}
				}
				break;
			}
			a.add(f);
			let p = t(f), m = 0;
			if (p) for (let e = 0; e < p.length; e++) {
				let t = p[e];
				if (!(t.width == 0 && p.length > 1)) {
					if (t.bottom < this.y) (!s || s.bottom < t.bottom) && (s = t), m = 1;
					else if (t.top > this.y) (!c || c.top > t.top) && (c = t), m = -1;
					else {
						let e = t.left > this.x ? this.x - t.left : t.right < this.x ? this.x - t.right : 0, n = Math.abs(e);
						n < u && (l = f, u = n, d = t), e && (m = e < 0 == (this.baseDir == L.LTR) ? -1 : 1);
					}
				}
			}
			m == -1 && (!o || this.baseDirAt(e[f], 1)) ? i = f : m == 1 && (!o || this.baseDirAt(e[f + 1], -1)) && (r = f + 1);
		}
		if (!d) {
			if (!c && !s) return {
				i: 0,
				after: !1
			};
			let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c;
			return this.y = (n.top + n.bottom) / 2, this.scan(e, t, !0);
		}
		if (u && !n) {
			let { top: n, bottom: r } = d;
			if (s && s.bottom > (n + n + r) / 3) return this.y = s.bottom - 1, this.scan(e, t, !0);
			if (c && c.top < (n + r + r) / 3) return this.y = c.top + 1, this.scan(e, t, !0);
		}
		let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == L.LTR;
		return {
			i: l,
			after: this.x > (d.left + d.right) / 2 == f
		};
	}
	scanText(e, t) {
		let n = [];
		for (let r = 0; r < e.length; r = gn(e.text, r)) n.push(t + r);
		n.push(t + e.length);
		let r = this.scan(n, (r) => {
			let i = n[r] - t, a = n[r + 1] - t;
			return ys(e.dom, i, a).getClientRects();
		});
		return r.after ? new sd(n[r.i + 1], -1) : new sd(n[r.i], 1);
	}
	scanTile(e, t) {
		if (!e.length) return new sd(t, 1);
		if (e.children.length == 1) {
			let n = e.children[0];
			if (n.isText()) return this.scanText(n, t);
			if (n.isComposite()) return this.scanTile(n, t);
		}
		let n = [t];
		for (let r = 0, i = t; r < e.children.length; r++) n.push(i += e.children[r].length);
		let r = this.scan(n, (t) => {
			let n = e.children[t];
			return n.flags & 48 ? null : (wo(n.dom) ? n.dom : ys(n.dom, 0, n.length)).getClientRects();
		}), i = e.children[r.i], a = n[r.i];
		return i.isText() ? this.scanText(i, a) : i.isComposite() ? this.scanTile(i, a) : r.after ? new sd(n[r.i + 1], -1) : new sd(a, 1);
	}
}, ud = "￿", dd = class {
	constructor(e, t) {
		this.points = e, this.text = "", this.afterBreak = !0, this.lineSeparator = t.state.facet(gi.lineSeparator), this.top = t.contentDOM;
	}
	append(e) {
		this.text += e, e.length && (this.afterBreak = !1);
	}
	lineBreak() {
		this.text += ud, this.afterBreak = !0;
	}
	readRange(e, t, n) {
		for (let r = e; r;) if (t) {
			let e = r.nextSibling;
			if (!e) {
				r = r.parentNode;
				let e = Tl.get(r);
				if (e && !e.parent) break;
				this.findPointAtEnd(r), (e ? e.breakAfter : as(r)) && !this.isAtDocEnd(r) && this.lineBreak();
			} else if (e == n) break;
			else r = e, t = !1;
		} else {
			this.findPointBefore(r);
			let e = Tl.get(r), i = e && e.overrideDOMText;
			if (i != null) {
				this.findPointInside(r, i.length);
				for (let e = i.iter(); !e.next().done;) e.lineBreak ? this.lineBreak() : this.append(e.value);
			} else if (To(r)) this.readTextNode(r);
			else if (r.nodeName == "BR") r.nextSibling && this.lineBreak();
			else if (wo(r)) {
				(e ? e.isBlock() : as(r)) && !this.afterBreak && this.lineBreak();
				let t = r.firstChild;
				if (t) {
					if (t == n) break;
					r = t;
					continue;
				}
				(e ? e.breakAfter : as(r) && !this.isAtDocEnd(r)) && this.lineBreak();
			}
			t = !0;
		}
		return this;
	}
	readTextNode(e) {
		let t = e.nodeValue;
		for (let n of this.points) n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length));
		for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g;;) {
			let i = -1, a = 1, o;
			if (this.lineSeparator ? (i = t.indexOf(this.lineSeparator, n), a = this.lineSeparator.length) : (o = r.exec(t)) && (i = o.index, a = o[0].length), this.append(t.slice(n, i < 0 ? t.length : i)), i < 0) break;
			if (this.lineBreak(), a > 1) for (let t of this.points) t.node == e && t.pos > this.text.length && (t.pos -= a - 1);
			n = i + a;
		}
	}
	findPointBefore(e) {
		let t = e.parentNode;
		for (let n of this.points) n.node == t && t.childNodes[n.offset] == e && (n.pos = this.text.length);
	}
	findPointAtEnd(e) {
		for (let t of this.points) t.node == e && t.offset == e.childNodes.length && (t.pos = this.text.length);
	}
	findPointInside(e, t) {
		for (let n of this.points) (To(e) ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (fd(e, n.node, n.offset) ? t : 0));
	}
	isAtDocEnd(e) {
		let t;
		e: for (let n = e;;) {
			let e = n.nextSibling;
			for (; !e;) {
				let t = n.parentNode;
				if (!t || t == this.top) break e;
				n = t, e = n.nextSibling;
			}
			let r = Tl.get(e);
			if (!r?.isWidget()) return !1;
			r && (t ||= []).push(r), n = e;
		}
		return !(t && t.some((e) => e.overrideDOMText?.length));
	}
};
function fd(e, t, n) {
	for (;;) {
		if (!t || n < ss(t)) return !1;
		if (t == e) return !0;
		n = is(t) + 1, t = t.parentNode;
	}
}
var pd = class {
	constructor(e, t) {
		this.node = e, this.offset = t, this.pos = -1;
	}
}, md = class {
	constructor(e, t, n, r) {
		this.typeOver = r, this.bounds = null, this.text = "", this.domChanged = t > -1;
		let { impreciseHead: i, impreciseAnchor: a } = e.docView, o = e.state.selection;
		if (e.state.readOnly && t > -1) this.newSel = null;
		else if (t > -1 && (this.bounds = function(e, t, n) {
			let r = null, i = null, a = (e, o) => {
				for (let s = 0; s < e.children.length && !i; s++) {
					let c = e.children[s], l = o + c.length;
					c.dom.parentNode == e.dom && (l < t ? r = c : o > n ? i = c : (o < t || l > n) && a(c, o)), o = l + c.breakAfter;
				}
			};
			return a(e, 0), {
				from: r ? r.posAtEnd + r.breakAfter : 0,
				to: i ? i.posAtStart : e.length,
				startDOM: r ? r.dom : null,
				endDOM: i ? i.dom : null
			};
		}(e.docView.tile, t, n))) {
			let t = i || a ? [] : function(e) {
				let t = [];
				if (e.root.activeElement != e.contentDOM) return t;
				let { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a } = e.observer.selectionRange;
				return n && (t.push(new pd(n, r)), i != n || a != r) && t.push(new pd(i, a)), t;
			}(e), n = new dd(t, e);
			this.bounds.startDOM ? n.readRange(this.bounds.startDOM, !0, this.bounds.endDOM) : e.contentDOM.firstChild && n.readRange(e.contentDOM.firstChild, !1, this.bounds.endDOM), this.text = n.text, this.newSel = function(e, t) {
				if (e.length == 0) return null;
				let n = e[0].pos, r = e.length == 2 ? e[1].pos : n;
				return n < 0 || r < 0 ? null : n == r ? j.create([j.cursor(r + t, -1)]) : j.single(n + t, r + t);
			}(t, this.bounds.from);
		} else {
			let t = e.observer.selectionRange, n = i && i.node == t.focusNode && i.offset == t.focusOffset || !es(e.contentDOM, t.focusNode) ? o.main.head : e.docView.posFromDOM(t.focusNode, t.focusOffset), r = a && a.node == t.anchorNode && a.offset == t.anchorOffset || !es(e.contentDOM, t.anchorNode) ? o.main.anchor : e.docView.posFromDOM(t.anchorNode, t.anchorOffset), s = e.viewport;
			if ((F.ios || F.chrome) && n != r && Math.min(n, r) <= o.main.from && Math.max(n, r) >= o.main.to && (s.from > 0 || s.to < e.state.doc.length)) {
				let t = Math.min(n, r), i = Math.max(n, r), a = s.from - t, c = s.to - i;
				a != 0 && a != 1 && t != 0 || c != 0 && c != -1 && i != e.state.doc.length || r == o.main.anchor && !o.main.empty || (n = 0, r = e.state.doc.length);
			}
			if (e.inputState.composing > -1 && o.ranges.length > 1) this.newSel = o.replaceRange(j.range(r, n));
			else if (e.lineWrapping && r == n && !(o.main.empty && o.main.head == n) && e.inputState.lastTouchTime > Date.now() - 100) {
				let t = e.coordsAtPos(n, -1), r = 0;
				t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1), this.newSel = j.create([j.cursor(n, r)]);
			} else this.newSel = j.single(r, n);
		}
	}
};
function hd(e, t) {
	let n, { newSel: r } = t, { state: i } = e, a = i.selection.main, o = e.inputState.lastKeyTime > Date.now() - 100 ? e.inputState.lastKeyCode : -1;
	if (t.bounds) {
		let { from: e, to: r } = t.bounds, s = a.from, c = null;
		(o === 8 || F.android && t.text.length < r - e) && (s = a.to, c = "end");
		let l = i.doc.sliceString(e, r, ud), u, d;
		!a.empty && a.from >= e && a.to <= r && (t.typeOver || l != t.text) && l.slice(0, a.from - e) == t.text.slice(0, a.from - e) && l.slice(a.to - e) == t.text.slice(u = t.text.length - (l.length - (a.to - e))) ? n = {
			from: a.from,
			to: a.to,
			insert: A.of(t.text.slice(a.from - e, u).split(ud))
		} : (d = _d(l, t.text, s - e, c)) && (F.chrome && o == 13 && d.toB == d.from + 2 && t.text.slice(d.from, d.toB) == "￿￿" && d.toB--, n = {
			from: e + d.from,
			to: e + d.toA,
			insert: A.of(t.text.slice(d.from, d.toB).split(ud))
		});
	} else r && (!e.hasFocus && i.facet(il) || vd(r, a)) && (r = null);
	if (!n && !r) return !1;
	if ((F.mac || F.android) && n && n.from == n.to && n.from == a.head - 1 && /^\. ?$/.test(n.insert.toString()) && e.contentDOM.getAttribute("autocorrect") == "off" ? (r && n.insert.length == 2 && (r = j.single(r.main.anchor - 1, r.main.head - 1)), n = {
		from: n.from,
		to: n.to,
		insert: A.of([n.insert.toString().replace(".", " ")])
	}) : i.doc.lineAt(a.from).to < a.to && e.docView.lineHasWidget(a.to) && e.inputState.insertingTextAt > Date.now() - 50 ? n = {
		from: a.from,
		to: a.to,
		insert: i.toText(e.inputState.insertingText)
	} : F.chrome && n && n.from == n.to && n.from == a.head && n.insert.toString() == "\n " && e.lineWrapping && (r &&= j.single(r.main.anchor - 1, r.main.head - 1), n = {
		from: a.from,
		to: a.to,
		insert: A.of([" "])
	}), n) return gd(e, n, r, o);
	if (r && !vd(r, a)) {
		let t = !1, n = "select";
		return e.inputState.lastSelectionTime > Date.now() - 50 && (e.inputState.lastSelectionOrigin == "select" && (t = !0), (n = e.inputState.lastSelectionOrigin) == "select.pointer" && (r = ad(i.facet(ml).map((t) => t(e)), r))), e.dispatch({
			selection: r,
			scrollIntoView: t,
			userEvent: n
		}), !0;
	}
	return !1;
}
function gd(e, t, n, r = -1) {
	if (F.ios && e.inputState.flushIOSKey(t)) return !0;
	let i = e.state.selection.main;
	if (F.android && (t.to == i.to && (t.from == i.from || t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == " ") && t.insert.length == 1 && t.insert.lines == 2 && bs(e.contentDOM, "Enter", 13) || (t.from == i.from - 1 && t.to == i.to && t.insert.length == 0 || r == 8 && t.insert.length < t.to - t.from && t.to > i.head) && bs(e.contentDOM, "Backspace", 8) || t.from == i.from && t.to == i.to + 1 && t.insert.length == 0 && bs(e.contentDOM, "Delete", 46))) return !0;
	let a = t.insert.toString();
	e.inputState.composing >= 0 && e.inputState.composing++;
	let o, s = () => o ||= function(e, t, n) {
		let r, i = e.state, a = i.selection.main, o = -1;
		if (t.from == t.to && t.from < a.from || t.from > a.to) {
			let n = t.from < a.from ? -1 : 1, r = n < 0 ? a.from : a.to, s = id(i.facet(ml).map((t) => t(e)), r, n);
			t.from == s && (o = s);
		}
		if (o > -1) r = {
			changes: t,
			selection: j.cursor(t.from + t.insert.length, -1)
		};
		else if (t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!n || n.main.empty && n.main.from == t.from + t.insert.length) && e.inputState.composing < 0) {
			let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : "", o = a.to > t.to ? i.sliceDoc(t.to, a.to) : "";
			r = i.replaceSelection(e.state.toText(n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o));
		} else {
			let o = i.changes(t), s = n && n.main.to <= o.newLength ? n.main : void 0;
			if (i.selection.ranges.length > 1 && (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
				let c = e.state.sliceDoc(t.from, t.to), l, u = n && Tu(e, n.main.head);
				if (u) {
					let e = t.insert.length - (t.to - t.from);
					l = {
						from: u.from,
						to: u.to - e
					};
				} else l = e.state.doc.lineAt(a.head);
				let d = a.to - t.to;
				r = i.changeByRange((n) => {
					if (n.from == a.from && n.to == a.to) return {
						changes: o,
						range: s || n.map(o)
					};
					let r = n.to - d, u = r - c.length;
					if (e.state.sliceDoc(u, r) != c || r >= l.from && u <= l.to) return { range: n };
					let f = i.changes({
						from: u,
						to: r,
						insert: t.insert
					}), p = n.to - a.to;
					return {
						changes: f,
						range: s ? j.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p)) : n.map(f)
					};
				});
			} else r = {
				changes: o,
				selection: s && i.selection.replaceRange(s)
			};
		}
		let s = "input.type";
		return (e.composing || e.inputState.compositionPendingChange && e.inputState.compositionEndedAt > Date.now() - 50) && (e.inputState.compositionPendingChange = !1, s += ".compose", e.inputState.compositionFirstChange && (s += ".start", e.inputState.compositionFirstChange = !1)), i.update(r, {
			userEvent: s,
			scrollIntoView: !0
		});
	}(e, t, n);
	return e.state.facet(bc).some((n) => n(e, t.from, t.to, a, s)) || e.dispatch(s()), !0;
}
function _d(e, t, n, r) {
	let i = Math.min(e.length, t.length), a = 0;
	for (; a < i && e.charCodeAt(a) == t.charCodeAt(a);) a++;
	if (a == i && e.length == t.length) return null;
	let o = e.length, s = t.length;
	for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1);) o--, s--;
	if (r == "end") {
		let e = Math.max(0, a - Math.min(o, s));
		n -= o + e - a;
	}
	if (o < a && e.length < t.length) {
		let e = n <= a && n >= o ? a - n : 0;
		a -= e, s = a + (s - o), o = a;
	} else if (s < a) {
		let e = n <= a && n >= s ? a - n : 0;
		a -= e, o = a + (o - s), s = a;
	}
	return {
		from: a,
		toA: o,
		toB: s
	};
}
function vd(e, t) {
	return t.head == e.main.head && t.anchor == e.main.anchor;
}
var yd = class {
	setSelectionOrigin(e) {
		this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now();
	}
	constructor(e) {
		this.view = e, this.lastKeyCode = 0, this.lastKeyTime = 0, this.touchActive = !1, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.lastIOSMomentumScroll = 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.androidSelection = -1, this.androidSelectionNeedsFlush = !1, this.contentOffset = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = e.hasFocus, F.safari && e.contentDOM.addEventListener("input", () => null), F.gecko && function(e) {
			vf.has(e) || (vf.add(e), e.addEventListener("copy", () => {}), e.addEventListener("cut", () => {}));
		}(e.contentDOM.ownerDocument);
	}
	handleEvent(e) {
		(function(e, t) {
			if (!t.bubbles) return !0;
			if (t.defaultPrevented) return !1;
			for (let n = t.target, r; n != e.contentDOM; n = n.parentNode) if (!n || n.nodeType == 11 || (r = Tl.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t)) return !1;
			return !0;
		})(this.view, e) && !this.ignoreDuringComposition(e) && (e.type == "keydown" && this.keydown(e) || (this.view.updateState == 0 ? this.runHandlers(e.type, e) : Promise.resolve().then(() => this.runHandlers(e.type, e))));
	}
	runHandlers(e, t) {
		let n = this.handlers[e];
		if (n) {
			for (let e of n.observers) e(this.view, t);
			for (let e of n.handlers) {
				if (t.defaultPrevented) break;
				if (e(this.view, t)) {
					t.preventDefault();
					break;
				}
			}
		}
	}
	ensureHandlers(e) {
		let t = function(e) {
			let t = Object.create(null);
			function n(e) {
				return t[e] || (t[e] = {
					observers: [],
					handlers: []
				});
			}
			for (let t of e) {
				let e = t.spec, r = e && e.plugin.domEventHandlers, i = e && e.plugin.domEventObservers;
				if (r) for (let e in r) {
					let i = r[e];
					i && n(e).handlers.push(bd(t.value, i));
				}
				if (i) for (let e in i) {
					let r = i[e];
					r && n(e).observers.push(bd(t.value, r));
				}
			}
			for (let e in ef) n(e).handlers.push(ef[e]);
			for (let e in tf) n(e).observers.push(tf[e]);
			return t;
		}(e), n = this.handlers, r = this.view.contentDOM;
		for (let e in t) if (e != "scroll") {
			let i = !t[e].handlers.length, a = n[e];
			a && i != !a.handlers.length && (r.removeEventListener(e, this.handleEvent), a = null), a || r.addEventListener(e, this.handleEvent, { passive: i });
		}
		for (let e in n) e != "scroll" && !t[e] && r.removeEventListener(e, this.handleEvent);
		this.handlers = t;
	}
	keydown(e) {
		if (this.lastKeyCode = e.keyCode, this.lastKeyTime = Date.now(), this.composing >= 0 && e.isComposing === !1 && _f(this.view), e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
		if (this.tabFocusMode > 0 && e.keyCode != 27 && Cd.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1), F.android && F.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8)) return this.view.observer.delayAndroidKey(e.key, e.keyCode), !0;
		if (F.ios && !e.synthetic && !e.altKey && !e.metaKey && (xd.some((t) => t.keyCode == e.keyCode) && !e.ctrlKey || Sd.indexOf(e.key) > -1 && e.ctrlKey)) {
			let t = {
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				metaKey: e.metaKey,
				shiftKey: e.shiftKey
			};
			t.shiftKey && F.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && function(e) {
				return e.visualViewport ? e.visualViewport.height * e.visualViewport.scale / e.document.documentElement.clientHeight < .85 : !1;
			}(this.view.win) && (t.shiftKey = !1);
			let n = this.pendingIOSKey = {
				key: e.key,
				keyCode: e.keyCode,
				mods: t
			};
			return setTimeout(() => {
				this.pendingIOSKey == n && this.flushIOSKey();
			}, 50), !0;
		}
		return e.keyCode != 229 && this.view.observer.forceFlush(), !1;
	}
	flushIOSKey(e) {
		let t = this.pendingIOSKey;
		return !t || this.view.observer.pendingRecords().length || t.key == "Enter" && e && e.from < e.to && /^\S+$/.test(e.insert.toString()) ? !1 : (this.pendingIOSKey = void 0, bs(this.view.contentDOM, t.key, t.keyCode, t.mods));
	}
	offsetContentBy(e, t) {
		this.contentOffset ? this.contentOffset.offset += e : this.contentOffset = {
			offset: e,
			scroller: t,
			timeout: 0
		}, this.view.scrollDOM.style.setProperty("--scroll-offset", -e + "px"), this.scheduleContentOffsetClear();
	}
	scheduleContentOffsetClear() {
		this.contentOffset && (this.view.win.clearTimeout(this.contentOffset.timeout), this.contentOffset.timeout = this.view.win.setTimeout(() => this.clearContentOffset(), 300));
	}
	clearContentOffset() {
		let e = this.contentOffset;
		e && (this.contentOffset = null, this.view.win.clearTimeout(e.timeout), this.view.scrollDOM.style.removeProperty("--scroll-offset"), e.scroller ? e.scroller.scrollTop += e.offset : this.view.win.scrollBy(0, e.offset));
	}
	ignoreDuringComposition(e) {
		return !/^key/.test(e.type) || e.synthetic ? !1 : this.composing > 0 ? !0 : F.safari && !F.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100 ? (this.compositionPendingKey = !1, !0) : !1;
	}
	startMouseSelection(e) {
		this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e;
	}
	update(e) {
		this.view.observer.update(e), this.mouseSelection && this.mouseSelection.update(e), this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)), e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0);
	}
	destroy() {
		this.mouseSelection && this.mouseSelection.destroy(), this.contentOffset && this.view.win.clearTimeout(this.contentOffset.timeout);
	}
	scheduleAndroidSelectionEnd() {
		this.view.win.clearTimeout(this.androidSelection), this.androidSelection = this.view.win.setTimeout(() => this.endAndroidSelection(), 1e3);
	}
	endAndroidSelection() {
		this.androidSelection > -1 && (this.view.win.clearTimeout(this.androidSelection), this.androidSelection = -1, this.androidSelectionNeedsFlush && (this.androidSelectionNeedsFlush = !1, this.view.docView.updateSelection(!0)));
	}
};
function bd(e, t) {
	return (n, r) => {
		try {
			return t.call(e, r, n);
		} catch (e) {
			rl(n.state, e);
		}
	};
}
var xd = [
	{
		key: "Backspace",
		keyCode: 8,
		inputType: "deleteContentBackward"
	},
	{
		key: "Enter",
		keyCode: 13,
		inputType: "insertParagraph"
	},
	{
		key: "Enter",
		keyCode: 13,
		inputType: "insertLineBreak"
	},
	{
		key: "Delete",
		keyCode: 46,
		inputType: "deleteContentForward"
	}
], Sd = "dthko", Cd = [
	16,
	17,
	18,
	20,
	91,
	92,
	224,
	225
], wd = 6;
function Td(e) {
	return Math.max(0, e) * .7 + 8;
}
var Ed = class {
	constructor(e, t, n, r) {
		this.view = e, this.startEvent = t, this.style = n, this.mustSelect = r, this.scrollSpeed = {
			x: 0,
			y: 0
		}, this.scrolling = -1, this.lastEvent = t, this.scrollParents = fs(e.contentDOM), this.atoms = e.state.facet(ml).map((t) => t(e));
		let i = e.contentDOM.ownerDocument;
		i.addEventListener("mousemove", this.move = this.move.bind(this)), i.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = t.shiftKey, this.multiple = e.state.facet(gi.allowMultipleSelections) && function(e, t) {
			let n = e.state.facet(hc);
			return n.length ? n[0](t) : F.mac ? t.metaKey : t.ctrlKey;
		}(e, t), this.dragging = function(e, t) {
			let { main: n } = e.state.selection;
			if (n.empty) return !1;
			let r = Eo(e.root);
			if (!r || r.rangeCount == 0) return !0;
			let i = r.getRangeAt(0).getClientRects();
			for (let e = 0; e < i.length; e++) {
				let n = i[e];
				if (n.left <= t.clientX && n.right >= t.clientX && n.top <= t.clientY && n.bottom >= t.clientY) return !0;
			}
			return !1;
		}(e, t) && df(t) == 1 ? null : !1;
	}
	start(e) {
		this.dragging === !1 && this.select(e);
	}
	move(e) {
		if (e.buttons == 0) return this.destroy();
		if (this.dragging || this.dragging == null && function(e, t) {
			return Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY));
		}(this.startEvent, e) < 10) return;
		this.select(this.lastEvent = e);
		let t = 0, n = 0, r = 0, i = 0, a = this.view.win.innerWidth, o = this.view.win.innerHeight;
		this.scrollParents.x && ({left: r, right: a} = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({top: i, bottom: o} = this.scrollParents.y.getBoundingClientRect());
		let s = ls({
			left: r,
			right: a,
			top: i,
			bottom: o
		}, bl(this.view));
		e.clientX <= s.left + wd ? t = -Td(s.left - e.clientX) : e.clientX >= s.right - wd && (t = Td(e.clientX - s.right)), e.clientY <= s.top + wd ? n = -Td(s.top - e.clientY) : e.clientY >= s.bottom - wd && (n = Td(e.clientY - s.bottom)), this.setScrollSpeed(t, n);
	}
	up(e) {
		this.dragging ?? this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy();
	}
	destroy() {
		this.setScrollSpeed(0, 0);
		let e = this.view.contentDOM.ownerDocument;
		e.removeEventListener("mousemove", this.move), e.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null;
	}
	setScrollSpeed(e, t) {
		this.scrollSpeed = {
			x: e,
			y: t
		}, e || t ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1);
	}
	scroll() {
		let { x: e, y: t } = this.scrollSpeed;
		e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0), t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0), (e || t) && this.view.win.scrollBy(e, t), this.dragging === !1 && this.select(this.lastEvent);
	}
	select(e) {
		let { view: t } = this, n = ad(this.atoms, this.style.get(e, this.extend, this.multiple));
		(this.mustSelect || !n.eq(t.state.selection, this.dragging === !1)) && this.view.dispatch({
			selection: n,
			userEvent: "select.pointer"
		}), this.mustSelect = !1;
	}
	update(e) {
		e.transactions.some((e) => e.isUserEvent("input.type")) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20);
	}
}, ef = /*@__PURE__*/ Object.create(null), tf = /*@__PURE__*/ Object.create(null), nf = F.ie && F.ie_version < 15 || F.ios && F.webkit_version < 604;
function rf(e, t, n) {
	for (let r of e.facet(t)) n = r(n, e);
	return n;
}
function af(e, t) {
	t = rf(e.state, Sc, t);
	let { state: n } = e, r, i = 1, a = n.toText(t), o = a.lines == n.selection.ranges.length;
	if (pf != null && n.selection.ranges.every((e) => e.empty) && pf == a.toString()) {
		let e = -1;
		r = n.changeByRange((r) => {
			let s = n.doc.lineAt(r.from);
			if (s.from == e) return { range: r };
			e = s.from;
			let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak);
			return {
				changes: {
					from: s.from,
					insert: c
				},
				range: j.cursor(r.from + c.length, -1)
			};
		});
	} else r = o ? n.changeByRange((e) => {
		let t = a.line(i++);
		return {
			changes: {
				from: e.from,
				to: e.to,
				insert: t.text
			},
			range: j.cursor(e.from + t.length, -1)
		};
	}) : n.replaceSelection(a);
	e.dispatch(r, {
		userEvent: "input.paste",
		scrollIntoView: !0
	});
}
tf.scroll = (e) => {
	let t = e.inputState;
	t.lastScrollTop = e.scrollDOM.scrollTop, t.lastScrollLeft = e.scrollDOM.scrollLeft, F.ios && (t.touchActive || (t.lastIOSMomentumScroll = Date.now()), e.inputState.scheduleContentOffsetClear());
}, tf.wheel = tf.mousewheel = (e) => {
	e.inputState.lastWheelEvent = Date.now();
}, ef.keydown = (e, t) => (e.inputState.setSelectionOrigin("select"), t.keyCode == 27 && e.inputState.tabFocusMode != 0 && (e.inputState.tabFocusMode = Date.now() + 2e3), !1), tf.touchstart = (e, t) => {
	let n = e.inputState, r = t.targetTouches[0];
	n.touchActive = !0, n.lastTouchTime = Date.now(), r && (n.lastTouchX = r.clientX, n.lastTouchY = r.clientY), n.setSelectionOrigin("select.pointer");
}, tf.touchmove = (e) => {
	e.inputState.setSelectionOrigin("select.pointer");
}, tf.touchend = tf.touchcancel = (e, t) => {
	e.inputState.touchActive = !1;
}, ef.mousedown = (e, t) => {
	if (e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3) return !1;
	let n = null;
	for (let r of e.state.facet(_c)) if (n = r(e, t)) break;
	!n && t.button == 0 && (n = function(e, t) {
		let n = e.posAndSideAtCoords({
			x: t.clientX,
			y: t.clientY
		}, !1), r = df(t), i = e.state.selection;
		return {
			update(e) {
				e.docChanged && (n.pos = e.changes.mapPos(n.pos), i = i.map(e.changes));
			},
			get(t, a, o) {
				let s = e.posAndSideAtCoords({
					x: t.clientX,
					y: t.clientY
				}, !1), c, l = of(e, s.pos, s.assoc, r);
				if (n.pos != s.pos && !a) {
					let t = of(e, n.pos, n.assoc, r), i = Math.min(t.from, l.from), a = Math.max(t.to, l.to);
					l = i < l.from ? j.range(i, a, l.assoc) : j.range(a, i, l.assoc);
				}
				return a ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc)) : o && r == 1 && i.ranges.length > 1 && (c = function(e, t) {
					for (let n = 0; n < e.ranges.length; n++) {
						let { from: r, to: i } = e.ranges[n];
						if (r <= t && i >= t) return j.create(e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)), e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n));
					}
					return null;
				}(i, s.pos)) ? c : o ? i.addRange(l) : j.create([l]);
			}
		};
	}(e, t));
	let { hasFocus: r } = e;
	if (n) {
		e.inputState.startMouseSelection(new Ed(e, t, n, !r)), r || e.observer.ignore(() => {
			_s(e.contentDOM);
			let t = e.root.activeElement;
			t && !t.contains(e.contentDOM) && t.blur();
		});
		let i = e.inputState.mouseSelection;
		if (i) return i.start(t), i.dragging === !1;
	} else !r && t.button == 2 && !e.state.selection.main.empty && e.focus(), e.inputState.setSelectionOrigin("select.pointer");
	return !1;
};
function of(e, t, n, r) {
	if (r == 1) return j.cursor(t, n);
	if (r == 2) return td(e.state, t, n);
	{
		let r = e.docView.lineAt(t, n), i = e.state.doc.lineAt(r ? r.posAtEnd : t), a = r ? r.posAtStart : i.from, o = r ? r.posAtEnd : i.to;
		return o < e.state.doc.length && o == i.to && o++, j.undirectionalRange(a, o);
	}
}
var sf = F.ie && F.ie_version <= 11, cf = null, lf = 0, uf = 0;
function df(e) {
	if (!sf) return e.detail;
	let t = cf, n = uf;
	return cf = e, uf = Date.now(), lf = !t || n > Date.now() - 400 && Math.abs(t.clientX - e.clientX) < 2 && Math.abs(t.clientY - e.clientY) < 2 ? (lf + 1) % 3 : 1;
}
function ff(e, t, n, r) {
	if (!(n = rf(e.state, Sc, n))) return;
	let i = e.posAtCoords({
		x: t.clientX,
		y: t.clientY
	}, !1), { draggedContent: a } = e.inputState, o = r && a && function(e, t) {
		let n = e.state.facet(gc);
		return n.length ? n[0](t) : F.mac ? !t.altKey : !t.ctrlKey;
	}(e, t) ? {
		from: a.from,
		to: a.to
	} : null, s = {
		from: i,
		insert: n
	}, c = e.state.changes(o ? [o, s] : s);
	e.focus(), e.dispatch({
		changes: c,
		selection: {
			anchor: c.mapPos(i, -1),
			head: c.mapPos(i, 1)
		},
		userEvent: o ? "move.drop" : "input.drop"
	}), e.inputState.draggedContent = null;
}
ef.dragstart = (e, t) => {
	let { selection: { main: n } } = e.state;
	if (t.target.draggable) {
		let r = e.docView.tile.nearest(t.target);
		if (r && r.isWidget()) {
			let e = r.posAtStart, t = e + r.length;
			(e >= n.to || t <= n.from) && (n = j.undirectionalRange(e, t));
		}
	}
	let { inputState: r } = e;
	return r.mouseSelection && (r.mouseSelection.dragging = !0), r.draggedContent = n, t.dataTransfer && (t.dataTransfer.setData("Text", rf(e.state, Cc, e.state.sliceDoc(n.from, n.to))), t.dataTransfer.effectAllowed = "copyMove"), !1;
}, ef.dragend = (e) => (e.inputState.draggedContent = null, !1), ef.drop = (e, t) => {
	if (!t.dataTransfer) return !1;
	if (e.state.readOnly) return !0;
	let n = t.dataTransfer.files;
	if (n && n.length) {
		let r = Array(n.length), i = 0, a = () => {
			++i == n.length && ff(e, t, r.filter((e) => e != null).join(e.state.lineBreak), !1);
		};
		for (let e = 0; e < n.length; e++) {
			let t = new FileReader();
			t.onerror = a, t.onload = () => {
				/[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result), a();
			}, t.readAsText(n[e]);
		}
		return !0;
	}
	{
		let n = t.dataTransfer.getData("Text");
		if (n) return ff(e, t, n, !0), !0;
	}
	return !1;
}, ef.paste = (e, t) => {
	if (e.state.readOnly) return !0;
	e.observer.flush();
	let n = nf ? null : t.clipboardData;
	return n ? (af(e, n.getData("text/plain") || n.getData("text/uri-list")), !0) : (function(e) {
		let t = e.dom.parentNode;
		if (!t) return;
		let n = t.appendChild(document.createElement("textarea"));
		n.style.cssText = "position: fixed; left: -10000px; top: 10px", n.focus(), setTimeout(() => {
			e.focus(), n.remove(), af(e, n.value);
		}, 50);
	}(e), !1);
};
var pf = null;
ef.copy = ef.cut = (e, t) => {
	if (!ts(e.contentDOM, e.observer.selectionRange)) return !1;
	let { text: n, ranges: r, linewise: i } = function(e) {
		let t = [], n = [], r = !1;
		for (let r of e.selection.ranges) r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r));
		if (!t.length) {
			let i = -1;
			for (let { from: r } of e.selection.ranges) {
				let a = e.doc.lineAt(r);
				a.number > i && (t.push(a.text), n.push({
					from: a.from,
					to: Math.min(e.doc.length, a.to + 1)
				})), i = a.number;
			}
			r = !0;
		}
		return {
			text: rf(e, Cc, t.join(e.lineBreak)),
			ranges: n,
			linewise: r
		};
	}(e.state);
	if (!n && !i) return !1;
	pf = i ? n : null, t.type == "cut" && !e.state.readOnly && e.dispatch({
		changes: r,
		scrollIntoView: !0,
		userEvent: "delete.cut"
	});
	let a = nf ? null : t.clipboardData;
	return a ? (a.clearData(), a.setData("text/plain", n), !0) : (function(e, t) {
		let n = e.dom.parentNode;
		if (!n) return;
		let r = n.appendChild(document.createElement("textarea"));
		r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.value = t, r.focus(), r.selectionEnd = t.length, r.selectionStart = 0, setTimeout(() => {
			r.remove(), e.focus();
		}, 50);
	}(e, n), !1);
};
var mf = /*@__PURE__*/ ri.define();
function hf(e, t) {
	let n = [];
	for (let r of e.facet(xc)) {
		let i = r(e, t);
		i && n.push(i);
	}
	return n.length ? e.update({
		effects: n,
		annotations: mf.of(!0)
	}) : null;
}
function gf(e) {
	setTimeout(() => {
		let t = e.hasFocus;
		if (t != e.inputState.notifiedFocused) {
			let n = hf(e.state, t);
			n ? e.dispatch(n) : e.update([]);
		}
	}, 10);
}
tf.focus = (e) => {
	e.inputState.lastFocusTime = Date.now(), !e.scrollDOM.scrollTop && (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) && (e.scrollDOM.scrollTop = e.inputState.lastScrollTop, e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft), gf(e);
}, tf.blur = (e) => {
	e.observer.clearSelectionRange(), gf(e);
}, tf.compositionstart = tf.compositionupdate = (e, t) => {
	if (!e.observer.editContext && (e.inputState.compositionFirstChange ?? (e.inputState.compositionFirstChange = !0), e.inputState.composing < 0)) {
		let { main: t } = e.state.selection;
		!t.empty && e.lineBlockAt(t.from).from != e.lineBlockAt(t.to).from && !e.state.readOnly && e.dispatch({
			changes: e.state.selection.ranges.filter((e) => !e.empty).map((e) => ({
				from: e.from,
				to: e.to
			})),
			userEvent: "input"
		}), e.inputState.composing = 0;
	}
};
var _f = tf.compositionend = (e) => {
	e.observer.editContext || (e.inputState.composing = -1, e.inputState.compositionEndedAt = Date.now(), e.inputState.compositionPendingKey = !0, e.inputState.compositionPendingChange = e.observer.pendingRecords().length > 0, e.inputState.compositionFirstChange = null, F.chrome && F.android ? e.observer.flushSoon() : e.inputState.compositionPendingChange ? Promise.resolve().then(() => e.observer.flush()) : setTimeout(() => {
		e.inputState.composing < 0 && e.docView.hasComposition && e.update([]);
	}, 50));
};
tf.contextmenu = (e) => {
	e.inputState.endAndroidSelection(), e.inputState.lastContextMenu = Date.now();
}, ef.beforeinput = (e, t) => {
	if (e.inputState.composing >= 0 && t.isComposing === !1 && _f(e), (t.inputType == "insertText" || t.inputType == "insertCompositionText") && (e.inputState.insertingText = t.data, e.inputState.insertingTextAt = Date.now()), t.inputType == "insertReplacementText" && e.observer.editContext) {
		let n = t.dataTransfer?.getData("text/plain"), r = t.getTargetRanges();
		if (n && r.length) {
			let t = r[0];
			return gd(e, {
				from: e.posAtDOM(t.startContainer, t.startOffset),
				to: e.posAtDOM(t.endContainer, t.endOffset),
				insert: e.state.toText(n)
			}, null), !0;
		}
	}
	let n;
	if (F.chrome && F.android && (n = xd.find((e) => e.inputType == t.inputType)) && (e.observer.delayAndroidKey(n.key, n.keyCode), n.key == "Backspace" || n.key == "Delete")) {
		let t = window.visualViewport?.height || 0;
		setTimeout(() => {
			(window.visualViewport?.height || 0) > t + 10 && e.hasFocus && (e.contentDOM.blur(), e.focus());
		}, 100);
	}
	return F.ios && t.inputType == "deleteContentForward" && e.observer.flushSoon(), F.safari && t.inputType == "insertText" && e.inputState.composing >= 0 && setTimeout(() => tf.compositionend(e, t), 20), !1;
};
var vf = /*@__PURE__*/ new Set(), yf = [
	"pre-wrap",
	"normal",
	"pre-line",
	"break-spaces"
], bf = !1;
function xf() {
	bf = !1;
}
var Sf = class {
	constructor(e) {
		this.lineWrapping = e, this.doc = A.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30;
	}
	heightForGap(e, t) {
		let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1;
		return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * .5) / this.lineLength))), this.lineHeight * n;
	}
	heightForLine(e) {
		return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight;
	}
	setDoc(e) {
		return this.doc = e, this;
	}
	mustRefreshForWrapping(e) {
		return yf.indexOf(e) > -1 != this.lineWrapping;
	}
	mustRefreshForHeights(e) {
		let t = !1;
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = !0, this.heightSamples[Math.floor(r * 10)] = !0);
		}
		return t;
	}
	refresh(e, t, n, r, i, a) {
		let o = yf.indexOf(e) > -1, s = Math.abs(t - this.lineHeight) > .3 || this.lineWrapping != o;
		if (this.lineWrapping = o, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = i, s) {
			this.heightSamples = {};
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t < 0 ? e++ : this.heightSamples[Math.floor(t * 10)] = !0;
			}
		}
		return s;
	}
}, Cf = class {
	constructor(e, t) {
		this.from = e, this.heights = t, this.index = 0;
	}
	get more() {
		return this.index < this.heights.length;
	}
}, wf = class e {
	constructor(e, t, n, r, i) {
		this.from = e, this.length = t, this.top = n, this.height = r, this._content = i;
	}
	get type() {
		return typeof this._content == "number" ? _o.Text : Array.isArray(this._content) ? this._content : this._content.type;
	}
	get to() {
		return this.from + this.length;
	}
	get bottom() {
		return this.top + this.height;
	}
	get widget() {
		return this._content instanceof bo ? this._content.widget : null;
	}
	get widgetLineBreaks() {
		return typeof this._content == "number" ? this._content : 0;
	}
	join(t) {
		let n = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t]);
		return new e(this.from, this.length + t.length, this.top, this.height + t.height, n);
	}
}, z = /*@__PURE__*/ (function(e) {
	return e[e.ByPos = 0] = "ByPos", e[e.ByHeight = 1] = "ByHeight", e[e.ByPosNoHeight = 2] = "ByPosNoHeight", e;
})(z ||= {}), Tf = .001, Ef = class e {
	constructor(e, t, n = 2) {
		this.length = e, this.height = t, this.flags = n;
	}
	get outdated() {
		return (this.flags & 2) > 0;
	}
	set outdated(e) {
		this.flags = (e ? 2 : 0) | this.flags & -3;
	}
	setHeight(e) {
		this.height != e && (Math.abs(this.height - e) > Tf && (bf = !0), this.height = e);
	}
	replace(t, n, r) {
		return e.of(r);
	}
	decomposeLeft(e, t) {
		t.push(this);
	}
	decomposeRight(e, t) {
		t.push(this);
	}
	applyChanges(e, t, n, r) {
		let i = this, a = n.doc;
		for (let o = r.length - 1; o >= 0; o--) {
			let { fromA: s, toA: c, fromB: l, toB: u } = r[o], d = i.lineAt(s, z.ByPosNoHeight, n.setDoc(t), 0, 0), f = d.to >= c ? d : i.lineAt(c, z.ByPosNoHeight, n, 0, 0);
			for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA;) s = r[o - 1].fromA, l = r[o - 1].fromB, o--, s < d.from && (d = i.lineAt(s, z.ByPosNoHeight, n, 0, 0));
			l += d.from - s, s = d.from;
			let p = cp.build(n.setDoc(a), e, l, u);
			i = ep(i, i.replace(s, c, p));
		}
		return i.updateHeight(n, 0);
	}
	static empty() {
		return new rp(0, 0, 0);
	}
	static of(t) {
		if (t.length == 1) return t[0];
		let n = 0, r = t.length, i = 0, a = 0;
		for (;;) if (n == r) {
			if (i > a * 2) {
				let e = t[n - 1];
				e.break ? t.splice(--n, 1, e.left, null, e.right) : t.splice(--n, 1, e.left, e.right), r += 1 + e.break, i -= e.size;
			} else if (a > i * 2) {
				let e = t[r];
				e.break ? t.splice(r, 1, e.left, null, e.right) : t.splice(r, 1, e.left, e.right), r += 2 + e.break, a -= e.size;
			} else break;
		} else if (i < a) {
			let e = t[n++];
			e && (i += e.size);
		} else {
			let e = t[--r];
			e && (a += e.size);
		}
		let o = !1;
		return t[n - 1] == null ? (o = !0, n--) : t[n] ?? (o = !0, r++), new ap(e.of(t.slice(0, n)), o, e.of(t.slice(r)));
	}
};
function ep(e, t) {
	return e == t ? e : (e.constructor != t.constructor && (bf = !0), t);
}
Ef.prototype.size = 1;
var tp = /*@__PURE__*/ I.replace({}), np = class extends Ef {
	constructor(e, t, n) {
		super(e, t), this.deco = n, this.spaceAbove = 0;
	}
	mainBlock(e, t) {
		return new wf(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0);
	}
	blockAt(e, t, n, r) {
		return this.spaceAbove && e < n + this.spaceAbove ? new wf(r, 0, n, this.spaceAbove, tp) : this.mainBlock(n, r);
	}
	lineAt(e, t, n, r, i) {
		let a = this.mainBlock(r, i);
		return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a;
	}
	forEachLine(e, t, n, r, i, a) {
		e <= i + this.length && t >= i && a(this.lineAt(0, z.ByPos, n, r, i));
	}
	setMeasuredHeight(e) {
		let t = e.heights[e.index++];
		t < 0 ? (this.spaceAbove = -t, t = e.heights[e.index++]) : this.spaceAbove = 0, this.setHeight(t);
	}
	updateHeight(e, t = 0, n = !1, r) {
		return r && r.from <= t && r.more && this.setMeasuredHeight(r), this.outdated = !1, this;
	}
	toString() {
		return `block(${this.length})`;
	}
}, rp = class e extends np {
	constructor(e, t, n) {
		super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = n;
	}
	mainBlock(e, t) {
		return new wf(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.breaks);
	}
	replace(t, n, r) {
		let i = r[0];
		return r.length == 1 && (i instanceof e || i instanceof ip && i.flags & 4) && Math.abs(this.length - i.length) < 10 ? (i instanceof ip ? i = new e(i.length, this.height, this.spaceAbove) : i.height = this.height, this.outdated || (i.outdated = !1), i) : Ef.of(r);
	}
	updateHeight(e, t = 0, n = !1, r) {
		return r && r.from <= t && r.more ? this.setMeasuredHeight(r) : (n || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight)), this.outdated = !1, this;
	}
	toString() {
		return `line(${this.length}${this.collapsed ? -this.collapsed : ""}${this.widgetHeight ? ":" + this.widgetHeight : ""})`;
	}
}, ip = class e extends Ef {
	constructor(e) {
		super(e, 0);
	}
	heightMetrics(e, t) {
		let n = e.doc.lineAt(t).number, r = e.doc.lineAt(t + this.length).number, i = r - n + 1, a, o = 0;
		if (e.lineWrapping) {
			let t = Math.min(this.height, e.lineHeight * i);
			a = t / i, this.length > i + 1 && (o = (this.height - t) / (this.length - i - 1));
		} else a = this.height / i;
		return {
			firstLine: n,
			lastLine: r,
			perLine: a,
			perChar: o
		};
	}
	blockAt(e, t, n, r) {
		let { firstLine: i, lastLine: a, perLine: o, perChar: s } = this.heightMetrics(t, r);
		if (t.lineWrapping) {
			let i = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)), a = t.doc.lineAt(i), c = o + a.length * s, l = Math.max(n, e - c / 2);
			return new wf(a.from, a.length, l, c, 0);
		}
		{
			let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))), { from: s, length: c } = t.doc.line(i + r);
			return new wf(s, c, n + o * r, o, 0);
		}
	}
	lineAt(e, t, n, r, i) {
		if (t == z.ByHeight) return this.blockAt(e, n, r, i);
		if (t == z.ByPosNoHeight) {
			let { from: t, to: r } = n.doc.lineAt(e);
			return new wf(t, r - t, 0, 0, 0);
		}
		let { firstLine: a, perLine: o, perChar: s } = this.heightMetrics(n, i), c = n.doc.lineAt(e), l = o + c.length * s, u = c.number - a, d = r + o * u + s * (c.from - i - u);
		return new wf(c.from, c.length, Math.max(r, Math.min(d, r + this.height - l)), l, 0);
	}
	forEachLine(e, t, n, r, i, a) {
		e = Math.max(e, i), t = Math.min(t, i + this.length);
		let { firstLine: o, perLine: s, perChar: c } = this.heightMetrics(n, i);
		for (let l = e, u = r; l <= t;) {
			let t = n.doc.lineAt(l);
			if (l == e) {
				let n = t.number - o;
				u += s * n + c * (e - i - n);
			}
			let r = s + c * t.length;
			a(new wf(t.from, t.length, u, r, 0)), u += r, l = t.to + 1;
		}
	}
	replace(t, n, r) {
		let i = this.length - n;
		if (i > 0) {
			let t = r[r.length - 1];
			t instanceof e ? r[r.length - 1] = new e(t.length + i) : r.push(null, new e(i - 1));
		}
		if (t > 0) {
			let n = r[0];
			n instanceof e ? r[0] = new e(t + n.length) : r.unshift(new e(t - 1), null);
		}
		return Ef.of(r);
	}
	decomposeLeft(t, n) {
		n.push(new e(t - 1), null);
	}
	decomposeRight(t, n) {
		n.push(null, new e(this.length - t - 1));
	}
	updateHeight(t, n = 0, r = !1, i) {
		let a = n + this.length;
		if (i && i.from <= n + this.length && i.more) {
			let r = [], o = Math.max(n, i.from), s = -1;
			for (i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n)); o <= a && i.more;) {
				let e = t.doc.lineAt(o).length;
				r.length && r.push(null);
				let n = i.heights[i.index++], a = 0;
				n < 0 && (a = -n, n = i.heights[i.index++]), s == -1 ? s = n : Math.abs(n - s) >= Tf && (s = -2);
				let c = new rp(e, n, a);
				c.outdated = !1, r.push(c), o += e + 1;
			}
			o <= a && r.push(null, new e(a - o).updateHeight(t, o));
			let c = Ef.of(r);
			return (s < 0 || Math.abs(c.height - this.height) >= Tf || Math.abs(s - this.heightMetrics(t, n).perLine) >= Tf) && (bf = !0), ep(this, c);
		}
		return (r || this.outdated) && (this.setHeight(t.heightForGap(n, n + this.length)), this.outdated = !1), this;
	}
	toString() {
		return `gap(${this.length})`;
	}
}, ap = class extends Ef {
	constructor(e, t, n) {
		super(e.length + +!!t + n.length, e.height + n.height, +!!t | (e.outdated || n.outdated ? 2 : 0)), this.left = e, this.right = n, this.size = e.size + n.size;
	}
	get break() {
		return this.flags & 1;
	}
	blockAt(e, t, n, r) {
		let i = n + this.left.height;
		return e < i ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, i, r + this.left.length + this.break);
	}
	lineAt(e, t, n, r, i) {
		let a = r + this.left.height, o = i + this.left.length + this.break, s = t == z.ByHeight ? e < a : e < o, c = s ? this.left.lineAt(e, t, n, r, i) : this.right.lineAt(e, t, n, a, o);
		if (this.break || (s ? c.to < o : c.from > o)) return c;
		let l = t == z.ByPosNoHeight ? z.ByPosNoHeight : z.ByPos;
		return s ? c.join(this.right.lineAt(o, l, n, a, o)) : this.left.lineAt(o, l, n, r, i).join(c);
	}
	forEachLine(e, t, n, r, i, a) {
		let o = r + this.left.height, s = i + this.left.length + this.break;
		if (this.break) e < s && this.left.forEachLine(e, t, n, r, i, a), t >= s && this.right.forEachLine(e, t, n, o, s, a);
		else {
			let c = this.lineAt(s, z.ByPos, n, r, i);
			e < c.from && this.left.forEachLine(e, Math.min(t, c.from - 1), n, r, i, a), c.to >= e && c.from <= t && a(c), t > c.to && this.right.forEachLine(Math.max(e, c.to + 1), t, n, o, s, a);
		}
	}
	replace(e, t, n) {
		let r = this.left.length + this.break;
		if (t < r) return this.balanced(this.left.replace(e, t, n), this.right);
		if (e > this.left.length) return this.balanced(this.left, this.right.replace(e - r, t - r, n));
		let i = [];
		e > 0 && this.decomposeLeft(e, i);
		let a = i.length;
		for (let e of n) i.push(e);
		if (e > 0 && op(i, a - 1), t < this.length) {
			let e = i.length;
			this.decomposeRight(t, i), op(i, e);
		}
		return Ef.of(i);
	}
	decomposeLeft(e, t) {
		let n = this.left.length;
		if (e <= n) return this.left.decomposeLeft(e, t);
		t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t);
	}
	decomposeRight(e, t) {
		let n = this.left.length, r = n + this.break;
		if (e >= r) return this.right.decomposeRight(e - r, t);
		e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right);
	}
	balanced(e, t) {
		return e.size > 2 * t.size || t.size > 2 * e.size ? Ef.of(this.break ? [
			e,
			null,
			t
		] : [e, t]) : (this.left = ep(this.left, e), this.right = ep(this.right, t), this.setHeight(e.height + t.height), this.outdated = e.outdated || t.outdated, this.size = e.size + t.size, this.length = e.length + this.break + t.length, this);
	}
	updateHeight(e, t = 0, n = !1, r) {
		let { left: i, right: a } = this, o = t + i.length + this.break, s = null;
		return r && r.from <= t + i.length && r.more ? s = i = i.updateHeight(e, t, n, r) : i.updateHeight(e, t, n), r && r.from <= o + a.length && r.more ? s = a = a.updateHeight(e, o, n, r) : a.updateHeight(e, o, n), s ? this.balanced(i, a) : (this.height = this.left.height + this.right.height, this.outdated = !1, this);
	}
	toString() {
		return this.left + (this.break ? " " : "-") + this.right;
	}
};
function op(e, t) {
	let n, r;
	e[t] == null && (n = e[t - 1]) instanceof ip && (r = e[t + 1]) instanceof ip && e.splice(t - 1, 3, new ip(n.length + 1 + r.length));
}
var sp = 5, cp = class e {
	constructor(e, t) {
		this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e;
	}
	get isCovered() {
		return this.covering && this.nodes[this.nodes.length - 1] == this.covering;
	}
	span(e, t) {
		if (this.lineStart > -1) {
			let e = Math.min(t, this.lineEnd), n = this.nodes[this.nodes.length - 1];
			n instanceof rp ? n.length += e - this.pos : (e > this.pos || !this.isCovered) && this.nodes.push(new rp(e - this.pos, -1, 0)), this.writtenTo = e, t > e && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1);
		}
		this.pos = t;
	}
	point(e, t, n) {
		if (e < t || n.heightRelevant) {
			let r = n.widget ? n.widget.estimatedHeight : 0, i = n.widget ? n.widget.lineBreaks : 0;
			r < 0 && (r = this.oracle.lineHeight);
			let a = t - e;
			n.block ? this.addBlock(new np(a, r, n)) : (a || i || r >= sp) && this.addLineDeco(r, i, a);
		} else t > e && this.span(e, t);
		this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to);
	}
	enterLine() {
		if (this.lineStart > -1) return;
		let { from: e, to: t } = this.oracle.doc.lineAt(this.pos);
		this.lineStart = e, this.lineEnd = t, this.writtenTo < e && ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)), this.nodes.push(null)), this.pos > e && this.nodes.push(new rp(this.pos - e, -1, 0)), this.writtenTo = this.pos;
	}
	blankContent(e, t) {
		let n = new ip(t - e);
		return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n;
	}
	ensureLine() {
		this.enterLine();
		let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
		if (e instanceof rp) return e;
		let t = new rp(0, -1, 0);
		return this.nodes.push(t), t;
	}
	addBlock(e) {
		this.enterLine();
		let t = e.deco;
		t && t.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(e), this.writtenTo = this.pos += e.length, t && t.endSide > 0 && (this.covering = e);
	}
	addLineDeco(e, t, n) {
		let r = this.ensureLine();
		r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos += n;
	}
	finish(e) {
		let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1];
		this.lineStart > -1 && !(t instanceof rp) && !this.isCovered ? this.nodes.push(new rp(0, -1, 0)) : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos));
		let n = e;
		for (let e of this.nodes) e instanceof rp && e.updateHeight(this.oracle, n), n += e ? e.length : 1;
		return this.nodes;
	}
	static build(t, n, r, i) {
		let a = new e(r, t);
		return P.spans(n, r, i, a, 0), a.finish(r);
	}
}, lp = class {
	constructor() {
		this.changes = [];
	}
	compareRange() {}
	comparePoint(e, t, n, r) {
		(e < t || n && n.heightRelevant || r && r.heightRelevant) && So(e, t, this.changes, 5);
	}
}, up = class {
	constructor(e, t, n, r) {
		this.from = e, this.to = t, this.size = n, this.displaySize = r;
	}
	static same(e, t) {
		if (e.length != t.length) return !1;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = t[n];
			if (r.from != i.from || r.to != i.to || r.size != i.size) return !1;
		}
		return !0;
	}
	draw(e, t) {
		return I.replace({ widget: new dp(this.displaySize * (t ? e.scaleY : e.scaleX), t) }).range(this.from, this.to);
	}
}, dp = class extends go {
	constructor(e, t) {
		super(), this.size = e, this.vertical = t;
	}
	eq(e) {
		return e.size == this.size && e.vertical == this.vertical;
	}
	toDOM() {
		let e = document.createElement("div");
		return this.vertical ? e.style.height = this.size + "px" : (e.style.width = this.size + "px", e.style.height = "2px", e.style.display = "inline-block"), e;
	}
	get estimatedHeight() {
		return this.vertical ? this.size : -1;
	}
}, fp = class {
	constructor(e, t) {
		this.view = e, this.state = t, this.pixelViewport = {
			left: 0,
			right: window.innerWidth,
			top: 0,
			bottom: 0
		}, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = gp, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = L.LTR, this.visibleRanges = [], this.mustEnforceCursorAssoc = !1;
		let n = t.facet(ul).some((e) => typeof e != "function" && e.class == "cm-lineWrapping");
		this.heightOracle = new Sf(n), this.stateDeco = _p(t), this.heightMap = Ef.empty().applyChanges(this.stateDeco, A.empty, this.heightOracle.setDoc(t.doc), [new Sl(0, 0, 0, t.doc.length)]);
		for (let e = 0; e < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); e++);
		this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = I.set(this.lineGaps.map((e) => e.draw(this, n))), this.scrollParent = e.scrollDOM, this.computeVisibleRanges();
	}
	updateForViewport() {
		let e = [this.viewport], { main: t } = this.state.selection;
		for (let n = 0; n <= 1; n++) {
			let r = n ? t.head : t.anchor;
			if (!e.some(({ from: e, to: t }) => r >= e && r <= t)) {
				let { from: t, to: n } = this.lineBlockAt(r);
				e.push(new pp(t, n));
			}
		}
		return this.viewports = e.sort((e, t) => e.from - t.from), this.updateScaler();
	}
	updateScaler() {
		let e = this.scaler;
		return this.scaler = this.heightMap.height <= 7e6 ? gp : vp.get(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2;
	}
	updateViewportLines() {
		this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (e) => {
			this.viewportLines.push(yp(e, this.scaler));
		});
	}
	update(e, t = null) {
		this.state = e.state;
		let n = this.stateDeco;
		this.stateDeco = _p(this.state);
		let r = e.changedRanges, i = Sl.extendWithRanges(r, function(e, t, n) {
			let r = new lp();
			return P.compare(e, t, n, r, 0), r.changes;
		}(n, this.stateDeco, e ? e.changes : Cn.empty(this.state.doc.length))), a = this.heightMap.height, o = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
		xf(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), i), (this.heightMap.height != a || bf) && (e.flags |= 2), o ? (this.scrollAnchorPos = e.changes.mapPos(o.from, -1), this.scrollAnchorHeight = o.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = a);
		let s = i.length ? this.mapViewport(this.viewport, e.changes) : this.viewport;
		(t && (t.range.head < s.from || t.range.head > s.to) || !this.viewportIsAppropriate(s)) && (s = this.getViewport(0, t));
		let c = s.from != this.viewport.from || s.to != this.viewport.to;
		this.viewport = s, e.flags |= this.updateForViewport(), (c || !e.changes.empty || e.flags & 2) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))), e.flags |= this.computeVisibleRanges(e.changes), t && (this.scrollTarget = t), !this.mustEnforceCursorAssoc && (e.selectionSet || e.focusChanged) && e.view.lineWrapping && e.state.selection.main.empty && e.state.selection.main.assoc && !e.state.facet(Tc) && (this.mustEnforceCursorAssoc = !0);
	}
	measure() {
		let { view: e } = this, t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, i = n.whiteSpace;
		this.defaultTextDirection = n.direction == "rtl" ? L.RTL : L.LTR;
		let a = this.heightOracle.mustRefreshForWrapping(i) || this.mustMeasureContent === "refresh", o = t.getBoundingClientRect(), s = a || this.mustMeasureContent || this.contentDOMHeight != o.height;
		this.contentDOMHeight = o.height, this.mustMeasureContent = !1;
		let c = 0, l = 0;
		if (o.width && o.height) {
			let { scaleX: e, scaleY: n } = ds(t, o);
			(e > .005 && Math.abs(this.scaleX - e) > .005 || n > .005 && Math.abs(this.scaleY - n) > .005) && (this.scaleX = e, this.scaleY = n, c |= 16, a = s = !0);
		}
		let u = (parseInt(n.paddingTop) || 0) * this.scaleY, d = (parseInt(n.paddingBottom) || 0) * this.scaleY;
		(this.paddingTop != u || this.paddingBottom != d) && (this.paddingTop = u, this.paddingBottom = d, c |= 18), this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (s = !0), this.editorWidth = e.scrollDOM.clientWidth, c |= 16);
		let f = fs(this.view.contentDOM, !1).y;
		f != this.scrollParent && (this.scrollParent = f, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
		let p = this.getScrollOffset();
		this.scrollOffset != p && (this.scrollAnchorHeight = -1, this.scrollOffset = p), this.scrolledToBottom = xs(this.scrollParent || e.win);
		let m = (this.printing ? function(e, t) {
			let n = e.getBoundingClientRect();
			return {
				left: 0,
				right: n.right - n.left,
				top: t,
				bottom: n.bottom - (n.top + t)
			};
		} : function(e, t) {
			let n = e.getBoundingClientRect(), r = e.ownerDocument, i = r.defaultView || window, a = Math.max(0, n.left), o = Math.min(i.innerWidth, n.right), s = Math.max(0, n.top), c = Math.min(i.innerHeight, n.bottom);
			for (let t = e.parentNode; t && t != r.body;) if (wo(t)) {
				let n = window.getComputedStyle(t);
				if ((t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth) && n.overflow != "visible") {
					let n = t.getBoundingClientRect();
					a = Math.max(a, n.left), o = Math.min(o, n.right), s = Math.max(s, n.top), c = Math.min(t == e.parentNode ? i.innerHeight : c, n.bottom);
				}
				t = n.position == "absolute" || n.position == "fixed" ? t.offsetParent : t.parentNode;
			} else if (t.nodeType == 11) t = t.host;
			else break;
			return {
				left: a - n.left,
				right: Math.max(a, o) - n.left,
				top: s - (n.top + t),
				bottom: Math.max(s, c) - (n.top + t)
			};
		})(t, this.paddingTop), h = m.top - this.pixelViewport.top, g = m.bottom - this.pixelViewport.bottom;
		this.pixelViewport = m;
		let _ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
		if (_ != this.inView && (this.inView = _, _ && (s = !0)), !this.inView && !this.scrollTarget && !function(e) {
			let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView || window;
			return t.left < n.innerWidth && t.right > 0 && t.top < n.innerHeight && t.bottom > 0;
		}(e.dom)) return 0;
		let v = o.width, y = this.contentDOMWidth;
		if ((y != v || this.editorHeight != e.scrollDOM.clientHeight) && (this.contentDOMWidth = o.width, this.editorHeight = e.scrollDOM.clientHeight, c |= 16), s) {
			let t = e.docView.measureVisibleLineHeights(this.viewport);
			if (r.mustRefreshForHeights(t) && (a = !0), a || r.lineWrapping && Math.abs(v - y) > r.charWidth) {
				let { lineHeight: n, charWidth: o, textHeight: s } = e.docView.measureTextSize();
				(a = n > 0 && r.refresh(i, n, o, s, Math.max(5, v / o), t)) && (e.docView.minWidth = 0, c |= 16);
			}
			h > 0 && g > 0 ? l = Math.max(h, g) : h < 0 && g < 0 && (l = Math.min(h, g)), xf();
			for (let n of this.viewports) {
				let i = n.from == this.viewport.from ? t : e.docView.measureVisibleLineHeights(n);
				this.heightMap = (a ? Ef.empty().applyChanges(this.stateDeco, A.empty, this.heightOracle, [new Sl(0, 0, 0, e.state.doc.length)]) : this.heightMap).updateHeight(r, 0, a, new Cf(n.from, i));
			}
			bf && (c |= 2);
		}
		let b = !this.viewportIsAppropriate(this.viewport, l) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
		return b && (c & 2 && (c |= this.updateScaler()), this.viewport = this.getViewport(l, this.scrollTarget), c |= this.updateForViewport()), (c & 2 || b) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(a ? [] : this.lineGaps, e)), c |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && this.view.hasFocus && (this.mustEnforceCursorAssoc = !1, e.docView.enforceCursorAssoc()), c;
	}
	setMustMeasure() {
		this.mustMeasureContent ||= !0;
	}
	get visibleTop() {
		return this.scaler.fromDOM(this.pixelViewport.top);
	}
	get visibleBottom() {
		return this.scaler.fromDOM(this.pixelViewport.bottom);
	}
	getViewport(e, t) {
		let n = .5 - Math.max(-.5, Math.min(.5, e / 1e3 / 2)), r = this.heightMap, i = this.heightOracle, { visibleTop: a, visibleBottom: o } = this, s = new pp(r.lineAt(a - n * 1e3, z.ByHeight, i, 0, 0).from, r.lineAt(o + (1 - n) * 1e3, z.ByHeight, i, 0, 0).to);
		if (t) {
			let { head: e } = t.range;
			if (e < s.from || e > s.to) {
				let n = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), a = r.lineAt(e, z.ByPos, i, 0, 0), o;
				o = t.y == "center" ? (a.top + a.bottom) / 2 - n / 2 : t.y == "start" || t.y == "nearest" && e < s.from ? a.top : a.bottom - n, s = new pp(r.lineAt(o - 500, z.ByHeight, i, 0, 0).from, r.lineAt(o + n + 500, z.ByHeight, i, 0, 0).to);
			}
		}
		return s;
	}
	mapViewport(e, t) {
		let n = t.mapPos(e.from, -1), r = t.mapPos(e.to, 1);
		return new pp(this.heightMap.lineAt(n, z.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, z.ByPos, this.heightOracle, 0, 0).to);
	}
	viewportIsAppropriate({ from: e, to: t }, n = 0) {
		if (!this.inView) return !0;
		let { top: r } = this.heightMap.lineAt(e, z.ByPos, this.heightOracle, 0, 0), { bottom: i } = this.heightMap.lineAt(t, z.ByPos, this.heightOracle, 0, 0), { visibleTop: a, visibleBottom: o } = this;
		return (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || i >= o + Math.max(10, Math.min(n, 250))) && r > a - 2e3 && i < o + 2e3;
	}
	mapLineGaps(e, t) {
		if (!e.length || t.empty) return e;
		let n = [];
		for (let r of e) t.touchesRange(r.from, r.to) || n.push(new up(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize));
		return n;
	}
	ensureLineGaps(e, t) {
		let n = this.heightOracle.lineWrapping, r = n ? 1e4 : 2e3, i = r >> 1, a = r << 1;
		if (this.defaultTextDirection != L.LTR && !n) return [];
		let o = [], s = (r, a, c, l) => {
			if (a - r < i) return;
			let u = this.state.selection.main, d = [u.from];
			u.empty || d.push(u.to);
			for (let e of d) if (e > r && e < a) {
				s(r, e - 10, c, l), s(e + 10, a, c, l);
				return;
			}
			let f = function(e, t) {
				for (let n of e) if (t(n)) return n;
			}(e, (e) => e.from >= c.from && e.to <= c.to && Math.abs(e.from - r) < i && Math.abs(e.to - a) < i && !d.some((t) => e.from < t && e.to > t));
			if (!f) {
				if (a < c.to && t && n && t.visibleRanges.some((e) => e.from <= a && e.to >= a)) {
					let e = t.moveToLineBoundary(j.cursor(a), !1, !0).head;
					e > r && (a = e);
				}
				let i = this.gapSize(c, r, a, l, e);
				f = new up(r, a, i, n || i < 2e6 ? i : 2e6);
			}
			o.push(f);
		}, c = (t) => {
			if (t.length < a || t.type != _o.Text) return;
			let i = function(e, t, n) {
				let r = [], i = e, a = 0;
				return P.spans(n, e, t, {
					span() {},
					point(e, t) {
						e > i && (r.push({
							from: i,
							to: e
						}), a += e - i), i = t;
					}
				}, 20), i < t && (r.push({
					from: i,
					to: t
				}), a += t - i), {
					total: a,
					ranges: r
				};
			}(t.from, t.to, this.stateDeco);
			if (i.total < a) return;
			let o = this.scrollTarget ? this.scrollTarget.range.head : null, c, l;
			if (n) {
				let e = r / this.heightOracle.lineLength * this.heightOracle.lineHeight, n, a;
				if (o != null) {
					let r = hp(i, o), s = ((this.visibleBottom - this.visibleTop) / 2 + e) / t.height;
					n = r - s, a = r + s;
				} else n = (this.visibleTop - t.top - e) / t.height, a = (this.visibleBottom - t.top + e) / t.height;
				c = mp(i, n), l = mp(i, a);
			} else {
				let n = i.total * this.heightOracle.charWidth, a = r * this.heightOracle.charWidth, s = 0;
				if (n > 2e6) for (let n of e) n.from >= t.from && n.from < t.to && n.size != n.displaySize && n.from * this.heightOracle.charWidth + s < this.pixelViewport.left && (s = n.size - n.displaySize);
				let u = this.pixelViewport.left + s, d = this.pixelViewport.right + s, f, p;
				if (o != null) {
					let e = hp(i, o), t = ((d - u) / 2 + a) / n;
					f = e - t, p = e + t;
				} else f = (u - a) / n, p = (d + a) / n;
				c = mp(i, f), l = mp(i, p);
			}
			c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i);
		};
		for (let e of this.viewportLines) Array.isArray(e.type) ? e.type.forEach(c) : c(e);
		return o;
	}
	gapSize(e, t, n, r, i) {
		let a = hp(r, n) - hp(r, t);
		if (this.heightOracle.lineWrapping) {
			let { height: t, length: n } = e;
			for (let r of i) r.from >= e.from && r.to <= e.to && (t -= r.size, n -= r.to - r.from);
			return t / n * e.length * a;
		}
		return r.total * this.heightOracle.charWidth * a;
	}
	updateLineGaps(e) {
		up.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = I.set(e.map((e) => e.draw(this, this.heightOracle.lineWrapping))));
	}
	computeVisibleRanges(e) {
		let t = this.stateDeco;
		this.lineGaps.length && (t = t.concat(this.lineGapDeco));
		let n = [];
		P.spans(t, this.viewport.from, this.viewport.to, {
			span(e, t) {
				n.push({
					from: e,
					to: t
				});
			},
			point() {}
		}, 20);
		let r = 0;
		if (n.length != this.visibleRanges.length) r = 12;
		else for (let t = 0; t < n.length && !(r & 8); t++) {
			let i = this.visibleRanges[t], a = n[t];
			(i.from != a.from || i.to != a.to) && (r |= 4, e && e.mapPos(i.from, -1) == a.from && e.mapPos(i.to, 1) == a.to || (r |= 8));
		}
		return this.visibleRanges = n, r;
	}
	lineBlockAt(e) {
		return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find((t) => t.from <= e && t.to >= e) || yp(this.heightMap.lineAt(e, z.ByPos, this.heightOracle, 0, 0), this.scaler);
	}
	lineBlockAtHeight(e) {
		return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((t) => t.top <= e && t.bottom >= e) || yp(this.heightMap.lineAt(this.scaler.fromDOM(e), z.ByHeight, this.heightOracle, 0, 0), this.scaler);
	}
	getScrollOffset() {
		return this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop * this.scaleY : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top;
	}
	scrollAnchorAt(e) {
		let t = this.lineBlockAtHeight(e + 12 - this.paddingTop);
		return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0];
	}
	elementAtHeight(e) {
		return yp(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler);
	}
	get docHeight() {
		return this.scaler.toDOM(this.heightMap.height);
	}
	get contentHeight() {
		return this.docHeight + this.paddingTop + this.paddingBottom;
	}
}, pp = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
};
function mp({ total: e, ranges: t }, n) {
	if (n <= 0) return t[0].from;
	if (n >= 1) return t[t.length - 1].to;
	let r = Math.floor(e * n);
	for (let e = 0;; e++) {
		let { from: n, to: i } = t[e], a = i - n;
		if (r <= a) return n + r;
		r -= a;
	}
}
function hp(e, t) {
	let n = 0;
	for (let { from: r, to: i } of e.ranges) {
		if (t <= i) {
			n += t - r;
			break;
		}
		n += i - r;
	}
	return n / e.total;
}
var gp = {
	toDOM(e) {
		return e;
	},
	fromDOM(e) {
		return e;
	},
	scale: 1,
	eq(e) {
		return e == this;
	}
};
function _p(e) {
	let t = e.facet(dl).filter((e) => typeof e != "function"), n = e.facet(pl).filter((e) => typeof e != "function");
	return n.length && t.push(P.join(n)), t;
}
var vp = class e {
	constructor(e, t) {
		this.scale = e, this.viewports = t;
	}
	static get(t, n, r) {
		let i = 0, a = 0, o = 0, s = r.map(({ from: e, to: r }) => {
			let a = n.lineAt(e, z.ByPos, t, 0, 0).top, o = n.lineAt(r, z.ByPos, t, 0, 0).bottom;
			return i += o - a, {
				from: e,
				to: r,
				top: a,
				bottom: o,
				domTop: 0,
				domBottom: 0
			};
		});
		if (n.height - i < 10) return gp;
		let c = (7e6 - i) / (n.height - i);
		for (let e of s) e.domTop = o + (e.top - a) * c, o = e.domBottom = e.domTop + (e.bottom - e.top), a = e.bottom;
		return new e(c, s);
	}
	toDOM(e) {
		for (let t = 0, n = 0, r = 0;; t++) {
			let i = t < this.viewports.length ? this.viewports[t] : null;
			if (!i || e < i.top) return r + (e - n) * this.scale;
			if (e <= i.bottom) return i.domTop + (e - i.top);
			n = i.bottom, r = i.domBottom;
		}
	}
	fromDOM(e) {
		for (let t = 0, n = 0, r = 0;; t++) {
			let i = t < this.viewports.length ? this.viewports[t] : null;
			if (!i || e < i.domTop) return n + (e - r) / this.scale;
			if (e <= i.domBottom) return i.top + (e - i.domTop);
			n = i.bottom, r = i.domBottom;
		}
	}
	eq(t) {
		return t instanceof e && this.scale == t.scale && this.viewports.length == t.viewports.length && this.viewports.every((e, n) => e.from == t.viewports[n].from && e.to == t.viewports[n].to);
	}
};
function yp(e, t) {
	if (t.scale == 1) return e;
	let n = t.toDOM(e.top), r = t.toDOM(e.bottom);
	return new wf(e.from, e.length, n, r - n, Array.isArray(e._content) ? e._content.map((e) => yp(e, t)) : e._content);
}
var bp = /*@__PURE__*/ M.define({ combine: (e) => e.join(" ") }), xp = /*@__PURE__*/ M.define({ combine: (e) => e.indexOf(!0) > -1 }), Sp = /*@__PURE__*/ ma.newName(), Cp = /*@__PURE__*/ ma.newName(), wp = /*@__PURE__*/ ma.newName(), Tp = {
	"&light": "." + Cp,
	"&dark": "." + wp
};
function Ep(e, t, n) {
	return new ma(t, { finish(t) {
		return /&/.test(t) ? t.replace(/&\w*/, (t) => {
			if (t == "&") return e;
			if (!n || !n[t]) throw RangeError(`Unsupported selector: ${t}`);
			return n[t];
		}) : e + " " + t;
	} });
}
var em = /*@__PURE__*/ Ep("." + Sp, {
	"&": {
		position: "relative !important",
		boxSizing: "border-box",
		"&.cm-focused": { outline: "1px dotted #212121" },
		display: "flex !important",
		flexDirection: "column"
	},
	".cm-scroller": {
		display: "flex !important",
		alignItems: "flex-start !important",
		fontFamily: "monospace",
		lineHeight: 1.4,
		height: "100%",
		overflowX: "auto",
		position: "relative",
		zIndex: 0,
		overflowAnchor: "none",
		"--scroll-offset": "",
		"& > *": { transform: "translateY(var(--scroll-offset))" }
	},
	".cm-content": {
		margin: 0,
		flexGrow: 2,
		flexShrink: 0,
		display: "block",
		whiteSpace: "pre",
		wordWrap: "normal",
		boxSizing: "border-box",
		minHeight: "100%",
		padding: "4px 0",
		outline: "none",
		"&[contenteditable=true]": { WebkitUserModify: "read-write-plaintext-only" }
	},
	".cm-lineWrapping": {
		whiteSpace_fallback: "pre-wrap",
		whiteSpace: "break-spaces",
		wordBreak: "break-word",
		overflowWrap: "anywhere",
		flexShrink: 1
	},
	"&light .cm-content": { caretColor: "black" },
	"&dark .cm-content": { caretColor: "white" },
	".cm-line": {
		display: "block",
		padding: "0 2px 0 6px"
	},
	".cm-wrapper-partial-top": {
		borderTopWidth: "0 !important",
		paddingTop: "0 !important"
	},
	".cm-wrapper-partial-bottom": {
		borderBottomWidth: "0 !important",
		paddingBottom: "0 !important"
	},
	".cm-layer": {
		userSelect: "none",
		position: "absolute",
		left: 0,
		top: 0,
		contain: "size style",
		"& > *": { position: "absolute" }
	},
	"&light .cm-selectionBackground": { background: "#d9d9d9" },
	"&dark .cm-selectionBackground": { background: "#222" },
	"&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: "#d7d4f0" },
	"&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: "#233" },
	".cm-cursorLayer": { pointerEvents: "none" },
	"&.cm-focused > .cm-scroller > .cm-cursorLayer": { animation: "steps(1) cm-blink 1.2s infinite" },
	"@keyframes cm-blink": {
		"0%": {},
		"50%": { opacity: 0 },
		"100%": {}
	},
	"@keyframes cm-blink2": {
		"0%": {},
		"50%": { opacity: 0 },
		"100%": {}
	},
	".cm-cursor, .cm-dropCursor": {
		borderLeft: "1.2px solid black",
		marginLeft: "-0.6px",
		pointerEvents: "none"
	},
	".cm-cursor": { display: "none" },
	"&dark .cm-cursor": { borderLeftColor: "#ddd" },
	".cm-selectionHandle": {
		backgroundColor: "currentColor",
		width: "1.5px",
		display: "none"
	},
	".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
		content: "\"\"",
		backgroundColor: "inherit",
		borderRadius: "50%",
		width: "8px",
		height: "8px",
		position: "absolute",
		left: "-3.25px"
	},
	".cm-selectionHandle-start::before": { top: "-8px" },
	".cm-selectionHandle-end::before": { bottom: "-8px" },
	".cm-dropCursor": { position: "absolute" },
	"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": { display: "block" },
	"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionHandle": { display: "block" },
	".cm-iso": { unicodeBidi: "isolate" },
	".cm-announced": {
		position: "fixed",
		top: "-10000px"
	},
	"@media print": { ".cm-announced": { display: "none" } },
	"&light .cm-activeLine": { backgroundColor: "#cceeff44" },
	"&dark .cm-activeLine": { backgroundColor: "#99eeff33" },
	"&light .cm-specialChar": { color: "red" },
	"&dark .cm-specialChar": { color: "#f78" },
	".cm-gutters": {
		flexShrink: 0,
		display: "flex",
		height: "100%",
		boxSizing: "border-box",
		zIndex: 200
	},
	".cm-gutters-before": { insetInlineStart: 0 },
	".cm-gutters-after": { insetInlineEnd: 0 },
	"&light .cm-gutters": {
		backgroundColor: "#f5f5f5",
		color: "#6c6c6c",
		border: "0px solid #ddd",
		"&.cm-gutters-before": { borderRightWidth: "1px" },
		"&.cm-gutters-after": { borderLeftWidth: "1px" }
	},
	"&dark .cm-gutters": {
		backgroundColor: "#333338",
		color: "#ccc"
	},
	".cm-gutter": {
		display: "flex !important",
		flexDirection: "column",
		flexShrink: 0,
		boxSizing: "border-box",
		minHeight: "100%",
		overflow: "hidden"
	},
	".cm-gutterElement": { boxSizing: "border-box" },
	".cm-lineNumbers .cm-gutterElement": {
		padding: "0 3px 0 5px",
		minWidth: "20px",
		textAlign: "right",
		whiteSpace: "nowrap"
	},
	"&light .cm-activeLineGutter": { backgroundColor: "#e2f2ff" },
	"&dark .cm-activeLineGutter": { backgroundColor: "#222227" },
	".cm-panels": {
		boxSizing: "border-box",
		position: "sticky",
		left: 0,
		right: 0,
		zIndex: 300
	},
	"&light .cm-panels": {
		backgroundColor: "#f5f5f5",
		color: "black"
	},
	".cm-panels-top": { top: "0" },
	".cm-panels-bottom": { bottom: "0" },
	"&light .cm-panels-top": { borderBottom: "1px solid #ddd" },
	"&light .cm-panels-bottom": { borderTop: "1px solid #ddd" },
	"&dark .cm-panels": {
		backgroundColor: "#333338",
		color: "white"
	},
	".cm-dialog": {
		padding: "2px 19px 4px 6px",
		position: "relative",
		"& label": { fontSize: "80%" }
	},
	".cm-dialog-close": {
		position: "absolute",
		top: "3px",
		right: "4px",
		backgroundColor: "inherit",
		border: "none",
		font: "inherit",
		fontSize: "14px",
		padding: "0"
	},
	".cm-tab": {
		display: "inline-block",
		overflow: "hidden",
		verticalAlign: "bottom"
	},
	".cm-widgetBuffer": {
		verticalAlign: "baseline",
		height: "1em",
		width: 0,
		display: "inline"
	},
	".cm-placeholder": {
		color: "#888",
		display: "inline-block",
		verticalAlign: "top",
		userSelect: "none"
	},
	".cm-highlightSpace": {
		background: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat",
		backgroundSize: ".4em",
		backgroundPosition: "calc(min(50%, 0px)) center"
	},
	".cm-highlightTab": {
		backgroundImage: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"20\"><path stroke=\"%23888\" stroke-width=\"1\" fill=\"none\" d=\"M1 10H196L190 5M190 15L196 10M197 4L197 16\"/></svg>')",
		backgroundSize: "auto 100%",
		backgroundPosition: "right 90%",
		backgroundRepeat: "no-repeat"
	},
	".cm-trailingSpace": { backgroundColor: "#ff332255" },
	".cm-button": {
		verticalAlign: "middle",
		color: "inherit",
		fontSize: "70%",
		padding: ".2em 1em",
		borderRadius: "1px"
	},
	"&light .cm-button": {
		backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
		border: "1px solid #888",
		"&:active": { backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)" }
	},
	"&dark .cm-button": {
		backgroundImage: "linear-gradient(#393939, #111)",
		border: "1px solid #888",
		"&:active": { backgroundImage: "linear-gradient(#111, #333)" }
	},
	".cm-textfield": {
		verticalAlign: "middle",
		color: "inherit",
		fontSize: "70%",
		border: "1px solid silver",
		padding: ".2em .5em"
	},
	"&light .cm-textfield": { backgroundColor: "white" },
	"&dark .cm-textfield": {
		border: "1px solid #555",
		backgroundColor: "inherit"
	}
}, Tp), tm = {
	childList: !0,
	characterData: !0,
	subtree: !0,
	attributes: !0,
	characterDataOldValue: !0
}, nm = F.ie && F.ie_version <= 11, rm = class {
	constructor(e) {
		this.view = e, this.active = !1, this.editContext = null, this.selectionRange = new ps(), this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = e.contentDOM, this.observer = new MutationObserver((t) => {
			for (let e of t) this.queue.push(e);
			(F.ie && F.ie_version <= 11 || F.ios && e.composing) && t.some((e) => e.type == "childList" && e.removedNodes.length || e.type == "characterData" && e.oldValue.length > e.target.nodeValue.length) || F.ios && t.some((e) => e.type == "childList" && Array.prototype.some.call(e.addedNodes, as)) ? this.flushSoon() : this.flush();
		}), window.EditContext && F.android && e.constructor.EDIT_CONTEXT !== !1 && !(F.chrome && F.chrome_version < 126) && (this.editContext = new om(e), e.state.facet(il) && (e.contentDOM.editContext = this.editContext.editContext)), nm && (this.onCharData = (e) => {
			this.queue.push({
				target: e.target,
				type: "characterData",
				oldValue: e.prevValue
			}), this.flushSoon();
		}), this.onSelectionChange = this.onSelectionChange.bind(this), this.onResize = this.onResize.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), this.onScrollEnd = this.onScrollEnd.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), typeof ResizeObserver == "function" && (this.resizeScroll = new ResizeObserver(() => {
			this.view.docView?.lastUpdate < Date.now() - 75 && this.onResize();
		}), this.resizeScroll.observe(e.scrollDOM)), this.addWindowListeners(this.win = e.win), this.start(), typeof IntersectionObserver == "function" && (this.intersection = new IntersectionObserver((e) => {
			this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")));
		}, { threshold: [0, .001] }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((e) => {
			e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"));
		}, {})), this.listenForScroll(), this.readSelectionRange();
	}
	onScrollChanged(e) {
		this.view.inputState.runHandlers("scroll", e), this.intersecting && this.view.measure();
	}
	onScroll(e) {
		this.intersecting && this.flush(this.pendingRecords().length > 0), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(e);
	}
	onScrollEnd(e) {
		F.ios && this.view.inputState.clearContentOffset();
	}
	onResize() {
		this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
			this.resizeTimeout = -1, this.view.requestMeasure();
		}, 50));
	}
	onPrint(e) {
		(e.type != "change" && e.type || e.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout(() => {
			this.view.viewState.printing = !1, this.view.requestMeasure();
		}, 500));
	}
	updateGaps(e) {
		if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
			this.gapIntersection.disconnect();
			for (let t of e) this.gapIntersection.observe(t);
			this.gaps = e;
		}
	}
	onSelectionChange(e) {
		let t = this.selectionChanged;
		if (!this.readSelectionRange() || this.delayedAndroidKey) return;
		let { view: n } = this, r = this.selectionRange;
		if (n.state.facet(il) ? n.root.activeElement != this.dom : !ts(this.dom, r)) return;
		let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode);
		i && i.isWidget() && i.widget.ignoreEvent(e) ? t || (this.selectionChanged = !1) : (F.ie && F.ie_version <= 11 || F.android && F.chrome) && !n.state.selection.main.empty && r.focusNode && rs(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset) ? this.flushSoon() : this.flush(!1);
	}
	readSelectionRange() {
		let { view: e } = this, t = e.dom.isConnected ? Eo(e.root) : null;
		if (!t) return !1;
		let n = F.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && function(e, t) {
			if (t.getComposedRanges) {
				let n = t.getComposedRanges(e.root)[0];
				if (n) return am(e, n);
			}
			let n = null;
			function r(e) {
				e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0];
			}
			return e.contentDOM.addEventListener("beforeinput", r, !0), e.dom.ownerDocument.execCommand("indent"), e.contentDOM.removeEventListener("beforeinput", r, !0), n ? am(e, n) : null;
		}(this.view, t) || t;
		if (!n || this.selectionRange.eq(n)) return !1;
		let r = ts(this.dom, n);
		return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && function(e, t) {
			let n = t.focusNode, r = t.focusOffset;
			if (!n || t.anchorNode != n || t.anchorOffset != r) return !1;
			for (r = Math.min(r, ss(n));;) if (r) {
				if (!wo(n)) return !1;
				let e = n.childNodes[r - 1];
				e.contentEditable == "false" ? r-- : (n = e, r = ss(n));
			} else if (n == e) return !0;
			else r = is(n), n = n.parentNode;
		}(this.dom, n) && this.view.updateState == 0 ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), !1) : (this.selectionRange.setRange(n), r && (this.selectionChanged = !0), !0);
	}
	setSelectionRange(e, t) {
		this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = !1;
	}
	clearSelectionRange() {
		this.selectionRange.set(null, 0, null, 0);
	}
	listenForScroll() {
		this.parentCheck = -1;
		let e = 0, t = null;
		for (let n = this.dom; n;) if (wo(n)) !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t ||= this.scrollTargets.slice(0, e), t && t.push(n), n = n.assignedSlot || n.parentNode;
		else if (n.nodeType == 11) n = n.host;
		else break;
		if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
			for (let e of this.scrollTargets) e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd);
			for (let e of this.scrollTargets = t) e.addEventListener("scroll", this.onScroll), e.addEventListener("scrollend", this.onScrollEnd);
		}
	}
	ignore(e) {
		if (!this.active) return e();
		try {
			return this.stop(), e();
		} finally {
			this.start(), this.clear();
		}
	}
	start() {
		this.active ||= (this.observer.observe(this.dom, tm), nm && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), !0);
	}
	stop() {
		this.active && (this.active = !1, this.observer.disconnect(), nm && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData));
	}
	clear() {
		this.processRecords(), this.queue.length = 0, this.selectionChanged = !1;
	}
	delayAndroidKey(e, t) {
		if (!this.delayedAndroidKey) {
			let e = () => {
				let e = this.delayedAndroidKey;
				e && (this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = e.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && e.force && bs(this.dom, e.key, e.keyCode));
			};
			this.flushingAndroidKey = this.view.win.requestAnimationFrame(e);
		}
		this.delayedAndroidKey && e != "Enter" || (this.delayedAndroidKey = {
			key: e,
			keyCode: t,
			force: this.lastChange < Date.now() - 50 || !!this.delayedAndroidKey?.force
		});
	}
	clearDelayedAndroidKey() {
		this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1;
	}
	flushSoon() {
		this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
			this.delayedFlush = -1, this.flush();
		}));
	}
	clearDelayedFlush() {
		this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1);
	}
	forceFlush() {
		this.clearDelayedFlush(), this.flush();
	}
	pendingRecords() {
		for (let e of this.observer.takeRecords()) this.queue.push(e);
		return this.queue;
	}
	processRecords() {
		let e = this.pendingRecords();
		e.length && (this.queue = [], this.view.viewState.setMustMeasure());
		let t = -1, n = -1, r = !1;
		for (let i of e) {
			let e = this.readMutation(i);
			e && (e.typeOver && (r = !0), t == -1 ? {from: t, to: n} = e : (t = Math.min(e.from, t), n = Math.max(e.to, n)));
		}
		return {
			from: t,
			to: n,
			typeOver: r
		};
	}
	readChange() {
		let { from: e, to: t, typeOver: n } = this.processRecords(), r = this.selectionChanged && ts(this.dom, this.selectionRange);
		if (e < 0 && !r) return null;
		e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
		let i = new md(this.view, e, t, n);
		return this.view.docView.domChanged = { newSel: i.newSel ? i.newSel.main : null }, i;
	}
	flush(e = !0) {
		if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
		e && this.readSelectionRange();
		let t = this.selectionChanged, n = this.readChange();
		if (!n) return this.view.requestMeasure(), !1;
		let r = this.view.state;
		F.android && F.chrome && !n.domChanged && n.newSel && !n.newSel.main.eq(r.selection.main) && (n.newSel.main.from == r.selection.main.from || n.newSel.main.to == r.selection.main.to) && this.view.inputState.scheduleAndroidSelectionEnd();
		let i = hd(this.view, n);
		return this.view.state == r && (n.domChanged || t) && this.view.update([]), i;
	}
	readMutation(e) {
		let t = this.view.docView.tile.nearest(e.target);
		if (!t || t.isWidget()) return null;
		if (t.markDirty(e.type == "attributes"), e.type == "childList") {
			let n = im(t, e.previousSibling || e.target.previousSibling, -1), r = im(t, e.nextSibling || e.target.nextSibling, 1);
			return {
				from: n ? t.posAfter(n) : t.posAtStart,
				to: r ? t.posBefore(r) : t.posAtEnd,
				typeOver: !1
			};
		}
		return e.type == "characterData" ? {
			from: t.posAtStart,
			to: t.posAtEnd,
			typeOver: e.target.nodeValue == e.oldValue
		} : null;
	}
	setWindow(e) {
		e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win));
	}
	addWindowListeners(e) {
		e.addEventListener("resize", this.onResize), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : e.addEventListener("beforeprint", this.onPrint), e.addEventListener("scroll", this.onScroll), e.addEventListener("scrollend", this.onScrollEnd), e.document.addEventListener("selectionchange", this.onSelectionChange);
	}
	removeWindowListeners(e) {
		e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd), e.removeEventListener("resize", this.onResize), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : e.removeEventListener("beforeprint", this.onPrint), e.document.removeEventListener("selectionchange", this.onSelectionChange);
	}
	update(e) {
		this.editContext && (this.editContext.update(e), e.startState.facet(il) != e.state.facet(il) && (e.view.contentDOM.editContext = e.state.facet(il) ? this.editContext.editContext : null));
	}
	destroy() {
		var e, t, n;
		this.stop(), (e = this.intersection) == null || e.disconnect(), (t = this.gapIntersection) == null || t.disconnect(), (n = this.resizeScroll) == null || n.disconnect();
		for (let e of this.scrollTargets) e.removeEventListener("scroll", this.onScroll), e.removeEventListener("scrollend", this.onScrollEnd);
		this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy());
	}
};
function im(e, t, n) {
	for (; t;) {
		let r = Tl.get(t);
		if (r && r.parent == e) return r;
		let i = t.parentNode;
		t = i == e.dom ? n > 0 ? t.nextSibling : t.previousSibling : i;
	}
	return null;
}
function am(e, t) {
	let n = t.startContainer, r = t.startOffset, i = t.endContainer, a = t.endOffset, o = e.docView.domAtPos(e.state.selection.main.anchor, 1);
	return rs(o.node, o.offset, i, a) && ([n, r, i, a] = [
		i,
		a,
		n,
		r
	]), {
		anchorNode: n,
		anchorOffset: r,
		focusNode: i,
		focusOffset: a
	};
}
var om = class {
	constructor(e) {
		this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(e.state);
		let t = this.editContext = new window.EditContext({
			text: e.state.doc.sliceString(this.from, this.to),
			selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))),
			selectionEnd: this.toContextPos(e.state.selection.main.head)
		});
		this.handlers.textupdate = (n) => {
			let r = e.state.selection.main, { anchor: i, head: a } = r, o = this.toEditorPos(n.updateRangeStart), s = this.toEditorPos(n.updateRangeEnd);
			e.inputState.composing >= 0 && !this.composing && (this.composing = {
				contextBase: n.updateRangeStart,
				editorBase: o,
				drifted: !1
			});
			let c = s - o > n.text.length;
			o == this.from && i < this.from ? o = i : s == this.to && i > this.to && (s = i);
			let l = _d(e.state.sliceDoc(o, s), n.text, (c ? r.from : r.to) - o, c ? "end" : null);
			if (!l) {
				let t = j.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd));
				vd(t, r) || e.dispatch({
					selection: t,
					userEvent: "select"
				});
				return;
			}
			let u = {
				from: l.from + o,
				to: l.toA + o,
				insert: A.of(n.text.slice(l.from, l.toB).split("\n"))
			};
			if ((F.mac || F.android) && u.from == a - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute("autocorrect") == "off" && (u = {
				from: o,
				to: s,
				insert: A.of([n.text.replace(".", " ")])
			}), this.pendingContextChange = u, !e.state.readOnly) {
				let t = this.to - this.from + (u.to - u.from + u.insert.length);
				gd(e, u, j.single(this.toEditorPos(n.selectionStart, t), this.toEditorPos(n.selectionEnd, t)));
			}
			this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)), u.from < u.to && !u.insert.length && e.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) && this.handlers.compositionend(n);
		}, this.handlers.characterboundsupdate = (n) => {
			let r = [], i = null;
			for (let t = this.toEditorPos(n.rangeStart), a = this.toEditorPos(n.rangeEnd); t < a; t++) {
				let n = e.coordsForChar(t);
				i = n && new DOMRect(n.left, n.top, n.right - n.left, n.bottom - n.top) || i || new DOMRect(), r.push(i);
			}
			t.updateCharacterBounds(n.rangeStart, r);
		}, this.handlers.textformatupdate = (t) => {
			let n = [];
			for (let e of t.getTextFormats()) {
				let t = e.underlineStyle, r = e.underlineThickness;
				if (!/none/i.test(t) && !/none/i.test(r)) {
					let i = this.toEditorPos(e.rangeStart), a = this.toEditorPos(e.rangeEnd);
					if (i < a) {
						let e = `text-decoration: underline ${/^[a-z]/.test(t) ? t + " " : t == "Dashed" ? "dashed " : t == "Squiggle" ? "wavy " : ""}${/thin/i.test(r) ? 1 : 2}px`;
						n.push(I.mark({ attributes: { style: e } }).range(i, a));
					}
				}
			}
			e.dispatch({ effects: nl.of(I.set(n)) });
		}, this.handlers.compositionstart = () => {
			e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = !0);
		}, this.handlers.compositionend = () => {
			if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
				let { drifted: t } = this.composing;
				this.composing = null, t && this.reset(e.state);
			}
		};
		for (let e in this.handlers) t.addEventListener(e, this.handlers[e]);
		this.measureReq = { read: (e) => {
			let t = Eo(e.root);
			t && t.rangeCount && this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect());
		} };
	}
	applyEdits(e) {
		let t = 0, n = !1, r = this.pendingContextChange;
		return e.changes.iterChanges((i, a, o, s, c) => {
			if (n) return;
			let l = c.length - (a - i);
			if (r && a >= r.to) {
				if (r.from == i && r.to == a && r.insert.eq(c)) {
					r = this.pendingContextChange = null, t += l, this.to += l;
					return;
				}
				r = null, this.revertPending(e.state);
			}
			if (i += t, (a += t) <= this.from) this.from += l, this.to += l;
			else if (i < this.to) {
				if (i < this.from || a > this.to || this.to - this.from + c.length > 3e4) {
					n = !0;
					return;
				}
				this.editContext.updateText(this.toContextPos(i), this.toContextPos(a), c.toString()), this.to += l;
			}
			t += l;
		}), r && !n && this.revertPending(e.state), !n;
	}
	update(e) {
		let t = this.pendingContextChange, n = e.startState.selection.main;
		this.composing && (this.composing.drifted || !e.changes.touchesRange(n.from, n.to) && e.transactions.some((e) => !e.isUserEvent("input.type") && e.changes.touchesRange(this.from, this.to))) ? (this.composing.drifted = !0, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase)) : !this.applyEdits(e) || !this.rangeIsValid(e.state) ? (this.pendingContextChange = null, this.reset(e.state)) : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state), (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq);
	}
	resetRange(e) {
		let { head: t } = e.selection.main;
		this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4);
	}
	reset(e) {
		this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e);
	}
	revertPending(e) {
		let t = this.pendingContextChange;
		this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to));
	}
	setSelection(e) {
		let { main: t } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head);
		(this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r);
	}
	rangeIsValid(e) {
		let { head: t } = e.selection.main;
		return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 3e4);
	}
	toEditorPos(e, t = this.to - this.from) {
		e = Math.min(e, t);
		let n = this.composing;
		return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from;
	}
	toContextPos(e) {
		let t = this.composing;
		return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from;
	}
	destroy() {
		for (let e in this.handlers) this.editContext.removeEventListener(e, this.handlers[e]);
	}
}, B = class e {
	get state() {
		return this.viewState.state;
	}
	get viewport() {
		return this.viewState.viewport;
	}
	get visibleRanges() {
		return this.viewState.visibleRanges;
	}
	get inView() {
		return this.viewState.inView;
	}
	get composing() {
		return !!this.inputState && this.inputState.composing > 0;
	}
	get compositionStarted() {
		return !!this.inputState && this.inputState.composing >= 0;
	}
	get root() {
		return this._root;
	}
	get win() {
		return this.dom.ownerDocument.defaultView || window;
	}
	constructor(e = {}) {
		this.plugins = [], this.pluginMap = /* @__PURE__ */ new Map(), this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.clearAnnouncement = -1, this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), e.parent && e.parent.appendChild(this.dom);
		let { dispatch: t } = e;
		this.dispatchTransactions = e.dispatchTransactions || t && ((e) => e.forEach((e) => t(e, this))) || ((e) => this.update(e)), this.dispatch = this.dispatch.bind(this), this._root = e.root || function(e) {
			for (; e;) {
				if (e && (e.nodeType == 9 || e.nodeType == 11 && e.host)) return e;
				e = e.assignedSlot || e.parentNode;
			}
			return null;
		}(e.parent) || document, this.viewState = new fp(this, e.state || gi.create(e)), e.scrollTo && e.scrollTo.is(tl) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(ol).map((e) => new cl(e));
		for (let e of this.plugins) e.update(this);
		this.observer = new rm(this), this.inputState = new yd(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Cu(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), document.fonts?.ready && document.fonts.ready.then(() => {
			this.viewState.mustMeasureContent = "refresh", this.requestMeasure();
		});
	}
	dispatch(...e) {
		let t = e.length == 1 && e[0] instanceof oi ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [this.state.update(...e)];
		this.dispatchTransactions(t, this);
	}
	update(t) {
		if (this.updateState != 0) throw Error("Calls to EditorView.update are not allowed while an update is in progress");
		let n = !1, r = !1, i, a = this.state;
		for (let e of t) {
			if (e.startState != a) throw RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
			a = e.state;
		}
		if (this.destroyed) {
			this.viewState.state = a;
			return;
		}
		let o = this.hasFocus, s = 0, c = null;
		t.some((e) => e.annotation(mf)) ? (this.inputState.notifiedFocused = o, s = 1) : o != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = o, (c = hf(a, o)) || (s = 1));
		let l = this.observer.delayedAndroidKey, u = null;
		if (l ? (this.observer.clearDelayedAndroidKey(), u = this.observer.readChange()) : this.observer.delayedFlush > -1 ? (this.observer.clearDelayedFlush(), u = this.observer.readChange()) : this.observer.clear(), (u && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (u = null), a.facet(gi.phrases) != this.state.facet(gi.phrases)) return this.setState(a);
		i = Cl.create(this, a, t), i.flags |= s;
		let d = this.viewState.scrollTarget;
		try {
			this.updateState = 2;
			for (let n of t) {
				if (d &&= d.map(n.changes), n.scrollIntoView) {
					let { main: t } = n.state.selection, { x: r, y: i } = this.state.facet(e.cursorScrollMargin);
					d = new el(t.empty ? t : j.cursor(t.head, t.head > t.anchor ? -1 : 1), "nearest", "nearest", i, r);
				}
				for (let e of n.effects) e.is(tl) && (d = e.value.clip(this.state));
			}
			this.viewState.update(i, d), this.bidiCache = lm.update(this.bidiCache, i.changes), i.empty || (this.updatePlugins(i), this.inputState.update(i)), n = this.docView.update(i), this.state.facet(xl) != this.styleModules && this.mountStyles(), r = this.updateAttrs(), this.showAnnouncements(t), this.docView.updateSelection(n, t.some((e) => e.isUserEvent("select.pointer")));
		} finally {
			this.updateState = 0;
		}
		if (i.startState.facet(bp) != i.state.facet(bp) && this.viewState.setMustMeasure(), (n || r || d || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), n && this.docViewUpdate(), !i.empty) for (let e of this.state.facet(yc)) try {
			e(i);
		} catch (e) {
			rl(this.state, e, "update listener");
		}
		(c || u) && Promise.resolve().then(() => {
			c && this.state == c.startState && this.dispatch(c), u && !hd(this, u) && l.force && bs(this.contentDOM, l.key, l.keyCode);
		});
	}
	setState(e) {
		var t;
		if (this.updateState != 0) throw Error("Calls to EditorView.setState are not allowed while an update is in progress");
		if (this.destroyed) {
			this.viewState.state = e;
			return;
		}
		this.updateState = 2;
		let n = this.hasFocus;
		try {
			for (let e of this.plugins) e.destroy(this);
			this.measureRequests = [], this.viewState = new fp(this, e), this.plugins = e.facet(ol).map((e) => new cl(e)), this.pluginMap.clear();
			for (let e of this.plugins) e.update(this);
			this.docView.destroy(), this.docView = new Cu(this), this.inputState.ensureHandlers(this.plugins), (t = this.inputState.mouseSelection) == null || t.destroy(), this.inputState.draggedContent = null, this.mountStyles(), this.updateAttrs(), this.bidiCache = [];
		} finally {
			this.updateState = 0;
		}
		n && this.focus(), this.requestMeasure();
	}
	updatePlugins(e) {
		let t = e.startState.facet(ol), n = e.state.facet(ol);
		if (t != n) {
			let r = [];
			for (let i of n) {
				let n = t.indexOf(i);
				if (n < 0) r.push(new cl(i));
				else {
					let t = this.plugins[n];
					t.mustUpdate = e, r.push(t);
				}
			}
			for (let t of this.plugins) t.mustUpdate != e && t.destroy(this);
			this.plugins = r, this.pluginMap.clear();
		} else for (let t of this.plugins) t.mustUpdate = e;
		for (let e = 0; e < this.plugins.length; e++) this.plugins[e].update(this);
		t != n && this.inputState.ensureHandlers(this.plugins);
	}
	docViewUpdate() {
		for (let e of this.plugins) {
			let t = e.value;
			if (t && t.docViewUpdate) try {
				t.docViewUpdate(this);
			} catch (e) {
				rl(this.state, e, "doc view update listener");
			}
		}
	}
	measure(e = !0) {
		if (this.destroyed) return;
		if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
			this.measureScheduled = -1, this.requestMeasure();
			return;
		}
		this.measureScheduled = 0, e && this.observer.forceFlush();
		let t = null, n = this.viewState.scrollParent, r = this.viewState.getScrollOffset(), { scrollAnchorPos: i, scrollAnchorHeight: a, scaleY: o } = this.viewState;
		Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1), this.viewState.scrollAnchorHeight = -1;
		try {
			for (let e = 0;; e++) {
				if (a < 0) {
					if (xs(n || this.win)) i = -1, a = this.viewState.heightMap.height;
					else {
						let e = this.viewState.scrollAnchorAt(r);
						i = e.from, a = e.top;
					}
					o = this.viewState.scaleY;
				}
				this.updateState = 1;
				let s = this.viewState.measure();
				if (!s && !this.measureRequests.length && this.viewState.scrollTarget == null) break;
				if (e > 5) {
					console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
					break;
				}
				let c = [];
				s & 4 || ([this.measureRequests, c] = [c, this.measureRequests]);
				let l = c.map((e) => {
					try {
						return e.read(this);
					} catch (e) {
						return rl(this.state, e), cm;
					}
				}), u = Cl.create(this, this.state, []), d = !1;
				u.flags |= s, t ? t.flags |= s : t = u, this.updateState = 2, u.empty || (this.updatePlugins(u), this.inputState.update(u), this.updateAttrs(), (d = this.docView.update(u)) && this.docViewUpdate());
				for (let e = 0; e < c.length; e++) if (l[e] != cm) try {
					let t = c[e];
					t.write && t.write(l[e], this);
				} catch (e) {
					rl(this.state, e);
				}
				if (d && this.docView.updateSelection(!0), !u.viewportChanged && this.measureRequests.length == 0) {
					if (this.viewState.editorHeight) {
						if (this.viewState.scrollTarget) {
							this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, a = -1;
							continue;
						}
						{
							let e = (i < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(i).top) / this.viewState.scaleY - a / o;
							if ((e > 1 || e < -1) && (n == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
								r += e, F.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100 ? this.inputState.offsetContentBy(e, n) : i < 0 ? n ? n.scrollTop = n.scrollHeight : this.win.scrollTo(0, 1e9) : n ? n.scrollTop += e : this.win.scrollBy(0, e), a = -1;
								continue;
							}
						}
					}
					break;
				}
			}
		} finally {
			this.updateState = 0, this.measureScheduled = -1;
		}
		if (t && !t.empty) for (let e of this.state.facet(yc)) e(t);
	}
	get themeClasses() {
		return Sp + " " + (this.state.facet(xp) ? wp : Cp) + " " + this.state.facet(bp);
	}
	updateAttrs() {
		let e = um(this, ll, { class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses }), t = {
			spellcheck: "false",
			autocorrect: "off",
			autocapitalize: "off",
			writingsuggestions: "false",
			translate: "no",
			contenteditable: this.state.facet(il) ? "true" : "false",
			class: "cm-content",
			style: `${F.tabSize}: ${this.state.tabSize}`,
			role: "textbox",
			"aria-multiline": "true"
		};
		this.state.readOnly && (t["aria-readonly"] = "true"), um(this, ul, t);
		let n = this.observer.ignore(() => {
			let n = mo(this.contentDOM, this.contentAttrs, t), r = mo(this.dom, this.editorAttrs, e);
			return n || r;
		});
		return this.editorAttrs = e, this.contentAttrs = t, n;
	}
	showAnnouncements(t) {
		let n = !0;
		for (let r of t) for (let t of r.effects) if (t.is(e.announce)) {
			n &&= (this.announceDOM.textContent = "", this.win.clearTimeout(this.clearAnnouncement), this.clearAnnouncement = this.win.setTimeout(() => {
				this.announceDOM.textContent = "\xA0";
			}, 200), !1);
			let e = this.announceDOM.appendChild(document.createElement("div"));
			e.textContent = t.value;
		}
	}
	mountStyles() {
		this.styleModules = this.state.facet(xl);
		let t = this.state.facet(e.cspNonce);
		ma.mount(this.root, this.styleModules.concat(em).reverse(), t ? { nonce: t } : void 0);
	}
	readMeasured() {
		if (this.updateState == 2) throw Error("Reading the editor layout isn't allowed during an update");
		this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1);
	}
	requestMeasure(e) {
		if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
			if (this.measureRequests.indexOf(e) > -1) return;
			if (e.key != null) {
				for (let t = 0; t < this.measureRequests.length; t++) if (this.measureRequests[t].key === e.key) {
					this.measureRequests[t] = e;
					return;
				}
			}
			this.measureRequests.push(e);
		}
	}
	plugin(e) {
		let t = this.pluginMap.get(e);
		return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find((t) => t.plugin == e) || null), t && t.update(this).value;
	}
	get documentTop() {
		return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop;
	}
	get documentPadding() {
		return {
			top: this.viewState.paddingTop,
			bottom: this.viewState.paddingBottom
		};
	}
	get scaleX() {
		return this.viewState.scaleX;
	}
	get scaleY() {
		return this.viewState.scaleY;
	}
	elementAtHeight(e) {
		return this.readMeasured(), this.viewState.elementAtHeight(e);
	}
	lineBlockAtHeight(e) {
		return this.readMeasured(), this.viewState.lineBlockAtHeight(e);
	}
	get viewportLineBlocks() {
		return this.viewState.viewportLines;
	}
	lineBlockAt(e) {
		return this.viewState.lineBlockAt(e);
	}
	get contentHeight() {
		return this.viewState.contentHeight;
	}
	moveByChar(e, t, n) {
		return od(this, e, rd(this, e, t, n));
	}
	moveByGroup(e, t) {
		return od(this, e, rd(this, e, t, (t) => function(e, t, n) {
			let r = e.state.charCategorizer(t), i = r(n);
			return (e) => {
				let t = r(e);
				return i == pi.Space && (i = t), i == t;
			};
		}(this, e.head, t)));
	}
	visualLineSide(e, t) {
		return t ? j.cursor(e.to, 1) : j.cursor(e.from, -1);
	}
	moveToLineBoundary(e, t, n = !0) {
		return function(e, t, n, r) {
			let i = nd(e, t.head, t.assoc || -1), a = !r || i.type != _o.Text || !(e.lineWrapping || i.widgetLineBreaks) ? null : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head);
			if (a) {
				let t = e.dom.getBoundingClientRect(), r = e.textDirectionAt(i.from), o = e.posAndSideAtCoords({
					x: n == (r == L.LTR) ? t.right - 1 : t.left + 1,
					y: (a.top + a.bottom) / 2
				});
				if (o) return j.cursor(o.pos, o.assoc);
			}
			return j.cursor(n ? i.to : i.from, n ? 1 : -1);
		}(this, e, t, n);
	}
	moveVertically(e, t, n) {
		return od(this, e, function(e, t, n, r) {
			let i = t.head, a = n ? 1 : -1;
			if (i == (n ? e.state.doc.length : 0)) return j.cursor(i, t.assoc);
			let o = t.goalColumn, s, c = e.contentDOM.getBoundingClientRect(), l = e.coordsAtPos(i, t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1)), u = e.documentTop;
			if (l) o ??= l.left - c.left, s = a < 0 ? l.top : l.bottom;
			else {
				let t = e.viewState.lineBlockAt(i);
				o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from)), s = (a < 0 ? t.top : t.bottom) + u;
			}
			let d = c.left + o, f = e.viewState.heightOracle.textHeight >> 1, p = r ?? f;
			for (let t = 0;; t += f) {
				let r = s + (p + t) * a, i = cd(e, {
					x: d,
					y: r
				}, !1, a);
				if (n ? r > c.bottom : r < c.top) return j.cursor(i.pos, i.assoc);
				let l = e.coordsAtPos(i.pos, i.assoc), u = l ? (l.top + l.bottom) / 2 : 0;
				if (!l || (n ? u > s : u < s)) return j.cursor(i.pos, i.assoc, void 0, o);
			}
		}(this, e, t, n));
	}
	domAtPos(e, t = 1) {
		return this.docView.domAtPos(e, t);
	}
	posAtDOM(e, t = 0) {
		return this.docView.posFromDOM(e, t);
	}
	posAtCoords(e, t = !0) {
		this.readMeasured();
		let n = cd(this, e, t);
		return n && n.pos;
	}
	posAndSideAtCoords(e, t = !0) {
		return this.readMeasured(), cd(this, e, t);
	}
	coordsAtPos(e, t = 1) {
		this.readMeasured();
		let n = this.state.doc.lineAt(e), r = this.bidiSpans(n), i = r[sc.find(r, e - n.from, -1, t)];
		return n.length && (e == n.from && t < 0 || e == n.to && t > 0) && i.dir != this.textDirectionAt(n.from) && (e == n.to ? (e = n.from + i.from, t = 1) : (e = n.from + i.to, t = -1)), this.docView.coordsAt(e, t, i.dir == L.RTL);
	}
	coordsForChar(e) {
		return this.readMeasured(), this.docView.coordsForChar(e);
	}
	get defaultCharacterWidth() {
		return this.viewState.heightOracle.charWidth;
	}
	get defaultLineHeight() {
		return this.viewState.heightOracle.lineHeight;
	}
	get textDirection() {
		return this.viewState.defaultTextDirection;
	}
	textDirectionAt(e) {
		return !this.state.facet(wc) || e < this.viewport.from || e > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(e));
	}
	get lineWrapping() {
		return this.viewState.heightOracle.lineWrapping;
	}
	bidiSpans(e) {
		if (e.length > sm) return dc(e.length);
		let t = this.textDirectionAt(e.from), n;
		for (let r of this.bidiCache) if (r.from == e.from && r.dir == t && (r.fresh || cc(r.isolates, n = gl(this, e)))) return r.order;
		n ||= gl(this, e);
		let r = function(e, t, n) {
			if (!e) return [new sc(0, 0, +(t == Es))];
			if (t == Ts && !n.length && !oc.test(e)) return dc(e.length);
			if (n.length) for (; e.length > R.length;) R[R.length] = 256;
			let r = [], i = t == Ts ? 0 : 1;
			return uc(e, i, i, n, 0, e.length, r), r;
		}(e.text, t, n);
		return this.bidiCache.push(new lm(e.from, e.to, t, n, !0, r)), r;
	}
	get hasFocus() {
		return (this.dom.ownerDocument.hasFocus() || F.safari && this.inputState?.lastContextMenu > Date.now() - 3e4) && this.root.activeElement == this.contentDOM;
	}
	focus() {
		this.observer.ignore(() => {
			_s(this.contentDOM), this.docView.updateSelection();
		});
	}
	setRoot(e) {
		this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles());
	}
	destroy() {
		this.root.activeElement == this.contentDOM && this.contentDOM.blur();
		for (let e of this.plugins) e.destroy(this);
		this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.win.clearTimeout(this.clearAnnouncement), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0;
	}
	static scrollIntoView(e, t = {}) {
		return tl.of(new el(typeof e == "number" ? j.cursor(e) : e, t.y ?? "nearest", t.x ?? "nearest", t.yMargin ?? 5, t.xMargin ?? 5));
	}
	scrollSnapshot() {
		let { scrollTop: e, scrollLeft: t } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e);
		return tl.of(new el(j.cursor(n.from), "start", "start", n.top - e, t, !0));
	}
	setTabFocusMode(e) {
		e == null ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : typeof e == "boolean" ? this.inputState.tabFocusMode = e ? 0 : -1 : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e);
	}
	static domEventHandlers(e) {
		return sl.define(() => ({}), { eventHandlers: e });
	}
	static domEventObservers(e) {
		return sl.define(() => ({}), { eventObservers: e });
	}
	static theme(e, t) {
		let n = ma.newName(), r = [bp.of(n), xl.of(Ep(`.${n}`, e))];
		return t && t.dark && r.push(xp.of(!0)), r;
	}
	static baseTheme(e) {
		return hr.lowest(xl.of(Ep("." + Sp, e, Tp)));
	}
	static findFromDOM(e) {
		let t = e.querySelector(".cm-content");
		return (t && Tl.get(t) || Tl.get(e))?.root?.view || null;
	}
};
B.styleModule = xl, B.inputHandler = bc, B.clipboardInputFilter = Sc, B.clipboardOutputFilter = Cc, B.scrollHandler = Ec, B.focusChangeEffect = xc, B.perLineTextDirection = wc, B.exceptionSink = vc, B.updateListener = yc, B.editable = il, B.mouseSelectionStyle = _c, B.dragMovesSelection = gc, B.clickAddsSelectionRange = hc, B.decorations = dl, B.blockWrappers = fl, B.outerDecorations = pl, B.atomicRanges = ml, B.bidiIsolatedRanges = hl, B.cursorScrollMargin = /*@__PURE__*/ M.define({ combine: (e) => {
	let t = 5, n = 5;
	for (let r of e) typeof r == "number" ? t = n = r : {x: t, y: n} = r;
	return {
		x: t,
		y: n
	};
} }), B.coveredMargins = yl, B.scrollMargins = vl, B.darkTheme = xp, B.cspNonce = /*@__PURE__*/ M.define({ combine: (e) => e.length ? e[0] : "" }), B.contentAttributes = ul, B.editorAttributes = ll, B.lineWrapping = /*@__PURE__*/ B.contentAttributes.of({ class: "cm-lineWrapping" }), B.announce = /*@__PURE__*/ N.define();
var sm = 4096, cm = {}, lm = class e {
	constructor(e, t, n, r, i, a) {
		this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = i, this.order = a;
	}
	static update(t, n) {
		if (n.empty && !t.some((e) => e.fresh)) return t;
		let r = [], i = t.length ? t[t.length - 1].dir : L.LTR;
		for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
			let o = t[a];
			o.dir == i && !n.touchesRange(o.from, o.to) && r.push(new e(n.mapPos(o.from, 1), n.mapPos(o.to, -1), o.dir, o.isolates, !1, o.order));
		}
		return r;
	}
};
function um(e, t, n) {
	for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
		let t = r[i], a = typeof t == "function" ? t(e) : t;
		a && uo(a, n);
	}
	return n;
}
var dm = F.mac ? "mac" : F.windows ? "win" : F.linux ? "linux" : "key";
function fm(e, t, n) {
	return t.altKey && (e = "Alt-" + e), t.ctrlKey && (e = "Ctrl-" + e), t.metaKey && (e = "Meta-" + e), n !== !1 && t.shiftKey && (e = "Shift-" + e), e;
}
var pm = /*@__PURE__*/ hr.default(/*@__PURE__*/ B.domEventHandlers({ keydown(e, t) {
	return function(e, t, n, r) {
		ym = t;
		let i = function(e) {
			var t = !(ba && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || xa && e.shiftKey && e.key && e.key.length == 1 || e.key == "Unidentified") && e.key || (e.shiftKey ? ya : va)[e.keyCode] || e.key || "Unidentified";
			return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
		}(t), a = yn(_n(i, 0)) == i.length && i != " ", o = "", s = !1, c = !1, l = !1;
		gm && gm.view == n && gm.scope == r && (o = gm.prefix + " ", Cd.indexOf(t.keyCode) < 0 && (c = !0, gm = null));
		let u = /* @__PURE__ */ new Set(), d = (e) => {
			if (e) {
				for (let t of e.run) if (!u.has(t) && (u.add(t), t(n))) return e.stopPropagation && (l = !0), !0;
				e.preventDefault && (e.stopPropagation && (l = !0), c = !0);
			}
			return !1;
		}, f = e[r], p, m;
		return f && (d(f[o + fm(i, t, !a)]) ? s = !0 : a && (t.altKey || t.metaKey || t.ctrlKey) && !(F.windows && t.ctrlKey && t.altKey) && !(F.mac && t.altKey && !(t.ctrlKey || t.metaKey)) && (p = va[t.keyCode]) && p != i ? (d(f[o + fm(p, t, !0)]) || t.shiftKey && (m = ya[t.keyCode]) != i && m != p && d(f[o + fm(m, t, !1)])) && (s = !0) : a && t.shiftKey && d(f[o + fm(i, t, !0)]) && (s = !0), !s && d(f._any) && (s = !0)), c && (s = !0), s && l && t.stopPropagation(), ym = null, s;
	}(function(e) {
		let t = e.facet(mm), n = hm.get(t);
		return n || hm.set(t, n = vm(t.reduce((e, t) => e.concat(t), []))), n;
	}(t.state), e, t, "editor");
} })), mm = /*@__PURE__*/ M.define({ enables: pm }), hm = /*@__PURE__*/ new WeakMap(), gm = null, _m = 4e3;
function vm(e, t = dm) {
	let n = Object.create(null), r = Object.create(null), i = (e, t) => {
		let n = r[e];
		if (n == null) r[e] = t;
		else if (n != t) throw Error("Key binding " + e + " is used both as a regular binding and as a multi-stroke prefix");
	}, a = (e, r, a, o, s) => {
		let c = n[e] || (n[e] = Object.create(null)), l = r.split(/ (?!$)/).map((e) => function(e, t) {
			let n = e.split(/-(?!$)/), r = n[n.length - 1], i, a, o, s;
			r == "Space" && (r = " ");
			for (let e = 0; e < n.length - 1; ++e) {
				let r = n[e];
				if (/^(cmd|meta|m)$/i.test(r)) s = !0;
				else if (/^a(lt)?$/i.test(r)) i = !0;
				else if (/^(c|ctrl|control)$/i.test(r)) a = !0;
				else if (/^s(hift)?$/i.test(r)) o = !0;
				else if (/^mod$/i.test(r)) t == "mac" ? s = !0 : a = !0;
				else throw Error("Unrecognized modifier name: " + r);
			}
			return i && (r = "Alt-" + r), a && (r = "Ctrl-" + r), s && (r = "Meta-" + r), o && (r = "Shift-" + r), r;
		}(e, t));
		for (let t = 1; t < l.length; t++) {
			let n = l.slice(0, t).join(" ");
			i(n, !0), c[n] || (c[n] = {
				preventDefault: !0,
				stopPropagation: !1,
				run: [(t) => {
					let r = gm = {
						view: t,
						prefix: n,
						scope: e
					};
					return setTimeout(() => {
						gm == r && (gm = null);
					}, _m), !0;
				}]
			});
		}
		let u = l.join(" ");
		i(u, !1);
		let d = c[u] || (c[u] = {
			preventDefault: !1,
			stopPropagation: !1,
			run: (c._any?.run)?.slice() || []
		});
		a && d.run.push(a), o && (d.preventDefault = !0), s && (d.stopPropagation = !0);
	};
	for (let r of e) {
		let e = r.scope ? r.scope.split(" ") : ["editor"];
		if (r.any) for (let t of e) {
			let e = n[t] || (n[t] = Object.create(null));
			e._any ||= {
				preventDefault: !1,
				stopPropagation: !1,
				run: []
			};
			let { any: i } = r;
			for (let t in e) e[t].run.push((e) => i(e, ym));
		}
		let i = r[t] || r.key;
		if (i) for (let t of e) a(t, i, r.run, r.preventDefault, r.stopPropagation), r.shift && a(t, "Shift-" + i, r.shift, r.preventDefault, r.stopPropagation);
	}
	return n;
}
var ym = null, bm = class e {
	constructor(e, t, n, r, i) {
		this.className = e, this.left = t, this.top = n, this.width = r, this.height = i;
	}
	draw() {
		let e = document.createElement("div");
		return e.className = this.className, this.adjust(e), e;
	}
	update(e, t) {
		return t.className == this.className && (this.adjust(e), !0);
	}
	adjust(e) {
		e.style.left = this.left + "px", e.style.top = this.top + "px", this.width != null && (e.style.width = this.width + "px"), e.style.height = this.height + "px";
	}
	eq(e) {
		return this.left == e.left && this.top == e.top && this.width == e.width && this.height == e.height && this.className == e.className;
	}
	static forRange(t, n, r) {
		if (r.empty) {
			let i = t.coordsAtPos(r.head, r.assoc || 1);
			if (!i) return [];
			let a = xm(t);
			return [new e(n, i.left - a.left, i.top - a.top, null, i.bottom - i.top)];
		}
		return Cm(t, n, r);
	}
};
function xm(e) {
	let t = e.scrollDOM.getBoundingClientRect();
	return {
		left: (e.textDirection == L.LTR ? t.left : t.right - e.scrollDOM.clientWidth * e.scaleX) - e.scrollDOM.scrollLeft * e.scaleX,
		top: t.top - e.scrollDOM.scrollTop * e.scaleY
	};
}
function Sm(e, t, n, r) {
	let i = e.coordsAtPos(t, n * 2);
	if (!i) return r;
	let a = e.dom.getBoundingClientRect(), o = (i.top + i.bottom) / 2, s = e.posAtCoords({
		x: a.left + 1,
		y: o
	}), c = e.posAtCoords({
		x: a.right - 1,
		y: o
	});
	return s == null || c == null ? r : {
		from: Math.max(r.from, Math.min(s, c)),
		to: Math.min(r.to, Math.max(s, c))
	};
}
function Cm(e, t, n) {
	if (n.to <= e.viewport.from || n.from >= e.viewport.to) return [];
	let r = Math.max(n.from, e.viewport.from), i = Math.min(n.to, e.viewport.to), a = e.textDirection == L.LTR, o = e.contentDOM, s = o.getBoundingClientRect(), c = xm(e), l = o.querySelector(".cm-line"), u = l && window.getComputedStyle(l), d = s.left + (u ? parseInt(u.paddingLeft) + Math.min(0, parseInt(u.textIndent)) : 0), f = s.right - (u ? parseInt(u.paddingRight) : 0), p = nd(e, r, 1), m = nd(e, i, -1), h = p.type == _o.Text ? p : null, g = m.type == _o.Text ? m : null;
	if (h && (e.lineWrapping || p.widgetLineBreaks) && (h = Sm(e, r, 1, h)), g && (e.lineWrapping || m.widgetLineBreaks) && (g = Sm(e, i, -1, g)), h && g && h.from == g.from && h.to == g.to) return v(y(n.from, n.to, h));
	{
		let t = h ? y(n.from, null, h) : b(p, !1), r = g ? y(null, n.to, g) : b(m, !0), i = [];
		return (h || p).to < (g || m).from - (h && g ? 1 : 0) || p.widgetLineBreaks > 1 && t.bottom + e.defaultLineHeight / 2 < r.top ? i.push(_(d, t.bottom, f, r.top)) : t.bottom < r.top && e.elementAtHeight((t.bottom + r.top) / 2).type == _o.Text && (t.bottom = r.top = (t.bottom + r.top) / 2), v(t).concat(i).concat(v(r));
	}
	function _(e, n, r, i) {
		return new bm(t, e - c.left, n - c.top, Math.max(0, r - e), i - n);
	}
	function v({ top: e, bottom: t, horizontal: n }) {
		let r = [];
		for (let i = 0; i < n.length; i += 2) r.push(_(n[i], e, n[i + 1], t));
		return r;
	}
	function y(t, n, r) {
		let i = 1e9, o = -1e9, s = [];
		function c(t, n, c, l, u) {
			let p = e.coordsAtPos(t, t == r.to ? -2 : 2), m = e.coordsAtPos(c, c == r.from ? 2 : -2);
			p && m && (i = Math.min(p.top, m.top, i), o = Math.max(p.bottom, m.bottom, o), u == L.LTR ? s.push(a && n ? d : p.left, a && l ? f : m.right) : s.push(!a && l ? d : m.left, !a && n ? f : p.right));
		}
		let l = t ?? r.from, u = n ?? r.to;
		for (let r of e.visibleRanges) if (r.to > l && r.from < u) for (let i = Math.max(r.from, l), a = Math.min(r.to, u);;) {
			let r = e.state.doc.lineAt(i);
			for (let o of e.bidiSpans(r)) {
				let e = o.from + r.from, s = o.to + r.from;
				if (e >= a) break;
				s > i && c(Math.max(e, i), t == null && e <= l, Math.min(s, a), n == null && s >= u, o.dir);
			}
			if ((i = r.to + 1) >= a) break;
		}
		return s.length == 0 && c(l, t == null, u, n == null, e.textDirection), {
			top: i,
			bottom: o,
			horizontal: s
		};
	}
	function b(e, t) {
		let n = s.top + (t ? e.top : e.bottom);
		return {
			top: n,
			bottom: n,
			horizontal: []
		};
	}
}
var wm = class {
	constructor(e, t) {
		this.view = e, this.layer = t, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
			read: this.measure.bind(this),
			write: this.draw.bind(this)
		}, this.dom = e.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), t.above && this.dom.classList.add("cm-layer-above"), t.class && this.dom.classList.add(t.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(e.state), e.requestMeasure(this.measureReq), t.mount && t.mount(this.dom, e);
	}
	update(e) {
		e.startState.facet(Tm) != e.state.facet(Tm) && this.setOrder(e.state), (this.layer.update(e, this.dom) || e.geometryChanged) && (this.scale(), e.view.requestMeasure(this.measureReq));
	}
	docViewUpdate(e) {
		this.layer.updateOnDocViewUpdate !== !1 && e.requestMeasure(this.measureReq);
	}
	setOrder(e) {
		let t = 0, n = e.facet(Tm);
		for (; t < n.length && n[t] != this.layer;) t++;
		this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - t);
	}
	measure() {
		return this.layer.markers(this.view);
	}
	scale() {
		let { scaleX: e, scaleY: t } = this.view;
		(e != this.scaleX || t != this.scaleY) && (this.scaleX = e, this.scaleY = t, this.dom.style.transform = `scale(${1 / e}, ${1 / t})`);
	}
	draw(e) {
		if (e.length != this.drawn.length || e.some((e, t) => !function(e, t) {
			return e.constructor == t.constructor && e.eq(t);
		}(e, this.drawn[t]))) {
			let t = this.dom.firstChild, n = 0;
			for (let r of e) r.update && t && r.constructor && this.drawn[n].constructor && r.update(t, this.drawn[n]) ? (t = t.nextSibling, n++) : this.dom.insertBefore(r.draw(), t);
			for (; t;) {
				let e = t.nextSibling;
				t.remove(), t = e;
			}
			this.drawn = e, F.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none");
		}
	}
	destroy() {
		this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove();
	}
}, Tm = /*@__PURE__*/ M.define();
function Em(e) {
	return [sl.define((t) => new wm(t, e)), Tm.of(e)];
}
var eh = !F.ios, th = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		cursorBlinkRate: 1200,
		drawRangeCursor: !0,
		iosSelectionHandles: !0
	}, {
		cursorBlinkRate: (e, t) => Math.min(e, t),
		drawRangeCursor: (e, t) => e || t
	});
} });
function nh(e = {}) {
	return [
		th.of(e),
		ih,
		oh,
		ch,
		Tc.of(!0)
	];
}
function rh(e) {
	return e.startState.facet(th) != e.state.facet(th);
}
var ih = /*@__PURE__*/ Em({
	above: !0,
	markers(e) {
		let { state: t } = e, n = t.facet(th), r = [];
		for (let i of t.selection.ranges) {
			let a = i == t.selection.main;
			if (i.empty || n.drawRangeCursor && !(a && F.ios && n.iosSelectionHandles)) {
				let t = a ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary", n = i.empty ? i : j.cursor(i.head, i.assoc);
				for (let i of bm.forRange(e, t, n)) r.push(i);
			}
		}
		return r;
	},
	update(e, t) {
		e.transactions.some((e) => e.selection) && (t.style.animationName = t.style.animationName == "cm-blink" ? "cm-blink2" : "cm-blink");
		let n = rh(e);
		return n && ah(e.state, t), e.docChanged || e.selectionSet || n;
	},
	mount(e, t) {
		ah(t.state, e);
	},
	class: "cm-cursorLayer"
});
function ah(e, t) {
	t.style.animationDuration = e.facet(th).cursorBlinkRate + "ms";
}
var oh = /*@__PURE__*/ Em({
	above: !1,
	markers(e) {
		let t = [], { main: n, ranges: r } = e.state.selection;
		for (let i of r) if (!i.empty && (eh || i != n)) for (let n of bm.forRange(e, "cm-selectionBackground", i)) t.push(n);
		if (F.ios && !n.empty && e.state.facet(th).iosSelectionHandles) {
			for (let r of bm.forRange(e, "cm-selectionHandle cm-selectionHandle-start", j.cursor(n.from, 1))) t.push(r);
			for (let r of bm.forRange(e, "cm-selectionHandle cm-selectionHandle-end", j.cursor(n.to, 1))) t.push(r);
		}
		return t;
	},
	update(e, t) {
		return e.docChanged || e.selectionSet || e.viewportChanged || rh(e);
	},
	class: "cm-selectionLayer"
}), sh = F.gecko && F.gecko_version == 153 ? "#ffffff01" : "transparent", ch = /*@__PURE__*/ hr.highest(/*@__PURE__*/ B.theme({
	".cm-line": {
		...eh ? { "& ::selection, &::selection": { backgroundColor: `${sh} !important` } } : {},
		caretColor: "transparent !important"
	},
	".cm-content": {
		caretColor: "transparent !important",
		"& :focus": {
			caretColor: "initial !important",
			...eh ? { "&::selection, & ::selection": { backgroundColor: "Highlight !important" } } : {}
		}
	}
}));
/x/.unicode;
var lh = /*@__PURE__*/ I.line({ class: "cm-activeLine" }), uh = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.decorations = this.getDeco(e);
	}
	update(e) {
		(e.docChanged || e.selectionSet) && (this.decorations = this.getDeco(e.view));
	}
	getDeco(e) {
		let t = -1, n = [];
		for (let r of e.state.selection.ranges) {
			let i = e.lineBlockAt(r.head);
			i.from > t && (n.push(lh.range(i.from)), t = i.from);
		}
		return I.set(n);
	}
}, { decorations: (e) => e.decorations }), dh = "-10000px", fh = class {
	constructor(e, t, n, r) {
		this.facet = t, this.createTooltipView = n, this.removeTooltipView = r, this.input = e.state.facet(t), this.tooltips = this.input.filter((e) => e);
		let i = null;
		this.tooltipViews = this.tooltips.map((e) => i = n(e, i));
	}
	update(e, t) {
		var n;
		let r = e.state.facet(this.facet), i = r.filter((e) => e);
		if (r === this.input) {
			for (let t of this.tooltipViews) t.update && t.update(e);
			return !1;
		}
		let a = [], o = t ? [] : null;
		for (let n = 0; n < i.length; n++) {
			let r = i[n], s = -1;
			if (r) {
				for (let e = 0; e < this.tooltips.length; e++) {
					let t = this.tooltips[e];
					t && t.create == r.create && (s = e);
				}
				if (s < 0) a[n] = this.createTooltipView(r, n ? a[n - 1] : null), o && (o[n] = !!r.above);
				else {
					let r = a[n] = this.tooltipViews[s];
					o && (o[n] = t[s]), r.update && r.update(e);
				}
			}
		}
		for (let e of this.tooltipViews) a.indexOf(e) < 0 && (this.removeTooltipView(e), (n = e.destroy) == null || n.call(e));
		return t && (o.forEach((e, n) => t[n] = e), t.length = o.length), this.input = r, this.tooltips = i, this.tooltipViews = a, !0;
	}
};
function ph(e) {
	let t = e.dom.ownerDocument.documentElement, n = t.clientWidth, r = getComputedStyle(t);
	if (!/stable/.test(r.scrollbarGutter || "")) return {
		left: 0,
		right: n
	};
	let i = t.getBoundingClientRect(), a = e.win.scrollX;
	return {
		left: Math.max(0, i.left + a - parseFloat(r.marginLeft)),
		right: Math.min(n, i.right + a + parseFloat(r.marginRight))
	};
}
function mh(e) {
	let { left: t, right: n } = ph(e);
	return {
		top: 0,
		left: t,
		right: n,
		bottom: e.dom.ownerDocument.documentElement.clientHeight
	};
}
var hh = /*@__PURE__*/ M.define({ combine: (e) => ({
	position: F.ios ? "absolute" : e.find((e) => e.position)?.position || "fixed",
	parent: e.find((e) => e.parent)?.parent || null,
	tooltipSpace: e.find((e) => e.tooltipSpace)?.tooltipSpace || mh
}) }), gh = /*@__PURE__*/ new WeakMap(), _h = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.view = e, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
		let t = e.state.facet(hh);
		this.position = t.position, this.parent = t.parent, this.classes = e.themeClasses, this.createContainer(), this.measureReq = {
			read: this.readMeasure.bind(this),
			write: this.writeMeasure.bind(this),
			key: this
		}, this.resizeObserver = typeof ResizeObserver == "function" ? new ResizeObserver(() => this.measureSoon()) : null, this.manager = new fh(e, xh, (e, t) => this.createTooltip(e, t), (e) => {
			this.resizeObserver && this.resizeObserver.unobserve(e.dom), e.dom.remove();
		}), this.above = this.manager.tooltips.map((e) => !!e.above), this.intersectionObserver = typeof IntersectionObserver == "function" ? new IntersectionObserver((e) => {
			Date.now() > this.lastTransaction - 50 && e.length > 0 && e[e.length - 1].intersectionRatio < 1 && this.measureSoon();
		}, { threshold: [1] }) : null, this.observeIntersection(), e.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure();
	}
	createContainer() {
		this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom;
	}
	observeIntersection() {
		if (this.intersectionObserver) {
			this.intersectionObserver.disconnect();
			for (let e of this.manager.tooltipViews) this.intersectionObserver.observe(e.dom);
		}
	}
	measureSoon() {
		this.measureTimeout < 0 && (this.measureTimeout = setTimeout(() => {
			this.measureTimeout = -1, this.maybeMeasure();
		}, 50));
	}
	update(e) {
		e.transactions.length && (this.lastTransaction = Date.now());
		let t = this.manager.update(e, this.above);
		t && this.observeIntersection();
		let n = t || e.geometryChanged, r = e.state.facet(hh);
		if (r.position != this.position && !this.madeAbsolute) {
			this.position = r.position;
			for (let e of this.manager.tooltipViews) e.dom.style.position = this.position;
			n = !0;
		}
		if (r.parent != this.parent) {
			this.parent && this.container.remove(), this.parent = r.parent, this.createContainer();
			for (let e of this.manager.tooltipViews) this.container.appendChild(e.dom);
			n = !0;
		} else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
		n && this.maybeMeasure();
	}
	createTooltip(e, t) {
		let n = e.create(this.view), r = t ? t.dom : null;
		if (n.dom.classList.add("cm-tooltip"), e.arrow && !n.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
			let e = document.createElement("div");
			e.className = "cm-tooltip-arrow", n.dom.appendChild(e);
		}
		return n.dom.style.position = this.position, n.dom.style.top = dh, n.dom.style.left = "0px", this.container.insertBefore(n.dom, r), n.mount && n.mount(this.view), this.resizeObserver && this.resizeObserver.observe(n.dom), n;
	}
	destroy() {
		var e, t, n;
		this.view.win.removeEventListener("resize", this.measureSoon);
		for (let t of this.manager.tooltipViews) t.dom.remove(), (e = t.destroy) == null || e.call(t);
		this.parent && this.container.remove(), (t = this.resizeObserver) == null || t.disconnect(), (n = this.intersectionObserver) == null || n.disconnect(), clearTimeout(this.measureTimeout);
	}
	readMeasure() {
		let e = 1, t = 1, n = !1, r = 0;
		if (this.position == "fixed" && this.manager.tooltipViews.length) {
			let { dom: e } = this.manager.tooltipViews[0];
			if (F.safari) {
				if (e.style.top == dh && e.style.left == "0px") {
					let t = e.getBoundingClientRect();
					n = Math.abs(t.top + 1e4) > 1 || Math.abs(t.left) > 1;
				}
			} else n = !!e.offsetParent && e.offsetParent != this.container.ownerDocument.body;
		}
		if (n || this.position == "absolute") {
			if (this.parent) {
				let n = this.parent.getBoundingClientRect();
				n.width && n.height && (e = n.width / this.parent.offsetWidth, t = n.height / this.parent.offsetHeight);
			} else ({scaleX: e, scaleY: t} = this.view.viewState);
		} else r = ph(this.view).left;
		return {
			visible: ls(this.view.scrollDOM.getBoundingClientRect(), bl(this.view)),
			parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
			pos: this.manager.tooltips.map((e, t) => {
				let n = this.manager.tooltipViews[t];
				return n.getCoords ? n.getCoords(e.pos) : this.view.coordsAtPos(e.pos);
			}),
			size: this.manager.tooltipViews.map(({ dom: e }) => e.getBoundingClientRect()),
			space: this.view.state.facet(hh).tooltipSpace(this.view),
			scaleX: e,
			scaleY: t,
			makeAbsolute: n,
			fixedLeft: r
		};
	}
	writeMeasure(e) {
		if (e.makeAbsolute) {
			this.madeAbsolute = !0, this.position = "absolute";
			for (let e of this.manager.tooltipViews) e.dom.style.position = "absolute";
		}
		let { visible: t, space: n, scaleX: r, scaleY: i } = e, a = [];
		for (let o = 0; o < this.manager.tooltips.length; o++) {
			let s = this.manager.tooltips[o], c = this.manager.tooltipViews[o], { dom: l } = c, u = e.pos[o], d = e.size[o];
			if (!u || s.clip !== !1 && (u.bottom <= Math.max(t.top, n.top) || u.top >= Math.min(t.bottom, n.bottom) || u.right < Math.max(t.left, n.left) - .1 || u.left > Math.min(t.right, n.right) + .1)) {
				l.style.top = dh;
				continue;
			}
			let f = s.arrow ? c.dom.querySelector(".cm-tooltip-arrow") : null, p = f ? 7 : 0, m = d.right - d.left, h = gh.get(c) ?? d.bottom - d.top, g = c.offset || bh, _ = this.view.textDirection == L.LTR, v = d.width > n.right - n.left ? _ ? n.left : n.right - d.width : _ ? Math.max(n.left, Math.min(u.left - (f ? 14 : 0) + g.x, n.right - m)) : Math.min(Math.max(n.left, u.left - m + (f ? 14 : 0) - g.x), n.right - m), y = this.above[o];
			!s.strictSide && (y ? u.top - h - p - g.y < n.top : u.bottom + h + p + g.y > n.bottom) && y == n.bottom - u.bottom > u.top - n.top && (y = this.above[o] = !y);
			let b = (y ? u.top - n.top : n.bottom - u.bottom) - p;
			if (b < h && c.resize !== !1) {
				if (b < this.view.defaultLineHeight) {
					l.style.top = dh;
					continue;
				}
				gh.set(c, h), l.style.height = (h = b) / i + "px";
			} else l.style.height && (l.style.height = "");
			let x = y ? u.top - h - p - g.y : u.bottom + p + g.y, S = v + m;
			if (c.overlap !== !0) for (let e of a) e.left < S && e.right > v && e.top < x + h && e.bottom > x && (x = y ? e.top - h - 2 - p : e.bottom + p + 2);
			if (this.position == "absolute" ? (l.style.top = (x - e.parent.top) / i + "px", vh(l, (v - e.parent.left) / r)) : (l.style.top = x / i + "px", vh(l, (v - e.fixedLeft) / r)), f) {
				let e = u.left + (_ ? g.x : -g.x) - (v + 14 - 7);
				f.style.left = e / r + "px";
			}
			c.overlap !== !0 && a.push({
				left: v,
				top: x,
				right: S,
				bottom: x + h
			}), l.classList.toggle("cm-tooltip-above", y), l.classList.toggle("cm-tooltip-below", !y), c.positioned && c.positioned(e.space);
		}
	}
	maybeMeasure() {
		if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView))) for (let e of this.manager.tooltipViews) e.dom.style.top = dh;
	}
}, { eventObservers: { scroll() {
	this.maybeMeasure();
} } });
function vh(e, t) {
	let n = parseInt(e.style.left, 10);
	(isNaN(n) || Math.abs(t - n) > 1) && (e.style.left = t + "px");
}
var yh = /*@__PURE__*/ B.baseTheme({
	".cm-tooltip": {
		zIndex: 500,
		boxSizing: "border-box"
	},
	"&light .cm-tooltip": {
		border: "1px solid #bbb",
		backgroundColor: "#f5f5f5"
	},
	"&light .cm-tooltip-section:not(:first-child)": { borderTop: "1px solid #bbb" },
	"&dark .cm-tooltip": {
		backgroundColor: "#333338",
		color: "white"
	},
	".cm-tooltip-arrow": {
		height: "7px",
		width: "14px",
		position: "absolute",
		zIndex: -1,
		overflow: "hidden",
		"&:before, &:after": {
			content: "''",
			position: "absolute",
			width: 0,
			height: 0,
			borderLeft: "7px solid transparent",
			borderRight: "7px solid transparent"
		},
		".cm-tooltip-above &": {
			bottom: "-7px",
			"&:before": { borderTop: "7px solid #bbb" },
			"&:after": {
				borderTop: "7px solid #f5f5f5",
				bottom: "1px"
			}
		},
		".cm-tooltip-below &": {
			top: "-7px",
			"&:before": { borderBottom: "7px solid #bbb" },
			"&:after": {
				borderBottom: "7px solid #f5f5f5",
				top: "1px"
			}
		}
	},
	"&dark .cm-tooltip .cm-tooltip-arrow": {
		"&:before": {
			borderTopColor: "#333338",
			borderBottomColor: "#333338"
		},
		"&:after": {
			borderTopColor: "transparent",
			borderBottomColor: "transparent"
		}
	}
}), bh = {
	x: 0,
	y: 0
}, xh = /*@__PURE__*/ M.define({ enables: [_h, yh] }), Sh = /*@__PURE__*/ M.define({ combine: (e) => e.reduce((e, t) => e.concat(t), []) }), Ch = class e {
	static create(t) {
		return new e(t);
	}
	constructor(e) {
		this.view = e, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new fh(e, Sh, (e, t) => this.createHostedView(e, t), (e) => e.dom.remove());
	}
	createHostedView(e, t) {
		let n = e.create(this.view);
		return n.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(n.dom, t ? t.dom.nextSibling : this.dom.firstChild), this.mounted && n.mount && n.mount(this.view), n;
	}
	mount(e) {
		for (let t of this.manager.tooltipViews) t.mount && t.mount(e);
		this.mounted = !0;
	}
	positioned(e) {
		for (let t of this.manager.tooltipViews) t.positioned && t.positioned(e);
	}
	update(e) {
		this.manager.update(e);
	}
	destroy() {
		var e;
		for (let t of this.manager.tooltipViews) (e = t.destroy) == null || e.call(t);
	}
	passProp(e) {
		let t;
		for (let n of this.manager.tooltipViews) {
			let r = n[e];
			if (r !== void 0) {
				if (t === void 0) t = r;
				else if (t !== r) return;
			}
		}
		return t;
	}
	get offset() {
		return this.passProp("offset");
	}
	get getCoords() {
		return this.passProp("getCoords");
	}
	get overlap() {
		return this.passProp("overlap");
	}
	get resize() {
		return this.passProp("resize");
	}
}, wh = /*@__PURE__*/ xh.compute([Sh], (e) => {
	let t = e.facet(Sh);
	return t.length === 0 ? null : {
		pos: Math.min(...t.map((e) => e.pos)),
		end: Math.max(...t.map((e) => e.end ?? e.pos)),
		create: Ch.create,
		above: t[0].above,
		arrow: t.some((e) => e.arrow)
	};
}), Th = /*@__PURE__*/ M.define(), Eh = class {
	constructor(e, t, n, r, i, a) {
		this.view = e, this.source = t, this.field = n, this.locked = r, this.setHover = i, this.hoverTime = a, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
			x: 0,
			y: 0,
			target: e.dom,
			time: 0
		}, this.checkHover = this.checkHover.bind(this), e.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), e.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this));
	}
	update(e) {
		this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout(() => this.startHover(), 20));
	}
	get active() {
		return this.view.state.field(this.field);
	}
	checkHover() {
		if (this.hoverTimeout = -1, this.active.length) return;
		let e = Date.now() - this.lastMove.time;
		e < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - e) : this.startHover();
	}
	startHover() {
		clearTimeout(this.restartTimeout);
		let { view: e, lastMove: t } = this, n = e.docView.tile.nearest(t.target);
		if (!n) return;
		let r, i = 1;
		if (n.isWidget()) r = n.posAtStart;
		else {
			if ((r = e.posAtCoords(t)) == null) return;
			let n = e.coordsAtPos(r);
			if (!n || t.y < n.top || t.y > n.bottom) return;
			let a = e.bidiSpans(e.state.doc.lineAt(r)).find((e) => e.from <= r && e.to >= r), o = a && a.dir == L.RTL ? -1 : 1;
			i = t.x < n.left ? -o : o;
			let s = i < 0 ? r ? e.coordsForChar(r - 1) : null : r < e.state.doc.length ? e.coordsForChar(r) : null, c = Math.max(s ? s.right - s.left : 0, e.defaultCharacterWidth);
			if (t.x < n.left - c || t.x > n.right + c) return;
		}
		this.activateHover(e, r, i);
	}
	activateHover(e, t, n, r) {
		let i = this.source(e, t, n), a = (t) => {
			if (t && (!Array.isArray(t) || t.length)) {
				let n = Array.isArray(t) ? t : [t];
				r && this.locked.set(n, r), e.dispatch({ effects: this.setHover.of(n) });
			}
		};
		if (i && "then" in i) {
			let n = this.pending = { pos: t };
			i.then((e) => {
				this.pending == n && (this.pending = null, a(e));
			}, (t) => rl(e.state, t, "hover tooltip"));
		} else a(i);
	}
	get tooltip() {
		let e = this.view.plugin(_h), t = e ? e.manager.tooltips.findIndex((e) => e.create == Ch.create) : -1;
		return t > -1 ? e.manager.tooltipViews[t] : null;
	}
	mousemove(e) {
		this.lastMove = {
			x: e.clientX,
			y: e.clientY,
			target: e.target,
			time: Date.now()
		}, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
		let { active: t, tooltip: n } = this;
		if (t.length && !this.locked.has(t) && n && !function(e, t) {
			let { left: n, right: r, top: i, bottom: a } = e.getBoundingClientRect(), o;
			if (o = e.querySelector(".cm-tooltip-arrow")) {
				let e = o.getBoundingClientRect();
				i = Math.min(e.top, i), a = Math.max(e.bottom, a);
			}
			return t.clientX >= n - eg && t.clientX <= r + eg && t.clientY >= i - eg && t.clientY <= a + eg;
		}(n.dom, e) || this.pending) {
			let { pos: n } = t[0] || this.pending, r = t[0]?.end ?? n;
			(n == r ? this.view.posAtCoords(this.lastMove) != n : !function(e, t, n, r, i, a) {
				let o = e.scrollDOM.getBoundingClientRect(), s = e.documentTop + e.documentPadding.top + e.contentHeight;
				if (o.left > r || o.right < r || o.top > i || Math.min(o.bottom, s) < i) return !1;
				let c = e.posAtCoords({
					x: r,
					y: i
				}, !1);
				return c >= t && c <= n;
			}(this.view, n, r, e.clientX, e.clientY)) && (this.view.dispatch({ effects: this.setHover.of([]) }), this.pending = null);
		}
	}
	mouseleave(e) {
		clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
		let { active: t } = this;
		if (t.length && !this.locked.has(t)) {
			let { tooltip: t } = this;
			t && t.dom.contains(e.relatedTarget) ? this.watchTooltipLeave(t.dom) : this.view.dispatch({ effects: this.setHover.of([]) });
		}
	}
	watchTooltipLeave(e) {
		let t = (n) => {
			e.removeEventListener("mouseleave", t);
			let { active: r } = this;
			r.length && !this.locked.has(r) && !this.view.dom.contains(n.relatedTarget) && this.view.dispatch({ effects: this.setHover.of([]) });
		};
		e.addEventListener("mouseleave", t);
	}
	destroy() {
		clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove);
	}
}, eg = 4;
function tg(e, t = {}) {
	let n = N.define(), r = /* @__PURE__ */ new WeakMap(), i = fr.define({
		create() {
			return [];
		},
		update(e, a) {
			let o = r.get(e);
			if (e.length && (t.hideOnChange && (a.docChanged || a.selection) || o && o(a) ? e = [] : t.hideOn && (e = e.filter((e) => !t.hideOn(a, e)))), a.docChanged && e.length) {
				let t = [];
				for (let n of e) {
					let e = a.changes.mapPos(n.pos, -1, xn.TrackDel);
					if (e != null) {
						let r = Object.assign(Object.create(null), n);
						r.pos = e, r.end != null && (r.end = a.changes.mapPos(r.end)), t.push(r);
					}
				}
				e = t;
			}
			for (let t of a.effects) t.is(n) && (e = t.value, o = void 0), (t.is(rg) && !t.value || t.value == i) && (e = []);
			return e.length && o && r.set(e, o), e;
		},
		provide: (e) => Sh.from(e)
	}), a = sl.define((a) => new Eh(a, e, i, r, n, t.hoverTime || 300));
	return {
		active: i,
		extension: [
			i,
			a,
			Th.of(a),
			wh
		]
	};
}
function ng(e, t) {
	let n = e.plugin(_h);
	if (!n) return null;
	let r = n.manager.tooltips.indexOf(t);
	return r < 0 ? null : n.manager.tooltipViews[r];
}
var rg = /*@__PURE__*/ N.define(), ig = /*@__PURE__*/ M.define({ combine(e) {
	let t, n;
	for (let r of e) t ||= r.topContainer, n ||= r.bottomContainer;
	return {
		topContainer: t,
		bottomContainer: n
	};
} }), ag = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.input = e.state.facet(cg), this.specs = this.input.filter((e) => e), this.panels = this.specs.map((t) => t(e));
		let t = e.state.facet(ig);
		this.top = new og(e, !0, t.topContainer), this.bottom = new og(e, !1, t.bottomContainer), this.top.sync(this.panels.filter((e) => e.top)), this.bottom.sync(this.panels.filter((e) => !e.top));
		for (let e of this.panels) e.dom.classList.add("cm-panel"), e.mount && e.mount();
	}
	update(e) {
		let t = e.state.facet(ig);
		this.top.container != t.topContainer && (this.top.sync([]), this.top = new og(e.view, !0, t.topContainer)), this.bottom.container != t.bottomContainer && (this.bottom.sync([]), this.bottom = new og(e.view, !1, t.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
		let n = e.state.facet(cg);
		if (n != this.input) {
			let t = n.filter((e) => e), r = [], i = [], a = [], o = [];
			for (let n of t) {
				let t = this.specs.indexOf(n), s;
				t < 0 ? (s = n(e.view), o.push(s)) : (s = this.panels[t], s.update && s.update(e)), r.push(s), (s.top ? i : a).push(s);
			}
			this.specs = t, this.panels = r, this.top.sync(i), this.bottom.sync(a);
			for (let e of o) e.dom.classList.add("cm-panel"), e.mount && e.mount();
		} else for (let t of this.panels) t.update && t.update(e);
	}
	destroy() {
		this.top.sync([]), this.bottom.sync([]);
	}
}, { provide: (e) => B.coveredMargins.of((t) => {
	let n = t.plugin(e), r, i, a;
	return n ? (n.top.dom && !n.top.container && (r = n.top.dom.getBoundingClientRect().bottom, a = n.top.dom), n.bottom.dom && !n.bottom.container && (i = n.bottom.dom.getBoundingClientRect().top, a = n.bottom.dom), a ? {
		top: r,
		bottom: i,
		elt: a
	} : null) : null;
}) }), og = class {
	constructor(e, t, n) {
		this.view = e, this.top = t, this.container = n, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses();
	}
	sync(e) {
		for (let t of this.panels) t.destroy && e.indexOf(t) < 0 && t.destroy();
		this.panels = e, this.syncDOM();
	}
	syncDOM() {
		if (this.panels.length == 0) {
			this.dom &&= (this.dom.remove(), void 0);
			return;
		}
		if (!this.dom) {
			this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom";
			let e = this.container || this.view.dom;
			e.insertBefore(this.dom, this.top ? e.firstChild : null);
		}
		let e = this.dom.firstChild;
		for (let t of this.panels) if (t.dom.parentNode == this.dom) {
			for (; e != t.dom;) e = sg(e);
			e = e.nextSibling;
		} else this.dom.insertBefore(t.dom, e);
		for (; e;) e = sg(e);
	}
	syncClasses() {
		if (this.container && this.classes != this.view.themeClasses) {
			for (let e of this.classes.split(" ")) e && this.container.classList.remove(e);
			for (let e of (this.classes = this.view.themeClasses).split(" ")) e && this.container.classList.add(e);
		}
	}
};
function sg(e) {
	let t = e.nextSibling;
	return e.remove(), t;
}
var cg = /*@__PURE__*/ M.define({ enables: ag }), lg = class extends vi {
	compare(e) {
		return this == e || this.constructor == e.constructor && this.eq(e);
	}
	eq(e) {
		return !1;
	}
	destroy(e) {}
};
lg.prototype.elementClass = "", lg.prototype.toDOM = void 0, lg.prototype.mapMode = xn.TrackBefore, lg.prototype.startSide = lg.prototype.endSide = -1, lg.prototype.point = !0;
var ug = /*@__PURE__*/ M.define(), dg = /*@__PURE__*/ M.define(), fg = {
	class: "",
	renderEmptyElements: !1,
	elementStyle: "",
	markers: () => P.empty,
	lineMarker: () => null,
	widgetMarker: () => null,
	lineMarkerChange: null,
	initialSpacer: null,
	updateSpacer: null,
	domEventHandlers: {},
	side: "before"
}, pg = /*@__PURE__*/ M.define(), mg = /*@__PURE__*/ M.define({ combine: (e) => e.some((e) => e) });
function hg(e) {
	let t = [gg];
	return e && e.fixed === !1 && t.push(mg.of(!0)), t;
}
var gg = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.view = e, this.domAfter = null, this.prevViewport = e.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = e.state.facet(pg).map((t) => new bg(e, t)), this.fixed = !e.state.facet(mg);
		for (let e of this.gutters) e.config.side == "after" ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
		this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), e.scrollDOM.insertBefore(this.dom, e.contentDOM);
	}
	getDOMAfter() {
		return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter;
	}
	update(e) {
		if (this.updateGutters(e)) {
			let t = this.prevViewport, n = e.view.viewport, r = Math.min(t.to, n.to) - Math.max(t.from, n.from);
			this.syncGutters(r < (n.to - n.from) * .8);
		}
		if (e.geometryChanged) {
			let e = this.view.contentHeight / this.view.scaleY + "px";
			this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e);
		}
		this.view.state.facet(mg) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = e.view.viewport;
	}
	syncGutters(e) {
		let t = this.dom.nextSibling;
		e && (this.dom.remove(), this.domAfter && this.domAfter.remove());
		let n = P.iter(this.view.state.facet(ug), this.view.viewport.from), r = [], i = this.gutters.map((e) => new yg(e, this.view.viewport, -this.view.documentPadding.top));
		for (let e of this.view.viewportLineBlocks) if (r.length && (r = []), Array.isArray(e.type)) {
			let t = !0;
			for (let a of e.type) if (a.type == _o.Text && t) {
				vg(n, r, a.from);
				for (let e of i) e.line(this.view, a, r);
				t = !1;
			} else if (a.widget) for (let e of i) e.widget(this.view, a);
		} else if (e.type == _o.Text) {
			vg(n, r, e.from);
			for (let t of i) t.line(this.view, e, r);
		} else if (e.widget) for (let t of i) t.widget(this.view, e);
		for (let e of i) e.finish();
		e && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter));
	}
	updateGutters(e) {
		let t = e.startState.facet(pg), n = e.state.facet(pg), r = e.docChanged || e.heightChanged || e.viewportChanged || !P.eq(e.startState.facet(ug), e.state.facet(ug), e.view.viewport.from, e.view.viewport.to);
		if (t == n) for (let t of this.gutters) t.update(e) && (r = !0);
		else {
			r = !0;
			let i = [];
			for (let r of n) {
				let n = t.indexOf(r);
				n < 0 ? i.push(new bg(this.view, r)) : (this.gutters[n].update(e), i.push(this.gutters[n]));
			}
			for (let e of this.gutters) e.dom.remove(), i.indexOf(e) < 0 && e.destroy();
			for (let e of i) e.config.side == "after" ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom);
			this.gutters = i;
		}
		return r;
	}
	destroy() {
		for (let e of this.gutters) e.destroy();
		this.dom.remove(), this.domAfter && this.domAfter.remove();
	}
}, { provide: (e) => B.coveredMargins.of((t) => {
	let n = t.plugin(e);
	if (!n || n.gutters.length == 0 || !n.fixed) return null;
	let r = n.dom.getBoundingClientRect(), i = n.domAfter?.getBoundingClientRect();
	return t.textDirection == L.LTR ? {
		left: r.right,
		right: i?.left,
		elt: n.dom
	} : {
		right: r.left,
		left: i?.right,
		elt: n.dom
	};
}) });
function _g(e) {
	return Array.isArray(e) ? e : [e];
}
function vg(e, t, n) {
	for (; e.value && e.from <= n;) e.from == n && t.push(e.value), e.next();
}
var yg = class {
	constructor(e, t, n) {
		this.gutter = e, this.height = n, this.i = 0, this.cursor = P.iter(e.markers, t.from);
	}
	addElement(e, t, n) {
		let { gutter: r } = this, i = (t.top - this.height) / e.scaleY, a = t.height / e.scaleY;
		if (this.i == r.elements.length) {
			let t = new xg(e, a, i, n);
			r.elements.push(t), r.dom.appendChild(t.dom);
		} else r.elements[this.i].update(e, a, i, n);
		this.height = t.bottom, this.i++;
	}
	line(e, t, n) {
		let r = [];
		vg(this.cursor, r, t.from), n.length && (r = r.concat(n));
		let i = this.gutter.config.lineMarker(e, t, r);
		i && r.unshift(i);
		let a = this.gutter;
		(r.length != 0 || a.config.renderEmptyElements) && this.addElement(e, t, r);
	}
	widget(e, t) {
		let n = this.gutter.config.widgetMarker(e, t.widget, t), r = n ? [n] : null;
		for (let n of e.state.facet(dg)) {
			let i = n(e, t.widget, t);
			i && (r ||= []).push(i);
		}
		r && this.addElement(e, t, r);
	}
	finish() {
		let e = this.gutter;
		for (; e.elements.length > this.i;) {
			let t = e.elements.pop();
			e.dom.removeChild(t.dom), t.destroy();
		}
	}
}, bg = class {
	constructor(e, t) {
		this.view = e, this.config = t, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
		for (let n in t.domEventHandlers) this.dom.addEventListener(n, (r) => {
			let i = r.target, a;
			if (i != this.dom && this.dom.contains(i)) {
				for (; i.parentNode != this.dom;) i = i.parentNode;
				let e = i.getBoundingClientRect();
				a = (e.top + e.bottom) / 2;
			} else a = r.clientY;
			let o = e.lineBlockAtHeight(a - e.documentTop);
			t.domEventHandlers[n](e, o, r) && r.preventDefault();
		});
		this.markers = _g(t.markers(e)), t.initialSpacer && (this.spacer = new xg(e, 0, 0, [t.initialSpacer(e)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none");
	}
	update(e) {
		let t = this.markers;
		if (this.markers = _g(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
			let t = this.config.updateSpacer(this.spacer.markers[0], e);
			t != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [t]);
		}
		let n = e.view.viewport;
		return !P.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : !1);
	}
	destroy() {
		for (let e of this.elements) e.destroy();
	}
}, xg = class {
	constructor(e, t, n, r) {
		this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(e, t, n, r);
	}
	update(e, t, n, r) {
		this.height != t && (this.height = t, this.dom.style.height = t + "px"), this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + "px" : ""), function(e, t) {
			if (e.length != t.length) return !1;
			for (let n = 0; n < e.length; n++) if (!e[n].compare(t[n])) return !1;
			return !0;
		}(this.markers, r) || this.setMarkers(e, r);
	}
	setMarkers(e, t) {
		let n = "cm-gutterElement", r = this.dom.firstChild;
		for (let i = 0, a = 0;;) {
			let o = a, s = i < t.length ? t[i++] : null, c = !1;
			if (s) {
				let e = s.elementClass;
				e && (n += " " + e);
				for (let e = a; e < this.markers.length; e++) if (this.markers[e].compare(s)) {
					o = e, c = !0;
					break;
				}
			} else o = this.markers.length;
			for (; a < o;) {
				let e = this.markers[a++];
				if (e.toDOM) {
					e.destroy(r);
					let t = r.nextSibling;
					r.remove(), r = t;
				}
			}
			if (!s) break;
			s.toDOM && (c ? r = r.nextSibling : this.dom.insertBefore(s.toDOM(e), r)), c && a++;
		}
		this.dom.className = n, this.markers = t;
	}
	destroy() {
		this.setMarkers(null, []);
	}
}, Sg = /*@__PURE__*/ M.define(), Cg = /*@__PURE__*/ M.define(), wg = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		formatNumber: String,
		domEventHandlers: {}
	}, { domEventHandlers(e, t) {
		let n = Object.assign({}, e);
		for (let e in t) {
			let r = n[e], i = t[e];
			n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i;
		}
		return n;
	} });
} }), Tg = class extends lg {
	constructor(e) {
		super(), this.number = e;
	}
	eq(e) {
		return this.number == e.number;
	}
	toDOM() {
		return document.createTextNode(this.number);
	}
};
function Eg(e, t) {
	return e.state.facet(wg).formatNumber(t, e.state);
}
var e_ = /*@__PURE__*/ pg.compute([wg], (e) => ({
	class: "cm-lineNumbers",
	renderEmptyElements: !1,
	markers(e) {
		return e.state.facet(Sg);
	},
	lineMarker(e, t, n) {
		return n.some((e) => e.toDOM) ? null : new Tg(Eg(e, e.state.doc.lineAt(t.from).number));
	},
	widgetMarker: (e, t, n) => {
		for (let r of e.state.facet(Cg)) {
			let i = r(e, t, n);
			if (i) return i;
		}
		return null;
	},
	lineMarkerChange: (e) => e.startState.facet(wg) != e.state.facet(wg),
	initialSpacer(e) {
		return new Tg(Eg(e, n_(e.state.doc.lines)));
	},
	updateSpacer(e, t) {
		let n = Eg(t.view, n_(t.view.state.doc.lines));
		return n == e.number ? e : new Tg(n);
	},
	domEventHandlers: e.facet(wg).domEventHandlers,
	side: "before"
}));
function t_(e = {}) {
	return [
		wg.of(e),
		hg(),
		e_
	];
}
function n_(e) {
	let t = 9;
	for (; t < e;) t = t * 10 + 9;
	return t;
}
var r_ = /*@__PURE__*/ new class extends lg {
	constructor() {
		super(...arguments), this.elementClass = "cm-activeLineGutter";
	}
}(), i_ = /*@__PURE__*/ ug.compute(["selection"], (e) => {
	let t = [], n = -1;
	for (let r of e.selection.ranges) {
		let i = e.doc.lineAt(r.head).from;
		i > n && (n = i, t.push(r_.range(i)));
	}
	return P.of(t);
}), 
// node_modules/@lezer/common/dist/index.js
a_ = 1024, o_ = 0, s_ = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
}, V = class {
	constructor(e = {}) {
		this.id = o_++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
			throw Error("This node type doesn't define a deserialize function");
		}), this.combine = e.combine || null;
	}
	add(e) {
		if (this.perNode) throw RangeError("Can't add per-node props to node types");
		return typeof e != "function" && (e = u_.match(e)), (t) => {
			let n = e(t);
			return n === void 0 ? null : [this, n];
		};
	}
};
V.closedBy = new V({ deserialize: (e) => e.split(" ") }), V.openedBy = new V({ deserialize: (e) => e.split(" ") }), V.group = new V({ deserialize: (e) => e.split(" ") }), V.isolate = new V({ deserialize: (e) => {
	if (e && e != "rtl" && e != "ltr" && e != "auto") throw RangeError("Invalid value for isolate: " + e);
	return e || "auto";
} }), V.contextHash = new V({ perNode: !0 }), V.lookAhead = new V({ perNode: !0 }), V.mounted = new V({ perNode: !0 });
var c_ = class {
	constructor(e, t, n, r = !1) {
		this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r;
	}
	static get(e) {
		return e && e.props && e.props[V.mounted.id];
	}
}, l_ = Object.create(null), u_ = class e {
	constructor(e, t, n, r = 0) {
		this.name = e, this.props = t, this.id = n, this.flags = r;
	}
	static define(t) {
		let n = t.props && t.props.length ? Object.create(null) : l_, r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || "", n, t.id, r);
		if (t.props) {
			for (let e of t.props) if (Array.isArray(e) || (e = e(i)), e) {
				if (e[0].perNode) throw RangeError("Can't store a per-node prop on a node type");
				n[e[0].id] = e[1];
			}
		}
		return i;
	}
	prop(e) {
		return this.props[e.id];
	}
	get isTop() {
		return (this.flags & 1) > 0;
	}
	get isSkipped() {
		return (this.flags & 2) > 0;
	}
	get isError() {
		return (this.flags & 4) > 0;
	}
	get isAnonymous() {
		return (this.flags & 8) > 0;
	}
	is(e) {
		if (typeof e == "string") {
			if (this.name == e) return !0;
			let t = this.prop(V.group);
			return t ? t.indexOf(e) > -1 : !1;
		}
		return this.id == e;
	}
	static match(e) {
		let t = Object.create(null);
		for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
		return (e) => {
			for (let n = e.prop(V.group), r = -1; r < (n ? n.length : 0); r++) {
				let i = t[r < 0 ? e.name : n[r]];
				if (i) return i;
			}
		};
	}
};
u_.none = new u_("", Object.create(null), 0, 8);
var d_ = class e {
	constructor(e) {
		this.types = e;
		for (let t = 0; t < e.length; t++) if (e[t].id != t) throw RangeError("Node type ids should correspond to array positions when creating a node set");
	}
	extend(...t) {
		let n = [];
		for (let e of this.types) {
			let r = null;
			for (let n of t) {
				let t = n(e);
				if (t) {
					r ||= Object.assign({}, e.props);
					let n = t[1], i = t[0];
					i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n;
				}
			}
			n.push(r ? new u_(e.name, r, e.id, e.flags) : e);
		}
		return new e(n);
	}
}, f_ = /* @__PURE__ */ new WeakMap(), p_ = /* @__PURE__ */ new WeakMap(), m_;
{
	let e = m_ ||= {};
	e[e.ExcludeBuffers = 1] = "ExcludeBuffers", e[e.IncludeAnonymous = 2] = "IncludeAnonymous", e[e.IgnoreMounts = 4] = "IgnoreMounts", e[e.IgnoreOverlays = 8] = "IgnoreOverlays", e[e.EnterBracketed = 16] = "EnterBracketed";
}
var h_ = class e {
	constructor(e, t, n, r, i) {
		if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
			this.props = Object.create(null);
			for (let [e, t] of i) this.props[typeof e == "number" ? e : e.id] = t;
		}
	}
	toString() {
		let e = c_.get(this);
		if (e && !e.overlay) return e.tree.toString();
		let t = "";
		for (let e of this.children) {
			let n = e.toString();
			n && (t && (t += ","), t += n);
		}
		return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
	}
	cursor(e = 0) {
		return new t1(this.topNode, e);
	}
	cursorAt(e, t = 0, n = 0) {
		let r = new t1(f_.get(this) || this.topNode);
		return r.moveTo(e, t), f_.set(this, r._tree), r;
	}
	get topNode() {
		return new x_(this, 0, 0, null);
	}
	resolve(e, t = 0) {
		let n = y_(f_.get(this) || this.topNode, e, t, !1);
		return f_.set(this, n), n;
	}
	resolveInner(e, t = 0) {
		let n = y_(p_.get(this) || this.topNode, e, t, !0);
		return p_.set(this, n), n;
	}
	resolveStack(e, t = 0) {
		return function(e, t, n) {
			let r = e.resolveInner(t, n), i = null;
			for (let e = r instanceof x_ ? r : r.context.parent; e; e = e.parent) if (e.index < 0) {
				let a = e.parent;
				(i ||= [r]).push(a.resolve(t, n)), e = a;
			} else {
				let a = c_.get(e.tree);
				if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
					let o = new x_(a.tree, a.overlay[0].from + e.from, -1, e);
					(i ||= [r]).push(y_(o, t, n, !1));
				}
			}
			return i ? E_(i) : r;
		}(this, e, t);
	}
	iterate(e) {
		let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & m_.IncludeAnonymous) > 0;
		for (let e = this.cursor(a | m_.IncludeAnonymous);;) {
			let a = !1;
			if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
				if (e.firstChild()) continue;
				a = !0;
			}
			for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
				if (!e.parent()) return;
				a = !0;
			}
		}
	}
	prop(e) {
		return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e);
	}
	get propValues() {
		let e = [];
		if (this.props) for (let t in this.props) e.push([+t, this.props[t]]);
		return e;
	}
	balance(t = {}) {
		return this.children.length <= 8 ? this : o1(u_.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(u_.none, t, n, r)));
	}
	static build(e) {
		return r1(e);
	}
};
h_.empty = new h_(u_.none, [], [], 0);
var g_ = class e {
	constructor(e, t) {
		this.buffer = e, this.index = t;
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	get pos() {
		return this.index;
	}
	next() {
		this.index -= 4;
	}
	fork() {
		return new e(this.buffer, this.index);
	}
}, __ = class e {
	constructor(e, t, n) {
		this.buffer = e, this.length = t, this.set = n;
	}
	get type() {
		return u_.none;
	}
	toString() {
		let e = [];
		for (let t = 0; t < this.buffer.length;) e.push(this.childString(t)), t = this.buffer[t + 3];
		return e.join(",");
	}
	childString(e) {
		let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name;
		if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e) return i;
		let a = [];
		for (; e < n;) a.push(this.childString(e)), e = this.buffer[e + 3];
		return i + "(" + a.join(",") + ")";
	}
	findChild(e, t, n, r, i) {
		let { buffer: a } = this, o = -1;
		for (let s = e; s != t && !(v_(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
		return o;
	}
	slice(t, n, r) {
		let i = this.buffer, a = new Uint16Array(n - t), o = 0;
		for (let e = t, s = 0; e < n;) {
			a[s++] = i[e++], a[s++] = i[e++] - r;
			let n = a[s++] = i[e++] - r;
			a[s++] = i[e++] - t, o = Math.max(o, n);
		}
		return new e(a, o, this.set);
	}
};
function v_(e, t, n, r) {
	switch (e) {
		case -2: return n < t;
		case -1: return r >= t && n < t;
		case 0: return n < t && r > t;
		case 1: return n <= t && r > t;
		case 2: return r > t;
		case 4: return !0;
	}
}
function y_(e, t, n, r) {
	for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
		let t = !r && e instanceof x_ && e.index < 0 ? null : e.parent;
		if (!t) return e;
		e = t;
	}
	let i = r ? 0 : m_.IgnoreOverlays;
	if (r) for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof x_ && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a);
	for (;;) {
		let r = e.enter(t, n, i);
		if (!r) return e;
		e = r;
	}
}
var b_ = class {
	cursor(e = 0) {
		return new t1(this, e);
	}
	getChild(e, t = null, n = null) {
		let r = S_(this, e, t, n);
		return r.length ? r[0] : null;
	}
	getChildren(e, t = null, n = null) {
		return S_(this, e, t, n);
	}
	resolve(e, t = 0) {
		return y_(this, e, t, !1);
	}
	resolveInner(e, t = 0) {
		return y_(this, e, t, !0);
	}
	matchContext(e) {
		return C_(this.parent, e);
	}
	enterUnfinishedNodesBefore(e) {
		let t = this.childBefore(e), n = this;
		for (; t;) {
			let e = t.lastChild;
			if (!e || e.to != t.to) break;
			e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e;
		}
		return n;
	}
	get node() {
		return this;
	}
	get next() {
		return this.parent;
	}
}, x_ = class e extends b_ {
	constructor(e, t, n, r) {
		super(), this._tree = e, this.from = t, this.index = n, this._parent = r;
	}
	get type() {
		return this._tree.type;
	}
	get name() {
		return this._tree.type.name;
	}
	get to() {
		return this.from + this._tree.length;
	}
	nextChild(t, n, r, i, a = 0) {
		for (let o = this;;) {
			for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
				let l = s[t], u = c[t] + o.from, d;
				if (a & m_.EnterBracketed && l instanceof h_ && (d = c_.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || v_(i, r, u, u + l.length)) {
					if (l instanceof __) {
						if (a & m_.ExcludeBuffers) continue;
						let e = l.findChild(0, l.buffer.length, n, r - u, i);
						if (e > -1) return new T_(new w_(o, l, t, u), null, e);
					} else if (a & m_.IncludeAnonymous || !l.type.isAnonymous || n1(l)) {
						let s;
						if (!(a & m_.IgnoreMounts) && (s = c_.get(l)) && !s.overlay) return new e(s.tree, u, t, o);
						let c = new e(l, u, t, o);
						return a & m_.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
					}
				}
			}
			if (a & m_.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, !(o = o._parent))) return null;
		}
	}
	get firstChild() {
		return this.nextChild(0, 1, 0, 4);
	}
	get lastChild() {
		return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
	}
	childAfter(e) {
		return this.nextChild(0, 1, e, 2);
	}
	childBefore(e) {
		return this.nextChild(this._tree.children.length - 1, -1, e, -2);
	}
	prop(e) {
		return this._tree.prop(e);
	}
	enter(t, n, r = 0) {
		let i;
		if (!(r & m_.IgnoreOverlays) && (i = c_.get(this._tree)) && i.overlay) {
			let a = t - this.from, o = r & m_.EnterBracketed && i.bracketed;
			for (let { from: t, to: r } of i.overlay) if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a)) return new e(i.tree, i.overlay[0].from + this.from, -1, this);
		}
		return this.nextChild(0, 1, t, n, r);
	}
	nextSignificantParent() {
		let e = this;
		for (; e.type.isAnonymous && e._parent;) e = e._parent;
		return e;
	}
	get parent() {
		return this._parent ? this._parent.nextSignificantParent() : null;
	}
	get nextSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
	}
	get prevSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
	}
	get tree() {
		return this._tree;
	}
	toTree() {
		return this._tree;
	}
	toString() {
		return this._tree.toString();
	}
};
function S_(e, t, n, r) {
	let i = e.cursor(), a = [];
	if (!i.firstChild()) return a;
	if (n != null) {
		for (let e = !1; !e;) if (e = i.type.is(n), !i.nextSibling()) return a;
	}
	for (;;) {
		if (r != null && i.type.is(r)) return a;
		if (i.type.is(t) && a.push(i.node), !i.nextSibling()) return r == null ? a : [];
	}
}
function C_(e, t, n = t.length - 1) {
	for (let r = e; n >= 0; r = r.parent) {
		if (!r) return !1;
		if (!r.type.isAnonymous) {
			if (t[n] && t[n] != r.name) return !1;
			n--;
		}
	}
	return !0;
}
var w_ = class {
	constructor(e, t, n, r) {
		this.parent = e, this.buffer = t, this.index = n, this.start = r;
	}
}, T_ = class e extends b_ {
	get name() {
		return this.type.name;
	}
	get from() {
		return this.context.start + this.context.buffer.buffer[this.index + 1];
	}
	get to() {
		return this.context.start + this.context.buffer.buffer[this.index + 2];
	}
	constructor(e, t, n) {
		super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]];
	}
	child(t, n, r) {
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get firstChild() {
		return this.child(1, 0, 4);
	}
	get lastChild() {
		return this.child(-1, 0, 4);
	}
	childAfter(e) {
		return this.child(1, e, 2);
	}
	childBefore(e) {
		return this.child(-1, e, -2);
	}
	prop(e) {
		return this.type.prop(e);
	}
	enter(t, n, r = 0) {
		if (r & m_.ExcludeBuffers) return null;
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get parent() {
		return this._parent || this.context.parent.nextSignificantParent();
	}
	externalSibling(e) {
		return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
	}
	get nextSibling() {
		let { buffer: t } = this.context, n = t.buffer[this.index + 3];
		return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1);
	}
	get prevSibling() {
		let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0;
		return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4));
	}
	get tree() {
		return null;
	}
	toTree() {
		let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3];
		if (i > r) {
			let a = n.buffer[this.index + 1];
			e.push(n.slice(r, i, a)), t.push(0);
		}
		return new h_(this.type, e, t, this.to - this.from);
	}
	toString() {
		return this.context.buffer.childString(this.index);
	}
};
function E_(e) {
	if (!e.length) return null;
	let t = 0, n = e[0];
	for (let r = 1; r < e.length; r++) {
		let i = e[r];
		(i.from > n.from || i.to < n.to) && (n = i, t = r);
	}
	let r = n instanceof x_ && n.index < 0 ? null : n.parent, i = e.slice();
	return r ? i[t] = r : i.splice(t, 1), new e1(i, n);
}
var e1 = class {
	constructor(e, t) {
		this.heads = e, this.node = t;
	}
	get next() {
		return E_(this.heads);
	}
}, t1 = class {
	get name() {
		return this.type.name;
	}
	constructor(e, t = 0) {
		if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~m_.EnterBracketed, e instanceof x_) this.yieldNode(e);
		else {
			this._tree = e.context.parent, this.buffer = e.context;
			for (let t = e._parent; t; t = t._parent) this.stack.unshift(t.index);
			this.bufferNode = e, this.yieldBuf(e.index);
		}
	}
	yieldNode(e) {
		return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1;
	}
	yieldBuf(e, t) {
		this.index = e;
		let { start: n, buffer: r } = this.buffer;
		return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0;
	}
	yield(e) {
		return e ? e instanceof x_ ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1;
	}
	toString() {
		return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
	}
	enterChild(e, t, n) {
		if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode));
		let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n);
		return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i));
	}
	firstChild() {
		return this.enterChild(1, 0, 4);
	}
	lastChild() {
		return this.enterChild(-1, 0, 4);
	}
	childAfter(e) {
		return this.enterChild(1, e, 2);
	}
	childBefore(e) {
		return this.enterChild(-1, e, -2);
	}
	enter(e, t, n = this.mode) {
		return this.buffer ? n & m_.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
	}
	parent() {
		if (!this.buffer) return this.yieldNode(this.mode & m_.IncludeAnonymous ? this._tree._parent : this._tree.parent);
		if (this.stack.length) return this.yieldBuf(this.stack.pop());
		let e = this.mode & m_.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
		return this.buffer = null, this.yieldNode(e);
	}
	sibling(e) {
		if (!this.buffer) return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1;
		let { buffer: t } = this.buffer, n = this.stack.length - 1;
		if (e < 0) {
			let e = n < 0 ? 0 : this.stack[n] + 4;
			if (this.index != e) return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
		} else {
			let e = t.buffer[this.index + 3];
			if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(e);
		}
		return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode));
	}
	nextSibling() {
		return this.sibling(1);
	}
	prevSibling() {
		return this.sibling(-1);
	}
	atLastNode(e) {
		let t, n, { buffer: r } = this;
		if (r) {
			if (e > 0) {
				if (this.index < r.buffer.buffer.length) return !1;
			} else for (let e = 0; e < this.index; e++) if (r.buffer.buffer[e + 3] < this.index) return !1;
			({index: t, parent: n} = r);
		} else ({index: t, _parent: n} = this._tree);
		for (; n; {index: t, _parent: n} = n) if (t > -1) for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
			let e = n._tree.children[r];
			if (this.mode & m_.IncludeAnonymous || e instanceof __ || !e.type.isAnonymous || n1(e)) return !1;
		}
		return !0;
	}
	move(e, t) {
		if (t && this.enterChild(e, 0, 4)) return !0;
		for (;;) {
			if (this.sibling(e)) return !0;
			if (this.atLastNode(e) || !this.parent()) return !1;
		}
	}
	next(e = !0) {
		return this.move(1, e);
	}
	prev(e = !0) {
		return this.move(-1, e);
	}
	moveTo(e, t = 0) {
		for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(););
		for (; this.enterChild(1, e, t););
		return this;
	}
	get node() {
		if (!this.buffer) return this._tree;
		let e = this.bufferNode, t = null, n = 0;
		if (e && e.context == this.buffer) e: for (let r = this.index, i = this.stack.length; i >= 0;) {
			for (let a = e; a; a = a._parent) if (a.index == r) {
				if (r == this.index) return a;
				t = a, n = i + 1;
				break e;
			}
			r = this.stack[--i];
		}
		for (let e = n; e < this.stack.length; e++) t = new T_(this.buffer, t, this.stack[e]);
		return this.bufferNode = new T_(this.buffer, t, this.index);
	}
	get tree() {
		return this.buffer ? null : this._tree._tree;
	}
	iterate(e, t) {
		for (let n = 0;;) {
			let r = !1;
			if (this.type.isAnonymous || e(this) !== !1) {
				if (this.firstChild()) {
					n++;
					continue;
				}
				this.type.isAnonymous || (r = !0);
			}
			for (;;) {
				if (r && t && t(this), r = this.type.isAnonymous, !n) return;
				if (this.nextSibling()) break;
				this.parent(), n--, r = !0;
			}
		}
	}
	matchContext(e) {
		if (!this.buffer) return C_(this.node.parent, e);
		let { buffer: t } = this.buffer, { types: n } = t.set;
		for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
			if (i < 0) return C_(this._tree, e, r);
			let a = n[t.buffer[this.stack[i]]];
			if (!a.isAnonymous) {
				if (e[r] && e[r] != a.name) return !1;
				r--;
			}
		}
		return !0;
	}
};
function n1(e) {
	return e.children.some((e) => e instanceof __ || !e.type.isAnonymous || n1(e));
}
function r1(e) {
	let { buffer: t, nodeSet: n, maxBufferLength: r = a_, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new g_(t, t.length) : t, s = n.types, c = 0, l = 0;
	function u(e, t, h, g, _, v) {
		let { id: y, start: b, end: x, size: S } = o;
		if (S < 0) {
			if (o.next(), S == -1) {
				let t = i[y];
				h.push(t), g.push(b - e);
				return;
			}
			if (S == -3) {
				c = y;
				return;
			}
			if (S == -4) {
				l = y;
				return;
			}
			throw RangeError(`Unrecognized record size: ${S}`);
		}
		let C = s[y], ee, te, ne = b - e;
		if (x - b <= r && (te = function(e, t) {
			let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = {
				size: 0,
				start: 0,
				skip: 0
			};
			e: for (let r = n.pos - e; n.pos > r;) {
				let e = n.size;
				if (n.id == t && e >= 0) {
					u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next();
					continue;
				}
				let o = n.pos - e;
				if (e < 0 || o < r || n.start < l) break;
				let d = n.id >= a ? 4 : 0, f = n.start;
				for (n.next(); n.pos > o;) {
					if (n.size < 0) {
						if (n.size == -3 || n.size == -4) d += 4;
						else break e;
					} else n.id >= a && (d += 4);
					n.next();
				}
				s = f, i += e, c += d;
			}
			return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0;
		}(o.pos - t, _))) {
			let t = new Uint16Array(te.size - te.skip), r = o.pos - te.size, i = t.length;
			for (; o.pos > r;) i = m(te.start, t, i);
			ee = new __(t, x - te.start, n), ne = te.start - e;
		} else {
			let e = l, t = c, s = o.pos - S;
			o.next();
			let m = [], h = [], g = y >= a ? y : -1, _ = 0, te = x, ne = e;
			for (; o.pos > s;) g >= 0 && o.id == g && o.size >= 0 ? (o.end <= te - r && (f(m, h, b, _, o.end, te, g, ne, c), _ = m.length, te = o.end, ne = l), o.next()) : v > 2500 ? d(b, s, m, h) : (g >= 0 && o.size == -1 && i[o.id].type == n.types[g] && (_ < m.length && f(m, h, b, _, o.end, te, g, ne, c), _ = m.length + 1, te = o.start, ne = l), u(b, s, m, h, g, v + 1));
			if (g >= 0 && _ > 0 && _ < m.length && f(m, h, b, _, b, te, g, ne, c), m.reverse(), h.reverse(), g > -1 && _ > 0) {
				let e = function(e) {
					return (t, n, r) => {
						let i = 0, a = t.length - 1, o, s;
						if (a >= 0 && (o = t[a]) instanceof h_) {
							if (!a && o.type == e && o.length == r) return o;
							(s = o.prop(V.lookAhead)) && (i = n[a] + o.length + s - r);
						}
						let c = 0;
						for (let e = 0; e < t.length; e++) if (t[e] instanceof h_) {
							c = t[e].prop(V.contextHash) ?? 0;
							break;
						}
						return p(e, t, n, r, i, c);
					};
				}(C);
				ee = o1(C, m, h, 0, m.length, 0, x - b, e, e);
			} else ee = p(C, m, h, x - b, e - x, t);
		}
		h.push(ee), g.push(ne);
	}
	function d(e, t, i, a) {
		let s = [], c = 0, l = -1;
		for (; o.pos > t;) {
			let { id: e, start: t, end: n, size: i } = o;
			if (i > 4) o.next();
			else if (l > -1 && t < l) break;
			else l < 0 && (l = n - r), s.push(e, t, n), c++, o.next();
		}
		if (c) {
			let t = new Uint16Array(c * 4), r = s[s.length - 2];
			for (let e = s.length - 3, n = 0; e >= 0; e -= 3) t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n;
			i.push(new __(t, s[2] - r, n)), a.push(r - e);
		}
	}
	function f(e, t, r, i, a, o, s, c, l) {
		let u = [], d = [];
		for (; e.length > i;) u.push(e.pop()), d.push(t.pop() + r - a);
		e.push(p(n.types[s], u, d, o - a, c - o, l)), t.push(a - r);
	}
	function p(e, t, n, r, i, a, o) {
		if (a) {
			let e = [V.contextHash, a];
			o = o ? [e].concat(o) : [e];
		}
		if (i > 25) {
			let e = [V.lookAhead, i];
			o = o ? [e].concat(o) : [e];
		}
		return new h_(e, t, n, r, o);
	}
	function m(e, t, n) {
		let { id: r, start: i, end: s, size: u } = o;
		if (o.next(), u >= 0 && r < a) {
			let a = n;
			if (u > 4) {
				let r = o.pos - (u - 4);
				for (; o.pos > r;) n = m(e, t, n);
			}
			t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r;
		} else u == -3 ? c = r : u == -4 && (l = r);
		return n;
	}
	let h = [], g = [];
	for (; o.pos > 0;) u(e.start || 0, e.bufferStart || 0, h, g, -1, 0);
	let _ = e.length ?? (h.length ? g[0] + h[0].length : 0);
	return new h_(s[e.topID], h.reverse(), g.reverse(), _);
}
var i1 = /* @__PURE__ */ new WeakMap();
function a1(e, t) {
	if (!e.isAnonymous || t instanceof __ || t.type != e) return 1;
	let n = i1.get(t);
	if (n == null) {
		n = 1;
		for (let r of t.children) {
			if (r.type != e || !(r instanceof h_)) {
				n = 1;
				break;
			}
			n += a1(e, r);
		}
		i1.set(t, n);
	}
	return n;
}
function o1(e, t, n, r, i, a, o, s, c) {
	let l = 0;
	for (let n = r; n < i; n++) l += a1(e, t[n]);
	let u = Math.ceil(l * 1.5 / 8), d = [], f = [];
	function p(t, n, r, i, o) {
		for (let s = r; s < i;) {
			let r = s, l = n[s], m = a1(e, t[s]);
			for (s++; s < i; s++) {
				let n = a1(e, t[s]);
				if (m + n >= u) break;
				m += n;
			}
			if (s == r + 1) {
				if (m > u) {
					let e = t[r];
					p(e.children, e.positions, 0, e.children.length, n[r] + o);
					continue;
				}
				d.push(t[r]);
			} else {
				let i = n[s - 1] + t[s - 1].length - l;
				d.push(o1(e, t, n, r, s, l, i, null, c));
			}
			f.push(l + o - a);
		}
	}
	return p(t, n, r, i, 0), (s || c)(d, f, o);
}
var s1 = class e {
	constructor(e, t, n, r, i = !1, a = !1) {
		this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0);
	}
	get openStart() {
		return (this.open & 1) > 0;
	}
	get openEnd() {
		return (this.open & 2) > 0;
	}
	static addTree(t, n = [], r = !1) {
		let i = [new e(0, t.length, t, 0, !1, r)];
		for (let e of n) e.to > t.length && i.push(e);
		return i;
	}
	static applyChanges(t, n, r = 128) {
		if (!n.length) return t;
		let i = [], a = 1, o = t.length ? t[0] : null;
		for (let s = 0, c = 0, l = 0;; s++) {
			let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9;
			if (d - c >= r) for (; o && o.from < d;) {
				let n = o;
				if (c >= n.from || d <= n.to || l) {
					let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l;
					n = t >= r ? null : new e(t, r, n.tree, n.offset + l, n.openStart || s > 0, n.openEnd || !!u);
				}
				if (n && i.push(n), o.to > d) break;
				o = a < t.length ? t[a++] : null;
			}
			if (!u) break;
			c = u.toA, l = u.toA - u.toB;
		}
		return i;
	}
}, c1 = class {
	startParse(e, t, n) {
		return typeof e == "string" && (e = new l1(e)), n = n ? n.length ? n.map((e) => new s_(e.from, e.to)) : [new s_(0, 0)] : [new s_(0, e.length)], this.createParse(e, t || [], n);
	}
	parse(e, t, n) {
		let r = this.startParse(e, t, n);
		for (;;) {
			let e = r.advance();
			if (e) return e;
		}
	}
}, l1 = class {
	constructor(e) {
		this.string = e;
	}
	get length() {
		return this.string.length;
	}
	chunk(e) {
		return this.string.slice(e);
	}
	get lineChunks() {
		return !1;
	}
	read(e, t) {
		return this.string.slice(e, t);
	}
};
new V({ perNode: !0 });
// node_modules/@lezer/highlight/dist/index.js
var u1 = 0, d1 = class e {
	constructor(e, t, n, r) {
		this.name = e, this.set = t, this.base = n, this.modified = r, this.id = u1++;
	}
	toString() {
		let { name: e } = this;
		for (let t of this.modified) t.name && (e = `${t.name}(${e})`);
		return e;
	}
	static define(t, n) {
		let r = typeof t == "string" ? t : "?";
		if (t instanceof e && (n = t), n?.base) throw Error("Can not derive from a modified tag");
		let i = new e(r, [], null, []);
		if (i.set.push(i), n) for (let e of n.set) i.set.push(e);
		return i;
	}
	static defineModifier(e) {
		let t = new p1(e);
		return (e) => e.modified.indexOf(t) > -1 ? e : p1.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id));
	}
}, f1 = 0, p1 = class e {
	constructor(e) {
		this.name = e, this.instances = [], this.id = f1++;
	}
	static get(t, n) {
		if (!n.length) return t;
		let r = n[0].instances.find((e) => e.base == t && function(e, t) {
			return e.length == t.length && e.every((e, n) => e == t[n]);
		}(n, e.modified));
		if (r) return r;
		let i = [], a = new d1(t.name, i, t, n);
		for (let e of n) e.instances.push(a);
		let o = function(e) {
			let t = [[]];
			for (let n = 0; n < e.length; n++) for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]));
			return t.sort((e, t) => t.length - e.length);
		}(n);
		for (let n of t.set) if (!n.modified.length) for (let t of o) i.push(e.get(n, t));
		return a;
	}
};
function m1(e) {
	let t = Object.create(null);
	for (let n in e) {
		let r = e[n];
		Array.isArray(r) || (r = [r]);
		for (let e of n.split(" ")) if (e) {
			let n = [], i = 2, a = e;
			for (let t = 0;;) {
				if (a == "..." && t > 0 && t + 3 == e.length) {
					i = 1;
					break;
				}
				let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a);
				if (!r) throw RangeError("Invalid path: " + e);
				if (n.push(r[0] == "*" ? "" : r[0][0] == "\"" ? JSON.parse(r[0]) : r[0]), (t += r[0].length) == e.length) break;
				let o = e[t++];
				if (t == e.length && o == "!") {
					i = 0;
					break;
				}
				if (o != "/") throw RangeError("Invalid path: " + e);
				a = e.slice(t);
			}
			let o = n.length - 1, s = n[o];
			if (!s) throw RangeError("Invalid path: " + e);
			t[s] = new g1(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
		}
	}
	return h1.add(t);
}
var h1 = new V({ combine(e, t) {
	let n, r, i;
	for (; e || t;) {
		if (!e || t && e.depth <= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context) continue;
		let a = new g1(i.tags, i.mode, i.context);
		n ? n.next = a : r = a, n = a;
	}
	return r;
} }), g1 = class {
	constructor(e, t, n, r) {
		this.tags = e, this.mode = t, this.context = n, this.next = r;
	}
	get opaque() {
		return this.mode == 0;
	}
	get inherit() {
		return this.mode == 1;
	}
	sort(e) {
		return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e);
	}
	get depth() {
		return this.context ? this.context.length : 0;
	}
};
g1.empty = new g1([], 2, null);
function _1(e, t) {
	let n = Object.create(null);
	for (let t of e) if (!Array.isArray(t.tag)) n[t.tag.id] = t.class;
	else for (let e of t.tag) n[e.id] = t.class;
	let { scope: r, all: i = null } = t || {};
	return {
		style: (e) => {
			let t = i;
			for (let r of e) for (let e of r.set) {
				let r = n[e.id];
				if (r) {
					t = t ? t + " " + r : r;
					break;
				}
			}
			return t;
		},
		scope: r
	};
}
function v1(e, t, n, r = 0, i = e.length) {
	let a = new y1(r, Array.isArray(t) ? t : [t], n);
	a.highlightRange(e.cursor(), r, i, "", a.highlighters), a.flush(i);
}
var y1 = class {
	constructor(e, t, n) {
		this.at = e, this.highlighters = t, this.span = n, this.class = "";
	}
	startSpan(e, t) {
		t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t);
	}
	flush(e) {
		e > this.at && this.class && this.span(this.at, e, this.class);
	}
	highlightRange(e, t, n, r, i) {
		let { type: a, from: o, to: s } = e;
		if (o >= n || s <= t) return;
		a.isTop && (i = this.highlighters.filter((e) => !e.scope || e.scope(a)));
		let c = r, l = function(e) {
			let t = e.type.prop(h1);
			for (; t && t.context && !e.matchContext(t.context);) t = t.next;
			return t || null;
		}(e) || g1.empty, u = function(e, t) {
			let n = null;
			for (let r of e) {
				let e = r.style(t);
				e && (n = n ? n + " " + e : e);
			}
			return n;
		}(i, l.tags);
		if (u && (c && (c += " "), c += u, l.mode == 1 && (r += (r ? " " : "") + u)), this.startSpan(Math.max(t, o), c), l.opaque) return;
		let d = e.tree && e.tree.prop(V.mounted);
		if (d && d.overlay) {
			let a = e.node.enter(d.overlay[0].from + o, 1), l = this.highlighters.filter((e) => !e.scope || e.scope(d.tree.type)), u = e.firstChild();
			for (let f = 0, p = o;; f++) {
				let m = f < d.overlay.length ? d.overlay[f] : null, h = m ? m.from + o : s, g = Math.max(t, p), _ = Math.min(n, h);
				if (g < _ && u) for (; e.from < _ && (this.highlightRange(e, g, _, r, i), this.startSpan(Math.min(_, e.to), c), !(e.to >= h || !e.nextSibling())););
				if (!m || h > n) break;
				(p = m.to + o) > t && (this.highlightRange(a.cursor(), Math.max(t, m.from + o), Math.min(n, p), "", l), this.startSpan(Math.min(n, p), c));
			}
			u && e.parent();
		} else if (e.firstChild()) {
			d && (r = "");
			do
				if (!(e.to <= t)) {
					if (e.from >= n) break;
					this.highlightRange(e, t, n, r, i), this.startSpan(Math.min(n, e.to), c);
				}
			while (e.nextSibling());
			e.parent();
		}
	}
}, H = d1.define, b1 = H(), x1 = H(), S1 = H(x1), C1 = H(x1), w1 = H(), T1 = H(w1), E1 = H(w1), e0 = H(), t0 = H(e0), n0 = H(), r0 = H(), i0 = H(), a0 = H(i0), o0 = H(), U = {
	comment: b1,
	lineComment: H(b1),
	blockComment: H(b1),
	docComment: H(b1),
	name: x1,
	variableName: H(x1),
	typeName: S1,
	tagName: H(S1),
	propertyName: C1,
	attributeName: H(C1),
	className: H(x1),
	labelName: H(x1),
	namespace: H(x1),
	macroName: H(x1),
	literal: w1,
	string: T1,
	docString: H(T1),
	character: H(T1),
	attributeValue: H(T1),
	number: E1,
	integer: H(E1),
	float: H(E1),
	bool: H(w1),
	regexp: H(w1),
	escape: H(w1),
	color: H(w1),
	url: H(w1),
	keyword: n0,
	self: H(n0),
	null: H(n0),
	atom: H(n0),
	unit: H(n0),
	modifier: H(n0),
	operatorKeyword: H(n0),
	controlKeyword: H(n0),
	definitionKeyword: H(n0),
	moduleKeyword: H(n0),
	operator: r0,
	derefOperator: H(r0),
	arithmeticOperator: H(r0),
	logicOperator: H(r0),
	bitwiseOperator: H(r0),
	compareOperator: H(r0),
	updateOperator: H(r0),
	definitionOperator: H(r0),
	typeOperator: H(r0),
	controlOperator: H(r0),
	punctuation: i0,
	separator: H(i0),
	bracket: a0,
	angleBracket: H(a0),
	squareBracket: H(a0),
	paren: H(a0),
	brace: H(a0),
	content: e0,
	heading: t0,
	heading1: H(t0),
	heading2: H(t0),
	heading3: H(t0),
	heading4: H(t0),
	heading5: H(t0),
	heading6: H(t0),
	contentSeparator: H(e0),
	list: H(e0),
	quote: H(e0),
	emphasis: H(e0),
	strong: H(e0),
	link: H(e0),
	monospace: H(e0),
	strikethrough: H(e0),
	inserted: H(),
	deleted: H(),
	changed: H(),
	invalid: H(),
	meta: o0,
	documentMeta: H(o0),
	annotation: H(o0),
	processingInstruction: H(o0),
	definition: d1.defineModifier("definition"),
	constant: d1.defineModifier("constant"),
	function: d1.defineModifier("function"),
	standard: d1.defineModifier("standard"),
	local: d1.defineModifier("local"),
	special: d1.defineModifier("special")
};
for (let e in U) {
	let t = U[e];
	t instanceof d1 && (t.name = e);
}
_1([
	{
		tag: U.link,
		class: "tok-link"
	},
	{
		tag: U.heading,
		class: "tok-heading"
	},
	{
		tag: U.emphasis,
		class: "tok-emphasis"
	},
	{
		tag: U.strong,
		class: "tok-strong"
	},
	{
		tag: U.keyword,
		class: "tok-keyword"
	},
	{
		tag: U.atom,
		class: "tok-atom"
	},
	{
		tag: U.bool,
		class: "tok-bool"
	},
	{
		tag: U.url,
		class: "tok-url"
	},
	{
		tag: U.labelName,
		class: "tok-labelName"
	},
	{
		tag: U.inserted,
		class: "tok-inserted"
	},
	{
		tag: U.deleted,
		class: "tok-deleted"
	},
	{
		tag: U.literal,
		class: "tok-literal"
	},
	{
		tag: U.string,
		class: "tok-string"
	},
	{
		tag: U.number,
		class: "tok-number"
	},
	{
		tag: [
			U.regexp,
			U.escape,
			U.special(U.string)
		],
		class: "tok-string2"
	},
	{
		tag: U.variableName,
		class: "tok-variableName"
	},
	{
		tag: U.local(U.variableName),
		class: "tok-variableName tok-local"
	},
	{
		tag: U.definition(U.variableName),
		class: "tok-variableName tok-definition"
	},
	{
		tag: U.special(U.variableName),
		class: "tok-variableName2"
	},
	{
		tag: U.definition(U.propertyName),
		class: "tok-propertyName tok-definition"
	},
	{
		tag: U.typeName,
		class: "tok-typeName"
	},
	{
		tag: U.namespace,
		class: "tok-namespace"
	},
	{
		tag: U.className,
		class: "tok-className"
	},
	{
		tag: U.macroName,
		class: "tok-macroName"
	},
	{
		tag: U.propertyName,
		class: "tok-propertyName"
	},
	{
		tag: U.operator,
		class: "tok-operator"
	},
	{
		tag: U.comment,
		class: "tok-comment"
	},
	{
		tag: U.meta,
		class: "tok-meta"
	},
	{
		tag: U.invalid,
		class: "tok-invalid"
	},
	{
		tag: U.punctuation,
		class: "tok-punctuation"
	}
]);
// node_modules/@codemirror/language/dist/index.js
var s0 = /*@__PURE__*/ new V(), c0 = /*@__PURE__*/ new V(), l0 = class {
	constructor(e, t, n = [], r = "") {
		this.data = e, this.name = r, gi.prototype.hasOwnProperty("tree") || Object.defineProperty(gi.prototype, "tree", { get() {
			return f0(this);
		} }), this.parser = t, this.extension = [x0.of(this), gi.languageData.of((e, t, n) => {
			let r = u0(e, t, n), i = r.type.prop(s0);
			if (!i) return [];
			let a = e.facet(i), o = r.type.prop(c0);
			if (o) {
				let i = r.resolve(t - r.from, n);
				for (let t of o) if (t.test(i, e)) {
					let n = e.facet(t.facet);
					return t.type == "replace" ? n : n.concat(a);
				}
			}
			return a;
		})].concat(n);
	}
	isActiveAt(e, t, n = -1) {
		return u0(e, t, n).type.prop(s0) == this.data;
	}
	findRegions(e) {
		let t = e.facet(x0);
		if (t?.data == this.data) return [{
			from: 0,
			to: e.doc.length
		}];
		if (!t || !t.allowsNesting) return [];
		let n = [], r = (e, t) => {
			if (e.prop(s0) == this.data) {
				n.push({
					from: t,
					to: t + e.length
				});
				return;
			}
			let i = e.prop(V.mounted);
			if (i) {
				if (i.tree.prop(s0) == this.data) {
					if (i.overlay) for (let e of i.overlay) n.push({
						from: e.from + t,
						to: e.to + t
					});
					else n.push({
						from: t,
						to: t + e.length
					});
					return;
				}
				if (i.overlay) {
					let e = n.length;
					if (r(i.tree, i.overlay[0].from + t), n.length > e) return;
				}
			}
			for (let n = 0; n < e.children.length; n++) {
				let i = e.children[n];
				i instanceof h_ && r(i, e.positions[n] + t);
			}
		};
		return r(f0(e), 0), n;
	}
	get allowsNesting() {
		return !0;
	}
};
l0.setState = /*@__PURE__*/ N.define();
function u0(e, t, n) {
	let r = e.facet(x0), i = f0(e).topNode;
	if (!r || r.allowsNesting) for (let e = i; e; e = e.enter(t, n, m_.ExcludeBuffers | m_.EnterBracketed)) e.type.isTop && (i = e);
	return i;
}
var d0 = class e extends l0 {
	constructor(e, t, n) {
		super(e, t, [], n), this.parser = t;
	}
	static define(t) {
		let n = function(e) {
			return M.define({ combine: e ? (t) => t.concat(e) : void 0 });
		}(t.languageData);
		return new e(n, t.parser.configure({ props: [s0.add((e) => e.isTop ? n : void 0)] }), t.name);
	}
	configure(t, n) {
		return new e(this.data, this.parser.configure(t), n || this.name);
	}
	get allowsNesting() {
		return this.parser.hasWrappers();
	}
};
function f0(e) {
	let t = e.field(l0.state, !1);
	return t ? t.tree : h_.empty;
}
var p0 = class {
	constructor(e) {
		this.doc = e, this.cursorPos = 0, this.string = "", this.cursor = e.iter();
	}
	get length() {
		return this.doc.length;
	}
	syncTo(e) {
		return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length;
	}
	chunk(e) {
		return this.syncTo(e), this.string;
	}
	get lineChunks() {
		return !0;
	}
	read(e, t) {
		let n = this.cursorPos - this.string.length;
		return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n);
	}
}, m0 = null, h0 = class e {
	constructor(e, t, n = [], r, i, a, o, s) {
		this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = [];
	}
	static create(t, n, r) {
		return new e(t, n, [], h_.empty, 0, r, [], null);
	}
	startParse() {
		return this.parser.startParse(new p0(this.state.doc), this.fragments);
	}
	work(e, t) {
		return t != null && t >= this.state.doc.length && (t = void 0), this.tree != h_.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
			if (typeof e == "number") {
				let t = Date.now() + e;
				e = () => Date.now() > t;
			}
			for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
				let n = this.parse.advance();
				if (n) {
					if (this.fragments = this.withoutTempSkipped(s1.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
					else return !0;
				}
				if (e()) return !1;
			}
		});
	}
	takeTree() {
		let e, t;
		this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => {
			for (; !(t = this.parse.advance()););
		}), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(s1.addTree(this.tree, this.fragments, !0)), this.parse = null);
	}
	withContext(e) {
		let t = m0;
		m0 = this;
		try {
			return e();
		} finally {
			m0 = t;
		}
	}
	withoutTempSkipped(e) {
		for (let t; t = this.tempSkipped.pop();) e = g0(e, t.from, t.to);
		return e;
	}
	changes(t, n) {
		let { fragments: r, tree: i, treeLen: a, viewport: o, skipped: s } = this;
		if (this.takeTree(), !t.empty) {
			let e = [];
			if (t.iterChangedRanges((t, n, r, i) => e.push({
				fromA: t,
				toA: n,
				fromB: r,
				toB: i
			})), r = s1.applyChanges(r, e), i = h_.empty, a = 0, o = {
				from: t.mapPos(o.from, -1),
				to: t.mapPos(o.to, 1)
			}, this.skipped.length) {
				s = [];
				for (let e of this.skipped) {
					let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
					n < r && s.push({
						from: n,
						to: r
					});
				}
			}
		}
		return new e(this.parser, n, r, i, a, o, s, this.scheduleOn);
	}
	updateViewport(e) {
		if (this.viewport.from == e.from && this.viewport.to == e.to) return !1;
		this.viewport = e;
		let t = this.skipped.length;
		for (let t = 0; t < this.skipped.length; t++) {
			let { from: n, to: r } = this.skipped[t];
			n < e.to && r > e.from && (this.fragments = g0(this.fragments, n, r), this.skipped.splice(t--, 1));
		}
		return this.skipped.length >= t ? !1 : (this.reset(), !0);
	}
	reset() {
		this.parse &&= (this.takeTree(), null);
	}
	skipUntilInView(e, t) {
		this.skipped.push({
			from: e,
			to: t
		});
	}
	static getSkippingParser(e) {
		return new class extends c1 {
			createParse(t, n, r) {
				let i = r[0].from, a = r[r.length - 1].to;
				return {
					parsedPos: i,
					advance() {
						let t = m0;
						if (t) {
							for (let e of r) t.tempSkipped.push(e);
							e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e);
						}
						return this.parsedPos = a, new h_(u_.none, [], [], a - i);
					},
					stoppedAt: null,
					stopAt() {}
				};
			}
		}();
	}
	isDone(e) {
		e = Math.min(e, this.state.doc.length);
		let t = this.fragments;
		return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e;
	}
	static get() {
		return m0;
	}
};
function g0(e, t, n) {
	return s1.applyChanges(e, [{
		fromA: t,
		toA: n,
		fromB: t,
		toB: n
	}]);
}
var _0 = class e {
	constructor(e) {
		this.context = e, this.tree = e.tree;
	}
	apply(t) {
		if (!t.docChanged && this.tree == this.context.tree) return this;
		let n = this.context.changes(t.changes, t.state), r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to);
		return n.work(20, r) || n.takeTree(), new e(n);
	}
	static init(t) {
		let n = Math.min(3e3, t.doc.length), r = h0.create(t.facet(x0).parser, t, {
			from: 0,
			to: n
		});
		return r.work(20, n) || r.takeTree(), new e(r);
	}
};
l0.state = /*@__PURE__*/ fr.define({
	create: _0.init,
	update(e, t) {
		for (let e of t.effects) if (e.is(l0.setState)) return e.value;
		return t.startState.facet(x0) == t.state.facet(x0) ? e.apply(t) : _0.init(t.state);
	}
});
var v0 = (e) => {
	let t = setTimeout(() => e(), 500);
	return () => clearTimeout(t);
};
typeof requestIdleCallback < "u" && (v0 = (e) => {
	let t = -1, n = setTimeout(() => {
		t = requestIdleCallback(e, { timeout: 400 });
	}, 100);
	return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t);
});
var y0 = typeof navigator < "u" && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null, b0 = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
	}
	update(e) {
		let t = this.view.state.field(l0.state).context;
		(t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t);
	}
	scheduleWork() {
		if (this.working) return;
		let { state: e } = this.view, t = e.field(l0.state);
		t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = v0(this.work));
	}
	work(e) {
		this.working = null;
		let t = Date.now();
		if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
		let { state: n, viewport: { to: r } } = this.view, i = n.field(l0.state);
		if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
		let a = Date.now() + Math.min(this.chunkBudget, 100, e && !y0 ? Math.max(25, e.timeRemaining() - 5) : 1e9), o = i.context.treeLen < r && n.doc.length > r + 1e3, s = i.context.work(() => y0 && y0() || Date.now() > a, r + (o ? 0 : 1e5));
		this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: l0.setState.of(new _0(i.context)) })), this.chunkBudget > 0 && (!s || o) && this.scheduleWork(), this.checkAsyncSchedule(i.context);
	}
	checkAsyncSchedule(e) {
		e.scheduleOn &&= (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch((e) => rl(this.view.state, e)).then(() => this.workScheduled--), null);
	}
	destroy() {
		this.working && this.working();
	}
	isWorking() {
		return !!(this.working || this.workScheduled > 0);
	}
}, { eventHandlers: { focus() {
	this.scheduleWork();
} } }), x0 = /*@__PURE__*/ M.define({
	combine(e) {
		return e.length ? e[0] : null;
	},
	enables: (e) => [
		l0.state,
		b0,
		B.contentAttributes.compute([e], (t) => {
			let n = t.facet(e);
			return n && n.name ? { "data-language": n.name } : {};
		})
	]
}), S0 = class {
	constructor(e, t = []) {
		this.language = e, this.support = t, this.extension = [e, t];
	}
}, C0 = /*@__PURE__*/ M.define(), w0 = /*@__PURE__*/ M.define({ combine: (e) => {
	if (!e.length) return "  ";
	let t = e[0];
	if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0])) throw Error("Invalid indent unit: " + JSON.stringify(e[0]));
	return t;
} });
function T0(e) {
	let t = e.facet(w0);
	return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length;
}
function E0(e, t) {
	let n = "", r = e.tabSize, i = e.facet(w0)[0];
	if (i == "	") {
		for (; t >= r;) n += "	", t -= r;
		i = " ";
	}
	for (let e = 0; e < t; e++) n += i;
	return n;
}
function ev(e, t) {
	e instanceof gi && (e = new tv(e));
	for (let n of e.state.facet(C0)) {
		let r = n(e, t);
		if (r !== void 0) return r;
	}
	let n = f0(e.state);
	return n.length >= t ? function(e, t, n) {
		let r = t.resolveStack(n), i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
		if (i != r.node) {
			let e = [];
			for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t);
			for (let t = e.length - 1; t >= 0; t--) r = {
				node: e[t],
				next: r
			};
		}
		return rv(r, e, n);
	}(e, n, t) : null;
}
var tv = class {
	constructor(e, t = {}) {
		this.state = e, this.options = t, this.unit = T0(e);
	}
	lineAt(e, t = 1) {
		let n = this.state.doc.lineAt(e), { simulateBreak: r, simulateDoubleBreak: i } = this.options;
		return r != null && r >= n.from && r <= n.to ? i && r == e ? {
			text: "",
			from: e
		} : (t < 0 ? r < e : r <= e) ? {
			text: n.text.slice(r - n.from),
			from: r
		} : {
			text: n.text.slice(0, r - n.from),
			from: n.from
		} : n;
	}
	textAfterPos(e, t = 1) {
		if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return "";
		let { text: n, from: r } = this.lineAt(e, t);
		return n.slice(e - r, Math.min(n.length, e + 100 - r));
	}
	column(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.countColumn(n, e - r), a = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1;
		return a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))), i;
	}
	countColumn(e, t = e.length) {
		return la(e, this.state.tabSize, t);
	}
	lineIndent(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.options.overrideIndentation;
		if (i) {
			let e = i(r);
			if (e > -1) return e;
		}
		return this.countColumn(n, n.search(/\S|$/));
	}
	get simulatedBreak() {
		return this.options.simulateBreak || null;
	}
}, nv = /*@__PURE__*/ new V();
function rv(e, t, n) {
	for (let r = e; r; r = r.next) {
		let e = iv(r.node);
		if (e) return e(ov.create(t, n, r));
	}
	return 0;
}
function iv(e) {
	let t = e.type.prop(nv);
	if (t) return t;
	let n = e.firstChild, r;
	if (n && (r = n.type.prop(V.closedBy))) {
		let t = e.lastChild, n = t && r.indexOf(t.name) > -1;
		return (e) => lv(e, !0, 1, void 0, n && !(e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak) ? t.from : void 0);
	}
	return e.parent == null ? av : null;
}
function av() {
	return 0;
}
var ov = class e extends tv {
	constructor(e, t, n) {
		super(e.state, e.options), this.base = e, this.pos = t, this.context = n;
	}
	get node() {
		return this.context.node;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
	get textAfter() {
		return this.textAfterPos(this.pos);
	}
	get baseIndent() {
		return this.baseIndentFor(this.node);
	}
	baseIndentFor(e) {
		let t = this.state.doc.lineAt(e.from);
		for (;;) {
			let n = e.resolve(t.from);
			for (; n.parent && n.parent.from == n.from;) n = n.parent;
			if (sv(n, e)) break;
			t = this.state.doc.lineAt(n.from);
		}
		return this.lineIndent(t.from);
	}
	continue() {
		return rv(this.context.next, this.base, this.pos);
	}
};
function sv(e, t) {
	for (let n = t; n; n = n.parent) if (e == n) return !0;
	return !1;
}
function cv({ closing: e, align: t = !0, units: n = 1 }) {
	return (r) => lv(r, t, n, e);
}
function lv(e, t, n, r, i) {
	let a = e.textAfter, o = a.match(/^\s*/)[0].length, s = r && a.slice(o, o + r.length) == r || i == e.pos + o, c = t ? function(e) {
		let t = e.node, n = t.childAfter(t.from), r = t.lastChild;
		if (!n) return null;
		let i = e.options.simulateBreak, a = e.state.doc.lineAt(n.from), o = i == null || i <= a.from ? a.to : Math.min(a.to, i);
		for (let e = n.to;;) {
			let i = t.childAfter(e);
			if (!i || i == r) return null;
			if (!i.type.isSkipped) {
				if (i.from >= o) return null;
				let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length;
				return {
					from: n.from,
					to: n.to + e
				};
			}
			e = i.to;
		}
	}(e) : null;
	return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n);
}
function uv({ except: e, units: t = 1 } = {}) {
	return (n) => {
		let r = e && e.test(n.textAfter);
		return n.baseIndent + (r ? 0 : t * n.unit);
	};
}
var dv = 200, fv = /*@__PURE__*/ new V();
function pv(e) {
	let t = e.firstChild, n = e.lastChild;
	return t && t.to < n.from ? {
		from: t.to,
		to: n.type.isError ? e.to : n.from
	} : null;
}
var mv = class e {
	constructor(e, t) {
		this.specs = e;
		let n;
		function r(e) {
			let t = ma.newName();
			return (n ||= Object.create(null))["." + t] = e, t;
		}
		let i = typeof t.all == "string" ? t.all : t.all ? r(t.all) : void 0, a = t.scope;
		this.scope = a instanceof l0 ? (e) => e.prop(s0) == a.data : a ? (e) => e == a : void 0, this.style = _1(e.map((e) => ({
			tag: e.tag,
			class: e.class || r(Object.assign({}, e, { tag: null }))
		})), { all: i }).style, this.module = n ? new ma(n) : null, this.themeType = t.themeType;
	}
	static define(t, n) {
		return new e(t, n || {});
	}
}, hv = /*@__PURE__*/ M.define(), gv = /*@__PURE__*/ M.define({ combine(e) {
	return e.length ? [e[0]] : null;
} });
function _v(e) {
	let t = e.facet(hv);
	return t.length ? t : e.facet(gv);
}
var vv = class {
	constructor(e) {
		this.markCache = Object.create(null), this.tree = f0(e.state), this.decorations = this.buildDeco(e, _v(e.state)), this.decoratedTo = e.viewport.to;
	}
	update(e) {
		let t = f0(e.state), n = _v(e.state), r = n != _v(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1);
		t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to);
	}
	buildDeco(e, t) {
		if (!t || !this.tree.length) return I.none;
		let n = new Ti();
		for (let { from: r, to: i } of e.visibleRanges) v1(this.tree, t, (e, t, r) => {
			n.add(e, t, this.markCache[r] || (this.markCache[r] = I.mark({ class: r })));
		}, r, i);
		return n.finish();
	}
}, yv = /*@__PURE__*/ hr.high(/*@__PURE__*/ sl.fromClass(vv, { decorations: (e) => e.decorations }));
U.meta, U.link, U.heading, U.emphasis, U.strong, U.strikethrough, U.keyword, U.atom, U.bool, U.url, U.contentSeparator, U.labelName, U.literal, U.inserted, U.string, U.deleted, U.regexp, U.escape, U.string, U.variableName, U.variableName, U.typeName, U.namespace, U.className, U.variableName, U.macroName, U.propertyName, U.comment, U.invalid;
var bv = /*@__PURE__*/ B.baseTheme({
	"&.cm-focused .cm-matchingBracket": { backgroundColor: "#328c8252" },
	"&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bb555544" }
}), xv = 1e4, Sv = "()[]{}", Cv = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		afterCursor: !0,
		brackets: Sv,
		maxScanDistance: xv,
		renderMatch: Ev
	});
} }), wv = /*@__PURE__*/ I.mark({ class: "cm-matchingBracket" }), Tv = /*@__PURE__*/ I.mark({ class: "cm-nonmatchingBracket" });
function Ev(e) {
	let t = [], n = e.matched ? wv : Tv;
	return t.push(n.range(e.start.from, e.start.to)), e.end && t.push(n.range(e.end.from, e.end.to)), t;
}
function ey(e) {
	let t = [], n = e.facet(Cv);
	for (let r of e.selection.ranges) {
		if (!r.empty) continue;
		let i = oy(e, r.head, -1, n) || r.head > 0 && oy(e, r.head - 1, 1, n) || n.afterCursor && (oy(e, r.head, 1, n) || r.head < e.doc.length && oy(e, r.head + 1, -1, n));
		i && (t = t.concat(n.renderMatch(i, e)));
	}
	return I.set(t, !0);
}
var ty = [/*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.paused = !1, this.decorations = ey(e.state);
	}
	update(e) {
		(e.docChanged || e.selectionSet || this.paused) && (e.view.composing ? (this.decorations = this.decorations.map(e.changes), this.paused = !0) : (this.decorations = ey(e.state), this.paused = !1));
	}
}, { decorations: (e) => e.decorations }), bv];
function ny(e = {}) {
	return [Cv.of(e), ty];
}
var ry = /*@__PURE__*/ new V();
function iy(e, t, n) {
	let r = e.prop(t < 0 ? V.openedBy : V.closedBy);
	if (r) return r;
	if (e.name.length == 1) {
		let r = n.indexOf(e.name);
		if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]];
	}
	return null;
}
function ay(e) {
	let t = e.type.prop(ry);
	return t ? t(e.node) : e;
}
function oy(e, t, n, r = {}) {
	let i = r.maxScanDistance || xv, a = r.brackets || Sv, o = f0(e), s = o.resolveInner(t, n);
	for (let r = s; r; r = r.parent) {
		let i = iy(r.type, n, a);
		if (i && r.from < r.to) {
			let o = ay(r);
			if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return sy(e, t, n, r, o, i, a);
		}
	}
	return function(e, t, n, r, i, a, o) {
		if (n < 0 ? !t : t == e.doc.length) return null;
		let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1), c = o.indexOf(s);
		if (c < 0 || c % 2 == 0 != n > 0) return null;
		let l = {
			from: n < 0 ? t - 1 : t,
			to: n > 0 ? t + 1 : t
		}, u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0), d = 0;
		for (let e = 0; !u.next().done && e <= a;) {
			let a = u.value;
			n < 0 && (e += a.length);
			let s = t + e * n;
			for (let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1; e != t; e += n) {
				let t = o.indexOf(a[e]);
				if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
					if (t % 2 == 0 == n > 0) d++;
					else if (d == 1) return {
						start: l,
						end: {
							from: s + e,
							to: s + e + 1
						},
						matched: t >> 1 == c >> 1
					};
					else d--;
				}
			}
			n > 0 && (e += a.length);
		}
		return u.done ? {
			start: l,
			matched: !1
		} : null;
	}(e, t, n, o, s.type, i, a);
}
function sy(e, t, n, r, i, a, o) {
	let s = r.parent, c = {
		from: i.from,
		to: i.to
	}, l = 0, u = s?.cursor();
	if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to))) do
		if (n < 0 ? u.to <= r.from : u.from >= r.to) {
			if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
				let e = ay(u);
				return {
					start: c,
					end: e ? {
						from: e.from,
						to: e.to
					} : void 0,
					matched: !0
				};
			}
			if (iy(u.type, n, o)) l++;
			else if (iy(u.type, -n, o)) {
				if (l == 0) {
					let e = ay(u);
					return {
						start: c,
						end: e && e.from < e.to ? {
							from: e.from,
							to: e.to
						} : void 0,
						matched: !1
					};
				}
				l--;
			}
		}
	while (n < 0 ? u.prevSibling() : u.nextSibling());
	return {
		start: c,
		matched: !1
	};
}
var cy = /*@__PURE__*/ Object.create(null), ly = [u_.none], uy = [], dy = /*@__PURE__*/ Object.create(null), fy = /*@__PURE__*/ Object.create(null);
for (let [e, t] of [
	["variable", "variableName"],
	["variable-2", "variableName.special"],
	["string-2", "string.special"],
	["def", "variableName.definition"],
	["tag", "tagName"],
	["attribute", "attributeName"],
	["type", "typeName"],
	["builtin", "variableName.standard"],
	["qualifier", "modifier"],
	["error", "invalid"],
	["header", "heading"],
	["property", "propertyName"]
]) fy[e] = /*@__PURE__*/ my(cy, t);
function py(e, t) {
	uy.indexOf(e) > -1 || (uy.push(e), console.warn(t));
}
function my(e, t) {
	let n = [];
	for (let r of t.split(" ")) {
		let t = [];
		for (let n of r.split(".")) {
			let r = e[n] || U[n];
			r ? typeof r == "function" ? t.length ? t = t.map(r) : py(n, `Modifier ${n} used at start of tag`) : t.length ? py(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : py(n, `Unknown highlighting tag ${n}`);
		}
		for (let e of t) n.push(e);
	}
	if (!n.length) return 0;
	let r = t.replace(/ /g, "_"), i = r + " " + n.map((e) => e.id), a = dy[i];
	if (a) return a.id;
	let o = dy[i] = u_.define({
		id: ly.length,
		name: r,
		props: [m1({ [r]: n })]
	});
	return ly.push(o), o.id;
}
L.RTL, L.LTR;
// node_modules/@codemirror/autocomplete/dist/index.js
var hy = class {
	constructor(e, t, n, r) {
		this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = !1;
	}
	tokenBefore(e) {
		let t = f0(this.state).resolveInner(this.pos, -1);
		for (; t && e.indexOf(t.name) < 0;) t = t.parent;
		return t ? {
			from: t.from,
			to: this.pos,
			text: this.state.sliceDoc(t.from, this.pos),
			type: t.type
		} : null;
	}
	matchBefore(e) {
		let t = this.state.doc.lineAt(this.pos), n = Math.max(t.from, this.pos - 250), r = t.text.slice(n - t.from, this.pos - t.from), i = r.search(yy(e, !1));
		return i < 0 ? null : {
			from: n + i,
			to: this.pos,
			text: r.slice(i)
		};
	}
	get aborted() {
		return this.abortListeners == null;
	}
	addEventListener(e, t, n) {
		e == "abort" && this.abortListeners && (this.abortListeners.push(t), n && n.onDocChange && (this.abortOnDocChange = !0));
	}
};
function gy(e) {
	let t = Object.keys(e).join(""), n = /\w/.test(t);
	return n && (t = t.replace(/\w/g, "")), `[${n ? "\\w" : ""}${t.replace(/[^\w\s]/g, "\\$&")}]`;
}
var _y = class {
	constructor(e, t, n, r) {
		this.completion = e, this.source = t, this.match = n, this.score = r;
	}
};
function vy(e) {
	return e.selection.main.from;
}
function yy(e, t) {
	let { source: n } = e, r = t && n[0] != "^", i = n[n.length - 1] != "$";
	return !r && !i ? e : RegExp(`${r ? "^" : ""}(?:${n})${i ? "$" : ""}`, e.flags ?? (e.ignoreCase ? "i" : ""));
}
var by = /*@__PURE__*/ ri.define(), xy = /*@__PURE__*/ new WeakMap();
function Sy(e) {
	if (!Array.isArray(e)) return e;
	let t = xy.get(e);
	return t || xy.set(e, t = function(e) {
		let t = e.map((e) => typeof e == "string" ? { label: e } : e), [n, r] = t.every((e) => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : function(e) {
			let t = Object.create(null), n = Object.create(null);
			for (let { label: r } of e) {
				t[r[0]] = !0;
				for (let e = 1; e < r.length; e++) n[r[e]] = !0;
			}
			let r = gy(t) + gy(n) + "*$";
			return [RegExp("^" + r), new RegExp(r)];
		}(t);
		return (e) => {
			let i = e.matchBefore(r);
			return i || e.explicit ? {
				from: i ? i.from : e.pos,
				options: t,
				validFor: n
			} : null;
		};
	}(e)), t;
}
var Cy = /*@__PURE__*/ N.define(), wy = /*@__PURE__*/ N.define(), Ty = class {
	constructor(e) {
		this.pattern = e, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
		for (let t = 0; t < e.length;) {
			let n = _n(e, t), r = yn(n);
			this.chars.push(n);
			let i = e.slice(t, t + r), a = i.toUpperCase();
			this.folded.push(_n(a == i ? i.toLowerCase() : a, 0)), t += r;
		}
		this.astral = e.length != this.chars.length;
	}
	ret(e, t) {
		return this.score = e, this.matched = t, this;
	}
	match(e) {
		if (this.pattern.length == 0) return this.ret(-100, []);
		if (e.length < this.pattern.length) return null;
		let { chars: t, folded: n, any: r, precise: i, byWord: a } = this;
		if (t.length == 1) {
			let r = _n(e, 0), i = yn(r), a = i == e.length ? 0 : -100;
			if (r != t[0]) {
				if (r == n[0]) a += -200;
				else return null;
			}
			return this.ret(a, [0, i]);
		}
		let o = e.indexOf(this.pattern);
		if (o == 0) return this.ret(e.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
		let s = t.length, c = 0;
		if (o < 0) {
			for (let i = 0, a = Math.min(e.length, 200); i < a && c < s;) {
				let a = _n(e, i);
				(a == t[c] || a == n[c]) && (r[c++] = i), i += yn(a);
			}
			if (c < s) return null;
		}
		let l = 0, u = 0, d = !1, f = 0, p = -1, m = -1, h = /[a-z]/.test(e), g = !0;
		for (let r = 0, c = Math.min(e.length, 200), _ = 0; r < c && u < s;) {
			let c = _n(e, r);
			o < 0 && (l < s && c == t[l] && (i[l++] = r), f < s && (c == t[f] || c == n[f] ? (f == 0 && (p = r), m = r + 1, f++) : f = 0));
			let v, y = c < 255 ? c >= 48 && c <= 57 || c >= 97 && c <= 122 ? 2 : +(c >= 65 && c <= 90) : (v = vn(c)) == v.toLowerCase() ? v == v.toUpperCase() ? 0 : 2 : 1;
			(!r || y == 1 && h || _ == 0 && y != 0) && (t[u] == c || n[u] == c && (d = !0) ? a[u++] = r : a.length && (g = !1)), _ = y, r += yn(c);
		}
		return u == s && a[0] == 0 && g ? this.result(-100 + (d ? -200 : 0), a, e) : f == s && p == 0 ? this.ret(-200 - e.length + (m == e.length ? 0 : -100), [0, m]) : o > -1 ? this.ret(-700 - e.length, [o, o + this.pattern.length]) : f == s ? this.ret(-900 - e.length, [p, m]) : u == s ? this.result(-100 + (d ? -200 : 0) + -700 + (g ? 0 : -1100), a, e) : t.length == 2 ? null : this.result((r[0] ? -700 : 0) - 1300, r, e);
	}
	result(e, t, n) {
		let r = [], i = 0;
		for (let e of t) {
			let t = e + (this.astral ? yn(_n(n, e)) : 1);
			i && r[i - 1] == e ? r[i - 1] = t : (r[i++] = e, r[i++] = t);
		}
		return this.ret(e - n.length, r);
	}
}, Ey = class {
	constructor(e) {
		this.pattern = e, this.matched = [], this.score = 0, this.folded = e.toLowerCase();
	}
	match(e) {
		if (e.length < this.pattern.length) return null;
		let t = e.slice(0, this.pattern.length), n = t == this.pattern ? 0 : t.toLowerCase() == this.folded ? -200 : null;
		return n == null ? null : (this.matched = [0, t.length], this.score = n + (e.length == this.pattern.length ? 0 : -100), this);
	}
}, e2 = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		activateOnTyping: !0,
		activateOnCompletion: () => !1,
		activateOnTypingDelay: 100,
		selectOnOpen: !0,
		override: null,
		closeOnBlur: !0,
		maxRenderedOptions: 100,
		defaultKeymap: !0,
		tooltipClass: () => "",
		optionClass: () => "",
		aboveCursor: !1,
		icons: !0,
		addToOptions: [],
		positionInfo: n2,
		filterStrict: !1,
		compareCompletions: (e, t) => (e.sortText || e.label).localeCompare(t.sortText || t.label),
		interactionDelay: 75,
		updateSyncTime: 100
	}, {
		defaultKeymap: (e, t) => e && t,
		closeOnBlur: (e, t) => e && t,
		icons: (e, t) => e && t,
		tooltipClass: (e, t) => (n) => t2(e(n), t(n)),
		optionClass: (e, t) => (n) => t2(e(n), t(n)),
		addToOptions: (e, t) => e.concat(t),
		filterStrict: (e, t) => e || t
	});
} });
function t2(e, t) {
	return e ? t ? e + " " + t : e : t;
}
function n2(e, t, n, r, i, a) {
	let o = e.textDirection == L.RTL, s = o, c = !1, l = "top", u, d, f = t.left - i.left, p = i.right - t.right, m = r.right - r.left, h = r.bottom - r.top;
	if (s && f < Math.min(m, p) ? s = !1 : !s && p < Math.min(m, f) && (s = !0), m <= (s ? f : p)) u = Math.max(i.top, Math.min(n.top, i.bottom - h)) - t.top, d = Math.min(400, s ? f : p);
	else {
		c = !0, d = Math.min(400, (o ? t.right : i.right - t.left) - 30);
		let e = i.bottom - t.bottom;
		e >= h || e > t.top ? u = n.bottom - t.top : (l = "bottom", u = t.bottom - n.top);
	}
	let g = (t.bottom - t.top) / a.offsetHeight, _ = (t.right - t.left) / a.offsetWidth;
	return {
		style: `${l}: ${u / g}px; max-width: ${d / _}px`,
		class: "cm-completionInfo-" + (c ? o ? "left-narrow" : "right-narrow" : s ? "left" : "right")
	};
}
var r2 = /*@__PURE__*/ N.define();
function i2(e, t, n) {
	if (e <= n) return {
		from: 0,
		to: e
	};
	if (t < 0 && (t = 0), t <= e >> 1) {
		let e = Math.floor(t / n);
		return {
			from: e * n,
			to: (e + 1) * n
		};
	}
	let r = Math.ceil((e - t) / n);
	return {
		from: e - r * n,
		to: e - (r - 1) * n
	};
}
var a2 = class {
	constructor(e, t, n) {
		this.view = e, this.stateField = t, this.applyCompletion = n, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
			read: () => this.measureInfo(),
			write: (e) => this.placeInfo(e),
			key: this
		}, this.space = null, this.currentClass = "";
		let r = e.state.field(t), { options: i, selected: a } = r.open, o = e.state.facet(e2);
		this.optionContent = function(e) {
			let t = e.addToOptions.slice();
			return e.icons && t.push({
				render(e) {
					let t = document.createElement("div");
					return t.classList.add("cm-completionIcon"), e.type && t.classList.add(...e.type.split(/\s+/g).map((e) => "cm-completionIcon-" + e)), t.setAttribute("aria-hidden", "true"), t;
				},
				position: 20
			}), t.push({
				render(e, t, n, r) {
					let i = document.createElement("span");
					i.className = "cm-completionLabel";
					let a = e.displayLabel || e.label, o = 0;
					for (let e = 0; e < r.length;) {
						let t = r[e++], n = r[e++];
						t > o && i.appendChild(document.createTextNode(a.slice(o, t)));
						let s = i.appendChild(document.createElement("span"));
						s.appendChild(document.createTextNode(a.slice(t, n))), s.className = "cm-completionMatchedText", o = n;
					}
					return o < a.length && i.appendChild(document.createTextNode(a.slice(o))), i;
				},
				position: 50
			}, {
				render(e) {
					if (!e.detail) return null;
					let t = document.createElement("span");
					return t.className = "cm-completionDetail", t.textContent = e.detail, t;
				},
				position: 80
			}), t.sort((e, t) => e.position - t.position).map((e) => e.render);
		}(o), this.optionClass = o.optionClass, this.tooltipClass = o.tooltipClass, this.range = i2(i.length, a, o.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(e.state), this.dom.addEventListener("mousedown", (n) => {
			let { options: r } = e.state.field(t).open;
			for (let t = n.target, i; t && t != this.dom; t = t.parentNode) if (t.nodeName == "LI" && (i = /-(\d+)$/.exec(t.id)) && +i[1] < r.length) {
				this.applyCompletion(e, r[+i[1]]), n.preventDefault();
				return;
			}
			if (n.target == this.list) {
				let t = this.list.classList.contains("cm-completionListIncompleteTop") && n.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && n.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
				t != null && (e.dispatch({ effects: r2.of(t) }), n.preventDefault());
			}
		}), this.dom.addEventListener("focusout", (t) => {
			let n = e.state.field(this.stateField, !1);
			n && n.tooltip && e.state.facet(e2).closeOnBlur && t.relatedTarget != e.contentDOM && e.dispatch({ effects: wy.of(null) });
		}), this.showOptions(i, r.id);
	}
	mount() {
		this.updateSel();
	}
	showOptions(e, t) {
		this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(e, t, this.range)), this.list.addEventListener("scroll", () => {
			this.info && this.view.requestMeasure(this.placeInfoReq);
		});
	}
	update(e) {
		let t = e.state.field(this.stateField), n = e.startState.field(this.stateField);
		if (this.updateTooltipClass(e.state), t != n) {
			let { options: r, selected: i, disabled: a } = t.open;
			n.open && n.open.options == r || (this.range = i2(r.length, i, e.state.facet(e2).maxRenderedOptions), this.showOptions(r, t.id)), this.updateSel(), a != n.open?.disabled && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!a);
		}
	}
	updateTooltipClass(e) {
		let t = this.tooltipClass(e);
		if (t != this.currentClass) {
			for (let e of this.currentClass.split(" ")) e && this.dom.classList.remove(e);
			for (let e of t.split(" ")) e && this.dom.classList.add(e);
			this.currentClass = t;
		}
	}
	positioned(e) {
		this.space = e, this.info && this.view.requestMeasure(this.placeInfoReq);
	}
	updateSel() {
		let e = this.view.state.field(this.stateField), t = e.open;
		(t.selected > -1 && t.selected < this.range.from || t.selected >= this.range.to) && (this.range = i2(t.options.length, t.selected, this.view.state.facet(e2).maxRenderedOptions), this.showOptions(t.options, e.id));
		let n = this.updateSelectedOption(t.selected);
		if (n) {
			this.destroyInfo();
			let { completion: r } = t.options[t.selected], { info: i } = r;
			if (!i) return;
			let a = typeof i == "string" ? document.createTextNode(i) : i(r);
			if (!a) return;
			"then" in a ? a.then((t) => {
				t && this.view.state.field(this.stateField, !1) == e && this.addInfoPane(t, r);
			}).catch((e) => rl(this.view.state, e, "completion info")) : (this.addInfoPane(a, r), n.setAttribute("aria-describedby", this.info.id));
		}
	}
	addInfoPane(e, t) {
		this.destroyInfo();
		let n = this.info = document.createElement("div");
		if (n.className = "cm-tooltip cm-completionInfo", n.id = "cm-completionInfo-" + Math.floor(Math.random() * 65535).toString(16), e.nodeType != null) n.appendChild(e), this.infoDestroy = null;
		else {
			let { dom: t, destroy: r } = e;
			n.appendChild(t), this.infoDestroy = r || null;
		}
		this.dom.appendChild(n), this.view.requestMeasure(this.placeInfoReq);
	}
	updateSelectedOption(e) {
		let t = null;
		for (let n = this.list.firstChild, r = this.range.from; n; n = n.nextSibling, r++) n.nodeName != "LI" || !n.id ? r-- : r == e ? n.hasAttribute("aria-selected") || (n.setAttribute("aria-selected", "true"), t = n) : n.hasAttribute("aria-selected") && (n.removeAttribute("aria-selected"), n.removeAttribute("aria-describedby"));
		return t && function(e, t) {
			let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = n.height / e.offsetHeight;
			r.top < n.top ? e.scrollTop -= (n.top - r.top) / i : r.bottom > n.bottom && (e.scrollTop += (r.bottom - n.bottom) / i);
		}(this.list, t), t;
	}
	measureInfo() {
		let e = this.dom.querySelector("[aria-selected]");
		if (!e || !this.info) return null;
		let t = this.dom.getBoundingClientRect(), n = this.info.getBoundingClientRect(), r = e.getBoundingClientRect(), i = this.space;
		if (!i) {
			let e = this.dom.ownerDocument.documentElement;
			i = {
				left: 0,
				top: 0,
				right: e.clientWidth,
				bottom: e.clientHeight
			};
		}
		return r.top > Math.min(i.bottom, t.bottom) - 10 || r.bottom < Math.max(i.top, t.top) + 10 ? null : this.view.state.facet(e2).positionInfo(this.view, t, r, n, i, this.dom);
	}
	placeInfo(e) {
		this.info && (e ? (e.style && (this.info.style.cssText = e.style), this.info.className = "cm-tooltip cm-completionInfo " + (e.class || "")) : this.info.style.cssText = "top: -1e6px");
	}
	createListBox(e, t, n) {
		let r = document.createElement("ul");
		r.id = t, r.setAttribute("role", "listbox"), r.setAttribute("aria-expanded", "true"), r.setAttribute("aria-label", this.view.state.phrase("Completions")), r.addEventListener("mousedown", (e) => {
			e.target == r && e.preventDefault();
		});
		let i = null;
		for (let a = n.from; a < n.to; a++) {
			let { completion: o, match: s } = e[a], { section: c } = o;
			if (c) {
				let e = typeof c == "string" ? c : c.name;
				if (e != i && (a > n.from || n.from == 0)) {
					if (i = e, typeof c != "string" && c.header) r.appendChild(c.header(c));
					else {
						let t = r.appendChild(document.createElement("completion-section"));
						t.textContent = e;
					}
				}
			}
			let l = r.appendChild(document.createElement("li"));
			l.id = t + "-" + a, l.setAttribute("role", "option");
			let u = this.optionClass(o);
			u && (l.className = u);
			for (let e of this.optionContent) {
				let t = e(o, this.view.state, this.view, s);
				t && l.appendChild(t);
			}
		}
		return n.from && r.classList.add("cm-completionListIncompleteTop"), n.to < e.length && r.classList.add("cm-completionListIncompleteBottom"), r;
	}
	destroyInfo() {
		this.info &&= (this.infoDestroy && this.infoDestroy(), this.info.remove(), null);
	}
	destroy() {
		this.destroyInfo();
	}
};
function o2(e) {
	return (e.boost || 0) * 100 + (e.apply ? 10 : 0) + (e.info ? 5 : 0) + +!!e.type;
}
var s2 = class e {
	constructor(e, t, n, r, i, a) {
		this.options = e, this.attrs = t, this.tooltip = n, this.timestamp = r, this.selected = i, this.disabled = a;
	}
	setSelected(t, n) {
		return t == this.selected || t >= this.options.length ? this : new e(this.options, d2(n, t), this.tooltip, this.timestamp, t, this.disabled);
	}
	static build(t, n, r, i, a, o) {
		if (i && !o && t.some((e) => e.isPending)) return i.setDisabled();
		let s = function(e, t) {
			let n = [], r = null, i = null, a = (e) => {
				n.push(e);
				let { section: t } = e.completion;
				if (t) {
					r ||= [];
					let e = typeof t == "string" ? t : t.name;
					r.some((t) => t.name == e) || r.push(typeof t == "string" ? { name: e } : t);
				}
			}, o = t.facet(e2);
			for (let r of e) if (r.hasResult()) {
				let e = r.result.getMatch;
				if (r.result.filter === !1) for (let t of r.result.options) a(new _y(t, r.source, e ? e(t) : [], 1e9 - n.length));
				else {
					let n = t.sliceDoc(r.from, r.to), s, c = o.filterStrict ? new Ey(n) : new Ty(n);
					for (let t of r.result.options) if (s = c.match(t.label)) {
						let n = t.displayLabel ? e ? e(t, s.matched) : [] : s.matched, o = s.score + (t.boost || 0);
						if (a(new _y(t, r.source, n, o)), typeof t.section == "object" && t.section.rank === "dynamic") {
							let { name: e } = t.section;
							i ||= Object.create(null), i[e] = Math.max(o, i[e] || -1e9);
						}
					}
				}
			}
			if (r) {
				let e = Object.create(null), t = 0, a = (e, t) => (e.rank === "dynamic" && t.rank === "dynamic" ? i[t.name] - i[e.name] : 0) || (typeof e.rank == "number" ? e.rank : 1e9) - (typeof t.rank == "number" ? t.rank : 1e9) || (e.name < t.name ? -1 : 1);
				for (let n of r.sort(a)) t -= 1e5, e[n.name] = t;
				for (let t of n) {
					let { section: n } = t.completion;
					n && (t.score += e[typeof n == "string" ? n : n.name]);
				}
			}
			let s = [], c = null, l = o.compareCompletions;
			for (let e of n.sort((e, t) => t.score - e.score || l(e.completion, t.completion))) {
				let t = e.completion;
				!c || c.label != t.label || c.detail != t.detail || c.type != null && t.type != null && c.type != t.type || c.apply != t.apply || c.boost != t.boost ? s.push(e) : o2(e.completion) > o2(c) && (s[s.length - 1] = e), c = e.completion;
			}
			return s;
		}(t, n);
		if (!s.length) return i && t.some((e) => e.isPending) ? i.setDisabled() : null;
		let c = n.facet(e2).selectOnOpen ? 0 : -1;
		if (i && i.selected != c && i.selected != -1) {
			let e = i.options[i.selected].completion;
			for (let t = 0; t < s.length; t++) if (s[t].completion == e) {
				c = t;
				break;
			}
		}
		return new e(s, d2(r, c), {
			pos: t.reduce((e, t) => t.hasResult() ? Math.min(e, t.from) : e, 1e8),
			create: y2,
			above: a.aboveCursor
		}, i ? i.timestamp : Date.now(), c, !1);
	}
	map(t) {
		return new e(this.options, this.attrs, {
			...this.tooltip,
			pos: t.mapPos(this.tooltip.pos)
		}, this.timestamp, this.selected, this.disabled);
	}
	setDisabled() {
		return new e(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0);
	}
}, c2 = class e {
	constructor(e, t, n) {
		this.active = e, this.id = t, this.open = n;
	}
	static start() {
		return new e(f2, "cm-ac-" + Math.floor(Math.random() * 2e6).toString(36), null);
	}
	update(t) {
		let { state: n } = t, r = n.facet(e2), i = (r.override || n.languageDataAt("autocomplete", vy(n)).map(Sy)).map((e) => (this.active.find((t) => t.source == e) || new m2(e, +!!this.active.some((e) => e.state != 0))).update(t, r));
		i.length == this.active.length && i.every((e, t) => e == this.active[t]) && (i = this.active);
		let a = this.open, o = t.effects.some((e) => e.is(g2));
		a && t.docChanged && (a = a.map(t.changes)), t.selection || i.some((e) => e.hasResult() && t.changes.touchesRange(e.from, e.to)) || !function(e, t) {
			if (e == t) return !0;
			for (let n = 0, r = 0;;) {
				for (; n < e.length && !e[n].hasResult();) n++;
				for (; r < t.length && !t[r].hasResult();) r++;
				let i = n == e.length, a = r == t.length;
				if (i || a) return i == a;
				if (e[n++].result != t[r++].result) return !1;
			}
		}(i, this.active) || o ? a = s2.build(i, n, this.id, a, r, o) : a && a.disabled && !i.some((e) => e.isPending) && (a = null), !a && i.every((e) => !e.isPending) && i.some((e) => e.hasResult()) && (i = i.map((e) => e.hasResult() ? new m2(e.source, 0) : e));
		for (let e of t.effects) e.is(r2) && (a &&= a.setSelected(e.value, this.id));
		return i == this.active && a == this.open ? this : new e(i, this.id, a);
	}
	get tooltip() {
		return this.open ? this.open.tooltip : null;
	}
	get attrs() {
		return this.open ? this.open.attrs : this.active.length ? l2 : u2;
	}
}, l2 = { "aria-autocomplete": "list" }, u2 = {};
function d2(e, t) {
	let n = {
		"aria-autocomplete": "list",
		"aria-haspopup": "listbox",
		"aria-controls": e
	};
	return t > -1 && (n["aria-activedescendant"] = e + "-" + t), n;
}
var f2 = [];
function p2(e, t) {
	if (e.isUserEvent("input.complete")) {
		let n = e.annotation(by);
		if (n && t.activateOnCompletion(n)) return 12;
	}
	let n = e.isUserEvent("input.type");
	return n && t.activateOnTyping ? 5 : n ? 1 : e.isUserEvent("delete.backward") ? 2 : e.selection ? 8 : e.docChanged ? 16 : 0;
}
var m2 = class e {
	constructor(e, t, n = !1) {
		this.source = e, this.state = t, this.explicit = n;
	}
	hasResult() {
		return !1;
	}
	get isPending() {
		return this.state == 1;
	}
	update(t, n) {
		let r = p2(t, n), i = this;
		(r & 8 || r & 16 && this.touches(t)) && (i = new e(i.source, 0)), r & 4 && i.state == 0 && (i = new e(this.source, 1)), i = i.updateFor(t, r);
		for (let n of t.effects) if (n.is(Cy)) i = new e(i.source, 1, n.value);
		else if (n.is(wy)) i = new e(i.source, 0);
		else if (n.is(g2)) for (let e of n.value) e.source == i.source && (i = e);
		return i;
	}
	updateFor(e, t) {
		return this.map(e.changes);
	}
	map(e) {
		return this;
	}
	touches(e) {
		return e.changes.touchesRange(vy(e.state));
	}
}, h2 = class e extends m2 {
	constructor(e, t, n, r, i, a) {
		super(e, 3, t), this.limit = n, this.result = r, this.from = i, this.to = a;
	}
	hasResult() {
		return !0;
	}
	updateFor(t, n) {
		if (!(n & 3)) return this.map(t.changes);
		let r = this.result;
		r.map && !t.changes.empty && (r = r.map(r, t.changes));
		let i = t.changes.mapPos(this.from), a = t.changes.mapPos(this.to, 1), o = vy(t.state);
		if (o > a || !r || n & 2 && (vy(t.startState) == this.from || o < this.limit)) return new m2(this.source, n & 4 ? 1 : 0);
		let s = t.changes.mapPos(this.limit);
		return function(e, t, n, r) {
			if (!e) return !1;
			let i = t.sliceDoc(n, r);
			return typeof e == "function" ? e(i, n, r, t) : yy(e, !0).test(i);
		}(r.validFor, t.state, i, a) ? new e(this.source, this.explicit, s, r, i, a) : r.update && (r = r.update(r, i, a, new hy(t.state, o, !1))) ? new e(this.source, this.explicit, s, r, r.from, r.to ?? vy(t.state)) : new m2(this.source, 1, this.explicit);
	}
	map(t) {
		if (t.empty) return this;
		let n = this.result.map ? this.result.map(this.result, t) : this.result;
		return n ? new e(this.source, this.explicit, t.mapPos(this.limit), n, t.mapPos(this.from), t.mapPos(this.to, 1)) : new m2(this.source, 0);
	}
	touches(e) {
		return e.changes.touchesRange(this.from, this.to);
	}
}, g2 = /*@__PURE__*/ N.define({ map(e, t) {
	return e.map((e) => e.map(t));
} }), _2 = /*@__PURE__*/ fr.define({
	create() {
		return c2.start();
	},
	update(e, t) {
		return e.update(t);
	},
	provide: (e) => [xh.from(e, (e) => e.tooltip), B.contentAttributes.from(e, (e) => e.attrs)]
});
function v2(e, t) {
	let n = t.completion.apply || t.completion.label, r = e.state.field(_2).active.find((e) => e.source == t.source);
	return r instanceof h2 && (typeof n == "string" ? e.dispatch({
		...function(e, t, n, r) {
			let { main: i } = e.selection, a = n - i.from, o = r - i.from;
			return {
				...e.changeByRange((s) => {
					if (s != i && n != r && e.sliceDoc(s.from + a, s.from + o) != e.sliceDoc(n, r)) return { range: s };
					let c = e.toText(t);
					return {
						changes: {
							from: s.from + a,
							to: r == i.from ? s.to : s.from + o,
							insert: c
						},
						range: j.cursor(s.from + a + c.length)
					};
				}),
				scrollIntoView: !0,
				userEvent: "input.complete"
			};
		}(e.state, n, r.from, r.to),
		annotations: by.of(t.completion)
	}) : n(e, t.completion, r.from, r.to), !0);
}
var y2 = /*@__PURE__*/ function(e, t) {
	return (n) => new a2(n, e, t);
}(_2, v2);
function b2(e, t = "option") {
	return (n) => {
		let r = n.state.field(_2, !1);
		if (!r || !r.open || r.open.disabled || Date.now() - r.open.timestamp < n.state.facet(e2).interactionDelay) return !1;
		let i = 1, a;
		t == "page" && (a = ng(n, r.open.tooltip)) && (i = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector("li").offsetHeight) - 1));
		let { length: o } = r.open.options, s = r.open.selected > -1 ? r.open.selected + i * (e ? 1 : -1) : e ? 0 : o - 1;
		return s < 0 ? s = t == "page" ? 0 : o - 1 : s >= o && (s = t == "page" ? o - 1 : 0), n.dispatch({ effects: r2.of(s) }), !0;
	};
}
var x2 = (e) => {
	let t = e.state.field(_2, !1);
	return e.state.readOnly || !t || !t.open || t.open.selected < 0 || t.open.disabled || Date.now() - t.open.timestamp < e.state.facet(e2).interactionDelay ? !1 : v2(e, t.open.options[t.open.selected]);
}, S2 = (e) => e.state.field(_2, !1) ? (e.dispatch({ effects: Cy.of(!0) }), !0) : !1, C2 = (e) => {
	let t = e.state.field(_2, !1);
	return !t || !t.active.some((e) => e.state != 0) ? !1 : (e.dispatch({ effects: wy.of(null) }), !0);
}, w2 = class {
	constructor(e, t) {
		this.active = e, this.context = t, this.time = Date.now(), this.updates = [], this.done = void 0;
	}
}, T2 = 50, E2 = 1e3, e4 = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.view = e, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
		for (let t of e.state.field(_2).active) t.isPending && this.startQuery(t);
	}
	update(e) {
		let t = e.state.field(_2), n = e.state.facet(e2);
		if (!e.selectionSet && !e.docChanged && e.startState.field(_2) == t) return;
		let r = e.transactions.some((e) => {
			let t = p2(e, n);
			return t & 8 || (e.selection || e.docChanged) && !(t & 3);
		});
		for (let t = 0; t < this.running.length; t++) {
			let n = this.running[t];
			if (r || n.context.abortOnDocChange && e.docChanged || n.updates.length + e.transactions.length > T2 && Date.now() - n.time > E2) {
				for (let e of n.context.abortListeners) try {
					e();
				} catch (e) {
					rl(this.view.state, e);
				}
				n.context.abortListeners = null, this.running.splice(t--, 1);
			} else n.updates.push(...e.transactions);
		}
		this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), e.transactions.some((e) => e.effects.some((e) => e.is(Cy))) && (this.pendingStart = !0);
		let i = this.pendingStart ? 50 : n.activateOnTypingDelay;
		if (this.debounceUpdate = t.active.some((e) => e.isPending && !this.running.some((t) => t.active.source == e.source)) ? setTimeout(() => this.startUpdate(), i) : -1, this.composing != 0) for (let t of e.transactions) t.isUserEvent("input.type") ? this.composing = 2 : this.composing == 2 && t.selection && (this.composing = 3);
	}
	startUpdate() {
		this.debounceUpdate = -1, this.pendingStart = !1;
		let { state: e } = this.view, t = e.field(_2);
		for (let e of t.active) e.isPending && !this.running.some((t) => t.active.source == e.source) && this.startQuery(e);
		this.running.length && t.open && t.open.disabled && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(e2).updateSyncTime));
	}
	startQuery(e) {
		let { state: t } = this.view, n = new hy(t, vy(t), e.explicit, this.view), r = new w2(e, n);
		this.running.push(r), Promise.resolve(e.source(n)).then((e) => {
			r.context.aborted || (r.done = e || null, this.scheduleAccept());
		}, (e) => {
			this.view.dispatch({ effects: wy.of(null) }), rl(this.view.state, e);
		});
	}
	scheduleAccept() {
		this.running.every((e) => e.done !== void 0) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(e2).updateSyncTime));
	}
	accept() {
		this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
		let e = [], t = this.view.state.facet(e2), n = this.view.state.field(_2);
		for (let r = 0; r < this.running.length; r++) {
			let i = this.running[r];
			if (i.done === void 0) continue;
			if (this.running.splice(r--, 1), i.done) {
				let n = vy(i.updates.length ? i.updates[0].startState : this.view.state), r = Math.min(n, i.done.from + +!i.active.explicit), a = new h2(i.active.source, i.active.explicit, r, i.done, i.done.from, i.done.to ?? n);
				for (let e of i.updates) a = a.update(e, t);
				if (a.hasResult()) {
					e.push(a);
					continue;
				}
			}
			let a = n.active.find((e) => e.source == i.active.source);
			if (a && a.isPending) {
				if (i.done == null) {
					let n = new m2(i.active.source, 0);
					for (let e of i.updates) n = n.update(e, t);
					n.isPending || e.push(n);
				} else this.startQuery(a);
			}
		}
		(e.length || n.open && n.open.disabled) && this.view.dispatch({ effects: g2.of(e) });
	}
}, { eventHandlers: {
	blur(e) {
		let t = this.view.state.field(_2, !1);
		if (t && t.tooltip && this.view.state.facet(e2).closeOnBlur) {
			let n = t.open && ng(this.view, t.open.tooltip);
			n && n.dom.contains(e.relatedTarget) || setTimeout(() => this.view.dispatch({ effects: wy.of(null) }), 10);
		}
	},
	compositionstart() {
		this.composing = 1;
	},
	compositionend() {
		this.composing == 3 && setTimeout(() => this.view.dispatch({ effects: Cy.of(!1) }), 20), this.composing = 0;
	}
} }), t4 = typeof navigator == "object" && /*@__PURE__*/ /Win/.test(navigator.platform), n4 = /*@__PURE__*/ hr.highest(/*@__PURE__*/ B.domEventHandlers({ keydown(e, t) {
	let n = t.state.field(_2, !1);
	if (!n || !n.open || n.open.disabled || n.open.selected < 0 || !e.key || e.key.length > 1 || e.ctrlKey && !(t4 && e.altKey) || e.metaKey) return !1;
	let r = n.open.options[n.open.selected], i = n.active.find((e) => e.source == r.source), a = r.completion.commitCharacters || i.result.commitCharacters;
	return a && a.indexOf(e.key) > -1 && v2(t, r), !1;
} })), r4 = /*@__PURE__*/ B.baseTheme({
	".cm-tooltip.cm-tooltip-autocomplete": { "& > ul": {
		fontFamily: "monospace",
		whiteSpace: "nowrap",
		overflow: "hidden auto",
		maxWidth_fallback: "700px",
		maxWidth: "min(700px, 95vw)",
		minWidth: "250px",
		maxHeight: "10em",
		height: "100%",
		listStyle: "none",
		margin: 0,
		padding: 0,
		"& > li, & > completion-section": {
			padding: "1px 3px",
			lineHeight: 1.2
		},
		"& > li": {
			overflowX: "hidden",
			textOverflow: "ellipsis",
			cursor: "pointer"
		},
		"& > completion-section": {
			display: "list-item",
			borderBottom: "1px solid silver",
			paddingLeft: "0.5em",
			opacity: .7
		}
	} },
	"&light .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#17c",
		color: "white"
	},
	"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#777" },
	"&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#347",
		color: "white"
	},
	"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#444" },
	".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
		content: "\"···\"",
		opacity: .5,
		display: "block",
		textAlign: "center",
		cursor: "pointer"
	},
	".cm-tooltip.cm-completionInfo": {
		position: "absolute",
		padding: "3px 9px",
		width: "max-content",
		maxWidth: "400px",
		boxSizing: "border-box",
		whiteSpace: "pre-line"
	},
	".cm-completionInfo.cm-completionInfo-left": { right: "100%" },
	".cm-completionInfo.cm-completionInfo-right": { left: "100%" },
	".cm-completionInfo.cm-completionInfo-left-narrow": { right: "30px" },
	".cm-completionInfo.cm-completionInfo-right-narrow": { left: "30px" },
	"&light .cm-snippetField": { backgroundColor: "#00000022" },
	"&dark .cm-snippetField": { backgroundColor: "#ffffff22" },
	".cm-snippetFieldPosition": {
		verticalAlign: "text-top",
		width: 0,
		height: "1.15em",
		display: "inline-block",
		margin: "0 -0.7px -.7em",
		borderLeft: "1.4px dotted #888"
	},
	".cm-completionMatchedText": { textDecoration: "underline" },
	".cm-completionDetail": {
		marginLeft: "0.5em",
		fontStyle: "italic"
	},
	".cm-completionIcon": {
		fontSize: "90%",
		width: ".8em",
		display: "inline-block",
		textAlign: "center",
		paddingRight: ".6em",
		opacity: "0.6",
		boxSizing: "content-box"
	},
	".cm-completionIcon-function, .cm-completionIcon-method": { "&:after": { content: "'ƒ'" } },
	".cm-completionIcon-class": { "&:after": { content: "'○'" } },
	".cm-completionIcon-interface": { "&:after": { content: "'◌'" } },
	".cm-completionIcon-variable": { "&:after": { content: "'𝑥'" } },
	".cm-completionIcon-constant": { "&:after": { content: "'𝐶'" } },
	".cm-completionIcon-type": { "&:after": { content: "'𝑡'" } },
	".cm-completionIcon-enum": { "&:after": { content: "'∪'" } },
	".cm-completionIcon-property": { "&:after": { content: "'□'" } },
	".cm-completionIcon-keyword": { "&:after": { content: "'🔑︎'" } },
	".cm-completionIcon-namespace": { "&:after": { content: "'▢'" } },
	".cm-completionIcon-text": { "&:after": {
		content: "'abc'",
		fontSize: "50%",
		verticalAlign: "middle"
	} }
}), i4 = class {
	constructor(e, t, n, r) {
		this.field = e, this.line = t, this.from = n, this.to = r;
	}
}, a4 = class e {
	constructor(e, t, n) {
		this.field = e, this.from = t, this.to = n;
	}
	map(t) {
		let n = t.mapPos(this.from, -1, xn.TrackDel), r = t.mapPos(this.to, 1, xn.TrackDel);
		return n == null || r == null ? null : new e(this.field, n, r);
	}
}, o4 = class e {
	constructor(e, t) {
		this.lines = e, this.fieldPositions = t;
	}
	instantiate(e, t) {
		let n = [], r = [t], i = e.doc.lineAt(t), a = /^\s*/.exec(i.text)[0];
		for (let i of this.lines) {
			if (n.length) {
				let n = a, o = /^\t*/.exec(i)[0].length;
				for (let t = 0; t < o; t++) n += e.facet(w0);
				r.push(t + n.length - o), i = n + i.slice(o);
			}
			n.push(i), t += i.length + 1;
		}
		return {
			text: n,
			ranges: this.fieldPositions.map((e) => new a4(e.field, r[e.line] + e.from, r[e.line] + e.to))
		};
	}
	static parse(t) {
		let n = [], r = [], i = [], a;
		for (let e of t.split(/\r\n?|\n/)) {
			for (; a = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(e);) {
				let t = a[1] ? +a[1] : null, o = a[2] || a[3] || "", s = -1;
				t === 0 && (t = 1e9);
				let c = o.replace(/\\[{}]/g, (e) => e[1]);
				for (let e = 0; e < n.length; e++) (t == null ? c && n[e].name == c : n[e].seq == t) && (s = e);
				if (s < 0) {
					let e = 0;
					for (; e < n.length && (t == null || n[e].seq != null && n[e].seq < t);) e++;
					n.splice(e, 0, {
						seq: t,
						name: c
					}), s = e;
					for (let e of i) e.field >= s && e.field++;
				}
				for (let e of i) if (e.line == r.length && e.from > a.index) {
					let t = a[2] ? 3 + (a[1] || "").length : 2;
					e.from -= t, e.to -= t;
				}
				i.push(new i4(s, r.length, a.index, a.index + c.length)), e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length);
			}
			e = e.replace(/\\([{}])/g, (e, t, n) => {
				for (let e of i) e.line == r.length && e.from > n && (e.from--, e.to--);
				return t;
			}), r.push(e);
		}
		return new e(r, i);
	}
}, s4 = /*@__PURE__*/ I.widget({ widget: /*@__PURE__*/ new class extends go {
	toDOM() {
		let e = document.createElement("span");
		return e.className = "cm-snippetFieldPosition", e;
	}
	ignoreEvent() {
		return !1;
	}
}() }), c4 = /*@__PURE__*/ I.mark({ class: "cm-snippetField" }), l4 = class e {
	constructor(e, t) {
		this.ranges = e, this.active = t, this.deco = I.set(e.map((e) => (e.from == e.to ? s4 : c4).range(e.from, e.to)), !0);
	}
	map(t) {
		let n = [];
		for (let e of this.ranges) {
			let r = e.map(t);
			if (!r) return null;
			n.push(r);
		}
		return new e(n, this.active);
	}
	selectionInsideField(e) {
		return e.ranges.every((e) => this.ranges.some((t) => t.field == this.active && t.from <= e.from && t.to >= e.to));
	}
}, u4 = /*@__PURE__*/ N.define({ map(e, t) {
	return e && e.map(t);
} }), d4 = /*@__PURE__*/ N.define(), f4 = /*@__PURE__*/ fr.define({
	create() {
		return null;
	},
	update(e, t) {
		for (let n of t.effects) {
			if (n.is(u4)) return n.value;
			if (n.is(d4) && e) return new l4(e.ranges, n.value);
		}
		return e && t.docChanged && (e = e.map(t.changes)), e && t.selection && !e.selectionInsideField(t.selection) && (e = null), e;
	},
	provide: (e) => B.decorations.from(e, (e) => e ? e.deco : I.none)
});
function p4(e, t) {
	return j.create(e.filter((e) => e.field == t).map((e) => j.range(e.from, e.to)));
}
function m4(e) {
	return ({ state: t, dispatch: n }) => {
		let r = t.field(f4, !1);
		if (!r || e < 0 && r.active == 0) return !1;
		let i = r.active + e, a = e > 0 && !r.ranges.some((t) => t.field == i + e);
		return n(t.update({
			selection: p4(r.ranges, i),
			effects: u4.of(a ? null : new l4(r.ranges, i)),
			scrollIntoView: !0
		})), !0;
	};
}
var h4 = [{
	key: "Tab",
	run: /*@__PURE__*/ m4(1),
	shift: /*@__PURE__*/ m4(-1)
}, {
	key: "Escape",
	run: ({ state: e, dispatch: t }) => e.field(f4, !1) ? (t(e.update({ effects: u4.of(null) })), !0) : !1
}], g4 = /*@__PURE__*/ M.define({ combine(e) {
	return e.length ? e[0] : h4;
} }), _4 = /*@__PURE__*/ hr.highest(/*@__PURE__*/ mm.compute([g4], (e) => e.facet(g4))), v4 = /*@__PURE__*/ B.domEventHandlers({ mousedown(e, t) {
	let n = t.state.field(f4, !1), r;
	if (!n || (r = t.posAtCoords({
		x: e.clientX,
		y: e.clientY
	})) == null) return !1;
	let i = n.ranges.find((e) => e.from <= r && e.to >= r);
	return !i || i.field == n.active ? !1 : (t.dispatch({
		selection: p4(n.ranges, i.field),
		effects: u4.of(n.ranges.some((e) => e.field > i.field) ? new l4(n.ranges, i.field) : null),
		scrollIntoView: !0
	}), !0);
} }), y4 = /*@__PURE__*/ new class extends vi {}();
y4.startSide = 1, y4.endSide = -1, typeof navigator == "object" && navigator.userAgent;
function b4(e = {}) {
	return [
		n4,
		_2,
		e2.of(e),
		e4,
		S4,
		r4
	];
}
var x4 = [
	{
		key: "Ctrl-Space",
		run: S2
	},
	{
		mac: "Alt-`",
		run: S2
	},
	{
		mac: "Alt-i",
		run: S2
	},
	{
		key: "Escape",
		run: C2
	},
	{
		key: "ArrowDown",
		run: /*@__PURE__*/ b2(!0)
	},
	{
		key: "ArrowUp",
		run: /*@__PURE__*/ b2(!1)
	},
	{
		key: "PageDown",
		run: /*@__PURE__*/ b2(!0, "page")
	},
	{
		key: "PageUp",
		run: /*@__PURE__*/ b2(!1, "page")
	},
	{
		key: "Enter",
		run: x2
	}
], S4 = /*@__PURE__*/ hr.highest(/*@__PURE__*/ mm.computeN([e2], (e) => e.facet(e2).defaultKeymap ? [x4] : [])), 
// node_modules/@codemirror/commands/dist/index.js
C4 = (e) => {
	let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = t3(e.state, n.from);
	return r.line ? T4(e) : r.block ? e3(e) : !1;
};
function w4(e, t) {
	return ({ state: n, dispatch: r }) => {
		if (n.readOnly) return !1;
		let i = e(t, n);
		return i ? (r(n.update(i)), !0) : !1;
	};
}
var T4 = /*@__PURE__*/ w4(function(e, t, n = t.selection.ranges) {
	let r = [], i = -1;
	e: for (let { from: e, to: a } of n) {
		let n = r.length, o = 1e9, s;
		for (let n = e; n <= a;) {
			let c = t.doc.lineAt(n);
			if (s == null && !(s = t3(t, c.from).line)) continue e;
			if (c.from > i && (e == a || a > c.from)) {
				i = c.from;
				let e = /^\s*/.exec(c.text)[0].length, t = e == c.length, n = c.text.slice(e, e + s.length) == s ? e : -1;
				e < c.text.length && e < o && (o = e), r.push({
					line: c,
					comment: n,
					token: s,
					indent: e,
					empty: t,
					single: !1
				});
			}
			n = c.to + 1;
		}
		if (o < 1e9) for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o);
		r.length == n + 1 && (r[n].single = !0);
	}
	if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
		let e = [];
		for (let { line: t, token: n, indent: i, empty: a, single: o } of r) (o || !a) && e.push({
			from: t.from + i,
			insert: n + " "
		});
		let n = t.changes(e);
		return {
			changes: n,
			selection: t.selection.map(n, 1)
		};
	}
	if (e != 1 && r.some((e) => e.comment >= 0)) {
		let e = [];
		for (let { line: t, comment: n, token: i } of r) if (n >= 0) {
			let r = t.from + n, a = r + i.length;
			t.text[a - t.from] == " " && a++, e.push({
				from: r,
				to: a
			});
		}
		return { changes: e };
	}
	return null;
}, 0), E4 = /*@__PURE__*/ w4(i3, 0), e3 = /*@__PURE__*/ w4((e, t) => i3(e, t, function(e) {
	let t = [];
	for (let n of e.selection.ranges) {
		let r = e.doc.lineAt(n.from), i = n.to <= r.to ? r : e.doc.lineAt(n.to);
		i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
		let a = t.length - 1;
		a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({
			from: r.from + /^\s*/.exec(r.text)[0].length,
			to: i.to
		});
	}
	return t;
}(t)), 0);
function t3(e, t) {
	let n = e.languageDataAt("commentTokens", t, 1);
	return n.length ? n[0] : {};
}
var n3 = 50;
function r3(e, { open: t, close: n }, r, i) {
	let a = e.sliceDoc(r - n3, r), o = e.sliceDoc(i, i + n3), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s, u, d;
	if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return {
		open: {
			pos: r - s,
			margin: s && 1
		},
		close: {
			pos: i + c,
			margin: c && 1
		}
	};
	i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + n3), d = e.sliceDoc(i - n3, i));
	let f = /^\s*/.exec(u)[0].length, p = /\s*$/.exec(d)[0].length, m = d.length - p - n.length;
	return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n ? {
		open: {
			pos: r + f + t.length,
			margin: +!!/\s/.test(u.charAt(f + t.length))
		},
		close: {
			pos: i - p - n.length,
			margin: +!!/\s/.test(d.charAt(m - 1))
		}
	} : null;
}
function i3(e, t, n = t.selection.ranges) {
	let r = n.map((e) => t3(t, e.from).block);
	if (!r.every((e) => e)) return null;
	let i = n.map((e, n) => r3(t, r[n], e.from, e.to));
	if (e != 2 && !i.every((e) => e)) return { changes: t.changes(n.map((e, t) => i[t] ? [] : [{
		from: e.from,
		insert: r[t].open + " "
	}, {
		from: e.to,
		insert: " " + r[t].close
	}])) };
	if (e != 1 && i.some((e) => e)) {
		let e = [];
		for (let t = 0, n; t < i.length; t++) if (n = i[t]) {
			let i = r[t], { open: a, close: o } = n;
			e.push({
				from: a.pos - i.open.length,
				to: a.pos + a.margin
			}, {
				from: o.pos - o.margin,
				to: o.pos + i.close.length
			});
		}
		return { changes: e };
	}
	return null;
}
var a3 = /*@__PURE__*/ ri.define(), o3 = /*@__PURE__*/ ri.define(), s3 = /*@__PURE__*/ M.define(), c3 = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		minDepth: 100,
		newGroupDelay: 500,
		joinToEvent: (e, t) => t
	}, {
		minDepth: Math.max,
		newGroupDelay: Math.min,
		joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
	});
} }), l3 = /*@__PURE__*/ fr.define({
	create() {
		return T3.empty;
	},
	update(e, t) {
		let n = t.state.facet(c3), r = t.annotation(a3);
		if (r) {
			let i = g3.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done;
			return o = i ? _3(o, o.length, n.minDepth, i) : x3(o, t.startState.selection), new T3(a == 0 ? r.rest : o, a == 0 ? o : r.rest);
		}
		let i = t.annotation(o3);
		if ((i == "full" || i == "before") && (e = e.isolate()), t.annotation(oi.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
		let a = g3.fromTransaction(t), o = t.annotation(oi.time), s = t.annotation(oi.userEvent);
		return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)), (i == "full" || i == "after") && (e = e.isolate()), e;
	},
	toJSON(e) {
		return {
			done: e.done.map((e) => e.toJSON()),
			undone: e.undone.map((e) => e.toJSON())
		};
	},
	fromJSON(e) {
		return new T3(e.done.map(g3.fromJSON), e.undone.map(g3.fromJSON));
	}
});
function u3(e = {}) {
	return [
		l3,
		c3.of(e),
		B.domEventHandlers({ beforeinput(e, t) {
			let n = e.inputType == "historyUndo" ? f3 : e.inputType == "historyRedo" ? p3 : null;
			return n ? (e.preventDefault(), n(t)) : !1;
		} })
	];
}
function d3(e, t) {
	return function({ state: n, dispatch: r }) {
		if (!t && n.readOnly) return !1;
		let i = n.field(l3, !1);
		if (!i) return !1;
		let a = i.pop(e, n, t);
		return a ? (r(a), !0) : !1;
	};
}
var f3 = /*@__PURE__*/ d3(0, !1), p3 = /*@__PURE__*/ d3(1, !1), m3 = /*@__PURE__*/ d3(0, !0), h3 = /*@__PURE__*/ d3(1, !0), g3 = class e {
	constructor(e, t, n, r, i) {
		this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i;
	}
	setSelAfter(t) {
		return new e(this.changes, this.effects, this.mapped, this.startSelection, t);
	}
	toJSON() {
		return {
			changes: this.changes?.toJSON(),
			mapped: this.mapped?.toJSON(),
			startSelection: this.startSelection?.toJSON(),
			selectionsAfter: this.selectionsAfter.map((e) => e.toJSON())
		};
	}
	static fromJSON(t) {
		return new e(t.changes && Cn.fromJSON(t.changes), [], t.mapped && Sn.fromJSON(t.mapped), t.startSelection && j.fromJSON(t.startSelection), t.selectionsAfter.map(j.fromJSON));
	}
	static fromTransaction(t, n) {
		let r = y3;
		for (let e of t.startState.facet(s3)) {
			let n = e(t);
			n.length && (r = r.concat(n));
		}
		return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, y3);
	}
	static selection(t) {
		return new e(void 0, y3, void 0, void 0, t);
	}
};
function _3(e, t, n, r) {
	let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t);
	return a.push(r), a;
}
function v3(e, t) {
	return e.length ? t.length ? e.concat(t) : e : t;
}
var y3 = [], b3 = 200;
function x3(e, t) {
	if (e.length) {
		let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - b3));
		return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), _3(e, e.length - 1, 1e9, n.setSelAfter(r)));
	}
	return [g3.selection([t])];
}
function S3(e, t) {
	if (!e.length) return e;
	let n = e.length, r = y3;
	for (; n;) {
		let i = C3(e[n - 1], t, r);
		if (i.changes && !i.changes.empty || i.effects.length) {
			let t = e.slice(0, n);
			return t[n - 1] = i, t;
		}
		t = i.mapped, n--, r = i.selectionsAfter;
	}
	return r.length ? [g3.selection(r)] : y3;
}
function C3(e, t, n) {
	let r = v3(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : y3, n);
	if (!e.changes) return g3.selection(r);
	let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a;
	return new g3(i, N.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
var w3 = /^(input\.type|delete)($|\.)/, T3 = class e {
	constructor(e, t, n = 0, r = void 0) {
		this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
	}
	isolate() {
		return this.prevTime ? new e(this.done, this.undone) : this;
	}
	addChanges(t, n, r, i, a) {
		let o = this.done, s = o[o.length - 1];
		return o = s && s.changes && !s.changes.empty && t.changes && (!r || w3.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, function(e, t) {
			let n = [], r = !1;
			return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
				for (let e = 0; e < n.length;) {
					let t = n[e++], o = n[e++];
					a >= t && i <= o && (r = !0);
				}
			}), r;
		}(s.changes, t.changes)) || r == "input.type.compose") ? _3(o, o.length - 1, i.minDepth, new g3(t.changes.compose(s.changes), v3(N.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, y3)) : _3(o, o.length, i.minDepth, t), new e(o, y3, n, r);
	}
	addSelection(t, n, r, i) {
		let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : y3;
		return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && function(e, t) {
			return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0;
		}(a[a.length - 1], t) ? this : new e(x3(this.done, t), this.undone, n, r);
	}
	addMapping(t) {
		return new e(S3(this.done, t), S3(this.undone, t), this.prevTime, this.prevUserEvent);
	}
	pop(e, t, n) {
		var r, i;
		let a = e == 0 ? this.done : this.undone;
		if (a.length == 0) return null;
		let o = a[a.length - 1], s = o.selectionsAfter[0] || (o.startSelection ? o.startSelection.map(o.changes.invertedDesc, 1) : t.selection);
		if (n && o.selectionsAfter.length) return t.update({
			selection: o.selectionsAfter[o.selectionsAfter.length - 1],
			annotations: a3.of({
				side: e,
				rest: (r = a[a.length - 1], i = a.slice(), i[a.length - 1] = r.setSelAfter(r.selectionsAfter.slice(0, r.selectionsAfter.length - 1)), i),
				selection: s
			}),
			userEvent: e == 0 ? "select.undo" : "select.redo",
			scrollIntoView: !0
		});
		if (o.changes) {
			let n = a.length == 1 ? y3 : a.slice(0, a.length - 1);
			return o.mapped && (n = S3(n, o.mapped)), t.update({
				changes: o.changes,
				selection: o.startSelection,
				effects: o.effects,
				annotations: a3.of({
					side: e,
					rest: n,
					selection: s
				}),
				filter: !1,
				userEvent: e == 0 ? "undo" : "redo",
				scrollIntoView: !0
			});
		}
		return null;
	}
};
T3.empty = /*@__PURE__*/ new T3(y3, y3);
var E3 = [
	{
		key: "Mod-z",
		run: f3,
		preventDefault: !0
	},
	{
		key: "Mod-y",
		mac: "Mod-Shift-z",
		run: p3,
		preventDefault: !0
	},
	{
		linux: "Ctrl-Shift-z",
		run: p3,
		preventDefault: !0
	},
	{
		key: "Mod-u",
		run: m3,
		preventDefault: !0
	},
	{
		key: "Alt-u",
		mac: "Mod-Shift-u",
		run: h3,
		preventDefault: !0
	}
];
function e6(e, t) {
	return j.create(e.ranges.map(t), e.mainIndex);
}
function t6(e, t) {
	return e.update({
		selection: t,
		scrollIntoView: !0,
		userEvent: "select"
	});
}
function n6({ state: e, dispatch: t }, n) {
	let r = e6(e.selection, n);
	return !r.eq(e.selection, !0) && (t(t6(e, r)), !0);
}
function r6(e, t) {
	return j.cursor(t ? e.to : e.from);
}
function i6(e, t) {
	return n6(e, (n) => n.empty ? e.moveByChar(n, t) : r6(n, t));
}
function a6(e) {
	return e.textDirectionAt(e.state.selection.main.head) == L.LTR;
}
var o6 = (e) => i6(e, !a6(e)), s6 = (e) => i6(e, a6(e));
function c6(e, t) {
	return n6(e, (n) => n.empty ? e.moveByGroup(n, t) : r6(n, t));
}
var l6 = (e) => c6(e, !a6(e)), u6 = (e) => c6(e, a6(e));
function d6(e, t, n) {
	if (t.type.prop(n)) return !0;
	let r = t.to - t.from;
	return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild;
}
function f6(e, t, n) {
	let r = f0(e).resolveInner(t.head), i = n ? V.closedBy : V.openedBy;
	for (let a = t.head;;) {
		let t = n ? r.childAfter(a) : r.childBefore(a);
		if (!t) break;
		d6(e, t, i) ? r = t : a = n ? t.to : t.from;
	}
	let a = r.type.prop(i), o, s;
	return s = a && (o = n ? oy(e, r.from, 1) : oy(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, j.cursor(s, n ? -1 : 1);
}
var p6 = (e) => n6(e, (t) => f6(e.state, t, !a6(e))), m6 = (e) => n6(e, (t) => f6(e.state, t, a6(e)));
function h6(e, t) {
	return n6(e, (n) => {
		if (!n.empty) return r6(n, t);
		let r = e.moveVertically(n, t);
		return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
	});
}
var g6 = (e) => h6(e, !1), _6 = (e) => h6(e, !0);
function v6(e) {
	let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i;
	if (t) {
		for (let t of e.state.facet(B.scrollMargins)) {
			let i = t(e);
			i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r));
		}
		i = e.scrollDOM.clientHeight - n - r;
	} else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
	return {
		marginTop: n,
		marginBottom: r,
		selfScroll: t,
		height: Math.max(e.defaultLineHeight, i - 5)
	};
}
function y6(e, t) {
	let n = v6(e), { state: r } = e, i = e6(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : r6(r, t)), a;
	if (i.eq(r.selection)) return !1;
	if (n.selfScroll) {
		let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom;
		t && t.top > s && t.bottom < c && (a = B.scrollIntoView(i.main.head, {
			y: "start",
			yMargin: t.top - s
		}));
	}
	return e.dispatch(t6(r, i), { effects: a }), !0;
}
var b6 = (e) => y6(e, !1), x6 = (e) => y6(e, !0);
function S6(e, t, n) {
	let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n);
	if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
		let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
		n && t.head != r.from + n && (i = j.cursor(r.from + n));
	}
	return i;
}
var C6 = (e) => n6(e, (t) => S6(e, t, !0)), w6 = (e) => n6(e, (t) => S6(e, t, !1)), T6 = (e) => n6(e, (t) => S6(e, t, !a6(e))), E6 = (e) => n6(e, (t) => S6(e, t, a6(e))), eb = (e) => n6(e, (t) => e.moveToLineBoundary(t, !1, !1)), tb = (e) => n6(e, (t) => e.moveToLineBoundary(t, !0, !1)), nb = ({ state: e, dispatch: t }) => function(e, t, n) {
	let r = !1, i = e6(e.selection, (t) => {
		let n = oy(e, t.head, -1) || oy(e, t.head, 1) || t.head > 0 && oy(e, t.head - 1, 1) || t.head < e.doc.length && oy(e, t.head + 1, -1);
		if (!n || !n.end) return t;
		r = !0;
		let i = n.start.from == t.head ? n.end.to : n.end.from;
		return j.cursor(i);
	});
	return r ? (t(t6(e, i)), !0) : !1;
}(e, t, !1);
function rb(e, t, n) {
	let r = e6(e.state.selection, (e) => {
		e.undirectional && e.head >= e.anchor != t && (e = j.range(e.head, e.anchor));
		let r = n(e);
		return j.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc);
	});
	return !r.eq(e.state.selection) && (e.dispatch(t6(e.state, r)), !0);
}
function ib(e, t) {
	return rb(e, t, (n) => e.moveByChar(n, t));
}
var ab = (e) => ib(e, !a6(e)), ob = (e) => ib(e, a6(e));
function sb(e, t) {
	return rb(e, t, (n) => e.moveByGroup(n, t));
}
var cb = (e) => sb(e, !a6(e)), lb = (e) => sb(e, a6(e)), ub = (e) => {
	let t = !a6(e);
	return rb(e, t, (n) => f6(e.state, n, t));
}, db = (e) => {
	let t = a6(e);
	return rb(e, t, (n) => f6(e.state, n, t));
};
function fb(e, t) {
	return rb(e, t, (n) => e.moveVertically(n, t));
}
var pb = (e) => fb(e, !1), mb = (e) => fb(e, !0);
function hb(e, t) {
	return rb(e, t, (n) => e.moveVertically(n, t, v6(e).height));
}
var gb = (e) => hb(e, !1), _b = (e) => hb(e, !0), vb = (e) => rb(e, !0, (t) => S6(e, t, !0)), yb = (e) => rb(e, !1, (t) => S6(e, t, !1)), bb = (e) => {
	let t = !a6(e);
	return rb(e, t, (n) => S6(e, n, t));
}, xb = (e) => {
	let t = a6(e);
	return rb(e, t, (n) => S6(e, n, t));
}, Sb = (e) => rb(e, !1, (t) => j.cursor(e.lineBlockAt(t.head).from)), Cb = (e) => rb(e, !0, (t) => j.cursor(e.lineBlockAt(t.head).to)), wb = ({ state: e, dispatch: t }) => (t(t6(e, { anchor: 0 })), !0), Tb = ({ state: e, dispatch: t }) => (t(t6(e, { anchor: e.doc.length })), !0), Eb = ({ state: e, dispatch: t }) => (t(t6(e, {
	anchor: e.selection.main.anchor,
	head: 0
})), !0), e8 = ({ state: e, dispatch: t }) => (t(t6(e, {
	anchor: e.selection.main.anchor,
	head: e.doc.length
})), !0), t8 = ({ state: e, dispatch: t }) => (t(e.update({
	selection: {
		anchor: 0,
		head: e.doc.length
	},
	userEvent: "select"
})), !0), n8 = ({ state: e, dispatch: t }) => {
	let n = x8(e).map(({ from: t, to: n }) => j.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
	return t(e.update({
		selection: j.create(n),
		userEvent: "select"
	})), !0;
}, r8 = ({ state: e, dispatch: t }) => {
	let n = e6(e.selection, (t) => {
		let n = f0(e), r = n.resolveStack(t.from, 1);
		if (t.empty) {
			let e = n.resolveStack(t.from, -1);
			e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
		}
		for (let e = r; e; e = e.next) {
			let { node: n } = e;
			if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return j.undirectionalRange(n.from, n.to);
		}
		return t;
	});
	return !n.eq(e.selection) && (t(t6(e, n)), !0);
};
function i8(e, t) {
	let { state: n } = e, r = n.selection, i = n.selection.ranges.slice();
	for (let r of n.selection.ranges) {
		let a = n.doc.lineAt(r.head);
		if (t ? a.to < e.state.doc.length : a.from > 0) for (let n = r;;) {
			let r = e.moveVertically(n, t);
			if (r.head < a.from || r.head > a.to) {
				i.some((e) => e.head == r.head) || i.push(r);
				break;
			}
			if (r.head == n.head) break;
			n = r;
		}
	}
	return i.length != r.ranges.length && (e.dispatch(t6(n, j.create(i, i.length - 1))), !0);
}
var a8 = (e) => i8(e, !1), o8 = (e) => i8(e, !0), s8 = ({ state: e, dispatch: t }) => {
	let n = e.selection, r = null;
	return n.ranges.length > 1 ? r = j.create([n.main]) : n.main.empty || (r = j.create([j.cursor(n.main.head)])), r ? (t(t6(e, r)), !0) : !1;
};
function c8(e, t) {
	if (e.state.readOnly) return !1;
	let n = "delete.selection", { state: r } = e, i = r.changeByRange((r) => {
		let { from: i, to: a } = r;
		if (i == a) {
			let o = t(r);
			o < i ? (n = "delete.backward", o = l8(e, o, !1)) : o > i && (n = "delete.forward", o = l8(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o);
		} else i = l8(e, i, !1), a = l8(e, a, !0);
		return i == a ? { range: r } : {
			changes: {
				from: i,
				to: a
			},
			range: j.cursor(i, i < r.head ? -1 : 1)
		};
	});
	return !i.changes.empty && (e.dispatch(r.update(i, {
		scrollIntoView: !0,
		userEvent: n,
		effects: n == "delete.selection" ? B.announce.of(r.phrase("Selection deleted")) : void 0
	})), !0);
}
function l8(e, t, n) {
	if (e instanceof B) for (let r of e.state.facet(B.atomicRanges).map((t) => t(e))) r.between(t, t, (e, r) => {
		e < t && r > t && (t = n ? r : e);
	});
	return t;
}
var u8 = (e, t, n) => c8(e, (r) => {
	let i = r.from, { state: a } = e, o = a.doc.lineAt(i), s, c;
	if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
		if (s[s.length - 1] == "	") return i - 1;
		let e = la(s, a.tabSize) % T0(a) || T0(a);
		for (let t = 0; t < e && s[s.length - 1 - t] == " "; t++) i--;
		c = i;
	} else (c = gn(o.text, i - o.from, t, t) + o.from) == i && o.number != (t ? a.doc.lines : 1) ? c += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = gn(o.text, c - o.from, !1, !1) + o.from);
	return c;
}), d8 = (e) => u8(e, !1, !0), f8 = (e) => u8(e, !0, !1), p8 = (e, t) => c8(e, (n) => {
	let r = n.head, { state: i } = e, a = i.doc.lineAt(r), o = i.charCategorizer(r);
	for (let e = null;;) {
		if (r == (t ? a.to : a.from)) {
			r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1);
			break;
		}
		let s = gn(a.text, r - a.from, t) + a.from, c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from), l = o(c);
		if (e != null && l != e) break;
		(c != " " || r != n.head) && (e = l), r = s;
	}
	return r;
}), m8 = (e) => p8(e, !1), h8 = (e) => p8(e, !0), g8 = (e) => c8(e, (t) => {
	let n = e.lineBlockAt(t.head).to;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), _8 = (e) => c8(e, (t) => {
	let n = e.moveToLineBoundary(t, !1).head;
	return t.head > n ? n : Math.max(0, t.head - 1);
}), v8 = (e) => c8(e, (t) => {
	let n = e.moveToLineBoundary(t, !0).head;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), y8 = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((e) => ({
		changes: {
			from: e.from,
			to: e.to,
			insert: A.of(["", ""])
		},
		range: j.cursor(e.from)
	}));
	return t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "input"
	})), !0;
}, b8 = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((t) => {
		if (!t.empty || t.from == 0 || t.from == e.doc.length) return { range: t };
		let n = t.from, r = e.doc.lineAt(n), i = n == r.from ? n - 1 : gn(r.text, n - r.from, !1) + r.from, a = n == r.to ? n + 1 : gn(r.text, n - r.from, !0) + r.from;
		return {
			changes: {
				from: i,
				to: a,
				insert: e.doc.slice(n, a).append(e.doc.slice(i, n))
			},
			range: j.cursor(a)
		};
	});
	return !n.changes.empty && (t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "move.character"
	})), !0);
};
function x8(e) {
	let t = [], n = -1;
	for (let r of e.selection.ranges) {
		let i = e.doc.lineAt(r.from), a = e.doc.lineAt(r.to);
		if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
			let e = t[t.length - 1];
			e.to = a.to, e.ranges.push(r);
		} else t.push({
			from: i.from,
			to: a.to,
			ranges: [r]
		});
		n = a.number + 1;
	}
	return t;
}
function S8(e, t, n) {
	if (e.readOnly) return !1;
	let r = [], i = [];
	for (let t of x8(e)) {
		if (n ? t.to == e.doc.length : t.from == 0) continue;
		let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), o = a.length + 1;
		if (n) {
			r.push({
				from: t.to,
				to: a.to
			}, {
				from: t.from,
				insert: a.text + e.lineBreak
			});
			for (let n of t.ranges) i.push(j.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)));
		} else {
			r.push({
				from: a.from,
				to: t.from
			}, {
				from: t.to,
				insert: e.lineBreak + a.text
			});
			for (let e of t.ranges) i.push(j.range(e.anchor - o, e.head - o));
		}
	}
	return r.length ? (t(e.update({
		changes: r,
		scrollIntoView: !0,
		selection: j.create(i, e.selection.mainIndex),
		userEvent: "move.line"
	})), !0) : !1;
}
var C8 = ({ state: e, dispatch: t }) => S8(e, t, !1), w8 = ({ state: e, dispatch: t }) => S8(e, t, !0);
function T8(e, t, n) {
	if (e.readOnly) return !1;
	let r = [];
	for (let t of x8(e)) n ? r.push({
		from: t.from,
		insert: e.doc.slice(t.from, t.to) + e.lineBreak
	}) : r.push({
		from: t.to,
		insert: e.lineBreak + e.doc.slice(t.from, t.to)
	});
	let i = e.changes(r);
	return t(e.update({
		changes: i,
		selection: e.selection.map(i, n ? 1 : -1),
		scrollIntoView: !0,
		userEvent: "input.copyline"
	})), !0;
}
var E8 = ({ state: e, dispatch: t }) => T8(e, t, !1), ex = ({ state: e, dispatch: t }) => T8(e, t, !0), tx = (e) => {
	if (e.state.readOnly) return !1;
	let { state: t } = e, n = t.changes(x8(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, {
		from: e,
		to: n
	}))), r = e6(t.selection, (t) => {
		let n;
		if (e.lineWrapping) {
			let r = e.lineBlockAt(t.head), i = e.coordsAtPos(t.head, t.assoc || 1);
			i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2);
		}
		return e.moveVertically(t, !0, n);
	}).map(n);
	return e.dispatch({
		changes: n,
		selection: r,
		scrollIntoView: !0,
		userEvent: "delete.line"
	}), !0;
}, nx = /*@__PURE__*/ ix(!1), rx = /*@__PURE__*/ ix(!0);
function ix(e) {
	return ({ state: t, dispatch: n }) => {
		if (t.readOnly) return !1;
		let r = t.changeByRange((n) => {
			let { from: r, to: i } = n, a = t.doc.lineAt(r), o = !e && r == i && function(e, t) {
				if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
					from: t,
					to: t
				};
				let n = f0(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a;
				return r && i && r.to <= t && i.from >= t && (a = r.type.prop(V.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
					from: r.to,
					to: i.from
				} : null;
			}(t, r);
			e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
			let s = new tv(t, {
				simulateBreak: r,
				simulateDoubleBreak: !!o
			}), c = ev(s, r);
			for (c ??= la(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
			o ? {from: r, to: i} = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
			let l = ["", E0(t, c)];
			return o && l.push(E0(t, s.lineIndent(a.from, -1))), {
				changes: {
					from: r,
					to: i,
					insert: A.of(l)
				},
				range: j.cursor(r + 1 + l[1].length)
			};
		});
		return n(t.update(r, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0;
	};
}
function ax(e, t) {
	let n = -1;
	return e.changeByRange((r) => {
		let i = [];
		for (let a = r.from; a <= r.to;) {
			let o = e.doc.lineAt(a);
			o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1;
		}
		let a = e.changes(i);
		return {
			changes: i,
			range: j.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
		};
	});
}
var ox = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = Object.create(null), r = new tv(e, { overrideIndentation: (e) => n[e] ?? -1 }), i = ax(e, (t, i, a) => {
		let o = ev(r, t.from);
		if (o == null) return;
		/\S/.test(t.text) || (o = 0);
		let s = /^\s*/.exec(t.text)[0], c = E0(e, o);
		(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
			from: t.from,
			to: t.from + s.length,
			insert: c
		}));
	});
	return i.changes.empty || t(e.update(i, { userEvent: "indent" })), !0;
}, sx = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(ax(e, (t, n) => {
	n.push({
		from: t.from,
		insert: e.facet(w0)
	});
}), { userEvent: "input.indent" })), !0), cx = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(ax(e, (t, n) => {
	let r = /^\s*/.exec(t.text)[0];
	if (!r) return;
	let i = la(r, e.tabSize), a = 0, o = E0(e, Math.max(0, i - T0(e)));
	for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
	n.push({
		from: t.from + a,
		to: t.from + r.length,
		insert: o.slice(a)
	});
}), { userEvent: "delete.dedent" })), !0), lx = (e) => (e.setTabFocusMode(), !0), ux = [
	{
		key: "Ctrl-b",
		run: o6,
		shift: ab,
		preventDefault: !0
	},
	{
		key: "Ctrl-f",
		run: s6,
		shift: ob
	},
	{
		key: "Ctrl-p",
		run: g6,
		shift: pb
	},
	{
		key: "Ctrl-n",
		run: _6,
		shift: mb
	},
	{
		key: "Ctrl-a",
		run: eb,
		shift: Sb
	},
	{
		key: "Ctrl-e",
		run: tb,
		shift: Cb
	},
	{
		key: "Ctrl-d",
		run: f8
	},
	{
		key: "Ctrl-h",
		run: d8
	},
	{
		key: "Ctrl-k",
		run: g8
	},
	{
		key: "Ctrl-Alt-h",
		run: m8
	},
	{
		key: "Ctrl-o",
		run: y8
	},
	{
		key: "Ctrl-t",
		run: b8
	},
	{
		key: "Ctrl-v",
		run: x6
	}
], dx = /*@__PURE__*/ [
	{
		key: "ArrowLeft",
		run: o6,
		shift: ab,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowLeft",
		mac: "Alt-ArrowLeft",
		run: l6,
		shift: cb,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowLeft",
		run: T6,
		shift: bb,
		preventDefault: !0
	},
	{
		key: "ArrowRight",
		run: s6,
		shift: ob,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowRight",
		mac: "Alt-ArrowRight",
		run: u6,
		shift: lb,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowRight",
		run: E6,
		shift: xb,
		preventDefault: !0
	},
	{
		key: "ArrowUp",
		run: g6,
		shift: pb,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowUp",
		run: wb,
		shift: Eb
	},
	{
		mac: "Ctrl-ArrowUp",
		run: b6,
		shift: gb
	},
	{
		key: "ArrowDown",
		run: _6,
		shift: mb,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowDown",
		run: Tb,
		shift: e8
	},
	{
		mac: "Ctrl-ArrowDown",
		run: x6,
		shift: _b
	},
	{
		key: "PageUp",
		run: b6,
		shift: gb
	},
	{
		key: "PageDown",
		run: x6,
		shift: _b
	},
	{
		key: "Home",
		run: w6,
		shift: yb,
		preventDefault: !0
	},
	{
		key: "Mod-Home",
		run: wb,
		shift: Eb
	},
	{
		key: "End",
		run: C6,
		shift: vb,
		preventDefault: !0
	},
	{
		key: "Mod-End",
		run: Tb,
		shift: e8
	},
	{
		key: "Enter",
		run: nx,
		shift: nx
	},
	{
		key: "Mod-a",
		run: t8
	},
	{
		key: "Backspace",
		run: d8,
		shift: d8,
		preventDefault: !0
	},
	{
		key: "Delete",
		run: f8,
		preventDefault: !0
	},
	{
		key: "Mod-Backspace",
		mac: "Alt-Backspace",
		run: m8,
		preventDefault: !0
	},
	{
		key: "Mod-Delete",
		mac: "Alt-Delete",
		run: h8,
		preventDefault: !0
	},
	{
		mac: "Mod-Backspace",
		run: _8,
		preventDefault: !0
	},
	{
		mac: "Mod-Delete",
		run: v8,
		preventDefault: !0
	}
].concat(/*@__PURE__*/ ux.map((e) => ({
	mac: e.key,
	run: e.run,
	shift: e.shift
}))), fx = /*@__PURE__*/ [
	{
		key: "Alt-ArrowLeft",
		mac: "Ctrl-ArrowLeft",
		run: p6,
		shift: ub
	},
	{
		key: "Alt-ArrowRight",
		mac: "Ctrl-ArrowRight",
		run: m6,
		shift: db
	},
	{
		key: "Alt-ArrowUp",
		run: C8
	},
	{
		key: "Shift-Alt-ArrowUp",
		run: E8
	},
	{
		key: "Alt-ArrowDown",
		run: w8
	},
	{
		key: "Shift-Alt-ArrowDown",
		run: ex
	},
	{
		key: "Mod-Alt-ArrowUp",
		run: a8
	},
	{
		key: "Mod-Alt-ArrowDown",
		run: o8
	},
	{
		key: "Escape",
		run: s8
	},
	{
		key: "Mod-Enter",
		run: rx
	},
	{
		key: "Alt-l",
		mac: "Ctrl-l",
		run: n8
	},
	{
		key: "Mod-i",
		run: r8,
		preventDefault: !0
	},
	{
		key: "Mod-[",
		run: cx
	},
	{
		key: "Mod-]",
		run: sx
	},
	{
		key: "Mod-Alt-\\",
		run: ox
	},
	{
		key: "Shift-Mod-k",
		run: tx
	},
	{
		key: "Shift-Mod-\\",
		run: nb
	},
	{
		key: "Mod-/",
		run: C4
	},
	{
		key: "Alt-A",
		mac: "Ctrl-A",
		run: E4
	},
	{
		key: "Ctrl-m",
		mac: "Shift-Alt-m",
		run: lx
	}
].concat(dx), px = {
	key: "Tab",
	run: sx,
	shift: cx
}, 
// node_modules/@codemirror/lint/dist/index.js
mx = class {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.diagnostic = n;
	}
}, hx = class e {
	constructor(e, t, n) {
		this.diagnostics = e, this.panel = t, this.selected = n;
	}
	static init(t, n, r) {
		let i = r.facet(Ex).markerFilter;
		i && (t = i(t, r));
		let a = t.slice().sort((e, t) => e.from - t.from || e.to - t.to), o = new Ti(), s = [], c = 0, l = r.doc.iter(), u = 0, d = r.doc.length;
		for (let e = 0;;) {
			let t = e == a.length ? null : a[e];
			if (!t && !s.length) break;
			let n, r;
			if (s.length) n = c, r = s.reduce((e, t) => Math.min(e, t.to), t && t.from > n ? t.from : 1e8);
			else {
				if ((n = t.from) > d) break;
				r = t.to, s.push(t), e++;
			}
			for (; e < a.length;) {
				let t = a[e];
				if (t.from == n && (t.to > t.from || t.to == n)) s.push(t), e++, r = Math.min(t.to, r);
				else {
					r = Math.min(t.from, r);
					break;
				}
			}
			r = Math.min(r, d);
			let i = !1;
			if (s.some((e) => e.from == n && (e.to == r || r == d)) && !(i = n == r) && r - n < 10) {
				let e = n - (u + l.value.length);
				e > 0 && (l.next(e), u = n);
				for (let e = n;;) {
					if (e >= r) {
						i = !0;
						break;
					}
					if (!l.lineBreak && u + l.value.length > e) break;
					e = u + l.value.length, u += l.value.length, l.next();
				}
			}
			let f = d5(s);
			if (i) o.add(n, n, I.widget({
				widget: new i5(f),
				diagnostics: s.slice()
			}));
			else {
				let e = s.reduce((e, t) => t.markClass ? e + " " + t.markClass : e, "");
				o.add(n, r, I.mark({
					class: "cm-lintRange cm-lintRange-" + f + e,
					diagnostics: s.slice(),
					inclusiveEnd: s.some((e) => e.to > r)
				}));
			}
			if ((c = r) == d) break;
			for (let e = 0; e < s.length; e++) s[e].to <= c && s.splice(e--, 1);
		}
		let f = o.finish();
		return new e(f, n, gx(f));
	}
};
function gx(e, t = null, n = 0) {
	let r = null;
	return e.between(n, 1e9, (e, n, { spec: i }) => {
		if (!(t && i.diagnostics.indexOf(t) < 0)) {
			if (!r) r = new mx(e, n, t || i.diagnostics[0]);
			else if (i.diagnostics.indexOf(r.diagnostic) < 0) return !1;
			else r = new mx(r.from, n, r.diagnostic);
		}
	}), r;
}
function _x(e, t) {
	let n = t.pos, r = t.end || n, i = e.state.facet(Ex).hideOn(e, n, r);
	if (i != null) return i;
	let a = e.startState.doc.lineAt(t.pos);
	return !!(e.effects.some((e) => e.is(vx)) || e.changes.touchesRange(a.from, Math.max(a.to, r)));
}
var vx = /*@__PURE__*/ N.define(), yx = /*@__PURE__*/ N.define(), bx = /*@__PURE__*/ N.define(), xx = /*@__PURE__*/ fr.define({
	create() {
		return new hx(I.none, null, null);
	},
	update(e, t) {
		if (t.docChanged && e.diagnostics.size) {
			let n = e.diagnostics.map(t.changes), r = null, i = e.panel;
			if (e.selected) {
				let i = t.changes.mapPos(e.selected.from, 1);
				r = gx(n, e.selected.diagnostic, i) || gx(n, null, i);
			}
			!n.size && i && t.state.facet(Ex).autoPanel && (i = null), e = new hx(n, i, r);
		}
		for (let n of t.effects) if (n.is(vx)) {
			let r = t.state.facet(Ex).autoPanel ? n.value.length ? o5.open : null : e.panel;
			e = hx.init(n.value, r, t.state);
		} else n.is(yx) ? e = new hx(e.diagnostics, n.value ? o5.open : null, e.selected) : n.is(bx) && (e = new hx(e.diagnostics, e.panel, n.value));
		return e;
	},
	provide: (e) => [cg.from(e, (e) => e.panel), B.decorations.from(e, (e) => e.diagnostics)]
}), Sx = /*@__PURE__*/ I.mark({ class: "cm-lintRange cm-lintRange-active" });
function Cx(e, t) {
	return wa("ul", { class: "cm-tooltip-lint" }, t.map((t) => r5(e, t, !1)));
}
var wx = (e) => {
	let t = e.state.field(xx, !1);
	return !t || !t.panel ? !1 : (e.dispatch({ effects: yx.of(!1) }), !0);
}, Tx = /*@__PURE__*/ sl.fromClass(class {
	constructor(e) {
		this.view = e, this.timeout = -1, this.set = !0;
		let { delay: t } = e.state.facet(Ex);
		this.lintTime = Date.now() + t, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, t);
	}
	run() {
		clearTimeout(this.timeout);
		let e = Date.now();
		if (e < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - e);
		else {
			this.set = !1;
			let { state: e } = this.view, { sources: t } = e.facet(Ex);
			t.length && function(e, t, n) {
				let r = [], i = -1;
				for (let a of e) a.then((n) => {
					r.push(n), clearTimeout(i), r.length == e.length ? t(r) : i = setTimeout(() => t(r), 200);
				}, n);
			}(t.map((e) => Promise.resolve(e(this.view))), (t) => {
				this.view.state.doc == e.doc && this.view.dispatch(function(e, t) {
					return { effects: function(e, t) {
						return e.field(xx, !1) ? t : t.concat(N.appendConfig.of(x5));
					}(e, [vx.of(t)]) };
				}(this.view.state, t.reduce((e, t) => e.concat(t))));
			}, (e) => {
				rl(this.view.state, e);
			});
		}
	}
	update(e) {
		let t = e.state.facet(Ex);
		(e.docChanged || t != e.startState.facet(Ex) || t.needsRefresh && t.needsRefresh(e)) && (this.lintTime = Date.now() + t.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, t.delay)));
	}
	force() {
		this.set && (this.lintTime = Date.now(), this.run());
	}
	destroy() {
		clearTimeout(this.timeout);
	}
}), Ex = /*@__PURE__*/ M.define({ combine(e) {
	return {
		sources: e.map((e) => e.source).filter((e) => e != null),
		..._i(e.map((e) => e.config), {
			delay: 750,
			markerFilter: null,
			tooltipFilter: null,
			needsRefresh: null,
			hideOn: () => null
		}, {
			delay: Math.max,
			markerFilter: e5,
			tooltipFilter: e5,
			needsRefresh: (e, t) => e ? t ? (n) => e(n) || t(n) : e : t,
			hideOn: (e, t) => e ? t ? (n, r, i) => e(n, r, i) || t(n, r, i) : e : t,
			autoPanel: (e, t) => e || t
		})
	};
} });
function e5(e, t) {
	return e ? t ? (n, r) => t(e(n, r), r) : e : t;
}
function t5(e, t = {}) {
	return [
		Ex.of({
			source: e,
			config: t
		}),
		Tx,
		x5
	];
}
function n5(e) {
	let t = [];
	if (e) e: for (let { name: n } of e) {
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (/[a-zA-Z]/.test(r) && !t.some((e) => e.toLowerCase() == r.toLowerCase())) {
				t.push(r);
				continue e;
			}
		}
		t.push("");
	}
	return t;
}
function r5(e, t, n) {
	let r = n ? n5(t.actions) : [];
	return wa("li", { class: "cm-diagnostic cm-diagnostic-" + t.severity }, wa("span", { class: "cm-diagnosticText" }, t.renderMessage ? t.renderMessage(e) : t.message), t.actions?.map((n, i) => {
		let a = 0, o = (r) => {
			if (r.preventDefault(), a > Date.now() - 100) return;
			let i = gx(e.state.field(xx).diagnostics, t);
			i && n.apply(e, i.from, i.to), a = Date.now();
		}, { name: s } = n, c = r[i] ? s.indexOf(r[i]) : -1, l = c < 0 ? s : [
			s.slice(0, c),
			wa("u", s.slice(c, c + 1)),
			s.slice(c + 1)
		];
		return wa("button", {
			type: "button",
			class: "cm-diagnosticAction" + (n.markClass ? " " + n.markClass : ""),
			onclick: o,
			onmousedown: o,
			"aria-label": ` Action: ${s}${c < 0 ? "" : ` (access key "${r[i]})"`}.`
		}, l);
	}), t.source && wa("div", { class: "cm-diagnosticSource" }, t.source));
}
var i5 = class extends go {
	constructor(e) {
		super(), this.sev = e;
	}
	eq(e) {
		return e.sev == this.sev;
	}
	toDOM() {
		return wa("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
	}
}, a5 = class {
	constructor(e, t) {
		this.diagnostic = t, this.id = "item_" + Math.floor(Math.random() * 0xffffffff).toString(16), this.dom = r5(e, t, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
	}
}, o5 = class e {
	constructor(e) {
		this.view = e, this.items = [];
		let t = (t) => {
			if (!(t.ctrlKey || t.altKey || t.metaKey)) {
				if (t.keyCode == 27) wx(this.view), this.view.focus();
				else if (t.keyCode == 38 || t.keyCode == 33) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
				else if (t.keyCode == 40 || t.keyCode == 34) this.moveSelection((this.selectedIndex + 1) % this.items.length);
				else if (t.keyCode == 36) this.moveSelection(0);
				else if (t.keyCode == 35) this.moveSelection(this.items.length - 1);
				else if (t.keyCode == 13) this.view.focus();
				else if (t.keyCode >= 65 && t.keyCode <= 90 && this.selectedIndex >= 0) {
					let { diagnostic: n } = this.items[this.selectedIndex], r = n5(n.actions);
					for (let i = 0; i < r.length; i++) if (r[i].toUpperCase().charCodeAt(0) == t.keyCode) {
						let t = gx(this.view.state.field(xx).diagnostics, n);
						t && n.actions[i].apply(e, t.from, t.to);
					}
				} else return;
				t.preventDefault();
			}
		}, n = (e) => {
			for (let t = 0; t < this.items.length; t++) this.items[t].dom.contains(e.target) && this.moveSelection(t);
		};
		this.list = wa("ul", {
			tabIndex: 0,
			role: "listbox",
			"aria-label": this.view.state.phrase("Diagnostics"),
			onkeydown: t,
			onclick: n
		}), this.dom = wa("div", { class: "cm-panel-lint" }, this.list, wa("button", {
			type: "button",
			name: "close",
			"aria-label": this.view.state.phrase("close"),
			onclick: () => wx(this.view)
		}, "×")), this.update();
	}
	get selectedIndex() {
		let e = this.view.state.field(xx).selected;
		if (!e) return -1;
		for (let t = 0; t < this.items.length; t++) if (this.items[t].diagnostic == e.diagnostic) return t;
		return -1;
	}
	update() {
		let { diagnostics: e, selected: t } = this.view.state.field(xx), n = 0, r = !1, i = null, a = /* @__PURE__ */ new Set();
		for (e.between(0, this.view.state.doc.length, (e, o, { spec: s }) => {
			for (let e of s.diagnostics) {
				if (a.has(e)) continue;
				a.add(e);
				let o = -1, s;
				for (let t = n; t < this.items.length; t++) if (this.items[t].diagnostic == e) {
					o = t;
					break;
				}
				o < 0 ? (s = new a5(this.view, e), this.items.splice(n, 0, s), r = !0) : (s = this.items[o], o > n && (this.items.splice(n, o - n), r = !0)), t && s.diagnostic == t.diagnostic ? s.dom.hasAttribute("aria-selected") || (s.dom.setAttribute("aria-selected", "true"), i = s) : s.dom.hasAttribute("aria-selected") && s.dom.removeAttribute("aria-selected"), n++;
			}
		}); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0);) r = !0, this.items.pop();
		this.items.length == 0 && (this.items.push(new a5(this.view, {
			from: -1,
			to: -1,
			severity: "info",
			message: this.view.state.phrase("No diagnostics")
		})), r = !0), i ? (this.list.setAttribute("aria-activedescendant", i.id), this.view.requestMeasure({
			key: this,
			read: () => ({
				sel: i.dom.getBoundingClientRect(),
				panel: this.list.getBoundingClientRect()
			}),
			write: ({ sel: e, panel: t }) => {
				let n = t.height / this.list.offsetHeight;
				e.top < t.top ? this.list.scrollTop -= (t.top - e.top) / n : e.bottom > t.bottom && (this.list.scrollTop += (e.bottom - t.bottom) / n);
			}
		})) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), r && this.sync();
	}
	sync() {
		let e = this.list.firstChild;
		function t() {
			let t = e;
			e = t.nextSibling, t.remove();
		}
		for (let n of this.items) if (n.dom.parentNode == this.list) {
			for (; e != n.dom;) t();
			e = n.dom.nextSibling;
		} else this.list.insertBefore(n.dom, e);
		for (; e;) t();
	}
	moveSelection(e) {
		if (this.selectedIndex < 0) return;
		let t = gx(this.view.state.field(xx).diagnostics, this.items[e].diagnostic);
		t && this.view.dispatch({
			selection: {
				anchor: t.from,
				head: t.to
			},
			scrollIntoView: !0,
			effects: bx.of(t)
		});
	}
	static open(t) {
		return new e(t);
	}
};
function s5(e, t = "viewBox=\"0 0 40 40\"") {
	return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`;
}
function c5(e) {
	return s5(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`, "width=\"6\" height=\"3\"");
}
var l5 = /*@__PURE__*/ B.baseTheme({
	".cm-diagnostic": {
		padding: "3px 6px 3px 8px",
		marginLeft: "-1px",
		display: "block",
		whiteSpace: "pre-wrap"
	},
	".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
	".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
	".cm-diagnostic-info": { borderLeft: "5px solid #999" },
	".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
	".cm-diagnosticAction": {
		font: "inherit",
		border: "none",
		padding: "2px 4px",
		backgroundColor: "#444",
		color: "white",
		borderRadius: "3px",
		marginLeft: "8px",
		cursor: "pointer"
	},
	".cm-diagnosticSource": {
		fontSize: "70%",
		opacity: .7
	},
	".cm-lintRange": {
		backgroundPosition: "left bottom",
		backgroundRepeat: "repeat-x",
		paddingBottom: "0.7px"
	},
	".cm-lintRange-error": { backgroundImage: /*@__PURE__*/ c5("#f11") },
	".cm-lintRange-warning": { backgroundImage: /*@__PURE__*/ c5("orange") },
	".cm-lintRange-info": { backgroundImage: /*@__PURE__*/ c5("#999") },
	".cm-lintRange-hint": { backgroundImage: /*@__PURE__*/ c5("#66d") },
	".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
	".cm-tooltip-lint": {
		padding: 0,
		margin: 0
	},
	".cm-lintPoint": {
		position: "relative",
		"&:after": {
			content: "\"\"",
			position: "absolute",
			bottom: 0,
			left: "-2px",
			borderLeft: "3px solid transparent",
			borderRight: "3px solid transparent",
			borderBottom: "4px solid #d11"
		}
	},
	".cm-lintPoint-warning": { "&:after": { borderBottomColor: "orange" } },
	".cm-lintPoint-info": { "&:after": { borderBottomColor: "#999" } },
	".cm-lintPoint-hint": { "&:after": { borderBottomColor: "#66d" } },
	".cm-panel.cm-panel-lint": {
		position: "relative",
		"& ul": {
			maxHeight: "100px",
			overflowY: "auto",
			"& [aria-selected]": {
				backgroundColor: "#ddd",
				"& u": { textDecoration: "underline" }
			},
			"&:focus [aria-selected]": {
				background_fallback: "#bdf",
				backgroundColor: "Highlight",
				color_fallback: "white",
				color: "HighlightText"
			},
			"& u": { textDecoration: "none" },
			padding: 0,
			margin: 0
		},
		"& [name=close]": {
			position: "absolute",
			top: "0",
			right: "2px",
			background: "inherit",
			border: "none",
			font: "inherit",
			padding: 0,
			margin: 0
		}
	},
	"&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
	"&dark .cm-panel.cm-panel-lint ul": { "& [aria-selected]": { backgroundColor: "#2e343e" } }
});
function u5(e) {
	return e == "error" ? 4 : e == "warning" ? 3 : e == "info" ? 2 : 1;
}
function d5(e) {
	let t = "hint", n = 1;
	for (let r of e) {
		let e = u5(r.severity);
		e > n && (n = e, t = r.severity);
	}
	return t;
}
var f5 = class extends lg {
	constructor(e) {
		super(), this.diagnostics = e, this.severity = d5(e);
	}
	toDOM(e) {
		let t = document.createElement("div");
		t.className = "cm-lint-marker cm-lint-marker-" + this.severity;
		let n = this.diagnostics, r = e.state.facet(S5).tooltipFilter;
		return r && (n = r(n, e.state)), n.length && (t.onmouseover = () => function(e, t, n) {
			function r() {
				let r = e.elementAtHeight(t.getBoundingClientRect().top + 5 - e.documentTop);
				e.coordsAtPos(r.from) && e.dispatch({ effects: _5.of({
					pos: r.from,
					above: !1,
					clip: !1,
					create() {
						return {
							dom: Cx(e, n),
							getCoords: () => t.getBoundingClientRect()
						};
					}
				}) }), t.onmouseout = t.onmousemove = null, p5(e, t);
			}
			let { hoverTime: i } = e.state.facet(S5), a = setTimeout(r, i);
			t.onmouseout = () => {
				clearTimeout(a), t.onmouseout = t.onmousemove = null;
			}, t.onmousemove = () => {
				clearTimeout(a), a = setTimeout(r, i);
			};
		}(e, t, n)), t;
	}
};
function p5(e, t) {
	let n = (r) => {
		let i = t.getBoundingClientRect();
		if (!(r.clientX > i.left - 10 && r.clientX < i.right + 10 && r.clientY > i.top - 10 && r.clientY < i.bottom + 10)) {
			for (let e = r.target; e; e = e.parentNode) if (e.nodeType == 1 && e.classList.contains("cm-tooltip-lint")) return;
			window.removeEventListener("mousemove", n), e.state.field(v5) && e.dispatch({ effects: _5.of(null) });
		}
	};
	window.addEventListener("mousemove", n);
}
function m5(e, t) {
	let n = Object.create(null);
	for (let r of t) {
		let t = e.lineAt(r.from);
		(n[t.from] || (n[t.from] = [])).push(r);
	}
	let r = [];
	for (let e in n) r.push(new f5(n[e]).range(+e));
	return P.of(r, !0);
}
var h5 = /*@__PURE__*/ function(e) {
	return [hg(), pg.of({
		...fg,
		...e
	})];
}({
	class: "cm-gutter-lint",
	markers: (e) => e.state.field(g5),
	widgetMarker: (e, t, n) => {
		let r = [];
		return e.state.field(g5).between(n.from, n.to, (e, t, i) => {
			e > n.from && e < n.to && r.push(...i.diagnostics);
		}), r.length ? new f5(r) : null;
	}
}), g5 = /*@__PURE__*/ fr.define({
	create() {
		return P.empty;
	},
	update(e, t) {
		e = e.map(t.changes);
		let n = t.state.facet(S5).markerFilter;
		for (let r of t.effects) if (r.is(vx)) {
			let i = r.value;
			n && (i = n(i || [], t.state)), e = m5(t.state.doc, i.slice(0));
		}
		return e;
	}
}), _5 = /*@__PURE__*/ N.define(), v5 = /*@__PURE__*/ fr.define({
	create() {
		return null;
	},
	update(e, t) {
		return e && t.docChanged && (e = _x(t, e) ? null : {
			...e,
			pos: t.changes.mapPos(e.pos)
		}), t.effects.reduce((e, t) => t.is(_5) ? t.value : e, e);
	},
	provide: (e) => xh.from(e)
}), y5 = /*@__PURE__*/ B.baseTheme({
	".cm-gutter-lint": {
		width: "1.4em",
		"& .cm-gutterElement": { padding: ".2em" }
	},
	".cm-lint-marker": {
		width: "1em",
		height: "1em"
	},
	".cm-lint-marker-info": { content: /*@__PURE__*/ s5("<path fill=\"#aaf\" stroke=\"#77e\" stroke-width=\"6\" stroke-linejoin=\"round\" d=\"M5 5L35 5L35 35L5 35Z\"/>") },
	".cm-lint-marker-warning": { content: /*@__PURE__*/ s5("<path fill=\"#fe8\" stroke=\"#fd7\" stroke-width=\"6\" stroke-linejoin=\"round\" d=\"M20 6L37 35L3 35Z\"/>") },
	".cm-lint-marker-error": { content: /*@__PURE__*/ s5("<circle cx=\"20\" cy=\"20\" r=\"15\" fill=\"#f87\" stroke=\"#f43\" stroke-width=\"6\"/>") }
}), b5 = /*@__PURE__*/ tg(function(e, t, n) {
	let { diagnostics: r } = e.state.field(xx), i, a = -1, o = -1;
	r.between(t - +(n < 0), t + +(n > 0), (e, r, { spec: s }) => {
		if (t >= e && t <= r && (e == r || (t > e || n > 0) && (t < r || n < 0))) return i = s.diagnostics, a = e, o = r, !1;
	});
	let s = e.state.facet(Ex).tooltipFilter;
	return i && s && (i = s(i, e.state)), i ? {
		pos: a,
		end: o,
		above: !0,
		create() {
			return { dom: Cx(e, i) };
		}
	} : null;
}, { hideOn: _x }), x5 = [
	xx,
	/*@__PURE__*/ B.decorations.compute([xx], (e) => {
		let { selected: t, panel: n } = e.field(xx);
		return !t || !n || t.from == t.to ? I.none : I.set([Sx.range(t.from, t.to)]);
	}),
	b5,
	l5
], S5 = /*@__PURE__*/ M.define({ combine(e) {
	return _i(e, {
		hoverTime: 300,
		markerFilter: null,
		tooltipFilter: null
	});
} });
function C5(e = {}) {
	return [
		S5.of(e),
		g5,
		h5,
		y5,
		v5
	];
}
// node_modules/codemirror-json-schema/dist/utils/debug.js
var w5 = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(e, n) {
		typeof r == "function" && r.amd ? r(n) : typeof t == "object" && t.exports ? t.exports = n() : e.log = n();
	})(n, function() {
		var e = function() {}, t = "undefined", n = typeof window !== t && typeof window.navigator !== t && /Trident\/|MSIE /.test(window.navigator.userAgent), r = [
			"trace",
			"debug",
			"info",
			"warn",
			"error"
		], i = {}, a = null;
		function o(e, t) {
			var n = e[t];
			if (typeof n.bind == "function") return n.bind(e);
			try {
				return Function.prototype.bind.call(n, e);
			} catch {
				return function() {
					return Function.prototype.apply.apply(n, [e, arguments]);
				};
			}
		}
		function s() {
			console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
		}
		function c() {
			for (var n = this.getLevel(), i = 0; i < r.length; i++) {
				var a = r[i];
				this[a] = i < n ? e : this.methodFactory(a, n, this.name);
			}
			if (this.log = this.debug, typeof console === t && n < this.levels.SILENT) return "No console available for logging";
		}
		function l(e) {
			return function() {
				typeof console !== t && (c.call(this), this[e].apply(this, arguments));
			};
		}
		function u(r, i, a) {
			return function(r) {
				return r === "debug" && (r = "log"), typeof console === t ? !1 : r === "trace" && n ? s : console[r] === void 0 ? console.log === void 0 ? e : o(console, "log") : o(console, r);
			}(r) || l.apply(this, arguments);
		}
		function d(e, n) {
			var o = this, s, l, d, f = "loglevel";
			function p() {
				var e;
				if (typeof window !== t && f) {
					try {
						e = window.localStorage[f];
					} catch {}
					if (typeof e === t) try {
						var n = window.document.cookie, r = encodeURIComponent(f), i = n.indexOf(r + "=");
						i !== -1 && (e = /^([^;]+)/.exec(n.slice(i + r.length + 1))[1]);
					} catch {}
					return o.levels[e] === void 0 && (e = void 0), e;
				}
			}
			function m(e) {
				var t = e;
				if (typeof t == "string" && o.levels[t.toUpperCase()] !== void 0 && (t = o.levels[t.toUpperCase()]), typeof t == "number" && t >= 0 && t <= o.levels.SILENT) return t;
				throw TypeError("log.setLevel() called with invalid level: " + e);
			}
			typeof e == "string" ? f += ":" + e : typeof e == "symbol" && (f = void 0), o.name = e, o.levels = {
				TRACE: 0,
				DEBUG: 1,
				INFO: 2,
				WARN: 3,
				ERROR: 4,
				SILENT: 5
			}, o.methodFactory = n || u, o.getLevel = function() {
				return d ?? l ?? s;
			}, o.setLevel = function(e, n) {
				return d = m(e), n !== !1 && function(e) {
					var n = (r[e] || "silent").toUpperCase();
					if (typeof window !== t && f) {
						try {
							window.localStorage[f] = n;
							return;
						} catch {}
						try {
							window.document.cookie = encodeURIComponent(f) + "=" + n + ";";
						} catch {}
					}
				}(d), c.call(o);
			}, o.setDefaultLevel = function(e) {
				l = m(e), p() || o.setLevel(e, !1);
			}, o.resetLevel = function() {
				d = null, function() {
					if (typeof window !== t && f) {
						try {
							window.localStorage.removeItem(f);
						} catch {}
						try {
							window.document.cookie = encodeURIComponent(f) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
						} catch {}
					}
				}(), c.call(o);
			}, o.enableAll = function(e) {
				o.setLevel(o.levels.TRACE, e);
			}, o.disableAll = function(e) {
				o.setLevel(o.levels.SILENT, e);
			}, o.rebuild = function() {
				if (a !== o && (s = m(a.getLevel())), c.call(o), a === o) for (var e in i) i[e].rebuild();
			}, s = m(a ? a.getLevel() : "WARN");
			var h = p();
			h != null && (d = m(h)), c.call(o);
		}
		a = new d(), a.getLogger = function(e) {
			if (typeof e != "symbol" && typeof e != "string" || e === "") throw TypeError("You must supply a name when creating a logger.");
			var t = i[e];
			return t ||= i[e] = new d(e, a.methodFactory);
		};
		var f = typeof window === t ? void 0 : window.log;
		return a.noConflict = function() {
			return typeof window !== t && window.log === a && (window.log = f), a;
		}, a.getLoggers = function() {
			return i;
		}, a.default = a, a;
	});
})))(), 1);
w5.default.setLevel("silent");
var T5 = w5.default, 
// node_modules/codemirror-json-schema/dist/constants.js
W = {
	STRING: "String",
	NUMBER: "Number",
	TRUE: "True",
	FALSE: "False",
	NULL: "Null",
	OBJECT: "Object",
	ARRAY: "Array",
	PROPERTY: "Property",
	PROPERTY_NAME: "PropertyName",
	PROPERTY_COLON: "PropertyColon",
	ITEM: "Item",
	JSON_TEXT: "JsonText",
	INVALID: "⚠"
}, E5 = {
	Pair: W.PROPERTY,
	Key: W.PROPERTY_NAME,
	BlockSequence: W.ARRAY,
	BlockMapping: W.OBJECT,
	FlowSequence: W.ARRAY,
	FlowMapping: W.OBJECT,
	QuotedLiteral: W.STRING,
	Literal: W.STRING,
	Stream: W.JSON_TEXT,
	Document: W.OBJECT
}, e7 = { File: W.JSON_TEXT }, t7 = [
	W.STRING,
	W.NUMBER,
	W.TRUE,
	W.FALSE,
	W.NULL
], n7 = [
	W.OBJECT,
	W.ARRAY,
	W.ITEM
], G = {
	JSON5: "json5",
	JSON: "json4",
	YAML: "yaml"
}, 
// node_modules/codemirror-json-schema/dist/utils/json-pointers.js
r7 = (e, t) => {
	switch (t) {
		case G.YAML: return E5[e] ?? e;
		case G.JSON5: return e7[e] ?? e;
		default: return e;
	}
};
function i7(e, t, n) {
	let r = [];
	for (let i = t; i?.parent; i = i.parent) switch (r7(i.parent.name, n)) {
		case W.PROPERTY: {
			let t = g7(i.parent, W.PROPERTY_NAME, n);
			if (t) {
				let n = u7(e, t).replace(/[/~]/g, (e) => e === "~" ? "~0" : "~1");
				r.unshift(n);
			}
			break;
		}
		case W.ARRAY: if (p7(i, n)) {
			let e = v7(i.parent, i, n);
			r.unshift(`${e}`);
		}
	}
	return r.length === 0 ? "" : "/" + r.join("/");
}
var a7 = (e, t, n = -1, r) => i7(e.doc, f0(e).resolve(t, n), r), o7 = (e, t) => {
	let n = f0(e), r = /* @__PURE__ */ new Map();
	return n.iterate({ enter: (n) => {
		if ([W.PROPERTY_NAME, W.OBJECT].includes(r7(n.name, t))) {
			let i = i7(e.doc, n.node, t), { from: a, to: o } = n.node;
			if (!n.node?.nextSibling?.node) return r.set(i, {
				keyFrom: a,
				keyTo: o
			}), !0;
			let s = t === G.JSON ? n.node?.nextSibling?.node : n.node?.nextSibling?.node?.nextSibling?.node;
			if (!s) return r.set(i, {
				keyFrom: a,
				keyTo: o
			}), !0;
			let { from: c, to: l } = s;
			return r.set(i, {
				keyFrom: a,
				keyTo: o,
				valueFrom: c,
				valueTo: l
			}), !0;
		}
	} }), r;
}, 
// node_modules/codemirror-json-schema/dist/utils/node.js
s7 = (e, t, n = -1) => f0(e).resolveInner(t, n), c7 = (e) => e.replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1"), l7 = (e) => e.replace(/^"(.*)"$/, "'$1'"), u7 = (e, t, n = !0, r = !0) => {
	let i = t ? e.sliceString(t.from, t.to) : "";
	return n ? r ? c7(i) : i.replace(/(^["'])|(["']$)/g, "") : i;
}, d7 = (e, t) => r7(e.name, t) === W.INVALID && (r7(e.prevSibling?.name ?? "", t) === W.PROPERTY_NAME || r7(e.prevSibling?.name ?? "", t) === W.PROPERTY_COLON), f7 = (e, t) => t7.includes(r7(e.name, t)) || d7(e, t), p7 = (e, t) => [...t7, ...n7].includes(r7(e.name, t)) || d7(e, t), m7 = (e, t) => r7(e.name, t) === W.PROPERTY_NAME || r7(e.name, t) === W.INVALID && (r7(e.prevSibling?.name ?? "", t) === W.PROPERTY || r7(e.prevSibling?.name ?? "", t) === "{") || t === G.YAML && r7(e.parent?.name ?? "", t) === W.OBJECT, h7 = (e) => {
	let t = [], n = e.firstChild;
	for (; n;) n && t.push(n), n = n?.nextSibling;
	return t;
}, g7 = (e, t, n) => h7(e).find((e) => r7(e.name, n) === t) ?? null, _7 = (e, t) => h7(e).find((e) => f7(e, t)), v7 = (e, t, n) => ((e, t) => h7(e).filter((e) => t7.includes(r7(e.name, t)) || n7.includes(r7(e.name, t))))(e, n).findIndex((e) => e.from === t.from && e.to === t.to), y7 = (e, t, n, r = 1e400) => {
	let i = e;
	for (; i && r > 0;) {
		if (r7(i.name, n) === t) return i;
		i = i.parent, r--;
	}
	return null;
}, 
// node_modules/codemirror-json-schema/dist/features/state.js
b7 = N.define(), x7 = fr.define({
	create() {},
	update(e, t) {
		for (let e of t.effects) if (e.is(b7)) return e.value;
		return e;
	}
}), S7 = (e) => e.field(x7), C7 = (e) => [x7.init(() => e)], 
// node_modules/json-schema-library/dist/module/lib/config/strings.js
w7 = {
	AdditionalItemsError: "Array at `{{pointer}}` may not have an additional item `{{key}}`",
	AdditionalPropertiesError: "Additional property `{{property}}` on `{{pointer}}` does not match schema `{{schema}}`",
	AllOfError: "Value `{{value}}` at `{{pointer}}` does not match schema of `{{allOf}}`",
	AnyOfError: "Value `{{value}}` at `{{pointer}}` does not match any schema of `{{anyOf}}`",
	ConstError: "Expected value at `{{pointer}}` to be `{{expected}}`, but value given is `{{value}}`",
	containsAnyError: "The array at `{{pointer}}` must contain at least one item",
	ContainsArrayError: "The property at `{{pointer}}` must not be an array",
	ContainsError: "The array at `{{pointer}}` must contain an element that matches `{{schema}}`",
	EnumError: "Expected given value `{{value}}` in `{{pointer}}` to be one of `{{values}}`",
	ForbiddenPropertyError: "Property name `{{property}}` at `{{pointer}}` is not allowed",
	FormatDateError: "Value `{{value}}` at `{{pointer}}` is not a valid date",
	FormatDateTimeError: "Value `{{value}}` at `{{pointer}}` is not a valid date-time",
	FormatEmailError: "Value `{{value}}` at `{{pointer}}` is not a valid email",
	FormatHostnameError: "Value `{{value}}` at `{{pointer}}` is not a valid hostname",
	FormatIPV4Error: "Value `{{value}}` at `{{pointer}}` is not a valid IPv4 address",
	FormatIPV4LeadingZeroError: "IPv4 addresses starting with zero are invalid, since they are interpreted as octals",
	FormatIPV6Error: "Value `{{value}}` at `{{pointer}}` is not a valid IPv6 address",
	FormatIPV6LeadingZeroError: "IPv6 addresses starting with zero are invalid, since they are interpreted as octals",
	FormatJsonPointerError: "Value `{{value}}` at `{{pointer}}` is not a valid json-pointer",
	FormatRegExError: "Value `{{value}}` at `{{pointer}}` is not a valid regular expression",
	FormatTimeError: "Value `{{value}}` at `{{pointer}}` is not a valid time",
	FormatURIError: "Value `{{value}}` at `{{pointer}}` is not a valid uri",
	FormatURIReferenceError: "Value `{{value}}` at `{{pointer}}` is not a valid uri-reference",
	FormatURITemplateError: "Value `{{value}}` at `{{pointer}}` is not a valid uri-template",
	FormatURLError: "Value `{{value}}` at `{{pointer}}` is not a valid url",
	InvalidDataError: "No value may be specified in `{{pointer}}`",
	InvalidPropertyNameError: "Invalid property name `{{property}}` at `{{pointer}}`",
	MaximumError: "Value in `{{pointer}}` is `{{length}}`, but should be `{{maximum}}` at maximum",
	MaxItemsError: "Too many items in `{{pointer}}`, should be `{{maximum}}` at most, but got `{{length}}`",
	MaxLengthError: "Value `{{pointer}}` should have a maximum length of `{{maxLength}}`, but got `{{length}}`.",
	MaxPropertiesError: "Too many properties in `{{pointer}}`, should be `{{maximum}}` at most, but got `{{length}}`",
	MinimumError: "Value in `{{pointer}}` is `{{length}}`, but should be `{{minimum}}` at minimum",
	MinItemsError: "Too few items in `{{pointer}}`, should be at least `{{minItems}}`, but got `{{length}}`",
	MinItemsOneError: "At least one item is required in `{{pointer}}`",
	MinLengthError: "Value `{{pointer}}` should have a minimum length of `{{minLength}}`, but got `{{length}}`.",
	MinLengthOneError: "A value is required in `{{pointer}}`",
	MinPropertiesError: "Too few properties in `{{pointer}}`, should be at least `{{minimum}}`, but got `{{length}}`",
	MissingDependencyError: "The required propery '{{missingProperty}}' in `{{pointer}}` is missing",
	MissingOneOfPropertyError: "Value at `{{pointer}}` property: `{{property}}`",
	MultipleOfError: "Expected `{{value}}` in `{{pointer}}` to be multiple of `{{multipleOf}}`",
	MultipleOneOfError: "Value `{{value}}` should not match multiple schemas in oneOf `{{matches}}`",
	NoAdditionalPropertiesError: "Additional property `{{property}}` in `{{pointer}}` is not allowed",
	NotError: "Value `{{value}}` at pointer should not match schema `{{not}}`",
	OneOfError: "Value `{{value}}` in `{{pointer}}` does not match any given oneof schema",
	OneOfPropertyError: "Failed finding a matching oneOfProperty schema in `{{pointer}}` where `{{property}}` matches `{{value}}`",
	PatternError: "Value in `{{pointer}}` should match `{{description}}`, but received `{{received}}`",
	PatternPropertiesError: "Property `{{key}}` does not match any patterns in `{{pointer}}`. Valid patterns are: {{patterns}}",
	RequiredPropertyError: "The required property `{{key}}` is missing at `{{pointer}}`",
	SchemaWarning: "Failed retrieving a schema from '{{pointer}}' to key '{{key}}'",
	TypeError: "Expected `{{value}}` ({{received}}) in `{{pointer}}` to be of type `{{expected}}`",
	UndefinedValueError: "Value must not be undefined in `{{pointer}}`",
	UniqueItemsError: "Items in array must be unique. Value `{{value}}` in `{{pointer}}` is a duplicate of {{duplicatePointer}}.",
	UnknownPropertyError: "Could not find a valid schema for property `{{pointer}}` within object",
	ValueNotEmptyError: "A value for `{{property}}` is required at `{{pointer}}`"
}, 
// node_modules/json-schema-library/dist/module/lib/getTypeOf.js
T7 = Object.prototype.toString;
function K(e) {
	let t = T7.call(e).match(/\s([^\]]+)\]/).pop().toLowerCase();
	return t === "file" ? "object" : t;
}
function E7(e, t = {}) {
	return e.replace(/\{\{\w+\}\}/g, (e) => {
		let n = t[e.replace(/[{}]/g, "")], r = K(n);
		return r === "object" || r === "array" ? JSON.stringify(n) : n;
	});
}
// node_modules/json-schema-library/dist/module/lib/utils/__.js
function e9(e, t, n = e) {
	return E7(w7[e] ?? n, t);
}
function t9(e, t) {
	return {
		type: "error",
		name: e,
		code: e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
		message: e9(e, t),
		data: t
	};
}
function q(e) {
	return t9.bind(null, e);
}
// node_modules/json-schema-library/dist/module/lib/utils/flattenArray.js
function n9(e, t = []) {
	for (let n = 0; n < e.length; n += 1) {
		let r = e[n];
		Array.isArray(r) ? n9(r, t) : t.push(r);
	}
	return t;
}
// node_modules/json-schema-library/dist/module/lib/config/settings.js
var r9 = {
	DECLARATOR_ONEOF: "oneOfProperty",
	GET_TEMPLATE_RECURSION_LIMIT: 1,
	propertyBlacklist: ["_id"],
	templateDefaultOptions: {
		addOptionalProps: !1,
		removeInvalidData: !1,
		extendDefaults: !0
	}
};
// node_modules/json-schema-library/dist/module/lib/schema/createOneOfSchemaResult.js
function i9(e, t, n) {
	let r = { ...t };
	return Object.defineProperty(r, "getOneOfOrigin", {
		enumerable: !1,
		value: () => ({
			index: n,
			schema: e
		})
	}), r;
}
// node_modules/json-schema-library/dist/module/lib/types.js
function a9(e) {
	return e?.type === "error";
}
function o9(e) {
	return a9(e) || e instanceof Promise;
}
// node_modules/json-schema-library/dist/module/lib/features/oneOf.js
var { DECLARATOR_ONEOF: s9 } = r9;
function c9(e, t, n = e.rootSchema, r = "#") {
	if (t != null && n[s9]) {
		let i = [], a = n[s9], o = t[n[s9]];
		if (o === void 0) return e.errors.missingOneOfPropertyError({
			property: a,
			pointer: r,
			schema: n,
			value: t
		});
		for (let s = 0; s < n.oneOf.length; s += 1) {
			let c = e.resolveRef(n.oneOf[s]), l = e.step(a, c, t, r);
			if (a9(l)) return l;
			let u = n9(e.validate(o, l, r));
			if (u = u.filter(o9), u.length > 0) i.push(...u);
			else return i9(n, c, s);
		}
		return e.errors.oneOfPropertyError({
			property: a,
			value: o,
			pointer: r,
			schema: n,
			errors: i
		});
	}
	let i = [], a = [];
	for (let o = 0; o < n.oneOf.length; o += 1) {
		let s = e.resolveRef(n.oneOf[o]), c = n9(e.validate(t, s, r));
		c = c.filter(o9), c.length > 0 ? a.push(...c) : i.push({
			index: o,
			schema: s
		});
	}
	return i.length === 1 ? i9(n, i[0].schema, i[0].index) : i.length > 1 ? e.errors.multipleOneOfError({
		value: t,
		pointer: r,
		schema: n,
		matches: i
	}) : e.errors.oneOfError({
		value: JSON.stringify(t),
		pointer: r,
		schema: n,
		oneOf: n.oneOf,
		errors: a
	});
}
function l9(e, t, n, r) {
	if (n == null || t.properties == null) return -1;
	let i = 0, a = Object.keys(t.properties);
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		n[s] != null && e.isValid(n[s], t.properties[s], r) && (i += 1);
	}
	return i;
}
function u9(e, t, n = e.rootSchema, r = "#") {
	if (t != null && n[s9]) {
		let i = [], a = n[s9], o = t[n[s9]];
		if (o === void 0) return e.errors.missingOneOfPropertyError({
			property: a,
			pointer: r,
			schema: n,
			value: t
		});
		for (let s = 0; s < n.oneOf.length; s += 1) {
			let c = e.resolveRef(n.oneOf[s]), l = e.step(a, c, t, r);
			if (a9(l)) return l;
			let u = n9(e.validate(o, l, r));
			if (u = u.filter(o9), u.length > 0) i.push(...u);
			else return i9(n, c, s);
		}
		return e.errors.oneOfPropertyError({
			property: a,
			value: o,
			pointer: r,
			schema: n,
			errors: i
		});
	}
	let i = [];
	for (let a = 0; a < n.oneOf.length; a += 1) {
		let o = e.resolveRef(n.oneOf[a]);
		e.isValid(t, o, r) && i.push({
			schema: o,
			index: a
		});
	}
	if (i.length === 1) return i9(n, i[0].schema, i[0].index);
	if (K(t) === "object") {
		let i, a = -1, o = 0;
		for (let r = 0; r < n.oneOf.length; r += 1) {
			let s = l9(e, e.resolveRef(n.oneOf[r]), t);
			o < s && (o = s, i = n.oneOf[r], a = r);
		}
		return i === void 0 ? e.errors.oneOfError({
			value: JSON.stringify(t),
			pointer: r,
			schema: n,
			oneOf: n.oneOf
		}) : i9(n, i, a);
	}
	return i.length > 1 ? e.errors.multipleOneOfError({
		matches: i,
		pointer: r,
		schema: n,
		value: t
	}) : e.errors.oneOfError({
		value: JSON.stringify(t),
		pointer: r,
		schema: n,
		oneOf: n.oneOf
	});
}
var d9 = (e, t, n, r) => {
	if (Array.isArray(t.oneOf)) {
		let i = e.resolveOneOf(n, t, r);
		if (a9(i)) return i;
	}
}, 
// node_modules/json-schema-library/dist/module/lib/utils/merge.js
f9 = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t) => {
	var n = function(e) {
		return !!e && typeof e == "object" && !function(e) {
			var t = Object.prototype.toString.call(e);
			return t === "[object RegExp]" || t === "[object Date]" || e.$$typeof === r;
		}(e);
	}, r = typeof Symbol == "function" && Symbol.for ? Symbol.for("react.element") : 60103;
	function i(e, t) {
		return t.clone !== !1 && t.isMergeableObject(e) ? c(function(e) {
			return Array.isArray(e) ? [] : {};
		}(e), e, t) : e;
	}
	function a(e, t, n) {
		return e.concat(t).map(function(e) {
			return i(e, n);
		});
	}
	function o(e) {
		return Object.keys(e).concat(function(e) {
			return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(e).filter(function(t) {
				return Object.propertyIsEnumerable.call(e, t);
			}) : [];
		}(e));
	}
	function s(e, t) {
		try {
			return t in e;
		} catch {
			return !1;
		}
	}
	function c(e, t, r) {
		r ||= {}, r.arrayMerge = r.arrayMerge || a, r.isMergeableObject = r.isMergeableObject || n, r.cloneUnlessOtherwiseSpecified = i;
		var l = Array.isArray(t);
		return l === Array.isArray(e) ? l ? r.arrayMerge(e, t, r) : function(e, t, n) {
			var r = {};
			return n.isMergeableObject(e) && o(e).forEach(function(t) {
				r[t] = i(e[t], n);
			}), o(t).forEach(function(a) {
				(function(e, t) {
					return s(e, t) && !(Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t));
				})(e, a) || (r[a] = s(e, a) && n.isMergeableObject(t[a]) ? function(e, t) {
					if (!t.customMerge) return c;
					var n = t.customMerge(e);
					return typeof n == "function" ? n : c;
				}(a, n)(e[a], t[a], n) : i(t[a], n));
			}), r;
		}(e, t, r) : i(t, r);
	}
	c.all = function(e, t) {
		if (!Array.isArray(e)) throw Error("first argument should be an array");
		return e.reduce(function(e, n) {
			return c(e, n, t);
		}, {});
	}, t.exports = c;
})))()), p9 = (e, t) => t, m9 = (e, t) => (0, f9.default)(e, t, { arrayMerge: p9 }), h9 = (e, t) => {
	let n = e.concat(t);
	return n.filter((e, t) => n.indexOf(e) === t);
}, g9 = (e, t) => (0, f9.default)(e, t, { arrayMerge: h9 });
// node_modules/json-schema-library/dist/module/lib/mergeSchema.js
function _9(e, t) {
	if (K(e) !== K(t)) return e;
	let n = g9(e, t);
	return e.getOneOfOrigin ? Object.defineProperty(n, "getOneOfOrigin", {
		enumerable: !1,
		value: e.getOneOfOrigin
	}) : t.getOneOfOrigin && Object.defineProperty(n, "getOneOfOrigin", {
		enumerable: !1,
		value: t.getOneOfOrigin
	}), n;
}
// node_modules/json-schema-library/dist/module/lib/utils/omit.js
function v9(e, ...t) {
	let n = {};
	return Object.keys(e).forEach((r) => {
		t.includes(r) || (n[r] = e[r]);
	}), e.getOneOfOrigin && Object.defineProperty(n, "getOneOfOrigin", {
		enumerable: !1,
		value: e.getOneOfOrigin
	}), n;
}
// node_modules/fast-copy/dist/esm/index.mjs
var y9 = function(e, t) {
	return y9 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
		e.__proto__ = t;
	} || function(e, t) {
		for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
	}, y9(e, t);
}, b9 = Object.create, x9 = Function.prototype.toString, S9 = Object.prototype.toString, C9 = Object.setPrototypeOf, w9 = function(e) {
	(function(e, t) {
		if (typeof t != "function" && t !== null) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
		function n() {
			this.constructor = e;
		}
		y9(e, t), e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
	})(t, e);
	function t(n) {
		var r = e.call(this, "Maximum copy depth of " + String(n) + " exceeded; the value copied is nested too deeply.") || this;
		return C9 && C9(r, t.prototype), r.maxDepth = n, r.name = "MaxDepthExceededError", r;
	}
	return t;
}(RangeError), T9 = function() {
	function e() {
		this._keys = [], this._values = [];
	}
	return e.prototype.has = function(e) {
		return !!~this._keys.indexOf(e);
	}, e.prototype.get = function(e) {
		return this._values[this._keys.indexOf(e)];
	}, e.prototype.set = function(e, t) {
		this._keys.push(e), this._values.push(t);
	}, e;
}(), E9 = typeof WeakMap < "u" ? function() {
	return /* @__PURE__ */ new WeakMap();
} : function() {
	return new T9();
};
function eS(e) {
	if (!e) return b9(null);
	var t = e.constructor;
	if (t === Object) return e === Object.prototype ? {} : b9(e);
	if (t && ~x9.call(t).indexOf("[native code]")) try {
		return new t();
	} catch {}
	return b9(e);
}
var tS = /test/g.flags === "g" ? function(e) {
	return e.flags;
} : function(e) {
	var t = "";
	return e.global && (t += "g"), e.ignoreCase && (t += "i"), e.multiline && (t += "m"), e.unicode && (t += "u"), e.sticky && (t += "y"), t;
};
function nS(e) {
	var t = S9.call(e);
	return t.substring(8, t.length - 1);
}
var rS = typeof Symbol < "u" ? function(e) {
	return e[Symbol.toStringTag] || nS(e);
} : nS, iS = Object.defineProperty, aS = Object.getOwnPropertyDescriptor, oS = Object.getOwnPropertyNames, sS = Object.getOwnPropertySymbols, cS = Object.prototype, lS = cS.hasOwnProperty, uS = cS.propertyIsEnumerable, dS = typeof sS == "function", fS = dS ? function(e) {
	return oS(e).concat(sS(e));
} : oS;
function pS(e, t, n) {
	for (var r = fS(e), i = 0, a = r.length, o = void 0, s = void 0; i < a; ++i) if ((o = r[i]) !== "callee" && o !== "caller") {
		if (!(s = aS(e, o))) t[o] = n.copier(e[o], n);
		else {
			!s.get && !s.set && (s.value = n.copier(s.value, n));
			try {
				iS(t, o, s);
			} catch {
				t[o] = s.value;
			}
		}
	}
	return t;
}
function mS(e, t) {
	return e.slice(0);
}
function hS(e, t) {
	var n = new t.Constructor();
	return t.cache.set(e, n), e.forEach(function(e, r) {
		n.set(r, t.copier(e, t));
	}), n;
}
var gS = dS ? function(e, t) {
	var n = eS(t.prototype);
	for (var r in t.cache.set(e, n), e) lS.call(e, r) && (n[r] = t.copier(e[r], t));
	for (var i = sS(e), a = 0, o = i.length, s = void 0; a < o; ++a) s = i[a], uS.call(e, s) && (n[s] = t.copier(e[s], t));
	return n;
} : function(e, t) {
	var n = eS(t.prototype);
	for (var r in t.cache.set(e, n), e) lS.call(e, r) && (n[r] = t.copier(e[r], t));
	return n;
};
function _S(e, t) {
	return new t.Constructor(e.valueOf());
}
function vS(e, t) {
	return e;
}
function yS(e, t) {
	var n = new t.Constructor();
	return t.cache.set(e, n), e.forEach(function(e) {
		n.add(t.copier(e, t));
	}), n;
}
var bS = Array.isArray, xS = Object.assign, SS = Object.getPrototypeOf || (function(e) {
	return e.__proto__;
}), CS = {
	array: function(e, t) {
		var n = new t.Constructor();
		t.cache.set(e, n);
		for (var r = 0, i = e.length; r < i; ++r) n[r] = t.copier(e[r], t);
		return n;
	},
	arrayBuffer: mS,
	blob: function(e, t) {
		return e.slice(0, e.size, e.type);
	},
	dataView: function(e, t) {
		return new t.Constructor(mS(e.buffer));
	},
	date: function(e, t) {
		return new t.Constructor(e.getTime());
	},
	error: vS,
	map: hS,
	object: gS,
	regExp: function(e, t) {
		var n = new t.Constructor(e.source, tS(e));
		return n.lastIndex = e.lastIndex, n;
	},
	set: yS,
	maxDepth: 1e3
};
function wS(e) {
	var t = xS({}, CS, e), n = {
		Arguments: t.object,
		Array: t.array,
		ArrayBuffer: t.arrayBuffer,
		Blob: t.blob,
		Boolean: _S,
		DataView: t.dataView,
		Date: t.date,
		Error: t.error,
		Float32Array: t.arrayBuffer,
		Float64Array: t.arrayBuffer,
		Int8Array: t.arrayBuffer,
		Int16Array: t.arrayBuffer,
		Int32Array: t.arrayBuffer,
		Map: t.map,
		Number: _S,
		Object: t.object,
		Promise: vS,
		RegExp: t.regExp,
		Set: t.set,
		String: _S,
		WeakMap: vS,
		WeakSet: vS,
		Uint8Array: t.arrayBuffer,
		Uint8ClampedArray: t.arrayBuffer,
		Uint16Array: t.arrayBuffer,
		Uint32Array: t.arrayBuffer,
		Uint64Array: t.arrayBuffer
	};
	if (!n.Object || !n.Array) throw Error("An object and array copier must be provided.");
	var r = n.Array, i = n.Object, a = t.maxDepth;
	function o(e, t) {
		if (t.prototype = t.Constructor = void 0, !e || typeof e != "object") return e;
		if (t.cache.has(e)) return t.cache.get(e);
		if (++t.depth > a) throw new w9(a);
		t.prototype = SS(e), t.Constructor = t.prototype && t.prototype.constructor;
		var o;
		if (!t.Constructor || t.Constructor === Object) o = i(e, t);
		else if (bS(e)) o = r(e, t);
		else {
			var s = n[rS(e)];
			o = s ? s(e, t) : typeof e.then == "function" ? e : i(e, t);
		}
		return --t.depth, o;
	}
	return function(e) {
		return o(e, {
			Constructor: void 0,
			cache: E9(),
			copier: o,
			depth: 0,
			prototype: void 0
		});
	};
}
wS(xS({}, xS({}, CS, {
	array: function(e, t) {
		var n = new t.Constructor();
		return t.cache.set(e, n), pS(e, n, t);
	},
	map: function(e, t) {
		return pS(e, hS(e, t), t);
	},
	object: function(e, t) {
		var n = eS(t.prototype);
		return t.cache.set(e, n), pS(e, n, t);
	},
	set: function(e, t) {
		return pS(e, yS(e, t), t);
	}
}), {}));
// node_modules/json-schema-library/dist/module/lib/utils/copy.js
var TS = wS({});
// node_modules/json-schema-library/dist/module/lib/features/if.js
function ES(e, t, n) {
	if (t.if != null) {
		if (t.if === !1) return t.else;
		if (t.if && (t.then || t.else)) {
			let r = e.validate(n, e.resolveRef(t.if));
			if (r.length === 0 && t.then) return e.resolveRef(t.then);
			if (r.length !== 0 && t.else) return e.resolveRef(t.else);
		}
	}
}
var eC = (e, t, n, r) => {
	let i = ES(e, t, n);
	if (i) return e.validate(n, i, r);
};
// node_modules/json-schema-library/dist/module/lib/features/allOf.js
function tC(e, t, n) {
	let r = { ...e.resolveRef(t) ?? {} };
	return ES(e, r, n) || v9(r, "if", "then", "else");
}
function nC(e, t, n = e.rootSchema) {
	let r = TS(n);
	for (let i = 0; i < n.allOf.length; i += 1) {
		let a = tC(e, n.allOf[i], t);
		r = _9(r, a);
	}
	return delete r.allOf, r;
}
function rC(e, t) {
	let { allOf: n } = t;
	if (!Array.isArray(n) || n.length === 0) return;
	let r = {};
	return n.forEach((t) => {
		r = _9(r, e.resolveRef(t));
	}), r;
}
var iC = (e, t, n, r) => {
	let { allOf: i } = t;
	if (!Array.isArray(i) || i.length === 0) return;
	let a = [];
	return t.allOf.forEach((t) => {
		a.push(...e.validate(n, t, r));
	}), a;
};
// node_modules/json-schema-library/dist/module/lib/resolveRef.strict.js
function aC(e, t) {
	return e == null || e.$ref == null ? e : e.getRoot ? e.getRoot().getRef(e) : t.getRef(e);
}
// node_modules/json-schema-library/dist/module/lib/utils/isObject.js
function oC(e) {
	return K(e) === "object";
}
// node_modules/json-schema-library/dist/module/lib/features/dependencies.js
function sC(e, t, n) {
	let { dependencies: r } = t;
	if (!oC(r) || !oC(n)) return;
	let i = !1, a = { required: [] };
	if (Object.keys(r).forEach((o) => {
		if (n[o] == null && !(t.required?.includes(o) || a.required?.includes(o))) return;
		let s = r[o];
		Array.isArray(s) ? (i = !0, a.required.push(...s)) : oC(s) && (i = !0, a = _9(a, e.resolveRef(s)));
	}), i) return a.required = (
	// node_modules/json-schema-library/dist/module/lib/utils/uniqueItems.js
	function(e) {
		return e.filter((t, n) => e.indexOf(t) === n);
	})(a.required), a;
}
var cC = (e, t, n, r) => {
	if (K(t.dependencies) !== "object") return;
	let i = [];
	return Object.keys(n).forEach((a) => {
		if (t.dependencies[a] === void 0 || t.dependencies[a] === !0) return;
		if (t.dependencies[a] === !1) {
			i.push(e.errors.missingDependencyError({
				pointer: r,
				schema: t,
				value: n
			}));
			return;
		}
		let o, s = K(t.dependencies[a]);
		if (s === "array") o = t.dependencies[a].filter((e) => n[e] === void 0).map((i) => e.errors.missingDependencyError({
			missingProperty: i,
			pointer: r,
			schema: t,
			value: n
		}));
		else if (s === "object") o = e.validate(n, t.dependencies[a], r);
		else throw Error(`Invalid dependency definition for ${r}/${a}. Must be string[] or schema`);
		i.push(...o);
	}), i.length > 0 ? i : void 0;
};
// node_modules/json-schema-library/dist/module/lib/features/anyOf.js
function lC(e, t, n) {
	if (!Array.isArray(t.anyOf) || t.anyOf.length === 0) return;
	let r;
	return t.anyOf.forEach((t) => {
		t = e.resolveRef(t), e.isValid(n, t) && (r = r ? _9(r, t) : t);
	}), r;
}
function uC(e, t, n = e.rootSchema, r = "#") {
	let { anyOf: i } = n;
	if (!Array.isArray(i) || i.length === 0) return n;
	let a = lC(e, n, t);
	return a == null ? e.errors.anyOfError({
		pointer: r,
		schema: n,
		value: t,
		anyOf: JSON.stringify(i)
	}) : v9(_9(n, a), "anyOf");
}
var dC = (e, t, n, r) => {
	if (Array.isArray(t.anyOf) && t.anyOf.length !== 0) {
		for (let r = 0; r < t.anyOf.length; r += 1) if (e.isValid(n, t.anyOf[r])) return;
		return e.errors.anyOfError({
			pointer: r,
			schema: t,
			value: n,
			anyOf: t.anyOf
		});
	}
}, 
// node_modules/json-schema-library/dist/module/lib/resolveDynamicSchema.js
fC = [
	"allOf",
	"anyOf",
	"oneOf",
	"dependencies",
	"if",
	"then",
	"else"
], pC = [
	"allOf",
	"anyOf",
	"oneOf",
	"dependencies",
	"if"
];
function mC(e, t, n, r) {
	let i, a;
	if ((t = e.resolveRef(t)).oneOf) {
		let o = u9(e, n, t, r);
		a9(o) ? a = o : o && (i = _9(i ?? {}, o));
	}
	if (Array.isArray(t.allOf)) {
		let a = t.allOf.map((t) => {
			if (function(e) {
				let t = Object.keys(e);
				return pC.findIndex((e) => t.includes(e)) !== -1;
			}(t)) {
				let i = mC(e, t, n, r);
				return i ? (i = _9(t, i), v9(i, ...fC)) : void 0;
			}
			return t;
		});
		if (a.length > 0) {
			let t = rC(e, { allOf: a });
			i = _9(i ?? {}, t);
		}
	}
	let o = lC(e, t, n);
	o && (i = _9(i ?? {}, o));
	let s = sC(e, t, n);
	s && (i = _9(i ?? {}, s));
	let c = ES(e, t, n);
	if (c && (i = _9(i ?? {}, c)), i == null) return a;
	let l = mC(e, i, n, r);
	return l && (i = _9(i, l)), v9(i, ...fC);
}
// node_modules/json-schema-library/dist/module/lib/reduceSchema.js
var hC = [
	"allOf",
	"anyOf",
	"oneOf",
	"dependencies",
	"if",
	"then",
	"else"
];
function gC(e, t, n, r) {
	let i = mC(e, t, n, r);
	return i ? (i = _9(t, i), v9(i, ...hC)) : t;
}
// node_modules/json-schema-library/dist/module/lib/draft/index.js
var _C = class {
	constructor(e, t) {
		this.remotes = {}, this.errors = {}, this.typeKeywords = {}, this.validateKeyword = {}, this.validateType = {}, this.validateFormat = {}, this.config = e, this.typeKeywords = TS(e.typeKeywords), this.validateKeyword = Object.assign({}, e.validateKeyword), this.validateType = Object.assign({}, e.validateType), this.validateFormat = Object.assign({}, e.validateFormat), this.errors = Object.assign({}, e.errors), this.setSchema(t);
	}
	get rootSchema() {
		return this.__rootSchema;
	}
	set rootSchema(e) {
		e != null && (this.__rootSchema = this.config.compileSchema(this, e));
	}
	addRemoteSchema(e, t) {
		this.config.addRemoteSchema(this, e, t);
	}
	compileSchema(e) {
		return this.config.compileSchema(this, e, this.rootSchema ?? e);
	}
	createSchemaOf(e) {
		return this.config.createSchemaOf(e);
	}
	each(e, t, n, r) {
		return this.config.each(this, e, t, n, r);
	}
	eachSchema(e, t = this.rootSchema) {
		return this.config.eachSchema(t, e);
	}
	getChildSchemaSelection(e, t) {
		return this.config.getChildSchemaSelection(this, e, t);
	}
	getSchema(e) {
		return this.config.getSchema(this, e);
	}
	getTemplate(e, t, n = this.config.templateDefaultOptions) {
		return this.config.getTemplate(this, e, t, n);
	}
	isValid(e, t, n) {
		return this.config.isValid(this, e, t, n);
	}
	resolveAnyOf(e, t, n) {
		return this.config.resolveAnyOf(this, e, t, n);
	}
	resolveAllOf(e, t) {
		return this.config.resolveAllOf(this, e, t);
	}
	resolveRef(e) {
		return this.config.resolveRef(e, this.rootSchema);
	}
	resolveOneOf(e, t, n) {
		return this.config.resolveOneOf(this, e, t, n);
	}
	setSchema(e) {
		this.rootSchema = e;
	}
	step(e, t, n, r) {
		return this.config.step(this, e, t, n, r);
	}
	validate(e, t, n) {
		return this.config.validate(this, e, t, n);
	}
};
// node_modules/json-schema-library/dist/module/lib/addRemoteSchema.js
function vC(e, t, n) {
	n.id = n.id || t, e.remotes[t] = e.compileSchema(n);
}
// node_modules/@sagold/json-pointer/dist/jsonPointer.js
var yC = /* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && typeof t == "object" ? t.exports = i() : typeof r == "function" && r.amd ? r("jsonPointer", [], i) : typeof e == "object" ? e.jsonPointer = i() : n.jsonPointer = i();
	})(typeof self < "u" ? self : n, (() => (() => {
		var e = {
			d: (t, n) => {
				for (var r in n) e.o(n, r) && !e.o(t, r) && Object.defineProperty(t, r, {
					enumerable: !0,
					get: n[r]
				});
			},
			o: (e, t) => Object.prototype.hasOwnProperty.call(e, t),
			r: (e) => {
				typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
			}
		}, t = {};
		function n(e) {
			return e === "#" || e === "" || Array.isArray(e) && e.length === 0 || !1;
		}
		e.r(t), e.d(t, {
			default: () => ne,
			get: () => u,
			isRoot: () => n,
			join: () => ee,
			remove: () => y,
			removeUndefinedItems: () => v,
			set: () => h,
			split: () => l,
			splitLast: () => te
		});
		let r = /~1/g, i = /~0/g, a = /\/+/g, o = /(^[#/]*|\/+$)/g;
		function s(e) {
			return e.replace(r, "/").replace(i, "~");
		}
		function c(e) {
			return s(decodeURIComponent(e));
		}
		function l(e) {
			if (e == null || typeof e != "string" || n(e)) return Array.isArray(e) ? e : [];
			let t = e.indexOf("#") >= 0 ? c : s, r = (e = (e = e.replace(a, "/")).replace(o, "")).split("/");
			for (let e = 0, n = r.length; e < n; e += 1) r[e] = t(r[e]);
			return r;
		}
		function u(e, t, r = void 0) {
			if (t == null || e == null) return r;
			if (n(t)) return e;
			let i = d(e, l(t));
			return i === void 0 ? r : i;
		}
		function d(e, t) {
			let n = t.shift();
			if (e !== void 0) return n === void 0 ? e : d(e[n], t);
		}
		let f = /^\[.*\]$/, p = /^\[(.+)\]$/;
		function m(e, t) {
			return e === "__proto__" || e == "constructor" && t.length > 0 && t[0] == "prototype";
		}
		function h(e, t, n) {
			if (t == null) return e;
			let r = l(t);
			if (r.length === 0) return e;
			e ??= f.test(r[0]) ? [] : {};
			let i, a, o = e;
			for (; r.length > 1;) i = r.shift(), a = f.test(r[0]), m(i, r) || (o = _(o, i, a));
			return i = r.pop(), g(o, i, n), e;
		}
		function g(e, t, n) {
			let r = t.match(p);
			t === "[]" && Array.isArray(e) ? e.push(n) : r ? e[r.pop()] = n : e[t] = n;
		}
		function _(e, t, n) {
			if (e[t] != null) return e[t];
			let r = n ? [] : {};
			return g(e, t, r), r;
		}
		function v(e) {
			let t = 0, n = 0;
			for (; t + n < e.length;) e[t + n] === void 0 && (n += 1), e[t] = e[t + n], t += 1;
			return e.length -= n, e;
		}
		function y(e, t, n) {
			let r = l(t), i = r.pop(), a = u(e, r);
			return a && delete a[i], Array.isArray(a) && !0 !== n && v(a), e;
		}
		let b = /\/+/g, x = /~/g, S = /\//g;
		function C(e, t) {
			if (e.length === 0) return t ? "#" : "";
			for (let n = 0, r = e.length; n < r; n += 1) e[n] = e[n].replace(x, "~0").replace(S, "~1"), t && (e[n] = encodeURIComponent(e[n]));
			return ((t ? "#/" : "/") + e.join("/")).replace(b, "/");
		}
		function ee(e, ...t) {
			let n = [];
			if (Array.isArray(e)) return C(e, !0 === arguments[1]);
			let r = arguments[arguments.length - 1], i = typeof r == "boolean" ? r : e && e[0] === "#";
			for (let e = 0, t = arguments.length; e < t; e += 1) n.push.apply(n, l(arguments[e]));
			let a = [];
			for (let e = 0, t = n.length; e < t; e += 1) if (n[e] === "..") {
				if (a.length === 0) return i ? "#" : "";
				a.pop();
			} else a.push(n[e]);
			return C(a, i);
		}
		function te(e) {
			let t = l(e);
			if (t.length === 0) return typeof e == "string" && e[0] === "#" ? ["#", t[0]] : ["", void 0];
			if (t.length === 1) return e[0] === "#" ? ["#", t[0]] : ["", t[0]];
			let n = t.pop();
			return [ee(t, e[0] === "#"), n];
		}
		let ne = {
			get: u,
			set: h,
			remove: y,
			join: ee,
			split: l,
			splitLast: te,
			isRoot: n,
			removeUndefinedItems: v
		};
		return t;
	})()));
})), 
// node_modules/ebnf/dist/TokenError.js
bC = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.TokenError = void 0, e.TokenError = class extends Error {
		constructor(e, t) {
			if (super(e), this.message = e, this.token = t, t && t.errors) t.errors.push(this);
			else throw this;
		}
		inspect() {
			return "SyntaxError: " + this.message;
		}
	};
})), 
// node_modules/ebnf/dist/Parser.js
xC = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.Parser = e.findRuleByName = e.parseRuleName = e.escapeRegExp = e.readToken = void 0;
	var t = /^[A-Z0-9_]+$/, n = /(\?|\+|\*)$/, r = /^(@|&|!)/, i = "WS", a = bC();
	function o(e, t) {
		let n = t.exec(e);
		return n && n.index == 0 ? n[0].length == 0 && t.source.length > 0 ? null : {
			type: null,
			text: n[0],
			rest: e.substr(n[0].length),
			start: 0,
			end: n[0].length - 1,
			fullText: n[0],
			errors: [],
			children: [],
			parent: null
		} : null;
	}
	function s(e) {
		return e.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
	}
	function c(e) {
		e.rest = "", e.children && e.children.forEach((e) => c(e));
	}
	function l(e, t) {
		e.start += t, e.end += t, e.children && e.children.forEach((t) => l(t, e.start));
	}
	function u(e, t) {
		t.errors && t.errors.length && t.errors.forEach((t) => e.push(t)), t.children && t.children.forEach((t) => u(e, t));
	}
	function d(e) {
		let t = n.exec(e), i = r.exec(e), a = t && t[0] || "", o = i && i[0] || "", s = {
			raw: e,
			name: e.replace(n, "").replace(r, ""),
			isOptional: a == "?" || a == "*",
			allowRepetition: a == "+" || a == "*",
			atLeastOne: a == "+",
			lookupPositive: o == "&",
			lookupNegative: o == "!",
			pinned: o == "@",
			lookup: !1,
			isLiteral: !1
		};
		return s.isLiteral = s.name[0] == "'" || s.name[0] == "\"", s.lookup = s.lookupNegative || s.lookupPositive, s;
	}
	function f(e, t) {
		let n = d(e);
		return t.cachedRules[n.name] || null;
	}
	e.readToken = o, e.escapeRegExp = s, e.parseRuleName = d, e.findRuleByName = f;
	function p(e, t) {
		if (e.children) {
			let n = e.children.filter((e) => e.type && t.test(e.type));
			for (let t = 0; t < n.length; t++) {
				let r = e.children.indexOf(n[t]);
				r != -1 && e.children.splice(r, 1);
			}
			e.children.forEach((e) => p(e, t));
		}
	}
	var m = ["EOF"], h = class {
		constructor(e, t) {
			this.grammarRules = e, this.options = t, this.cachedRules = {}, this.debug = t ? t.debug === !0 : !1;
			let n = [], r = [];
			if (e.forEach((e) => {
				let t = d(e.name);
				if (t.name in this.cachedRules) n.push("Duplicated rule " + t.name);
				else {
					if (this.cachedRules[t.name] = e, !e.bnf || !e.bnf.length) {
						let t = "Missing rule content, rule: " + e.name;
						n.indexOf(t) == -1 && n.push(t);
					} else e.bnf.forEach((t) => {
						if (typeof t[0] == "string" && d(t[0]).name == e.name) {
							let t = "Left recursion is not allowed, rule: " + e.name;
							n.indexOf(t) == -1 && n.push(t);
						}
						t.forEach((e) => {
							if (typeof e == "string") {
								let t = d(e);
								!t.isLiteral && r.indexOf(t.name) == -1 && m.indexOf(t.name) == -1 && r.push(t.name);
							}
						});
					});
					i == e.name && (e.implicitWs = !1), e.implicitWs && r.indexOf(i) == -1 && r.push(i), e.recover && r.indexOf(e.recover) == -1 && r.push(e.recover);
				}
			}), r.forEach((e) => {
				e in this.cachedRules || n.push("Missing rule " + e);
			}), n.length) throw Error(n.join("\n"));
		}
		getAST(e, n) {
			n ||= this.grammarRules.filter((e) => !e.fragment && e.name.indexOf("%") != 0)[0].name;
			let r = this.parse(e, n);
			if (r) {
				u(r.errors, r), l(r, 0), p(r, /^%/), this.options && this.options.keepUpperRules || p(r, t);
				let e = r.rest;
				e && new a.TokenError("Unexpected end of input: \n" + e, r), c(r), r.rest = e;
			}
			return r;
		}
		emitSource() {
			return "CANNOT EMIT SOURCE FROM BASE Parser";
		}
		parse(e, n, r = 0) {
			let c = null, l = d(n), u, p = this.debug && !t.test(l.name);
			p && console.log(Array(r).join("│  ") + "Trying to get " + n + " from " + JSON.stringify(e.split("\n")[0]));
			let m = l.name, h = f(l.name, this);
			if (l.name == "EOF") {
				if (e.length) return null;
				if (e.length == 0) return {
					type: "EOF",
					text: "",
					rest: "",
					start: 0,
					end: 0,
					fullText: "",
					errors: [],
					children: [],
					parent: null
				};
			}
			try {
				if (!h && l.isLiteral) {
					let t = l.name.trim();
					if (t.startsWith("\"") ? t = JSON.parse(t) : t.startsWith("'") && (t = t.replace(/^'(.+)'$/, "$1").replace(/\\'/g, "'")), t === "") return {
						type: "%%EMPTY%%",
						text: "",
						rest: e,
						start: 0,
						end: 0,
						fullText: "",
						errors: [],
						children: [],
						parent: null
					};
					u = new RegExp(s(t)), m = null;
				}
			} catch (e) {
				return e instanceof ReferenceError && console.error(e), null;
			}
			if (u) {
				let t = o(e, u);
				if (t) return t.type = m, t;
			} else {
				let t = h.bnf;
				t instanceof Array && t.forEach((t) => {
					if (c) return;
					let n = null, s = {
						type: l.name,
						text: "",
						children: [],
						end: 0,
						errors: [],
						fullText: "",
						parent: null,
						start: 0,
						rest: e
					};
					h.fragment && (s.fragment = !0);
					let u = e, f = 0, m = t.length > 0, g = !1;
					for (let e = 0; e < t.length; e++) if (typeof t[e] == "string") {
						let o = d(t[e]);
						m &&= o.isOptional;
						let l, _ = !1;
						do {
							if (l = null, h.implicitWs && !(l = this.parse(u, o.name, r + 1))) {
								let e;
								do
									if (e = this.parse(u, i, r + 1)) s.text += e.text, s.end = s.text.length, e.parent = s, s.children.push(e), u = u.substr(e.text.length), f += e.text.length;
									else break;
								while (e && e.text.length);
							}
							if (l ||= this.parse(u, o.name, r + 1), o.lookupNegative) {
								if (l) return;
								break;
							}
							if (o.lookupPositive && !l) return;
							if (!l && (o.isOptional || o.atLeastOne && _)) break;
							if (l && h.pinned == e + 1 && (n = l, p && console.log(Array(r + 1).join("│  ") + "└─ " + l.type + " PINNED")), !(l ||= this.parseRecovery(h, u, r + 1))) {
								if (n) c = s, l = {
									type: "SyntaxError",
									text: u,
									children: [],
									end: u.length,
									errors: [],
									fullText: "",
									parent: null,
									start: 0,
									rest: ""
								}, u.length ? new a.TokenError(`Unexpected end of input. Expecting ${o.name} Got: ${u}`, l) : new a.TokenError(`Unexpected end of input. Missing ${o.name}`, l), p && console.log(Array(r + 1).join("│  ") + "└─ " + l.type + " " + JSON.stringify(l.text));
								else return;
							}
							if (_ = !0, g = !0, l.type == "%%EMPTY%%") break;
							l.start += f, l.end += f, !o.lookupPositive && l.type && (l.fragment ? l.children && l.children.forEach((e) => {
								e.start += f, e.end += f, e.parent = s, s.children.push(e);
							}) : (l.parent = s, s.children.push(l))), o.lookup && (l.lookup = !0), p && console.log(Array(r + 1).join("│  ") + "└─ " + l.type + " " + JSON.stringify(l.text)), !o.lookup && !l.lookup && (s.text += l.text, s.end = s.text.length, u = u.substr(l.text.length), f += l.text.length), s.rest = u;
						} while (l && o.allowRepetition && u.length && !l.lookup);
					} else {
						let n = o(u, t[e]);
						if (!n) return;
						p && console.log(Array(r + 1).join("│  ") + "└> " + JSON.stringify(n.text) + t[e].source), g = !0, n.start += f, n.end += f, s.text += n.text, s.end = s.text.length, u = u.substr(n.text.length), f += n.text.length, s.rest = u;
					}
					g && (c = s, p && console.log(Array(r).join("│  ") + "├<─┴< PUSHING " + c.type + " " + JSON.stringify(c.text)));
				}), c && h.simplifyWhenOneChildren && c.children.length == 1 && (c = c.children[0]);
			}
			return c || p && console.log(n + " NOT RESOLVED FROM " + e), c;
		}
		parseRecovery(e, t, n) {
			if (e.recover && t.length) {
				let r = this.debug;
				r && console.log(Array(n + 1).join("│  ") + "Trying to recover until token " + e.recover + " from " + JSON.stringify(t.split("\n")[0] + t.split("\n")[1]));
				let i = {
					type: "SyntaxError",
					text: "",
					children: [],
					end: 0,
					errors: [],
					fullText: "",
					parent: null,
					start: 0,
					rest: ""
				}, o;
				do {
					if (o = this.parse(t, e.recover, n + 1)) {
						new a.TokenError("Unexpected input: \"" + i.text + `" Expecting: ${e.name}`, i);
						break;
					}
					i.text += t[0], i.end = i.text.length, t = t.substr(1);
				} while (!o && t.length > 0);
				if (i.text.length > 0 && o) return r && console.log(Array(n + 1).join("│  ") + "Recovered text: " + JSON.stringify(i.text)), i;
			}
			return null;
		}
	};
	e.Parser = h, e.default = h;
})), 
// node_modules/ebnf/dist/Grammars/W3CEBNF.js
SC = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	var t = xC(), n;
	(function(e) {
		e.RULES = [
			{
				name: "Grammar",
				bnf: [[
					"RULE_S*",
					"%Atomic*",
					"EOF"
				]]
			},
			{
				name: "%Atomic",
				bnf: [["Production", "RULE_S*"]],
				fragment: !0
			},
			{
				name: "Production",
				bnf: [[
					"NCName",
					"RULE_S*",
					"\"::=\"",
					"RULE_WHITESPACE*",
					"Choice",
					"RULE_WHITESPACE*",
					"RULE_EOL+",
					"RULE_S*"
				]]
			},
			{
				name: "NCName",
				bnf: [[/[a-zA-Z][a-zA-Z_0-9]*/]]
			},
			{
				name: "Choice",
				bnf: [["SequenceOrDifference", "%_Choice_1*"]],
				fragment: !0
			},
			{
				name: "%_Choice_1",
				bnf: [[
					"RULE_WHITESPACE*",
					"\"|\"",
					"RULE_WHITESPACE*",
					"SequenceOrDifference"
				]],
				fragment: !0
			},
			{
				name: "SequenceOrDifference",
				bnf: [[
					"Item",
					"RULE_WHITESPACE*",
					"%_Item_1?"
				]]
			},
			{
				name: "%_Item_1",
				bnf: [["Minus", "Item"], ["Item*"]],
				fragment: !0
			},
			{
				name: "Minus",
				bnf: [["\"-\""]]
			},
			{
				name: "Item",
				bnf: [[
					"RULE_WHITESPACE*",
					"%Primary",
					"PrimaryDecoration?"
				]],
				fragment: !0
			},
			{
				name: "PrimaryDecoration",
				bnf: [
					["\"?\""],
					["\"*\""],
					["\"+\""]
				]
			},
			{
				name: "DecorationName",
				bnf: [["\"ebnf://\"", /[^\x5D#]+/]]
			},
			{
				name: "%Primary",
				bnf: [
					["NCName"],
					["StringLiteral"],
					["CharCode"],
					["CharClass"],
					["SubItem"]
				],
				fragment: !0
			},
			{
				name: "SubItem",
				bnf: [[
					"\"(\"",
					"RULE_WHITESPACE*",
					"Choice",
					"RULE_WHITESPACE*",
					"\")\""
				]]
			},
			{
				name: "StringLiteral",
				bnf: [[
					"'\"'",
					/[^"]*/,
					"'\"'"
				], [
					"\"'\"",
					/[^']*/,
					"\"'\""
				]],
				pinned: 1
			},
			{
				name: "CharCode",
				bnf: [["\"#x\"", /[0-9a-zA-Z]+/]]
			},
			{
				name: "CharClass",
				bnf: [[
					"'['",
					"'^'?",
					"%RULE_CharClass_1+",
					"\"]\""
				]]
			},
			{
				name: "%RULE_CharClass_1",
				bnf: [
					["CharCodeRange"],
					["CharRange"],
					["CharCode"],
					["RULE_Char"]
				],
				fragment: !0
			},
			{
				name: "RULE_Char",
				bnf: [
					[/\x09/],
					[/\x0A/],
					[/\x0D/],
					[/[\x20-\x5c]/],
					[/[\x5e-\uD7FF]/],
					[/[\uE000-\uFFFD]/]
				]
			},
			{
				name: "CharRange",
				bnf: [[
					"RULE_Char",
					"\"-\"",
					"RULE_Char"
				]]
			},
			{
				name: "CharCodeRange",
				bnf: [[
					"CharCode",
					"\"-\"",
					"CharCode"
				]]
			},
			{
				name: "RULE_WHITESPACE",
				bnf: [["%RULE_WHITESPACE_CHAR*"], ["Comment", "RULE_WHITESPACE*"]]
			},
			{
				name: "RULE_S",
				bnf: [["RULE_WHITESPACE", "RULE_S*"], ["RULE_EOL", "RULE_S*"]]
			},
			{
				name: "%RULE_WHITESPACE_CHAR",
				bnf: [[/\x09/], [/\x20/]],
				fragment: !0
			},
			{
				name: "Comment",
				bnf: [[
					"\"/*\"",
					"%RULE_Comment_Body*",
					"\"*/\""
				]]
			},
			{
				name: "%RULE_Comment_Body",
				bnf: [["!\"*/\"", /[^*]/]],
				fragment: !0
			},
			{
				name: "RULE_EOL",
				bnf: [
					[/\x0D/, /\x0A/],
					[/\x0A/],
					[/\x0D/]
				]
			},
			{
				name: "Link",
				bnf: [[
					"'['",
					"Url",
					"']'"
				]]
			},
			{
				name: "Url",
				bnf: [[
					/[^\x5D:/?#]/,
					"\"://\"",
					/[^\x5D#]+/,
					"%Url1?"
				]]
			},
			{
				name: "%Url1",
				bnf: [["\"#\"", "NCName"]],
				fragment: !0
			}
		], e.defaultParser = new t.Parser(e.RULES, { debug: !1 });
		let n = /^(!|&)/, r = /(\?|\+|\*)$/, i = /^%/;
		function a(e, o) {
			let s = t.findRuleByName(e, o);
			return s ? s.bnf.map((e) => function(e, o) {
				return e.map((e) => function(e, o) {
					if (typeof e == "string") {
						if (n.test(e)) return "";
						if (i.test(e)) {
							let n = r.exec(e), i = n ? n[0] + " " : "";
							return function(e, n) {
								let r = t.findRuleByName(e, n);
								return r && r.bnf.length == 1 && r.bnf[0].length == 1 && (r.bnf[0][0] instanceof RegExp || r.bnf[0][0][0] == "\"" || r.bnf[0][0][0] == "'");
							}(e, o) ? a(e, o) + i : "(" + a(e, o) + ")" + i;
						}
						return e;
					}
					return e.source.replace(/\\(?:x|u)([a-zA-Z0-9]+)/g, "#x$1").replace(/\[\\(?:x|u)([a-zA-Z0-9]+)-\\(?:x|u)([a-zA-Z0-9]+)\]/g, "[#x$1-#x$2]");
				}(e, o)).join(" ");
			}(e, o)).join(" | ") : "RULE_NOT_FOUND {" + e + "}";
		}
		function o(e) {
			let t = [];
			return e.grammarRules.forEach((n) => {
				if (!/^%/.test(n.name)) {
					let r = n.recover ? " /* { recoverUntil=" + n.recover + " } */" : "";
					t.push(n.name + " ::= " + a(n.name, e) + r);
				}
			}), t.join("\n");
		}
		e.emit = o;
		let s = 0;
		function c(e) {
			return new RegExp(e.replace(/#x([a-zA-Z0-9]{4})/g, "\\u$1").replace(/#x([a-zA-Z0-9]{3})/g, "\\u0$1").replace(/#x([a-zA-Z0-9]{2})/g, "\\x$1").replace(/#x([a-zA-Z0-9]{1})/g, "\\x0$1"));
		}
		function l(e, t, n) {
			let r = t.children.filter((e) => e.type == "SequenceOrDifference").map((t) => function(e, t, n) {
				let r = null, i = [];
				return t.children.forEach((a, o) => {
					a.type == "Minus" && function(e, t) {
						throw console.log("reberia restar " + t + " a " + e), Error("Difference not supported yet");
					}(r, a);
					let u = t.children[o + 1];
					switch (u = u && u.type == "PrimaryDecoration" && u.text || "", a.type) {
						case "SubItem":
							let t = "%" + (n + s++);
							l(e, a, t), i.push("" + t + u);
							break;
						case "NCName":
						case "StringLiteral":
							i.push("" + a.text + u);
							break;
						case "CharCode":
						case "CharClass":
							if (u) {
								let t = {
									name: "%" + (n + s++),
									bnf: [[c(a.text)]]
								};
								e.push(t), i.push("" + t.name + u);
							} else i.push(c(a.text));
							break;
						case "PrimaryDecoration": break;
						default: throw Error(" HOW SHOULD I PARSE THIS? " + a.type + " -> " + JSON.stringify(a.text));
					}
					r = a;
				}), i;
			}(e, t, n)), i = {
				name: n,
				bnf: r
			}, a = null;
			r.forEach((e) => {
				a ||= e.recover, delete e.recover;
			}), n.indexOf("%") == 0 && (i.fragment = !0), a && (i.recover = a), e.push(i);
		}
		function u(t, n = e.defaultParser) {
			let r = n.getAST(t);
			if (!r) throw Error("Could not parse " + t);
			if (r.errors && r.errors.length) throw r.errors[0];
			let i = [];
			return r.children.filter((e) => e.type == "Production").map((e) => {
				let t = e.children.filter((e) => e.type == "NCName")[0].text;
				l(i, e, t);
			}), i;
		}
		e.getRules = u, e.Transform = function(t, n = e.defaultParser) {
			return u(t.join(""), n);
		};
		class d extends t.Parser {
			constructor(n, r) {
				let i = r && r.debugRulesParser === !0 ? new t.Parser(e.RULES, { debug: !0 }) : e.defaultParser;
				super(u(n, i), r);
			}
			emitSource() {
				return o(this);
			}
		}
		e.Parser = d;
	})(n ||= {}), e.default = n;
})), 
// node_modules/@sagold/json-query/dist/module/lib/parser/jsonQueryGrammar.js
CC = /* @__PURE__ */ n(yC()), wC = /* @__PURE__ */ n(SC()), TC = "[^?/{}*,()#]+", EC = `
root ::= ("#" recursion | recursion | (query | pattern) recursion* | "#" SEP? | SEP)
recursion ::= (SEP query | pattern)*

query ::= (ESC escaped ESC | property | all | any | regex) typecheck? lookahead?
property ::= ${TC}
regex ::= "{" [^}]+ "}"
SEP ::= "/"
all ::= "**"
any ::= "*"

typecheck ::= "?:" ("value" | "boolean" | "string" | "number" | "object" | "array")
lookahead ::= "?" expression ((andExpr | orExpr) expression)*
andExpr ::= S? "&&" S?
orExpr ::= S? "||" S?

expression ::= (exprProperty | ESC escaped ESC) ((isnot | is) (exprProperty | regex | ESC escaped ESC))*
exprProperty ::= [a-zA-Z0-9-_ $]+
escaped ::= [^"]+
is ::= ":"
isnot ::= ":!"
ESC ::= '"'

pattern ::= S? "(" (SEP query | pattern (orPattern? pattern)*)* ")" quantifier? S? lookahead?
quantifier ::= "+" | "*" | [0-9]+
orPattern ::= S? "," S?

S ::= [ ]*
`, 
// node_modules/@sagold/json-query/dist/module/lib/parser/index.js
ew = new wC.default.Parser(EC), tw = (e) => ew.getAST(e), 
// node_modules/@sagold/json-query/dist/module/lib/interpreter/nodes.js
nw = (e, t) => `${e}/${t}`, rw = Object.prototype.toString, iw = /Object|Array/, aw = (e) => iw.test(rw.call(e));
function ow(e) {
	return new RegExp(e.text.replace(/(^{|}$)/g, ""));
}
function sw(e) {
	return Array.isArray(e) ? e.map(function(e, t) {
		return `${t}`;
	}) : Object.prototype.toString.call(e) === "[object Object]" ? Object.keys(e) : [];
}
var cw = {
	mem: [],
	get(e, t) {
		let n = e[0][t];
		if (!cw.mem.includes(n)) return aw(n) && cw.mem.push(n), [
			n,
			t,
			e[0],
			nw(e[3], t)
		];
	},
	reset() {
		cw.mem.length = 0;
	}
}, lw = {
	any(e, t) {
		let n = t[0];
		return sw(n).map((e) => [
			n[e],
			e,
			n,
			nw(t[3], e)
		]);
	},
	all(e, t) {
		let n = [t];
		return function(e, t) {
			Array.isArray(e) ? e.forEach(t) : Object.prototype.toString.call(e) === "[object Object]" && Object.keys(e).forEach(function(n) {
				t(e[n], n, e);
			});
		}(t[0], (r, i) => {
			let a = cw.get(t, i);
			a && n.push(...lw.all(e, a));
		}), n;
	},
	regex(e, t) {
		let n = ow(e), r = t[0];
		return sw(r).filter((e) => n.test(e)).map((e) => [
			r[e],
			e,
			r,
			nw(t[3], e)
		]);
	}
}, uw = {
	escaped: (e, t) => uw.property(e, t),
	property: (e, t) => {
		let n = e.text;
		if (t[0] && t[0][n] !== void 0) return [
			t[0][n],
			n,
			t[0],
			nw(t[3], n)
		];
	},
	typecheck: (e, t) => {
		let n = e.text.replace(/^\?:/, "");
		if (n === "value") return aw(t[0]) ? void 0 : t;
		if (((e) => rw.call(e).match(/\s([^\]]+)\]/).pop().toLowerCase())(t[0]) === n) return t;
	},
	lookahead: (e, t) => {
		let n = !0, r = !1;
		return e.children.forEach((e) => {
			if (e.type === "expression") {
				let i = uw.expression(e, t) !== void 0;
				n = r === !0 ? n || i : n && i;
			} else r = e.type === "orExpr";
		}), n ? t : void 0;
	},
	expression: (e, t) => {
		let n = e.children[0].text, r = e.children[1], i = e.children[2], a = t[0];
		if (aw(a) !== !1) return function(e, t, n) {
			if (t === void 0) return e !== void 0;
			let r, i = `${e}`;
			return r = n.type === "regex" ? ow(n).test(i) : i === n.text, t.type === "isnot" && (r = r === !1 && e !== void 0), r;
		}(a[n], r, i) ? t : void 0;
	}
};
function dw(e, t, n) {
	let r = [], i = e;
	return t.children.forEach((t) => {
		t.type === "orPattern" ? (r.push(...i), i = e) : i = fw(i, t, n);
	}), r.push(...i), r;
}
function fw(e, t, n) {
	let r;
	return r = t.type === "query" ? function(e, t, n) {
		let r = e;
		return t.children.forEach((e) => {
			if (lw[e.type]) r = (
			// node_modules/@sagold/json-query/dist/module/lib/interpreter/index.js
			function(e, t, n, r) {
				let i = [];
				for (let a = 0, o = t.length; a < o; a += 1) i.push(...e(n, t[a], n, r));
				return i;
			})(lw[e.type], r, e, n);
			else if (uw[e.type]) r = function(e, t, n, r) {
				let i = [];
				for (let a = 0, o = t.length; a < o; a += 1) {
					let o = e(n, t[a], r);
					o && i.push(o);
				}
				return i;
			}(uw[e.type], r, e, n);
			else throw Error(`Unknown filter ${e.type}`);
		}), r;
	}(e, t, n) : t.type === "pattern" ? function(e, t, n) {
		let r = [], i = t.children.find((e) => e.type === "quantifier"), a = function(e) {
			if (e == null) return 1;
			if (e === "*" || e === "+") return 1e400;
			let t = parseInt(e);
			return isNaN(t) ? 1 : t;
		}(i && i.text), o = e;
		i && i.text === "*" && r.push(...o);
		let s = 0;
		for (; o.length > 0 && s < a;) o = dw(o, t, n), r.push(...o), s += 1;
		return r;
	}(e, t, n) : function(e, t, n) {
		let r = e;
		return t.children.forEach((e) => r = fw(r, e, n)), r;
	}(e, t, n), cw.reset(), cw.mem.push(e), r;
}
// node_modules/@sagold/json-query/dist/module/lib/get.js
var pw = {
	value: (e) => e.map((e) => e[0]),
	pointer: (e) => e.map((e) => e[3]),
	all: (e) => e,
	map: (e) => {
		let t = {};
		return e.forEach((e) => t[e[3]] = e[0]), t;
	}
}, mw;
{
	let e = mw ||= {};
	e.POINTER = "pointer", e.VALUE = "value", e.ALL = "all", e.MAP = "map";
}
hw.POINTER = mw.POINTER, hw.VALUE = mw.VALUE, hw.ALL = mw.ALL, hw.MAP = mw.MAP;
function hw(e, t, n = mw.VALUE) {
	if (t == null) return [];
	(t = t.replace(/(\/$)/g, "")) === "" && (t = "#");
	let r = tw(t);
	if (r == null) throw Error(`empty ast for '${t}'`);
	if (r.rest !== "") throw Error(`Failed parsing queryString from: '${r.rest}'`);
	let i = (cw.reset(), cw.mem.push(e), fw([[
		e,
		null,
		null,
		"#"
	]], r));
	return typeof n == "function" ? i.map((e) => n(...e)) : pw[n] ? pw[n](i) : i;
}
// node_modules/@sagold/json-query/dist/module/lib/split.js
var gw = ["root", "recursion"];
function _w(e, t = []) {
	return gw.includes(e.type) ? e.children.forEach((e) => _w(e, t)) : t.push(e.text), t;
}
// node_modules/@sagold/json-query/dist/module/lib/set.js
var vw = (e) => JSON.parse(JSON.stringify(e)), yw = Object.prototype.toString, bw = (e) => yw.call(e).match(/\s([^\]]+)\]/).pop().toLowerCase(), xw = RegExp(`^("[^"]+"|${TC})$`), Sw = [
	"string",
	"number",
	"boolean",
	"null"
], Cw = /^\[\d*\]$/, ww = /^\[(\d+)\]$/, Tw = /^".+"$/, Ew = /(^\[\d*\]$|^\d+$)/;
function eT(e) {
	return parseInt(e.replace(/^(\[|\]$)/, ""));
}
function tT(e) {
	return Tw.test(e) ? e.replace(/(^"|"$)/g, "") : e;
}
function nT(e, t, n, r) {
	let i = e[0];
	if (/^\[\]$/.test(t)) {
		i.push(n);
		let t = i.length - 1;
		return [
			i[t],
			t,
			i,
			`${e[3]}/${t}}`
		];
	}
	if (r == null && bw(i[t]) === "object" && bw(n) === "object") return Object.assign(i[t], n), [
		i[t],
		t,
		i,
		`${e[3]}/${t}}`
	];
	if (r === iT.INSERT_ITEMS || r == null && ww.test(t)) {
		let r = eT(t);
		return function(e, t, n) {
			e.length <= t ? e[t] = n : e.splice(t, 0, n);
		}(i, r, n), [
			i[r],
			r,
			i,
			`${e[3]}/${r}}`
		];
	}
	if (r === iT.REPLACE_ITEMS || r == null) {
		let r = eT(t);
		return i[r] = n, [
			i[r],
			r,
			i,
			`${e[3]}/${r}}`
		];
	}
	throw Error(`Unknown array index '${t}' with force-option '${r}'`);
}
var rT;
{
	let e = rT ||= {};
	e.REPLACE_ITEMS = "replace", e.INSERT_ITEMS = "insert";
}
iT.REPLACE_ITEMS = rT.REPLACE_ITEMS, iT.INSERT_ITEMS = rT.INSERT_ITEMS;
function iT(e, t, n, r) {
	var i;
	if (t == null) return vw(e);
	if ((t = t.replace(/(\/$)/g, "")) === "") return vw(n);
	let a = vw(e), o = [[
		a,
		null,
		null,
		"#"
	]], s = (i = t) == null || i === "" ? [] : _w(tw(i)), c = s.pop(), l = Cw.test(c) && ww.test(c) === !1;
	if (xw.test(c) === !1 || l) throw Error(`Unsupported query '${t}' ending with non-property`);
	return s.forEach((e, t) => {
		if (e === "__proto__" || e === "prototyped" || e === "constructor") return;
		if (xw.test(e) === !1) {
			o = function(e, t) {
				let n = [];
				return e.forEach((e) => n.push(...hw(e[0], t, mw.ALL))), n;
			}(o, e);
			return;
		}
		let n = t >= s.length - 1 ? c : s[t + 1], i = Ew.test(n);
		o = function(e, t, n, r) {
			return t = tT(t), e.filter((e) => Array.isArray(e[0]) && Ew.test(t) ? !0 : Sw.includes(bw(e[0][t])) === !1).map((e) => {
				let i = n ? [] : {}, a = e[0], o = bw(i), s = bw(a[t]);
				return Array.isArray(a) && s !== o ? nT(e, t, i, r) : (a[t] = a[t] || i, [
					a[t],
					t,
					a,
					`${e[3]}/${t}`
				]);
			});
		}(o, e, i, r);
	}), o.forEach((e) => {
		let t = n;
		bw(n) === "function" && (t = n(e[3], c, e[0], `${e[3]}/${c}`));
		let i = e[0];
		if (Array.isArray(i)) nT(e, c, t, r);
		else {
			let e = tT(c);
			if (e === "__proto__" || e === "prototyped" || e === "constructor") return;
			i[e] = t;
		}
	}), a;
}
// node_modules/json-schema-library/dist/module/lib/schema/types.js
var aT = {
	$ref: { type: !1 },
	allOf: {
		type: !1,
		definitions: ["allOf/*"]
	},
	anyOf: {
		type: !1,
		definitions: ["anyOf/*"]
	},
	array: {
		type: !0,
		definitions: [
			"allOf/*",
			"anyOf/*",
			"oneOf/*",
			"not",
			"items",
			"items/*",
			"additionalItems"
		],
		validationKeywords: [
			"minItems",
			"maxItems",
			"uniqueItems"
		],
		keywords: [
			"items",
			"additionalItems",
			"minItems",
			"maxItems",
			"uniqueItems"
		]
	},
	boolean: { type: !0 },
	enum: { type: !1 },
	integer: {
		type: !0,
		definitions: [
			"allOf/*",
			"anyOf/*",
			"oneOf/*",
			"not"
		],
		validationKeywords: [
			"minimum",
			"maximum",
			"multipleOf"
		]
	},
	not: {
		type: !1,
		definitions: ["not"]
	},
	number: {
		type: !0,
		definitions: [
			"allOf/*",
			"anyOf/*",
			"oneOf/*",
			"not"
		],
		validationKeywords: [
			"minimum",
			"maximum",
			"multipleOf"
		]
	},
	null: { type: !0 },
	object: {
		type: !0,
		definitions: [
			"allOf/*",
			"anyOf/*",
			"oneOf/*",
			"not",
			"properties/*",
			"additionalProperties",
			"patternProperties/*",
			"dependencies/*"
		],
		validationKeywords: [
			"minProperties",
			"maxProperties",
			"required"
		],
		keywords: [
			"properties",
			"additionalProperties",
			"patternProperties",
			"dependencies",
			"minProperties",
			"maxProperties",
			"required"
		]
	},
	oneOf: {
		type: !1,
		definitions: ["oneOf/*"]
	},
	string: {
		type: !0,
		definitions: [
			"allOf/*",
			"anyOf/*",
			"oneOf/*",
			"not"
		],
		validationKeywords: [
			"minLength",
			"maxLength",
			"pattern"
		]
	}
}, 
// node_modules/json-schema-library/dist/module/lib/schema/getTypeId.js
oT = Object.keys(aT).filter((e) => aT[e].type === !1), sT = Object.prototype.hasOwnProperty;
function cT(e) {
	if (oC(e) === !1) return;
	if (e.enum) return "enum";
	let t = e.type;
	if (Array.isArray(t) || aT[t]) return t;
	let n = oT.filter((t) => e[t]);
	if (n.length === 1) return n[0];
	if (n.length === 0) {
		for (let t = 0, n = aT.object.keywords.length; t < n; t += 1) {
			let n = aT.object.keywords[t];
			if (sT.call(e, n)) return "object";
		}
		for (let t = 0, n = aT.array.keywords.length; t < n; t += 1) {
			let n = aT.array.keywords[t];
			if (sT.call(e, n)) return "array";
		}
	} else throw Error(`Mutiple typeIds [${n.join(", ")}] matched in ${JSON.stringify(e)}`);
}
// node_modules/json-schema-library/dist/module/lib/eachSchema.js
function lT(e, t) {
	this.callback(e, t) !== !0 && (
	// node_modules/json-schema-library/dist/module/lib/schema/getTypeDefs.js
	function(e) {
		let t = [], n = cT(e), r;
		if (n == null) return t;
		if (Array.isArray(n)) {
			r = {};
			for (let e = 0, t = n.length; e < t; e += 1) Object.assign(r, aT[n[e]]);
		} else r = aT[n];
		return r.definitions == null || r.definitions.forEach((n) => {
			hw(e, n, (e, n, r, i) => {
				oC(e) && cT(e) && t.push({
					pointer: CC.default.join(CC.default.split(i), !1),
					def: e
				});
			});
		}), t;
	})(e).forEach((e) => this.nextTypeDefs(e.def, CC.default.join(t, e.pointer, !1)));
}
function uT(e, t, n, r = "definitions") {
	let i = t[r];
	Object.keys(i).forEach((t) => {
		(i[t] === !1 || oC(i[t])) && e.nextTypeDefs(i[t], CC.default.join(n, r, t, !1));
	});
}
function dT(e, t, n = "#") {
	let r = {
		callback: t,
		nextTypeDefs: lT
	};
	r.nextTypeDefs(e, n), e.definitions != null && (r.callback = (e, n) => {
		t(e, n), e.definitions != null && uT(r, e, n);
	}, uT(r, e, n)), e.$defs != null && (r.callback = (e, n) => {
		t(e, n), e.definitions != null && uT(r, e, n);
	}, uT(r, e, n, "$defs"));
}
// node_modules/json-schema-library/dist/module/lib/compile/joinScope.js
var fT = /(#|\/)+$/, pT = /#$/, mT = /^[^:]+:\/\/[^/]+\//, hT = /\/[^/]*$/, gT = /#.*$/;
function _T(e, t) {
	return e == null && t == null ? "#" : t == null ? e.replace(pT, "") : e == null ? t.replace(pT, "") : t[0] === "#" ? `${e.replace(gT, "")}${t.replace(fT, "")}` : mT.test(t) ? t.replace(pT, "") : `${e.replace(hT, "")}/${t.replace(pT, "")}`;
}
// node_modules/json-schema-library/dist/module/lib/compile/splitRef.js
var vT = /(#|\/)+$/g, yT = [
	"",
	null,
	"#"
], 
// node_modules/json-schema-library/dist/module/lib/compile/getRef.js
bT = /(#|\/)+$/g, xT = (e) => K(e) === "object";
function ST(e, t, n) {
	if (xT(n) && (n = n.__ref || n.$ref), n == null) return t;
	let r, i = n.replace(bT, "");
	if (e.remotes[i]) return (r = e.remotes[i]) && r.$ref ? ST(e, t, r.$ref) : r;
	if (e.ids[n]) return (r = (0, CC.get)(t, e.ids[n])) && r.$ref ? ST(e, t, r.$ref) : r;
	let a = function(e) {
		if (yT.includes(e)) return [];
		if ((e = e.replace(vT, "")).indexOf("#") === -1 || e.indexOf("#") === 0) return [e.replace(vT, "")];
		let t = e.split("#");
		return t[0] = t[0].replace(vT, ""), t[1] = `#${t[1].replace(vT, "")}`, t;
	}(n);
	if (a.length === 0) return t;
	if (a.length === 1) {
		if (n = a[0], e.remotes[n]) return r = e.remotes[n], ST(e, t, r.$ref);
		if (e.ids[n]) return (r = (0, CC.get)(t, e.ids[n])) && r.$ref ? ST(e, t, r.$ref) : r;
	}
	if (a.length === 2) {
		let r = a[0];
		if (n = a[1], e.remotes[r]) return e.remotes[r].getRef ? e.remotes[r].getRef(n) : ST(e, e.remotes[r], n);
		if (e.ids[r]) return ST(e, (0, CC.get)(t, e.ids[r]), n);
	}
	return (r = (0, CC.get)(t, e.ids[n] || n)) && r.$ref ? ST(e, t, r.$ref) : r;
}
// node_modules/json-schema-library/dist/module/lib/compile/index.js
var CT = "__compiled", wT = "__ref", TT = /(#|\/)+$/g;
// node_modules/json-schema-library/dist/module/lib/each.js
function ET(e, t, n, r = e.rootSchema, i = "#") {
	r = e.resolveRef(r), n(r, t, i);
	let a = K(t);
	a === "object" ? Object.keys(t).forEach((a) => {
		let o = e.step(a, r, t, i), s = t[a];
		e.each(s, n, o, `${i}/${a}`);
	}) : a === "array" && t.forEach((a, o) => {
		let s = e.step(o, r, t, i);
		e.each(a, n, s, `${i}/${o}`);
	});
}
// node_modules/json-schema-library/dist/module/lib/validation/errors.js
var eE = {
	additionalItemsError: q("AdditionalItemsError"),
	additionalPropertiesError: q("AdditionalPropertiesError"),
	anyOfError: q("AnyOfError"),
	allOfError: q("AllOfError"),
	constError: q("ConstError"),
	containsError: q("ContainsError"),
	containsArrayError: q("ContainsArrayError"),
	containsAnyError: q("ContainsAnyError"),
	enumError: q("EnumError"),
	forbiddenPropertyError: q("ForbiddenPropertyError"),
	formatURLError: q("FormatURLError"),
	formatURIError: q("FormatURIError"),
	formatURIReferenceError: q("FormatURIReferenceError"),
	formatURITemplateError: q("FormatURITemplateError"),
	formatDateError: q("FormatDateError"),
	formatDateTimeError: q("FormatDateTimeError"),
	formatEmailError: q("FormatEmailError"),
	formatHostnameError: q("FormatHostnameError"),
	formatIPV4Error: q("FormatIPV4Error"),
	formatIPV4LeadingZeroError: q("FormatIPV4LeadingZeroError"),
	formatIPV6Error: q("FormatIPV6Error"),
	formatIPV6LeadingZeroError: q("FormatIPV6LeadingZeroError"),
	formatJsonPointerError: q("FormatJsonPointerError"),
	formatRegExError: q("FormatRegExError"),
	formatTimeError: q("FormatTimeError"),
	invalidSchemaError: q("InvalidSchemaError"),
	invalidDataError: q("InvalidDataError"),
	invalidTypeError: q("InvalidTypeError"),
	invalidPropertyNameError: q("InvalidPropertyNameError"),
	maximumError: q("MaximumError"),
	maxItemsError: q("MaxItemsError"),
	maxLengthError: q("MaxLengthError"),
	maxPropertiesError: q("MaxPropertiesError"),
	minimumError: q("MinimumError"),
	minItemsError: q("MinItemsError"),
	minItemsOneError: q("MinItemsOneError"),
	minLengthError: q("MinLengthError"),
	minLengthOneError: q("MinLengthOneError"),
	minPropertiesError: q("MinPropertiesError"),
	missingDependencyError: q("MissingDependencyError"),
	missingOneOfPropertyError: q("MissingOneOfPropertyError"),
	multipleOfError: q("MultipleOfError"),
	multipleOneOfError: q("MultipleOneOfError"),
	noAdditionalPropertiesError: q("NoAdditionalPropertiesError"),
	notError: q("NotError"),
	oneOfError: q("OneOfError"),
	oneOfPropertyError: q("OneOfPropertyError"),
	patternError: q("PatternError"),
	patternPropertiesError: q("PatternPropertiesError"),
	requiredPropertyError: q("RequiredPropertyError"),
	schemaWarning: q("SchemaWarning"),
	typeError: q("TypeError"),
	undefinedValueError: q("UndefinedValueError"),
	uniqueItemsError: q("UniqueItemsError"),
	unknownPropertyError: q("UnknownPropertyError"),
	valueNotEmptyError: q("ValueNotEmptyError")
}, 
// node_modules/valid-url/index.js
tE = /* @__PURE__ */ e(((e, t) => {
	(function(e) {
		e.exports.is_uri = n, e.exports.is_http_uri = r, e.exports.is_https_uri = i, e.exports.is_web_uri = a, e.exports.isUri = n, e.exports.isHttpUri = r, e.exports.isHttpsUri = i, e.exports.isWebUri = a;
		var t = function(e) {
			return e.match(/(?:([^:\/?#]+):)?(?:\/\/([^\/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?/);
		};
		function n(e) {
			if (e && !/[^a-z0-9\:\/\?\#\[\]\@\!\$\&\'\(\)\*\+\,\;\=\.\-\_\~\%]/i.test(e) && !/%[^0-9a-f]/i.test(e) && !/%[0-9a-f](:?[^0-9a-f]|$)/i.test(e)) {
				var n = [], r = "", i = "", a = "", o = "", s = "", c = "";
				if (n = t(e), r = n[1], i = n[2], a = n[3], o = n[4], s = n[5], r && r.length && a.length >= 0) {
					if (i && i.length) {
						if (!(a.length === 0 || /^\//.test(a))) return;
					} else if (/^\/\//.test(a)) return;
					if (/^[a-z][a-z0-9\+\-\.]*$/.test(r.toLowerCase())) return c += r + ":", i && i.length && (c += "//" + i), c += a, o && o.length && (c += "?" + o), s && s.length && (c += "#" + s), c;
				}
			}
		}
		function r(e, r) {
			if (n(e)) {
				var i = [], a = "", o = "", s = "", c = "", l = "", u = "", d = "";
				if (i = t(e), a = i[1], o = i[2], s = i[3], l = i[4], u = i[5], a) {
					if (r) {
						if (a.toLowerCase() != "https") return;
					} else if (a.toLowerCase() != "http") return;
					if (o) return /:(\d+)$/.test(o) && (c = o.match(/:(\d+)$/)[0], o = o.replace(/:\d+$/, "")), d += a + ":", d += "//" + o, c && (d += c), d += s, l && l.length && (d += "?" + l), u && u.length && (d += "#" + u), d;
				}
			}
		}
		function i(e) {
			return r(e, !0);
		}
		function a(e) {
			return r(e) || i(e);
		}
	})(t);
})), 
// node_modules/nearley/lib/nearley.js
nE = /* @__PURE__ */ e(((e, t, n) => {
	(function(e, n) {
		typeof t == "object" && t.exports ? t.exports = n() : e.nearley = n();
	})(n, function() {
		function e(t, n, r) {
			return this.id = ++e.highestId, this.name = t, this.symbols = n, this.postprocess = r, this;
		}
		function t(e, t, n, r) {
			this.rule = e, this.dot = t, this.reference = n, this.data = [], this.wantedBy = r, this.isComplete = this.dot === e.symbols.length;
		}
		function n(e, t) {
			this.grammar = e, this.index = t, this.states = [], this.wants = {}, this.scannable = [], this.completed = {};
		}
		function r(e, t) {
			this.rules = e, this.start = t || this.rules[0].name;
			var n = this.byName = {};
			this.rules.forEach(function(e) {
				n.hasOwnProperty(e.name) || (n[e.name] = []), n[e.name].push(e);
			});
		}
		function i() {
			this.reset("");
		}
		function a(e, t, a) {
			if (e instanceof r) var o = e, a = t;
			else var o = r.fromCompiled(e, t);
			for (var s in this.grammar = o, this.options = {
				keepHistory: !1,
				lexer: o.lexer || new i()
			}, a || {}) this.options[s] = a[s];
			this.lexer = this.options.lexer, this.lexerState = void 0;
			var c = new n(o, 0);
			this.table = [c], c.wants[o.start] = [], c.predict(o.start), c.process(), this.current = 0;
		}
		e.highestId = 0, e.prototype.toString = function(e) {
			var t = e === void 0 ? this.symbols.map(o).join(" ") : this.symbols.slice(0, e).map(o).join(" ") + " ● " + this.symbols.slice(e).map(o).join(" ");
			return this.name + " → " + t;
		}, t.prototype.toString = function() {
			return "{" + this.rule.toString(this.dot) + "}, from: " + (this.reference || 0);
		}, t.prototype.nextState = function(e) {
			var n = new t(this.rule, this.dot + 1, this.reference, this.wantedBy);
			return n.left = this, n.right = e, n.isComplete && (n.data = n.build(), n.right = void 0), n;
		}, t.prototype.build = function() {
			var e = [], t = this;
			do
				e.push(t.right.data), t = t.left;
			while (t.left);
			return e.reverse(), e;
		}, t.prototype.finish = function() {
			this.rule.postprocess && (this.data = this.rule.postprocess(this.data, this.reference, a.fail));
		}, n.prototype.process = function(e) {
			for (var t = this.states, n = this.wants, r = this.completed, i = 0; i < t.length; i++) {
				var o = t[i];
				if (o.isComplete) {
					if (o.finish(), o.data !== a.fail) {
						for (var s = o.wantedBy, c = s.length; c--;) {
							var l = s[c];
							this.complete(l, o);
						}
						if (o.reference === this.index) {
							var u = o.rule.name;
							(this.completed[u] = this.completed[u] || []).push(o);
						}
					}
				} else {
					var u = o.rule.symbols[o.dot];
					if (typeof u != "string") {
						this.scannable.push(o);
						continue;
					}
					if (n[u]) {
						if (n[u].push(o), r.hasOwnProperty(u)) for (var d = r[u], c = 0; c < d.length; c++) {
							var f = d[c];
							this.complete(o, f);
						}
					} else n[u] = [o], this.predict(u);
				}
			}
		}, n.prototype.predict = function(e) {
			for (var n = this.grammar.byName[e] || [], r = 0; r < n.length; r++) {
				var i = n[r], a = this.wants[e], o = new t(i, 0, this.index, a);
				this.states.push(o);
			}
		}, n.prototype.complete = function(e, t) {
			var n = e.nextState(t);
			this.states.push(n);
		}, r.fromCompiled = function(t, n) {
			var i = t.Lexer;
			t.ParserStart && (n = t.ParserStart, t = t.ParserRules);
			var t = t.map(function(t) {
				return new e(t.name, t.symbols, t.postprocess);
			}), a = new r(t, n);
			return a.lexer = i, a;
		}, i.prototype.reset = function(e, t) {
			this.buffer = e, this.index = 0, this.line = t ? t.line : 1, this.lastLineBreak = t ? -t.col : 0;
		}, i.prototype.next = function() {
			if (this.index < this.buffer.length) {
				var e = this.buffer[this.index++];
				return e === "\n" && (this.line += 1, this.lastLineBreak = this.index), { value: e };
			}
		}, i.prototype.save = function() {
			return {
				line: this.line,
				col: this.index - this.lastLineBreak
			};
		}, i.prototype.formatError = function(e, t) {
			var n = this.buffer;
			if (typeof n == "string") {
				var r = n.split("\n").slice(Math.max(0, this.line - 5), this.line), i = n.indexOf("\n", this.index);
				i === -1 && (i = n.length);
				var a = this.index - this.lastLineBreak, o = String(this.line).length;
				return t += " at line " + this.line + " col " + a + ":\n\n", t += r.map(function(e, t) {
					return s(this.line - r.length + t + 1, o) + " " + e;
				}, this).join("\n"), t += "\n" + s("", o + a) + "^\n";
			}
			return t + " at index " + (this.index - 1);
			function s(e, t) {
				var n = String(e);
				return Array(t - n.length + 1).join(" ") + n;
			}
		}, a.fail = {}, a.prototype.feed = function(e) {
			var t = this.lexer;
			t.reset(e, this.lexerState);
			for (var r;;) {
				try {
					if (!(r = t.next())) break;
				} catch (e) {
					var a = new n(this.grammar, this.current + 1);
					this.table.push(a);
					var o = Error(this.reportLexerError(e));
					throw o.offset = this.current, o.token = e.token, o;
				}
				var s = this.table[this.current];
				this.options.keepHistory || delete this.table[this.current - 1];
				var c = this.current + 1, a = new n(this.grammar, c);
				this.table.push(a);
				for (var l = r.text === void 0 ? r.value : r.text, u = t.constructor === i ? r.value : r, d = s.scannable, f = d.length; f--;) {
					var p = d[f], m = p.rule.symbols[p.dot];
					if (m.test ? m.test(u) : m.type ? m.type === r.type : m.literal === l) {
						var h = p.nextState({
							data: u,
							token: r,
							isToken: !0,
							reference: c - 1
						});
						a.states.push(h);
					}
				}
				if (a.process(), a.states.length === 0) {
					var o = Error(this.reportError(r));
					throw o.offset = this.current, o.token = r, o;
				}
				this.options.keepHistory && (s.lexerState = t.save()), this.current++;
			}
			return s && (this.lexerState = t.save()), this.results = this.finish(), this;
		}, a.prototype.reportLexerError = function(e) {
			var t, n, r = e.token;
			return r ? (t = "input " + JSON.stringify(r.text[0]) + " (lexer error)", n = this.lexer.formatError(r, "Syntax error")) : (t = "input (lexer error)", n = e.message), this.reportErrorCommon(n, t);
		}, a.prototype.reportError = function(e) {
			var t = (e.type ? e.type + " token: " : "") + JSON.stringify(e.value === void 0 ? e : e.value), n = this.lexer.formatError(e, "Syntax error");
			return this.reportErrorCommon(n, t);
		}, a.prototype.reportErrorCommon = function(e, t) {
			var n = [];
			n.push(e);
			var r = this.table.length - 2, i = this.table[r], a = i.states.filter(function(e) {
				var t = e.rule.symbols[e.dot];
				return t && typeof t != "string";
			});
			return a.length === 0 ? (n.push("Unexpected " + t + ". I did not expect any more input. Here is the state of my parse table:\n"), this.displayStateStack(i.states, n)) : (n.push("Unexpected " + t + ". Instead, I was expecting to see one of the following:\n"), a.map(function(e) {
				return this.buildFirstStateStack(e, []) || [e];
			}, this).forEach(function(e) {
				var t = e[0], r = t.rule.symbols[t.dot], i = this.getSymbolDisplay(r);
				n.push("A " + i + " based on:"), this.displayStateStack(e, n);
			}, this)), n.push(""), n.join("\n");
		}, a.prototype.displayStateStack = function(e, t) {
			for (var n, r = 0, i = 0; i < e.length; i++) {
				var a = e[i], o = a.rule.toString(a.dot);
				o === n ? r++ : (r > 0 && t.push("    ^ " + r + " more lines identical to this"), r = 0, t.push("    " + o)), n = o;
			}
		}, a.prototype.getSymbolDisplay = function(e) {
			return function(e) {
				var t = typeof e;
				if (t === "string") return e;
				if (t === "object") {
					if (e.literal) return JSON.stringify(e.literal);
					if (e instanceof RegExp) return "character matching " + e;
					if (e.type) return e.type + " token";
					if (e.test) return "token matching " + String(e.test);
					throw Error("Unknown symbol type: " + e);
				}
			}(e);
		}, a.prototype.buildFirstStateStack = function(e, t) {
			if (t.indexOf(e) !== -1) return null;
			if (e.wantedBy.length === 0) return [e];
			var n = e.wantedBy[0], r = [e].concat(t), i = this.buildFirstStateStack(n, r);
			return i === null ? null : [e].concat(i);
		}, a.prototype.save = function() {
			var e = this.table[this.current];
			return e.lexerState = this.lexerState, e;
		}, a.prototype.restore = function(e) {
			var t = e.index;
			this.current = t, this.table[t] = e, this.table.splice(t + 1), this.lexerState = e.lexerState, this.results = this.finish();
		}, a.prototype.rewind = function(e) {
			if (!this.options.keepHistory) throw Error("set option `keepHistory` to enable rewinding");
			this.restore(this.table[e]);
		}, a.prototype.finish = function() {
			var e = [], t = this.grammar.start;
			return this.table[this.table.length - 1].states.forEach(function(n) {
				n.rule.name === t && n.dot === n.rule.symbols.length && n.reference === 0 && n.data !== a.fail && e.push(n);
			}), e.map(function(e) {
				return e.data;
			});
		};
		function o(e) {
			var t = typeof e;
			if (t === "string") return e;
			if (t === "object") {
				if (e.literal) return JSON.stringify(e.literal);
				if (e instanceof RegExp) return e.toString();
				if (e.type) return "%" + e.type;
				if (e.test) return "<" + String(e.test) + ">";
				throw Error("Unknown symbol type: " + e);
			}
		}
		return {
			Parser: a,
			Grammar: r,
			Rule: e
		};
	});
})), 
// node_modules/smtp-address-parser/dist/lib/grammar.js
rE = /* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 });
	function t(e) {
		return e[0];
	}
	var n = (e) => [].concat(...e.map((e) => Array.isArray(e) ? n(e) : e));
	function r(e) {
		return e ? Array.isArray(e) ? n(e).join("") : e : "";
	}
	e.default = {
		Lexer: void 0,
		ParserRules: [
			{
				name: "Reverse_path",
				symbols: ["Path"]
			},
			{
				name: "Reverse_path$string$1",
				symbols: [{ literal: "<" }, { literal: ">" }],
				postprocess: (e) => e.join("")
			},
			{
				name: "Reverse_path",
				symbols: ["Reverse_path$string$1"]
			},
			{
				name: "Forward_path$subexpression$1$subexpression$1",
				symbols: [
					{ literal: "<" },
					/[pP]/,
					/[oO]/,
					/[sS]/,
					/[tT]/,
					/[mM]/,
					/[aA]/,
					/[sS]/,
					/[tT]/,
					/[eE]/,
					/[rR]/,
					{ literal: "@" }
				],
				postprocess: function(e) {
					return e.join("");
				}
			},
			{
				name: "Forward_path$subexpression$1",
				symbols: [
					"Forward_path$subexpression$1$subexpression$1",
					"Domain",
					{ literal: ">" }
				]
			},
			{
				name: "Forward_path",
				symbols: ["Forward_path$subexpression$1"]
			},
			{
				name: "Forward_path$subexpression$2",
				symbols: [
					{ literal: "<" },
					/[pP]/,
					/[oO]/,
					/[sS]/,
					/[tT]/,
					/[mM]/,
					/[aA]/,
					/[sS]/,
					/[tT]/,
					/[eE]/,
					/[rR]/,
					{ literal: ">" }
				],
				postprocess: function(e) {
					return e.join("");
				}
			},
			{
				name: "Forward_path",
				symbols: ["Forward_path$subexpression$2"]
			},
			{
				name: "Forward_path",
				symbols: ["Path"]
			},
			{
				name: "Path$ebnf$1$subexpression$1",
				symbols: ["A_d_l", { literal: ":" }]
			},
			{
				name: "Path$ebnf$1",
				symbols: ["Path$ebnf$1$subexpression$1"],
				postprocess: t
			},
			{
				name: "Path$ebnf$1",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "Path",
				symbols: [
					{ literal: "<" },
					"Path$ebnf$1",
					"Mailbox",
					{ literal: ">" }
				]
			},
			{
				name: "A_d_l$ebnf$1",
				symbols: []
			},
			{
				name: "A_d_l$ebnf$1$subexpression$1",
				symbols: [{ literal: "," }, "At_domain"]
			},
			{
				name: "A_d_l$ebnf$1",
				symbols: ["A_d_l$ebnf$1", "A_d_l$ebnf$1$subexpression$1"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "A_d_l",
				symbols: ["At_domain", "A_d_l$ebnf$1"]
			},
			{
				name: "At_domain",
				symbols: [{ literal: "@" }, "Domain"]
			},
			{
				name: "Domain$ebnf$1",
				symbols: []
			},
			{
				name: "Domain$ebnf$1$subexpression$1",
				symbols: [{ literal: "." }, "sub_domain"]
			},
			{
				name: "Domain$ebnf$1",
				symbols: ["Domain$ebnf$1", "Domain$ebnf$1$subexpression$1"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "Domain",
				symbols: ["sub_domain", "Domain$ebnf$1"]
			},
			{
				name: "sub_domain",
				symbols: ["U_label"]
			},
			{
				name: "Let_dig",
				symbols: ["ALPHA_DIGIT"],
				postprocess: t
			},
			{
				name: "Ldh_str$ebnf$1",
				symbols: []
			},
			{
				name: "Ldh_str$ebnf$1",
				symbols: ["Ldh_str$ebnf$1", "ALPHA_DIG_DASH"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "Ldh_str",
				symbols: ["Ldh_str$ebnf$1", "Let_dig"]
			},
			{
				name: "U_Let_dig",
				symbols: ["ALPHA_DIGIT_U"],
				postprocess: t
			},
			{
				name: "U_Ldh_str$ebnf$1",
				symbols: []
			},
			{
				name: "U_Ldh_str$ebnf$1",
				symbols: ["U_Ldh_str$ebnf$1", "ALPHA_DIG_DASH_U"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "U_Ldh_str",
				symbols: ["U_Ldh_str$ebnf$1", "U_Let_dig"]
			},
			{
				name: "U_label$ebnf$1$subexpression$1",
				symbols: ["U_Ldh_str"]
			},
			{
				name: "U_label$ebnf$1",
				symbols: ["U_label$ebnf$1$subexpression$1"],
				postprocess: t
			},
			{
				name: "U_label$ebnf$1",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "U_label",
				symbols: ["U_Let_dig", "U_label$ebnf$1"]
			},
			{
				name: "address_literal$subexpression$1",
				symbols: ["IPv4_address_literal"]
			},
			{
				name: "address_literal$subexpression$1",
				symbols: ["IPv6_address_literal"]
			},
			{
				name: "address_literal$subexpression$1",
				symbols: ["General_address_literal"]
			},
			{
				name: "address_literal",
				symbols: [
					{ literal: "[" },
					"address_literal$subexpression$1",
					{ literal: "]" }
				]
			},
			{
				name: "non_local_part",
				symbols: ["Domain"],
				postprocess: function(e) {
					return { DomainName: r(e[0]) };
				}
			},
			{
				name: "non_local_part",
				symbols: ["address_literal"],
				postprocess: function(e) {
					return { AddressLiteral: r(e[0]) };
				}
			},
			{
				name: "Mailbox",
				symbols: [
					"Local_part",
					{ literal: "@" },
					"non_local_part"
				],
				postprocess: function(e) {
					return {
						localPart: r(e[0]),
						domainPart: r(e[2])
					};
				}
			},
			{
				name: "Local_part",
				symbols: ["Dot_string"],
				postprocess: function(e) {
					return { DotString: r(e[0]) };
				}
			},
			{
				name: "Local_part",
				symbols: ["Quoted_string"],
				postprocess: function(e) {
					return { QuotedString: r(e[0]) };
				}
			},
			{
				name: "Dot_string$ebnf$1",
				symbols: []
			},
			{
				name: "Dot_string$ebnf$1$subexpression$1",
				symbols: [{ literal: "." }, "Atom"]
			},
			{
				name: "Dot_string$ebnf$1",
				symbols: ["Dot_string$ebnf$1", "Dot_string$ebnf$1$subexpression$1"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "Dot_string",
				symbols: ["Atom", "Dot_string$ebnf$1"]
			},
			{
				name: "Atom$ebnf$1",
				symbols: [/[0-9A-Za-z!#$%&'*+\-/=?^_`{|}~\u0080-\uFFFF/]/]
			},
			{
				name: "Atom$ebnf$1",
				symbols: ["Atom$ebnf$1", /[0-9A-Za-z!#$%&'*+\-/=?^_`{|}~\u0080-\uFFFF/]/],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "Atom",
				symbols: ["Atom$ebnf$1"]
			},
			{
				name: "Quoted_string$ebnf$1",
				symbols: []
			},
			{
				name: "Quoted_string$ebnf$1",
				symbols: ["Quoted_string$ebnf$1", "QcontentSMTP"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "Quoted_string",
				symbols: [
					"DQUOTE",
					"Quoted_string$ebnf$1",
					"DQUOTE"
				]
			},
			{
				name: "QcontentSMTP",
				symbols: ["qtextSMTP"]
			},
			{
				name: "QcontentSMTP",
				symbols: ["quoted_pairSMTP"]
			},
			{
				name: "quoted_pairSMTP",
				symbols: [{ literal: "\\" }, /[\x20-\x7e]/]
			},
			{
				name: "qtextSMTP",
				symbols: [/[\x20-\x21\x23-\x5b\x5d-\x7e\u0080-\uFFFF]/],
				postprocess: t
			},
			{
				name: "IPv4_address_literal$macrocall$2",
				symbols: [{ literal: "." }, "Snum"]
			},
			{
				name: "IPv4_address_literal$macrocall$1",
				symbols: [
					"IPv4_address_literal$macrocall$2",
					"IPv4_address_literal$macrocall$2",
					"IPv4_address_literal$macrocall$2"
				]
			},
			{
				name: "IPv4_address_literal",
				symbols: ["Snum", "IPv4_address_literal$macrocall$1"]
			},
			{
				name: "IPv6_address_literal$subexpression$1",
				symbols: [
					/[iI]/,
					/[pP]/,
					/[vV]/,
					{ literal: "6" },
					{ literal: ":" }
				],
				postprocess: function(e) {
					return e.join("");
				}
			},
			{
				name: "IPv6_address_literal",
				symbols: ["IPv6_address_literal$subexpression$1", "IPv6_addr"]
			},
			{
				name: "General_address_literal$ebnf$1",
				symbols: ["dcontent"]
			},
			{
				name: "General_address_literal$ebnf$1",
				symbols: ["General_address_literal$ebnf$1", "dcontent"],
				postprocess: (e) => e[0].concat([e[1]])
			},
			{
				name: "General_address_literal",
				symbols: [
					"Standardized_tag",
					{ literal: ":" },
					"General_address_literal$ebnf$1"
				]
			},
			{
				name: "Standardized_tag",
				symbols: ["Ldh_str"]
			},
			{
				name: "dcontent",
				symbols: [/[\x21-\x5a\x5e-\x7e]/],
				postprocess: t
			},
			{
				name: "Snum",
				symbols: ["DIGIT"]
			},
			{
				name: "Snum$subexpression$1",
				symbols: [/[1-9]/, "DIGIT"]
			},
			{
				name: "Snum",
				symbols: ["Snum$subexpression$1"]
			},
			{
				name: "Snum$subexpression$2",
				symbols: [
					{ literal: "1" },
					"DIGIT",
					"DIGIT"
				]
			},
			{
				name: "Snum",
				symbols: ["Snum$subexpression$2"]
			},
			{
				name: "Snum$subexpression$3",
				symbols: [
					{ literal: "2" },
					/[0-4]/,
					"DIGIT"
				]
			},
			{
				name: "Snum",
				symbols: ["Snum$subexpression$3"]
			},
			{
				name: "Snum$subexpression$4",
				symbols: [
					{ literal: "2" },
					{ literal: "5" },
					/[0-5]/
				]
			},
			{
				name: "Snum",
				symbols: ["Snum$subexpression$4"]
			},
			{
				name: "IPv6_addr",
				symbols: ["IPv6_full"]
			},
			{
				name: "IPv6_addr",
				symbols: ["IPv6_comp"]
			},
			{
				name: "IPv6_addr",
				symbols: ["IPv6v4_full"]
			},
			{
				name: "IPv6_addr",
				symbols: ["IPv6v4_comp"]
			},
			{
				name: "IPv6_hex",
				symbols: ["HEXDIG"]
			},
			{
				name: "IPv6_hex$subexpression$1",
				symbols: ["HEXDIG", "HEXDIG"]
			},
			{
				name: "IPv6_hex",
				symbols: ["IPv6_hex$subexpression$1"]
			},
			{
				name: "IPv6_hex$subexpression$2",
				symbols: [
					"HEXDIG",
					"HEXDIG",
					"HEXDIG"
				]
			},
			{
				name: "IPv6_hex",
				symbols: ["IPv6_hex$subexpression$2"]
			},
			{
				name: "IPv6_hex$subexpression$3",
				symbols: [
					"HEXDIG",
					"HEXDIG",
					"HEXDIG",
					"HEXDIG"
				]
			},
			{
				name: "IPv6_hex",
				symbols: ["IPv6_hex$subexpression$3"]
			},
			{
				name: "IPv6_full$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6_full$macrocall$1",
				symbols: [
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2",
					"IPv6_full$macrocall$2"
				]
			},
			{
				name: "IPv6_full",
				symbols: ["IPv6_hex", "IPv6_full$macrocall$1"]
			},
			{
				name: "IPv6_comp$ebnf$1$subexpression$1$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6_comp$ebnf$1$subexpression$1$macrocall$1",
				symbols: [
					"IPv6_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$1$subexpression$1$macrocall$2"
				]
			},
			{
				name: "IPv6_comp$ebnf$1$subexpression$1",
				symbols: ["IPv6_hex", "IPv6_comp$ebnf$1$subexpression$1$macrocall$1"]
			},
			{
				name: "IPv6_comp$ebnf$1",
				symbols: ["IPv6_comp$ebnf$1$subexpression$1"],
				postprocess: t
			},
			{
				name: "IPv6_comp$ebnf$1",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "IPv6_comp$string$1",
				symbols: [{ literal: ":" }, { literal: ":" }],
				postprocess: (e) => e.join("")
			},
			{
				name: "IPv6_comp$ebnf$2$subexpression$1$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6_comp$ebnf$2$subexpression$1$macrocall$1",
				symbols: [
					"IPv6_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6_comp$ebnf$2$subexpression$1$macrocall$2"
				]
			},
			{
				name: "IPv6_comp$ebnf$2$subexpression$1",
				symbols: ["IPv6_hex", "IPv6_comp$ebnf$2$subexpression$1$macrocall$1"]
			},
			{
				name: "IPv6_comp$ebnf$2",
				symbols: ["IPv6_comp$ebnf$2$subexpression$1"],
				postprocess: t
			},
			{
				name: "IPv6_comp$ebnf$2",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "IPv6_comp",
				symbols: [
					"IPv6_comp$ebnf$1",
					"IPv6_comp$string$1",
					"IPv6_comp$ebnf$2"
				]
			},
			{
				name: "IPv6v4_full$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6v4_full$macrocall$1",
				symbols: [
					"IPv6v4_full$macrocall$2",
					"IPv6v4_full$macrocall$2",
					"IPv6v4_full$macrocall$2",
					"IPv6v4_full$macrocall$2",
					"IPv6v4_full$macrocall$2"
				]
			},
			{
				name: "IPv6v4_full",
				symbols: [
					"IPv6_hex",
					"IPv6v4_full$macrocall$1",
					{ literal: ":" },
					"IPv4_address_literal"
				]
			},
			{
				name: "IPv6v4_comp$ebnf$1$subexpression$1$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6v4_comp$ebnf$1$subexpression$1$macrocall$1",
				symbols: [
					"IPv6v4_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6v4_comp$ebnf$1$subexpression$1$macrocall$2",
					"IPv6v4_comp$ebnf$1$subexpression$1$macrocall$2"
				]
			},
			{
				name: "IPv6v4_comp$ebnf$1$subexpression$1",
				symbols: ["IPv6_hex", "IPv6v4_comp$ebnf$1$subexpression$1$macrocall$1"]
			},
			{
				name: "IPv6v4_comp$ebnf$1",
				symbols: ["IPv6v4_comp$ebnf$1$subexpression$1"],
				postprocess: t
			},
			{
				name: "IPv6v4_comp$ebnf$1",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "IPv6v4_comp$string$1",
				symbols: [{ literal: ":" }, { literal: ":" }],
				postprocess: (e) => e.join("")
			},
			{
				name: "IPv6v4_comp$ebnf$2$subexpression$1$macrocall$2",
				symbols: [{ literal: ":" }, "IPv6_hex"]
			},
			{
				name: "IPv6v4_comp$ebnf$2$subexpression$1$macrocall$1",
				symbols: [
					"IPv6v4_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6v4_comp$ebnf$2$subexpression$1$macrocall$2",
					"IPv6v4_comp$ebnf$2$subexpression$1$macrocall$2"
				]
			},
			{
				name: "IPv6v4_comp$ebnf$2$subexpression$1",
				symbols: [
					"IPv6_hex",
					"IPv6v4_comp$ebnf$2$subexpression$1$macrocall$1",
					{ literal: ":" }
				]
			},
			{
				name: "IPv6v4_comp$ebnf$2",
				symbols: ["IPv6v4_comp$ebnf$2$subexpression$1"],
				postprocess: t
			},
			{
				name: "IPv6v4_comp$ebnf$2",
				symbols: [],
				postprocess: () => null
			},
			{
				name: "IPv6v4_comp",
				symbols: [
					"IPv6v4_comp$ebnf$1",
					"IPv6v4_comp$string$1",
					"IPv6v4_comp$ebnf$2",
					"IPv4_address_literal"
				]
			},
			{
				name: "DIGIT",
				symbols: [/[0-9]/],
				postprocess: t
			},
			{
				name: "ALPHA_DIGIT_U",
				symbols: [/[0-9A-Za-z\u0080-\uFFFF]/],
				postprocess: t
			},
			{
				name: "ALPHA_DIGIT",
				symbols: [/[0-9A-Za-z]/],
				postprocess: t
			},
			{
				name: "ALPHA_DIG_DASH",
				symbols: [/[-0-9A-Za-z]/],
				postprocess: t
			},
			{
				name: "ALPHA_DIG_DASH_U",
				symbols: [/[-0-9A-Za-z\u0080-\uFFFF]/],
				postprocess: t
			},
			{
				name: "HEXDIG",
				symbols: [/[0-9A-Fa-f]/],
				postprocess: t
			},
			{
				name: "DQUOTE",
				symbols: [{ literal: "\"" }],
				postprocess: t
			}
		],
		ParserStart: "Reverse_path"
	};
})), 
// node_modules/smtp-address-parser/dist/lib/index.js
iE = /* @__PURE__ */ e(((e, t, n) => {
	var r = n && n.__importDefault || function(e) {
		return e && e.__esModule ? e : { default: e };
	};
	Object.defineProperty(e, "__esModule", { value: !0 }), e.canonicalize = e.canonicalize_quoted_string = e.normalize = e.normalize_dot_string = e.parse = void 0;
	var i = nE(), a = r(rE());
	a.default.ParserStart = "Mailbox";
	var o = i.Grammar.fromCompiled(a.default);
	function s(e) {
		let t = new i.Parser(o);
		if (t.feed(e), t.results.length !== 1) throw Error("address parsing failed: ambiguous grammar");
		return t.results[0];
	}
	function c(e) {
		return (function() {
			let t = e.indexOf("+");
			return t === -1 ? e : e.substr(0, t);
		})().replace(/\./g, "").toLowerCase();
	}
	function l(e) {
		return `"${e.substr(1).substr(0, e.length - 2).replace(/(?:\\(.))/g, "$1").replace(/(?:(["\\]))/g, "\\$1")}"`;
	}
	e.parse = s, e.normalize_dot_string = c, e.normalize = function(e) {
		let t = s(e), n = t.domainPart.AddressLiteral ?? t.domainPart.DomainName.toLowerCase();
		return `${t.localPart.QuotedString ?? c(t.localPart.DotString)}@${n}`;
	}, e.canonicalize_quoted_string = l, e.canonicalize = function(e) {
		let t = s(e), n = t.domainPart.AddressLiteral ?? t.domainPart.DomainName.toLowerCase();
		return `${t.localPart.QuotedString ? l(t.localPart.QuotedString) : t.localPart.DotString}@${n}`;
	};
})), 
// node_modules/json-schema-library/dist/module/lib/validation/format.js
aE = /* @__PURE__ */ n(tE()), oE = iE(), sE = /* @__PURE__ */ RegExp("^([0-9]+)-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])[Tt]([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\\.[0-9]+)?(([Zz])|([\\+|\\-]([01][0-9]|2[0-3]):[0-5][0-9]))$"), cE = /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/, lE = /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i, uE = /^(?=.{1,255}$)[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?(?:\.[0-9A-Za-z](?:(?:[0-9A-Za-z]|-){0,61}[0-9A-Za-z])?)*\.?$/, dE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/, fE = /^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, pE = [
	0,
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], mE = /^(?:\/(?:[^~/]|~0|~1)*)*$/, hE = /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/, gE = /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i, _E = /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i, vE = {
	date: (e, t, n, r) => {
		if (typeof n != "string" || n === "") return;
		let i = n.match(dE);
		if (!i) return e.errors.formatDateTimeError({
			value: n,
			pointer: r,
			schema: t
		});
		let a = +i[1], o = +i[2], s = +i[3], c = a % 4 == 0 && (a % 100 != 0 || a % 400 == 0);
		if (!(o >= 1 && o <= 12 && s >= 1 && s <= (o == 2 && c ? 29 : pE[o]))) return e.errors.formatDateError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	"date-time": (e, t, n, r) => {
		if (typeof n == "string" && n !== "") return n === "" || sE.test(n) ? new Date(n).toString() === "Invalid Date" ? e.errors.formatDateTimeError({
			value: n,
			pointer: r,
			schema: t
		}) : void 0 : e.errors.formatDateTimeError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	email: (e, t, n, r) => {
		if (typeof n != "string" || n === "") return;
		if (n[0] === "\"") return e.errors.formatEmailError({
			value: n,
			pointer: r,
			schema: t
		});
		let [i, a, ...o] = n.split("@");
		if (!i || !a || o.length !== 0 || i.length > 64 || a.length > 253 || i[0] === "." || i.endsWith(".") || i.includes("..") || !/^[a-z0-9.-]+$/i.test(a) || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(i) || !a.split(".").every((e) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i.test(e))) return e.errors.formatEmailError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	"idn-email": (e, t, n, r) => {
		if (typeof n == "string" && n !== "") try {
			(0, oE.parse)(n);
		} catch {
			return e.errors.formatEmailError({
				value: n,
				pointer: r,
				schema: t
			});
		}
	},
	hostname: (e, t, n, r) => {
		if (typeof n == "string" && !(n === "" || uE.test(n))) return e.errors.formatHostnameError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	ipv4: (e, t, n, r) => {
		if (typeof n == "string" && n !== "") {
			if (n && n[0] === "0") return e.errors.formatIPV4LeadingZeroError({
				value: n,
				pointer: r,
				schema: t
			});
			if (!(n.length <= 15 && cE.test(n))) return e.errors.formatIPV4Error({
				value: n,
				pointer: r,
				schema: t
			});
		}
	},
	ipv6: (e, t, n, r) => {
		if (typeof n == "string" && n !== "") {
			if (n && n[0] === "0") return e.errors.formatIPV6LeadingZeroError({
				value: n,
				pointer: r,
				schema: t
			});
			if (!(n.length <= 45 && lE.test(n))) return e.errors.formatIPV6Error({
				value: n,
				pointer: r,
				schema: t
			});
		}
	},
	"json-pointer": (e, t, n, r) => {
		if (typeof n == "string" && n !== "" && !mE.test(n)) return e.errors.formatJsonPointerError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	"relative-json-pointer": (e, t, n, r) => {
		if (typeof n == "string" && n !== "" && !hE.test(n)) return e.errors.formatJsonPointerError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	regex: (e, t, n, r) => {
		if (typeof n == "string" && /\\Z$/.test(n) === !1) {
			try {
				new RegExp(n);
				return;
			} catch {}
			return e.errors.formatRegExError({
				value: n,
				pointer: r,
				schema: t
			});
		}
		if (!(typeof n == "object" || typeof n == "number" || Array.isArray(n))) return e.errors.formatRegExError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	time: (e, t, n, r) => {
		if (typeof n == "string" && n !== "") return n.match(fE) ? void 0 : e.errors.formatDateTimeError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	uri: (e, t, n, r) => {
		if (typeof n == "string" && n !== "" && !aE.default.isUri(n)) return e.errors.formatURIError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	"uri-reference": (e, t, n, r) => {
		if (typeof n == "string" && n !== "" && !gE.test(n)) return e.errors.formatURIReferenceError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	"uri-template": (e, t, n, r) => {
		if (typeof n == "string" && n !== "" && !_E.test(n)) return e.errors.formatURITemplateError({
			value: n,
			pointer: r,
			schema: t
		});
	},
	url: (e, t, n, r) => {
		if (!(n === "" || aE.default.isWebUri(n))) return e.errors.formatURLError({
			value: n,
			pointer: r,
			schema: t
		});
	}
}, 
// node_modules/json-schema-library/dist/module/lib/getSchema.js
yE = {};
function bE(e, t = yE) {
	let { pointer: n = "#", data: r, schema: i = e.rootSchema, withSchemaWarning: a = !1 } = t, o = CC.default.split(n), s = xE(e, e.resolveRef(i), o, "#", r);
	if (a || s?.code !== "schema-warning") return s;
}
function xE(e, t, n, r, i = yE) {
	if (n.length === 0) return e.resolveRef(t);
	let a = n.shift();
	return t = e.step(a, t, i, r), a9(t) ? t : (i = i[a], xE(e, t, n, `${r}/${a}`, i));
}
// node_modules/json-schema-library/dist/module/lib/getTemplate.js
var SE = r9.templateDefaultOptions, CE;
function wE(e, t) {
	let { $ref: n } = e;
	return n == null || (CE[t] == null || CE[t][n] == null ? 0 : CE[t][n]) < r9.GET_TEMPLATE_RECURSION_LIMIT;
}
function TE(e, t, n) {
	let { $ref: r } = t;
	return r == null ? t : (CE[n] = CE[n] || {}, CE[n][r] = CE[n][r] || 0, CE[n][r] += 1, e.resolveRef(t));
}
function EE(e, t, n, r, i) {
	if (K(t) !== "object") return Object.assign({ pointer: r }, t);
	if (wE(t, r) === !1 && n == null) return !1;
	let a = TS(TE(e, t, r));
	if (Array.isArray(t.anyOf) && t.anyOf.length > 0) {
		if (wE(t.anyOf[0], `${r}/anyOf/0`)) {
			let n = TE(e, t.anyOf[0], `${r}/anyOf/0`);
			a = m9(a, n), a.pointer = t.anyOf[0].$ref || a.pointer;
		}
		delete a.anyOf;
	}
	if (Array.isArray(t.allOf) && t.allOf.map((e, t) => wE(e, `${r}/allOf/${t}`)).reduceRight((e, t) => e && t, !0)) {
		let o = [], s = TS(n);
		for (let n = 0; n < t.allOf.length; n += 1) o.push(tC(e, t.allOf[n], s)), s = tD(e, s, {
			type: t.type,
			...o[n]
		}, `${r}/allOf/${n}`, i);
		let c = rC(e, { allOf: o });
		c && (a = _9(a, c));
	}
	return a.pointer = a.pointer || t.$ref || r, a;
}
var eD = (e) => e && typeof e == "object";
function tD(e, t, n, r, i) {
	if (n == null) throw Error(`getTemplate: missing schema for data: ${JSON.stringify(t)}`);
	if (r == null) throw Error("Missing pointer");
	let a = EE(e, n, t, r, i);
	if (!eD(a)) return;
	if (r = a.pointer, a?.const) return a.const;
	if (Array.isArray(a.oneOf)) {
		if ((
		// node_modules/json-schema-library/dist/module/lib/utils/isEmpty.js
		function(e) {
			switch (K(e)) {
				case "string":
				case "array": return e?.length === 0;
				case "null":
				case "undefined": return !0;
				case "object": return Object.keys(e).length === 0;
				default: return !1;
			}
		})(t)) {
			let e = a.oneOf[0].type || a.type || a.const && typeof a.const || K(t);
			a = {
				...a.oneOf[0],
				type: e
			};
		} else {
			let n = u9(e, t, a);
			if (a9(n)) {
				if (t != null && i.removeInvalidData !== !0) return t;
				a = a.oneOf[0], t = void 0;
			} else n.type = n.type ?? a.type, a = n;
		}
	}
	if (!eD(a) || a.type == null) return;
	if (t instanceof File) return t;
	let o = Array.isArray(a.type) ? function(e, t, n) {
		if (t == null) {
			if (n != null) {
				let t = K(n);
				if (e.includes(t)) return t;
			}
			return e[0];
		}
		let r = K(t);
		return e.includes(r) ? r : e[0];
	}(a.type, t, a.default) : a.type, s = K(t);
	return t != null && s !== o && (s !== "number" || o !== "integer") && (t = function(e, t) {
		if (e === "string") return JSON.stringify(t);
		if (typeof t != "string") return null;
		try {
			if (typeof (t = JSON.parse(t)) === e) return t;
		} catch {}
		return null;
	}(o, t)), nD[o] == null ? i.removeInvalidData ? void 0 : t : nD[o](e, a, t, r, i);
}
var nD = {
	null: (e, t, n) => rD(t, n, null),
	string: (e, t, n) => rD(t, n, ""),
	number: (e, t, n) => rD(t, n, 0),
	integer: (e, t, n) => rD(t, n, 0),
	boolean: (e, t, n) => rD(t, n, !1),
	object: (e, t, n, r, i) => {
		let a = t.default === void 0 ? {} : t.default, o = {}, s = i.extendDefaults === !1 && t.default !== void 0 ? [] : t.required ?? [];
		t.properties && Object.keys(t.properties).forEach((c) => {
			let l = n == null || n[c] == null ? a[c] : n[c], u = s.includes(c);
			(l != null || u || i.addOptionalProps) && (o[c] = tD(e, l, t.properties[c], `${r}/properties/${c}`, i));
		});
		let c = sC(e, t, o);
		if (c) {
			c = _9(t, c), delete c.dependencies;
			let a = tD(e, n, c, `${r}/dependencies`, i);
			Object.assign(o, a);
		}
		n && (i.removeInvalidData === !0 && (t.additionalProperties === !1 || K(t.additionalProperties) === "object") ? K(t.additionalProperties) === "object" && Object.keys(n).forEach((r) => {
			o[r] == null && e.isValid(n[r], t.additionalProperties) && (o[r] = n[r]);
		}) : Object.keys(n).forEach((e) => o[e] == null && (o[e] = n[e])));
		let l = ES(e, t, o);
		if (l) {
			let t = tD(e, o, {
				type: "object",
				...l
			}, r, i);
			Object.assign(o, t);
		}
		return o;
	},
	array: (e, t, n, r, i) => {
		if (t.items == null) return n || [];
		let a = t.default === void 0 ? [] : t.default, o = n || a, s = i.extendDefaults === !1 && t.default !== void 0 ? 0 : t.minItems || 0;
		if (Array.isArray(t.items)) {
			for (let n = 0, c = Math.max(s ?? 0, t.items?.length ?? 0); n < c; n += 1) o[n] = tD(e, o[n] == null ? a[n] : o[n], t.items[n], `${r}/items/${n}`, i);
			return o;
		}
		if (K(t.items) !== "object") return o;
		let c = EE(e, t.items, n, r, i);
		if (c === !1) return o;
		if (r = c.pointer || r, c.oneOf && o.length === 0) {
			let t = c.oneOf[0];
			for (let n = 0; n < s; n += 1) o[n] = tD(e, o[n] == null ? a[n] : o[n], t, `${r}/oneOf/0`, i);
			return o;
		}
		if (c.oneOf && o.length > 0) {
			let t = Math.max(s, o.length);
			for (let n = 0; n < t; n += 1) {
				let t = o[n] == null ? a[n] : o[n], s = u9(e, t, c);
				s == null || a9(s) ? t != null && i.removeInvalidData !== !0 ? o[n] = t : (t = void 0, s = c.oneOf[0], o[n] = tD(e, t, s, `${r}/oneOf/${n}`, i)) : o[n] = tD(e, t, s, `${r}/oneOf/${n}`, i);
			}
			return o;
		}
		if (c.type) {
			for (let t = 0, n = Math.max(s, o.length); t < n; t += 1) o[t] = tD(e, o[t] == null ? a[t] : o[t], c, `${r}/items`, i);
			return o;
		}
		return o;
	}
};
function rD(e, t, n) {
	return t ?? (e.const ? e.const : e.default === void 0 && Array.isArray(e.enum) ? e.enum[0] : e.default === void 0 ? n : e.default);
}
var iD = (e, t, n = e.rootSchema, r) => (CE = {}, r ? tD(e, t, n, "#", {
	...SE,
	...r
}) : tD(e, t, n, "#", SE));
// node_modules/json-schema-library/dist/module/lib/isValid.js
function aD(e, t, n = e.rootSchema, r = "#") {
	return e.validate(t, n, r).length === 0;
}
// node_modules/json-schema-library/dist/module/lib/utils/punycode.ucs2decode.js
function oD(e) {
	let t = [], n = 0, r = e.length;
	for (; n < r;) {
		let i = e.charCodeAt(n++);
		if (i >= 55296 && i <= 56319 && n < r) {
			let r = e.charCodeAt(n++);
			(r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
		} else t.push(i);
	}
	return t;
}
// node_modules/json-schema-library/dist/module/lib/utils/getPrecision.js
function sD(e) {
	let t = `${e}`, n = t.indexOf(".");
	return n === -1 ? 0 : t.length - (n + 1);
}
// node_modules/json-schema-library/dist/module/lib/validation/keyword.js
var cD = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t) => {
	t.exports = function e(t, n) {
		if (t === n) return !0;
		if (t && n && typeof t == "object" && typeof n == "object") {
			if (t.constructor !== n.constructor) return !1;
			var r, i, a;
			if (Array.isArray(t)) {
				if ((r = t.length) != n.length) return !1;
				for (i = r; i-- !== 0;) if (!e(t[i], n[i])) return !1;
				return !0;
			}
			if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
			if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
			if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
			if (a = Object.keys(t), (r = a.length) !== Object.keys(n).length) return !1;
			for (i = r; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(n, a[i])) return !1;
			for (i = r; i-- !== 0;) {
				var o = a[i];
				if (!e(t[o], n[o])) return !1;
			}
			return !0;
		}
		return t !== t && n !== n;
	};
})))()), lD = Object.prototype.hasOwnProperty, uD = (e, t) => !(e[t] === void 0 || !lD.call(e, t)), dD = {
	additionalProperties: (e, t, n, r) => {
		if (t.additionalProperties === !0 || t.additionalProperties == null || K(t.patternProperties) === "object" && t.additionalProperties === !1) return;
		let i = [], a = Object.keys(n).filter((e) => r9.propertyBlacklist.includes(e) === !1), o = Object.keys(t.properties || {});
		if (K(t.patternProperties) === "object") {
			let e = Object.keys(t.patternProperties).map((e) => new RegExp(e));
			a = a.filter((t) => {
				for (let n = 0; n < e.length; n += 1) if (e[n].test(t)) return !1;
				return !0;
			});
		}
		for (let s = 0, c = a.length; s < c; s += 1) {
			let c = a[s];
			if (o.indexOf(c) === -1) {
				let l = oC(t.additionalProperties);
				if (l && Array.isArray(t.additionalProperties.oneOf)) {
					let l = e.resolveOneOf(n[c], t.additionalProperties, `${r}/${c}`);
					a9(l) ? i.push(e.errors.additionalPropertiesError({
						pointer: r,
						schema: t.additionalProperties,
						value: n,
						property: a[s],
						properties: o,
						errors: l.data.errors
					})) : i.push(...e.validate(n[c], l, r));
				} else l ? i.push(...e.validate(n[c], t.additionalProperties, `${r}/${c}`)) : i.push(e.errors.noAdditionalPropertiesError({
					pointer: r,
					schema: t,
					value: n,
					property: a[s],
					properties: o
				}));
			}
		}
		return i;
	},
	allOf: iC,
	anyOf: dC,
	dependencies: cC,
	enum: (e, t, n, r) => {
		let i = K(n);
		if (i === "object" || i === "array") {
			let e = JSON.stringify(n);
			for (let n = 0; n < t.enum.length; n += 1) if (JSON.stringify(t.enum[n]) === e) return;
		} else if (t.enum.includes(n)) return;
		return e.errors.enumError({
			pointer: r,
			schema: t,
			value: n,
			values: t.enum
		});
	},
	format: (e, t, n, r) => {
		if (e.validateFormat[t.format]) return e.validateFormat[t.format](e, t, n, r);
	},
	items: (e, t, n, r) => {
		if (t.items === !1) return Array.isArray(n) && n.length === 0 ? void 0 : e.errors.invalidDataError({
			pointer: r,
			value: n,
			schema: t
		});
		let i = [];
		for (let a = 0; a < n.length; a += 1) {
			let o = n[a], s = e.step(a, t, n, r);
			if (a9(s)) return [s];
			let c = e.validate(o, s, `${r}/${a}`);
			i.push(...c);
		}
		return i;
	},
	maximum: (e, t, n, r) => {
		if (!isNaN(t.maximum)) {
			if (t.maximum && t.maximum < n) return e.errors.maximumError({
				maximum: t.maximum,
				length: n,
				value: n,
				pointer: r,
				schema: t
			});
			if (t.maximum && t.exclusiveMaximum === !0 && t.maximum === n) return e.errors.maximumError({
				maximum: t.maximum,
				length: n,
				pointer: r,
				schema: t,
				value: n
			});
		}
	},
	maxItems: (e, t, n, r) => {
		if (!isNaN(t.maxItems) && t.maxItems < n.length) return e.errors.maxItemsError({
			maximum: t.maxItems,
			length: n.length,
			schema: t,
			value: n,
			pointer: r
		});
	},
	maxLength: (e, t, n, r) => {
		if (isNaN(t.maxLength)) return;
		let i = oD(n).length;
		if (t.maxLength < i) return e.errors.maxLengthError({
			maxLength: t.maxLength,
			length: i,
			pointer: r,
			schema: t,
			value: n
		});
	},
	maxProperties: (e, t, n, r) => {
		let i = Object.keys(n).length;
		if (isNaN(t.maxProperties) === !1 && t.maxProperties < i) return e.errors.maxPropertiesError({
			maxProperties: t.maxProperties,
			length: i,
			pointer: r,
			schema: t,
			value: n
		});
	},
	minLength: (e, t, n, r) => {
		if (isNaN(t.minLength)) return;
		let i = oD(n).length;
		if (t.minLength > i) return t.minLength === 1 ? e.errors.minLengthOneError({
			minLength: t.minLength,
			length: i,
			pointer: r,
			schema: t,
			value: n
		}) : e.errors.minLengthError({
			minLength: t.minLength,
			length: i,
			pointer: r,
			schema: t,
			value: n
		});
	},
	minimum: (e, t, n, r) => {
		if (!isNaN(t.minimum) && (t.minimum > n || t.exclusiveMinimum === !0 && t.minimum === n)) return e.errors.minimumError({
			minimum: t.minimum,
			length: n,
			pointer: r,
			schema: t,
			value: n
		});
	},
	minItems: (e, t, n, r) => {
		if (!isNaN(t.minItems) && t.minItems > n.length) return t.minItems === 1 ? e.errors.minItemsOneError({
			minItems: t.minItems,
			length: n.length,
			pointer: r,
			schema: t,
			value: n
		}) : e.errors.minItemsError({
			minItems: t.minItems,
			length: n.length,
			pointer: r,
			schema: t,
			value: n
		});
	},
	minProperties: (e, t, n, r) => {
		if (isNaN(t.minProperties)) return;
		let i = Object.keys(n).length;
		if (t.minProperties > i) return e.errors.minPropertiesError({
			minProperties: t.minProperties,
			length: i,
			pointer: r,
			schema: t,
			value: n
		});
	},
	multipleOf: (e, t, n, r) => {
		if (isNaN(t.multipleOf) || typeof n != "number") return;
		let i = sD(n), a = sD(t.multipleOf);
		if (i > a) return e.errors.multipleOfError({
			multipleOf: t.multipleOf,
			value: n,
			pointer: r,
			schema: t
		});
		let o = 10 ** a;
		if (Math.round(n * o) % Math.round(t.multipleOf * o) / o !== 0) return e.errors.multipleOfError({
			multipleOf: t.multipleOf,
			value: n,
			pointer: r,
			schema: t
		});
	},
	not: (e, t, n, r) => {
		let i = [];
		return e.validate(n, t.not, r).length === 0 && i.push(e.errors.notError({
			value: n,
			not: t.not,
			pointer: r,
			schema: t
		})), i;
	},
	oneOf: d9,
	pattern: (e, t, n, r) => {
		if (new RegExp(t.pattern, "u").test(n) === !1) return e.errors.patternError({
			pattern: t.pattern,
			description: t.patternExample || t.pattern,
			received: n,
			schema: t,
			value: n,
			pointer: r
		});
	},
	patternProperties: (e, t, n, r) => {
		let i = t.properties || {}, a = t.patternProperties;
		if (K(a) !== "object") return;
		let o = [], s = Object.keys(n), c = Object.keys(a).map((e) => ({
			regex: new RegExp(e),
			patternSchema: a[e]
		}));
		return s.forEach((s) => {
			let l = !1;
			for (let t = 0, i = c.length; t < i; t += 1) if (c[t].regex.test(s)) {
				l = !0;
				let i = e.validate(n[s], c[t].patternSchema, `${r}/${s}`);
				i && i.length > 0 && o.push(...i);
			}
			i[s] || l === !1 && t.additionalProperties === !1 && o.push(e.errors.patternPropertiesError({
				key: s,
				pointer: r,
				schema: t,
				value: n,
				patterns: Object.keys(a).join(",")
			}));
		}), o;
	},
	properties: (e, t, n, r) => {
		let i = [], a = Object.keys(t.properties || {});
		for (let o = 0; o < a.length; o += 1) {
			let s = a[o];
			if (uD(n, s)) {
				let a = e.step(s, t, n, r), o = e.validate(n[s], a, `${r}/${s}`);
				i.push(...o);
			}
		}
		return i;
	},
	propertiesRequired: (e, t, n, r) => {
		let i = [], a = Object.keys(t.properties || {});
		for (let o = 0; o < a.length; o += 1) {
			let s = a[o];
			if (n[s] === void 0) i.push(e.errors.requiredPropertyError({
				key: s,
				pointer: r,
				schema: t,
				value: n
			}));
			else {
				let a = e.step(s, t, n, r), o = e.validate(n[s], a, `${r}/${s}`);
				i.push(...o);
			}
		}
		return i;
	},
	required: (e, t, n, r) => {
		if (Array.isArray(t.required) !== !1) return t.required.map((i) => {
			if (!uD(n, i)) return e.errors.requiredPropertyError({
				key: i,
				pointer: r,
				schema: t,
				value: n
			});
		});
	},
	requiredNotEmpty: (e, t, n, r) => {
		if (Array.isArray(t.required) !== !1) return t.required.map((i) => {
			if (n[i] == null || n[i] === "") return e.errors.valueNotEmptyError({
				property: i,
				pointer: `${r}/${i}`,
				schema: t,
				value: n
			});
		});
	},
	uniqueItems: (e, t, n, r) => {
		if ((Array.isArray(n) && t.uniqueItems) === !1) return;
		let i = [], a = [];
		return n.forEach((o, s) => {
			for (let c = s + 1; c < n.length; c += 1) (0, cD.default)(o, n[c]) && !i.includes(c) && (a.push(e.errors.uniqueItemsError({
				pointer: `${r}/${c}`,
				duplicatePointer: `${r}/${s}`,
				arrayPointer: r,
				value: JSON.stringify(o),
				schema: t
			})), i.push(c));
		}), a;
	}
};
// node_modules/json-schema-library/dist/module/lib/createSchemaOf.js
function fD(e) {
	if (e === void 0) return;
	let t = { type: K(e) };
	return t.type === "object" && oC(e) && (t.properties = {}, Object.keys(e).forEach((n) => t.properties[n] = fD(e[n]))), t.type === "array" && Array.isArray(e) && (t.items = e.length === 1 ? fD(e[0]) : e.map(fD)), t;
}
// node_modules/json-schema-library/dist/module/lib/step.js
var pD = {
	array: (e, t, n, r, i) => {
		let a = r?.[t], o = K(n.items);
		if (o === "object") return gC(e, n.items, a, `${i}/${t}`) || e.resolveRef(n.items);
		if (o === "array") {
			if (n.items[t] === !0) return fD(a);
			if (n.items[t] === !1) return e.errors.invalidDataError({
				key: t,
				value: a,
				pointer: i,
				schema: n
			});
			if (n.items[t]) return e.resolveRef(n.items[t]);
			if (n.additionalItems === !1) return e.errors.additionalItemsError({
				key: t,
				value: a,
				pointer: i,
				schema: n
			});
			if (n.additionalItems === !0 || n.additionalItems === void 0) return fD(a);
			if (K(n.additionalItems) === "object") return n.additionalItems;
			throw Error(`Invalid schema ${JSON.stringify(n, null, 2)} for ${JSON.stringify(r, null, 2)}`);
		}
		return n.additionalItems !== !1 && a ? fD(a) : /* @__PURE__ */ Error(`Invalid array schema for ${t} at ${i}`);
	},
	object: (e, t, n, r, i) => {
		n = gC(e, n, r, i);
		let a = n?.properties?.[t];
		if (a !== void 0) {
			if (a === !1) return e.errors.forbiddenPropertyError({
				property: t,
				value: r,
				pointer: i,
				schema: n
			});
			if (a === !0) return fD(r?.[t]);
			let o = e.resolveRef(a);
			if (a9(o)) return o;
			if (o && Array.isArray(o.oneOf)) {
				let n = e.resolveOneOf(r[t], o, `${i}/${t}`);
				for (let e in o) e !== "oneOf" && n[e] === void 0 && (n[e] = o[e]);
				return n;
			}
			if (o) return o;
		}
		let { patternProperties: o } = n;
		if (K(o) === "object") {
			let e, n = Object.keys(o);
			for (let r = 0, i = n.length; r < i; r += 1) if (e = new RegExp(n[r]), e.test(t)) return o[n[r]];
		}
		let { additionalProperties: s } = n;
		return K(s) === "object" ? n.additionalProperties : r && (s === void 0 || s === !0) ? fD(r[t]) : e.errors.unknownPropertyError({
			property: t,
			value: r,
			pointer: `${i}`,
			schema: n
		});
	}
};
function mD(e, t, n, r, i = "#") {
	let a = K(r), o = n.type ?? a;
	if (Array.isArray(o)) {
		if (!o.includes(a)) return e.errors.typeError({
			value: r,
			pointer: i,
			expected: n.type,
			received: a,
			schema: n
		});
		o = a;
	}
	let s = pD[o];
	if (s) {
		let a = s(e, `${t}`, n, r, i);
		return a === void 0 ? e.errors.schemaWarning({
			pointer: i,
			value: r,
			schema: n,
			key: t
		}) : a;
	}
	return /* @__PURE__ */ Error(`Unsupported schema type ${n.type} for key ${t}`);
}
// node_modules/json-schema-library/dist/module/lib/getChildSchemaSelection.js
function hD(e, t, n = e.rootSchema) {
	if (n.oneOf) return n.oneOf.map((t) => e.resolveRef(t));
	if (n.items?.oneOf) return n.items.oneOf.map((t) => e.resolveRef(t));
	let r = e.step(t, n, {}, "#");
	return a9(r) ? r : [r];
}
function gD(e, t, n = e.rootSchema, r = "#") {
	if (n = e.resolveRef(n), K(n) === "boolean") return n ? [] : [e.errors.invalidDataError({
		pointer: r,
		schema: n,
		value: t
	})];
	if (a9(n)) return [n];
	if (n.const !== void 0) return (0, cD.default)(n.const, t) ? [] : [e.errors.constError({
		pointer: r,
		schema: n,
		value: t,
		expected: n.const
	})];
	let i = (
	// node_modules/json-schema-library/dist/module/lib/validate.js
	function(e, t) {
		let n = K(e);
		return n === "number" && (t === "integer" || Array.isArray(t) && t.includes("integer")) ? Number.isInteger(e) || isNaN(e) ? "integer" : "number" : n;
	})(t, n.type), a = n.type || i;
	return i !== a && (!Array.isArray(a) || !a.includes(i)) ? [e.errors.typeError({
		pointer: r,
		schema: n,
		value: t,
		received: i,
		expected: a
	})] : e.validateType[i] == null ? [e.errors.invalidTypeError({
		pointer: r,
		schema: n,
		value: t,
		receivedType: i
	})] : n9(e.validateType[i](e, n, t, r)).filter(o9);
}
// node_modules/json-schema-library/dist/module/lib/draft04/index.js
var _D = {
	typeKeywords: {
		array: [
			"allOf",
			"anyOf",
			"enum",
			"items",
			"maxItems",
			"minItems",
			"not",
			"oneOf",
			"uniqueItems"
		],
		boolean: [
			"enum",
			"not",
			"allOf",
			"anyOf",
			"oneOf"
		],
		object: [
			"additionalProperties",
			"dependencies",
			"enum",
			"format",
			"minProperties",
			"maxProperties",
			"patternProperties",
			"properties",
			"required",
			"not",
			"oneOf",
			"allOf",
			"anyOf"
		],
		string: [
			"allOf",
			"anyOf",
			"enum",
			"format",
			"maxLength",
			"minLength",
			"not",
			"oneOf",
			"pattern"
		],
		number: [
			"allOf",
			"anyOf",
			"enum",
			"format",
			"maximum",
			"minimum",
			"multipleOf",
			"not",
			"oneOf"
		],
		null: [
			"allOf",
			"anyOf",
			"enum",
			"format",
			"not",
			"oneOf"
		]
	},
	validateKeyword: dD,
	validateType: {
		array: (e, t, n, r) => e.typeKeywords.array.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		object: (e, t, n, r) => e.typeKeywords.object.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		string: (e, t, n, r) => e.typeKeywords.string.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		integer: (e, t, n, r) => e.typeKeywords.number.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		number: (e, t, n, r) => e.typeKeywords.number.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		boolean: (e, t, n, r) => e.typeKeywords.boolean.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
		null: (e, t, n, r) => e.typeKeywords.null.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r))
	},
	validateFormat: vE,
	errors: eE,
	addRemoteSchema: vC,
	compileSchema: function(e, t, n = t, r = !1) {
		if (!t || t[CT] !== void 0) return t;
		let i = {
			ids: {},
			remotes: e.remotes
		}, a = JSON.stringify(t), o = JSON.parse(a);
		if (Object.defineProperty(o, CT, {
			enumerable: !1,
			value: !0
		}), Object.defineProperty(o, "getRef", {
			enumerable: !1,
			value: ST.bind(null, i, o)
		}), r === !1 && a.includes("$ref") === !1) return o;
		t !== n && Object.defineProperty(o, "definitions", {
			enumerable: !1,
			value: Object.assign({}, n.definitions, n.$defs, t.definitions, t.$defs)
		});
		let s = {}, c = () => o;
		return dT(o, (e, t) => {
			if (e.id) {
				if (e.id.startsWith("http") && /(allOf|anyOf|oneOf)\/\d+$/.test(t)) {
					let n = t.replace(/\/(allOf|anyOf|oneOf)\/\d+$/, "");
					e.id = (0, CC.get)(o, n).id ?? e.id;
				}
				i.ids[e.id.replace(TT, "")] = t;
			}
			t = `#${t}`.replace(/##+/, "#");
			let n = t.replace(/\/[^/]+$/, ""), r = t.replace(/\/[^/]+\/[^/]+$/, ""), a = _T(s[n] || s[r], e.id);
			s[t] = a, i.ids[a] ?? (i.ids[a] = t), e.$ref && !e[wT] && (Object.defineProperty(e, wT, {
				enumerable: !1,
				value: _T(a, e.$ref)
			}), Object.defineProperty(e, "getRoot", {
				enumerable: !1,
				value: c
			}));
		}), o;
	},
	createSchemaOf: fD,
	each: ET,
	eachSchema: dT,
	getChildSchemaSelection: hD,
	getSchema: bE,
	getTemplate: iD,
	isValid: aD,
	resolveAllOf: nC,
	resolveAnyOf: uC,
	resolveOneOf: c9,
	resolveRef: aC,
	step: mD,
	validate: gD,
	templateDefaultOptions: r9.templateDefaultOptions
}, vD = class extends _C {
	constructor(e, t = {}) {
		super(m9(_D, t), e);
	}
}, 
// node_modules/json-schema-library/dist/module/lib/draft06/compile/index.js
yD = "__compiled", bD = "__ref", xD = /(#|\/)+$/g, 
// node_modules/json-schema-library/dist/module/lib/draft06/validation/keyword.js
SD = {
	...dD,
	contains: (e, t, n, r) => {
		if (t.contains === !1) return e.errors.containsArrayError({
			pointer: r,
			value: n,
			schema: t
		});
		if (t.contains === !0) return Array.isArray(n) && n.length === 0 ? e.errors.containsAnyError({
			pointer: r,
			value: n,
			schema: t
		}) : void 0;
		if (K(t.contains) === "object") {
			for (let r = 0; r < n.length; r += 1) if (e.isValid(n[r], t.contains)) return;
			return e.errors.containsError({
				pointer: r,
				schema: t,
				value: n
			});
		}
	},
	exclusiveMaximum: (e, t, n, r) => {
		if (!isNaN(t.exclusiveMaximum) && t.exclusiveMaximum <= n) return e.errors.maximumError({
			maximum: t.exclusiveMaximum,
			length: n,
			pointer: r,
			schema: t,
			value: n
		});
	},
	exclusiveMinimum: (e, t, n, r) => {
		if (!isNaN(t.exclusiveMinimum) && t.exclusiveMinimum >= n) return e.errors.minimumError({
			minimum: t.exclusiveMinimum,
			length: n,
			pointer: r,
			schema: t,
			value: n
		});
	},
	if: eC,
	maximum: (e, t, n, r) => {
		if (!isNaN(t.maximum) && t.maximum && t.maximum < n) return e.errors.maximumError({
			maximum: t.maximum,
			length: n,
			pointer: r,
			schema: t,
			value: n
		});
	},
	minimum: (e, t, n, r) => {
		if (!isNaN(t.minimum) && t.minimum > n) return e.errors.minimumError({
			minimum: t.minimum,
			length: n,
			pointer: r,
			schema: t,
			value: n
		});
	},
	patternProperties: (e, t, n, r) => {
		let i = t.properties || {}, a = t.patternProperties;
		if (K(a) !== "object") return;
		let o = [], s = Object.keys(n), c = Object.keys(a).map((e) => ({
			regex: new RegExp(e),
			patternSchema: a[e]
		}));
		return s.forEach((s) => {
			let l = !1;
			for (let i = 0, u = c.length; i < u; i += 1) if (c[i].regex.test(s)) {
				if (l = !0, c[i].patternSchema === !1) {
					o.push(e.errors.patternPropertiesError({
						key: s,
						pointer: r,
						patterns: Object.keys(a).join(","),
						schema: t,
						value: n
					}));
					return;
				}
				let u = e.validate(n[s], c[i].patternSchema, `${r}/${s}`);
				u && u.length > 0 && o.push(...u);
			}
			i[s] || l === !1 && t.additionalProperties === !1 && o.push(e.errors.patternPropertiesError({
				key: s,
				pointer: r,
				patterns: Object.keys(a).join(","),
				schema: t,
				value: n
			}));
		}), o;
	},
	propertyNames: (e, t, n, r) => {
		if (t.propertyNames === !1) return Object.keys(n).length === 0 ? void 0 : e.errors.invalidPropertyNameError({
			property: Object.keys(n),
			pointer: r,
			value: n,
			schema: t
		});
		if (t.propertyNames === !0 || K(t.propertyNames) !== "object") return;
		let i = [], a = Object.keys(n), o = {
			...t.propertyNames,
			type: "string"
		};
		return a.forEach((a) => {
			let s = e.validate(a, o, `${r}/${a}`);
			s.length > 0 && i.push(e.errors.invalidPropertyNameError({
				property: a,
				pointer: r,
				validationError: s[0],
				value: n[a],
				schema: t
			}));
		}), i;
	}
}, 
// node_modules/json-schema-library/dist/module/lib/draft06/validation/type.js
CD = {
	array: (e, t, n, r) => e.typeKeywords.array.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	object: (e, t, n, r) => e.typeKeywords.object.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	string: (e, t, n, r) => e.typeKeywords.string.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	integer: (e, t, n, r) => e.typeKeywords.number.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	number: (e, t, n, r) => e.typeKeywords.number.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	boolean: (e, t, n, r) => e.typeKeywords.boolean.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r)),
	null: (e, t, n, r) => e.typeKeywords.null.filter((e) => t && t[e] != null).map((i) => e.validateKeyword[i](e, t, n, r))
};
r9.templateDefaultOptions;
// node_modules/json-schema-library/dist/module/lib/draft07/index.js
var wD = {
	typeKeywords: {
		array: [
			"allOf",
			"anyOf",
			"contains",
			"enum",
			"if",
			"items",
			"maxItems",
			"minItems",
			"not",
			"oneOf",
			"uniqueItems"
		],
		boolean: [
			"allOf",
			"anyOf",
			"enum",
			"not",
			"oneOf"
		],
		object: [
			"additionalProperties",
			"allOf",
			"anyOf",
			"dependencies",
			"enum",
			"format",
			"if",
			"maxProperties",
			"minProperties",
			"not",
			"oneOf",
			"patternProperties",
			"properties",
			"propertyNames",
			"required"
		],
		string: [
			"allOf",
			"anyOf",
			"enum",
			"format",
			"if",
			"maxLength",
			"minLength",
			"not",
			"oneOf",
			"pattern"
		],
		number: [
			"allOf",
			"anyOf",
			"enum",
			"exclusiveMaximum",
			"exclusiveMinimum",
			"format",
			"if",
			"maximum",
			"minimum",
			"multipleOf",
			"not",
			"oneOf"
		],
		null: [
			"allOf",
			"anyOf",
			"enum",
			"format",
			"not",
			"oneOf"
		]
	},
	validateKeyword: SD,
	validateType: CD,
	validateFormat: vE,
	errors: eE,
	addRemoteSchema: vC,
	compileSchema: function(e, t, n = t, r = !1) {
		if (t === !0 || t === !1 || t === void 0 || t[yD] !== void 0) return t;
		let i = {
			ids: {},
			remotes: e.remotes
		}, a = JSON.stringify(t), o = JSON.parse(a);
		if (Object.defineProperty(o, yD, {
			enumerable: !1,
			value: !0
		}), Object.defineProperty(o, "getRef", {
			enumerable: !1,
			value: ST.bind(null, i, o)
		}), r === !1 && a.includes("$ref") === !1) return o;
		o !== n && Object.defineProperty(o, "$defs", {
			enumerable: !0,
			value: Object.assign({}, n.definitions, n.$defs, o.definitions, o.$defs)
		});
		let s = {}, c = () => o;
		return dT(o, (e, t) => {
			if (e.$id) {
				if (e.$id.startsWith("http") && /(allOf|anyOf|oneOf)\/\d+$/.test(t)) {
					let n = t.replace(/\/(allOf|anyOf|oneOf)\/\d+$/, "");
					e.$id = (0, CC.get)(o, n).$id ?? e.$id;
				}
				i.ids[e.$id.replace(xD, "")] = t;
			}
			t = `#${t}`.replace(/##+/, "#");
			let n = t.replace(/\/[^/]+$/, ""), r = t.replace(/\/[^/]+\/[^/]+$/, ""), a = _T(s[n] || s[r], e.$id);
			s[t] = a, i.ids[a] ?? (i.ids[a] = t), e.$ref && !e[bD] && (Object.defineProperty(e, bD, {
				enumerable: !1,
				value: _T(a, e.$ref)
			}), Object.defineProperty(e, "getRoot", {
				enumerable: !1,
				value: c
			}));
		}), o;
	},
	createSchemaOf: fD,
	each: ET,
	eachSchema: dT,
	getChildSchemaSelection: hD,
	getSchema: bE,
	getTemplate: iD,
	isValid: aD,
	resolveAllOf: nC,
	resolveAnyOf: uC,
	resolveOneOf: c9,
	resolveRef: aC,
	step: mD,
	validate: gD,
	templateDefaultOptions: r9.templateDefaultOptions
}, TD = class extends _C {
	constructor(e, t = {}) {
		super(m9(wD, t), e);
	}
};
({ ...wD });
// node_modules/codemirror-json-schema/dist/utils/dom.js
function ED(e, t, n = []) {
	let r = document.createElement(e);
	return Object.entries(t).forEach(([e, t]) => {
		e === "text" ? r.innerText = t : e === "inner" ? r.innerHTML = t : r.setAttribute(e, t);
	}), n.forEach((e) => r.appendChild(e)), r;
}
function eO(e, t = !0) {
	let n = e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
	return t ? n : n.replace(/\n/g, "<br />");
}
// node_modules/@lezer/lr/dist/index.js
var tO = class e {
	constructor(e, t, n, r, i, a, o, s, c, l = 0, u) {
		this.p = e, this.stack = t, this.state = n, this.reducePos = r, this.pos = i, this.score = a, this.buffer = o, this.bufferBase = s, this.curContext = c, this.lookAhead = l, this.parent = u;
	}
	toString() {
		return `[${this.stack.filter((e, t) => t % 3 == 0).concat(this.state)}]@${this.pos}${this.score ? "!" + this.score : ""}`;
	}
	static start(t, n, r = 0) {
		let i = t.parser.context;
		return new e(t, [], n, r, r, 0, [], 0, i ? new nO(i, i.start) : null, 0, null);
	}
	get context() {
		return this.curContext ? this.curContext.context : null;
	}
	pushState(e, t) {
		this.stack.push(this.state, t, this.bufferBase + this.buffer.length), this.state = e;
	}
	reduce(e) {
		let t = e >> 19, n = e & 65535, { parser: r } = this.p, i = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos), a = r.dynamicPrecedence(n);
		if (a && (this.score += a), t == 0) {
			n < r.minRepeatTerm && this.reducePos < this.pos && (this.reducePos = this.pos), this.pushState(r.getGoto(this.state, n, !0), this.reducePos), n < r.minRepeatTerm && this.storeNode(n, this.reducePos, this.reducePos, i ? 8 : 4, !0), this.reduceContext(n, this.reducePos);
			return;
		}
		let o = this.stack.length - (t - 1) * 3 - (e & 262144 ? 6 : 0), s = o ? this.stack[o - 2] : this.p.ranges[0].from;
		n < r.minRepeatTerm && s == this.reducePos && this.reducePos < this.pos && (this.reducePos = this.pos);
		let c = this.reducePos - s;
		c >= 2e3 && !this.p.parser.nodeSet.types[n]?.isAnonymous && (s == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = c) : this.p.lastBigReductionSize < c && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = s, this.p.lastBigReductionSize = c));
		let l = o ? this.stack[o - 1] : 0, u = this.bufferBase + this.buffer.length - l;
		if (n < r.minRepeatTerm || e & 131072) {
			let e = r.stateFlag(this.state, 1) ? this.pos : this.reducePos;
			this.storeNode(n, s, e, u + 4, !0);
		}
		if (e & 262144) this.state = this.stack[o];
		else {
			let e = this.stack[o - 3];
			this.state = r.getGoto(e, n, !0);
		}
		for (; this.stack.length > o;) this.stack.pop();
		this.reduceContext(n, s);
	}
	storeNode(e, t, n, r = 4, i = !1) {
		if (e == 0 && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
			let e = this.buffer.length;
			if (e > 0 && this.buffer[e - 4] == 0 && this.buffer[e - 1] > -1) {
				if (t == n) return;
				if (this.buffer[e - 2] >= t) {
					this.buffer[e - 2] = n;
					return;
				}
			}
		}
		if (!i || this.pos == n) this.buffer.push(e, t, n, r);
		else {
			let i = this.buffer.length;
			if (i > 0 && (this.buffer[i - 4] != 0 || this.buffer[i - 1] < 0)) {
				let e = !1;
				for (let t = i; t > 0 && this.buffer[t - 2] > n; t -= 4) if (this.buffer[t - 1] >= 0) {
					e = !0;
					break;
				}
				if (e) for (; i > 0 && this.buffer[i - 2] > n;) this.buffer[i] = this.buffer[i - 4], this.buffer[i + 1] = this.buffer[i - 3], this.buffer[i + 2] = this.buffer[i - 2], this.buffer[i + 3] = this.buffer[i - 1], i -= 4, r > 4 && (r -= 4);
			}
			this.buffer[i] = e, this.buffer[i + 1] = t, this.buffer[i + 2] = n, this.buffer[i + 3] = r;
		}
	}
	shift(e, t, n, r) {
		if (e & 131072) this.pushState(e & 65535, this.pos);
		else if (e & 262144) this.pos = r, this.shiftContext(t, n), t <= this.p.parser.maxNode && this.buffer.push(t, n, r, 4);
		else {
			let { parser: i } = this.p;
			this.pos = r;
			let a = i.stateFlag(e, 1);
			!a && (r > n || t <= i.maxNode) && (this.reducePos = r), this.pushState(e, a ? n : Math.min(n, this.reducePos)), this.shiftContext(t, n), t <= i.maxNode && this.buffer.push(t, n, r, 4);
		}
	}
	apply(e, t, n, r) {
		e & 65536 ? this.reduce(e) : this.shift(e, t, n, r);
	}
	useNode(e, t, n) {
		let r = this.p.reused.length - 1;
		(r < 0 || this.p.reused[r] != e) && (this.p.reused.push(e), r++);
		let i = this.reducePos = this.pos = n + e.length;
		this.pushState(t, n), this.buffer.push(r, n, i, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, e, this, this.p.stream, this.pos - e.length));
	}
	split() {
		let t = this, n = t.buffer.length;
		for (n && t.buffer[n - 4] == 0 && (n -= 4); n > 0 && t.buffer[n - 2] > t.reducePos;) n -= 4;
		let r = t.buffer.slice(n), i = t.bufferBase + n;
		for (; t && i == t.bufferBase;) t = t.parent;
		return new e(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, r, i, this.curContext, this.lookAhead, t);
	}
	recoverByDelete(e, t) {
		let n = e <= this.p.parser.maxNode;
		n && this.storeNode(e, this.pos, t, 4), this.storeNode(0, this.pos, t, n ? 8 : 4), this.pos = this.reducePos = t, this.score -= 190;
	}
	canShift(e) {
		for (let t = new rO(this);;) {
			let n = this.p.parser.stateSlot(t.state, 4) || this.p.parser.hasAction(t.state, e);
			if (n == 0) return !1;
			if (!(n & 65536)) return !0;
			t.reduce(n);
		}
	}
	recoverByInsert(e) {
		if (this.stack.length >= 300) return [];
		let t = this.p.parser.nextStates(this.state);
		if (t.length > 8 || this.stack.length >= 120) {
			let n = [];
			for (let r = 0, i; r < t.length; r += 2) (i = t[r + 1]) != this.state && this.p.parser.hasAction(i, e) && n.push(t[r], i);
			if (this.stack.length < 120) for (let e = 0; n.length < 8 && e < t.length; e += 2) {
				let r = t[e + 1];
				n.some((e, t) => t & 1 && e == r) || n.push(t[e], r);
			}
			t = n;
		}
		let n = [];
		for (let e = 0; e < t.length && n.length < 4; e += 2) {
			let r = t[e + 1];
			if (r == this.state) continue;
			let i = this.split();
			i.pushState(r, this.pos), i.storeNode(0, i.pos, i.pos, 4, !0), i.shiftContext(t[e], this.pos), i.reducePos = this.pos, i.score -= 200, n.push(i);
		}
		return n;
	}
	forceReduce() {
		let { parser: e } = this.p, t = e.stateSlot(this.state, 5);
		if (!(t & 65536)) return !1;
		if (!e.validAction(this.state, t)) {
			let n = t >> 19, r = t & 65535, i = this.stack.length - n * 3;
			if (i < 0 || e.getGoto(this.stack[i], r, !1) < 0) {
				let e = this.findForcedReduction();
				if (e == null) return !1;
				t = e;
			}
			this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100;
		}
		return this.reducePos = this.pos, this.reduce(t), !0;
	}
	findForcedReduction() {
		let { parser: e } = this.p, t = [], n = (r, i) => {
			if (!t.includes(r)) return t.push(r), e.allActions(r, (t) => {
				if (!(t & 393216)) {
					if (t & 65536) {
						let n = (t >> 19) - i;
						if (n > 1) {
							let r = t & 65535, i = this.stack.length - n * 3;
							if (i >= 0 && e.getGoto(this.stack[i], r, !1) >= 0) return n << 19 | 65536 | r;
						}
					} else {
						let e = n(t, i + 1);
						if (e != null) return e;
					}
				}
			});
		};
		return n(this.state, 0);
	}
	forceAll() {
		for (; !this.p.parser.stateFlag(this.state, 2);) if (!this.forceReduce()) {
			this.storeNode(0, this.pos, this.pos, 4, !0);
			break;
		}
		return this;
	}
	get deadEnd() {
		if (this.stack.length != 3) return !1;
		let { parser: e } = this.p;
		return e.data[e.stateSlot(this.state, 1)] == 65535 && !e.stateSlot(this.state, 4);
	}
	restart() {
		this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0;
	}
	sameState(e) {
		if (this.state != e.state || this.stack.length != e.stack.length) return !1;
		for (let t = 0; t < this.stack.length; t += 3) if (this.stack[t] != e.stack[t]) return !1;
		return !0;
	}
	get parser() {
		return this.p.parser;
	}
	dialectEnabled(e) {
		return this.p.parser.dialect.flags[e];
	}
	shiftContext(e, t) {
		this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, e, this, this.p.stream, t));
	}
	reduceContext(e, t) {
		this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, e, this, this.p.stream, t));
	}
	emitContext() {
		let e = this.buffer.length - 1;
		(e < 0 || this.buffer[e] != -3) && this.storeNode(this.curContext.hash, this.reducePos, this.reducePos, -3, !0);
	}
	emitLookAhead() {
		let e = this.buffer.length - 1;
		(e < 0 || this.buffer[e] != -4) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4);
	}
	updateContext(e) {
		if (e != this.curContext.context) {
			let t = new nO(this.curContext.tracker, e);
			t.hash != this.curContext.hash && this.emitContext(), this.curContext = t;
		}
	}
	setLookAhead(e) {
		return e <= this.lookAhead ? !1 : (this.emitLookAhead(), this.lookAhead = e, !0);
	}
	close() {
		this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead();
	}
}, nO = class {
	constructor(e, t) {
		this.tracker = e, this.context = t, this.hash = e.strict ? e.hash(t) : 0;
	}
}, rO = class {
	constructor(e) {
		this.start = e, this.state = e.state, this.stack = e.stack, this.base = this.stack.length;
	}
	reduce(e) {
		let t = e & 65535, n = e >> 19;
		n == 0 ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= (n - 1) * 3;
		let r = this.start.p.parser.getGoto(this.stack[this.base - 3], t, !0);
		this.state = r;
	}
}, iO = class e {
	constructor(e, t, n) {
		this.stack = e, this.pos = t, this.index = n, this.buffer = e.buffer, this.index == 0 && this.maybeNext();
	}
	static create(t, n = t.bufferBase + t.buffer.length) {
		return new e(t, n, n - t.bufferBase);
	}
	maybeNext() {
		let e = this.stack.parent;
		e != null && (this.index = this.stack.bufferBase - e.bufferBase, this.stack = e, this.buffer = e.buffer);
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	next() {
		this.index -= 4, this.pos -= 4, this.index == 0 && this.maybeNext();
	}
	fork() {
		return new e(this.stack, this.pos, this.index);
	}
};
function aO(e, t = Uint16Array) {
	if (typeof e != "string") return e;
	let n = null;
	for (let r = 0, i = 0; r < e.length;) {
		let a = 0;
		for (;;) {
			let t = e.charCodeAt(r++), n = !1;
			if (t == 126) {
				a = 65535;
				break;
			}
			t >= 92 && t--, t >= 34 && t--;
			let i = t - 32;
			if (i >= 46 && (i -= 46, n = !0), a += i, n) break;
			a *= 46;
		}
		n ? n[i++] = a : n = new t(a);
	}
	return n;
}
var oO = class {
	constructor() {
		this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0;
	}
}, sO = new oO(), cO = class {
	constructor(e, t) {
		this.input = e, this.ranges = t, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = sO, this.rangeIndex = 0, this.pos = this.chunkPos = t[0].from, this.range = t[0], this.end = t[t.length - 1].to, this.readNext();
	}
	resolveOffset(e, t) {
		let n = this.range, r = this.rangeIndex, i = this.pos + e;
		for (; i < n.from;) {
			if (!r) return null;
			let e = this.ranges[--r];
			i -= n.from - e.to, n = e;
		}
		for (; t < 0 ? i > n.to : i >= n.to;) {
			if (r == this.ranges.length - 1) return null;
			let e = this.ranges[++r];
			i += e.from - n.to, n = e;
		}
		return i;
	}
	clipPos(e) {
		if (e >= this.range.from && e < this.range.to) return e;
		for (let t of this.ranges) if (t.to > e) return Math.max(e, t.from);
		return this.end;
	}
	peek(e) {
		let t = this.chunkOff + e, n, r;
		if (t >= 0 && t < this.chunk.length) n = this.pos + e, r = this.chunk.charCodeAt(t);
		else {
			let t = this.resolveOffset(e, 1);
			if (t == null) return -1;
			if ((n = t) >= this.chunk2Pos && n < this.chunk2Pos + this.chunk2.length) r = this.chunk2.charCodeAt(n - this.chunk2Pos);
			else {
				let e = this.rangeIndex, t = this.range;
				for (; t.to <= n;) t = this.ranges[++e];
				this.chunk2 = this.input.chunk(this.chunk2Pos = n), n + this.chunk2.length > t.to && (this.chunk2 = this.chunk2.slice(0, t.to - n)), r = this.chunk2.charCodeAt(0);
			}
		}
		return n >= this.token.lookAhead && (this.token.lookAhead = n + 1), r;
	}
	acceptToken(e, t = 0) {
		let n = t ? this.resolveOffset(t, -1) : this.pos;
		if (n == null || n < this.token.start) throw RangeError("Token end out of bounds");
		this.token.value = e, this.token.end = n;
	}
	acceptTokenTo(e, t) {
		this.token.value = e, this.token.end = t;
	}
	getChunk() {
		if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
			let { chunk: e, chunkPos: t } = this;
			this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = e, this.chunk2Pos = t, this.chunkOff = this.pos - this.chunkPos;
		} else {
			this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
			let e = this.input.chunk(this.pos), t = this.pos + e.length;
			this.chunk = t > this.range.to ? e.slice(0, this.range.to - this.pos) : e, this.chunkPos = this.pos, this.chunkOff = 0;
		}
	}
	readNext() {
		return this.next = this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? -1 : this.chunk.charCodeAt(this.chunkOff);
	}
	advance(e = 1) {
		for (this.chunkOff += e; this.pos + e >= this.range.to;) {
			if (this.rangeIndex == this.ranges.length - 1) return this.setDone();
			e -= this.range.to - this.pos, this.range = this.ranges[++this.rangeIndex], this.pos = this.range.from;
		}
		return this.pos += e, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext();
	}
	setDone() {
		return this.pos = this.chunkPos = this.end, this.range = this.ranges[this.rangeIndex = this.ranges.length - 1], this.chunk = "", this.next = -1;
	}
	reset(e, t) {
		if (t ? (this.token = t, t.start = e, t.lookAhead = e + 1, t.value = t.extended = -1) : this.token = sO, this.pos != e) {
			if (this.pos = e, e == this.end) return this.setDone(), this;
			for (; e < this.range.from;) this.range = this.ranges[--this.rangeIndex];
			for (; e >= this.range.to;) this.range = this.ranges[++this.rangeIndex];
			e >= this.chunkPos && e < this.chunkPos + this.chunk.length ? this.chunkOff = e - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext();
		}
		return this;
	}
	read(e, t) {
		if (e >= this.chunkPos && t <= this.chunkPos + this.chunk.length) return this.chunk.slice(e - this.chunkPos, t - this.chunkPos);
		if (e >= this.chunk2Pos && t <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(e - this.chunk2Pos, t - this.chunk2Pos);
		if (e >= this.range.from && t <= this.range.to) return this.input.read(e, t);
		let n = "";
		for (let r of this.ranges) {
			if (r.from >= t) break;
			r.to > e && (n += this.input.read(Math.max(r.from, e), Math.min(r.to, t)));
		}
		return n;
	}
}, lO = class {
	constructor(e, t) {
		this.data = e, this.id = t;
	}
	token(e, t) {
		let { parser: n } = t.p;
		fO(this.data, e, t, this.id, n.data, n.tokenPrecTable);
	}
};
lO.prototype.contextual = lO.prototype.fallback = lO.prototype.extend = !1;
var uO = class {
	constructor(e, t, n) {
		this.precTable = t, this.elseToken = n, this.data = typeof e == "string" ? aO(e) : e;
	}
	token(e, t) {
		let n = e.pos, r = 0;
		for (;;) {
			let n = e.next < 0, i = e.resolveOffset(1, 1);
			if (fO(this.data, e, t, 0, this.data, this.precTable), e.token.value > -1) break;
			if (this.elseToken == null) return;
			if (n || r++, i == null) break;
			e.reset(i, e.token);
		}
		r && (e.reset(n, e.token), e.acceptToken(this.elseToken, r));
	}
};
uO.prototype.contextual = lO.prototype.fallback = lO.prototype.extend = !1;
var dO = class {
	constructor(e, t = {}) {
		this.token = e, this.contextual = !!t.contextual, this.fallback = !!t.fallback, this.extend = !!t.extend;
	}
};
function fO(e, t, n, r, i, a) {
	let o = 0, s = 1 << r, { dialect: c } = n.p.parser;
	e: for (; (s & e[o]) != 0;) {
		let n = e[o + 1];
		for (let r = o + 3; r < n; r += 2) if ((e[r + 1] & s) > 0) {
			let n = e[r];
			if (c.allows(n) && (t.token.value == -1 || t.token.value == n || mO(n, t.token.value, i, a))) {
				t.acceptToken(n);
				break;
			}
		}
		let r = t.next, l = 0, u = e[o + 2];
		if (t.next < 0 && u > l && e[n + u * 3 - 3] == 65535) o = e[n + u * 3 - 1];
		else {
			for (; l < u;) {
				let i = l + u >> 1, a = n + i + (i << 1), s = e[a], c = e[a + 1] || 65536;
				if (r < s) u = i;
				else if (r >= c) l = i + 1;
				else {
					o = e[a + 2], t.advance();
					continue e;
				}
			}
			break;
		}
	}
}
function pO(e, t, n) {
	for (let r = t, i; (i = e[r]) != 65535; r++) if (i == n) return r - t;
	return -1;
}
function mO(e, t, n, r) {
	let i = pO(n, r, t);
	return i < 0 || pO(n, r, e) < i;
}
var hO = typeof process < "u" && process.env && /\bparse\b/.test(process.env.LOG), gO = null;
function _O(e, t, n) {
	let r = e.cursor(m_.IncludeAnonymous);
	for (r.moveTo(t);;) if (!(n < 0 ? r.childBefore(t) : r.childAfter(t))) for (;;) {
		if ((n < 0 ? r.to < t : r.from > t) && !r.type.isError) return n < 0 ? Math.max(0, Math.min(r.to - 1, t - 25)) : Math.min(e.length, Math.max(r.from + 1, t + 25));
		if (n < 0 ? r.prevSibling() : r.nextSibling()) break;
		if (!r.parent()) return n < 0 ? 0 : e.length;
	}
}
var vO = class {
	constructor(e, t) {
		this.fragments = e, this.minRepeat = t, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.lastRepeat = null, this.lastRepeatPos = -1, this.nextFragment();
	}
	nextFragment() {
		let e = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
		if (e) {
			for (this.safeFrom = e.openStart ? _O(e.tree, e.from + e.offset, 1) - e.offset : e.from, this.safeTo = e.openEnd ? _O(e.tree, e.to + e.offset, -1) - e.offset : e.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
			this.trees.push(e.tree), this.start.push(-e.offset), this.index.push(0), this.nextStart = this.safeFrom;
		} else this.nextStart = 1e9;
	}
	nodeAt(e) {
		if (e < this.nextStart) return null;
		for (; this.fragment && this.safeTo <= e;) this.nextFragment();
		if (!this.fragment) return null;
		for (;;) {
			let t = this.trees.length - 1;
			if (t < 0) return this.nextFragment(), null;
			if (e < this.safeFrom) return null;
			let n = this.trees[t], r = this.index[t];
			if (r == n.children.length) {
				this.trees.pop(), this.start.pop(), this.index.pop();
				continue;
			}
			let i = n.children[r], a = this.start[t] + n.positions[r];
			if (a > e) return this.nextStart = a, null;
			if (i instanceof h_) {
				let n = a > this.lastRepeatPos && i.type.id >= this.minRepeat;
				if (a == e || n) {
					let t = a + i.length, r;
					if (a >= this.safeFrom && t <= this.safeTo && (!(r = i.prop(V.lookAhead)) || t + r < this.fragment.to) && (n && (this.lastRepeat = i, this.lastRepeatPos = a), a == e)) return i;
				}
				this.index[t]++, a + i.length >= Math.max(this.safeFrom, e) && (this.trees.push(i), this.start.push(a), this.index.push(0));
			} else this.index[t]++, this.nextStart = a + i.length;
		}
	}
}, yO = class {
	constructor(e, t) {
		this.stream = t, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = e.tokenizers.map((e) => new oO());
	}
	getActions(e) {
		let t = 0, n = null, { parser: r } = e.p, { tokenizers: i } = r, a = r.stateSlot(e.state, 3), o = e.curContext ? e.curContext.hash : 0, s = 0;
		for (let r = 0; r < i.length; r++) {
			if (!(1 << r & a)) continue;
			let c = i[r], l = this.tokens[r];
			if ((!n || c.fallback) && ((c.contextual || l.start != e.pos || l.mask != a || l.context != o) && (this.updateCachedToken(l, c, e), l.mask = a, l.context = o), l.lookAhead > l.end + 25 && (s = Math.max(l.lookAhead, s)), l.value != 0)) {
				let r = t;
				if (l.extended > -1 && (t = this.addActions(e, l.extended, l.end, t)), t = this.addActions(e, l.value, l.end, t), !c.extend && (n = l, t > r)) break;
			}
		}
		for (; this.actions.length > t;) this.actions.pop();
		return s && e.setLookAhead(s), !n && e.pos == this.stream.end && (n = new oO(), n.value = e.p.parser.eofTerm, n.start = n.end = e.pos, t = this.addActions(e, n.value, n.end, t)), this.mainToken = n, this.actions;
	}
	getMainToken(e) {
		if (this.mainToken) return this.mainToken;
		let t = new oO(), { pos: n, p: r } = e;
		return t.start = n, t.end = Math.min(n + 1, r.stream.end), t.value = n == r.stream.end ? r.parser.eofTerm : 0, t;
	}
	updateCachedToken(e, t, n) {
		let r = this.stream.clipPos(n.pos);
		if (t.token(this.stream.reset(r, e), n), e.value > -1) {
			let { parser: t } = n.p;
			for (let r = 0; r < t.specialized.length; r++) if (t.specialized[r] == e.value) {
				let i = t.specializers[r](this.stream.read(e.start, e.end), n);
				if (i >= 0 && n.p.parser.dialect.allows(i >> 1)) {
					i & 1 ? e.extended = i >> 1 : e.value = i >> 1;
					break;
				}
			}
		} else e.value = 0, e.end = this.stream.clipPos(r + 1);
	}
	putAction(e, t, n, r) {
		for (let t = 0; t < r; t += 3) if (this.actions[t] == e) return r;
		return this.actions[r++] = e, this.actions[r++] = t, this.actions[r++] = n, r;
	}
	addActions(e, t, n, r) {
		let { state: i } = e, { parser: a } = e.p, { data: o } = a;
		for (let e = 0; e < 2; e++) for (let s = a.stateSlot(i, e ? 2 : 1);; s += 3) {
			if (o[s] == 65535) {
				if (o[s + 1] == 1) s = ek(o, s + 2);
				else {
					r == 0 && o[s + 1] == 2 && (r = this.putAction(ek(o, s + 2), t, n, r));
					break;
				}
			}
			o[s] == t && (r = this.putAction(ek(o, s + 1), t, n, r));
		}
		return r;
	}
}, bO = class {
	constructor(e, t, n, r) {
		this.parser = e, this.input = t, this.ranges = r, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new cO(t, r), this.tokens = new yO(e, this.stream), this.topTerm = e.top[1];
		let { from: i } = r[0];
		this.stacks = [tO.start(this, e.top[0], i)], this.fragments = n.length && this.stream.end - i > e.bufferLength * 4 ? new vO(n, e.minRepeatTerm) : null;
	}
	get parsedPos() {
		return this.minStackPos;
	}
	advance() {
		let e = this.stacks, t = this.minStackPos, n = this.stacks = [], r, i;
		if (this.bigReductionCount > 300 && e.length == 1) {
			let [t] = e;
			for (; t.forceReduce() && t.stack.length && t.stack[t.stack.length - 2] >= this.lastBigReductionStart;);
			this.bigReductionCount = this.lastBigReductionSize = 0;
		}
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			for (;;) {
				if (this.tokens.mainToken = null, o.pos > t) n.push(o);
				else if (this.advanceStack(o, n, e)) continue;
				else {
					r || (r = [], i = []), r.push(o);
					let e = this.tokens.getMainToken(o);
					i.push(e.value, e.end);
				}
				break;
			}
		}
		if (!n.length) {
			let e = r && function(e) {
				let t = null;
				for (let n of e) {
					let e = n.p.stoppedAt;
					(n.pos == n.p.stream.end || e != null && n.pos > e) && n.p.parser.stateFlag(n.state, 2) && (!t || t.score < n.score) && (t = n);
				}
				return t;
			}(r);
			if (e) return hO && console.log("Finish with " + this.stackID(e)), this.stackToTree(e);
			if (this.parser.strict) throw hO && r && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), SyntaxError("No parse at " + t);
			this.recovering ||= 5;
		}
		if (this.recovering && r) {
			let e = this.stoppedAt != null && r[0].pos > this.stoppedAt ? r[0] : this.runRecovery(r, i, n);
			if (e) return hO && console.log("Force-finish " + this.stackID(e)), this.stackToTree(e.forceAll());
		}
		if (this.recovering) {
			let e = this.recovering == 1 ? 1 : this.recovering * 3;
			if (n.length > e) for (n.sort((e, t) => t.score - e.score); n.length > e;) n.pop();
			n.some((e) => e.reducePos > t) && this.recovering--;
		} else if (n.length > 1) {
			e: for (let e = 0; e < n.length - 1; e++) {
				let t = n[e];
				for (let r = e + 1; r < n.length; r++) {
					let i = n[r];
					if (t.sameState(i) || t.buffer.length > 500 && i.buffer.length > 500) {
						if ((t.score - i.score || t.buffer.length - i.buffer.length) > 0) n.splice(r--, 1);
						else {
							n.splice(e--, 1);
							continue e;
						}
					}
				}
			}
			n.length > 12 && (n.sort((e, t) => t.score - e.score), n.splice(12, n.length - 12));
		}
		this.minStackPos = n[0].pos;
		for (let e = 1; e < n.length; e++) n[e].pos < this.minStackPos && (this.minStackPos = n[e].pos);
		return null;
	}
	stopAt(e) {
		if (this.stoppedAt != null && this.stoppedAt < e) throw RangeError("Can't move stoppedAt forward");
		this.stoppedAt = e;
	}
	tryReuse(e, t, n, r) {
		if (!n) return null;
		let i = e.curContext && e.curContext.tracker.strict, a = i ? e.curContext.hash : 0;
		for (; n;) {
			let o = this.parser.nodeSet.types[n.type.id] == n.type ? this.parser.getGoto(e.state, n.type.id) : -1;
			if (o > -1 && n.length && (!i || (n.prop(V.contextHash) || 0) == a)) return e.useNode(n, o, t), n;
			if (n.children.length == 0 || n.positions[0] > 0) break;
			let s = n.children[0];
			if (s instanceof h_ && (!r || s.type.id >= this.parser.minRepeatTerm)) n = s;
			else break;
		}
		return null;
	}
	advanceStack(e, t, n) {
		let r = e.pos, { parser: i } = this, a = hO ? this.stackID(e) + " -> " : "";
		if (this.stoppedAt != null && r > this.stoppedAt) return e.forceReduce() ? e : null;
		if (this.fragments) {
			let t = e.reducePos < r && e.buffer.length && e.buffer[e.buffer.length - 2] <= e.reducePos && this.fragments.lastRepeatPos == e.reducePos && this.tryReuse(e, e.reducePos, this.fragments.lastRepeat, !0) || this.tryReuse(e, r, this.fragments.nodeAt(r), !1);
			if (t) return hO && console.log(a + this.stackID(e) + ` (via reuse of ${i.getName(t.type.id)})`), !0;
		}
		let o = i.stateSlot(e.state, 4);
		if (o > 0) return e.reduce(o), hO && console.log(a + this.stackID(e) + ` (via always-reduce ${i.getName(o & 65535)})`), !0;
		if (e.stack.length >= 8400) for (; e.stack.length > 6e3 && e.forceReduce(););
		let s = this.tokens.getActions(e);
		for (let o = 0; o < s.length;) {
			let c = s[o++], l = s[o++], u = s[o++], d = o == s.length || !n, f = d ? e : e.split(), p = this.tokens.mainToken;
			if (f.apply(c, l, p ? p.start : f.pos, u), hO && console.log(a + this.stackID(f) + ` (via ${c & 65536 ? `reduce of ${i.getName(c & 65535)}` : "shift"} for ${i.getName(l)} @ ${r}${f == e ? "" : ", split"})`), d) return !0;
			f.pos > r ? t.push(f) : n.push(f);
		}
		return !1;
	}
	advanceFully(e, t) {
		let n = e.pos;
		for (;;) {
			if (!this.advanceStack(e, null, null)) return !1;
			if (e.pos > n) return xO(e, t), !0;
		}
	}
	runRecovery(e, t, n) {
		let r = null, i = !1;
		for (let a = 0; a < e.length; a++) {
			let o = e[a], s = t[a << 1], c = t[(a << 1) + 1], l = hO ? this.stackID(o) + " -> " : "";
			if (o.deadEnd && (i || (i = !0, o.restart(), hO && console.log(l + this.stackID(o) + " (restarted)"), this.advanceFully(o, n)))) continue;
			let u = o.split(), d = l;
			for (let e = 0; e < 10 && u.forceReduce() && (hO && console.log(d + this.stackID(u) + " (via force-reduce)"), !this.advanceFully(u, n)); e++) hO && (d = this.stackID(u) + " -> ");
			for (let e of o.recoverByInsert(s)) hO && console.log(l + this.stackID(e) + " (via recover-insert)"), this.advanceFully(e, n);
			this.stream.end > o.pos ? (c == o.pos && (c++, s = 0), o.recoverByDelete(s, c), hO && console.log(l + this.stackID(o) + ` (via recover-delete ${this.parser.getName(s)})`), xO(o, n)) : (!r || r.score < u.score) && (r = u);
		}
		return r;
	}
	stackToTree(e) {
		return e.close(), h_.build({
			buffer: iO.create(e),
			nodeSet: this.parser.nodeSet,
			topID: this.topTerm,
			maxBufferLength: this.parser.bufferLength,
			reused: this.reused,
			start: this.ranges[0].from,
			length: e.pos - this.ranges[0].from,
			minRepeatType: this.parser.minRepeatTerm
		});
	}
	stackID(e) {
		let t = (gO ||= /* @__PURE__ */ new WeakMap()).get(e);
		return t || gO.set(e, t = String.fromCodePoint(this.nextStackID++)), t + e;
	}
};
function xO(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (r.pos == e.pos && r.sameState(e)) {
			t[n].score < e.score && (t[n] = e);
			return;
		}
	}
	t.push(e);
}
var SO = class {
	constructor(e, t, n) {
		this.source = e, this.flags = t, this.disabled = n;
	}
	allows(e) {
		return !this.disabled || this.disabled[e] == 0;
	}
}, CO = (e) => e;
function wO(e) {
	return e ? e.length < 3 ? e : (t, n, r, i, a) => e(t, n, r, i.reset(a)) : CO;
}
var TO = class {
	constructor(e) {
		this.start = e.start, this.shift = wO(e.shift), this.reduce = wO(e.reduce), this.reuse = wO(e.reuse), this.hash = e.hash || (() => 0), this.strict = e.strict !== !1;
	}
}, EO = class e extends c1 {
	constructor(e) {
		if (super(), this.wrappers = [], e.version != 14) throw RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`);
		let t = e.nodeNames.split(" ");
		this.minRepeatTerm = t.length;
		for (let n = 0; n < e.repeatNodeCount; n++) t.push("");
		let n = Object.keys(e.topRules).map((t) => e.topRules[t][1]), r = [];
		for (let e = 0; e < t.length; e++) r.push([]);
		function i(e, t, n) {
			r[e].push([t, t.deserialize(String(n))]);
		}
		if (e.nodeProps) for (let t of e.nodeProps) {
			let e = t[0];
			typeof e == "string" && (e = V[e]);
			for (let n = 1; n < t.length;) {
				let r = t[n++];
				if (r >= 0) i(r, e, t[n++]);
				else {
					let a = t[n + -r];
					for (let o = -r; o > 0; o--) i(t[n++], e, a);
					n++;
				}
			}
		}
		this.nodeSet = new d_(t.map((t, i) => u_.define({
			name: i >= this.minRepeatTerm ? void 0 : t,
			id: i,
			props: r[i],
			top: n.indexOf(i) > -1,
			error: i == 0,
			skipped: e.skippedNodes && e.skippedNodes.indexOf(i) > -1
		}))), e.propSources && (this.nodeSet = this.nodeSet.extend(...e.propSources)), this.strict = !1, this.bufferLength = a_;
		let a = aO(e.tokenData);
		this.context = e.context, this.specializerSpecs = e.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
		for (let e = 0; e < this.specializerSpecs.length; e++) this.specialized[e] = this.specializerSpecs[e].term;
		this.specializers = this.specializerSpecs.map(tk), this.states = aO(e.states, Uint32Array), this.data = aO(e.stateData), this.goto = aO(e.goto), this.maxTerm = e.maxTerm, this.tokenizers = e.tokenizers.map((e) => typeof e == "number" ? new lO(a, e) : e), this.topRules = e.topRules, this.dialects = e.dialects || {}, this.dynamicPrecedences = e.dynamicPrecedences || null, this.tokenPrecTable = e.tokenPrec, this.termNames = e.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]];
	}
	createParse(e, t, n) {
		let r = new bO(this, e, t, n);
		for (let i of this.wrappers) r = i(r, e, t, n);
		return r;
	}
	getGoto(e, t, n = !1) {
		let r = this.goto;
		if (t >= r[0]) return -1;
		for (let i = r[t + 1];;) {
			let t = r[i++], a = t & 1, o = r[i++];
			if (a && n) return o;
			for (let n = i + (t >> 1); i < n; i++) if (r[i] == e) return o;
			if (a) return -1;
		}
	}
	hasAction(e, t) {
		let n = this.data;
		for (let r = 0; r < 2; r++) for (let i = this.stateSlot(e, r ? 2 : 1), a;; i += 3) {
			if ((a = n[i]) == 65535) {
				if (n[i + 1] == 1) a = n[i = ek(n, i + 2)];
				else if (n[i + 1] == 2) return ek(n, i + 2);
				else break;
			}
			if (a == t || a == 0) return ek(n, i + 1);
		}
		return 0;
	}
	stateSlot(e, t) {
		return this.states[e * 6 + t];
	}
	stateFlag(e, t) {
		return (this.stateSlot(e, 0) & t) > 0;
	}
	validAction(e, t) {
		return !!this.allActions(e, (e) => e == t || null);
	}
	allActions(e, t) {
		let n = this.stateSlot(e, 4), r = n ? t(n) : void 0;
		for (let n = this.stateSlot(e, 1); r == null; n += 3) {
			if (this.data[n] == 65535) {
				if (this.data[n + 1] == 1) n = ek(this.data, n + 2);
				else break;
			}
			r = t(ek(this.data, n + 1));
		}
		return r;
	}
	nextStates(e) {
		let t = [];
		for (let n = this.stateSlot(e, 1);; n += 3) {
			if (this.data[n] == 65535) {
				if (this.data[n + 1] == 1) n = ek(this.data, n + 2);
				else break;
			}
			if (!(this.data[n + 2] & 1)) {
				let e = this.data[n + 1];
				t.some((t, n) => n & 1 && t == e) || t.push(this.data[n], e);
			}
		}
		return t;
	}
	configure(t) {
		let n = Object.assign(Object.create(e.prototype), this);
		if (t.props && (n.nodeSet = this.nodeSet.extend(...t.props)), t.top) {
			let e = this.topRules[t.top];
			if (!e) throw RangeError(`Invalid top rule name ${t.top}`);
			n.top = e;
		}
		return t.tokenizers && (n.tokenizers = this.tokenizers.map((e) => {
			let n = t.tokenizers.find((t) => t.from == e);
			return n ? n.to : e;
		})), t.specializers && (n.specializers = this.specializers.slice(), n.specializerSpecs = this.specializerSpecs.map((e, r) => {
			let i = t.specializers.find((t) => t.from == e.external);
			if (!i) return e;
			let a = Object.assign(Object.assign({}, e), { external: i.to });
			return n.specializers[r] = tk(a), a;
		})), t.contextTracker && (n.context = t.contextTracker), t.dialect && (n.dialect = this.parseDialect(t.dialect)), t.strict != null && (n.strict = t.strict), t.wrap && (n.wrappers = n.wrappers.concat(t.wrap)), t.bufferLength != null && (n.bufferLength = t.bufferLength), n;
	}
	hasWrappers() {
		return this.wrappers.length > 0;
	}
	getName(e) {
		return this.termNames ? this.termNames[e] : String(e <= this.maxNode && this.nodeSet.types[e].name || e);
	}
	get eofTerm() {
		return this.maxNode + 1;
	}
	get topNode() {
		return this.nodeSet.types[this.top[1]];
	}
	dynamicPrecedence(e) {
		let t = this.dynamicPrecedences;
		return t == null ? 0 : t[e] || 0;
	}
	parseDialect(e) {
		let t = Object.keys(this.dialects), n = t.map(() => !1);
		if (e) for (let r of e.split(" ")) {
			let e = t.indexOf(r);
			e >= 0 && (n[e] = !0);
		}
		let r = null;
		for (let e = 0; e < t.length; e++) if (!n[e]) for (let n = this.dialects[t[e]], i; (i = this.data[n++]) != 65535;) (r ||= new Uint8Array(this.maxTerm + 1))[i] = 1;
		return new SO(e, n, r);
	}
	static deserialize(t) {
		return new e(t);
	}
};
function ek(e, t) {
	return e[t] | e[t + 1] << 16;
}
function tk(e) {
	if (e.external) {
		let t = +!!e.extend;
		return (n, r) => e.external(n, r) << 1 | t;
	}
	return e.get;
}
// node_modules/@lezer/json/dist/index.js
var nk = m1({
	String: U.string,
	Number: U.number,
	"True False": U.bool,
	PropertyName: U.propertyName,
	Null: U.null,
	", :": U.separator,
	"[ ]": U.squareBracket,
	"{ }": U.brace
}), rk = EO.deserialize({
	version: 14,
	states: "$bOVQPOOOOQO'#Cb'#CbOnQPO'#CeOvQPO'#ClOOQO'#Cr'#CrQOQPOOOOQO'#Cg'#CgO}QPO'#CfO!SQPO'#CtOOQO,59P,59PO![QPO,59PO!aQPO'#CuOOQO,59W,59WO!iQPO,59WOVQPO,59QOqQPO'#CmO!nQPO,59`OOQO1G.k1G.kOVQPO'#CnO!vQPO,59aOOQO1G.r1G.rOOQO1G.l1G.lOOQO,59X,59XOOQO-E6k-E6kOOQO,59Y,59YOOQO-E6l-E6l",
	stateData: "#O~OeOS~OQSORSOSSOTSOWQO_ROgPO~OVXOgUO~O^[O~PVO[^O~O]_OVhX~OVaO~O]bO^iX~O^dO~O]_OVha~O]bO^ia~O",
	goto: "!kjPPPPPPkPPkqwPPPPk{!RPPP!XP!e!hXSOR^bQWQRf_TVQ_Q`WRg`QcZRicQTOQZRQe^RhbRYQR]R",
	nodeNames: "⚠ JsonText True False Null Number String } { Object Property PropertyName : , ] [ Array",
	maxTerm: 25,
	nodeProps: [
		[
			"isolate",
			-2,
			6,
			11,
			""
		],
		[
			"openedBy",
			7,
			"{",
			14,
			"["
		],
		[
			"closedBy",
			8,
			"}",
			15,
			"]"
		]
	],
	propSources: [nk],
	skippedNodes: [0],
	repeatNodeCount: 2,
	tokenData: "(|~RaXY!WYZ!W]^!Wpq!Wrs!]|}$u}!O$z!Q!R%T!R![&c![!]&t!}#O&y#P#Q'O#Y#Z'T#b#c'r#h#i(Z#o#p(r#q#r(w~!]Oe~~!`Wpq!]qr!]rs!xs#O!]#O#P!}#P;'S!];'S;=`$o<%lO!]~!}Og~~#QXrs!]!P!Q!]#O#P!]#U#V!]#Y#Z!]#b#c!]#f#g!]#h#i!]#i#j#m~#pR!Q![#y!c!i#y#T#Z#y~#|R!Q![$V!c!i$V#T#Z$V~$YR!Q![$c!c!i$c#T#Z$c~$fR!Q![!]!c!i!]#T#Z!]~$rP;=`<%l!]~$zO]~~$}Q!Q!R%T!R![&c~%YRT~!O!P%c!g!h%w#X#Y%w~%fP!Q![%i~%nRT~!Q![%i!g!h%w#X#Y%w~%zR{|&T}!O&T!Q![&Z~&WP!Q![&Z~&`PT~!Q![&Z~&hST~!O!P%c!Q![&c!g!h%w#X#Y%w~&yO[~~'OO_~~'TO^~~'WP#T#U'Z~'^P#`#a'a~'dP#g#h'g~'jP#X#Y'm~'rOR~~'uP#i#j'x~'{P#`#a(O~(RP#`#a(U~(ZOS~~(^P#f#g(a~(dP#i#j(g~(jP#X#Y(m~(rOQ~~(wOW~~(|OV~",
	tokenizers: [0],
	topRules: { JsonText: [0, 1] },
	tokenPrec: 0
});
function ik(e, t) {
	let n;
	return (n = e.message.match(/at position (\d+)/)) ? Math.min(+n[1], t.length) : (n = e.message.match(/at line (\d+) column (\d+)/)) ? Math.min(t.line(+n[1]).from + +n[2] - 1, t.length) : 0;
}
var ak = /*@__PURE__*/ d0.define({
	name: "json",
	parser: /*@__PURE__*/ rk.configure({ props: [/*@__PURE__*/ nv.add({
		Object: /*@__PURE__*/ uv({ except: /^\s*\}/ }),
		Array: /*@__PURE__*/ uv({ except: /^\s*\]/ })
	}), /*@__PURE__*/ fv.add({ "Object Array": pv })] }),
	languageData: {
		closeBrackets: { brackets: [
			"[",
			"{",
			"\""
		] },
		indentOnInput: /^\s*[\}\]]$/
	}
}), 
// node_modules/codemirror-json-schema/dist/parsers/json-parser.js
ok = (/* @__PURE__ */ e(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.parse = e.stripComments = e.enableErrorLogging = e.disableErrorLogging = e.setErrorLogger = void 0;
	var t = console.error;
	function n(e) {
		let t = [], n = !1, r = "", i = !1, a = !1, o = !1, s = !1, c = !1, l = 0;
		for (let u of e) {
			if (n) {
				if (i) {
					i = !1, t.push(u);
					continue;
				}
				if (u === "\\") {
					i = !0, t.push(u);
					continue;
				}
				if (u === r) {
					n = !1, t.push(u);
					continue;
				}
				t.push(u);
				continue;
			}
			if (a) {
				u === "\n" && (a = !1);
				continue;
			}
			let e = t.length, d = e === 0 ? "" : t[e - 1];
			if (o) {
				if (u === "*") {
					s = !0;
					continue;
				}
				if (s && u === "/") {
					o = !1;
					continue;
				}
				s = !1;
			} else if (c) {
				if (u === "-") {
					l++;
					continue;
				}
				if (l >= 2 && u === ">") {
					c = !1;
					continue;
				}
				l = 0;
			} else d === "/" && u === "/" ? (t.pop(), a = !0) : d === "/" && u === "*" ? (t.pop(), o = !0, s = !1) : u === "\"" || u === "'" || u === "`" ? (n = !0, r = u, i = !1, t.push(u)) : e >= 4 && u === "-" && t[e - 1] === "-" && t[e - 2] === "!" && t[e - 3] === "<" ? (c = !0, t.pop(), t.pop(), t.pop()) : t.push(u);
		}
		return t.join("");
	}
	function r(e) {
		if (e !== void 0) {
			if (e === null) return null;
			if (e === "") return "";
			e = n(e), e = e.replace(/\\+$/, (e) => e.length % 2 == 0 ? e : e.slice(0, -1));
			try {
				let t = JSON.parse(e);
				return r.lastParseReminding = "", t;
			} catch (t) {
				let n = e.trimStart(), [o, s] = n[0] === ":" ? i(e, t, void 0) : n.includes("```") ? a(e, t, void 0) : i(e, t, g);
				if (o === "" && e.length > 0 && e.includes("```")) return a(e, t, void 0);
				if (r.lastParseReminding = s, r.onExtraToken && s.length > 0) {
					let t = s.trimEnd();
					r.lastParseReminding = t, t.length > 0 && r.onExtraToken(e, o, t);
				}
				return o;
			}
		}
	}
	e.setErrorLogger = function(e) {
		t = e;
	}, e.disableErrorLogging = function() {
		t = () => {};
	}, e.enableErrorLogging = function() {
		t = console.error;
	}, e.stripComments = n, e.parse = r;
	{
		let n = r = e.parse ||= {};
		n.onExtraToken = (e, n, r) => {
			t("parsed json with extra tokens:", {
				text: e,
				data: n,
				reminding: r
			});
		};
	}
	function i(e, n, r) {
		let i = s[e[0]];
		if ((!i || i === _ && !S(e, "true") || i === v && !S(e, "false") || i === y && !S(e, "null")) && (i = r), !i) throw t(`no parser registered for ${JSON.stringify(e[0])}:`, { s: e }), n;
		return i(e, n, r);
	}
	function a(e, t, n) {
		let r = e.indexOf("```"), a = e.indexOf("```json"), [o, s] = i(r === a ? e.substring(a + 7) : e.substring(r + 3), t, n), c = s.trimStart();
		return c.startsWith("```") && (c = c.substring(3).trimStart()), [o, c];
	}
	function o(e, t, n, r) {
		return e[0] === "\"" ? f(e) : e[0] === "'" ? m(e) : e[0] === "`" ? h(e) : g(e, t, n, r);
	}
	var s = {};
	function c(e) {
		return e.trimLeft();
	}
	function l(e, t, n) {
		return e = c(e), i(e, t, n);
	}
	s[" "] = l, s["\r"] = l, s["\n"] = l, s["	"] = l, s["["] = function(e, t, n) {
		e = e.substr(1);
		let r = [];
		for (e = c(e); e.length > 0;) {
			if (e[0] === "]") {
				e = e.substr(1);
				break;
			}
			let a = i(e, t, (e, t) => g(e, t, n, [",", "]"]));
			r.push(a[0]), e = a[1], (e = c(e))[0] === "," && (e = e.substring(1), e = c(e));
		}
		return [r, e];
	};
	for (let e of "0123456789.-") s[e] = u;
	function u(e) {
		for (let t = 0; t < e.length; t++) {
			if (s[e[t]] === u) continue;
			let n = e.substring(0, t);
			return e = e.substring(t), [d(n), e];
		}
		return [d(e), ""];
	}
	function d(e) {
		if (e === "-") return -0;
		let t = +e;
		return Number.isNaN(t) ? e : t;
	}
	function f(e) {
		for (let t = 1; t < e.length; t++) {
			let n = e[t];
			if (n === "\\") t++;
			else if (n === "\"") {
				let n = p(e.substring(0, t + 1));
				return e = e.substring(t + 1), [JSON.parse(n), e];
			}
		}
		return [JSON.parse(p(e) + "\""), ""];
	}
	function p(e) {
		return e.replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r");
	}
	function m(e) {
		for (let t = 1; t < e.length; t++) {
			let n = e[t];
			if (n === "\\") t++;
			else if (n === "'") {
				let n = p(e.substring(1, t));
				return e = e.substring(t + 1), [n, e];
			}
		}
		return [p(e.slice(1)), ""];
	}
	function h(e) {
		let t = [], n = !1, r = 0;
		for (let i = 1; i < e.length; i++) {
			let a = e[i];
			if (n) t.push(a), n = !1;
			else if (a === "\\") n = !0, r++;
			else {
				if (a === "`") {
					let n = t.join("");
					return e = e.substring(n.length + r + 2), [n, e];
				}
				t.push(a);
			}
		}
		return [t.join(""), e.slice(1)];
	}
	function g(e, t, n, r = [" "]) {
		let i = Math.min(...r.map((t) => {
			let n = e.indexOf(t);
			return n === -1 ? e.length : n;
		}));
		return [e.substring(0, i).trim(), e.substring(i)];
	}
	function _(e, t) {
		return b(e, "true", !0, t);
	}
	function v(e, t) {
		return b(e, "false", !1, t);
	}
	s["\""] = f, s["'"] = m, s["`"] = h, s["{"] = function(e, t, n) {
		e = e.substr(1);
		let r = {};
		for (e = c(e); e.length > 0;) {
			if (e[0] === "}") {
				e = e.substr(1);
				break;
			}
			let a = o(e, t, n, [":", "}"]), s = a[0];
			if (e = a[1], (e = c(e))[0] !== ":" || (e = e.substr(1), (e = c(e)).length === 0)) {
				r[s] = void 0;
				break;
			}
			let l = i(e, t, n);
			r[s] = l[0], e = l[1], (e = c(e))[0] === "," && (e = e.substr(1), e = c(e));
		}
		return [r, e];
	}, s.t = _, s.f = v, s.n = y;
	function y(e, t) {
		return b(e, "null", null, t);
	}
	function b(e, n, r, i) {
		for (let a = n.length; a >= 1; a--) {
			if (e.startsWith(n.slice(0, a))) return [r, e.slice(a)];
			if (e.length >= a) throw t(`expect token "${n}" but got "${e.slice(0, a)}"`), i;
		}
		/* istanbul ignore next */
		{
			let r = JSON.stringify(e.slice(0, n.length));
			throw t(`unknown token starting with ${r}:`, { s: e }), i;
		}
	}
	var x = " 	\r\n{}[],:\"'`";
	function S(e, t) {
		if (e.length > t.length && !x.includes(e[t.length])) return !1;
		for (let n = Math.min(e.length, t.length); n >= 1; n--) {
			if (e.startsWith(t.slice(0, n))) return !0;
			if (e.length >= n) return !1;
		}
		return !1;
	}
})))();
function sk(e) {
	let t = null;
	try {
		t = JSON.parse(e.doc.toString());
	} catch {
		try {
			t = (0, ok.parse)(e.doc.toString());
		} catch {}
	}
	let n = o7(e, G.JSON);
	return {
		data: t,
		pointers: n
	};
}
// node_modules/codemirror-json-schema/dist/parsers/json5-parser.js
var ck = /* @__PURE__ */ n((/* @__PURE__ */ e(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : n.JSON5 = i();
	})(n, (function() {
		function e(e, t) {
			return t = { exports: {} }, e(t, t.exports), t.exports;
		}
		var t = e(function(e) {
			var t = e.exports = typeof window < "u" && window.Math == Math ? window : typeof self < "u" && self.Math == Math ? self : Function("return this")();
			typeof __g == "number" && (__g = t);
		}), n = e(function(e) {
			var t = e.exports = { version: "2.6.5" };
			typeof __e == "number" && (__e = t);
		});
		n.version;
		var r = function(e) {
			return typeof e == "object" ? e !== null : typeof e == "function";
		}, i = function(e) {
			if (!r(e)) throw TypeError(e + " is not an object!");
			return e;
		}, a = function(e) {
			try {
				return !!e();
			} catch {
				return !0;
			}
		}, o = !a(function() {
			return Object.defineProperty({}, "a", { get: function() {
				return 7;
			} }).a != 7;
		}), s = t.document, c = r(s) && r(s.createElement), l = !o && !a(function() {
			return Object.defineProperty(c ? s.createElement("div") : {}, "a", { get: function() {
				return 7;
			} }).a != 7;
		}), u = function(e, t) {
			if (!r(e)) return e;
			var n, i;
			if (t && typeof (n = e.toString) == "function" && !r(i = n.call(e)) || typeof (n = e.valueOf) == "function" && !r(i = n.call(e)) || !t && typeof (n = e.toString) == "function" && !r(i = n.call(e))) return i;
			throw TypeError("Can't convert object to primitive value");
		}, d = Object.defineProperty, f = { f: o ? Object.defineProperty : function(e, t, n) {
			if (i(e), t = u(t, !0), i(n), l) try {
				return d(e, t, n);
			} catch {}
			if ("get" in n || "set" in n) throw TypeError("Accessors not supported!");
			return "value" in n && (e[t] = n.value), e;
		} }, p = o ? function(e, t, n) {
			return f.f(e, t, {
				enumerable: !1,
				configurable: !0,
				writable: !0,
				value: n
			});
		} : function(e, t, n) {
			return e[t] = n, e;
		}, m = {}.hasOwnProperty, h = function(e, t) {
			return m.call(e, t);
		}, g = 0, _ = Math.random(), v = e(function(e) {
			var r = "__core-js_shared__", i = t[r] || (t[r] = {});
			(e.exports = function(e, t) {
				return i[e] || (i[e] = t === void 0 ? {} : t);
			})("versions", []).push({
				version: n.version,
				mode: "global",
				copyright: "© 2019 Denis Pushkarev (zloirock.ru)"
			});
		})("native-function-to-string", Function.toString), y = e(function(e) {
			var r = `Symbol(src)_${(++g + _).toString(36)}`, i = "toString", a = ("" + v).split(i);
			n.inspectSource = function(e) {
				return v.call(e);
			}, (e.exports = function(e, n, i, o) {
				var s = typeof i == "function";
				s && (h(i, "name") || p(i, "name", n)), e[n] !== i && (s && (h(i, r) || p(i, r, e[n] ? "" + e[n] : a.join(String(n)))), e === t ? e[n] = i : o ? e[n] ? e[n] = i : p(e, n, i) : (delete e[n], p(e, n, i)));
			})(Function.prototype, i, function() {
				return typeof this == "function" && this[r] || v.call(this);
			});
		}), b = function(e) {
			if (typeof e != "function") throw TypeError(e + " is not a function!");
			return e;
		}, x = function(e, t, n) {
			if (b(e), t === void 0) return e;
			switch (n) {
				case 1: return function(n) {
					return e.call(t, n);
				};
				case 2: return function(n, r) {
					return e.call(t, n, r);
				};
				case 3: return function(n, r, i) {
					return e.call(t, n, r, i);
				};
			}
			return function() {
				return e.apply(t, arguments);
			};
		}, S = "prototype", C = function(e, r, i) {
			var a = e & C.F, o = e & C.G, s = e & C.S, c = e & C.P, l = e & C.B, u = o ? t : s ? t[r] || (t[r] = {}) : (t[r] || {})[S], d = o ? n : n[r] || (n[r] = {}), f = d[S] || (d[S] = {}), m, h, g, _;
			for (m in o && (i = r), i) h = !a && u && u[m] !== void 0, g = (h ? u : i)[m], _ = l && h ? x(g, t) : c && typeof g == "function" ? x(Function.call, g) : g, u && y(u, m, g, e & C.U), d[m] != g && p(d, m, _), c && f[m] != g && (f[m] = g);
		};
		t.core = n, C.F = 1, C.G = 2, C.S = 4, C.P = 8, C.B = 16, C.W = 32, C.U = 64, C.R = 128;
		var ee = Math.ceil, te = Math.floor, ne = function(e) {
			return isNaN(e = +e) ? 0 : (e > 0 ? te : ee)(e);
		}, re = function(e) {
			if (e == null) throw TypeError("Can't call method on  " + e);
			return e;
		}, ie = function(e, t) {
			var n = String(re(e)), r = ne(t), i = n.length, a, o;
			return r < 0 || r >= i ? void 0 : (a = n.charCodeAt(r)) < 55296 || a > 56319 || r + 1 === i || (o = n.charCodeAt(r + 1)) < 56320 || o > 57343 ? a : (a - 55296 << 10) + (o - 56320) + 65536;
		};
		C(C.P, "String", { codePointAt: function(e) {
			return ie(this, e);
		} }), n.String.codePointAt;
		var ae = Math.max, oe = Math.min, se = function(e, t) {
			return (e = ne(e)) < 0 ? ae(e + t, 0) : oe(e, t);
		}, ce = String.fromCharCode, le = String.fromCodePoint;
		C(C.S + C.F * (!!le && le.length != 1), "String", { fromCodePoint: function(e) {
			for (var t = arguments, n = [], r = arguments.length, i = 0, a; r > i;) {
				if (a = +t[i++], se(a, 1114111) !== a) throw RangeError(a + " is not a valid code point");
				n.push(a < 65536 ? ce(a) : ce(((a -= 65536) >> 10) + 55296, a % 1024 + 56320));
			}
			return n.join("");
		} }), n.String.fromCodePoint;
		var ue = {
			Space_Separator: /[\u1680\u2000-\u200A\u202F\u205F\u3000]/,
			ID_Start: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE83\uDE86-\uDE89\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]/,
			ID_Continue: /[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D00-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF9\u1D00-\u1DF9\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDE00-\uDE3E\uDE47\uDE50-\uDE83\uDE86-\uDE99\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/
		}, de = {
			isSpaceSeparator: function(e) {
				return typeof e == "string" && ue.Space_Separator.test(e);
			},
			isIdStartChar: function(e) {
				return typeof e == "string" && (e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e === "$" || e === "_" || ue.ID_Start.test(e));
			},
			isIdContinueChar: function(e) {
				return typeof e == "string" && (e >= "a" && e <= "z" || e >= "A" && e <= "Z" || e >= "0" && e <= "9" || e === "$" || e === "_" || e === "‌" || e === "‍" || ue.ID_Continue.test(e));
			},
			isDigit: function(e) {
				return typeof e == "string" && /[0-9]/.test(e);
			},
			isHexDigit: function(e) {
				return typeof e == "string" && /[0-9A-Fa-f]/.test(e);
			}
		}, fe, pe, me, he, ge, _e, ve, ye, be, xe = function(e, t) {
			fe = String(e), pe = "start", me = [], he = 0, ge = 1, _e = 0, be = ye = ve = void 0;
			do
				ve = Te(), at[pe]();
			while (ve.type !== "eof");
			return typeof t == "function" ? Se({ "": be }, "", t) : be;
		};
		function Se(e, t, n) {
			var r = e[t];
			if (typeof r == "object" && r) {
				if (Array.isArray(r)) for (var i = 0; i < r.length; i++) {
					var a = String(i), o = Se(r, a, n);
					o === void 0 ? delete r[a] : Object.defineProperty(r, a, {
						value: o,
						writable: !0,
						enumerable: !0,
						configurable: !0
					});
				}
				else for (var s in r) {
					var c = Se(r, s, n);
					c === void 0 ? delete r[s] : Object.defineProperty(r, s, {
						value: c,
						writable: !0,
						enumerable: !0,
						configurable: !0
					});
				}
			}
			return n.call(e, t, r);
		}
		var w, T, Ce, we, E;
		function Te() {
			for (w = "default", T = "", Ce = !1, we = 1;;) {
				E = Ee();
				var e = et[w]();
				if (e) return e;
			}
		}
		function Ee() {
			if (fe[he]) return String.fromCodePoint(fe.codePointAt(he));
		}
		function D() {
			var e = Ee();
			return e === "\n" ? (ge++, _e = 0) : e ? _e += e.length : _e++, e && (he += e.length), e;
		}
		var et = {
			default: function() {
				switch (E) {
					case "	":
					case "\v":
					case "\f":
					case " ":
					case "\xA0":
					case "﻿":
					case "\n":
					case "\r":
					case "\u2028":
					case "\u2029":
						D();
						return;
					case "/":
						D(), w = "comment";
						return;
					case void 0: return D(), O("eof");
				}
				if (de.isSpaceSeparator(E)) D();
				else return et[pe]();
			},
			comment: function() {
				switch (E) {
					case "*":
						D(), w = "multiLineComment";
						return;
					case "/":
						D(), w = "singleLineComment";
						return;
				}
				throw k(D());
			},
			multiLineComment: function() {
				switch (E) {
					case "*":
						D(), w = "multiLineCommentAsterisk";
						return;
					case void 0: throw k(D());
				}
				D();
			},
			multiLineCommentAsterisk: function() {
				switch (E) {
					case "*":
						D();
						return;
					case "/":
						D(), w = "default";
						return;
					case void 0: throw k(D());
				}
				D(), w = "multiLineComment";
			},
			singleLineComment: function() {
				switch (E) {
					case "\n":
					case "\r":
					case "\u2028":
					case "\u2029":
						D(), w = "default";
						return;
					case void 0: return D(), O("eof");
				}
				D();
			},
			value: function() {
				switch (E) {
					case "{":
					case "[": return O("punctuator", D());
					case "n": return D(), tt("ull"), O("null", null);
					case "t": return D(), tt("rue"), O("boolean", !0);
					case "f": return D(), tt("alse"), O("boolean", !1);
					case "-":
					case "+":
						D() === "-" && (we = -1), w = "sign";
						return;
					case ".":
						T = D(), w = "decimalPointLeading";
						return;
					case "0":
						T = D(), w = "zero";
						return;
					case "1":
					case "2":
					case "3":
					case "4":
					case "5":
					case "6":
					case "7":
					case "8":
					case "9":
						T = D(), w = "decimalInteger";
						return;
					case "I": return D(), tt("nfinity"), O("numeric", 1e400);
					case "N": return D(), tt("aN"), O("numeric", NaN);
					case "\"":
					case "'":
						Ce = D() === "\"", T = "", w = "string";
						return;
				}
				throw k(D());
			},
			identifierNameStartEscape: function() {
				if (E !== "u") throw k(D());
				D();
				var e = it();
				switch (e) {
					case "$":
					case "_": break;
					default: if (!de.isIdStartChar(e)) throw lt();
				}
				T += e, w = "identifierName";
			},
			identifierName: function() {
				switch (E) {
					case "$":
					case "_":
					case "‌":
					case "‍":
						T += D();
						return;
					case "\\":
						D(), w = "identifierNameEscape";
						return;
				}
				if (de.isIdContinueChar(E)) T += D();
				else return O("identifier", T);
			},
			identifierNameEscape: function() {
				if (E !== "u") throw k(D());
				D();
				var e = it();
				switch (e) {
					case "$":
					case "_":
					case "‌":
					case "‍": break;
					default: if (!de.isIdContinueChar(e)) throw lt();
				}
				T += e, w = "identifierName";
			},
			sign: function() {
				switch (E) {
					case ".":
						T = D(), w = "decimalPointLeading";
						return;
					case "0":
						T = D(), w = "zero";
						return;
					case "1":
					case "2":
					case "3":
					case "4":
					case "5":
					case "6":
					case "7":
					case "8":
					case "9":
						T = D(), w = "decimalInteger";
						return;
					case "I": return D(), tt("nfinity"), O("numeric", we * 1e400);
					case "N": return D(), tt("aN"), O("numeric", NaN);
				}
				throw k(D());
			},
			zero: function() {
				switch (E) {
					case ".":
						T += D(), w = "decimalPoint";
						return;
					case "e":
					case "E":
						T += D(), w = "decimalExponent";
						return;
					case "x":
					case "X":
						T += D(), w = "hexadecimal";
						return;
				}
				return O("numeric", we * 0);
			},
			decimalInteger: function() {
				switch (E) {
					case ".":
						T += D(), w = "decimalPoint";
						return;
					case "e":
					case "E":
						T += D(), w = "decimalExponent";
						return;
				}
				if (de.isDigit(E)) T += D();
				else return O("numeric", we * Number(T));
			},
			decimalPointLeading: function() {
				if (de.isDigit(E)) T += D(), w = "decimalFraction";
				else throw k(D());
			},
			decimalPoint: function() {
				switch (E) {
					case "e":
					case "E":
						T += D(), w = "decimalExponent";
						return;
				}
				if (de.isDigit(E)) T += D(), w = "decimalFraction";
				else return O("numeric", we * Number(T));
			},
			decimalFraction: function() {
				switch (E) {
					case "e":
					case "E":
						T += D(), w = "decimalExponent";
						return;
				}
				if (de.isDigit(E)) T += D();
				else return O("numeric", we * Number(T));
			},
			decimalExponent: function() {
				switch (E) {
					case "+":
					case "-":
						T += D(), w = "decimalExponentSign";
						return;
				}
				if (de.isDigit(E)) T += D(), w = "decimalExponentInteger";
				else throw k(D());
			},
			decimalExponentSign: function() {
				if (de.isDigit(E)) T += D(), w = "decimalExponentInteger";
				else throw k(D());
			},
			decimalExponentInteger: function() {
				if (de.isDigit(E)) T += D();
				else return O("numeric", we * Number(T));
			},
			hexadecimal: function() {
				if (de.isHexDigit(E)) T += D(), w = "hexadecimalInteger";
				else throw k(D());
			},
			hexadecimalInteger: function() {
				if (de.isHexDigit(E)) T += D();
				else return O("numeric", we * Number(T));
			},
			string: function() {
				switch (E) {
					case "\\":
						D(), T += nt();
						return;
					case "\"":
						if (Ce) return D(), O("string", T);
						T += D();
						return;
					case "'":
						if (!Ce) return D(), O("string", T);
						T += D();
						return;
					case "\n":
					case "\r": throw k(D());
					case "\u2028":
					case "\u2029":
						ut(E);
						break;
					case void 0: throw k(D());
				}
				T += D();
			},
			start: function() {
				switch (E) {
					case "{":
					case "[": return O("punctuator", D());
				}
				w = "value";
			},
			beforePropertyName: function() {
				switch (E) {
					case "$":
					case "_":
						T = D(), w = "identifierName";
						return;
					case "\\":
						D(), w = "identifierNameStartEscape";
						return;
					case "}": return O("punctuator", D());
					case "\"":
					case "'":
						Ce = D() === "\"", w = "string";
						return;
				}
				if (de.isIdStartChar(E)) T += D(), w = "identifierName";
				else throw k(D());
			},
			afterPropertyName: function() {
				if (E === ":") return O("punctuator", D());
				throw k(D());
			},
			beforePropertyValue: function() {
				w = "value";
			},
			afterPropertyValue: function() {
				switch (E) {
					case ",":
					case "}": return O("punctuator", D());
				}
				throw k(D());
			},
			beforeArrayValue: function() {
				if (E === "]") return O("punctuator", D());
				w = "value";
			},
			afterArrayValue: function() {
				switch (E) {
					case ",":
					case "]": return O("punctuator", D());
				}
				throw k(D());
			},
			end: function() {
				throw k(D());
			}
		};
		function O(e, t) {
			return {
				type: e,
				value: t,
				line: ge,
				column: _e
			};
		}
		function tt(e) {
			for (var t = 0, n = e; t < n.length; t += 1) {
				var r = n[t];
				if (Ee() !== r) throw k(D());
				D();
			}
		}
		function nt() {
			switch (Ee()) {
				case "b": return D(), "\b";
				case "f": return D(), "\f";
				case "n": return D(), "\n";
				case "r": return D(), "\r";
				case "t": return D(), "	";
				case "v": return D(), "\v";
				case "0":
					if (D(), de.isDigit(Ee())) throw k(D());
					return "\0";
				case "x": return D(), rt();
				case "u": return D(), it();
				case "\n":
				case "\u2028":
				case "\u2029": return D(), "";
				case "\r": return D(), Ee() === "\n" && D(), "";
				case "1":
				case "2":
				case "3":
				case "4":
				case "5":
				case "6":
				case "7":
				case "8":
				case "9":
				case void 0: throw k(D());
			}
			return D();
		}
		function rt() {
			var e = "", t = Ee();
			if (!de.isHexDigit(t) || (e += D(), t = Ee(), !de.isHexDigit(t))) throw k(D());
			return e += D(), String.fromCodePoint(parseInt(e, 16));
		}
		function it() {
			for (var e = "", t = 4; t-- > 0;) {
				var n = Ee();
				if (!de.isHexDigit(n)) throw k(D());
				e += D();
			}
			return String.fromCodePoint(parseInt(e, 16));
		}
		var at = {
			start: function() {
				if (ve.type === "eof") throw ct();
				ot();
			},
			beforePropertyName: function() {
				switch (ve.type) {
					case "identifier":
					case "string":
						ye = ve.value, pe = "afterPropertyName";
						return;
					case "punctuator":
						st();
						return;
					case "eof": throw ct();
				}
			},
			afterPropertyName: function() {
				if (ve.type === "eof") throw ct();
				pe = "beforePropertyValue";
			},
			beforePropertyValue: function() {
				if (ve.type === "eof") throw ct();
				ot();
			},
			beforeArrayValue: function() {
				if (ve.type === "eof") throw ct();
				ve.type === "punctuator" && ve.value === "]" ? st() : ot();
			},
			afterPropertyValue: function() {
				if (ve.type === "eof") throw ct();
				switch (ve.value) {
					case ",":
						pe = "beforePropertyName";
						return;
					case "}": st();
				}
			},
			afterArrayValue: function() {
				if (ve.type === "eof") throw ct();
				switch (ve.value) {
					case ",":
						pe = "beforeArrayValue";
						return;
					case "]": st();
				}
			},
			end: function() {}
		};
		function ot() {
			var e;
			switch (ve.type) {
				case "punctuator":
					switch (ve.value) {
						case "{":
							e = {};
							break;
						case "[": e = [];
					}
					break;
				case "null":
				case "boolean":
				case "numeric":
				case "string": e = ve.value;
			}
			if (be === void 0) be = e;
			else {
				var t = me[me.length - 1];
				Array.isArray(t) ? t.push(e) : Object.defineProperty(t, ye, {
					value: e,
					writable: !0,
					enumerable: !0,
					configurable: !0
				});
			}
			if (typeof e == "object" && e) me.push(e), pe = Array.isArray(e) ? "beforeArrayValue" : "beforePropertyName";
			else {
				var n = me[me.length - 1];
				pe = n == null ? "end" : Array.isArray(n) ? "afterArrayValue" : "afterPropertyValue";
			}
		}
		function st() {
			me.pop();
			var e = me[me.length - 1];
			pe = e == null ? "end" : Array.isArray(e) ? "afterArrayValue" : "afterPropertyValue";
		}
		function k(e) {
			return ft(e === void 0 ? "JSON5: invalid end of input at " + ge + ":" + _e : "JSON5: invalid character '" + dt(e) + "' at " + ge + ":" + _e);
		}
		function ct() {
			return ft("JSON5: invalid end of input at " + ge + ":" + _e);
		}
		function lt() {
			return _e -= 5, ft("JSON5: invalid identifier character at " + ge + ":" + _e);
		}
		function ut(e) {
			console.warn("JSON5: '" + dt(e) + "' in strings is not valid ECMAScript; consider escaping");
		}
		function dt(e) {
			var t = {
				"'": "\\'",
				"\"": "\\\"",
				"\\": "\\\\",
				"\b": "\\b",
				"\f": "\\f",
				"\n": "\\n",
				"\r": "\\r",
				"	": "\\t",
				"\v": "\\v",
				"\0": "\\0",
				"\u2028": "\\u2028",
				"\u2029": "\\u2029"
			};
			if (t[e]) return t[e];
			if (e < " ") {
				var n = e.charCodeAt(0).toString(16);
				return "\\x" + ("00" + n).substring(n.length);
			}
			return e;
		}
		function ft(e) {
			var t = SyntaxError(e);
			return t.lineNumber = ge, t.columnNumber = _e, t;
		}
		return {
			parse: xe,
			stringify: function(e, t, n) {
				var r = [], i = "", a, o, s = "", c;
				if (typeof t == "object" && t && !Array.isArray(t) && (n = t.space, c = t.quote, t = t.replacer), typeof t == "function") o = t;
				else if (Array.isArray(t)) {
					a = [];
					for (var l = 0, u = t; l < u.length; l += 1) {
						var d = u[l], f = void 0;
						typeof d == "string" ? f = d : (typeof d == "number" || d instanceof String || d instanceof Number) && (f = String(d)), f !== void 0 && a.indexOf(f) < 0 && a.push(f);
					}
				}
				return n instanceof Number ? n = Number(n) : n instanceof String && (n = String(n)), typeof n == "number" ? n > 0 && (n = Math.min(10, Math.floor(n)), s = "          ".substr(0, n)) : typeof n == "string" && (s = n.substr(0, 10)), p("", { "": e });
				function p(e, t) {
					var n = t[e];
					switch (n != null && (typeof n.toJSON5 == "function" ? n = n.toJSON5(e) : typeof n.toJSON == "function" && (n = n.toJSON(e))), o && (n = o.call(t, e, n)), n instanceof Number ? n = Number(n) : n instanceof String ? n = String(n) : n instanceof Boolean && (n = n.valueOf()), n) {
						case null: return "null";
						case !0: return "true";
						case !1: return "false";
					}
					if (typeof n == "string") return m(n, !1);
					if (typeof n == "number") return String(n);
					if (typeof n == "object") return Array.isArray(n) ? function(e) {
						if (r.indexOf(e) >= 0) throw TypeError("Converting circular structure to JSON5");
						r.push(e);
						var t = i;
						i += s;
						for (var n = [], a = 0; a < e.length; a++) {
							var o = p(String(a), e);
							n.push(o === void 0 ? "null" : o);
						}
						var c;
						if (n.length === 0) c = "[]";
						else if (s === "") c = "[" + n.join(",") + "]";
						else {
							var l = ",\n" + i, u = n.join(l);
							c = "[\n" + i + u + ",\n" + t + "]";
						}
						return r.pop(), i = t, c;
					}(n) : function(e) {
						if (r.indexOf(e) >= 0) throw TypeError("Converting circular structure to JSON5");
						r.push(e);
						var t = i;
						i += s;
						for (var n = a || Object.keys(e), o = [], c = 0, l = n; c < l.length; c += 1) {
							var u = l[c], d = p(u, e);
							if (d !== void 0) {
								var f = h(u) + ":";
								s !== "" && (f += " "), f += d, o.push(f);
							}
						}
						var m;
						if (o.length === 0) m = "{}";
						else {
							var g;
							if (s === "") g = o.join(","), m = "{" + g + "}";
							else {
								var _ = ",\n" + i;
								g = o.join(_), m = "{\n" + i + g + ",\n" + t + "}";
							}
						}
						return r.pop(), i = t, m;
					}(n);
				}
				function m(e) {
					for (var t = {
						"'": .1,
						"\"": .2
					}, n = {
						"'": "\\'",
						"\"": "\\\"",
						"\\": "\\\\",
						"\b": "\\b",
						"\f": "\\f",
						"\n": "\\n",
						"\r": "\\r",
						"	": "\\t",
						"\v": "\\v",
						"\0": "\\0",
						"\u2028": "\\u2028",
						"\u2029": "\\u2029"
					}, r = "", i = 0; i < e.length; i++) {
						var a = e[i];
						switch (a) {
							case "'":
							case "\"":
								t[a]++, r += a;
								continue;
							case "\0": if (de.isDigit(e[i + 1])) {
								r += "\\x00";
								continue;
							}
						}
						if (n[a]) r += n[a];
						else if (a < " ") {
							var o = a.charCodeAt(0).toString(16);
							r += "\\x" + ("00" + o).substring(o.length);
						} else r += a;
					}
					var s = c || Object.keys(t).reduce(function(e, n) {
						return t[e] < t[n] ? e : n;
					});
					return r = r.replace(new RegExp(s, "g"), n[s]), s + r + s;
				}
				function h(e) {
					if (e.length === 0) return m(e, !0);
					var t = String.fromCodePoint(e.codePointAt(0));
					if (!de.isIdStartChar(t)) return m(e, !0);
					for (var n = t.length; n < e.length; n++) if (!de.isIdContinueChar(String.fromCodePoint(e.codePointAt(n)))) return m(e, !0);
					return e;
				}
			}
		};
	}));
})))(), 1);
function lk(e) {
	let t = e.doc.toString(), n = null;
	try {
		n = ck.default.parse(t);
	} catch {
		try {
			n = (0, ok.parse)(t);
		} catch {}
	}
	let r = o7(e, G.JSON5);
	return {
		data: n,
		pointers: r
	};
}
// node_modules/yaml/browser/dist/nodes/identity.js
var uk = Symbol.for("yaml.alias"), dk = Symbol.for("yaml.document"), fk = Symbol.for("yaml.map"), pk = Symbol.for("yaml.pair"), mk = Symbol.for("yaml.scalar"), hk = Symbol.for("yaml.seq"), gk = Symbol.for("yaml.node.type"), _k = (e) => !!e && typeof e == "object" && e[gk] === uk, vk = (e) => !!e && typeof e == "object" && e[gk] === dk, yk = (e) => !!e && typeof e == "object" && e[gk] === fk, bk = (e) => !!e && typeof e == "object" && e[gk] === pk, J = (e) => !!e && typeof e == "object" && e[gk] === mk, xk = (e) => !!e && typeof e == "object" && e[gk] === hk;
function Sk(e) {
	if (e && typeof e == "object") switch (e[gk]) {
		case fk:
		case hk: return !0;
	}
	return !1;
}
function Ck(e) {
	if (e && typeof e == "object") switch (e[gk]) {
		case uk:
		case fk:
		case mk:
		case hk: return !0;
	}
	return !1;
}
var wk = (e) => (J(e) || Sk(e)) && !!e.anchor, 
// node_modules/yaml/browser/dist/visit.js
Tk = Symbol("break visit"), Ek = Symbol("skip children"), eA = Symbol("remove node");
function tA(e, t) {
	let n = aA(t);
	vk(e) ? nA(null, e.contents, n, Object.freeze([e])) === eA && (e.contents = null) : nA(null, e, n, Object.freeze([]));
}
function nA(e, t, n, r) {
	let i = oA(e, t, n, r);
	if (Ck(i) || bk(i)) return sA(e, r, i), nA(e, i, n, r);
	if (typeof i != "symbol") {
		if (Sk(t)) {
			r = Object.freeze(r.concat(t));
			for (let e = 0; e < t.items.length; ++e) {
				let i = nA(e, t.items[e], n, r);
				if (typeof i == "number") e = i - 1;
				else if (i === Tk) return Tk;
				else i === eA && (t.items.splice(e, 1), --e);
			}
		} else if (bk(t)) {
			r = Object.freeze(r.concat(t));
			let e = nA("key", t.key, n, r);
			if (e === Tk) return Tk;
			e === eA && (t.key = null);
			let i = nA("value", t.value, n, r);
			if (i === Tk) return Tk;
			i === eA && (t.value = null);
		}
	}
	return i;
}
async function rA(e, t) {
	let n = aA(t);
	vk(e) ? await iA(null, e.contents, n, Object.freeze([e])) === eA && (e.contents = null) : await iA(null, e, n, Object.freeze([]));
}
tA.BREAK = Tk, tA.SKIP = Ek, tA.REMOVE = eA, rA.BREAK = Tk, rA.SKIP = Ek, rA.REMOVE = eA;
async function iA(e, t, n, r) {
	let i = await oA(e, t, n, r);
	if (Ck(i) || bk(i)) return sA(e, r, i), iA(e, i, n, r);
	if (typeof i != "symbol") {
		if (Sk(t)) {
			r = Object.freeze(r.concat(t));
			for (let e = 0; e < t.items.length; ++e) {
				let i = await iA(e, t.items[e], n, r);
				if (typeof i == "number") e = i - 1;
				else if (i === Tk) return Tk;
				else i === eA && (t.items.splice(e, 1), --e);
			}
		} else if (bk(t)) {
			r = Object.freeze(r.concat(t));
			let e = await iA("key", t.key, n, r);
			if (e === Tk) return Tk;
			e === eA && (t.key = null);
			let i = await iA("value", t.value, n, r);
			if (i === Tk) return Tk;
			i === eA && (t.value = null);
		}
	}
	return i;
}
function aA(e) {
	return typeof e == "object" && (e.Collection || e.Node || e.Value) ? Object.assign({
		Alias: e.Node,
		Map: e.Node,
		Scalar: e.Node,
		Seq: e.Node
	}, e.Value && {
		Map: e.Value,
		Scalar: e.Value,
		Seq: e.Value
	}, e.Collection && {
		Map: e.Collection,
		Seq: e.Collection
	}, e) : e;
}
function oA(e, t, n, r) {
	if (typeof n == "function") return n(e, t, r);
	if (yk(t)) return n.Map?.(e, t, r);
	if (xk(t)) return n.Seq?.(e, t, r);
	if (bk(t)) return n.Pair?.(e, t, r);
	if (J(t)) return n.Scalar?.(e, t, r);
	if (_k(t)) return n.Alias?.(e, t, r);
}
function sA(e, t, n) {
	let r = t[t.length - 1];
	if (Sk(r)) r.items[e] = n;
	else if (bk(r)) e === "key" ? r.key = n : r.value = n;
	else if (vk(r)) r.contents = n;
	else {
		let e = _k(r) ? "alias" : "scalar";
		throw Error(`Cannot replace node with ${e} parent`);
	}
}
// node_modules/yaml/browser/dist/doc/directives.js
var cA = {
	"!": "%21",
	",": "%2C",
	"[": "%5B",
	"]": "%5D",
	"{": "%7B",
	"}": "%7D"
}, lA = (e) => e.replace(/[!,[\]{}]/g, (e) => cA[e]), uA = class e {
	constructor(t, n) {
		this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, e.defaultYaml, t), this.tags = Object.assign({}, e.defaultTags, n);
	}
	clone() {
		let t = new e(this.yaml, this.tags);
		return t.docStart = this.docStart, t;
	}
	atDocument() {
		let t = new e(this.yaml, this.tags);
		switch (this.yaml.version) {
			case "1.1":
				this.atNextDocument = !0;
				break;
			case "1.2": this.atNextDocument = !1, this.yaml = {
				explicit: e.defaultYaml.explicit,
				version: "1.2"
			}, this.tags = Object.assign({}, e.defaultTags);
		}
		return t;
	}
	add(t, n) {
		this.atNextDocument &&= (this.yaml = {
			explicit: e.defaultYaml.explicit,
			version: "1.1"
		}, this.tags = Object.assign({}, e.defaultTags), !1);
		let r = t.trim().split(/[ \t]+/), i = r.shift();
		switch (i) {
			case "%TAG": {
				if (r.length !== 2 && (n(0, "%TAG directive should contain exactly two parts"), r.length < 2)) return !1;
				let [e, t] = r;
				return this.tags[e] = t, !0;
			}
			case "%YAML": {
				if (this.yaml.explicit = !0, r.length !== 1) return n(0, "%YAML directive should contain exactly one part"), !1;
				let [e] = r;
				if (e === "1.1" || e === "1.2") return this.yaml.version = e, !0;
				{
					let t = /^\d+\.\d+$/.test(e);
					return n(6, `Unsupported YAML version ${e}`, t), !1;
				}
			}
			default: return n(0, `Unknown directive ${i}`, !0), !1;
		}
	}
	tagName(e, t) {
		if (e === "!") return "!";
		if (e[0] !== "!") return t(`Not a valid tag: ${e}`), null;
		if (e[1] === "<") {
			let n = e.slice(2, -1);
			return n === "!" || n === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), n);
		}
		let [, n, r] = e.match(/^(.*!)([^!]*)$/s);
		r || t(`The ${e} tag has no suffix`);
		let i = this.tags[n];
		if (i) try {
			return i + decodeURIComponent(r);
		} catch (e) {
			return t(String(e)), null;
		}
		return n === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
	}
	tagString(e) {
		for (let [t, n] of Object.entries(this.tags)) if (e.startsWith(n)) return t + lA(e.substring(n.length));
		return e[0] === "!" ? e : `!<${e}>`;
	}
	toString(e) {
		let t = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [], n = Object.entries(this.tags), r;
		if (e && n.length > 0 && Ck(e.contents)) {
			let t = {};
			tA(e.contents, (e, n) => {
				Ck(n) && n.tag && (t[n.tag] = !0);
			}), r = Object.keys(t);
		} else r = [];
		for (let [i, a] of n) i === "!!" && a === "tag:yaml.org,2002:" || e && !r.some((e) => e.startsWith(a)) || t.push(`%TAG ${i} ${a}`);
		return t.join("\n");
	}
};
uA.defaultYaml = {
	explicit: !1,
	version: "1.2"
}, uA.defaultTags = { "!!": "tag:yaml.org,2002:" };
// node_modules/yaml/browser/dist/doc/anchors.js
function dA(e) {
	if (/[\x00-\x19\s,[\]{}]/.test(e)) {
		let t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;
		throw Error(t);
	}
	return !0;
}
function fA(e) {
	let t = /* @__PURE__ */ new Set();
	return tA(e, { Value(e, n) {
		n.anchor && t.add(n.anchor);
	} }), t;
}
function pA(e, t) {
	for (let n = 1;; ++n) {
		let r = `${e}${n}`;
		if (!t.has(r)) return r;
	}
}
// node_modules/yaml/browser/dist/doc/applyReviver.js
function mA(e, t, n, r) {
	if (r && typeof r == "object") {
		if (Array.isArray(r)) for (let t = 0, n = r.length; t < n; ++t) {
			let n = r[t], i = mA(e, r, String(t), n);
			i === void 0 ? delete r[t] : i !== n && (r[t] = i);
		}
		else if (r instanceof Map) for (let t of Array.from(r.keys())) {
			let n = r.get(t), i = mA(e, r, t, n);
			i === void 0 ? r.delete(t) : i !== n && r.set(t, i);
		}
		else if (r instanceof Set) for (let t of Array.from(r)) {
			let n = mA(e, r, t, t);
			n === void 0 ? r.delete(t) : n !== t && (r.delete(t), r.add(n));
		}
		else for (let [t, n] of Object.entries(r)) {
			let i = mA(e, r, t, n);
			i === void 0 ? delete r[t] : i !== n && (r[t] = i);
		}
	}
	return e.call(t, n, r);
}
// node_modules/yaml/browser/dist/nodes/toJS.js
function hA(e, t, n) {
	if (Array.isArray(e)) return e.map((e, t) => hA(e, String(t), n));
	if (e && typeof e.toJSON == "function") {
		if (!n || !wk(e)) return e.toJSON(t, n);
		let r = {
			aliasCount: 0,
			count: 1,
			res: void 0
		};
		n.anchors.set(e, r), n.onCreate = (e) => {
			r.res = e, delete n.onCreate;
		};
		let i = e.toJSON(t, n);
		return n.onCreate && n.onCreate(i), i;
	}
	return typeof e == "bigint" && !n?.keep ? Number(e) : e;
}
// node_modules/yaml/browser/dist/nodes/Node.js
var gA = class {
	constructor(e) {
		Object.defineProperty(this, gk, { value: e });
	}
	clone() {
		let e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		return this.range && (e.range = this.range.slice()), e;
	}
	toJS(e, { mapAsMap: t, maxAliasCount: n, onAnchor: r, reviver: i } = {}) {
		if (!vk(e)) throw TypeError("A document argument is required");
		let a = {
			anchors: /* @__PURE__ */ new Map(),
			doc: e,
			keep: !0,
			mapAsMap: t === !0,
			mapKeyWarned: !1,
			maxAliasCount: typeof n == "number" ? n : 100
		}, o = hA(this, "", a);
		if (typeof r == "function") for (let { count: e, res: t } of a.anchors.values()) r(t, e);
		return typeof i == "function" ? mA(i, { "": o }, "", o) : o;
	}
}, 
// node_modules/yaml/browser/dist/nodes/Alias.js
_A = class extends gA {
	constructor(e) {
		super(uk), this.source = e, Object.defineProperty(this, "tag", { set() {
			throw Error("Alias nodes cannot have tags");
		} });
	}
	resolve(e, t) {
		if (t?.maxAliasCount === 0) throw ReferenceError("Alias resolution is disabled");
		let n, r;
		t?.aliasResolveCache ? n = t.aliasResolveCache : (n = [], tA(e, { Node: (e, t) => {
			(_k(t) || wk(t)) && n.push(t);
		} }), t && (t.aliasResolveCache = n));
		for (let e of n) {
			if (e === this) break;
			e.anchor === this.source && (r = e);
		}
		if (r && t) {
			let { anchors: e, doc: n, maxAliasCount: i } = t, a = e.get(r);
			/* istanbul ignore if */
			if ((a ||= (hA(r, null, t), e.get(r)))?.res === void 0) throw ReferenceError("This should not happen: Alias anchor was not resolved?");
			if (i >= 0 && (a.count += 1, a.aliasCount === 0 && (a.aliasCount = vA(n, r, e)), a.count * a.aliasCount > i)) throw ReferenceError("Excessive alias count indicates a resource exhaustion attack");
		}
		return r;
	}
	toJSON(e, t) {
		if (!t) return { source: this.source };
		let n = this.resolve(t.doc, t);
		if (!n) {
			let e = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
			throw ReferenceError(e);
		}
		return t.anchors.get(n).res;
	}
	toString(e, t, n) {
		let r = `*${this.source}`;
		if (e) {
			if (dA(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
				let e = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
				throw Error(e);
			}
			if (e.implicitKey) return `${r} `;
		}
		return r;
	}
};
function vA(e, t, n) {
	if (_k(t)) {
		let r = t.resolve(e), i = n && r && n.get(r);
		return i ? i.count * i.aliasCount : 0;
	}
	if (Sk(t)) {
		let r = 0;
		for (let i of t.items) {
			let t = vA(e, i, n);
			t > r && (r = t);
		}
		return r;
	}
	if (bk(t)) {
		let r = vA(e, t.key, n), i = vA(e, t.value, n);
		return Math.max(r, i);
	}
	return 1;
}
// node_modules/yaml/browser/dist/nodes/Scalar.js
var yA = (e) => !e || typeof e != "function" && typeof e != "object", Y = class extends gA {
	constructor(e) {
		super(mk), this.value = e;
	}
	toJSON(e, t) {
		return t?.keep ? this.value : hA(this.value, e, t);
	}
	toString() {
		return String(this.value);
	}
};
Y.BLOCK_FOLDED = "BLOCK_FOLDED", Y.BLOCK_LITERAL = "BLOCK_LITERAL", Y.PLAIN = "PLAIN", Y.QUOTE_DOUBLE = "QUOTE_DOUBLE", Y.QUOTE_SINGLE = "QUOTE_SINGLE";
// node_modules/yaml/browser/dist/doc/createNode.js
var bA = "tag:yaml.org,2002:";
function xA(e, t, n) {
	if (vk(e) && (e = e.contents), Ck(e)) return e;
	if (bk(e)) {
		let t = n.schema[fk].createNode?.(n.schema, null, n);
		return t.items.push(e), t;
	}
	(e instanceof String || e instanceof Number || e instanceof Boolean || typeof BigInt < "u" && e instanceof BigInt) && (e = e.valueOf());
	let { aliasDuplicateObjects: r, onAnchor: i, onTagObj: a, schema: o, sourceObjects: s } = n, c;
	if (r && e && typeof e == "object") {
		if (c = s.get(e)) return c.anchor ?? (c.anchor = i(e)), new _A(c.anchor);
		c = {
			anchor: null,
			node: null
		}, s.set(e, c);
	}
	t?.startsWith("!!") && (t = bA + t.slice(2));
	let l = function(e, t, n) {
		if (t) {
			let e = n.filter((e) => e.tag === t), r = e.find((e) => !e.format) ?? e[0];
			if (!r) throw Error(`Tag ${t} not found`);
			return r;
		}
		return n.find((t) => t.identify?.(e) && !t.format);
	}(e, t, o.tags);
	if (!l) {
		if (e && typeof e.toJSON == "function" && (e = e.toJSON()), !e || typeof e != "object") {
			let t = new Y(e);
			return c && (c.node = t), t;
		}
		l = e instanceof Map ? o[fk] : Symbol.iterator in Object(e) ? o[hk] : o[fk];
	}
	a && (a(l), delete n.onTagObj);
	let u = l?.createNode ? l.createNode(n.schema, e, n) : typeof l?.nodeClass?.from == "function" ? l.nodeClass.from(n.schema, e, n) : new Y(e);
	return t ? u.tag = t : l.default || (u.tag = l.tag), c && (c.node = u), u;
}
// node_modules/yaml/browser/dist/nodes/Collection.js
function SA(e, t, n) {
	let r = n;
	for (let e = t.length - 1; e >= 0; --e) {
		let n = t[e];
		if (typeof n == "number" && Number.isInteger(n) && n >= 0) {
			let e = [];
			e[n] = r, r = e;
		} else r = /* @__PURE__ */ new Map([[n, r]]);
	}
	return xA(r, void 0, {
		aliasDuplicateObjects: !1,
		keepUndefined: !1,
		onAnchor: () => {
			throw Error("This should not happen, please report a bug.");
		},
		schema: e,
		sourceObjects: /* @__PURE__ */ new Map()
	});
}
var CA = (e) => e == null || typeof e == "object" && !!e[Symbol.iterator]().next().done, wA = class extends gA {
	constructor(e, t) {
		super(e), Object.defineProperty(this, "schema", {
			value: t,
			configurable: !0,
			enumerable: !1,
			writable: !0
		});
	}
	clone(e) {
		let t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
		return e && (t.schema = e), t.items = t.items.map((t) => Ck(t) || bk(t) ? t.clone(e) : t), this.range && (t.range = this.range.slice()), t;
	}
	addIn(e, t) {
		if (CA(e)) this.add(t);
		else {
			let [n, ...r] = e, i = this.get(n, !0);
			if (Sk(i)) i.addIn(r, t);
			else if (i === void 0 && this.schema) this.set(n, SA(this.schema, r, t));
			else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
		}
	}
	deleteIn(e) {
		let [t, ...n] = e;
		if (n.length === 0) return this.delete(t);
		let r = this.get(t, !0);
		if (Sk(r)) return r.deleteIn(n);
		throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
	}
	getIn(e, t) {
		let [n, ...r] = e, i = this.get(n, !0);
		return r.length === 0 ? !t && J(i) ? i.value : i : Sk(i) ? i.getIn(r, t) : void 0;
	}
	hasAllNullValues(e) {
		return this.items.every((t) => {
			if (!bk(t)) return !1;
			let n = t.value;
			return n == null || e && J(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
		});
	}
	hasIn(e) {
		let [t, ...n] = e;
		if (n.length === 0) return this.has(t);
		let r = this.get(t, !0);
		return Sk(r) ? r.hasIn(n) : !1;
	}
	setIn(e, t) {
		let [n, ...r] = e;
		if (r.length === 0) this.set(n, t);
		else {
			let e = this.get(n, !0);
			if (Sk(e)) e.setIn(r, t);
			else if (e === void 0 && this.schema) this.set(n, SA(this.schema, r, t));
			else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`);
		}
	}
}, 
// node_modules/yaml/browser/dist/stringify/stringifyComment.js
TA = (e) => e.replace(/^(?!$)(?: $)?/gm, "#");
function EA(e, t) {
	return /^\n+$/.test(e) ? e.substring(1) : t ? e.replace(/^(?! *$)/gm, t) : e;
}
var ej = (e, t, n) => e.endsWith("\n") ? EA(n, t) : n.includes("\n") ? "\n" + EA(n, t) : (e.endsWith(" ") ? "" : " ") + n, 
// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
tj = "flow", nj = "block", rj = "quoted";
function ij(e, t, n = "flow", { indentAtStart: r, lineWidth: i = 80, minContentWidth: a = 20, onFold: o, onOverflow: s } = {}) {
	if (!i || i < 0) return e;
	i < a && (a = 0);
	let c = Math.max(1 + a, 1 + i - t.length);
	if (e.length <= c) return e;
	let l = [], u = {}, d = i - t.length;
	typeof r == "number" && (r > i - Math.max(2, a) ? l.push(0) : d = i - r);
	let f, p, m = !1, h = -1, g = -1, _ = -1;
	n === "block" && (h = aj(e, h, t.length)) !== -1 && (d = h + c);
	for (let r; r = e[h += 1];) {
		if (n === "quoted" && r === "\\") {
			switch (g = h, e[h + 1]) {
				case "x":
					h += 3;
					break;
				case "u":
					h += 5;
					break;
				case "U":
					h += 9;
					break;
				default: h += 1;
			}
			_ = h;
		}
		if (r === "\n") n === "block" && (h = aj(e, h, t.length)), d = h + t.length + c, f = void 0;
		else {
			if (r === " " && p && p !== " " && p !== "\n" && p !== "	") {
				let t = e[h + 1];
				t && t !== " " && t !== "\n" && t !== "	" && (f = h);
			}
			if (h >= d) {
				if (f) l.push(f), d = f + c, f = void 0;
				else if (n === "quoted") {
					for (; p === " " || p === "	";) p = r, r = e[h += 1], m = !0;
					let t = h > _ + 1 ? h - 2 : g - 1;
					if (u[t]) return e;
					l.push(t), u[t] = !0, d = t + c, f = void 0;
				} else m = !0;
			}
		}
		p = r;
	}
	if (m && s && s(), l.length === 0) return e;
	o && o();
	let v = e.slice(0, l[0]);
	for (let r = 0; r < l.length; ++r) {
		let i = l[r], a = l[r + 1] || e.length;
		i === 0 ? v = `
${t}${e.slice(0, a)}` : (n === "quoted" && u[i] && (v += `${e[i]}\\`), v += `
${t}${e.slice(i + 1, a)}`);
	}
	return v;
}
function aj(e, t, n) {
	let r = t, i = t + 1, a = e[i];
	for (; a === " " || a === "	";) if (t < i + n) a = e[++t];
	else {
		do
			a = e[++t];
		while (a && a !== "\n");
		r = t, i = t + 1, a = e[i];
	}
	return r;
}
// node_modules/yaml/browser/dist/stringify/stringifyString.js
var oj = (e, t) => ({
	indentAtStart: t ? e.indent.length : e.indentAtStart,
	lineWidth: e.options.lineWidth,
	minContentWidth: e.options.minContentWidth
}), sj = (e) => /^(%|---|\.\.\.)/m.test(e);
function cj(e, t) {
	let n = JSON.stringify(e);
	if (t.options.doubleQuotedAsJSON) return n;
	let { implicitKey: r } = t, i = t.options.doubleQuotedMinMultiLineLength, a = t.indent || (sj(e) ? "  " : ""), o = "", s = 0;
	for (let e = 0, t = n[e]; t; t = n[++e]) if (t === " " && n[e + 1] === "\\" && n[e + 2] === "n" && (o += n.slice(s, e) + "\\ ", s = e += 1, t = "\\"), t === "\\") switch (n[e + 1]) {
		case "u":
			{
				o += n.slice(s, e);
				let t = n.substr(e + 2, 4);
				switch (t) {
					case "0000":
						o += "\\0";
						break;
					case "0007":
						o += "\\a";
						break;
					case "000b":
						o += "\\v";
						break;
					case "001b":
						o += "\\e";
						break;
					case "0085":
						o += "\\N";
						break;
					case "00a0":
						o += "\\_";
						break;
					case "2028":
						o += "\\L";
						break;
					case "2029":
						o += "\\P";
						break;
					default: t.substr(0, 2) === "00" ? o += "\\x" + t.substr(2) : o += n.substr(e, 6);
				}
				e += 5, s = e + 1;
			}
			break;
		case "n":
			if (r || n[e + 2] === "\"" || n.length < i) e += 1;
			else {
				for (o += n.slice(s, e) + "\n\n"; n[e + 2] === "\\" && n[e + 3] === "n" && n[e + 4] !== "\"";) o += "\n", e += 2;
				o += a, n[e + 2] === " " && (o += "\\"), e += 1, s = e + 1;
			}
			break;
		default: e += 1;
	}
	return o = s ? o + n.slice(s) : n, r ? o : ij(o, a, rj, oj(t, !1));
}
function lj(e, t) {
	if (t.options.singleQuote === !1 || t.implicitKey && e.includes("\n") || /[ \t]\n|\n[ \t]/.test(e)) return cj(e, t);
	let n = t.indent || (sj(e) ? "  " : ""), r = "'" + e.replace(/'/g, "''").replace(/\n+/g, `$&
${n}`) + "'";
	return t.implicitKey ? r : ij(r, n, tj, oj(t, !1));
}
function uj(e, t) {
	let { singleQuote: n } = t.options, r;
	if (n === !1) r = cj;
	else {
		let t = e.includes("\""), i = e.includes("'");
		r = t && !i ? lj : i && !t ? cj : n ? lj : cj;
	}
	return r(e, t);
}
var dj;
try {
	dj = /* @__PURE__ */ RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
} catch {
	dj = /\n+(?!\n|$)/g;
}
function fj({ comment: e, type: t, value: n }, r, i, a) {
	let { blockQuote: o, commentString: s, lineWidth: c } = r.options;
	if (!o || /\n[\t ]+$/.test(n)) return uj(n, r);
	let l = r.indent || (r.forceBlockIndent || sj(n) ? "  " : ""), u = o === "literal" ? !0 : o === "folded" || t === Y.BLOCK_FOLDED ? !1 : t === Y.BLOCK_LITERAL || !function(e, t, n) {
		if (!t || t < 0) return !1;
		let r = t - n, i = e.length;
		if (i <= r) return !1;
		for (let t = 0, n = 0; t < i; ++t) if (e[t] === "\n") {
			if (t - n > r) return !0;
			if (n = t + 1, i - n <= r) return !1;
		}
		return !0;
	}(n, c, l.length), d, f;
	if (!n) return u ? "|\n" : ">\n";
	for (f = n.length; f > 0; --f) {
		let e = n[f - 1];
		if (e !== "\n" && e !== "	" && e !== " ") break;
	}
	let p = n.substring(f), m = p.indexOf("\n");
	m === -1 ? d = "-" : n === p || m !== p.length - 1 ? (d = "+", a && a()) : d = "", p &&= (n = n.slice(0, -p.length), p[p.length - 1] === "\n" && (p = p.slice(0, -1)), p.replace(dj, `$&${l}`));
	let h = !1, g, _ = -1;
	for (g = 0; g < n.length; ++g) {
		let e = n[g];
		if (e === " ") h = !0;
		else if (e === "\n") _ = g;
		else break;
	}
	let v = n.substring(0, _ < g ? _ + 1 : g);
	v &&= (n = n.substring(v.length), v.replace(/\n+/g, `$&${l}`));
	let y = (h ? l ? "2" : "1" : "") + d;
	if (e && (y += " " + s(e.replace(/ ?[\r\n]+/g, " ")), i && i()), !u) {
		let e = n.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${l}`), i = !1, a = oj(r, !0);
		o !== "folded" && t !== Y.BLOCK_FOLDED && (a.onOverflow = () => {
			i = !0;
		});
		let s = ij(`${v}${e}${p}`, l, nj, a);
		if (!i) return `>${y}
${l}${s}`;
	}
	return n = n.replace(/\n+/g, `$&${l}`), `|${y}
${l}${v}${n}${p}`;
}
function pj(e, t, n, r) {
	let { type: i, value: a } = e, { actualString: o, implicitKey: s, indent: c, indentStep: l, inFlow: u } = t;
	if (s && a.includes("\n") || u && /[[\]{},]/.test(a)) return uj(a, t);
	if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a)) return s || u || !a.includes("\n") ? uj(a, t) : fj(e, t, n, r);
	if (!s && !u && i !== Y.PLAIN && a.includes("\n")) return fj(e, t, n, r);
	if (sj(a)) {
		if (c === "") return t.forceBlockIndent = !0, fj(e, t, n, r);
		if (s && c === l) return uj(a, t);
	}
	let d = a.replace(/\n+/g, `$&
${c}`);
	if (o) {
		let e = (e) => e.default && e.tag !== "tag:yaml.org,2002:str" && e.test?.test(d), { compat: n, tags: r } = t.doc.schema;
		if (r.some(e) || n?.some(e)) return uj(a, t);
	}
	return s ? d : ij(d, c, tj, oj(t, !1));
}
function mj(e, t, n, r) {
	let { implicitKey: i, inFlow: a } = t, o = typeof e.value == "string" ? e : Object.assign({}, e, { value: String(e.value) }), { type: s } = e;
	s !== Y.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) && (s = Y.QUOTE_DOUBLE);
	let c = (e) => {
		switch (e) {
			case Y.BLOCK_FOLDED:
			case Y.BLOCK_LITERAL: return i || a ? uj(o.value, t) : fj(o, t, n, r);
			case Y.QUOTE_DOUBLE: return cj(o.value, t);
			case Y.QUOTE_SINGLE: return lj(o.value, t);
			case Y.PLAIN: return pj(o, t, n, r);
			default: return null;
		}
	}, l = c(s);
	if (l === null) {
		let { defaultKeyType: e, defaultStringType: n } = t.options, r = i && e || n;
		if ((l = c(r)) === null) throw Error(`Unsupported default string type ${r}`);
	}
	return l;
}
// node_modules/yaml/browser/dist/stringify/stringify.js
function hj(e, t) {
	let n = Object.assign({
		blockQuote: !0,
		commentString: TA,
		defaultKeyType: null,
		defaultStringType: "PLAIN",
		directives: null,
		doubleQuotedAsJSON: !1,
		doubleQuotedMinMultiLineLength: 40,
		falseStr: "false",
		flowCollectionPadding: !0,
		indentSeq: !0,
		lineWidth: 80,
		minContentWidth: 20,
		nullStr: "null",
		simpleKeys: !1,
		singleQuote: null,
		trailingComma: !1,
		trueStr: "true",
		verifyAliasOrder: !0
	}, e.schema.toStringOptions, t), r;
	switch (n.collectionStyle) {
		case "block":
			r = !1;
			break;
		case "flow":
			r = !0;
			break;
		default: r = null;
	}
	return {
		anchors: /* @__PURE__ */ new Set(),
		doc: e,
		flowCollectionPadding: n.flowCollectionPadding ? " " : "",
		indent: "",
		indentStep: typeof n.indent == "number" ? " ".repeat(n.indent) : "  ",
		inFlow: r,
		options: n
	};
}
function gj(e, t, { anchors: n, doc: r }) {
	if (!r.directives) return "";
	let i = [], a = (J(e) || Sk(e)) && e.anchor;
	a && dA(a) && (n.add(a), i.push(`&${a}`));
	let o = e.tag ?? (t.default ? null : t.tag);
	return o && i.push(r.directives.tagString(o)), i.join(" ");
}
function _j(e, t, n, r) {
	if (bk(e)) return e.toString(t, n, r);
	if (_k(e)) {
		if (t.doc.directives) return e.toString(t);
		if (t.resolvedAliases?.has(e)) throw TypeError("Cannot stringify circular structure without alias nodes");
		t.resolvedAliases ? t.resolvedAliases.add(e) : t.resolvedAliases = /* @__PURE__ */ new Set([e]), e = e.resolve(t.doc);
	}
	let i, a = Ck(e) ? e : t.doc.createNode(e, { onTagObj: (e) => i = e });
	i ??= function(e, t) {
		if (t.tag) {
			let n = e.filter((e) => e.tag === t.tag);
			if (n.length > 0) return n.find((e) => e.format === t.format) ?? n[0];
		}
		let n, r;
		if (J(t)) {
			r = t.value;
			let i = e.filter((e) => e.identify?.(r));
			if (i.length > 1) {
				let e = i.filter((e) => e.test);
				e.length > 0 && (i = e);
			}
			n = i.find((e) => e.format === t.format) ?? i.find((e) => !e.format);
		} else r = t, n = e.find((e) => e.nodeClass && r instanceof e.nodeClass);
		if (!n) {
			let e = r?.constructor?.name ?? (r === null ? "null" : typeof r);
			throw Error(`Tag not resolved for ${e} value`);
		}
		return n;
	}(t.doc.schema.tags, a);
	let o = gj(a, i, t);
	o.length > 0 && (t.indentAtStart = (t.indentAtStart ?? 0) + o.length + 1);
	let s = typeof i.stringify == "function" ? i.stringify(a, t, n, r) : J(a) ? mj(a, t, n, r) : a.toString(t, n, r);
	return o ? J(a) || s[0] === "{" || s[0] === "[" ? `${o} ${s}` : `${o}
${t.indent}${s}` : s;
}
// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function vj({ key: e, value: t }, n, r, i) {
	let { allNullValues: a, doc: o, indent: s, indentStep: c, options: { commentString: l, indentSeq: u, simpleKeys: d } } = n, f = Ck(e) && e.comment || null;
	if (d) {
		if (f) throw Error("With simple keys, key nodes cannot have comments");
		if (Sk(e) || !Ck(e) && typeof e == "object") throw Error("With simple keys, collection cannot be used as a key value");
	}
	let p = !d && (!e || f && t == null && !n.inFlow || Sk(e) || (J(e) ? e.type === Y.BLOCK_FOLDED || e.type === Y.BLOCK_LITERAL : typeof e == "object"));
	n = Object.assign({}, n, {
		allNullValues: !1,
		implicitKey: !p && (d || !a),
		indent: s + c
	});
	let m = !1, h = !1, g = _j(e, n, () => m = !0, () => h = !0), _, v, y;
	if (!p && !n.inFlow && g.length > 1024) {
		if (d) throw Error("With simple keys, single line scalar must not span more than 1024 characters");
		p = !0;
	}
	if (n.inFlow) {
		if (a || t == null) return m && r && r(), g === "" ? "?" : p ? `? ${g}` : g;
	} else if (a && !d || t == null && p) return g = `? ${g}`, f && !m ? g += ej(g, n.indent, l(f)) : h && i && i(), g;
	m && (f = null), p ? (f && (g += ej(g, n.indent, l(f))), g = `? ${g}
${s}:`) : (g = `${g}:`, f && (g += ej(g, n.indent, l(f)))), Ck(t) ? (_ = !!t.spaceBefore, v = t.commentBefore, y = t.comment) : (_ = !1, y = v = null, t && typeof t == "object" && (t = o.createNode(t))), n.implicitKey = !1, !p && !f && J(t) && (n.indentAtStart = g.length + 1), h = !1, !u && c.length >= 2 && !n.inFlow && !p && xk(t) && !t.flow && !t.tag && !t.anchor && (n.indent = n.indent.substring(2));
	let b = !1, x = _j(t, n, () => b = !0, () => h = !0), S = " ";
	if (f || _ || v) {
		if (S = _ ? "\n" : "", v) {
			let e = l(v);
			S += `
${EA(e, n.indent)}`;
		}
		x === "" && !n.inFlow ? S === "\n" && y && (S = "\n\n") : S += `
${n.indent}`;
	} else if (!p && Sk(t)) {
		let e = x[0], r = x.indexOf("\n"), i = r !== -1, a = n.inFlow ?? t.flow ?? t.items.length === 0;
		if (i || !a) {
			let t = !1;
			if (i && (e === "&" || e === "!")) {
				let n = x.indexOf(" ");
				e === "&" && n !== -1 && n < r && x[n + 1] === "!" && (n = x.indexOf(" ", n + 1)), (n === -1 || r < n) && (t = !0);
			}
			t || (S = `
${n.indent}`);
		}
	} else (x === "" || x[0] === "\n") && (S = "");
	return g += S + x, n.inFlow ? b && r && r() : y && !b ? g += ej(g, n.indent, l(y)) : h && i && i(), g;
}
// node_modules/yaml/browser/dist/log.js
function yj(e, t) {
	(e === "debug" || e === "warn") && console.warn(t);
}
// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var bj = "<<", xj = {
	identify: (e) => e === bj || typeof e == "symbol" && e.description === bj,
	default: "key",
	tag: "tag:yaml.org,2002:merge",
	test: /^<<$/,
	resolve: () => Object.assign(new Y(Symbol(bj)), { addToJSMap: Cj }),
	stringify: () => bj
}, Sj = (e, t) => (xj.identify(t) || J(t) && (!t.type || t.type === Y.PLAIN) && xj.identify(t.value)) && e?.doc.schema.tags.some((e) => e.tag === xj.tag && e.default);
function Cj(e, t, n) {
	let r = Tj(e, n);
	if (xk(r)) for (let n of r.items) wj(e, t, n);
	else if (Array.isArray(r)) for (let n of r) wj(e, t, n);
	else wj(e, t, r);
}
function wj(e, t, n) {
	let r = Tj(e, n);
	if (!yk(r)) throw Error("Merge sources must be maps or map aliases");
	let i = r.toJSON(null, e, Map);
	for (let [e, n] of i) t instanceof Map ? t.has(e) || t.set(e, n) : t instanceof Set ? t.add(e) : Object.prototype.hasOwnProperty.call(t, e) || Object.defineProperty(t, e, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
	return t;
}
function Tj(e, t) {
	return e && _k(t) ? t.resolve(e.doc, e) : t;
}
// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function Ej(e, t, { key: n, value: r }) {
	if (Ck(n) && n.addToJSMap) n.addToJSMap(e, t, r);
	else if (Sj(e, n)) Cj(e, t, r);
	else {
		let i = hA(n, "", e);
		if (t instanceof Map) t.set(i, hA(r, i, e));
		else if (t instanceof Set) t.add(i);
		else {
			let a = function(e, t, n) {
				if (t === null) return "";
				if (typeof t != "object") return String(t);
				if (Ck(e) && n?.doc) {
					let t = hj(n.doc, {});
					t.anchors = /* @__PURE__ */ new Set();
					for (let e of n.anchors.keys()) t.anchors.add(e.anchor);
					t.inFlow = !0, t.inStringifyKey = !0;
					let r = e.toString(t);
					if (!n.mapKeyWarned) {
						let e = JSON.stringify(r);
						e.length > 40 && (e = e.substring(0, 36) + "...\""), yj(n.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`), n.mapKeyWarned = !0;
					}
					return r;
				}
				return JSON.stringify(t);
			}(n, i, e), o = hA(r, a, e);
			a in t ? Object.defineProperty(t, a, {
				value: o,
				writable: !0,
				enumerable: !0,
				configurable: !0
			}) : t[a] = o;
		}
	}
	return t;
}
// node_modules/yaml/browser/dist/nodes/Pair.js
function eM(e, t, n) {
	return new tM(xA(e, void 0, n), xA(t, void 0, n));
}
var tM = class e {
	constructor(e, t = null) {
		Object.defineProperty(this, gk, { value: pk }), this.key = e, this.value = t;
	}
	clone(t) {
		let { key: n, value: r } = this;
		return Ck(n) && (n = n.clone(t)), Ck(r) && (r = r.clone(t)), new e(n, r);
	}
	toJSON(e, t) {
		return Ej(t, t?.mapAsMap ? /* @__PURE__ */ new Map() : {}, this);
	}
	toString(e, t, n) {
		return e?.doc ? vj(this, e, t, n) : JSON.stringify(this);
	}
};
// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function nM(e, t, n) {
	return (t.inFlow ?? e.flow ? iM : rM)(e, t, n);
}
function rM({ comment: e, items: t }, n, { blockItemPrefix: r, flowChars: i, itemIndent: a, onChompKeep: o, onComment: s }) {
	let { indent: c, options: { commentString: l } } = n, u = Object.assign({}, n, {
		indent: a,
		type: null
	}), d = !1, f = [], p;
	for (let e = 0; e < t.length; ++e) {
		let i = t[e], o = null;
		if (Ck(i)) !d && i.spaceBefore && f.push(""), aM(n, f, i.commentBefore, d), i.comment && (o = i.comment);
		else if (bk(i)) {
			let e = Ck(i.key) ? i.key : null;
			e && (!d && e.spaceBefore && f.push(""), aM(n, f, e.commentBefore, d));
		}
		d = !1;
		let s = _j(i, u, () => o = null, () => d = !0);
		o && (s += ej(s, a, l(o))), d && o && (d = !1), f.push(r + s);
	}
	if (f.length === 0) p = i.start + i.end;
	else {
		p = f[0];
		for (let e = 1; e < f.length; ++e) {
			let t = f[e];
			p += t ? `
${c}${t}` : "\n";
		}
	}
	return e ? (p += "\n" + EA(l(e), c), s && s()) : d && o && o(), p;
}
function iM({ items: e }, t, { flowChars: n, itemIndent: r }) {
	let { indent: i, indentStep: a, flowCollectionPadding: o, options: { commentString: s } } = t;
	r += a;
	let c = Object.assign({}, t, {
		indent: r,
		inFlow: !0,
		type: null
	}), l = !1, u = 0, d = [];
	for (let n = 0; n < e.length; ++n) {
		let i = e[n], a = null;
		if (Ck(i)) i.spaceBefore && d.push(""), aM(t, d, i.commentBefore, !1), i.comment && (a = i.comment);
		else if (bk(i)) {
			let e = Ck(i.key) ? i.key : null;
			e && (e.spaceBefore && d.push(""), aM(t, d, e.commentBefore, !1), e.comment && (l = !0));
			let n = Ck(i.value) ? i.value : null;
			n ? (n.comment && (a = n.comment), n.commentBefore && (l = !0)) : i.value == null && e?.comment && (a = e.comment);
		}
		a && (l = !0);
		let o = _j(i, c, () => a = null);
		l ||= d.length > u || o.includes("\n"), n < e.length - 1 ? o += "," : t.options.trailingComma && (t.options.lineWidth > 0 && (l ||= d.reduce((e, t) => e + t.length + 2, 2) + (o.length + 2) > t.options.lineWidth), l && (o += ",")), a && (o += ej(o, r, s(a))), d.push(o), u = d.length;
	}
	let { start: f, end: p } = n;
	if (d.length === 0) return f + p;
	if (!l) {
		let e = d.reduce((e, t) => e + t.length + 2, 2);
		l = t.options.lineWidth > 0 && e > t.options.lineWidth;
	}
	if (l) {
		let e = f;
		for (let t of d) e += t ? `
${a}${i}${t}` : "\n";
		return `${e}
${i}${p}`;
	}
	return `${f}${o}${d.join(" ")}${o}${p}`;
}
function aM({ indent: e, options: { commentString: t } }, n, r, i) {
	if (r && i && (r = r.replace(/^\n+/, "")), r) {
		let i = EA(t(r), e);
		n.push(i.trimStart());
	}
}
// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function oM(e, t) {
	let n = J(t) ? t.value : t;
	for (let r of e) if (bk(r) && (r.key === t || r.key === n || J(r.key) && r.key.value === n)) return r;
}
var sM = class extends wA {
	static get tagName() {
		return "tag:yaml.org,2002:map";
	}
	constructor(e) {
		super(fk, e), this.items = [];
	}
	static from(e, t, n) {
		let { keepUndefined: r, replacer: i } = n, a = new this(e), o = (e, o) => {
			if (typeof i == "function") o = i.call(t, e, o);
			else if (Array.isArray(i) && !i.includes(e)) return;
			(o !== void 0 || r) && a.items.push(eM(e, o, n));
		};
		if (t instanceof Map) for (let [e, n] of t) o(e, n);
		else if (t && typeof t == "object") for (let e of Object.keys(t)) o(e, t[e]);
		return typeof e.sortMapEntries == "function" && a.items.sort(e.sortMapEntries), a;
	}
	add(e, t) {
		let n;
		n = bk(e) ? e : !e || typeof e != "object" || !("key" in e) ? new tM(e, e?.value) : new tM(e.key, e.value);
		let r = oM(this.items, n.key), i = this.schema?.sortMapEntries;
		if (r) {
			if (!t) throw Error(`Key ${n.key} already set`);
			J(r.value) && yA(n.value) ? r.value.value = n.value : r.value = n.value;
		} else if (i) {
			let e = this.items.findIndex((e) => i(n, e) < 0);
			e === -1 ? this.items.push(n) : this.items.splice(e, 0, n);
		} else this.items.push(n);
	}
	delete(e) {
		let t = oM(this.items, e);
		return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : !1;
	}
	get(e, t) {
		let n = oM(this.items, e)?.value;
		return (!t && J(n) ? n.value : n) ?? void 0;
	}
	has(e) {
		return !!oM(this.items, e);
	}
	set(e, t) {
		this.add(new tM(e, t), !0);
	}
	toJSON(e, t, n) {
		let r = n ? new n() : t?.mapAsMap ? /* @__PURE__ */ new Map() : {};
		t?.onCreate && t.onCreate(r);
		for (let e of this.items) Ej(t, r, e);
		return r;
	}
	toString(e, t, n) {
		if (!e) return JSON.stringify(this);
		for (let e of this.items) if (!bk(e)) throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);
		return !e.allNullValues && this.hasAllNullValues(!1) && (e = Object.assign({}, e, { allNullValues: !0 })), nM(this, e, {
			blockItemPrefix: "",
			flowChars: {
				start: "{",
				end: "}"
			},
			itemIndent: e.indent || "",
			onChompKeep: n,
			onComment: t
		});
	}
}, 
// node_modules/yaml/browser/dist/schema/common/map.js
cM = {
	collection: "map",
	default: !0,
	nodeClass: sM,
	tag: "tag:yaml.org,2002:map",
	resolve(e, t) {
		return yk(e) || t("Expected a mapping for this tag"), e;
	},
	createNode: (e, t, n) => sM.from(e, t, n)
}, 
// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
lM = class extends wA {
	static get tagName() {
		return "tag:yaml.org,2002:seq";
	}
	constructor(e) {
		super(hk, e), this.items = [];
	}
	add(e) {
		this.items.push(e);
	}
	delete(e) {
		let t = uM(e);
		return typeof t == "number" && this.items.splice(t, 1).length > 0;
	}
	get(e, t) {
		let n = uM(e);
		if (typeof n != "number") return;
		let r = this.items[n];
		return !t && J(r) ? r.value : r;
	}
	has(e) {
		let t = uM(e);
		return typeof t == "number" && t < this.items.length;
	}
	set(e, t) {
		let n = uM(e);
		if (typeof n != "number") throw Error(`Expected a valid index, not ${e}.`);
		let r = this.items[n];
		J(r) && yA(t) ? r.value = t : this.items[n] = t;
	}
	toJSON(e, t) {
		let n = [];
		t?.onCreate && t.onCreate(n);
		let r = 0;
		for (let e of this.items) n.push(hA(e, String(r++), t));
		return n;
	}
	toString(e, t, n) {
		return e ? nM(this, e, {
			blockItemPrefix: "- ",
			flowChars: {
				start: "[",
				end: "]"
			},
			itemIndent: (e.indent || "") + "  ",
			onChompKeep: n,
			onComment: t
		}) : JSON.stringify(this);
	}
	static from(e, t, n) {
		let { replacer: r } = n, i = new this(e);
		if (t && Symbol.iterator in Object(t)) {
			let e = 0;
			for (let a of t) {
				if (typeof r == "function") {
					let n = t instanceof Set ? a : String(e++);
					a = r.call(t, n, a);
				}
				i.items.push(xA(a, void 0, n));
			}
		}
		return i;
	}
};
function uM(e) {
	let t = J(e) ? e.value : e;
	return t && typeof t == "string" && (t = Number(t)), typeof t == "number" && Number.isInteger(t) && t >= 0 ? t : null;
}
// node_modules/yaml/browser/dist/schema/common/seq.js
var dM = {
	collection: "seq",
	default: !0,
	nodeClass: lM,
	tag: "tag:yaml.org,2002:seq",
	resolve(e, t) {
		return xk(e) || t("Expected a sequence for this tag"), e;
	},
	createNode: (e, t, n) => lM.from(e, t, n)
}, 
// node_modules/yaml/browser/dist/schema/common/string.js
fM = {
	identify: (e) => typeof e == "string",
	default: !0,
	tag: "tag:yaml.org,2002:str",
	resolve: (e) => e,
	stringify(e, t, n, r) {
		return t = Object.assign({ actualString: !0 }, t), mj(e, t, n, r);
	}
}, 
// node_modules/yaml/browser/dist/schema/common/null.js
pM = {
	identify: (e) => e == null,
	createNode: () => new Y(null),
	default: !0,
	tag: "tag:yaml.org,2002:null",
	test: /^(?:~|[Nn]ull|NULL)?$/,
	resolve: () => new Y(null),
	stringify: ({ source: e }, t) => typeof e == "string" && pM.test.test(e) ? e : t.options.nullStr
}, 
// node_modules/yaml/browser/dist/schema/core/bool.js
mM = {
	identify: (e) => typeof e == "boolean",
	default: !0,
	tag: "tag:yaml.org,2002:bool",
	test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
	resolve: (e) => new Y(e[0] === "t" || e[0] === "T"),
	stringify({ source: e, value: t }, n) {
		return e && mM.test.test(e) && t === (e[0] === "t" || e[0] === "T") ? e : t ? n.options.trueStr : n.options.falseStr;
	}
};
// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function hM({ format: e, minFractionDigits: t, tag: n, value: r }) {
	if (typeof r == "bigint") return String(r);
	let i = typeof r == "number" ? r : Number(r);
	if (!isFinite(i)) return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
	let a = Object.is(r, -0) ? "-0" : JSON.stringify(r);
	if (!e && t && (!n || n === "tag:yaml.org,2002:float") && /^-?\d/.test(a) && !a.includes("e")) {
		let e = a.indexOf(".");
		e < 0 && (e = a.length, a += ".");
		let n = t - (a.length - e - 1);
		for (; n-- > 0;) a += "0";
	}
	return a;
}
// node_modules/yaml/browser/dist/schema/core/float.js
var gM = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
	resolve: (e) => e.slice(-3).toLowerCase() === "nan" ? NaN : e[0] === "-" ? -1e400 : 1e400,
	stringify: hM
}, _M = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	format: "EXP",
	test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
	resolve: (e) => parseFloat(e),
	stringify(e) {
		let t = Number(e.value);
		return isFinite(t) ? t.toExponential() : hM(e);
	}
}, vM = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
	resolve(e) {
		let t = new Y(parseFloat(e)), n = e.indexOf(".");
		return n !== -1 && e[e.length - 1] === "0" && (t.minFractionDigits = e.length - n - 1), t;
	},
	stringify: hM
}, 
// node_modules/yaml/browser/dist/schema/core/int.js
yM = (e) => typeof e == "bigint" || Number.isInteger(e), bM = (e, t, n, { intAsBigInt: r }) => r ? BigInt(e) : parseInt(e.substring(t), n);
function xM(e, t, n) {
	let { value: r } = e;
	return yM(r) && r >= 0 ? n + r.toString(t) : hM(e);
}
var SM = {
	identify: (e) => yM(e) && e >= 0,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "OCT",
	test: /^0o[0-7]+$/,
	resolve: (e, t, n) => bM(e, 2, 8, n),
	stringify: (e) => xM(e, 8, "0o")
}, CM = {
	identify: yM,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	test: /^[-+]?[0-9]+$/,
	resolve: (e, t, n) => bM(e, 0, 10, n),
	stringify: hM
}, wM = {
	identify: (e) => yM(e) && e >= 0,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "HEX",
	test: /^0x[0-9a-fA-F]+$/,
	resolve: (e, t, n) => bM(e, 2, 16, n),
	stringify: (e) => xM(e, 16, "0x")
}, 
// node_modules/yaml/browser/dist/schema/core/schema.js
TM = [
	cM,
	dM,
	fM,
	pM,
	mM,
	SM,
	CM,
	wM,
	gM,
	_M,
	vM
];
// node_modules/yaml/browser/dist/schema/json/schema.js
function EM(e) {
	return typeof e == "bigint" || Number.isInteger(e);
}
var eN = ({ value: e }) => JSON.stringify(e), tN = [
	{
		identify: (e) => typeof e == "string",
		default: !0,
		tag: "tag:yaml.org,2002:str",
		resolve: (e) => e,
		stringify: eN
	},
	{
		identify: (e) => e == null,
		createNode: () => new Y(null),
		default: !0,
		tag: "tag:yaml.org,2002:null",
		test: /^null$/,
		resolve: () => null,
		stringify: eN
	},
	{
		identify: (e) => typeof e == "boolean",
		default: !0,
		tag: "tag:yaml.org,2002:bool",
		test: /^true$|^false$/,
		resolve: (e) => e === "true",
		stringify: eN
	},
	{
		identify: EM,
		default: !0,
		tag: "tag:yaml.org,2002:int",
		test: /^-?(?:0|[1-9][0-9]*)$/,
		resolve: (e, t, { intAsBigInt: n }) => n ? BigInt(e) : parseInt(e, 10),
		stringify: ({ value: e }) => EM(e) ? e.toString() : JSON.stringify(e)
	},
	{
		identify: (e) => typeof e == "number",
		default: !0,
		tag: "tag:yaml.org,2002:float",
		test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
		resolve: (e) => parseFloat(e),
		stringify: eN
	}
], nN = [cM, dM].concat(tN, {
	default: !0,
	tag: "",
	test: /^/,
	resolve(e, t) {
		return t(`Unresolved plain scalar ${JSON.stringify(e)}`), e;
	}
}), 
// node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
rN = {
	identify: (e) => e instanceof Uint8Array,
	default: !1,
	tag: "tag:yaml.org,2002:binary",
	resolve(e, t) {
		if (typeof atob == "function") {
			let t = atob(e.replace(/[\n\r]/g, "")), n = new Uint8Array(t.length);
			for (let e = 0; e < t.length; ++e) n[e] = t.charCodeAt(e);
			return n;
		}
		return t("This environment does not support reading binary tags; either Buffer or atob is required"), e;
	},
	stringify({ comment: e, type: t, value: n }, r, i, a) {
		if (!n) return "";
		let o;
		if (typeof btoa == "function") {
			let e = "";
			for (let t = 0; t < n.length; ++t) e += String.fromCharCode(n[t]);
			o = btoa(e);
		} else throw Error("This environment does not support writing binary tags; either Buffer or btoa is required");
		if ((t ??= Y.BLOCK_LITERAL) !== Y.QUOTE_DOUBLE) {
			let e = Math.max(r.options.lineWidth - r.indent.length, r.options.minContentWidth), n = Math.ceil(o.length / e), i = Array(n);
			for (let t = 0, r = 0; t < n; ++t, r += e) i[t] = o.substr(r, e);
			o = i.join(t === Y.BLOCK_LITERAL ? "\n" : " ");
		}
		return mj({
			comment: e,
			type: t,
			value: o
		}, r, i, a);
	}
};
// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function iN(e, t) {
	if (xk(e)) for (let n = 0; n < e.items.length; ++n) {
		let r = e.items[n];
		if (!bk(r)) {
			if (yk(r)) {
				r.items.length > 1 && t("Each pair must have its own sequence indicator");
				let e = r.items[0] || new tM(new Y(null));
				if (r.commentBefore && (e.key.commentBefore = e.key.commentBefore ? `${r.commentBefore}
${e.key.commentBefore}` : r.commentBefore), r.comment) {
					let t = e.value ?? e.key;
					t.comment = t.comment ? `${r.comment}
${t.comment}` : r.comment;
				}
				r = e;
			}
			e.items[n] = bk(r) ? r : new tM(r);
		}
	}
	else t("Expected a sequence for this tag");
	return e;
}
function aN(e, t, n) {
	let { replacer: r } = n, i = new lM(e);
	i.tag = "tag:yaml.org,2002:pairs";
	let a = 0;
	if (t && Symbol.iterator in Object(t)) for (let e of t) {
		typeof r == "function" && (e = r.call(t, String(a++), e));
		let o, s;
		if (Array.isArray(e)) {
			if (e.length === 2) o = e[0], s = e[1];
			else throw TypeError(`Expected [key, value] tuple: ${e}`);
		} else if (e && e instanceof Object) {
			let t = Object.keys(e);
			if (t.length === 1) o = t[0], s = e[o];
			else throw TypeError(`Expected tuple with one key, not ${t.length} keys`);
		} else o = e;
		i.items.push(eM(o, s, n));
	}
	return i;
}
var oN = {
	collection: "seq",
	default: !1,
	tag: "tag:yaml.org,2002:pairs",
	resolve: iN,
	createNode: aN
}, 
// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
sN = class e extends lM {
	constructor() {
		super(), this.add = sM.prototype.add.bind(this), this.delete = sM.prototype.delete.bind(this), this.get = sM.prototype.get.bind(this), this.has = sM.prototype.has.bind(this), this.set = sM.prototype.set.bind(this), this.tag = e.tag;
	}
	toJSON(e, t) {
		if (!t) return super.toJSON(e);
		let n = /* @__PURE__ */ new Map();
		t?.onCreate && t.onCreate(n);
		for (let e of this.items) {
			let r, i;
			if (bk(e) ? (r = hA(e.key, "", t), i = hA(e.value, r, t)) : r = hA(e, "", t), n.has(r)) throw Error("Ordered maps must not include duplicate keys");
			n.set(r, i);
		}
		return n;
	}
	static from(e, t, n) {
		let r = aN(e, t, n), i = new this();
		return i.items = r.items, i;
	}
};
sN.tag = "tag:yaml.org,2002:omap";
var cN = {
	collection: "seq",
	identify: (e) => e instanceof Map,
	nodeClass: sN,
	default: !1,
	tag: "tag:yaml.org,2002:omap",
	resolve(e, t) {
		let n = iN(e, t), r = [];
		for (let { key: e } of n.items) J(e) && (r.includes(e.value) ? t(`Ordered maps must not include duplicate keys: ${e.value}`) : r.push(e.value));
		return Object.assign(new sN(), n);
	},
	createNode: (e, t, n) => sN.from(e, t, n)
};
// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function lN({ value: e, source: t }, n) {
	return t && (e ? uN : dN).test.test(t) ? t : e ? n.options.trueStr : n.options.falseStr;
}
var uN = {
	identify: (e) => e === !0,
	default: !0,
	tag: "tag:yaml.org,2002:bool",
	test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
	resolve: () => new Y(!0),
	stringify: lN
}, dN = {
	identify: (e) => e === !1,
	default: !0,
	tag: "tag:yaml.org,2002:bool",
	test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
	resolve: () => new Y(!1),
	stringify: lN
}, 
// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
fN = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
	resolve: (e) => e.slice(-3).toLowerCase() === "nan" ? NaN : e[0] === "-" ? -1e400 : 1e400,
	stringify: hM
}, pN = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	format: "EXP",
	test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
	resolve: (e) => parseFloat(e.replace(/_/g, "")),
	stringify(e) {
		let t = Number(e.value);
		return isFinite(t) ? t.toExponential() : hM(e);
	}
}, mN = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
	resolve(e) {
		let t = new Y(parseFloat(e.replace(/_/g, ""))), n = e.indexOf(".");
		if (n !== -1) {
			let r = e.substring(n + 1).replace(/_/g, "");
			r[r.length - 1] === "0" && (t.minFractionDigits = r.length);
		}
		return t;
	},
	stringify: hM
}, 
// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
hN = (e) => typeof e == "bigint" || Number.isInteger(e);
function gN(e, t, n, { intAsBigInt: r }) {
	let i = e[0];
	if ((i === "-" || i === "+") && (t += 1), e = e.substring(t).replace(/_/g, ""), r) {
		switch (n) {
			case 2:
				e = `0b${e}`;
				break;
			case 8:
				e = `0o${e}`;
				break;
			case 16: e = `0x${e}`;
		}
		let t = BigInt(e);
		return i === "-" ? BigInt(-1) * t : t;
	}
	let a = parseInt(e, n);
	return i === "-" ? -1 * a : a;
}
function _N(e, t, n) {
	let { value: r } = e;
	if (hN(r)) {
		let e = r.toString(t);
		return r < 0 ? "-" + n + e.substr(1) : n + e;
	}
	return hM(e);
}
var vN = {
	identify: hN,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "BIN",
	test: /^[-+]?0b[0-1_]+$/,
	resolve: (e, t, n) => gN(e, 2, 2, n),
	stringify: (e) => _N(e, 2, "0b")
}, yN = {
	identify: hN,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "OCT",
	test: /^[-+]?0[0-7_]+$/,
	resolve: (e, t, n) => gN(e, 1, 8, n),
	stringify: (e) => _N(e, 8, "0")
}, bN = {
	identify: hN,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	test: /^[-+]?[0-9][0-9_]*$/,
	resolve: (e, t, n) => gN(e, 0, 10, n),
	stringify: hM
}, xN = {
	identify: hN,
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "HEX",
	test: /^[-+]?0x[0-9a-fA-F_]+$/,
	resolve: (e, t, n) => gN(e, 2, 16, n),
	stringify: (e) => _N(e, 16, "0x")
}, 
// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
SN = class e extends sM {
	constructor(t) {
		super(t), this.tag = e.tag;
	}
	add(e) {
		let t;
		t = bk(e) ? e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? new tM(e.key, null) : new tM(e, null), oM(this.items, t.key) || this.items.push(t);
	}
	get(e, t) {
		let n = oM(this.items, e);
		return !t && bk(n) ? J(n.key) ? n.key.value : n.key : n;
	}
	set(e, t) {
		if (typeof t != "boolean") throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
		let n = oM(this.items, e);
		n && !t ? this.items.splice(this.items.indexOf(n), 1) : !n && t && this.items.push(new tM(e));
	}
	toJSON(e, t) {
		return super.toJSON(e, t, Set);
	}
	toString(e, t, n) {
		if (!e) return JSON.stringify(this);
		if (this.hasAllNullValues(!0)) return super.toString(Object.assign({}, e, { allNullValues: !0 }), t, n);
		throw Error("Set items must all have null values");
	}
	static from(e, t, n) {
		let { replacer: r } = n, i = new this(e);
		if (t && Symbol.iterator in Object(t)) for (let e of t) typeof r == "function" && (e = r.call(t, e, e)), i.items.push(eM(e, null, n));
		return i;
	}
};
SN.tag = "tag:yaml.org,2002:set";
var CN = {
	collection: "map",
	identify: (e) => e instanceof Set,
	nodeClass: SN,
	default: !1,
	tag: "tag:yaml.org,2002:set",
	createNode: (e, t, n) => SN.from(e, t, n),
	resolve(e, t) {
		if (yk(e)) {
			if (e.hasAllNullValues(!0)) return Object.assign(new SN(), e);
			t("Set items must all have null values");
		} else t("Expected a mapping for this tag");
		return e;
	}
};
// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function wN(e, t) {
	let n = e[0], r = n === "-" || n === "+" ? e.substring(1) : e, i = (e) => t ? BigInt(e) : Number(e), a = r.replace(/_/g, "").split(":").reduce((e, t) => e * i(60) + i(t), i(0));
	return n === "-" ? i(-1) * a : a;
}
function TN(e) {
	let { value: t } = e, n = (e) => e;
	if (typeof t == "bigint") n = (e) => BigInt(e);
	else if (isNaN(t) || !isFinite(t)) return hM(e);
	let r = "";
	t < 0 && (r = "-", t *= n(-1));
	let i = n(60), a = [t % i];
	return t < 60 ? a.unshift(0) : (t = (t - a[0]) / i, a.unshift(t % i), t >= 60 && (t = (t - a[0]) / i, a.unshift(t))), r + a.map((e) => String(e).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var EN = {
	identify: (e) => typeof e == "bigint" || Number.isInteger(e),
	default: !0,
	tag: "tag:yaml.org,2002:int",
	format: "TIME",
	test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
	resolve: (e, t, { intAsBigInt: n }) => wN(e, n),
	stringify: TN
}, eP = {
	identify: (e) => typeof e == "number",
	default: !0,
	tag: "tag:yaml.org,2002:float",
	format: "TIME",
	test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
	resolve: (e) => wN(e, !1),
	stringify: TN
}, tP = {
	identify: (e) => e instanceof Date,
	default: !0,
	tag: "tag:yaml.org,2002:timestamp",
	test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
	resolve(e) {
		let t = e.match(tP.test);
		if (!t) throw Error("!!timestamp expects a date, starting with yyyy-mm-dd");
		let [, n, r, i, a, o, s] = t.map(Number), c = t[7] ? Number((t[7] + "00").substr(1, 3)) : 0, l = Date.UTC(n, r - 1, i, a || 0, o || 0, s || 0, c), u = t[8];
		if (u && u !== "Z") {
			let e = wN(u, !1);
			Math.abs(e) < 30 && (e *= 60), l -= 6e4 * e;
		}
		return new Date(l);
	},
	stringify: ({ value: e }) => e?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
}, 
// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
nP = [
	cM,
	dM,
	fM,
	pM,
	uN,
	dN,
	vN,
	yN,
	bN,
	xN,
	fN,
	pN,
	mN,
	rN,
	xj,
	cN,
	oN,
	CN,
	EN,
	eP,
	tP
], 
// node_modules/yaml/browser/dist/schema/tags.js
rP = /* @__PURE__ */ new Map([
	["core", TM],
	["failsafe", [
		cM,
		dM,
		fM
	]],
	["json", nN],
	["yaml11", nP],
	["yaml-1.1", nP]
]), iP = {
	binary: rN,
	bool: mM,
	float: vM,
	floatExp: _M,
	floatNaN: gM,
	floatTime: eP,
	int: CM,
	intHex: wM,
	intOct: SM,
	intTime: EN,
	map: cM,
	merge: xj,
	null: pM,
	omap: cN,
	pairs: oN,
	seq: dM,
	set: CN,
	timestamp: tP
}, aP = {
	"tag:yaml.org,2002:binary": rN,
	"tag:yaml.org,2002:merge": xj,
	"tag:yaml.org,2002:omap": cN,
	"tag:yaml.org,2002:pairs": oN,
	"tag:yaml.org,2002:set": CN,
	"tag:yaml.org,2002:timestamp": tP
};
function oP(e, t, n) {
	let r = rP.get(t);
	if (r && !e) return n && !r.includes(xj) ? r.concat(xj) : r.slice();
	let i = r;
	if (!i) {
		if (Array.isArray(e)) i = [];
		else {
			let e = Array.from(rP.keys()).filter((e) => e !== "yaml11").map((e) => JSON.stringify(e)).join(", ");
			throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`);
		}
	}
	if (Array.isArray(e)) for (let t of e) i = i.concat(t);
	else typeof e == "function" && (i = e(i.slice()));
	return n && (i = i.concat(xj)), i.reduce((e, t) => {
		let n = typeof t == "string" ? iP[t] : t;
		if (!n) {
			let e = JSON.stringify(t), n = Object.keys(iP).map((e) => JSON.stringify(e)).join(", ");
			throw Error(`Unknown custom tag ${e}; use one of ${n}`);
		}
		return e.includes(n) || e.push(n), e;
	}, []);
}
// node_modules/yaml/browser/dist/schema/Schema.js
var sP = (e, t) => e.key < t.key ? -1 : +(e.key > t.key), cP = class e {
	constructor({ compat: e, customTags: t, merge: n, resolveKnownTags: r, schema: i, sortMapEntries: a, toStringDefaults: o }) {
		this.compat = Array.isArray(e) ? oP(e, "compat") : e ? oP(null, e) : null, this.name = typeof i == "string" && i || "core", this.knownTags = r ? aP : {}, this.tags = oP(t, this.name, n), this.toStringOptions = o ?? null, Object.defineProperty(this, fk, { value: cM }), Object.defineProperty(this, mk, { value: fM }), Object.defineProperty(this, hk, { value: dM }), this.sortMapEntries = typeof a == "function" ? a : a === !0 ? sP : null;
	}
	clone() {
		let t = Object.create(e.prototype, Object.getOwnPropertyDescriptors(this));
		return t.tags = this.tags.slice(), t;
	}
}, 
// node_modules/yaml/browser/dist/doc/Document.js
lP = class e {
	constructor(e, t, n) {
		this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, gk, { value: dk });
		let r = null;
		typeof t == "function" || Array.isArray(t) ? r = t : n === void 0 && t && (n = t, t = void 0);
		let i = Object.assign({
			intAsBigInt: !1,
			keepSourceTokens: !1,
			logLevel: "warn",
			prettyErrors: !0,
			strict: !0,
			stringKeys: !1,
			uniqueKeys: !0,
			version: "1.2"
		}, n);
		this.options = i;
		let { version: a } = i;
		n?._directives ? (this.directives = n._directives.atDocument(), this.directives.yaml.explicit && (a = this.directives.yaml.version)) : this.directives = new uA({ version: a }), this.setSchema(a, n), this.contents = e === void 0 ? null : this.createNode(e, r, n);
	}
	clone() {
		let t = Object.create(e.prototype, { [gk]: { value: dk } });
		return t.commentBefore = this.commentBefore, t.comment = this.comment, t.errors = this.errors.slice(), t.warnings = this.warnings.slice(), t.options = Object.assign({}, this.options), this.directives && (t.directives = this.directives.clone()), t.schema = this.schema.clone(), t.contents = Ck(this.contents) ? this.contents.clone(t.schema) : this.contents, this.range && (t.range = this.range.slice()), t;
	}
	add(e) {
		uP(this.contents) && this.contents.add(e);
	}
	addIn(e, t) {
		uP(this.contents) && this.contents.addIn(e, t);
	}
	createAlias(e, t) {
		if (!e.anchor) {
			let n = fA(this);
			e.anchor = !t || n.has(t) ? pA(t || "a", n) : t;
		}
		return new _A(e.anchor);
	}
	createNode(e, t, n) {
		let r;
		if (typeof t == "function") e = t.call({ "": e }, "", e), r = t;
		else if (Array.isArray(t)) {
			let e = t.filter((e) => typeof e == "number" || e instanceof String || e instanceof Number).map(String);
			e.length > 0 && (t = t.concat(e)), r = t;
		} else n === void 0 && t && (n = t, t = void 0);
		let { aliasDuplicateObjects: i, anchorPrefix: a, flow: o, keepUndefined: s, onTagObj: c, tag: l } = n ?? {}, { onAnchor: u, setAnchors: d, sourceObjects: f } = function(e, t) {
			let n = [], r = /* @__PURE__ */ new Map(), i = null;
			return {
				onAnchor: (r) => {
					n.push(r), i ??= fA(e);
					let a = pA(t, i);
					return i.add(a), a;
				},
				setAnchors: () => {
					for (let e of n) {
						let t = r.get(e);
						if (typeof t == "object" && t.anchor && (J(t.node) || Sk(t.node))) t.node.anchor = t.anchor;
						else {
							let t = /* @__PURE__ */ Error("Failed to resolve repeated object (this should not happen)");
							throw t.source = e, t;
						}
					}
				},
				sourceObjects: r
			};
		}(this, a || "a"), p = {
			aliasDuplicateObjects: i ?? !0,
			keepUndefined: s ?? !1,
			onAnchor: u,
			onTagObj: c,
			replacer: r,
			schema: this.schema,
			sourceObjects: f
		}, m = xA(e, l, p);
		return o && Sk(m) && (m.flow = !0), d(), m;
	}
	createPair(e, t, n = {}) {
		return new tM(this.createNode(e, null, n), this.createNode(t, null, n));
	}
	delete(e) {
		return uP(this.contents) ? this.contents.delete(e) : !1;
	}
	deleteIn(e) {
		return CA(e) ? this.contents != null && (this.contents = null, !0) : uP(this.contents) ? this.contents.deleteIn(e) : !1;
	}
	get(e, t) {
		return Sk(this.contents) ? this.contents.get(e, t) : void 0;
	}
	getIn(e, t) {
		return CA(e) ? !t && J(this.contents) ? this.contents.value : this.contents : Sk(this.contents) ? this.contents.getIn(e, t) : void 0;
	}
	has(e) {
		return Sk(this.contents) ? this.contents.has(e) : !1;
	}
	hasIn(e) {
		return CA(e) ? this.contents !== void 0 : Sk(this.contents) ? this.contents.hasIn(e) : !1;
	}
	set(e, t) {
		this.contents == null ? this.contents = SA(this.schema, [e], t) : uP(this.contents) && this.contents.set(e, t);
	}
	setIn(e, t) {
		CA(e) ? this.contents = t : this.contents == null ? this.contents = SA(this.schema, Array.from(e), t) : uP(this.contents) && this.contents.setIn(e, t);
	}
	setSchema(e, t = {}) {
		typeof e == "number" && (e = String(e));
		let n;
		switch (e) {
			case "1.1":
				this.directives ? this.directives.yaml.version = "1.1" : this.directives = new uA({ version: "1.1" }), n = {
					resolveKnownTags: !1,
					schema: "yaml-1.1"
				};
				break;
			case "1.2":
			case "next":
				this.directives ? this.directives.yaml.version = e : this.directives = new uA({ version: e }), n = {
					resolveKnownTags: !0,
					schema: "core"
				};
				break;
			case null:
				this.directives && delete this.directives, n = null;
				break;
			default: {
				let t = JSON.stringify(e);
				throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`);
			}
		}
		if (t.schema instanceof Object) this.schema = t.schema;
		else if (n) this.schema = new cP(Object.assign(n, t));
		else throw Error("With a null YAML version, the { schema: Schema } option is required");
	}
	toJS({ json: e, jsonArg: t, mapAsMap: n, maxAliasCount: r, onAnchor: i, reviver: a } = {}) {
		let o = {
			anchors: /* @__PURE__ */ new Map(),
			doc: this,
			keep: !e,
			mapAsMap: n === !0,
			mapKeyWarned: !1,
			maxAliasCount: typeof r == "number" ? r : 100
		}, s = hA(this.contents, t ?? "", o);
		if (typeof i == "function") for (let { count: e, res: t } of o.anchors.values()) i(t, e);
		return typeof a == "function" ? mA(a, { "": s }, "", s) : s;
	}
	toJSON(e, t) {
		return this.toJS({
			json: !0,
			jsonArg: e,
			mapAsMap: !1,
			onAnchor: t
		});
	}
	toString(e = {}) {
		if (this.errors.length > 0) throw Error("Document with errors cannot be stringified");
		if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
			let t = JSON.stringify(e.indent);
			throw Error(`"indent" option must be a positive integer, not ${t}`);
		}
		return (
		// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
		function(e, t) {
			let n = [], r = t.directives === !0;
			if (t.directives !== !1 && e.directives) {
				let t = e.directives.toString(e);
				t ? (n.push(t), r = !0) : e.directives.docStart && (r = !0);
			}
			r && n.push("---");
			let i = hj(e, t), { commentString: a } = i.options;
			if (e.commentBefore) {
				n.length !== 1 && n.unshift("");
				let t = a(e.commentBefore);
				n.unshift(EA(t, ""));
			}
			let o = !1, s = null;
			if (e.contents) {
				if (Ck(e.contents)) {
					if (e.contents.spaceBefore && r && n.push(""), e.contents.commentBefore) {
						let t = a(e.contents.commentBefore);
						n.push(EA(t, ""));
					}
					i.forceBlockIndent = !!e.comment, s = e.contents.comment;
				}
				let t = s ? void 0 : () => o = !0, c = _j(e.contents, i, () => s = null, t);
				s && (c += ej(c, "", a(s))), (c[0] === "|" || c[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${c}` : n.push(c);
			} else n.push(_j(e.contents, i));
			if (e.directives?.docEnd) {
				if (e.comment) {
					let t = a(e.comment);
					t.includes("\n") ? (n.push("..."), n.push(EA(t, ""))) : n.push(`... ${t}`);
				} else n.push("...");
			} else {
				let t = e.comment;
				t && o && (t = t.replace(/^\n+/, "")), t && ((!o || s) && n[n.length - 1] !== "" && n.push(""), n.push(EA(a(t), "")));
			}
			return n.join("\n") + "\n";
		})(this, e);
	}
};
function uP(e) {
	if (Sk(e)) return !0;
	throw Error("Expected a YAML collection as document contents");
}
// node_modules/yaml/browser/dist/errors.js
var dP = class extends Error {
	constructor(e, t, n, r) {
		super(), this.name = e, this.code = n, this.message = r, this.pos = t;
	}
}, fP = class extends dP {
	constructor(e, t, n) {
		super("YAMLParseError", e, t, n);
	}
}, pP = class extends dP {
	constructor(e, t, n) {
		super("YAMLWarning", e, t, n);
	}
}, mP = (e, t) => (n) => {
	if (n.pos[0] === -1) return;
	n.linePos = n.pos.map((e) => t.linePos(e));
	let { line: r, col: i } = n.linePos[0];
	n.message += ` at line ${r}, column ${i}`;
	let a = i - 1, o = e.substring(t.lineStarts[r - 1], t.lineStarts[r]).replace(/[\n\r]+$/, "");
	if (a >= 60 && o.length > 80) {
		let e = Math.min(a - 39, o.length - 79);
		o = "…" + o.substring(e), a -= e - 1;
	}
	if (o.length > 80 && (o = o.substring(0, 79) + "…"), r > 1 && /^ *$/.test(o.substring(0, a))) {
		let n = e.substring(t.lineStarts[r - 2], t.lineStarts[r - 1]);
		n.length > 80 && (n = n.substring(0, 79) + "…\n"), o = n + o;
	}
	if (/[^ ]/.test(o)) {
		let e = 1, t = n.linePos[1];
		t?.line === r && t.col > i && (e = Math.max(1, Math.min(t.col - i, 80 - a)));
		let s = " ".repeat(a) + "^".repeat(e);
		n.message += `:

${o}
${s}
`;
	}
};
// node_modules/yaml/browser/dist/compose/resolve-props.js
function hP(e, { flow: t, indicator: n, next: r, offset: i, onError: a, parentIndent: o, startOnNewline: s }) {
	let c = !1, l = s, u = s, d = "", f = "", p = !1, m = !1, h = null, g = null, _ = null, v = null, y = null, b = null, x = null;
	for (let i of e) switch (m &&= (i.type !== "space" && i.type !== "newline" && i.type !== "comma" && a(i.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), !1), h &&= (l && i.type !== "comment" && i.type !== "newline" && a(h, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), null), i.type) {
		case "space":
			!t && (n !== "doc-start" || r?.type !== "flow-collection") && i.source.includes("	") && (h = i), u = !0;
			break;
		case "comment": {
			u || a(i, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
			let e = i.source.substring(1) || " ";
			d ? d += f + e : d = e, f = "", l = !1;
			break;
		}
		case "newline":
			l ? d ? d += i.source : b && n === "seq-item-ind" || (c = !0) : f += i.source, p = l = !0, (g || _) && (v = i), u = !0;
			break;
		case "anchor":
			g && a(i, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), i.source.endsWith(":") && a(i.offset + i.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), g = i, x ??= i.offset, u = l = !1, m = !0;
			break;
		case "tag":
			_ && a(i, "MULTIPLE_TAGS", "A node can have at most one tag"), _ = i, x ??= i.offset, u = l = !1, m = !0;
			break;
		case n:
			(g || _) && a(i, "BAD_PROP_ORDER", `Anchors and tags must be after the ${i.source} indicator`), b && a(i, "UNEXPECTED_TOKEN", `Unexpected ${i.source} in ${t ?? "collection"}`), b = i, l = n === "seq-item-ind" || n === "explicit-key-ind", u = !1;
			break;
		case "comma": if (t) {
			y && a(i, "UNEXPECTED_TOKEN", `Unexpected , in ${t}`), y = i, u = l = !1;
			break;
		}
		default: a(i, "UNEXPECTED_TOKEN", `Unexpected ${i.type} token`), u = l = !1;
	}
	let S = e[e.length - 1], C = S ? S.offset + S.source.length : i;
	return m && r && r.type !== "space" && r.type !== "newline" && r.type !== "comma" && (r.type !== "scalar" || r.source !== "") && a(r.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), h && (l && h.indent <= o || r?.type === "block-map" || r?.type === "block-seq") && a(h, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
		comma: y,
		found: b,
		spaceBefore: c,
		comment: d,
		hasNewline: p,
		anchor: g,
		tag: _,
		newlineAfterProp: v,
		end: C,
		start: x ?? C
	};
}
// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function gP(e) {
	if (!e) return null;
	switch (e.type) {
		case "alias":
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			if (e.source.includes("\n")) return !0;
			if (e.end) {
				for (let t of e.end) if (t.type === "newline") return !0;
			}
			return !1;
		case "flow-collection":
			for (let t of e.items) {
				for (let e of t.start) if (e.type === "newline") return !0;
				if (t.sep) {
					for (let e of t.sep) if (e.type === "newline") return !0;
				}
				if (gP(t.key) || gP(t.value)) return !0;
			}
			return !1;
		default: return !0;
	}
}
// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function _P(e, t, n) {
	if (t?.type === "flow-collection") {
		let r = t.end[0];
		r.indent === e && (r.source === "]" || r.source === "}") && gP(t) && n(r, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
	}
}
// node_modules/yaml/browser/dist/compose/util-map-includes.js
function vP(e, t, n) {
	let { uniqueKeys: r } = e.options;
	if (r === !1) return !1;
	let i = typeof r == "function" ? r : (e, t) => e === t || J(e) && J(t) && e.value === t.value;
	return t.some((e) => i(e.key, n));
}
// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var yP = "All mapping items must start at the same column";
function bP({ composeNode: e, composeEmptyNode: t }, n, r, i, a) {
	let o = new ((a?.nodeClass) ?? sM)(n.schema);
	n.atRoot &&= !1;
	let s = r.offset, c = null;
	for (let a of r.items) {
		let { start: l, key: u, sep: d, value: f } = a, p = hP(l, {
			indicator: "explicit-key-ind",
			next: u ?? d?.[0],
			offset: s,
			onError: i,
			parentIndent: r.indent,
			startOnNewline: !0
		}), m = !p.found;
		if (m) {
			if (u && (u.type === "block-seq" ? i(s, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in u && u.indent !== r.indent && i(s, "BAD_INDENT", yP)), !p.anchor && !p.tag && !d) {
				c = p.end, p.comment && (o.comment ? o.comment += "\n" + p.comment : o.comment = p.comment);
				continue;
			}
			(p.newlineAfterProp || gP(u)) && i(u ?? l[l.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
		} else p.found?.indent !== r.indent && i(s, "BAD_INDENT", yP);
		n.atKey = !0;
		let h = p.end, g = u ? e(n, u, p, i) : t(n, h, l, null, p, i);
		n.schema.compat && _P(r.indent, u, i), n.atKey = !1, vP(n, o.items, g) && i(h, "DUPLICATE_KEY", "Map keys must be unique");
		let _ = hP(d ?? [], {
			indicator: "map-value-ind",
			next: f,
			offset: g.range[2],
			onError: i,
			parentIndent: r.indent,
			startOnNewline: !u || u.type === "block-scalar"
		});
		if (s = _.end, _.found) {
			m && (f?.type === "block-map" && !_.hasNewline && i(s, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && p.start < _.found.offset - 1024 && i(g.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
			let c = f ? e(n, f, _, i) : t(n, s, d, null, _, i);
			n.schema.compat && _P(r.indent, f, i), s = c.range[2];
			let l = new tM(g, c);
			n.options.keepSourceTokens && (l.srcToken = a), o.items.push(l);
		} else {
			m && i(g.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), _.comment && (g.comment ? g.comment += "\n" + _.comment : g.comment = _.comment);
			let e = new tM(g);
			n.options.keepSourceTokens && (e.srcToken = a), o.items.push(e);
		}
	}
	return c && c < s && i(c, "IMPOSSIBLE", "Map comment with trailing content"), o.range = [
		r.offset,
		s,
		c ?? s
	], o;
}
// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function xP({ composeNode: e, composeEmptyNode: t }, n, r, i, a) {
	let o = new ((a?.nodeClass) ?? lM)(n.schema);
	n.atRoot &&= !1, n.atKey &&= !1;
	let s = r.offset, c = null;
	for (let { start: a, value: l } of r.items) {
		let u = hP(a, {
			indicator: "seq-item-ind",
			next: l,
			offset: s,
			onError: i,
			parentIndent: r.indent,
			startOnNewline: !0
		});
		if (!u.found) {
			if (u.anchor || u.tag || l) l?.type === "block-seq" ? i(u.end, "BAD_INDENT", "All sequence items must start at the same column") : i(s, "MISSING_CHAR", "Sequence item without - indicator");
			else {
				c = u.end, u.comment && (o.comment = u.comment);
				continue;
			}
		}
		let d = l ? e(n, l, u, i) : t(n, u.end, a, null, u, i);
		n.schema.compat && _P(r.indent, l, i), s = d.range[2], o.items.push(d);
	}
	return o.range = [
		r.offset,
		s,
		c ?? s
	], o;
}
// node_modules/yaml/browser/dist/compose/resolve-end.js
function SP(e, t, n, r) {
	let i = "";
	if (e) {
		let a = !1, o = "";
		for (let s of e) {
			let { source: e, type: c } = s;
			switch (c) {
				case "space":
					a = !0;
					break;
				case "comment": {
					n && !a && r(s, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
					let t = e.substring(1) || " ";
					i ? i += o + t : i = t, o = "";
					break;
				}
				case "newline":
					i && (o += e), a = !0;
					break;
				default: r(s, "UNEXPECTED_TOKEN", `Unexpected ${c} at node end`);
			}
			t += e.length;
		}
	}
	return {
		comment: i,
		offset: t
	};
}
// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var CP = "Block collections are not allowed within flow collections", wP = (e) => e && (e.type === "block-map" || e.type === "block-seq");
function TP({ composeNode: e, composeEmptyNode: t }, n, r, i, a) {
	let o = r.start.source === "{", s = o ? "flow map" : "flow sequence", c = new ((a?.nodeClass) ?? (o ? sM : lM))(n.schema);
	c.flow = !0;
	let l = n.atRoot;
	l && (n.atRoot = !1), n.atKey &&= !1;
	let u = r.offset + r.start.source.length;
	for (let a = 0; a < r.items.length; ++a) {
		let l = r.items[a], { start: d, key: f, sep: p, value: m } = l, h = hP(d, {
			flow: s,
			indicator: "explicit-key-ind",
			next: f ?? p?.[0],
			offset: u,
			onError: i,
			parentIndent: r.indent,
			startOnNewline: !1
		});
		if (!h.found) {
			if (!h.anchor && !h.tag && !p && !m) {
				a === 0 && h.comma ? i(h.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${s}`) : a < r.items.length - 1 && i(h.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${s}`), h.comment && (c.comment ? c.comment += "\n" + h.comment : c.comment = h.comment), u = h.end;
				continue;
			}
			!o && n.options.strict && gP(f) && i(f, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
		}
		if (a === 0) h.comma && i(h.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${s}`);
		else if (h.comma || i(h.start, "MISSING_CHAR", `Missing , between ${s} items`), h.comment) {
			let e = "";
			e: for (let t of d) switch (t.type) {
				case "comma":
				case "space": break;
				case "comment":
					e = t.source.substring(1);
					break e;
				default: break e;
			}
			if (e) {
				let t = c.items[c.items.length - 1];
				bk(t) && (t = t.value ?? t.key), t.comment ? t.comment += "\n" + e : t.comment = e, h.comment = h.comment.substring(e.length + 1);
			}
		}
		if (!o && !p && !h.found) {
			let r = m ? e(n, m, h, i) : t(n, h.end, p, null, h, i);
			c.items.push(r), u = r.range[2], wP(m) && i(r.range, "BLOCK_IN_FLOW", CP);
		} else {
			n.atKey = !0;
			let a = h.end, g = f ? e(n, f, h, i) : t(n, a, d, null, h, i);
			wP(f) && i(g.range, "BLOCK_IN_FLOW", CP), n.atKey = !1;
			let _ = hP(p ?? [], {
				flow: s,
				indicator: "map-value-ind",
				next: m,
				offset: g.range[2],
				onError: i,
				parentIndent: r.indent,
				startOnNewline: !1
			});
			if (_.found) {
				if (!o && !h.found && n.options.strict) {
					if (p) for (let e of p) {
						if (e === _.found) break;
						if (e.type === "newline") {
							i(e, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
							break;
						}
					}
					h.start < _.found.offset - 1024 && i(_.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
				}
			} else m && ("source" in m && m.source?.[0] === ":" ? i(m, "MISSING_CHAR", `Missing space after : in ${s}`) : i(_.start, "MISSING_CHAR", `Missing , or : between ${s} items`));
			let v = m ? e(n, m, _, i) : _.found ? t(n, _.end, p, null, _, i) : null;
			v ? wP(m) && i(v.range, "BLOCK_IN_FLOW", CP) : _.comment && (g.comment ? g.comment += "\n" + _.comment : g.comment = _.comment);
			let y = new tM(g, v);
			if (n.options.keepSourceTokens && (y.srcToken = l), o) vP(n, c.items, g) && i(a, "DUPLICATE_KEY", "Map keys must be unique"), c.items.push(y);
			else {
				let e = new sM(n.schema);
				e.flow = !0, e.items.push(y);
				let t = (v ?? g).range;
				e.range = [
					g.range[0],
					t[1],
					t[2]
				], c.items.push(e);
			}
			u = v ? v.range[2] : _.end;
		}
	}
	let d = o ? "}" : "]", [f, ...p] = r.end, m = u;
	if (f?.source === d) m = f.offset + f.source.length;
	else {
		let e = s[0].toUpperCase() + s.substring(1), t = l ? `${e} must end with a ${d}` : `${e} in block collection must be sufficiently indented and end with a ${d}`;
		i(u, l ? "MISSING_CHAR" : "BAD_INDENT", t), f && f.source.length !== 1 && p.unshift(f);
	}
	if (p.length > 0) {
		let e = SP(p, m, n.options.strict, i);
		e.comment && (c.comment ? c.comment += "\n" + e.comment : c.comment = e.comment), c.range = [
			r.offset,
			m,
			e.offset
		];
	} else c.range = [
		r.offset,
		m,
		m
	];
	return c;
}
// node_modules/yaml/browser/dist/compose/compose-collection.js
function EP(e, t, n, r, i, a) {
	let o = n.type === "block-map" ? bP(e, t, n, r, a) : n.type === "block-seq" ? xP(e, t, n, r, a) : TP(e, t, n, r, a), s = o.constructor;
	return i === "!" || i === s.tagName ? o.tag = s.tagName : i && (o.tag = i), o;
}
function eF(e, t, n, r, i) {
	let a = r.tag, o = a ? t.directives.tagName(a.source, (e) => i(a, "TAG_RESOLVE_FAILED", e)) : null;
	if (n.type === "block-seq") {
		let { anchor: e, newlineAfterProp: t } = r, n = e && a ? e.offset > a.offset ? e : a : e ?? a;
		n && (!t || t.offset < n.offset) && i(n, "MISSING_CHAR", "Missing newline after block sequence props");
	}
	let s = n.type === "block-map" ? "map" : n.type === "block-seq" ? "seq" : n.start.source === "{" ? "map" : "seq";
	if (!a || !o || o === "!" || o === sM.tagName && s === "map" || o === lM.tagName && s === "seq") return EP(e, t, n, i, o);
	let c = t.schema.tags.find((e) => e.tag === o && e.collection === s);
	if (!c) {
		let r = t.schema.knownTags[o];
		if (r?.collection === s) t.schema.tags.push(Object.assign({}, r, { default: !1 })), c = r;
		else return r ? i(a, "BAD_COLLECTION_TYPE", `${r.tag} used for ${s} collection, but expects ${r.collection ?? "scalar"}`, !0) : i(a, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0), EP(e, t, n, i, o);
	}
	let l = EP(e, t, n, i, o, c), u = c.resolve?.(l, (e) => i(a, "TAG_RESOLVE_FAILED", e), t.options) ?? l, d = Ck(u) ? u : new Y(u);
	return d.range = l.range, d.tag = o, c?.format && (d.format = c.format), d;
}
// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function tF(e, t, n) {
	let r = t.offset, i = nF(t, e.options.strict, n);
	if (!i) return {
		value: "",
		type: null,
		comment: "",
		range: [
			r,
			r,
			r
		]
	};
	let a = i.mode === ">" ? Y.BLOCK_FOLDED : Y.BLOCK_LITERAL, o = t.source ? function(e) {
		let t = e.split(/\n( *)/), n = t[0], r = n.match(/^( *)/), i = [r?.[1] ? [r[1], n.slice(r[1].length)] : ["", n]];
		for (let e = 1; e < t.length; e += 2) i.push([t[e], t[e + 1]]);
		return i;
	}(t.source) : [], s = o.length;
	for (let e = o.length - 1; e >= 0; --e) {
		let t = o[e][1];
		if (t === "" || t === "\r") s = e;
		else break;
	}
	if (s === 0) {
		let e = i.chomp === "+" && o.length > 0 ? "\n".repeat(Math.max(1, o.length - 1)) : "", n = r + i.length;
		return t.source && (n += t.source.length), {
			value: e,
			type: a,
			comment: i.comment,
			range: [
				r,
				n,
				n
			]
		};
	}
	let c = t.indent + i.indent, l = t.offset + i.length, u = 0;
	for (let t = 0; t < s; ++t) {
		let [r, a] = o[t];
		if (a === "" || a === "\r") i.indent === 0 && r.length > c && (c = r.length);
		else {
			r.length < c && n(l + r.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (c = r.length), u = t, c === 0 && !e.atRoot && n(l, "BAD_INDENT", "Block scalar values in collections must be indented");
			break;
		}
		l += r.length + a.length + 1;
	}
	for (let e = o.length - 1; e >= s; --e) o[e][0].length > c && (s = e + 1);
	let d = "", f = "", p = !1;
	for (let e = 0; e < u; ++e) d += o[e][0].slice(c) + "\n";
	for (let e = u; e < s; ++e) {
		let [t, r] = o[e];
		l += t.length + r.length + 1;
		let s = r[r.length - 1] === "\r";
		/* istanbul ignore if already caught in lexer */
		if (s && (r = r.slice(0, -1)), r && t.length < c) {
			let e = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
			n(l - r.length - (s ? 2 : 1), "BAD_INDENT", e), t = "";
		}
		a === Y.BLOCK_LITERAL ? (d += f + t.slice(c) + r, f = "\n") : t.length > c || r[0] === "	" ? (f === " " ? f = "\n" : !p && f === "\n" && (f = "\n\n"), d += f + t.slice(c) + r, f = "\n", p = !0) : r === "" ? f === "\n" ? d += "\n" : f = "\n" : (d += f + r, f = " ", p = !1);
	}
	switch (i.chomp) {
		case "-": break;
		case "+":
			for (let e = s; e < o.length; ++e) d += "\n" + o[e][0].slice(c);
			d[d.length - 1] !== "\n" && (d += "\n");
			break;
		default: d += "\n";
	}
	let m = r + i.length + t.source.length;
	return {
		value: d,
		type: a,
		comment: i.comment,
		range: [
			r,
			m,
			m
		]
	};
}
function nF({ offset: e, props: t }, n, r) {
	/* istanbul ignore if should not happen */
	if (t[0].type !== "block-scalar-header") return r(t[0], "IMPOSSIBLE", "Block scalar header not found"), null;
	let { source: i } = t[0], a = i[0], o = 0, s = "", c = -1;
	for (let t = 1; t < i.length; ++t) {
		let n = i[t];
		if (!s && (n === "-" || n === "+")) s = n;
		else {
			let r = Number(n);
			!o && r ? o = r : c === -1 && (c = e + t);
		}
	}
	c !== -1 && r(c, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
	let l = !1, u = "", d = i.length;
	for (let e = 1; e < t.length; ++e) {
		let i = t[e];
		switch (i.type) {
			case "space": l = !0;
			case "newline":
				d += i.source.length;
				break;
			case "comment":
				n && !l && r(i, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), d += i.source.length, u = i.source.substring(1);
				break;
			case "error":
				r(i, "UNEXPECTED_TOKEN", i.message), d += i.source.length;
				break;
			/* istanbul ignore next should not happen */
			default: {
				r(i, "UNEXPECTED_TOKEN", `Unexpected token in block scalar header: ${i.type}`);
				let e = i.source;
				e && typeof e == "string" && (d += e.length);
			}
		}
	}
	return {
		mode: a,
		indent: o,
		chomp: s,
		comment: u,
		length: d
	};
}
// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function rF(e, t, n) {
	let { offset: r, type: i, source: a, end: o } = e, s, c, l = (e, t, i) => n(r + e, t, i);
	switch (i) {
		case "scalar":
			s = Y.PLAIN, c = iF(a, l);
			break;
		case "single-quoted-scalar":
			s = Y.QUOTE_SINGLE, c = aF(a, l);
			break;
		case "double-quoted-scalar":
			s = Y.QUOTE_DOUBLE, c = sF(a, l);
			break;
		/* istanbul ignore next should not happen */
		default: return n(e, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
			value: "",
			type: null,
			comment: "",
			range: [
				r,
				r + a.length,
				r + a.length
			]
		};
	}
	let u = r + a.length, d = SP(o, u, t, n);
	return {
		value: c,
		type: s,
		comment: d.comment,
		range: [
			r,
			u,
			d.offset
		]
	};
}
function iF(e, t) {
	let n = "";
	switch (e[0]) {
		/* istanbul ignore next should not happen */
		case "	":
			n = "a tab character";
			break;
		case ",":
			n = "flow indicator character ,";
			break;
		case "%":
			n = "directive indicator character %";
			break;
		case "|":
		case ">":
			n = `block scalar indicator ${e[0]}`;
			break;
		case "@":
		case "`": n = `reserved character ${e[0]}`;
	}
	return n && t(0, "BAD_SCALAR_START", `Plain value cannot start with ${n}`), oF(e);
}
function aF(e, t) {
	return (e[e.length - 1] !== "'" || e.length === 1) && t(e.length, "MISSING_CHAR", "Missing closing 'quote"), oF(e.slice(1, -1)).replace(/''/g, "'");
}
function oF(e) {
	let t = /(.*?)\r?\n/sy, n = t.exec(e), r, i;
	if (!n) return e;
	try {
		r = /* @__PURE__ */ RegExp("(?<![ 	])[ 	]+$"), i = /* @__PURE__ */ RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
	} catch {
		r = /[ \t]+$/, i = /^[ \t]+|[ \t]+$/g;
	}
	let a = n[1].replace(r, ""), o = " ", s = t.lastIndex;
	for (; n = t.exec(e);) {
		let e = n[1].replace(i, "");
		e === "" ? o === "\n" ? a += o : o = "\n" : (a += o + e, o = " "), s = t.lastIndex;
	}
	let c = /[ \t]*(.*)/sy;
	return c.lastIndex = s, n = c.exec(e), a + o + (n?.[1] ?? "");
}
function sF(e, t) {
	let n = "";
	for (let r = 1; r < e.length - 1; ++r) {
		let i = e[r];
		if (i !== "\r" || e[r + 1] !== "\n") {
			if (i === "\n") {
				let { fold: t, offset: i } = cF(e, r);
				n += t, r = i;
			} else if (i === "\\") {
				let i = e[++r], a = lF[i];
				if (a) n += a;
				else if (i === "\n") for (i = e[r + 1]; i === " " || i === "	";) i = e[++r + 1];
				else if (i === "\r" && e[r + 1] === "\n") for (i = e[++r + 1]; i === " " || i === "	";) i = e[++r + 1];
				else if (i === "x" || i === "u" || i === "U") {
					let a = i === "x" ? 2 : i === "u" ? 4 : 8;
					n += uF(e, r + 1, a, t), r += a;
				} else {
					let i = e.substr(r - 1, 2);
					t(r - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`), n += i;
				}
			} else if (i === " " || i === "	") {
				let t = r, a = e[r + 1];
				for (; a === " " || a === "	";) a = e[++r + 1];
				a !== "\n" && (a !== "\r" || e[r + 2] !== "\n") && (n += r > t ? e.slice(t, r + 1) : i);
			} else n += i;
		}
	}
	return (e[e.length - 1] !== "\"" || e.length === 1) && t(e.length, "MISSING_CHAR", "Missing closing \"quote"), n;
}
function cF(e, t) {
	let n = "", r = e[t + 1];
	for (; (r === " " || r === "	" || r === "\n" || r === "\r") && (r !== "\r" || e[t + 2] === "\n");) r === "\n" && (n += "\n"), t += 1, r = e[t + 1];
	return n ||= " ", {
		fold: n,
		offset: t
	};
}
var lF = {
	0: "\0",
	a: "\x07",
	b: "\b",
	e: "\x1B",
	f: "\f",
	n: "\n",
	r: "\r",
	t: "	",
	v: "\v",
	N: "",
	_: "\xA0",
	L: "\u2028",
	P: "\u2029",
	" ": " ",
	"\"": "\"",
	"/": "/",
	"\\": "\\",
	"	": "	"
};
function uF(e, t, n, r) {
	let i = e.substr(t, n), a = i.length === n && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
	try {
		return String.fromCodePoint(a);
	} catch {
		let i = e.substr(t - 2, n + 2);
		return r(t - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${i}`), i;
	}
}
// node_modules/yaml/browser/dist/compose/compose-scalar.js
function dF(e, t, n, r) {
	let { value: i, type: a, comment: o, range: s } = t.type === "block-scalar" ? tF(e, t, r) : rF(t, e.options.strict, r), c = n ? e.directives.tagName(n.source, (e) => r(n, "TAG_RESOLVE_FAILED", e)) : null, l, u;
	l = e.options.stringKeys && e.atKey ? e.schema[mk] : c ? function(e, t, n, r, i) {
		if (n === "!") return e[mk];
		let a = [];
		for (let t of e.tags) if (!t.collection && t.tag === n) {
			if (t.default && t.test) a.push(t);
			else return t;
		}
		for (let e of a) if (e.test?.test(t)) return e;
		let o = e.knownTags[n];
		return o && !o.collection ? (e.tags.push(Object.assign({}, o, {
			default: !1,
			test: void 0
		})), o) : (i(r, "TAG_RESOLVE_FAILED", `Unresolved tag: ${n}`, n !== "tag:yaml.org,2002:str"), e[mk]);
	}(e.schema, i, c, n, r) : t.type === "scalar" ? fF(e, i, t, r) : e.schema[mk];
	try {
		let a = l.resolve(i, (e) => r(n ?? t, "TAG_RESOLVE_FAILED", e), e.options);
		u = J(a) ? a : new Y(a);
	} catch (e) {
		let a = e instanceof Error ? e.message : String(e);
		r(n ?? t, "TAG_RESOLVE_FAILED", a), u = new Y(i);
	}
	return u.range = s, u.source = i, a && (u.type = a), c && (u.tag = c), l.format && (u.format = l.format), o && (u.comment = o), u;
}
function fF({ atKey: e, directives: t, schema: n }, r, i, a) {
	let o = n.tags.find((t) => (t.default === !0 || e && t.default === "key") && t.test?.test(r)) || n[mk];
	if (n.compat) {
		let e = n.compat.find((e) => e.default && e.test?.test(r)) ?? n[mk];
		o.tag !== e.tag && a(i, "TAG_RESOLVE_FAILED", `Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`, !0);
	}
	return o;
}
// node_modules/yaml/browser/dist/compose/compose-node.js
var pF = {
	composeNode: mF,
	composeEmptyNode: hF
};
function mF(e, t, n, r) {
	let i = e.atKey, { spaceBefore: a, comment: o, anchor: s, tag: c } = n, l, u = !0;
	switch (t.type) {
		case "alias":
			l = gF(e, t, r), (s || c) && r(t, "ALIAS_PROPS", "An alias node must not specify any properties");
			break;
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "block-scalar":
			l = dF(e, t, c, r), s && (l.anchor = s.source.substring(1));
			break;
		case "block-map":
		case "block-seq":
		case "flow-collection":
			try {
				l = eF(pF, e, t, n, r), s && (l.anchor = s.source.substring(1));
			} catch (e) {
				r(t, "RESOURCE_EXHAUSTION", e instanceof Error ? e.message : String(e));
			}
			break;
		default: r(t, "UNEXPECTED_TOKEN", t.type === "error" ? t.message : `Unsupported token (type: ${t.type})`), u = !1;
	}
	return l ??= hF(e, t.offset, void 0, null, n, r), s && l.anchor === "" && r(s, "BAD_ALIAS", "Anchor cannot be an empty string"), i && e.options.stringKeys && (!J(l) || typeof l.value != "string" || l.tag && l.tag !== "tag:yaml.org,2002:str") && r(c ?? t, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), a && (l.spaceBefore = !0), o && (t.type === "scalar" && t.source === "" ? l.comment = o : l.commentBefore = o), e.options.keepSourceTokens && u && (l.srcToken = t), l;
}
function hF(e, t, n, r, { spaceBefore: i, comment: a, anchor: o, tag: s, end: c }, l) {
	let u = dF(e, {
		type: "scalar",
		offset: (
		// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
		function(e, t, n) {
			if (t) {
				n ??= t.length;
				for (let r = n - 1; r >= 0; --r) {
					let n = t[r];
					switch (n.type) {
						case "space":
						case "comment":
						case "newline":
							e -= n.source.length;
							continue;
					}
					for (n = t[++r]; n?.type === "space";) e += n.source.length, n = t[++r];
					break;
				}
			}
			return e;
		})(t, n, r),
		indent: -1,
		source: ""
	}, s, l);
	return o && (u.anchor = o.source.substring(1), u.anchor === "" && l(o, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (u.spaceBefore = !0), a && (u.comment = a, u.range[2] = c), u;
}
function gF({ options: e }, { offset: t, source: n, end: r }, i) {
	let a = new _A(n.substring(1));
	a.source === "" && i(t, "BAD_ALIAS", "Alias cannot be an empty string"), a.source.endsWith(":") && i(t + n.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
	let o = t + n.length, s = SP(r, o, e.strict, i);
	return a.range = [
		t,
		o,
		s.offset
	], s.comment && (a.comment = s.comment), a;
}
// node_modules/yaml/browser/dist/compose/compose-doc.js
function _F(e, t, { offset: n, start: r, value: i, end: a }, o) {
	let s = new lP(void 0, Object.assign({ _directives: t }, e)), c = {
		atKey: !1,
		atRoot: !0,
		directives: s.directives,
		options: s.options,
		schema: s.schema
	}, l = hP(r, {
		indicator: "doc-start",
		next: i ?? a?.[0],
		offset: n,
		onError: o,
		parentIndent: 0,
		startOnNewline: !0
	});
	l.found && (s.directives.docStart = !0, i && (i.type === "block-map" || i.type === "block-seq") && !l.hasNewline && o(l.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), s.contents = i ? mF(c, i, l, o) : hF(c, l.end, r, null, l, o);
	let u = s.contents.range[2], d = SP(a, u, !1, o);
	return d.comment && (s.comment = d.comment), s.range = [
		n,
		u,
		d.offset
	], s;
}
// node_modules/yaml/browser/dist/compose/composer.js
function vF(e) {
	if (typeof e == "number") return [e, e + 1];
	if (Array.isArray(e)) return e.length === 2 ? e : [e[0], e[1]];
	let { offset: t, source: n } = e;
	return [t, t + (typeof n == "string" ? n.length : 1)];
}
function yF(e) {
	let t = "", n = !1, r = !1;
	for (let i = 0; i < e.length; ++i) {
		let a = e[i];
		switch (a[0]) {
			case "#":
				t += (t === "" ? "" : r ? "\n\n" : "\n") + (a.substring(1) || " "), n = !0, r = !1;
				break;
			case "%":
				e[i + 1]?.[0] !== "#" && (i += 1), n = !1;
				break;
			default: n || (r = !0), n = !1;
		}
	}
	return {
		comment: t,
		afterEmptyLine: r
	};
}
var bF = class {
	constructor(e = {}) {
		this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (e, t, n, r) => {
			let i = vF(e);
			r ? this.warnings.push(new pP(i, t, n)) : this.errors.push(new fP(i, t, n));
		}, this.directives = new uA({ version: e.version || "1.2" }), this.options = e;
	}
	decorate(e, t) {
		let { comment: n, afterEmptyLine: r } = yF(this.prelude);
		if (n) {
			let i = e.contents;
			if (t) e.comment = e.comment ? `${e.comment}
${n}` : n;
			else if (r || e.directives.docStart || !i) e.commentBefore = n;
			else if (Sk(i) && !i.flow && i.items.length > 0) {
				let e = i.items[0];
				bk(e) && (e = e.key);
				let t = e.commentBefore;
				e.commentBefore = t ? `${n}
${t}` : n;
			} else {
				let e = i.commentBefore;
				i.commentBefore = e ? `${n}
${e}` : n;
			}
		}
		if (t) {
			for (let t = 0; t < this.errors.length; ++t) e.errors.push(this.errors[t]);
			for (let t = 0; t < this.warnings.length; ++t) e.warnings.push(this.warnings[t]);
		} else e.errors = this.errors, e.warnings = this.warnings;
		this.prelude = [], this.errors = [], this.warnings = [];
	}
	streamInfo() {
		return {
			comment: yF(this.prelude).comment,
			directives: this.directives,
			errors: this.errors,
			warnings: this.warnings
		};
	}
	*compose(e, t = !1, n = -1) {
		for (let t of e) yield* this.next(t);
		yield* this.end(t, n);
	}
	*next(e) {
		switch (e.type) {
			case "directive":
				this.directives.add(e.source, (t, n, r) => {
					let i = vF(e);
					i[0] += t, this.onError(i, "BAD_DIRECTIVE", n, r);
				}), this.prelude.push(e.source), this.atDirectives = !0;
				break;
			case "document": {
				let t = _F(this.options, this.directives, e, this.onError);
				this.atDirectives && !t.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(t, !1), this.doc && (yield this.doc), this.doc = t, this.atDirectives = !1;
				break;
			}
			case "byte-order-mark":
			case "space": break;
			case "comment":
			case "newline":
				this.prelude.push(e.source);
				break;
			case "error": {
				let t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, n = new fP(vF(e), "UNEXPECTED_TOKEN", t);
				this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
				break;
			}
			case "doc-end": {
				if (!this.doc) {
					this.errors.push(new fP(vF(e), "UNEXPECTED_TOKEN", "Unexpected doc-end without preceding document"));
					break;
				}
				this.doc.directives.docEnd = !0;
				let t = SP(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
				if (this.decorate(this.doc, !0), t.comment) {
					let e = this.doc.comment;
					this.doc.comment = e ? `${e}
${t.comment}` : t.comment;
				}
				this.doc.range[2] = t.offset;
				break;
			}
			default: this.errors.push(new fP(vF(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
		}
	}
	*end(e = !1, t = -1) {
		if (this.doc) this.decorate(this.doc, !0), yield this.doc, this.doc = null;
		else if (e) {
			let e = new lP(void 0, Object.assign({ _directives: this.directives }, this.options));
			this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), e.range = [
				0,
				t,
				t
			], this.decorate(e, !1), yield e;
		}
	}
};
// node_modules/yaml/browser/dist/parse/cst-scalar.js
function xF(e, t = !0, n) {
	if (e) {
		let r = (e, t, r) => {
			let i = typeof e == "number" ? e : Array.isArray(e) ? e[0] : e.offset;
			if (n) n(i, t, r);
			else throw new fP([i, i + 1], t, r);
		};
		switch (e.type) {
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar": return rF(e, t, r);
			case "block-scalar": return tF({ options: { strict: t } }, e, r);
		}
	}
	return null;
}
function SF(e, t) {
	let { implicitKey: n = !1, indent: r, inFlow: i = !1, offset: a = -1, type: o = "PLAIN" } = t, s = mj({
		type: o,
		value: e
	}, {
		implicitKey: n,
		indent: r > 0 ? " ".repeat(r) : "",
		inFlow: i,
		options: {
			blockQuote: !0,
			lineWidth: -1
		}
	}), c = t.end ?? [{
		type: "newline",
		offset: -1,
		indent: r,
		source: "\n"
	}];
	switch (s[0]) {
		case "|":
		case ">": {
			let e = s.indexOf("\n"), t = s.substring(0, e), n = s.substring(e + 1) + "\n", i = [{
				type: "block-scalar-header",
				offset: a,
				indent: r,
				source: t
			}];
			return TF(i, c) || i.push({
				type: "newline",
				offset: -1,
				indent: r,
				source: "\n"
			}), {
				type: "block-scalar",
				offset: a,
				indent: r,
				props: i,
				source: n
			};
		}
		case "\"": return {
			type: "double-quoted-scalar",
			offset: a,
			indent: r,
			source: s,
			end: c
		};
		case "'": return {
			type: "single-quoted-scalar",
			offset: a,
			indent: r,
			source: s,
			end: c
		};
		default: return {
			type: "scalar",
			offset: a,
			indent: r,
			source: s,
			end: c
		};
	}
}
function CF(e, t, n = {}) {
	let { afterKey: r = !1, implicitKey: i = !1, inFlow: a = !1, type: o } = n, s = "indent" in e ? e.indent : null;
	if (r && typeof s == "number" && (s += 2), !o) switch (e.type) {
		case "single-quoted-scalar":
			o = "QUOTE_SINGLE";
			break;
		case "double-quoted-scalar":
			o = "QUOTE_DOUBLE";
			break;
		case "block-scalar": {
			let t = e.props[0];
			if (t.type !== "block-scalar-header") throw Error("Invalid block scalar header");
			o = t.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
			break;
		}
		default: o = "PLAIN";
	}
	let c = mj({
		type: o,
		value: t
	}, {
		implicitKey: i || s === null,
		indent: s !== null && s > 0 ? " ".repeat(s) : "",
		inFlow: a,
		options: {
			blockQuote: !0,
			lineWidth: -1
		}
	});
	switch (c[0]) {
		case "|":
		case ">":
			wF(e, c);
			break;
		case "\"":
			EF(e, c, "double-quoted-scalar");
			break;
		case "'":
			EF(e, c, "single-quoted-scalar");
			break;
		default: EF(e, c, "scalar");
	}
}
function wF(e, t) {
	let n = t.indexOf("\n"), r = t.substring(0, n), i = t.substring(n + 1) + "\n";
	if (e.type === "block-scalar") {
		let t = e.props[0];
		if (t.type !== "block-scalar-header") throw Error("Invalid block scalar header");
		t.source = r, e.source = i;
	} else {
		let { offset: t } = e, n = "indent" in e ? e.indent : -1, a = [{
			type: "block-scalar-header",
			offset: t,
			indent: n,
			source: r
		}];
		TF(a, "end" in e ? e.end : void 0) || a.push({
			type: "newline",
			offset: -1,
			indent: n,
			source: "\n"
		});
		for (let t of Object.keys(e)) t !== "type" && t !== "offset" && delete e[t];
		Object.assign(e, {
			type: "block-scalar",
			indent: n,
			props: a,
			source: i
		});
	}
}
function TF(e, t) {
	if (t) for (let n of t) switch (n.type) {
		case "space":
		case "comment":
			e.push(n);
			break;
		case "newline": return e.push(n), !0;
	}
	return !1;
}
function EF(e, t, n) {
	switch (e.type) {
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			e.type = n, e.source = t;
			break;
		case "block-scalar": {
			let r = e.props.slice(1), i = t.length;
			e.props[0].type === "block-scalar-header" && (i -= e.props[0].source.length);
			for (let e of r) e.offset += i;
			delete e.props, Object.assign(e, {
				type: n,
				source: t,
				end: r
			});
			break;
		}
		case "block-map":
		case "block-seq": {
			let r = {
				type: "newline",
				offset: e.offset + t.length,
				indent: e.indent,
				source: "\n"
			};
			delete e.items, Object.assign(e, {
				type: n,
				source: t,
				end: [r]
			});
			break;
		}
		default: {
			let r = "indent" in e ? e.indent : -1, i = "end" in e && Array.isArray(e.end) ? e.end.filter((e) => e.type === "space" || e.type === "comment" || e.type === "newline") : [];
			for (let t of Object.keys(e)) t !== "type" && t !== "offset" && delete e[t];
			Object.assign(e, {
				type: n,
				indent: r,
				source: t,
				end: i
			});
		}
	}
}
// node_modules/yaml/browser/dist/parse/cst-stringify.js
var eI = (e) => "type" in e ? tI(e) : nI(e);
function tI(e) {
	switch (e.type) {
		case "block-scalar": {
			let t = "";
			for (let n of e.props) t += tI(n);
			return t + e.source;
		}
		case "block-map":
		case "block-seq": {
			let t = "";
			for (let n of e.items) t += nI(n);
			return t;
		}
		case "flow-collection": {
			let t = e.start.source;
			for (let n of e.items) t += nI(n);
			for (let n of e.end) t += n.source;
			return t;
		}
		case "document": {
			let t = nI(e);
			if (e.end) for (let n of e.end) t += n.source;
			return t;
		}
		default: {
			let t = e.source;
			if ("end" in e && e.end) for (let n of e.end) t += n.source;
			return t;
		}
	}
}
function nI({ start: e, key: t, sep: n, value: r }) {
	let i = "";
	for (let t of e) i += t.source;
	if (t && (i += tI(t)), n) for (let e of n) i += e.source;
	return r && (i += tI(r)), i;
}
// node_modules/yaml/browser/dist/parse/cst-visit.js
var rI = Symbol("break visit"), iI = Symbol("skip children"), aI = Symbol("remove item");
function oI(e, t) {
	"type" in e && e.type === "document" && (e = {
		start: e.start,
		value: e.value
	}), sI(Object.freeze([]), e, t);
}
oI.BREAK = rI, oI.SKIP = iI, oI.REMOVE = aI, oI.itemAtPath = (e, t) => {
	let n = e;
	for (let [e, r] of t) {
		let t = n?.[e];
		if (t && "items" in t) n = t.items[r];
		else return;
	}
	return n;
}, oI.parentCollection = (e, t) => {
	let n = oI.itemAtPath(e, t.slice(0, -1)), r = t[t.length - 1][0], i = n?.[r];
	if (i && "items" in i) return i;
	throw Error("Parent collection not found");
};
function sI(e, t, n) {
	let r = n(t, e);
	if (typeof r == "symbol") return r;
	for (let i of ["key", "value"]) {
		let a = t[i];
		if (a && "items" in a) {
			for (let t = 0; t < a.items.length; ++t) {
				let r = sI(Object.freeze(e.concat([[i, t]])), a.items[t], n);
				if (typeof r == "number") t = r - 1;
				else if (r === rI) return rI;
				else r === aI && (a.items.splice(t, 1), --t);
			}
			typeof r == "function" && i === "key" && (r = r(t, e));
		}
	}
	return typeof r == "function" ? r(t, e) : r;
}
// node_modules/yaml/browser/dist/parse/cst.js
var cI = /* @__PURE__ */ t({
	BOM: () => "﻿",
	DOCUMENT: () => "",
	FLOW_END: () => "",
	SCALAR: () => "",
	createScalarToken: () => SF,
	isCollection: () => lI,
	isScalar: () => uI,
	prettyToken: () => dI,
	resolveAsScalar: () => xF,
	setScalarValue: () => CF,
	stringify: () => eI,
	tokenType: () => fI,
	visit: () => oI
}), lI = (e) => !!e && "items" in e, uI = (e) => !!e && (e.type === "scalar" || e.type === "single-quoted-scalar" || e.type === "double-quoted-scalar" || e.type === "block-scalar");
/* istanbul ignore next */
function dI(e) {
	switch (e) {
		case "﻿": return "<BOM>";
		case "": return "<DOC>";
		case "": return "<FLOW_END>";
		case "": return "<SCALAR>";
		default: return JSON.stringify(e);
	}
}
function fI(e) {
	switch (e) {
		case "﻿": return "byte-order-mark";
		case "": return "doc-mode";
		case "": return "flow-error-end";
		case "": return "scalar";
		case "---": return "doc-start";
		case "...": return "doc-end";
		case "":
		case "\n":
		case "\r\n": return "newline";
		case "-": return "seq-item-ind";
		case "?": return "explicit-key-ind";
		case ":": return "map-value-ind";
		case "{": return "flow-map-start";
		case "}": return "flow-map-end";
		case "[": return "flow-seq-start";
		case "]": return "flow-seq-end";
		case ",": return "comma";
	}
	switch (e[0]) {
		case " ":
		case "	": return "space";
		case "#": return "comment";
		case "%": return "directive-line";
		case "*": return "alias";
		case "&": return "anchor";
		case "!": return "tag";
		case "'": return "single-quoted-scalar";
		case "\"": return "double-quoted-scalar";
		case "|":
		case ">": return "block-scalar-header";
	}
	return null;
}
// node_modules/yaml/browser/dist/parse/lexer.js
function pI(e) {
	switch (e) {
		case void 0:
		case " ":
		case "\n":
		case "\r":
		case "	": return !0;
		default: return !1;
	}
}
var mI = /* @__PURE__ */ new Set("0123456789ABCDEFabcdef"), hI = /* @__PURE__ */ new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), gI = /* @__PURE__ */ new Set(",[]{}"), _I = /* @__PURE__ */ new Set(" ,[]{}\n\r	"), vI = (e) => !e || _I.has(e), yI = class {
	constructor() {
		this.atEnd = !1, this.blockScalarIndent = -1, this.blockScalarKeep = !1, this.buffer = "", this.flowKey = !1, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
	}
	*lex(e, t = !1) {
		if (e) {
			if (typeof e != "string") throw TypeError("source is not a string");
			this.buffer = this.buffer ? this.buffer + e : e, this.lineEndPos = null;
		}
		this.atEnd = !t;
		let n = this.next ?? "stream";
		for (; n && (t || this.hasChars(1));) n = yield* this.parseNext(n);
	}
	atLineEnd() {
		let e = this.pos, t = this.buffer[e];
		for (; t === " " || t === "	";) t = this.buffer[++e];
		return !t || t === "#" || t === "\n" || t === "\r" && this.buffer[e + 1] === "\n";
	}
	charAt(e) {
		return this.buffer[this.pos + e];
	}
	continueScalar(e) {
		let t = this.buffer[e];
		if (this.indentNext > 0) {
			let n = 0;
			for (; t === " ";) t = this.buffer[++n + e];
			if (t === "\r") {
				let t = this.buffer[n + e + 1];
				if (t === "\n" || !t && !this.atEnd) return e + n + 1;
			}
			return t === "\n" || n >= this.indentNext || !t && !this.atEnd ? e + n : -1;
		}
		if (t === "-" || t === ".") {
			let t = this.buffer.substr(e, 3);
			if ((t === "---" || t === "...") && pI(this.buffer[e + 3])) return -1;
		}
		return e;
	}
	getLine() {
		let e = this.lineEndPos;
		return (typeof e != "number" || e !== -1 && e < this.pos) && (e = this.buffer.indexOf("\n", this.pos), this.lineEndPos = e), e === -1 ? this.atEnd ? this.buffer.substring(this.pos) : null : (this.buffer[e - 1] === "\r" && --e, this.buffer.substring(this.pos, e));
	}
	hasChars(e) {
		return this.pos + e <= this.buffer.length;
	}
	setNext(e) {
		return this.buffer = this.buffer.substring(this.pos), this.pos = 0, this.lineEndPos = null, this.next = e, null;
	}
	peek(e) {
		return this.buffer.substr(this.pos, e);
	}
	*parseNext(e) {
		switch (e) {
			case "stream": return yield* this.parseStream();
			case "line-start": return yield* this.parseLineStart();
			case "block-start": return yield* this.parseBlockStart();
			case "doc": return yield* this.parseDocument();
			case "flow": return yield* this.parseFlowCollection();
			case "quoted-scalar": return yield* this.parseQuotedScalar();
			case "block-scalar": return yield* this.parseBlockScalar();
			case "plain-scalar": return yield* this.parsePlainScalar();
		}
	}
	*parseStream() {
		let e = this.getLine();
		if (e === null) return this.setNext("stream");
		if (e[0] === "﻿" && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
			let t = e.length, n = e.indexOf("#");
			for (; n !== -1;) {
				let r = e[n - 1];
				if (r === " " || r === "	") {
					t = n - 1;
					break;
				}
				n = e.indexOf("#", n + 1);
			}
			for (;;) {
				let n = e[t - 1];
				if (n === " " || n === "	") --t;
				else break;
			}
			let r = (yield* this.pushCount(t)) + (yield* this.pushSpaces(!0));
			return yield* this.pushCount(e.length - r), this.pushNewline(), "stream";
		}
		if (this.atLineEnd()) {
			let t = yield* this.pushSpaces(!0);
			return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
		}
		return yield "", yield* this.parseLineStart();
	}
	*parseLineStart() {
		let e = this.charAt(0);
		if (!e && !this.atEnd) return this.setNext("line-start");
		if (e === "-" || e === ".") {
			if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
			let e = this.peek(3);
			if ((e === "---" || e === "...") && pI(this.charAt(3))) return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, e === "---" ? "doc" : "stream";
		}
		return this.indentValue = yield* this.pushSpaces(!1), this.indentNext > this.indentValue && !pI(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
	}
	*parseBlockStart() {
		let [e, t] = this.peek(2);
		if (!t && !this.atEnd) return this.setNext("block-start");
		if ((e === "-" || e === "?" || e === ":") && pI(t)) {
			let e = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
			return this.indentNext = this.indentValue + 1, this.indentValue += e, "block-start";
		}
		return "doc";
	}
	*parseDocument() {
		yield* this.pushSpaces(!0);
		let e = this.getLine();
		if (e === null) return this.setNext("doc");
		let t = yield* this.pushIndicators();
		switch (e[t]) {
			case "#": yield* this.pushCount(e.length - t);
			case void 0: return yield* this.pushNewline(), yield* this.parseLineStart();
			case "{":
			case "[": return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel = 1, "flow";
			case "}":
			case "]": return yield* this.pushCount(1), "doc";
			case "*": return yield* this.pushUntil(vI), "doc";
			case "\"":
			case "'": return yield* this.parseQuotedScalar();
			case "|":
			case ">": return t += yield* this.parseBlockScalarHeader(), t += yield* this.pushSpaces(!0), yield* this.pushCount(e.length - t), yield* this.pushNewline(), yield* this.parseBlockScalar();
			default: return yield* this.parsePlainScalar();
		}
	}
	*parseFlowCollection() {
		let e, t, n = -1;
		do
			(e = yield* this.pushNewline()) > 0 ? (t = yield* this.pushSpaces(!1), this.indentValue = n = t) : t = 0, t += yield* this.pushSpaces(!0);
		while (e + t > 0);
		let r = this.getLine();
		if (r === null) return this.setNext("flow");
		if ((n !== -1 && n < this.indentNext && r[0] !== "#" || n === 0 && (r.startsWith("---") || r.startsWith("...")) && pI(r[3])) && (n !== this.indentNext - 1 || this.flowLevel !== 1 || r[0] !== "]" && r[0] !== "}")) return this.flowLevel = 0, yield "", yield* this.parseLineStart();
		let i = 0;
		for (; r[i] === ",";) i += yield* this.pushCount(1), i += yield* this.pushSpaces(!0), this.flowKey = !1;
		switch (i += yield* this.pushIndicators(), r[i]) {
			case void 0: return "flow";
			case "#": return yield* this.pushCount(r.length - i), "flow";
			case "{":
			case "[": return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel += 1, "flow";
			case "}":
			case "]": return yield* this.pushCount(1), this.flowKey = !0, --this.flowLevel, this.flowLevel ? "flow" : "doc";
			case "*": return yield* this.pushUntil(vI), "flow";
			case "\"":
			case "'": return this.flowKey = !0, yield* this.parseQuotedScalar();
			case ":": {
				let e = this.charAt(1);
				if (this.flowKey || pI(e) || e === ",") return this.flowKey = !1, yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow";
			}
			default: return this.flowKey = !1, yield* this.parsePlainScalar();
		}
	}
	*parseQuotedScalar() {
		let e = this.charAt(0), t = this.buffer.indexOf(e, this.pos + 1);
		if (e === "'") for (; t !== -1 && this.buffer[t + 1] === "'";) t = this.buffer.indexOf("'", t + 2);
		else for (; t !== -1;) {
			let e = 0;
			for (; this.buffer[t - 1 - e] === "\\";) e += 1;
			if (e % 2 == 0) break;
			t = this.buffer.indexOf("\"", t + 1);
		}
		let n = this.buffer.substring(0, t), r = n.indexOf("\n", this.pos);
		if (r !== -1) {
			for (; r !== -1;) {
				let e = this.continueScalar(r + 1);
				if (e === -1) break;
				r = n.indexOf("\n", e);
			}
			r !== -1 && (t = r - (n[r - 1] === "\r" ? 2 : 1));
		}
		if (t === -1) {
			if (!this.atEnd) return this.setNext("quoted-scalar");
			t = this.buffer.length;
		}
		return yield* this.pushToIndex(t + 1, !1), this.flowLevel ? "flow" : "doc";
	}
	*parseBlockScalarHeader() {
		this.blockScalarIndent = -1, this.blockScalarKeep = !1;
		let e = this.pos;
		for (;;) {
			let t = this.buffer[++e];
			if (t === "+") this.blockScalarKeep = !0;
			else if (t > "0" && t <= "9") this.blockScalarIndent = Number(t) - 1;
			else if (t !== "-") break;
		}
		return yield* this.pushUntil((e) => pI(e) || e === "#");
	}
	*parseBlockScalar() {
		let e = this.pos - 1, t = 0, n;
		e: for (let r = this.pos; n = this.buffer[r]; ++r) switch (n) {
			case " ":
				t += 1;
				break;
			case "\n":
				e = r, t = 0;
				break;
			case "\r": {
				let e = this.buffer[r + 1];
				if (!e && !this.atEnd) return this.setNext("block-scalar");
				if (e === "\n") break;
			}
			default: break e;
		}
		if (!n && !this.atEnd) return this.setNext("block-scalar");
		if (t >= this.indentNext) {
			this.indentNext = this.blockScalarIndent === -1 ? t : this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
			do {
				let t = this.continueScalar(e + 1);
				if (t === -1) break;
				e = this.buffer.indexOf("\n", t);
			} while (e !== -1);
			if (e === -1) {
				if (!this.atEnd) return this.setNext("block-scalar");
				e = this.buffer.length;
			}
		}
		let r = e + 1;
		for (n = this.buffer[r]; n === " ";) n = this.buffer[++r];
		if (n === "	") {
			for (; n === "	" || n === " " || n === "\r" || n === "\n";) n = this.buffer[++r];
			e = r - 1;
		} else if (!this.blockScalarKeep) do {
			let n = e - 1, r = this.buffer[n];
			r === "\r" && (r = this.buffer[--n]);
			let i = n;
			for (; r === " ";) r = this.buffer[--n];
			if (r === "\n" && n >= this.pos && n + 1 + t > i) e = n;
			else break;
		} while (1);
		return yield "", yield* this.pushToIndex(e + 1, !0), yield* this.parseLineStart();
	}
	*parsePlainScalar() {
		let e = this.flowLevel > 0, t = this.pos - 1, n = this.pos - 1, r;
		for (; r = this.buffer[++n];) if (r === ":") {
			let r = this.buffer[n + 1];
			if (pI(r) || e && gI.has(r)) break;
			t = n;
		} else if (pI(r)) {
			let i = this.buffer[n + 1];
			if (r === "\r" && (i === "\n" ? (n += 1, r = "\n", i = this.buffer[n + 1]) : t = n), i === "#" || e && gI.has(i)) break;
			if (r === "\n") {
				let e = this.continueScalar(n + 1);
				if (e === -1) break;
				n = Math.max(n, e - 2);
			}
		} else {
			if (e && gI.has(r)) break;
			t = n;
		}
		return !r && !this.atEnd ? this.setNext("plain-scalar") : (yield "", yield* this.pushToIndex(t + 1, !0), e ? "flow" : "doc");
	}
	*pushCount(e) {
		return e > 0 ? (yield this.buffer.substr(this.pos, e), this.pos += e, e) : 0;
	}
	*pushToIndex(e, t) {
		let n = this.buffer.slice(this.pos, e);
		return n ? (yield n, this.pos += n.length, n.length) : (t && (yield ""), 0);
	}
	*pushIndicators() {
		let e = 0;
		for (;;) {
			switch (this.charAt(0)) {
				case "!":
					e += yield* this.pushTag(), e += yield* this.pushSpaces(!0);
					continue;
				case "&":
					e += yield* this.pushUntil(vI), e += yield* this.pushSpaces(!0);
					continue;
				case "-":
				case "?":
				case ":": {
					let t = this.flowLevel > 0, n = this.charAt(1);
					if (pI(n) || t && gI.has(n)) {
						t ? this.flowKey &&= !1 : this.indentNext = this.indentValue + 1, e += yield* this.pushCount(1), e += yield* this.pushSpaces(!0);
						continue;
					}
				}
			}
			break;
		}
		return e;
	}
	*pushTag() {
		if (this.charAt(1) === "<") {
			let e = this.pos + 2, t = this.buffer[e];
			for (; !pI(t) && t !== ">";) t = this.buffer[++e];
			return yield* this.pushToIndex(t === ">" ? e + 1 : e, !1);
		}
		{
			let e = this.pos + 1, t = this.buffer[e];
			for (; t;) if (hI.has(t)) t = this.buffer[++e];
			else if (t === "%" && mI.has(this.buffer[e + 1]) && mI.has(this.buffer[e + 2])) t = this.buffer[e += 3];
			else break;
			return yield* this.pushToIndex(e, !1);
		}
	}
	*pushNewline() {
		let e = this.buffer[this.pos];
		return e === "\n" ? yield* this.pushCount(1) : e === "\r" && this.charAt(1) === "\n" ? yield* this.pushCount(2) : 0;
	}
	*pushSpaces(e) {
		let t = this.pos - 1, n;
		do
			n = this.buffer[++t];
		while (n === " " || e && n === "	");
		let r = t - this.pos;
		return r > 0 && (yield this.buffer.substr(this.pos, r), this.pos = t), r;
	}
	*pushUntil(e) {
		let t = this.pos, n = this.buffer[t];
		for (; !e(n);) n = this.buffer[++t];
		return yield* this.pushToIndex(t, !1);
	}
}, 
// node_modules/yaml/browser/dist/parse/line-counter.js
bI = class {
	constructor() {
		this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
			let t = 0, n = this.lineStarts.length;
			for (; t < n;) {
				let r = t + n >> 1;
				this.lineStarts[r] < e ? t = r + 1 : n = r;
			}
			if (this.lineStarts[t] === e) return {
				line: t + 1,
				col: 1
			};
			if (t === 0) return {
				line: 0,
				col: e
			};
			let r = this.lineStarts[t - 1];
			return {
				line: t,
				col: e - r + 1
			};
		};
	}
};
// node_modules/yaml/browser/dist/parse/parser.js
function xI(e, t) {
	for (let n = 0; n < e.length; ++n) if (e[n].type === t) return !0;
	return !1;
}
function SI(e) {
	for (let t = 0; t < e.length; ++t) switch (e[t].type) {
		case "space":
		case "comment":
		case "newline": break;
		default: return t;
	}
	return -1;
}
function CI(e) {
	switch (e?.type) {
		case "alias":
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "flow-collection": return !0;
		default: return !1;
	}
}
function wI(e) {
	switch (e.type) {
		case "document": return e.start;
		case "block-map": {
			let t = e.items[e.items.length - 1];
			return t.sep ?? t.start;
		}
		case "block-seq": return e.items[e.items.length - 1].start;
		/* istanbul ignore next should not happen */
		default: return [];
	}
}
function TI(e) {
	if (e.length === 0) return [];
	let t = e.length;
	e: for (; --t >= 0;) switch (e[t].type) {
		case "doc-start":
		case "explicit-key-ind":
		case "map-value-ind":
		case "seq-item-ind":
		case "newline": break e;
	}
	for (; e[++t]?.type === "space";);
	return e.splice(t, e.length);
}
function EI(e, t) {
	if (t.length < 1e5) Array.prototype.push.apply(e, t);
	else for (let n = 0; n < t.length; ++n) e.push(t[n]);
}
function eL(e) {
	if (e.start.type === "flow-seq-start") for (let t of e.items) t.sep && !t.value && !xI(t.start, "explicit-key-ind") && !xI(t.sep, "map-value-ind") && (t.key && (t.value = t.key), delete t.key, CI(t.value) ? t.value.end ? EI(t.value.end, t.sep) : t.value.end = t.sep : EI(t.start, t.sep), delete t.sep);
}
var tL = class {
	constructor(e) {
		this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new yI(), this.onNewLine = e;
	}
	*parse(e, t = !1) {
		this.onNewLine && this.offset === 0 && this.onNewLine(0);
		for (let n of this.lexer.lex(e, t)) yield* this.next(n);
		t || (yield* this.end());
	}
	*next(e) {
		if (this.source = e, this.atScalar) {
			this.atScalar = !1, yield* this.step(), this.offset += e.length;
			return;
		}
		let t = fI(e);
		if (!t) {
			let t = `Not a YAML token: ${e}`;
			yield* this.pop({
				type: "error",
				offset: this.offset,
				message: t,
				source: e
			}), this.offset += e.length;
		} else if (t === "scalar") this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";
		else {
			switch (this.type = t, yield* this.step(), t) {
				case "newline":
					this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + e.length);
					break;
				case "space":
					this.atNewLine && e[0] === " " && (this.indent += e.length);
					break;
				case "explicit-key-ind":
				case "map-value-ind":
				case "seq-item-ind":
					this.atNewLine && (this.indent += e.length);
					break;
				case "doc-mode":
				case "flow-error-end": return;
				default: this.atNewLine = !1;
			}
			this.offset += e.length;
		}
	}
	*end() {
		for (; this.stack.length > 0;) yield* this.pop();
	}
	get sourceToken() {
		return {
			type: this.type,
			offset: this.offset,
			indent: this.indent,
			source: this.source
		};
	}
	*step() {
		let e = this.peek(1);
		if (this.type === "doc-end" && e?.type !== "doc-end") {
			for (; this.stack.length > 0;) yield* this.pop();
			this.stack.push({
				type: "doc-end",
				offset: this.offset,
				source: this.source
			});
		} else {
			if (!e) return yield* this.stream();
			switch (e.type) {
				case "document": return yield* this.document(e);
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": return yield* this.scalar(e);
				case "block-scalar": return yield* this.blockScalar(e);
				case "block-map": return yield* this.blockMap(e);
				case "block-seq": return yield* this.blockSequence(e);
				case "flow-collection": return yield* this.flowCollection(e);
				case "doc-end": return yield* this.documentEnd(e);
			}
			/* istanbul ignore next should not happen */
			yield* this.pop();
		}
	}
	peek(e) {
		return this.stack[this.stack.length - e];
	}
	*pop(e) {
		let t = e ?? this.stack.pop();
		/* istanbul ignore if should not happen */
		if (!t) yield {
			type: "error",
			offset: this.offset,
			source: "",
			message: "Tried to pop an empty stack"
		};
		else if (this.stack.length === 0) yield t;
		else {
			let e = this.peek(1);
			switch (t.type === "block-scalar" ? t.indent = "indent" in e ? e.indent : 0 : t.type === "flow-collection" && e.type === "document" && (t.indent = 0), t.type === "flow-collection" && eL(t), e.type) {
				case "document":
					e.value = t;
					break;
				case "block-scalar":
					e.props.push(t);
					break;
				case "block-map": {
					let n = e.items[e.items.length - 1];
					if (n.value) {
						e.items.push({
							start: [],
							key: t,
							sep: []
						}), this.onKeyLine = !0;
						return;
					}
					if (n.sep) n.value = t;
					else {
						Object.assign(n, {
							key: t,
							sep: []
						}), this.onKeyLine = !n.explicitKey;
						return;
					}
					break;
				}
				case "block-seq": {
					let n = e.items[e.items.length - 1];
					n.value ? e.items.push({
						start: [],
						value: t
					}) : n.value = t;
					break;
				}
				case "flow-collection": {
					let n = e.items[e.items.length - 1];
					!n || n.value ? e.items.push({
						start: [],
						key: t,
						sep: []
					}) : n.sep ? n.value = t : Object.assign(n, {
						key: t,
						sep: []
					});
					return;
				}
				/* istanbul ignore next should not happen */
				default: yield* this.pop(), yield* this.pop(t);
			}
			if ((e.type === "document" || e.type === "block-map" || e.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
				let n = t.items[t.items.length - 1];
				n && !n.sep && !n.value && n.start.length > 0 && SI(n.start) === -1 && (t.indent === 0 || n.start.every((e) => e.type !== "comment" || e.indent < t.indent)) && (e.type === "document" ? e.end = n.start : e.items.push({ start: n.start }), t.items.splice(-1, 1));
			}
		}
	}
	*stream() {
		switch (this.type) {
			case "directive-line":
				yield {
					type: "directive",
					offset: this.offset,
					source: this.source
				};
				return;
			case "byte-order-mark":
			case "space":
			case "comment":
			case "newline":
				yield this.sourceToken;
				return;
			case "doc-mode":
			case "doc-start": {
				let e = {
					type: "document",
					offset: this.offset,
					start: []
				};
				this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e);
				return;
			}
		}
		yield {
			type: "error",
			offset: this.offset,
			message: `Unexpected ${this.type} token in YAML stream`,
			source: this.source
		};
	}
	*document(e) {
		if (e.value) return yield* this.lineEnd(e);
		switch (this.type) {
			case "doc-start":
				SI(e.start) === -1 ? e.start.push(this.sourceToken) : (yield* this.pop(), yield* this.step());
				return;
			case "anchor":
			case "tag":
			case "space":
			case "comment":
			case "newline":
				e.start.push(this.sourceToken);
				return;
		}
		let t = this.startBlockValue(e);
		t ? this.stack.push(t) : yield {
			type: "error",
			offset: this.offset,
			message: `Unexpected ${this.type} token in YAML document`,
			source: this.source
		};
	}
	*scalar(e) {
		if (this.type === "map-value-ind") {
			let t = TI(wI(this.peek(2))), n;
			e.end ? (n = e.end, n.push(this.sourceToken), delete e.end) : n = [this.sourceToken];
			let r = {
				type: "block-map",
				offset: e.offset,
				indent: e.indent,
				items: [{
					start: t,
					key: e,
					sep: n
				}]
			};
			this.onKeyLine = !0, this.stack[this.stack.length - 1] = r;
		} else yield* this.lineEnd(e);
	}
	*blockScalar(e) {
		switch (this.type) {
			case "space":
			case "comment":
			case "newline":
				e.props.push(this.sourceToken);
				return;
			case "scalar":
				if (e.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
					let e = this.source.indexOf("\n") + 1;
					for (; e !== 0;) this.onNewLine(this.offset + e), e = this.source.indexOf("\n", e) + 1;
				}
				yield* this.pop();
				break;
			/* istanbul ignore next should not happen */
			default: yield* this.pop(), yield* this.step();
		}
	}
	*blockMap(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (this.onKeyLine = !1, t.value) {
					let n = "end" in t.value ? t.value.end : void 0;
					(Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
				} else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else if (t.sep) t.sep.push(this.sourceToken);
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let n = e.items[e.items.length - 2]?.value?.end;
						if (Array.isArray(n)) {
							EI(n, t.start), n.push(this.sourceToken), e.items.pop();
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
		}
		if (this.indent >= e.indent) {
			let n = !this.onKeyLine && this.indent === e.indent, r = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind", i = [];
			if (r && t.sep && !t.value) {
				let n = [];
				for (let r = 0; r < t.sep.length; ++r) {
					let i = t.sep[r];
					switch (i.type) {
						case "newline":
							n.push(r);
							break;
						case "space": break;
						case "comment":
							i.indent > e.indent && (n.length = 0);
							break;
						default: n.length = 0;
					}
				}
				n.length >= 2 && (i = t.sep.splice(n[1]));
			}
			switch (this.type) {
				case "anchor":
				case "tag":
					r || t.value ? (i.push(this.sourceToken), e.items.push({ start: i }), this.onKeyLine = !0) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
					return;
				case "explicit-key-ind":
					!t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = !0) : r || t.value ? (i.push(this.sourceToken), e.items.push({
						start: i,
						explicitKey: !0
					})) : this.stack.push({
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{
							start: [this.sourceToken],
							explicitKey: !0
						}]
					}), this.onKeyLine = !0;
					return;
				case "map-value-ind":
					if (t.explicitKey) {
						if (!t.sep) {
							if (xI(t.start, "newline")) Object.assign(t, {
								key: null,
								sep: [this.sourceToken]
							});
							else {
								let e = TI(t.start);
								this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{
										start: e,
										key: null,
										sep: [this.sourceToken]
									}]
								});
							}
						} else if (t.value) e.items.push({
							start: [],
							key: null,
							sep: [this.sourceToken]
						});
						else if (xI(t.sep, "map-value-ind")) this.stack.push({
							type: "block-map",
							offset: this.offset,
							indent: this.indent,
							items: [{
								start: i,
								key: null,
								sep: [this.sourceToken]
							}]
						});
						else if (CI(t.key) && !xI(t.sep, "newline")) {
							let e = TI(t.start), n = t.key, r = t.sep;
							r.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{
									start: e,
									key: n,
									sep: r
								}]
							});
						} else i.length > 0 ? t.sep = t.sep.concat(i, this.sourceToken) : t.sep.push(this.sourceToken);
					} else t.sep ? t.value || r ? e.items.push({
						start: i,
						key: null,
						sep: [this.sourceToken]
					}) : xI(t.sep, "map-value-ind") ? this.stack.push({
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{
							start: [],
							key: null,
							sep: [this.sourceToken]
						}]
					}) : t.sep.push(this.sourceToken) : Object.assign(t, {
						key: null,
						sep: [this.sourceToken]
					});
					this.onKeyLine = !0;
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let n = this.flowScalar(this.type);
					r || t.value ? (e.items.push({
						start: i,
						key: n,
						sep: []
					}), this.onKeyLine = !0) : t.sep ? this.stack.push(n) : (Object.assign(t, {
						key: n,
						sep: []
					}), this.onKeyLine = !0);
					return;
				}
				default: {
					let r = this.startBlockValue(e);
					if (r) {
						if (r.type === "block-seq") {
							if (!t.explicitKey && t.sep && !xI(t.sep, "newline")) {
								yield* this.pop({
									type: "error",
									offset: this.offset,
									message: "Unexpected block-seq-ind on same line with key",
									source: this.source
								});
								return;
							}
						} else n && e.items.push({ start: i });
						this.stack.push(r);
						return;
					}
				}
			}
		}
		yield* this.pop(), yield* this.step();
	}
	*blockSequence(e) {
		let t = e.items[e.items.length - 1];
		switch (this.type) {
			case "newline":
				if (t.value) {
					let n = "end" in t.value ? t.value.end : void 0;
					(Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
				} else t.start.push(this.sourceToken);
				return;
			case "space":
			case "comment":
				if (t.value) e.items.push({ start: [this.sourceToken] });
				else {
					if (this.atIndentedComment(t.start, e.indent)) {
						let n = e.items[e.items.length - 2]?.value?.end;
						if (Array.isArray(n)) {
							EI(n, t.start), n.push(this.sourceToken), e.items.pop();
							return;
						}
					}
					t.start.push(this.sourceToken);
				}
				return;
			case "anchor":
			case "tag":
				if (t.value || this.indent <= e.indent) break;
				t.start.push(this.sourceToken);
				return;
			case "seq-item-ind":
				if (this.indent !== e.indent) break;
				t.value || xI(t.start, "seq-item-ind") ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
				return;
		}
		if (this.indent > e.indent) {
			let t = this.startBlockValue(e);
			if (t) {
				this.stack.push(t);
				return;
			}
		}
		yield* this.pop(), yield* this.step();
	}
	*flowCollection(e) {
		let t = e.items[e.items.length - 1];
		if (this.type === "flow-error-end") {
			let e;
			do
				yield* this.pop(), e = this.peek(1);
			while (e?.type === "flow-collection");
		} else if (e.end.length === 0) {
			switch (this.type) {
				case "comma":
				case "explicit-key-ind":
					!t || t.sep ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
					return;
				case "map-value-ind":
					!t || t.value ? e.items.push({
						start: [],
						key: null,
						sep: [this.sourceToken]
					}) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, {
						key: null,
						sep: [this.sourceToken]
					});
					return;
				case "space":
				case "comment":
				case "newline":
				case "anchor":
				case "tag":
					!t || t.value ? e.items.push({ start: [this.sourceToken] }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
					return;
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": {
					let n = this.flowScalar(this.type);
					!t || t.value ? e.items.push({
						start: [],
						key: n,
						sep: []
					}) : t.sep ? this.stack.push(n) : Object.assign(t, {
						key: n,
						sep: []
					});
					return;
				}
				case "flow-map-end":
				case "flow-seq-end":
					e.end.push(this.sourceToken);
					return;
			}
			let n = this.startBlockValue(e);
			/* istanbul ignore else should not happen */
			n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
		} else {
			let t = this.peek(2);
			if (t.type === "block-map" && (this.type === "map-value-ind" && t.indent === e.indent || this.type === "newline" && !t.items[t.items.length - 1].sep)) yield* this.pop(), yield* this.step();
			else if (this.type === "map-value-ind" && t.type !== "flow-collection") {
				let n = TI(wI(t));
				eL(e);
				let r = e.end.splice(1, e.end.length);
				r.push(this.sourceToken);
				let i = {
					type: "block-map",
					offset: e.offset,
					indent: e.indent,
					items: [{
						start: n,
						key: e,
						sep: r
					}]
				};
				this.onKeyLine = !0, this.stack[this.stack.length - 1] = i;
			} else yield* this.lineEnd(e);
		}
	}
	flowScalar(e) {
		if (this.onNewLine) {
			let e = this.source.indexOf("\n") + 1;
			for (; e !== 0;) this.onNewLine(this.offset + e), e = this.source.indexOf("\n", e) + 1;
		}
		return {
			type: e,
			offset: this.offset,
			indent: this.indent,
			source: this.source
		};
	}
	startBlockValue(e) {
		switch (this.type) {
			case "alias":
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar": return this.flowScalar(this.type);
			case "block-scalar-header": return {
				type: "block-scalar",
				offset: this.offset,
				indent: this.indent,
				props: [this.sourceToken],
				source: ""
			};
			case "flow-map-start":
			case "flow-seq-start": return {
				type: "flow-collection",
				offset: this.offset,
				indent: this.indent,
				start: this.sourceToken,
				items: [],
				end: []
			};
			case "seq-item-ind": return {
				type: "block-seq",
				offset: this.offset,
				indent: this.indent,
				items: [{ start: [this.sourceToken] }]
			};
			case "explicit-key-ind": {
				this.onKeyLine = !0;
				let t = TI(wI(e));
				return t.push(this.sourceToken), {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{
						start: t,
						explicitKey: !0
					}]
				};
			}
			case "map-value-ind": {
				this.onKeyLine = !0;
				let t = TI(wI(e));
				return {
					type: "block-map",
					offset: this.offset,
					indent: this.indent,
					items: [{
						start: t,
						key: null,
						sep: [this.sourceToken]
					}]
				};
			}
		}
		return null;
	}
	atIndentedComment(e, t) {
		return this.type !== "comment" || this.indent <= t ? !1 : e.every((e) => e.type === "newline" || e.type === "space");
	}
	*documentEnd(e) {
		this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
	}
	*lineEnd(e) {
		switch (this.type) {
			case "comma":
			case "doc-start":
			case "doc-end":
			case "flow-seq-end":
			case "flow-map-end":
			case "map-value-ind":
				yield* this.pop(), yield* this.step();
				break;
			case "newline": this.onKeyLine = !1;
			default: e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
		}
	}
};
// node_modules/yaml/browser/dist/public-api.js
function nL(e) {
	let t = e.prettyErrors !== !1;
	return {
		lineCounter: e.lineCounter || t && new bI() || null,
		prettyErrors: t
	};
}
function rL(e, t = {}) {
	let { lineCounter: n, prettyErrors: r } = nL(t), i = new tL(n?.addNewLine), a = new bF(t), o = Array.from(a.compose(i.parse(e)));
	if (r && n) for (let t of o) t.errors.forEach(mP(e, n)), t.warnings.forEach(mP(e, n));
	return o.length > 0 ? o : Object.assign([], { empty: !0 }, a.streamInfo());
}
function iL(e, t = {}) {
	let { lineCounter: n, prettyErrors: r } = nL(t), i = new tL(n?.addNewLine), a = new bF(t), o = null;
	for (let t of a.compose(i.parse(e), !0, e.length)) if (!o) o = t;
	else if (o.options.logLevel !== "silent") {
		o.errors.push(new fP(t.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
		break;
	}
	return r && n && (o.errors.forEach(mP(e, n)), o.warnings.forEach(mP(e, n))), o;
}
function aL(e, t, n) {
	let r;
	typeof t == "function" ? r = t : n === void 0 && t && typeof t == "object" && (n = t);
	let i = iL(e, n);
	if (!i) return null;
	if (i.warnings.forEach((e) => yj(i.options.logLevel, e)), i.errors.length > 0) {
		if (i.options.logLevel !== "silent") throw i.errors[0];
		i.errors = [];
	}
	return i.toJS(Object.assign({ reviver: r }, n));
}
function oL(e, t, n) {
	let r = null;
	if (typeof t == "function" || Array.isArray(t) ? r = t : n === void 0 && t && (n = t), typeof n == "string" && (n = n.length), typeof n == "number") {
		let e = Math.round(n);
		n = e < 1 ? void 0 : e > 8 ? { indent: 8 } : { indent: e };
	}
	if (e === void 0) {
		let { keepUndefined: e } = n ?? t ?? {};
		if (!e) return;
	}
	return vk(e) && !r ? e.toString(n) : new lP(e, r, n).toString(n);
}
// node_modules/yaml/browser/index.js
var sL = /* @__PURE__ */ t({
	Alias: () => _A,
	CST: () => cI,
	Composer: () => bF,
	Document: () => lP,
	Lexer: () => yI,
	LineCounter: () => bI,
	Pair: () => tM,
	Parser: () => tL,
	Scalar: () => Y,
	Schema: () => cP,
	YAMLError: () => dP,
	YAMLMap: () => sM,
	YAMLParseError: () => fP,
	YAMLSeq: () => lM,
	YAMLWarning: () => pP,
	isAlias: () => _k,
	isCollection: () => Sk,
	isDocument: () => vk,
	isMap: () => yk,
	isNode: () => Ck,
	isPair: () => bk,
	isScalar: () => J,
	isSeq: () => xk,
	parse: () => aL,
	parseAllDocuments: () => rL,
	parseDocument: () => iL,
	stringify: () => oL,
	visit: () => tA,
	visitAsync: () => rA
});
// node_modules/codemirror-json-schema/dist/parsers/yaml-parser.js
function cL(e) {
	let t = null;
	try {
		t = sL.parse(e.doc.toString());
	} catch {}
	let n = o7(e, G.YAML);
	return {
		data: t,
		pointers: n
	};
}
// node_modules/codemirror-json-schema/dist/parsers/index.js
var lL = (e) => {
	switch (e) {
		case G.JSON: return sk;
		case G.JSON5: return lk;
		case G.YAML: return cL;
	}
};
// node_modules/codemirror-json-schema/dist/utils/recordUtil.js
function uL(e) {
	return Object.entries(e);
}
function dL(e, t) {
	if (typeof e == "string" || typeof e != "object" || !e) return e;
	if (Array.isArray(e)) return e.map((e) => dL(e, t));
	if (e instanceof Map) {
		let n = /* @__PURE__ */ new Map();
		for (let [r, i] of e) {
			let e = r, a = dL(i, t);
			n.set(e, a);
		}
		return n;
	}
	if (e instanceof Set) {
		let n = /* @__PURE__ */ new Set();
		for (let r of e) {
			let e = dL(r, t);
			n.add(e);
		}
		return n;
	}
	let n = {};
	function r(e, r, i, a) {
		i === e && a === r ? n[i] = dL(r, t) : n[i] = a;
	}
	for (let [n, i] of uL(e)) {
		let e = t(n, i);
		if (e.length === 2 && typeof e[0] == "string") r(n, i, e[0], e[1]);
		else for (let [t, a] of e) r(n, i, t, a);
	}
	return n;
}
// node_modules/codemirror-json-schema/dist/features/completion.js
var fL = function(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}, pL = class {
	constructor() {
		this.completions = /* @__PURE__ */ new Map(), this.reservedKeys = /* @__PURE__ */ new Set();
	}
	reserve(e) {
		this.reservedKeys.add(e);
	}
	add(e) {
		this.reservedKeys.has(e.label) || this.completions.set(e.label, e);
	}
};
function mL(e) {
	return !(!e || a9(e) || e.name === "UnknownPropertyError" || e.type === "undefined");
}
var hL = class {
	constructor(e) {
		this.opts = e, this.originalSchema = null, this.schema = null, this.laxSchema = null, this.mode = G.JSON, this.mode = e.mode ?? G.JSON, this.parser = this.opts?.jsonParser ?? lL(this.mode);
	}
	doComplete(e) {
		let t = S7(e.state);
		if (this.originalSchema !== t && (this.schema = yL(t, t) ?? t, this.laxSchema = function(e) {
			return dL(e, (e, t) => e === "additionalProperties" && t === !1 || e === "required" && Array.isArray(t) || e === "unevaluatedProperties" && t === !1 || e === "unevaluatedItems" && t === !1 ? [] : [e, t]);
		}(this.schema)), !this.schema || !this.laxSchema) return [];
		T5.log("xxx", "trying with original schema");
		let n = this.doCompleteForSchema(e, this.schema);
		return n.options.length === 0 ? (T5.log("xxx", "no completions with original schema, trying with lax schema"), this.doCompleteForSchema(e, this.laxSchema)) : n;
	}
	doCompleteForSchema(e, t) {
		let n = {
			from: e.pos,
			to: e.pos,
			options: [],
			filter: !1
		}, r = e.state.doc.sliceString(0), i = s7(e.state, e.pos), a = e.state.sliceDoc(i.from, e.pos).replace(/^(["'])/, "");
		if (T5.log("xxx", "node", i, "prefix", a, "ctx", e), !(f7(i, this.mode) || m7(i, this.mode)) && !e.explicit) return T5.log("xxx", "no completions for non-word/primitive", i), n;
		let o = u7(e.state.doc, i), s = u7(e.state.doc, i, !1);
		if (i && (f7(i, this.mode) || m7(i, this.mode))) n.from = i.from, n.to = i.to;
		else {
			let t = e.matchBefore(/[A-Za-z0-9._]*/), a = e.pos - o.length;
			T5.log("xxx", "overwriteStart after", a, "ctx.pos", e.pos, "word", t, "currentWord", o, "=>", r[a - 1], "..", r[a], "..", r), n.from = i.name === W.INVALID ? t?.from ?? e.pos : a, n.to = e.pos;
		}
		let c = new pL(), l = !0, u = y7(i, W.PROPERTY_NAME, this.mode);
		if (u && (T5.log("xxx", "closestPropertyNameNode", u, "node", i), i = u), m7(i, this.mode)) {
			T5.log("xxx", "isPropertyNameNode", i);
			let e = i.parent;
			if (e) {
				let t = _7(e, this.mode);
				l = !t || t.name === W.INVALID && t.from - t.to === 0 || (t.parent ? h7(t.parent).length <= 1 : !1), T5.log("xxx", "addValue", l, _7(e, this.mode), i), i = y7(e, W.OBJECT, this.mode) ?? null;
			}
		}
		if (T5.log("xxx", i, o, e, "node at pos", s7(e.state, e.pos)), i && [W.OBJECT, W.JSON_TEXT].includes(r7(i.name, this.mode)) && (m7(s7(e.state, e.pos), this.mode) || u)) {
			if (i.from === e.pos) return T5.log("xxx", "no completions for just before opening brace"), n;
			this.getPropertyCompletions(t, e, i, c, l, s);
		} else {
			let n = this.getValueCompletions(t, e, {}, c);
			T5.log("xxx", "getValueCompletions res", n);
		}
		return n.options = Array.from(c.completions.values()).filter((e) => c7(e.label).startsWith(a)), T5.log("xxx", "result", n, "prefix", a, "collector.completions", c.completions, "reservedKeys", c.reservedKeys), n;
	}
	applySnippetCompletion(e) {
		return function(e, t) {
			return {
				...t,
				apply: function(e) {
					let t = o4.parse(e);
					return (e, n, r, i) => {
						let { text: a, ranges: o } = t.instantiate(e.state, r), { main: s } = e.state.selection, c = {
							changes: {
								from: r,
								to: i == s.from ? s.to : i,
								insert: A.of(a)
							},
							scrollIntoView: !0,
							annotations: n ? [by.of(n), oi.userEvent.of("input.complete")] : void 0
						};
						if (o.length && (c.selection = p4(o, 0)), o.some((e) => e.field > 0)) {
							let t = new l4(o, 0), n = c.effects = [u4.of(t)];
							e.state.field(f4, !1) === void 0 && n.push(N.appendConfig.of([
								f4,
								_4,
								v4,
								r4
							]));
						}
						e.dispatch(e.state.update(c));
					};
				}(e)
			};
		}(typeof e.apply == "string" ? e.apply : e.label, e);
	}
	getPropertyCompletions(e, t, n, r, i, a) {
		let o = ((e, t, n) => h7(e).filter((e) => r7(e.name, n) === t))(n, W.PROPERTY, this.mode);
		T5.log("xxx", "getPropertyCompletions", n, t, o), o.forEach((e) => {
			let n = u7(t.state.doc, g7(e, W.PROPERTY_NAME, this.mode));
			r.reserve(c7(n));
		});
		let s = this.getSchemas(e, t);
		T5.log("xxx", "propertyCompletion schemas", s), s.forEach((t) => {
			if (typeof t != "object") return;
			let n = t.properties;
			n && Object.entries(n).forEach(([t, n]) => {
				if (typeof n == "object") {
					let o = n.description ?? "", s = n.type ?? "", c = Array.isArray(s) ? s.toString() : s, l = {
						label: t,
						apply: this.getInsertTextForProperty(t, i, a, e, n),
						type: "property",
						detail: c,
						info: () => ED("div", { inner: eO(o) })
					};
					r.add(this.applySnippetCompletion(l));
				}
			});
			let o = t.propertyNames;
			if (typeof o == "object" && (o.enum && o.enum.forEach((t) => {
				let n = t?.toString();
				if (n) {
					let t = {
						label: n,
						apply: this.getInsertTextForProperty(n, i, a, e),
						type: "property"
					};
					r.add(this.applySnippetCompletion(t));
				}
			}), o.const)) {
				let t = o.const.toString(), n = {
					label: t,
					apply: this.getInsertTextForProperty(t, i, a, e),
					type: "property"
				};
				r.add(this.applySnippetCompletion(n));
			}
		});
	}
	getInsertTextForProperty(e, t, n, r, i) {
		i &&= yL(i, r);
		let a = this.getInsertTextForPropertyName(e, n);
		if (!t) return a;
		a += ": ";
		let o, s = 0;
		if (typeof i == "object") {
			if (i.default !== void 0) o ||= this.getInsertTextForGuessedValue(i.default, ""), s++;
			else if (i.enum && (!o && i.enum.length === 1 && (o = this.getInsertTextForGuessedValue(i.enum[0], "")), s += i.enum.length), i.const !== void 0 && (o ||= this.getInsertTextForGuessedValue(i.const, ""), s++), Array.isArray(i.examples) && i.examples.length && (o ||= this.getInsertTextForGuessedValue(i.examples[0], ""), s += i.examples.length), o === void 0 && s === 0) {
				let e = Array.isArray(i.type) ? i.type[0] : i.type;
				switch (e || (i.properties ? e = "object" : i.items && (e = "array")), e) {
					case "boolean":
						o = "#{}";
						break;
					case "string":
						o = this.getInsertTextForString("");
						break;
					case "object":
						switch (this.mode) {
							case G.JSON5:
								o = "{#{}}";
								break;
							case G.YAML:
								o = "#{}";
								break;
							default: o = "{#{}}";
						}
						break;
					case "array":
						o = "[#{}]";
						break;
					case "number":
					case "integer":
						o = "#{0}";
						break;
					case "null":
						o = "#{null}";
						break;
					default: o = "#{}";
				}
			}
		}
		return (!o || s > 1) && (T5.log("xxx", "value", o, "nValueProposals", s, i), o = "#{}"), a + o;
	}
	getInsertTextForPropertyName(e, t) {
		switch (this.mode) {
			case G.JSON5:
			case G.YAML: return t.startsWith("\"") ? `"${e}"` : t.startsWith("'") ? `'${e}'` : e;
			default: return `"${e}"`;
		}
	}
	getInsertTextForString(e, t = "#") {
		switch (this.mode) {
			case G.JSON5: return `'${t}{${e}}'`;
			case G.YAML: return `${t}{${e}}`;
			default: return `"${t}{${e}}"`;
		}
	}
	getInsertTextForGuessedValue(e, t = "") {
		switch (typeof e) {
			case "object": return e === null ? "${null}" + t : this.getInsertTextForValue(e, t);
			case "string": {
				let n = JSON.stringify(e);
				return n = n.substr(1, n.length - 2), n = this.getInsertTextForPlainText(n), this.getInsertTextForString(n, "$") + t;
			}
			case "number":
			case "boolean": return "${" + JSON.stringify(e) + "}" + t;
		}
		return this.getInsertTextForValue(e, t);
	}
	getInsertTextForPlainText(e) {
		return e.replace(/[\\$}]/g, "\\$&");
	}
	getInsertTextForValue(e, t) {
		let n = JSON.stringify(e, null, "	");
		return n === "{}" ? "{#{}}" + t : n === "[]" ? "[#{}]" + t : this.getInsertTextForPlainText(n + t);
	}
	getValueCompletions(e, t, n, r) {
		let i = f0(t.state).resolveInner(t.pos, -1), a = null, o;
		if (T5.log("xxx", "getValueCompletions", i, t), i && f7(i, this.mode) && (a = i, i = i.parent), !i) this.addSchemaValueCompletions(e, n, r);
		else {
			if (r7(i.name, this.mode) === W.PROPERTY) {
				let e = g7(i, W.PROPERTY_NAME, this.mode);
				e && (o = u7(t.state.doc, e), i = i.parent);
			}
			if (T5.log("xxx", "node", i, "parentKey", o), i && (o !== void 0 || r7(i.name, this.mode) === W.ARRAY)) {
				let s = this.getSchemas(e, t);
				for (let e of s) {
					if (typeof e != "object") return;
					if (r7(i.name, this.mode) === W.ARRAY && e.items) {
						let t = r;
						if (e.uniqueItems && (t = Object.assign(Object.assign({}, t), {
							add(e) {
								t.completions.has(e.label) || r.add(e);
							},
							reserve(e) {
								r.reserve(e);
							}
						})), Array.isArray(e.items)) {
							let r = 0;
							if (a) {
								let e = v7(i, a, this.mode);
								e >= 0 && (r = e);
							}
							let o = e.items[r];
							o && this.addSchemaValueCompletions(o, n, t);
						} else this.addSchemaValueCompletions(e.items, n, t);
					}
					if ((e.type == null || e.type !== "object") && this.addSchemaValueCompletions(e, n, r), o !== void 0) {
						let t = !1;
						if (e.properties) {
							let i = e.properties[o];
							i && (t = !0, this.addSchemaValueCompletions(i, n, r));
						}
						if (e.patternProperties && !t) {
							for (let i of Object.keys(e.patternProperties)) if (this.extendedRegExp(i)?.test(o)) {
								t = !0;
								let a = e.patternProperties[i];
								a && this.addSchemaValueCompletions(a, n, r);
							}
						}
						if (e.additionalProperties && !t) {
							let t = e.additionalProperties;
							this.addSchemaValueCompletions(t, n, r);
						}
					}
					n.boolean && (this.addBooleanValueCompletion(!0, r), this.addBooleanValueCompletion(!1, r)), n.null && this.addNullValueCompletion(r);
				}
			}
			return { valuePrefix: a ? u7(t.state.doc, a, !0, !1) : "" };
		}
	}
	addSchemaValueCompletions(e, t, n) {
		typeof e == "object" && (this.addEnumValueCompletions(e, n), this.addDefaultValueCompletions(e, n), this.collectTypes(e, t), Array.isArray(e.allOf) && e.allOf.forEach((e) => this.addSchemaValueCompletions(e, t, n)), Array.isArray(e.anyOf) && e.anyOf.forEach((e) => this.addSchemaValueCompletions(e, t, n)), Array.isArray(e.oneOf) && e.oneOf.forEach((e) => this.addSchemaValueCompletions(e, t, n)));
	}
	addDefaultValueCompletions(e, t, n = 0) {
		let r = !1;
		if (e.default !== void 0) {
			let i = e.type, a = e.default;
			for (let e = n; e > 0; e--) a = [a], i = "array";
			let o = Object.assign(Object.assign({ type: i?.toString() }, this.getAppliedValue(a)), { detail: "Default value" });
			t.add(o), r = !0;
		}
		Array.isArray(e.examples) && e.examples.forEach((i) => {
			let a = e.type, o = i;
			for (let e = n; e > 0; e--) o = [o], a = "array";
			t.add(Object.assign({ type: a?.toString() }, this.getAppliedValue(o))), r = !0;
		}), !r && typeof e.items == "object" && !Array.isArray(e.items) && n < 5 && this.addDefaultValueCompletions(e.items, t, n + 1);
	}
	addEnumValueCompletions(e, t) {
		if (e.const !== void 0 && t.add(Object.assign(Object.assign({ type: e.type?.toString() }, this.getAppliedValue(e.const)), { info: e.description })), Array.isArray(e.enum)) for (let n = 0, r = e.enum.length; n < r; n++) {
			let r = e.enum[n];
			t.add(Object.assign(Object.assign({ type: e.type?.toString() }, this.getAppliedValue(r)), { info: e.description }));
		}
	}
	addBooleanValueCompletion(e, t) {
		t.add({
			type: "boolean",
			label: e ? "true" : "false"
		});
	}
	addNullValueCompletion(e) {
		e.add({
			type: "null",
			label: "null"
		});
	}
	collectTypes(e, t) {
		if (Array.isArray(e.enum) || e.const !== void 0) return;
		let n = e.type;
		Array.isArray(n) ? n.forEach((e) => t[e] = !0) : n && (t[n] = !0);
	}
	getSchemas(e, t) {
		let { data: n } = this.parser(t.state), r = new TD(e), i = a7(t.state, t.pos, -1, this.mode);
		if (i === "" && (i = void 0), i != null && i.endsWith("/")) {
			i = i.substring(0, i.length - 1);
			let t = _L(e, n, i);
			if (t != null) return [t];
		}
		let a = i?.replace(/\/[^/]*$/, "");
		a === "" && (a = void 0);
		let o = _L(e, n, a), s = i?.split("/").pop(), c = s == null || s in (o?.properties ?? {}), l = r.getSchema({
			pointer: i,
			data: n ?? void 0
		});
		return !c && l?.type === "null" && this.mode === "yaml" && (l = void 0), T5.log("xxxx", "draft.getSchema", l, "data", n, "pointer", i, "pointerPointsToKnownProperty", c), a9(l) && (l = l.data?.schema), !mL(l) && o ? [o] : (mL(l) || (l = r.getSchema({ pointer: a }), i = a), T5.log("xxx", "pointer..", JSON.stringify(i)), mL(l) || i && i !== "/" || (l = yL(e, e) ?? e), T5.log("xxx", "subSchema..", l), l ? Array.isArray(l.allOf) ? [l, ...l.allOf.map((t) => yL(t, e))] : Array.isArray(l.oneOf) ? [l, ...l.oneOf.map((t) => yL(t, e))] : Array.isArray(l.anyOf) ? [l, ...l.anyOf.map((t) => yL(t, e))] : [l] : []);
	}
	getAppliedValue(e) {
		let t = c7(JSON.stringify(e));
		switch (this.mode) {
			case G.JSON5: return {
				label: t,
				apply: l7(JSON.stringify(e))
			};
			case G.YAML: return {
				label: t,
				apply: t
			};
			default: return {
				label: t,
				apply: JSON.stringify(e)
			};
		}
	}
	getValueFromLabel(e) {
		return JSON.parse(e);
	}
	extendedRegExp(e) {
		let t = "";
		e.startsWith("(?i)") && (e = e.substring(4), t = "i");
		try {
			return new RegExp(e, t + "u");
		} catch {
			try {
				return new RegExp(e, t);
			} catch {}
		}
	}
};
function gL(e = {}) {
	let t = new hL(e);
	return function(e) {
		return t.doComplete(e);
	};
}
function _L(e, t, n) {
	let r = new TD(e), i = r.getSchema({
		pointer: n,
		data: t ?? void 0
	});
	if (!mL(i)) return;
	let a = vL(r, i), o = {};
	for (let e of a) {
		let i = bL(n, e), a = r.getSchema({
			pointer: i,
			data: t ?? void 0
		});
		mL(a) && Object.assign(o, { [e]: a });
	}
	if (a.length === 0 || Object.keys(o).length === 0) return;
	let { allOf: s, anyOf: c, oneOf: l } = i, u = fL(i, [
		"allOf",
		"anyOf",
		"oneOf"
	]);
	return Object.assign(Object.assign({}, u), { properties: o });
}
function vL(e, t) {
	if (typeof (t = yL(t, e.rootSchema)) != "object" || !t) return [];
	let n = [];
	function r(t) {
		let r = vL(e, t);
		n.push(...r);
	}
	if (typeof t.properties == "object" && t.properties != null && n.push(...Object.keys(t.properties)), typeof t.then == "object" && t.then != null && r(t.then), Array.isArray(t.allOf)) for (let e of t.allOf) r(e);
	if (Array.isArray(t.anyOf)) for (let e of t.anyOf) r(e);
	if (Array.isArray(t.oneOf)) for (let e of t.oneOf) r(e);
	return n;
}
function yL(e, t) {
	if (typeof e == "object" && e.$ref) {
		let n = function(e, t) {
			let n = t.split("/"), r = e;
			return n.forEach((t) => {
				t && (t === "#" ? r = e : typeof r == "object" && (r = r[t]));
			}), r;
		}(t, e.$ref);
		if (typeof n == "object") {
			let t = Object.assign(Object.assign({}, e), n);
			return Reflect.deleteProperty(t, "$ref"), t;
		}
	}
	return e;
}
function bL(e, t) {
	return e === void 0 ? `/${t}` : `${e}/${t}`;
}
// node_modules/codemirror-json-schema/dist/utils/formatting.js
var xL = (e, t) => {
	let n = e.length > 2, r = e.map((n, r) => {
		let i = "`" + (t ? t(n) : n) + "`";
		return r === e.length - 1 ? "or " + i : i;
	});
	return n ? r.join(", ") : r.join(" ");
}, 
// node_modules/codemirror-json-schema/dist/features/validation.js
SL = (e) => e?.data?.pointer && e?.data?.pointer !== "#" ? e.data.pointer.slice(1) : e?.data?.property ? `/${e.data.property}` : "", CL = (e) => e.startState.field(x7) !== e.state.field(x7), wL = [
	"NoAdditionalPropertiesError",
	"RequiredPropertyError",
	"InvalidPropertyNameError",
	"ForbiddenPropertyError",
	"UndefinedValueError"
], TL = class {
	constructor(e) {
		this.options = e, this.schema = null, this.mode = G.JSON, this.rewriteError = (e) => {
			let t = e?.data?.errors;
			return e.code === "one-of-error" && t?.length ? `Expected one of ${xL(t, (e) => e.data.expected)}` : e.code === "type-error" ? `Expected \`${e?.data?.expected && Array.isArray(e?.data?.expected) ? xL(e?.data?.expected) : e?.data?.expected}\` but received \`${e?.data?.received}\`` : e.message.replaceAll("in `#` ", "").replaceAll("at `#`", "").replaceAll("/", ".").replaceAll("#.", "");
		}, this.mode = this.options?.mode ?? G.JSON, this.parser = this.options?.jsonParser ?? lL(this.mode);
	}
	get schemaTitle() {
		return this.schema?.getSchema()?.title ?? "json-schema";
	}
	doValidation(e) {
		let t = S7(e.state);
		if (!t || (this.schema = new vD(t), !this.schema) || !e.state.doc.toString()?.length) return [];
		let n = this.parser(e.state);
		if (n.data == null) return [];
		let r = [];
		try {
			r = this.schema.validate(n.data);
		} catch {}
		return T5.log("xxx", "validation errors", r, n.data), r.length ? r.reduce((e, t) => {
			let r = () => {
				let n = this.rewriteError(t);
				e.push({
					from: 0,
					to: 0,
					message: n,
					severity: "error",
					source: this.schemaTitle,
					renderMessage: () => {
						let e = ED("div", {});
						return e.innerHTML = eO(n), e;
					}
				});
			}, i = SL(t), a = n.pointers.get(i);
			if (t.name === "MaxPropertiesError" || t.name === "MinPropertiesError" || i === "") r();
			else if (a) {
				let n = wL.includes(t.name), r = this.rewriteError(t), i = n ? a.keyFrom : a.valueFrom, o = n ? a.keyTo : a.valueTo;
				o !== void 0 && i !== void 0 && e.push({
					from: i,
					to: o,
					message: r,
					renderMessage: () => {
						let e = ED("div", {});
						return e.innerHTML = eO(r), e;
					},
					severity: "error",
					source: this.schemaTitle
				});
			} else r();
			return e;
		}, []) : [];
	}
};
function EL(e) {
	if (e.type) return e.$ref ? `${e.$ref} (${e.type})` : e.type;
	if (e.$ref) return `${e.$ref}`;
}
function eR(e, t, n) {
	return `${t}: ${xL(e[t].map((e) => {
		try {
			let { data: t } = n.resolveRef({
				data: e,
				pointer: e.$ref
			});
			return EL(t || e);
		} catch {
			return e.type;
		}
	}))}`;
}
var tR = class {
	constructor(e) {
		this.opts = e, this.schema = null, this.mode = G.JSON, this.opts = Object.assign({ parser: JSON.parse }, this.opts), this.mode = this.opts?.mode ?? G.JSON;
	}
	getDataForCursor(e, t, n) {
		let r = S7(e.state);
		if (!r) return null;
		this.schema = new vD(r);
		let i = a7(e.state, t, n, this.mode), a;
		try {
			a = this.opts.parser(e.state.doc.toString());
		} catch {}
		if (!i) return null;
		let o = this.schema.getSchema({
			pointer: i,
			data: a,
			withSchemaWarning: !0
		});
		return a9(o) && (o = o?.data.schema.$ref ? this.schema.resolveRef(o) : o?.data.schema), {
			schema: o,
			pointer: i
		};
	}
	formatMessage(e) {
		let { message: t, typeInfo: n } = e;
		return t ? ED("div", { class: "cm6-json-schema-hover" }, [ED("div", {
			class: "cm6-json-schema-hover--description",
			inner: eO(t, !1)
		}), ED("div", { class: "cm6-json-schema-hover--code-wrapper" }, [ED("div", {
			class: "cm6-json-schema-hover--code",
			inner: eO(n, !1)
		})])]) : ED("div", { class: "cm6-json-schema-hover" }, [ED("div", { class: "cm6-json-schema-hover--code-wrapper" }, [ED("code", {
			class: "cm6-json-schema-hover--code",
			inner: eO(n, !1)
		})])]);
	}
	getHoverTexts(e, t) {
		let n = "", r = null, { schema: i } = e;
		return i.oneOf && (n = eR(i, "oneOf", t)), i.anyOf && (n = eR(i, "anyOf", t)), i.allOf && (n = eR(i, "allOf", t)), i.type && (n = Array.isArray(i.type) ? xL(i.type) : i.type), i.$ref && (n = ` Reference: ${i.$ref}`), i.enum && (n = `\`enum\`: ${xL(i.enum)}`), i.format && (n += `\`format\`: ${i.format}`), i.pattern && (n += `\`pattern\`: ${i.pattern}`), i.description && (r = i.description), {
			message: r,
			typeInfo: n
		};
	}
	async doHover(e, t, n) {
		try {
			let r = this.getDataForCursor(e, t, n);
			if (T5.log("cursorData", r), !r?.schema) return null;
			let i = (this.opts?.getHoverTexts ?? this.getHoverTexts)(r, this.schema), a = (this.opts?.formatHover ?? this.formatMessage)(i);
			return {
				pos: t,
				end: t,
				arrow: !0,
				above: !0,
				create: (e) => ({ dom: a })
			};
		} catch (e) {
			return T5.log(e), null;
		}
	}
};
// node_modules/codemirror-json-schema/dist/yaml/completion.js
function nR(e = {}) {
	let t = new hL(Object.assign(Object.assign({}, e), { mode: G.YAML }));
	return function(e) {
		return t.doComplete(e);
	};
}
// node_modules/@lezer/yaml/dist/index.js
var rR = 67, iR = 68, aR = 1, oR = 2, sR = 3, cR = 4, lR = 5, uR = 6, dR = 7, fR = 69, pR = 70, mR = 8, hR = 9, gR = 10, _R = 11, vR = 12, yR = 13, bR = 14, xR = 15, SR = 16, CR = 17, wR = 23, TR = 24, ER = 33, ez = 37, tz = 38, nz = 51, rz = 0, iz = 1, az = 2, oz = 3, sz = 4, cz = class {
	constructor(e, t, n) {
		this.parent = e, this.depth = t, this.type = n, this.hash = (e ? e.hash + e.hash << 8 : 0) + t + (t << 4) + n;
	}
};
cz.top = new cz(null, -1, 0);
function lz(e, t) {
	for (let n = 0, r = t - e.pos - 1;; r--, n++) {
		let t = e.peek(r);
		if (dz(t) || t == -1) return n;
	}
}
function uz(e) {
	return e == 32 || e == 9;
}
function dz(e) {
	return e == 10 || e == 13;
}
function fz(e) {
	return uz(e) || dz(e);
}
function pz(e) {
	return e < 0 || fz(e);
}
var mz = new TO({
	start: cz.top,
	reduce(e, t) {
		return e.type == oz && (t == TR || t == tz) ? e.parent : e;
	},
	shift(e, t, n, r) {
		if (t == sR) return new cz(e, lz(r, r.pos), iz);
		if (t == fR || t == lR) return new cz(e, lz(r, r.pos), az);
		if (t == rR) return e.parent;
		if (t == wR || t == ez) return new cz(e, 0, oz);
		if (t == yR && e.type == sz) return e.parent;
		if (t == nz) {
			let t = /[1-9]/.exec(r.read(r.pos, n.pos));
			if (t) return new cz(e, e.depth + +t[0], sz);
		}
		return e;
	},
	hash(e) {
		return e.hash;
	}
});
function hz(e, t, n = 0) {
	return e.peek(n) == t && e.peek(n + 1) == t && e.peek(n + 2) == t && pz(e.peek(n + 3));
}
var gz = new dO((e, t) => {
	if (e.next == -1 && t.canShift(iR)) return e.acceptToken(iR);
	let n = e.peek(-1);
	if ((dz(n) || n < 0) && t.context.type != oz) {
		if (hz(e, 45)) {
			if (t.canShift(rR)) e.acceptToken(rR);
			else return e.acceptToken(aR, 3);
		}
		if (hz(e, 46)) {
			if (t.canShift(rR)) e.acceptToken(rR);
			else return e.acceptToken(oR, 3);
		}
		let n = 0;
		for (; e.next == 32;) n++, e.advance();
		(n < t.context.depth || n == t.context.depth && t.context.type == iz && (e.next != 45 || !pz(e.peek(1)))) && e.next != -1 && !dz(e.next) && e.next != 35 && e.acceptToken(rR, -n);
	}
}, { contextual: !0 }), _z = new dO((e, t) => {
	if (t.context.type == oz) e.next == 63 && (e.advance(), pz(e.next) && e.acceptToken(dR));
	else if (e.next == 45) e.advance(), pz(e.next) && e.acceptToken(t.context.type == iz && t.context.depth == lz(e, e.pos - 1) ? cR : sR);
	else if (e.next == 63) e.advance(), pz(e.next) && e.acceptToken(t.context.type == az && t.context.depth == lz(e, e.pos - 1) ? uR : lR);
	else {
		let n = e.pos;
		for (;;) if (uz(e.next)) {
			if (e.pos == n) return;
			e.advance();
		} else if (e.next == 33) bz(e);
		else if (e.next == 38) xz(e);
		else if (e.next == 42) {
			xz(e);
			break;
		} else if (e.next == 39 || e.next == 34) {
			if (Sz(e, !0)) break;
			return;
		} else if (e.next == 91 || e.next == 123) {
			if (!Cz(e)) return;
			break;
		} else {
			eB(e, !0, !1, 0);
			break;
		}
		for (; uz(e.next);) e.advance();
		if (e.next == 58) {
			if (e.pos == n && t.canShift(ER)) return;
			pz(e.peek(1)) && e.acceptTokenTo(t.context.type == az && t.context.depth == lz(e, n) ? pR : fR, n);
		}
	}
}, { contextual: !0 });
function vz(e) {
	return e >= 48 && e <= 57 || e >= 97 && e <= 102 || e >= 65 && e <= 70;
}
function yz(e, t) {
	var n;
	return e.next == 37 ? (e.advance(), vz(e.next) && e.advance(), vz(e.next) && e.advance(), !0) : (n = e.next) > 32 && n < 127 && n != 34 && n != 37 && n != 44 && n != 60 && n != 62 && n != 92 && n != 94 && n != 96 && n != 123 && n != 124 && n != 125 || t && e.next == 44 ? (e.advance(), !0) : !1;
}
function bz(e) {
	if (e.advance(), e.next == 60) {
		for (e.advance();;) if (!yz(e, !0)) {
			e.next == 62 && e.advance();
			break;
		}
	} else for (; yz(e, !1););
}
function xz(e) {
	for (e.advance(); !pz(e.next) && Tz(e.next) != "f";) e.advance();
}
function Sz(e, t) {
	let n = e.next, r = !1, i = e.pos;
	for (e.advance();;) {
		let a = e.next;
		if (a < 0) break;
		if (e.advance(), a == n) {
			if (a == 39) {
				if (e.next == 39) e.advance();
				else break;
			} else break;
		} else if (a == 92 && n == 34) e.next >= 0 && e.advance();
		else if (dz(a)) {
			if (t) return !1;
			r = !0;
		} else if (t && e.pos >= i + 1024) return !1;
	}
	return !r;
}
function Cz(e) {
	for (let t = [], n = e.pos + 1024;;) if (e.next == 91 || e.next == 123) t.push(e.next), e.advance();
	else if (e.next == 39 || e.next == 34) {
		if (!Sz(e, !0)) return !1;
	} else if (e.next == 93 || e.next == 125) {
		if (t[t.length - 1] != e.next - 2) return !1;
		if (t.pop(), e.advance(), !t.length) return !0;
	} else if (e.next < 0 || e.pos > n || dz(e.next)) return !1;
	else e.advance();
}
var wz = "iiisiiissisfissssssssssssisssiiissssssssssssssssssssssssssfsfssissssssssssssssssssssssssssfif";
function Tz(e) {
	return e < 33 ? "u" : e > 125 ? "s" : wz[e - 33];
}
function Ez(e, t) {
	let n = Tz(e);
	return n != "u" && !(t && n == "f");
}
function eB(e, t, n, r) {
	if (Tz(e.next) == "s" || (e.next == 63 || e.next == 58 || e.next == 45) && Ez(e.peek(1), n)) e.advance();
	else return !1;
	let i = e.pos;
	for (;;) {
		let a = e.next, o = 0, s = r + 1;
		for (; fz(a);) {
			if (dz(a)) {
				if (t) return !1;
				s = 0;
			} else s++;
			a = e.peek(++o);
		}
		if (!(a >= 0 && (a == 58 ? Ez(e.peek(o + 1), n) : a == 35 ? e.peek(o - 1) != 32 : Ez(a, n))) || !n && s <= r || s == 0 && !n && (hz(e, 45, o) || hz(e, 46, o))) break;
		if (t && Tz(a) == "f") return !1;
		for (let t = o; t >= 0; t--) e.advance();
		if (t && e.pos > i + 1024) return !1;
	}
	return !0;
}
var tB = new dO((e, t) => {
	if (e.next == 33) bz(e), e.acceptToken(vR);
	else if (e.next == 38 || e.next == 42) {
		let t = e.next == 38 ? gR : _R;
		xz(e), e.acceptToken(t);
	} else e.next == 39 || e.next == 34 ? (Sz(e, !1), e.acceptToken(hR)) : eB(e, !1, t.context.type == oz, t.context.depth) && e.acceptToken(mR);
}), nB = new dO((e, t) => {
	let n = t.context.type == sz ? t.context.depth : -1, r = e.pos;
	e: for (;;) {
		let i = 0, a = e.next;
		for (; a == 32;) a = e.peek(++i);
		if (!i && (hz(e, 45, i) || hz(e, 46, i)) || !dz(a) && (n < 0 && (n = Math.max(t.context.depth + 1, i)), i < n)) break;
		for (;;) {
			if (e.next < 0) break e;
			let t = dz(e.next);
			if (e.advance(), t) continue e;
			r = e.pos;
		}
	}
	e.acceptTokenTo(yR, r);
});
function rB(e, t) {
	return t.dialectEnabled(rz) ? /^(?:null|Null|NULL|~)$/.test(e) ? CR : /^(?:true|True|TRUE|false|False|FALSE)$/.test(e) ? bR : /^([-+]?\d+|0o[0-7]+|0x[\da-fA-F]+)$/.test(e) ? xR : /^([-+]?(\.\d+|\d+(\.\d*)?)([eE][-+]?\d+)?|\.inf|\.Inf|\.INF|\.nan|\.NaN|\.NAN)$/.test(e) ? SR : -1 : -1;
}
var iB = m1({
	DirectiveName: U.keyword,
	DirectiveContent: U.attributeValue,
	"DirectiveEnd DocEnd": U.meta,
	QuotedLiteral: U.string,
	BlockLiteralHeader: U.special(U.string),
	BlockLiteralContent: U.content,
	Literal: U.content,
	BoolLiteral: U.bool,
	IntLiteral: U.integer,
	FloatLiteral: U.float,
	NullLiteral: U.null,
	"Key/Literal Key/QuotedLiteral": U.definition(U.propertyName),
	"Anchor Alias": U.labelName,
	Tag: U.typeName,
	Comment: U.lineComment,
	": , -": U.separator,
	"?": U.punctuation,
	"[ ]": U.squareBracket,
	"{ }": U.brace
}), aB = EO.deserialize({
	version: 14,
	states: "5lQ!gQgOOO#iQfO'#CtO$kQfO'#DSOOQR'#Dz'#DzO%sQgO'#DVO&uQdO'#DYO&|QgO'#DYO'aOaO'#D`OOQR'#Dy'#DyO(gQgO'#DbO)^QgO'#DdOOQR'#Dx'#DxO*TOqO'#DfOOQP'#Dn'#DnO*fQaO'#CqO*tQgO'#CqOOQP'#Cq'#CqQ+UQaOOQ+aQgOOQ]QgOOO,VQdO'#CvO,jQdO'#CxOOQO'#D{'#D{O,}Q`O'#C|O-YQdO'#C{O-dQ`O'#C{OOQO'#Cz'#CzO-iQdO'#CzOOQO'#Cu'#CuO-vQ`O,59`O.OQfO,59`OOQR,59`,59`OOQO'#C|'#C|O.VQ`O'#DTO.bQdO'#DTOOQO'#D|'#D|O.lQdO'#D|O.yQ`O,59nO/RQfO,59nOOQR,59n,59nOOQR'#DW'#DWO/YQcO,59qO/eQgO'#DZO/uQ`O'#DZO/zQcO,59tOOQR'#D]'#D]O$rQfO'#D[O0YQcO'#D[OOQR,59z,59zO0kOWO,59zO0pOaO,59zO0xOaO,59zO1TQgO'#DcOOQR,59|,59|O1wQgO'#DeOOQR,5:O,5:OOOQP,5:Q,5:QO2kOaO,5:QO2sOaO,5:QO3ROqO,5:QOOQP-E7l-E7lO3aQgO,59]OOQP,59],59]O3qQaO'#DiO4PQgO'#DiO4aQgO'#DoOOQP'#Do'#DoQ+UQaOOO4qQdO'#CwOOQO,59b,59bO5RQdO'#CyOOQO,59d,59dOOQO,59g,59gO5cQdO,59gO5mQdO'#DOO5wQ`O'#DOOOQO,59f,59fOOQU,5:U,5:UOOQR1G.z1G.zO5|Q`O1G.zOOQU-E7h-E7hO6UQdO,59oOOQO,59o,59oO6`QdO'#DUO6jQ`O'#DUOOQO,5:h,5:hOOQU,5:V,5:VOOQR1G/Y1G/YO6oQ`O1G/YOOQU-E7i-E7iO6wQgO'#DlO7UQcO1G/]OOQR1G/]1G/]OOQR,59u,59uO7aQgO,59uO7qQdO'#DmO7xQgO'#DmO8]QcO1G/`OOQR1G/`1G/`OOQR,59v,59vO$rQfO,59vOOQR1G/f1G/fO8kOWO1G/fO8pOaO1G/fOOQR,59},59}OOQR,5:P,5:POOQP1G/l1G/lO8xOaO1G/lO9QOaO1G/lO9]OaO1G/lOOQP1G.w1G.wO9kQgO,5:TOOQP,5:T,5:TOOQP,5:Z,5:ZOOQP-E7m-E7mOOQO,59c,59cOOQO,59e,59eOOQO1G/R1G/ROOQO,59j,59jO9{QdO,59jOOQR7+$f7+$fP-yQ`O'#DjOOQO1G/Z1G/ZOOQO,59p,59pO:VQdO,59pOOQR7+$t7+$tP:aQ`O'#DkOOQR'#DX'#DXOOQR,5:W,5:WOOQR-E7j-E7jOOQR7+$w7+$wOOQR1G/a1G/aO:fQgO'#D^O:vQ`O'#D^OOQR,5:X,5:XO$rQfO'#D_O:{QcO'#D_OOQR-E7k-E7kOOQR7+$z7+$zOOQR1G/b1G/bOOQR7+%Q7+%QO;^OWO7+%QOOQP7+%W7+%WO;cOaO7+%WO;kOaO7+%WOOQP1G/o1G/oOOQO1G/U1G/UOOQO1G/[1G/[OOQR,59x,59xO;vQgO,59xOOQR,59y,59yO$rQfO,59yOOQR<<Hl<<HlOOQP<<Hr<<HrO<WOaO<<HrOOQR1G/d1G/dOOQR1G/e1G/eOOQPAN>^AN>^",
	stateData: "<`~O!jOS!kOSbOS~OP_OQbORSOTUOWROXROYYOZZO[XO^RO_RO`ROaROgPOuQO!TVO!Z[O!gTO~OdcO~P]OVkOWROXROYeOZfO[dO^RO_RO`ROaROgPOqhOuQO~OfoO~P!nOVtOWROXROYeOZfO[dO^RO_RO`ROaROgPOqrOuQO~OtwO~P#pORSOTUOWROXROYYOZZO[XO^RO_RO`ROaROgPOuQO!TVO!gTO~OSzP!ezP!fzP~P$rOWROXROYeOZfO[dO^RO_RO`ROaROgPOuQO~OqzO~P&QOq!OOU!OP!e!OP!f!OP!h!OP~P$rOb!SO!f!QO!j!TO!k!RO~ORSOTUOWROXRO^RO_RO`ROaROgPOuQO!TVO!gTO~OY!UOP!UXQ!UX!Z!UX!d!UXS!UX!e!UX!f!UXU!UXq!UX!h!UX~P'oO[!WOP!WXQ!WX!Z!WX!d!WXS!WX!e!WX!f!WXU!WXq!WX!h!WX~P'oOb!ZO![![O!f!YO!j!]O!k!YO~OP!_O!Z[OQeX!deX~OPeXQeX!ZeX!deX~P$rOP!bOQ!cO!Z[O~OP_O!Z[O~P$rOWROXRO^RO_RO`ROaROgPOuQO~OY!fOfjXqjXsjXtjX~P+kO[!hOflXqlXslXtlX~P+kOfiXqpXsiX~OfoXsoX~P&QOq!kO~Oq!lOfrPsrP~P&QOf!pOs!oO~Of!pO~P!nOq!sOswXtwX~OswXtwX~P&QOq!uOsxPtxP~P&QOs!xOt!yO~Ot!yO~P#pOS!|O!e#OO!f#OO~OU}X!e}X!f}X!h}X~P$rOq#QO~OU#SO!e#UO!f#UO!h#RO~Oq#WOU!OX!e!OX!f!OX!h!OX~O]#XO~O!f#XO!k#YO~Ob#ZO!f#XO!k#YO~OP!VXQ!VX!Z!VX!d!VXS!VX!e!VX!f!VXU!VXq!VX!h!VX~P'oOP!XXQ!XX!Z!XX!d!XXS!XX!e!XX!f!XXU!XXq!XX!h!XX~P'oO!f#^O!k#^O~Ob#_O!f#^O!j#`O!k#^O~Ob#_O![#aO!f#^O!k#^O~OPeaQea!Zea!dea~P$rOP#cO!Z[OQ!]X!d!]X~OP!]XQ!]X!Z!]X!d!]X~P$rOP_O!Z[OQ!cX!d!cX~P$rOfkXqkXskXtkX~P+kOfmXqmXsmXtmX~P+kOfoasoa~P&QOfrXsrX~P&QOq#kO~Of#lOs!oO~Oswatwa~P&QOsxXtxX~P&QOq#pO~Os!xOt#qO~OS{P!e{P!f{P~P$rOS!|O!e#vO!f#vO~OU}a!e}a!f}a!h}a~P$rOq#xO~P&QOq#{OU!RP!e!RP!f!RP!h!RP~P$rOU#SO!e$OO!f$OO!h#RO~O]$QO~O!f$QO!k$RO~O!f$SO!k$SO~Ob$TO!f$SO!k$SO~Ob$TO!f$SO!j$UO!k$SO~OP!]aQ!]a!Z!]a!d!]a~P$rOfrasra~P&QOsxatxa~P&QOs!xO~OU!QX!e!QX!f!QX!h!QX~P$rOq$ZO~Oq$]OU!RX!e!RX!f!RX!h!RX~O]$^O~O!f$_O!k$_O~Ob$`O!f$_O!k$_O~OU!Qa!e!Qa!f!Qa!h!Qa~P$rO!f$cO!k$cO~O",
	goto: ",a!qPPPPPPPPPPPPPPPPPPPPP!rPP!z#z$Q$d$Q$g$j$n$rP%ZPPP!z%^%b%e&P&S%e&V&Y&]&c&f%eP&i'P&i'S'VPP'a'e'k'q'w'}(]PPPPPPPP(c)i*]+g,ZUaObcR#e!c!{ROPQSTUXY_bcdehknrtvz!O!U!W!_!b!c!f!h!k!l!s!u!|#Q#R#S#W#c#k#p#x#{$Z$]QmPR!qnqfPQThknrtv!k!l!s!u#R#k#pR!gdR!ieTlPnTjPnSiPnSqQvQ{TQ!mkQ!trQ!vtR#y#RR!nkTsQvR!wt!RWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]RySR#t!|R|TR|UQ!PUR#|#SR#z#RR#z#SyZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]R!VXR!XYa]O^abc!a!c!eT!da!eQnPR!rnQvQR!{vQ!}yR#u!}Q#T|R#}#TW^Obc!cS!^^!aT!aa!eQ!eaR#f!eW`Obc!cQxSS}U#SQ!`_Q#PzQ#V!OQ#b!_Q#d!bQ#s!|Q#w#QQ$P#WQ$V#cQ$Y#xQ$[#{Q$a$ZR$b$]xZOSU_bcz!O!_!b!c!|#Q#S#W#c#x#{$Z$]Q!VXQ!XYQ#[!UR#]!W!QWOSUXY_bcz!O!U!W!_!b!c!|#Q#S#W#c#x#{$Z$]pfPQThknrtv!k!l!s!u#R#k#pQ!gdQ!ieQ#g!fR#h!hSgPn^pQTkrtv#RQ!jhQ#i!kQ#j!lQ#n!sQ#o!uQ$W#kR$X#pQuQR!zv",
	nodeNames: "⚠ DirectiveEnd DocEnd - - ? ? ? Literal QuotedLiteral Anchor Alias Tag BlockLiteralContent BoolLiteral IntLiteral FloatLiteral NullLiteral Comment Stream BOM Document ] [ FlowSequence Item Tagged Anchored Anchored Tagged FlowMapping Pair Key : Pair , } { FlowMapping Pair Pair BlockSequence Item Item BlockMapping Pair Pair Key Pair Pair BlockLiteral BlockLiteralHeader Tagged Anchored Anchored Tagged Directive DirectiveName DirectiveContent Document",
	maxTerm: 78,
	context: mz,
	nodeProps: [
		[
			"isolate",
			-3,
			8,
			9,
			18,
			""
		],
		[
			"openedBy",
			22,
			"[",
			36,
			"{"
		],
		[
			"closedBy",
			23,
			"]",
			37,
			"}"
		]
	],
	propSources: [iB],
	skippedNodes: [0],
	repeatNodeCount: 6,
	tokenData: "-Y~RnOX#PXY$QYZ$]Z]#P]^$]^p#Ppq$Qqs#Pst$btu#Puv$yv|#P|}&e}![#P![!]'O!]!`#P!`!a'i!a!}#P!}#O*g#O#P#P#P#Q+Q#Q#o#P#o#p+k#p#q'i#q#r,U#r;'S#P;'S;=`#z<%l?HT#P?HT?HU,o?HUO#PQ#UU![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PQ#kTOY#PZs#Pt;'S#P;'S;=`#z<%lO#PQ#}P;=`<%l#P~$VQ!j~XY$Qpq$Q~$bO!k~~$gSb~OY$bZ;'S$b;'S;=`$s<%lO$b~$vP;=`<%l$bR%OX![QOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR%rX![Q!ZPOX%kXY#PZ]%k]^#P^p%kpq#hq;'S%k;'S;=`&_<%lO%kR&bP;=`<%l%kR&lUsP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'VUqP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR'p[!TP![QOY#PZp#Ppq#hq{#P{|(f|}#P}!O(f!O!R#P!R![)p![;'S#P;'S;=`#z<%lO#PR(mW!TP![QOY#PZp#Ppq#hq!R#P!R![)V![;'S#P;'S;=`#z<%lO#PR)^U!TP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR)wY!TP![QOY#PZp#Ppq#hq{#P{|)V|}#P}!O)V!O;'S#P;'S;=`#z<%lO#PR*nUgP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+XUfP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR+rUuP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,]UtP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#PR,vUdP![QOY#PZp#Ppq#hq;'S#P;'S;=`#z<%lO#P",
	tokenizers: [
		gz,
		_z,
		tB,
		nB,
		0,
		1
	],
	topRules: { Stream: [0, 19] },
	dialects: { coreSchema: 0 },
	specialized: [{
		term: 8,
		get: (e, t) => rB(e, t) << 1,
		external: rB
	}],
	tokenPrec: 0
}), oB = /*@__PURE__*/ d0.define({
	name: "yaml",
	parser: /*@__PURE__*/ aB.configure({
		dialect: "coreSchema",
		props: [/*@__PURE__*/ nv.add({
			Stream: (e) => {
				for (let t = e.node.resolve(e.pos, -1); t && t.to >= e.pos; t = t.parent) {
					if (t.name == "BlockLiteralContent" && t.from < t.to) return e.baseIndentFor(t);
					if (t.name == "BlockLiteral") return e.baseIndentFor(t) + e.unit;
					if (t.name == "BlockSequence" || t.name == "BlockMapping") return e.column(t.firstChild.from, 1);
					if (t.name == "QuotedLiteral") return null;
					if (t.name == "Literal") {
						let n = e.column(t.from, 1);
						if (n == e.lineIndent(t.from, 1)) return n;
						if (t.to > e.pos) return null;
					}
				}
				return null;
			},
			FlowMapping: /*@__PURE__*/ cv({ closing: "}" }),
			FlowSequence: /*@__PURE__*/ cv({ closing: "]" })
		}), /*@__PURE__*/ fv.add({
			"FlowMapping FlowSequence": pv,
			"Item Pair BlockLiteral": (e, t) => ({
				from: t.doc.lineAt(e.from).to,
				to: e.to
			})
		})]
	}),
	languageData: {
		commentTokens: { line: "#" },
		indentOnInput: /^\s*[\]\}]$/
	}
});
U.meta;
var sB = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://raw.githubusercontent.com/edalquist/ha_state_machine/main/fsm.schema.json",
	title: "Home Assistant State Machine Configuration",
	description: "Schema for Finite State Machine sensor configurations used by the ha_state_machine integration.",
	type: "object",
	required: ["state", "transitions"],
	additionalProperties: !1,
	properties: {
		$schema: {
			type: "string",
			description: "Optional JSON Schema URI for editor validation."
		},
		state: {
			type: "object",
			description: "Initial state configuration.",
			required: ["status"],
			additionalProperties: !1,
			properties: { status: {
				$ref: "#/$defs/stateName",
				description: "Initial state name for the Finite State Machine (cannot be '*' or empty)."
			} }
		},
		transitions: {
			type: "object",
			description: "Mapping of source state names (or '*' wildcard) to trigger transitions and optional timeouts.",
			minProperties: 1,
			additionalProperties: !1,
			properties: { "*": {
				type: "object",
				description: "Wildcard transitions applied to all states unless overridden.",
				additionalProperties: !1,
				properties: { timeout: !1 },
				patternProperties: { "^(?!timeout$).*\\S.*$": { $ref: "#/$defs/triggerDestination" } }
			} },
			patternProperties: { "^(?!\\*$).*\\S.*$": {
				type: "object",
				description: "Transitions and optional timeout for this source state.",
				additionalProperties: !1,
				properties: { timeout: { $ref: "#/$defs/timeoutRule" } },
				patternProperties: { "^(?!timeout$).*\\S.*$": { $ref: "#/$defs/triggerDestination" } }
			} }
		}
	},
	$defs: {
		stateName: {
			type: "string",
			minLength: 1,
			pattern: "^(?!\\*$).*\\S.*$",
			description: "A non-empty, non-wildcard state name."
		},
		triggerDestination: {
			description: "Destination state name, or empty string / null to explicitly ignore the trigger in this state.",
			oneOf: [
				{ $ref: "#/$defs/stateName" },
				{
					type: "string",
					pattern: "^\\s*$"
				},
				{ type: "null" }
			]
		},
		timeoutRule: {
			type: "object",
			description: "Automatic time-based transition rule for a state.",
			required: ["after", "to"],
			additionalProperties: !1,
			properties: {
				after: {
					type: "number",
					exclusiveMinimum: 0,
					description: "Delay in seconds before automatically transitioning."
				},
				to: {
					$ref: "#/$defs/stateName",
					description: "Destination state when the timeout expires."
				}
			}
		}
	}
}, 
// node_modules/js-yaml/dist/js-yaml.mjs
X = Symbol("NOT_RESOLVED");
function cB(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		checkPattern: t.checkPattern ?? ((n) => t.resolve(n, !1, e) !== X),
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function lB(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "sequence",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function uB(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "mapping",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var dB = cB("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), fB = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], pB = cB("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => fB.indexOf(e) === -1 ? X : null,
	identify: (e) => e === null,
	represent: () => "null"
}), mB = cB("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : X,
	identify: (e) => e === null,
	represent: () => "null"
}), hB = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], gB = cB("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => hB.indexOf(e) === -1 ? X : null,
	identify: (e) => e === null,
	represent: () => "null"
}), _B = [
	"true",
	"True",
	"TRUE"
], vB = [
	"false",
	"False",
	"FALSE"
], yB = cB("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => _B.indexOf(e) !== -1 || vB.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), bB = ["true"], xB = ["false"], SB = cB("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => bB.indexOf(e) !== -1 || xB.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), CB = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
], wB = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
], TB = cB("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (e) => CB.indexOf(e) !== -1 || wB.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), EB = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), eV = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function tV(e) {
	return EB.test(e);
}
var nV = cB("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: function(e, t) {
		if (t) {
			if (!eV.test(e)) return X;
		} else if (!tV(e)) return X;
		let n = function(e) {
			let t = e, n = 1;
			return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
		}(e);
		return Number.isFinite(n) ? n : X;
	},
	checkPattern: tV,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), rV = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), iV = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function aV(e) {
	return rV.test(e);
}
var oV = cB("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: function(e, t) {
		if (t) {
			if (!iV.test(e)) return X;
		} else if (!aV(e)) return X;
		let n = function(e) {
			let t = e, n = 1;
			return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
		}(e);
		return Number.isFinite(n) ? n : X;
	},
	checkPattern: aV,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), sV = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function cV(e) {
	return sV.test(e);
}
var lV = cB("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: function(e) {
		if (!cV(e)) return X;
		let t = function(e) {
			let t = e.replace(/_/g, ""), n = 1;
			if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b")) return n * parseInt(t.slice(2), 2);
			if (t.startsWith("0x")) return n * parseInt(t.slice(2), 16);
			if (t.includes(":")) {
				let e = 0;
				for (let n of t.split(":")) e = e * 60 + Number(n);
				return n * e;
			}
			return t !== "0" && t[0] === "0" ? n * parseInt(t, 8) : n * parseInt(t, 10);
		}(e);
		return Number.isFinite(t) ? t : X;
	},
	checkPattern: cV,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), uV = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), dV = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function fV(e) {
	return uV.test(e);
}
var pV = cB("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: function(e) {
		if (!fV(e)) return X;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) || dV.test(e) ? r : X;
	},
	checkPattern: fV,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: function(e) {
		if (isNaN(e)) return ".nan";
		if (e === 1e400) return ".inf";
		if (e === -1e400) return "-.inf";
		if (Object.is(e, -0)) return "-0.0";
		let t = e.toString(10);
		return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
	}
}), mV = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), hV = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function gV(e) {
	return mV.test(e);
}
var _V = cB("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: function(e, t) {
		if (t) {
			if (!hV.test(e)) return X;
			let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
			if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
			if (t === ".nan") return NaN;
			let r = n * parseFloat(t);
			return Number.isFinite(r) ? r : X;
		}
		if (!gV(e)) return X;
		let n = Number(e);
		return Number.isFinite(n) ? n : X;
	},
	checkPattern: gV,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: function(e) {
		if (isNaN(e)) return ".nan";
		if (e === 1e400) return ".inf";
		if (e === -1e400) return "-.inf";
		if (Object.is(e, -0)) return "-0.0";
		let t = e.toString(10);
		return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
	}
}), vV = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), yV = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function bV(e) {
	return vV.test(e);
}
var xV = cB("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: function(e) {
		if (!bV(e)) return X;
		let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = 0;
		if (t.includes(":")) {
			for (let e of t.split(":")) r = r * 60 + Number(e);
			r *= n;
		} else r = n * parseFloat(t);
		return Number.isFinite(r) || yV.test(e) ? r : X;
	},
	checkPattern: bV,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: function(e) {
		if (isNaN(e)) return ".nan";
		if (e === 1e400) return ".inf";
		if (e === -1e400) return "-.inf";
		if (Object.is(e, -0)) return "-0.0";
		let t = e.toString(10);
		return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
	}
}), SV = cB("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : X,
	identify: () => !1
}), CV = /^[A-Za-z0-9+/]*={0,2}$/, wV = cB("tag:yaml.org,2002:binary", {
	resolve: function(e) {
		let t = e.replace(/\s/g, "");
		if (t.length % 4 != 0 || !CV.test(t)) return X;
		let n = atob(t), r = new Uint8Array(n.length);
		for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
		return r;
	},
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: function(e) {
		let t = "";
		for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
		return btoa(t);
	}
}), TV = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), EV = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function eH(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
var tH = cB("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: function(e) {
		let t = TV.exec(e);
		if (t === null && (t = EV.exec(e)), t === null) return X;
		let n = +t[1], r = t[2] - 1, i = +t[3];
		if (!t[4]) {
			let e = eH(n, r, i);
			return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? X : e;
		}
		let a = +t[4], o = +t[5], s = +t[6], c = 0;
		if (a > 23 || o > 59 || s > 59) return X;
		if (t[7]) {
			let e = t[7].slice(0, 3);
			for (; e.length < 3;) e += "0";
			c = +e;
		}
		let l = eH(n, r, i, a, o, s, c);
		if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return X;
		if (t[9]) {
			let e = +t[10], n = +(t[11] || 0);
			if (e > 23 || n > 59) return X;
			let r = (e * 60 + n) * 6e4;
			l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
		}
		return l;
	},
	checkPattern: function(e) {
		return TV.test(e) || EV.test(e);
	},
	identify: (e) => {
		if (!(e instanceof Date)) return !1;
		let t = e.getUTCFullYear();
		return t >= 0 && t <= 9999;
	},
	represent: (e) => e.toISOString()
}), nH = lB("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function rH(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function iH(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var aH = lB("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (rH(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), oH = lB("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = Object.keys(t);
		return n.length === 1 ? (e.push([n[0], t[n[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), sH = uB("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: rH,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == "object" && t) return "object-based map does not support complex keys";
		let r = String(t);
		return r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "";
	},
	has: (e, t) => typeof t == "object" && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
}), cH = uB("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), "") : "cannot resolve a set item",
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
}), lH = class e {
	tags;
	implicitScalarTags;
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	defaultScalarTag;
	defaultSequenceTag;
	defaultMappingTag;
	exact;
	prefix;
	constructor(e) {
		let t = function(e) {
			let t = [];
			for (let n of e) {
				let e = t.length;
				for (let r = 0; r < t.length; r++) {
					let i = t[r];
					if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
						e = r;
						break;
					}
				}
				t[e] = n;
			}
			return t;
		}(e), n = [], r = {
			scalar: Object.create(null),
			sequence: Object.create(null),
			mapping: Object.create(null)
		}, i = {
			scalar: [],
			sequence: [],
			mapping: []
		};
		for (let e of t) {
			if (e.nodeKind === "scalar" && e.implicit) {
				if (e.matchByTagPrefix) throw Error("Implicit scalar tags cannot match by tag prefix");
				n.push(e);
			}
			switch (e.nodeKind) {
				case "scalar":
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case "sequence":
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case "mapping": e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar["tag:yaml.org,2002:str"];
		if (!c) throw Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) {
			let t = n.resolve(e, !1, n.tagName);
			if (t !== X) return {
				value: t,
				tag: n
			};
		}
		let n = this.defaultScalarTag;
		return {
			value: n.resolve(e, !1, n.tagName),
			tag: n
		};
	}
	checkImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) if (n.checkPattern(e)) return n;
		return this.defaultScalarTag;
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, uH = new lH([
	dB,
	nH,
	sH
]);
new lH([
	...uH.tags,
	mB,
	SB,
	oV,
	_V
]);
var dH = new lH([
	...uH.tags,
	pB,
	yB,
	nV,
	pV
]), fH = new lH([
	...uH.tags,
	gB,
	TB,
	lV,
	xV,
	tH,
	SV,
	wV,
	aH,
	oH,
	cH
]).withTags({
	...lV,
	checkPattern: (e) => lV.checkPattern(e) || nV.checkPattern(e)
}, {
	...xV,
	checkPattern: (e) => xV.checkPattern(e) || pV.checkPattern(e)
});
uB("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || rH(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	}
});
var pH = 20, mH = 256;
function hH(e) {
	if (Array.isArray(e)) {
		let t = "";
		for (let n = 0; n < e.length; n++) {
			if (n === pH || t.length === mH) return t + "...";
			let r = e[n];
			if (Array.isArray(r)) return null;
			n > 0 && (t += ",");
			let i = mH - t.length;
			if (r == null) r = "";
			else if (typeof r == "object") {
				let e = Object.prototype.toString.call(r);
				e === "[object Object]" ? r = "[object Object]" : e === "[object Uint8Array]" && (r = "[Binary]");
			}
			let a = String(r);
			if (a.length > i) return t + a.slice(0, i) + "...";
			t += a;
		}
		return t;
	}
	if (typeof e == "object" && e) {
		let t = Object.prototype.toString.call(e);
		if (t === "[object Object]") return "[object Object]";
		if (t === "[object Uint8Array]") return null;
	}
	return String(e);
}
uB("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: rH,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = hH(t);
		return r === null ? Array.isArray(t) ? "nested arrays are not supported inside keys" : "binary keys are not supported" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = hH(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var gH = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function _H(e, t, n, r, i) {
	let a = "", o = "", s = Math.floor(i / 2) - 1;
	return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, "→") + o,
		pos: r - t + a.length
	};
}
function vH(e, t) {
	return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function yH(e, t) {
	let n = "";
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `

${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var bH = class e extends Error {
	reason;
	mark;
	constructor(e, t) {
		super(), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = yH(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${yH(this, e)}`;
	}
	static throwAt(t, n, r, i = "") {
		let a = 0, o = 0;
		for (let e = 0; e < n; e++) {
			let n = t.charCodeAt(e);
			n === 10 ? (a++, o = e + 1) : n === 13 && (a++, t.charCodeAt(e + 1) === 10 && e++, o = e + 1);
		}
		let s = {
			name: i,
			buffer: t,
			position: n,
			line: a,
			column: n - o
		};
		throw s.snippet = function(e, t) {
			if (!e.buffer) return null;
			let n = { ...gH }, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
			for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
			s < 0 && (s = i.length - 1);
			let c = "", l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
			for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
				let r = _H(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
				c = `${" ".repeat(n.indent)}${vH((e.line - t + 1).toString(), l)} | ${r.str}
${c}`;
			}
			let d = _H(e.buffer, i[s], a[s], e.position, u);
			c += `${" ".repeat(n.indent)}${vH((e.line + 1).toString(), l)} | ${d.str}
`, c += `${"-".repeat(n.indent + l + 3 + d.pos)}^
`;
			for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
				let r = _H(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
				c += `${" ".repeat(n.indent)}${vH((e.line + t + 1).toString(), l)} | ${r.str}
`;
			}
			return c.replace(/\n$/, "");
		}(s), new e(r, s);
	}
}, xH = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, Z = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, SH = {
	BLOCK: 1,
	FLOW: 2
}, CH = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
}, wH = -1;
function TH(e) {
	switch (e) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116:
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var EH = Array(256), eU = Array(256);
for (let e = 0; e < 256; e++) EH[e] = +!!TH(e), eU[e] = TH(e);
function tU(e) {
	return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function nU(e) {
	return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 87;
}
function rU(e) {
	return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function iU(e, t, n) {
	let r = 0;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n === 10) r++, t++;
		else if (n === 13) r++, t++, e.charCodeAt(t) === 10 && t++;
		else if (n === 32 || n === 9) t++;
		else break;
	}
	return {
		position: t,
		breaks: r
	};
}
function aU(e) {
	return e === 1 ? " " : "\n".repeat(e - 1);
}
function oU(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = iU(e, i, n);
			r += aU(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, o);
}
function sU(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 39) r += e.slice(a, i) + "'", i += 2, a = o = i;
		else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = iU(e, i, n);
			r += aU(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function cU(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 92) {
			r += e.slice(a, i), i++;
			let t = e.charCodeAt(i);
			if (t === 10 || t === 13) i = iU(e, i, n).position;
			else if (t < 256 && EH[t]) r += eU[t], i++;
			else {
				let n = rU(t), a = 0;
				for (; n > 0; n--) {
					i++;
					let t = nU(e.charCodeAt(i));
					a = (a << 4) + t;
				}
				r += tU(a), i++;
			}
			a = o = i;
		} else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = iU(e, i, n);
			r += aU(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function lU(e, t, n, r, i, a) {
	let o = r < 0 ? 0 : r, s = e.slice(t, n).replace(/\r\n?/g, "\n"), c = s === "" ? [] : (s.endsWith("\n") ? s.slice(0, -1) : s).split("\n"), l = "", u = !1, d = 0, f = !1;
	for (let e of c) {
		let t = 0;
		for (; t < o && e.charCodeAt(t) === 32;) t++;
		if (r < 0 || t >= e.length) {
			d++;
			continue;
		}
		let n = e.slice(o), i = n.charCodeAt(0);
		a ? i === 32 || i === 9 ? (f = !0, l += "\n".repeat(u ? 1 + d : d)) : f ? (f = !1, l += "\n".repeat(d + 1)) : d === 0 ? u && (l += " ") : l += "\n".repeat(d) : l += "\n".repeat(u ? 1 + d : d), l += n, u = !0, d = 0;
	}
	return i === CH.KEEP ? l += "\n".repeat(u ? 1 + d : d) : i !== CH.STRIP && u && (l += "\n"), l;
}
var uU = Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
}), dU = "-#;/?:@&=+$_.~*'()", fU = dU + "!,[]", pU = "0123456789ABCDEF";
function mU(e) {
	return "%" + pU[e >> 4] + pU[e & 15];
}
function hU(e, t) {
	let n = t ? dU : fU, r = "";
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || n.includes(e[t]) ? r += e[t] : (i >= 55296 && i <= 56319 && (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++t) & 1023)), r += i < 128 ? mU(i) : i < 2048 ? mU(192 | i >> 6) + mU(128 | i & 63) : i < 65536 ? mU(224 | i >> 12) + mU(128 | i >> 6 & 63) + mU(128 | i & 63) : mU(240 | i >> 18) + mU(128 | i >> 12 & 63) + mU(128 | i >> 6 & 63) + mU(128 | i & 63));
	}
	return r;
}
function gU(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		if (e.charCodeAt(n) !== 37) {
			t += e[n++];
			continue;
		}
		let r = parseInt(e.slice(n + 1, n + 3), 16);
		if (n += 3, r >= 192) {
			let t = r < 224 ? 1 : r < 240 ? 2 : 3;
			for (r &= (1 << 6 - t) - 1; t-- > 0;) r = r << 6 | parseInt(e.slice(n + 1, n + 3), 16) & 63, n += 3;
		}
		r < 65536 ? t += String.fromCharCode(r) : (r -= 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023));
	}
	return t;
}
function _U(e, t) {
	if (e.startsWith("!<") && e.endsWith(">")) return gU(e.slice(2, -1));
	let n = e.indexOf("!", 1), r = n === -1 ? "!" : e.slice(0, n + 1);
	return gU(t?.[r] ?? uU[r] ?? r) + gU(e.slice(r.length));
}
function vU(e) {
	let t = e;
	return t.charCodeAt(0) === 33 ? (t = t.slice(1), `!${hU(t, !0)}`) : t.slice(0, 18) === "tag:yaml.org,2002:" ? `!!${hU(t.slice(18), !0)}` : `!<${hU(t, !1)}>`;
}
var yU = -1, bU = "tag:yaml.org,2002:merge", xU = {
	filename: "",
	schema: dH,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function SU(e) {
	return "tagStart" in e && e.tagStart !== yU ? e.tagStart : "anchorStart" in e && e.anchorStart !== yU ? e.anchorStart : "valueStart" in e && e.valueStart !== yU ? e.valueStart : "start" in e ? e.start : 0;
}
function CU(e, t) {
	bH.throwAt(e.source, e.position, t, e.filename);
}
function wU(e, t, n, r) {
	try {
		return n.finalize(r);
	} catch (n) {
		if (n instanceof bH) throw n;
		bH.throwAt(e.source, t, n instanceof Error ? n.message : String(n), e.filename);
	}
}
function TU(e, t) {
	let n = function(e, t) {
		if (t.valueStart === wH) return "";
		let { valueStart: n, valueEnd: r } = t;
		if (t.fast) return e.slice(n, r);
		switch (t.style) {
			case Z.SINGLE_QUOTED: return sU(e, n, r);
			case Z.DOUBLE_QUOTED: return cU(e, n, r);
			case Z.LITERAL_BLOCK: return lU(e, n, r, t.indent, t.chomping, !1);
			case Z.FOLDED_BLOCK: return lU(e, n, r, t.indent, t.chomping, !0);
			default: return oU(e, n, r);
		}
	}(e.source, t), r = t.tagStart === yU ? "" : e.source.slice(t.tagStart, t.tagEnd), i = e.schema.defaultScalarTag;
	if (r !== "") {
		if (r === "!") return {
			value: n,
			tag: i
		};
		let t = _U(r, e.tagHandlers), a = e.schema.lookupScalarTag(t);
		if (a) {
			let r = a.resolve(n, !0, t);
			return r === X && CU(e, `cannot resolve a node with !<${t}> explicit tag`), {
				value: r,
				tag: a
			};
		}
		let o = e.schema.lookupMappingTag(t) ?? e.schema.lookupSequenceTag(t);
		if (o) {
			n !== "" && CU(e, `cannot resolve a node with !<${t}> explicit tag`);
			let r = o.create(t);
			return {
				value: o.carrierIsResult ? r : wU(e, e.position, o, r),
				tag: o
			};
		}
		CU(e, `unknown scalar tag !<${t}>`);
	}
	return t.style === Z.PLAIN ? e.schema.resolveImplicitScalarTag(n) : {
		value: i.resolve(n, !1, i.tagName),
		tag: i
	};
}
function EU(e, t, n) {
	let r = t.tagStart === yU ? "" : e.source.slice(t.tagStart, t.tagEnd);
	return r === "" || r === "!" ? n : _U(r, e.tagHandlers);
}
function eW(e) {
	return e.nodeKind === "mapping";
}
function tW(e) {
	e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && CU(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function nW(e, t, n, r) {
	tW(e);
	for (let i of r.keys(n)) {
		if (tW(e), t.tag.has(t.value, i)) continue;
		let a = t.tag.addPair(t.value, i, r.get(n, i));
		a && CU(e, a), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(i);
	}
}
function rW(e, t, n) {
	let r = e.frames[e.frames.length - 1];
	if (r.kind === "document") r.value = t, r.hasValue = !0;
	else if (r.kind === "sequence") {
		eW(n) && e.nodeTags.set(t, n);
		let i = r.tag.addItem(r.value, t, r.index++);
		i && CU(e, i);
	} else if (r.hasKey) {
		let i = r.key;
		r.key = void 0, r.hasKey = !1, function(e, t, n, r, i) {
			if (e.position = t.keyPosition, t.keyIsMerge) {
				if (e.position = t.keyPosition, eW(i)) nW(e, t, r, i);
				else if (i.nodeKind === "sequence" && Array.isArray(r)) {
					r.length > 100 && CU(e, "abnormal merge sequence size");
					for (let n of r) {
						let r = e.nodeTags.get(n);
						r || CU(e, "cannot merge mappings; the provided source object is unacceptable"), nW(e, t, n, r);
					}
				} else CU(e, "cannot merge mappings; the provided source object is unacceptable");
				return;
			}
			!e.json && t.tag.has(t.value, n) && !t.overridable?.has(n) && CU(e, "duplicated mapping key");
			let a = t.tag.addPair(t.value, n, r);
			a && CU(e, a), t.overridable?.delete(n);
		}(e, r, i, t, n);
	} else r.key = t, r.keyPosition = e.position, r.hasKey = !0, r.keyIsMerge = n.tagName === bU;
}
function iW(e, t, n, r, i) {
	if (t.anchorStart !== yU) {
		let a = {
			value: n,
			tag: r,
			isValueFinal: i
		};
		return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), a), a;
	}
	return null;
}
var Q = -1, aW = Object.prototype.hasOwnProperty, oW = 1, sW = 2, cW = 3, lW = 4, uW = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, dW = /[,\[\]{}]/, fW = /^(?:!|!!|![0-9A-Za-z-]+!)$/, pW = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, mW = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`, hW = RegExp(`^(?:${pW})*$`), gW = RegExp(`^(?:${mW})+$`), _W = RegExp(`^(?:!(?:${pW})*|${mW}(?:${pW})*)$`), vW = {
	filename: "",
	maxDepth: 100
};
function yW(e, t, n, r, i, a, o) {
	e.events.push({
		type: xH.SEQUENCE,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function bW(e, t, n, r, i, a, o) {
	e.events.push({
		type: xH.MAPPING,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function xW(e, t) {
	e.events.splice(t.eventsLength, 0, {
		type: xH.MAPPING,
		start: t.position,
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q,
		style: SH.FLOW
	});
}
function SW(e, t, n, r, i, a, o, s, c = CH.CLIP, l = -1, u = !1) {
	e.events.push({
		type: xH.SCALAR,
		valueStart: t,
		valueEnd: n,
		anchorStart: r,
		anchorEnd: i,
		tagStart: a,
		tagEnd: o,
		style: s,
		chomping: c,
		indent: l,
		fast: u
	});
}
function CW(e) {
	e.events.push({ type: xH.POP });
}
function wW(e) {
	SW(e, Q, Q, Q, Q, Q, Q, Z.PLAIN);
}
function TW() {
	return {
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q
	};
}
function EW(e) {
	return {
		position: e.position,
		line: e.line,
		lineStart: e.lineStart,
		lineIndent: e.lineIndent,
		firstTabInLine: e.firstTabInLine,
		eventsLength: e.events.length
	};
}
function eG(e, t) {
	e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function $(e, t) {
	bH.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function tG(e) {
	return e === 10 || e === 13;
}
function nG(e) {
	return e === 9 || e === 32;
}
function rG(e) {
	return nG(e) || tG(e);
}
function iG(e) {
	return e === 0 || rG(e);
}
function aG(e) {
	return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function oG(e) {
	return e >= 48 && e <= 57 ? e - 48 : -1;
}
function sG(e) {
	if (e >= 48 && e <= 57) return e - 48;
	let t = e | 32;
	return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function cG(e) {
	return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function lG(e) {
	return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function uG(e) {
	e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function dG(e, t) {
	let n = 0, r = e.input.charCodeAt(e.position), i = e.position === e.lineStart || rG(e.input.charCodeAt(e.position - 1));
	for (; r !== 0;) {
		for (; nG(r);) i = !0, r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
		if (t && i && r === 35) do
			r = e.input.charCodeAt(++e.position);
		while (!tG(r) && r !== 0);
		if (!tG(r)) break;
		for (uG(e), n++, i = !0, r = e.input.charCodeAt(e.position); r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);
	}
	return n;
}
function fG(e, t = e.position) {
	let n = e.input.charCodeAt(t);
	if ((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2)) {
		let n = e.input.charCodeAt(t + 3);
		return n === 0 || rG(n);
	}
	return !1;
}
function pG(e) {
	e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function mG(e) {
	if (e.position !== e.lineStart) return !1;
	if (fG(e)) return !0;
	if (e.input.charCodeAt(e.position) !== 65279) return !1;
	let t = EW(e);
	pG(e), dG(e, !0);
	let n = e.input.charCodeAt(e.position), r = e.position === e.lineStart && (n === 37 || n === 45 && fG(e));
	return eG(e, t), r;
}
function hG(e) {
	let t = e.input.charCodeAt(e.position);
	for (; t !== 0 && !tG(t);) t = e.input.charCodeAt(++e.position);
}
function gG(e, t, n) {
	let r = uW.exec(e.input.slice(t, n));
	r !== null && (e.position = t + r.index + r[0].length - 1, $(e, "the stream contains non-printable characters"));
}
function _G(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 33) return !1;
	t.tagStart !== Q && $(e, "duplication of a tag property");
	let r = e.position, i = !1, a = !1, o = "!", s = e.input.charCodeAt(++e.position);
	s === 60 ? (i = !0, s = e.input.charCodeAt(++e.position)) : s === 33 && (a = !0, o = "!!", s = e.input.charCodeAt(++e.position));
	let c = e.position, l;
	if (i) {
		for (; s !== 0 && s !== 62;) s = e.input.charCodeAt(++e.position);
		s !== 62 && $(e, "unexpected end of the stream within a verbatim tag"), l = e.input.slice(c, e.position), e.position++;
	} else {
		for (; s !== 0 && !rG(s) && !(n && aG(s));) s === 33 && (a ? $(e, "tag suffix cannot contain exclamation marks") : (o = e.input.slice(c - 1, e.position + 1), fW.test(o) || $(e, "named tag handle cannot contain such characters"), a = !0, c = e.position + 1)), s = e.input.charCodeAt(++e.position);
		l = e.input.slice(c, e.position), dW.test(l) && $(e, "tag suffix cannot contain flow indicator characters");
	}
	return l && !(i ? hW.test(l) : gW.test(l)) && $(e, `tag name cannot contain such characters: ${l}`), !i && o !== "!" && o !== "!!" && !aW.call(e.tagHandlers, o) && $(e, `undeclared tag handle "${o}"`), t.tagStart = r, t.tagEnd = e.position, !0;
}
function vG(e, t) {
	if (e.input.charCodeAt(e.position) !== 38) return !1;
	t.anchorStart !== Q && $(e, "duplication of an anchor property"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !rG(e.input.charCodeAt(e.position)) && !aG(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && $(e, "name of an anchor node must contain at least one character"), t.anchorStart = n, t.anchorEnd = e.position, !0;
}
function yG(e, t) {
	dG(e, !1), e.lineIndent < t && $(e, "deficient indentation");
}
function bG(e, t) {
	let n = e.line;
	dG(e, !0), (e.line > n && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && $(e, "deficient indentation");
}
function xG(e, t, n) {
	if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !iG(e.input.charCodeAt(e.position + 1))) return !1;
	for (yW(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, SH.BLOCK); e.input.charCodeAt(e.position) === 45 && iG(e.input.charCodeAt(e.position + 1));) {
		e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let n = e.line;
		e.position++;
		let r = dG(e, !0) > 0;
		if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && iG(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry"), r && e.lineIndent <= t ? wW(e) : CG(e, t, cW, !1, !0), dG(e, !0), e.lineIndent < t || e.position >= e.length) break;
		e.lineIndent > t && $(e, "bad indentation of a sequence entry"), e.line === n && e.input.charCodeAt(e.position) === 45 && iG(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry");
	}
	return CW(e), !0;
}
function SG(e, t, n, r) {
	let i = !1, a = !1, o = !1, s = !1;
	if (e.firstTabInLine !== -1) return !1;
	let c = e.input.charCodeAt(e.position);
	for (; c !== 0;) {
		!i && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let l = e.input.charCodeAt(e.position + 1), u = e.line;
		if ((c === 63 || c === 58) && iG(l)) o ||= (bW(e, e.position, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, SH.BLOCK), !0), c === 63 ? (i && wW(e), i = a = !0) : (i || (wW(e), a = !0), i = !1), e.position += 1, s = !0;
		else {
			i &&= (wW(e), !1);
			let t = EW(e);
			if (!CG(e, n, sW, !1, !0)) break;
			if (e.line === u) {
				for (c = e.input.charCodeAt(e.position); nG(c);) c = e.input.charCodeAt(++e.position);
				if (c === 58) c = e.input.charCodeAt(++e.position), iG(c) || $(e, "a whitespace character is expected after the key-value separator within a block mapping"), o ||= (e.events.splice(t.eventsLength, 0, {
					type: xH.MAPPING,
					start: t.position,
					anchorStart: r.anchorStart,
					anchorEnd: r.anchorEnd,
					tagStart: r.tagStart,
					tagEnd: r.tagEnd,
					style: SH.BLOCK
				}), !0), a = !0, s = i = !1;
				else if (a) $(e, "expected ':' after a mapping key");
				else return r.anchorStart !== Q || r.tagStart !== Q ? (eG(e, t), !1) : !0;
			} else if (a) $(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
			else return r.anchorStart !== Q || r.tagStart !== Q ? (eG(e, t), !1) : !0;
		}
		if (CG(e, t, lW, !0, s) && (s = !1), i || (s &&= (wW(e), !1)), dG(e, !0), c = e.input.charCodeAt(e.position), (e.line === u || e.lineIndent > t) && c !== 0) $(e, "bad indentation of a mapping entry");
		else if (e.lineIndent < t) break;
	}
	return a ? (i && wW(e), o && CW(e), !0) : !1;
}
function CG(e, t, n, r, i, a = !0) {
	e.depth >= e.maxDepth && $(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
	let o = 1, s = !1, c = !1, l = null, u = TW(), d = n === lW || n === cW, f = d, p = d;
	if (r && dG(e, !0) && (s = !0, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1), o === 1) for (;;) {
		let r = e.input.charCodeAt(e.position);
		if (r !== 33 && r !== 38 || s && o !== 1) break;
		if (s && p && (u.tagStart !== Q || u.anchorStart !== Q)) {
			let n = EW(e), r = t + 1;
			if (SG(e, e.position - e.lineStart, r, u) && e.events[n.eventsLength]?.type === xH.MAPPING) return e.depth--, !0;
			eG(e, n);
		}
		if (s && (r === 33 && u.tagStart !== Q || r === 38 && u.anchorStart !== Q)) break;
		let i = EW(e);
		if (!_G(e, u, n === oW) && !vG(e, u)) break;
		l === null && (l = i), dG(e, !0) ? (s = !0, f = p, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1) : f = !1;
	}
	if (f &&= s || i, o === 1 || n === lW) {
		let r = n === oW || n === sW ? t : t + 1, i = e.position - e.lineStart;
		if (o === 1) {
			if (f && (xG(e, i, u) || SG(e, i, r, u)) || function(e, t, n) {
				let r = e.input.charCodeAt(e.position), i = r === 123, a = e.position, o = !0;
				if (r !== 91 && r !== 123) return !1;
				let s = i ? 125 : 93;
				for (i ? bW(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, SH.FLOW) : yW(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, SH.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0;) {
					bG(e, t);
					let n = e.input.charCodeAt(e.position);
					if (n === s) return e.position++, CW(e), !0;
					o ? n === 44 && $(e, "expected the node content, but found ','") : $(e, "missed comma between flow collection entries");
					let r = !1, a = !1;
					n === 63 && rG(e.input.charCodeAt(e.position + 1)) && (r = a = !0, e.position += 1, bG(e, t));
					let c = e.line, l = EW(e), u = CG(e, t, oW, !1, !0);
					bG(e, t), n = e.input.charCodeAt(e.position), (i || a || e.line === c) && n === 58 ? (r = !0, e.position++, bG(e, t), i || xW(e, l), u || wW(e), CG(e, t, oW, !1, !0) || wW(e), bG(e, t), i || CW(e)) : i && r ? (u || wW(e), wW(e)) : i ? wW(e) : r && (xW(e, l), u || wW(e), wW(e), CW(e)), (n = e.input.charCodeAt(e.position)) === 44 ? (o = !0, e.position++) : o = !1;
				}
				$(e, "unexpected end of the stream within a flow collection");
			}(e, r, u)) c = !0;
			else {
				let t = e.input.charCodeAt(e.position);
				if (l !== null && a && p && !f && t !== 124 && t !== 62) {
					let t = EW(e), n = l.position - l.lineStart;
					eG(e, l), SG(e, n, r, TW()) && e.events[t.eventsLength]?.type === xH.MAPPING ? c = !0 : eG(e, t);
				}
				!c && (d && function(e, t, n) {
					let r = e.input.charCodeAt(e.position), i = CH.CLIP, a = -1, o = !1;
					if (r !== 124 && r !== 62) return !1;
					let s = r === 124 ? Z.LITERAL_BLOCK : Z.FOLDED_BLOCK;
					for (e.position++; e.input.charCodeAt(e.position) !== 0;) {
						let n = e.input.charCodeAt(e.position), r = oG(n);
						if (n === 43 || n === 45) i !== CH.CLIP && $(e, "repeat of a chomping mode identifier"), i = n === 43 ? CH.KEEP : CH.STRIP, e.position++;
						else if (r >= 0) r === 0 && $(e, "bad explicit indentation width of a block scalar; it cannot be less than one"), o && $(e, "repeat of an indentation width identifier"), a = t + r - 1, o = !0, e.position++;
						else break;
					}
					let c = !1;
					for (; nG(e.input.charCodeAt(e.position));) c = !0, e.position++;
					c && e.input.charCodeAt(e.position) === 35 && hG(e), tG(e.input.charCodeAt(e.position)) ? uG(e) : e.input.charCodeAt(e.position) !== 0 && $(e, "a line break is expected");
					let l = o ? a : -1, u = 0, d = e.position, f = e.position;
					for (; e.input.charCodeAt(e.position) !== 0;) {
						let n = e.position, r = 0;
						for (; e.input.charCodeAt(n + r) === 32;) r++;
						let i = e.input.charCodeAt(n + r);
						if (i === 0) {
							l >= 0 ? r > l && (f = n + r) : r > 0 && (f = n + r);
							break;
						}
						if (mG(e)) break;
						if (!o && l === -1 && tG(i) && (u = Math.max(u, r)), !o && l === -1 && !tG(i) && (i === 9 && r < t && (e.position = n + r, $(e, "tab characters must not be used in indentation")), r >= t && r < u && (e.position = n + r, $(e, "bad indentation of a mapping entry"))), l === -1 && i !== 0 && !tG(i) && r < t) {
							e.lineIndent = r, e.position = n + r;
							break;
						}
						!o && i !== 0 && !tG(i) && l === -1 && (l = r);
						let a = l === -1 ? t + 1 : l;
						if (i !== 0 && !tG(i) && r < a) {
							e.lineIndent = r, e.position = n + r;
							break;
						}
						hG(e), f = e.position, tG(e.input.charCodeAt(e.position)) && (uG(e), f = e.position);
					}
					return gG(e, d, f), SW(e, d, f, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, s, i, l), !0;
				}(e, r, u) || function(e, t, n) {
					if (e.input.charCodeAt(e.position) !== 39) return !1;
					e.position++;
					let r = e.position, i = !0;
					for (; e.input.charCodeAt(e.position) !== 0;) {
						let a = e.input.charCodeAt(e.position);
						if (a === 39) {
							if (e.input.charCodeAt(e.position + 1) === 39) {
								i = !1, e.position += 2;
								continue;
							}
							let t = e.position;
							return e.position++, SW(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.SINGLE_QUOTED, CH.CLIP, -1, i), !0;
						}
						tG(a) ? (i = !1, yG(e, t)) : e.position === e.lineStart && fG(e) ? $(e, "unexpected end of the document within a single quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
					}
					$(e, "unexpected end of the stream within a single quoted scalar");
				}(e, r, u) || function(e, t, n) {
					if (e.input.charCodeAt(e.position) !== 34) return !1;
					e.position++;
					let r = e.position, i = !0;
					for (; e.input.charCodeAt(e.position) !== 0;) {
						let a = e.input.charCodeAt(e.position);
						if (a === 34) {
							let t = e.position;
							return e.position++, SW(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.DOUBLE_QUOTED, CH.CLIP, -1, i), !0;
						}
						if (a === 92) {
							i = !1;
							let n = e.position, r = e.input.charCodeAt(++e.position);
							if (tG(r)) yG(e, t);
							else if (lG(r)) e.position++;
							else {
								let t = cG(r), i = 0;
								for (t === 0 && $(e, "unknown escape sequence"); t-- > 0;) {
									e.position++;
									let t = sG(e.input.charCodeAt(e.position));
									t < 0 && $(e, "expected hexadecimal character"), i = i * 16 + t;
								}
								i > 1114111 && (e.position = n, $(e, "expected a valid Unicode code point")), e.position++;
							}
						} else tG(a) ? (i = !1, yG(e, t)) : e.position === e.lineStart && fG(e) ? $(e, "unexpected end of the document within a double quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
					}
					$(e, "unexpected end of the stream within a double quoted scalar");
				}(e, r, u) || function(e, t) {
					if (e.input.charCodeAt(e.position) !== 42) return !1;
					(t.anchorStart !== Q || t.tagStart !== Q) && $(e, "alias node should not have any properties"), e.position++;
					let n = e.position;
					for (; e.input.charCodeAt(e.position) !== 0 && !rG(e.input.charCodeAt(e.position)) && !aG(e.input.charCodeAt(e.position));) e.position++;
					return e.position === n && $(e, "name of an alias node must contain at least one character"), function(e, t, n) {
						e.events.push({
							type: xH.ALIAS,
							anchorStart: t,
							anchorEnd: n
						});
					}(e, n, e.position), !0;
				}(e, u) || function(e, t, n, r) {
					if (!function(e, t) {
						let n = e.input.charCodeAt(e.position), r = t === oW;
						if (n === 0 || rG(n) || n === 35 || n === 38 || n === 42 || n === 33 || n === 124 || n === 62 || n === 39 || n === 34 || n === 37 || n === 64 || n === 96 || aG(n)) return !1;
						if (n === 63 || n === 45) {
							let t = e.input.charCodeAt(e.position + 1);
							if (iG(t) || r && aG(t)) return !1;
						}
						return !0;
					}(e, n)) return !1;
					let i = e.position, a = e.position, o = e.input.charCodeAt(e.position), s = n === oW, c = !1;
					for (; o !== 0 && !mG(e);) {
						if (o === 58) {
							let t = e.input.charCodeAt(e.position + 1);
							if (iG(t) || s && aG(t)) break;
						} else if (o === 35) {
							if (rG(e.input.charCodeAt(e.position - 1))) break;
						} else if (s && aG(o)) break;
						else if (tG(o)) {
							let n = e.position, r = e.line, i = e.lineStart, a = e.lineIndent;
							if (dG(e, !1), e.lineIndent >= t) {
								c = !0, o = e.input.charCodeAt(e.position);
								continue;
							}
							e.position = n, e.line = r, e.lineStart = i, e.lineIndent = a;
							break;
						}
						nG(o) || (a = e.position + 1), o = e.input.charCodeAt(++e.position);
					}
					return a !== i && (gG(e, i, a), SW(e, i, a, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, Z.PLAIN, CH.CLIP, -1, !c), !0);
				}(e, r, n, u)) && (c = !0);
			}
		} else o === 0 && (c = f && xG(e, i, u));
	}
	return d &&= !c, !c && (u.anchorStart !== Q || u.tagStart !== Q || d) && (SW(e, Q, Q, u.anchorStart, u.anchorEnd, u.tagStart, u.tagEnd, Z.PLAIN), c = !0), e.depth--, c || u.anchorStart !== Q || u.tagStart !== Q;
}
function wG(e) {
	if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
	e.position++;
	let t = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !rG(e.input.charCodeAt(e.position));) e.position++;
	let n = e.input.slice(t, e.position), r = [];
	for (n.length === 0 && $(e, "directive name must not be less than one character in length"); e.input.charCodeAt(e.position) !== 0 && !tG(e.input.charCodeAt(e.position));) {
		for (; nG(e.input.charCodeAt(e.position));) e.position++;
		if (e.input.charCodeAt(e.position) === 35 || tG(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
		let t = e.position;
		for (; e.input.charCodeAt(e.position) !== 0 && !rG(e.input.charCodeAt(e.position));) e.position++;
		r.push(e.input.slice(t, e.position));
	}
	if (tG(e.input.charCodeAt(e.position)) && uG(e), n === "YAML") {
		e.directives.some((e) => e.kind === "yaml") && $(e, "duplication of %YAML directive"), r.length !== 1 && $(e, "YAML directive accepts exactly one argument");
		let t = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
		t === null && $(e, "ill-formed argument of the YAML directive"), parseInt(t[1], 10) !== 1 && $(e, "unacceptable YAML version of the document"), e.directives.push({
			kind: "yaml",
			version: r[0]
		});
	} else if (n === "TAG") {
		r.length !== 2 && $(e, "TAG directive accepts exactly two arguments");
		let [t, n] = r;
		fW.test(t) || $(e, "ill-formed tag handle (first argument) of the TAG directive"), aW.call(e.tagHandlers, t) && $(e, `there is a previously declared suffix for "${t}" tag handle`), _W.test(n) || $(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagHandlers[t] = n, e.directives.push({
			kind: "tag",
			handle: t,
			prefix: n
		});
	}
	return !0;
}
function TG(e) {
	e.directives = [], e.tagHandlers = Object.create(null);
	let t = !1;
	for (dG(e, !0); wG(e);) t = !0, dG(e, !0);
	let n = !1, r = !1, i = !0;
	if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && iG(e.input.charCodeAt(e.position + 3))) {
		n = !0;
		let t = e.line;
		e.position += 3, dG(e, !0), i = e.line > t;
	} else t && $(e, "directives end mark is expected");
	let a = e.events.length;
	if (!n && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && fG(e)) {
		let t = e.line;
		e.position += 3, dG(e, !0), e.line === t && e.position < e.length && $(e, "end of the stream or a document separator is expected");
		return;
	}
	if (function(e, t, n) {
		e.events.push({
			type: xH.DOCUMENT,
			explicitStart: t,
			explicitEnd: n,
			directives: e.directives
		});
	}(e, n, !1), CG(e, e.lineIndent - 1, lW, !1, i, i) || wW(e), dG(e, !0), e.position === e.lineStart && fG(e) && (r = e.input.charCodeAt(e.position) === 46)) {
		let t = e.line;
		e.position += 3, dG(e, !0), e.line === t && e.position < e.length && $(e, "end of the stream or a document separator is expected");
	}
	let o = e.events[a];
	o?.type === xH.DOCUMENT && (o.explicitEnd = r), CW(e), !r && e.position < e.length && !mG(e) && $(e, "end of the stream or a document separator is expected");
}
var EG = {
	...vW,
	...xU
};
function eK(e, t = {}) {
	let n = {
		...EG,
		...t
	}, r = String(e), i = Object.keys(vW), a = Object.keys(xU);
	return function(e, t) {
		let n = {
			...xU,
			...t,
			events: e,
			documents: [],
			eventIndex: 0,
			position: 0,
			frames: [],
			anchors: /* @__PURE__ */ new Map(),
			nodeTags: /* @__PURE__ */ new Map(),
			tagHandlers: Object.create(null),
			totalMergeKeys: 0,
			aliasCount: 0
		};
		for (; n.eventIndex < n.events.length;) {
			let e = n.events[n.eventIndex++];
			switch (n.position = SU(e), e.type) {
				case xH.DOCUMENT:
					n.anchors = /* @__PURE__ */ new Map(), n.nodeTags = /* @__PURE__ */ new Map(), n.aliasCount = 0, n.tagHandlers = Object.create(null);
					for (let t of e.directives) t.kind === "tag" && (n.tagHandlers[t.handle] = t.prefix);
					n.frames.push({
						kind: "document",
						position: n.position,
						value: void 0,
						hasValue: !1
					});
					break;
				case xH.SCALAR: {
					let { value: t, tag: r } = TU(n, e);
					iW(n, e, t, r, !0), rW(n, t, r);
					break;
				}
				case xH.SEQUENCE: {
					let t = EU(n, e, "tag:yaml.org,2002:seq"), r = n.schema.lookupSequenceTag(t);
					r || CU(n, `unknown sequence tag !<${t}>`);
					let i = r.create(t), a = iW(n, e, i, r, r.carrierIsResult);
					n.frames.push({
						kind: "sequence",
						position: n.position,
						value: i,
						tag: r,
						anchor: a,
						index: 0
					});
					break;
				}
				case xH.MAPPING: {
					let t = EU(n, e, "tag:yaml.org,2002:map"), r = n.schema.lookupMappingTag(t);
					r || CU(n, `unknown mapping tag !<${t}>`);
					let i = r.create(t), a = iW(n, e, i, r, r.carrierIsResult);
					n.frames.push({
						kind: "mapping",
						position: n.position,
						value: i,
						tag: r,
						anchor: a,
						key: void 0,
						keyPosition: n.position,
						hasKey: !1,
						keyIsMerge: !1,
						overridable: null
					});
					break;
				}
				case xH.ALIAS: {
					n.maxAliases !== -1 && ++n.aliasCount > n.maxAliases && CU(n, `aliases exceeded maxAliases (${n.maxAliases})`);
					let t = n.source.slice(e.anchorStart, e.anchorEnd), r = n.anchors.get(t);
					r || CU(n, `unidentified alias "${t}"`), r.isValueFinal || CU(n, `recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`), rW(n, r.value, r.tag);
					break;
				}
				case xH.POP: {
					let e = n.frames.pop();
					if (e.kind === "mapping" && e.hasKey && (n.position = e.keyPosition, CU(n, "incomplete mapping pair in event stream")), e.kind === "document") n.documents.push(e.value);
					else {
						let t = e.tag.carrierIsResult ? e.value : wU(n, e.position, e.tag, e.value);
						e.anchor && (e.anchor.value = t, e.anchor.isValueFinal = !0), rW(n, t, e.tag);
					}
				}
			}
		}
		return n.documents;
	}(function(e, t) {
		let n = e.length, r = {
			...vW,
			...t,
			input: `${e}\0`,
			length: n,
			position: 0,
			line: 0,
			lineStart: 0,
			lineIndent: 0,
			firstTabInLine: -1,
			depth: 0,
			directives: [],
			tagHandlers: Object.create(null),
			events: []
		}, i = e.indexOf("\0");
		for (i !== -1 && bH.throwAt(e, i, "null byte is not allowed in input", r.filename); r.position < r.length && (pG(r), dG(r, !0), !(r.position >= r.length));) {
			let e = r.position;
			TG(r), r.position === e && $(r, "can not read a document");
		}
		return r.events;
	}(r, iH(n, i)), {
		...iH(n, a),
		source: r
	});
}
var tK = Symbol("INVALID");
function nK(e, t) {
	if (!e.noRefs && typeof t == "object" && t) {
		let n = e.refs.get(t);
		if (n) return n.anchor === void 0 && (n.anchor = `ref_${e.refCounter++}`), {
			kind: "alias",
			anchor: n.anchor
		};
	}
	let n = function(e, t) {
		for (let n = 0, r = e.representTypes.length; n < r; n += 1) {
			let { tag: r, implicitTag: i } = e.representTypes[n];
			if (r.identify(t)) {
				let e;
				return e = r.matchByTagPrefix ? r.representTagName(t) : r.tagName, {
					tag: r,
					tagName: e,
					implicitTag: i
				};
			}
		}
		return null;
	}(e, t);
	if (!n) {
		if (t === void 0 || e.skipInvalid) return tK;
		throw new bH(`unacceptable kind of an object to dump ${Object.prototype.toString.call(t)}`);
	}
	let { tag: r, tagName: i, implicitTag: a } = n, o = a ? i : vU(i);
	if (r.nodeKind === "scalar") return {
		kind: "scalar",
		tag: o,
		tagged: !a,
		style: Z.PLAIN,
		value: r.represent(t)
	};
	if (r.nodeKind === "sequence") {
		let n = r.represent(t), i = {
			kind: "sequence",
			tag: o,
			tagged: !a,
			style: SH.BLOCK,
			items: []
		};
		e.noRefs || e.refs.set(t, i);
		for (let t = 0, r = n.length; t < r; t += 1) {
			let r = nK(e, n[t]);
			r === tK && n[t] === void 0 && (r = nK(e, null)), r !== tK && i.items.push(r);
		}
		return i;
	}
	let s = r.represent(t), c = {
		kind: "mapping",
		tag: o,
		tagged: !a,
		style: SH.BLOCK,
		items: []
	};
	e.noRefs || e.refs.set(t, c);
	for (let [t, n] of s) {
		let r = nK(e, t);
		if (r === tK) continue;
		let i = nK(e, n);
		i !== tK && c.items.push({
			key: r,
			value: i
		});
	}
	return c;
}
function rK(e, t, n = {}) {
	let r = nK({
		representTypes: function(e) {
			let t = new Set([
				e.defaultScalarTag,
				e.defaultSequenceTag,
				e.defaultMappingTag
			].filter((e) => e !== void 0)), n = e.implicitScalarTags, r = e.tags.filter((e) => !(e.nodeKind === "scalar" && e.implicit) && !t.has(e)), i = e.tags.filter((e) => t.has(e));
			return [
				...n.map((e) => ({
					tag: e,
					implicitTag: !0
				})),
				...r.map((e) => ({
					tag: e,
					implicitTag: !1
				})),
				...i.map((e) => ({
					tag: e,
					implicitTag: !0
				}))
			];
		}(t),
		noRefs: n.noRefs ?? !1,
		skipInvalid: n.skipInvalid ?? !1,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, e);
	return [{
		contents: r === tK ? null : r,
		directives: []
	}];
}
var iK = Symbol("visit:break"), aK = Symbol("visit:skip");
function oK(e, t, n) {
	let r = t(e, n);
	if (r === iK) return !0;
	if (r === aK) return !1;
	let i = n.depth + 1;
	switch (e.kind) {
		case "sequence":
			for (let n of e.items) if (oK(n, t, {
				depth: i,
				parent: e,
				isKey: !1
			})) return !0;
			break;
		case "mapping": for (let { key: n, value: r } of e.items) if (oK(n, t, {
			depth: i,
			parent: e,
			isKey: !0
		}) || oK(r, t, {
			depth: i,
			parent: e,
			isKey: !1
		})) return !0;
	}
	return !1;
}
function sK(e, t) {
	for (let n of e) if (n.contents && oK(n.contents, t, {
		depth: 0,
		parent: null,
		isKey: !1
	})) return;
}
function cK(e, t) {
	return !!(e & 1 << t);
}
var lK = {
	applyQuoteFlowKeysOption: function(e) {
		e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === Z.PLAIN && (e.style = Z.DOUBLE_QUOTED);
	},
	doubleQuoteForInvisibles: function(e) {
		e.style === Z.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
	},
	doubleQuoteWhitespaceOnly: function(e) {
		e.style === Z.PLAIN && /^\s+$/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
	},
	applyForceQuotesOption: function(e) {
		e.presenterOptions.forceQuotes && (e.isKey || e.style !== Z.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? Z.DOUBLE_QUOTED : uK(e)));
	},
	tryLongOrMultilineAsBlock: function(e) {
		if (e.style !== Z.PLAIN || e.isKey) return;
		let t = e.node.value, n = t.indexOf("\n") !== -1;
		if (!cK(e.allowedStylesMask, Z.LITERAL_BLOCK)) {
			n && (e.style = Z.DOUBLE_QUOTED);
			return;
		}
		let r = e.presenterOptions.lineWidth;
		if (r === -1) {
			n && (e.style = Z.LITERAL_BLOCK);
			return;
		}
		let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
		for (; a <= t.length;) {
			let e = t.length, n = t.indexOf("\n", a);
			n !== -1 && (e = n);
			let r = t.slice(a, e);
			if (r.length > i && r[0] !== " " && / [^ \t]/.test(r) && (o = !0), n === -1) break;
			a = n + 1;
		}
		o ? e.style = Z.FOLDED_BLOCK : n && (e.style = Z.LITERAL_BLOCK);
	},
	forbidRootBlockScalarWithIndentIndicator: function(e) {
		e.parent === null && (e.style === Z.LITERAL_BLOCK || e.style === Z.FOLDED_BLOCK) && /^\n* /.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
	},
	quoteInvalidPlain: function(e) {
		e.style === Z.PLAIN && !cK(e.allowedStylesMask, Z.PLAIN) && (e.style = uK(e));
	},
	fallbackToDoubleQuoted: function(e) {
		cK(e.allowedStylesMask, e.style) || (e.style = Z.DOUBLE_QUOTED);
	}
};
function uK(e) {
	return e.presenterOptions.quoteStyle === "single" && cK(e.allowedStylesMask, Z.SINGLE_QUOTED) ? Z.SINGLE_QUOTED : Z.DOUBLE_QUOTED;
}
function dK(e, t) {
	return e | 1 << t;
}
var fK = "[ \\t]", pK = "(?:(?!(?:[\\n\\r]|\\uFEFF))[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}])", mK = `(?:(?!${fK})${pK})`, hK = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", gK = "[-?:,\\[\\]{}#&*!|>'\"%@`]", _K = `(?:(?![,\\[\\]{}])${mK})`, vK = `(?:(?:(?!${gK})${mK})|[?:-](?=${mK}))`, yK = `(?:(?:(?!${gK})${mK})|[?:-](?=${_K}))`, bK = `(?:(?:(?![:#])${mK})|:(?=${mK}))#*`, xK = `(?:(?:(?![:#])${_K})|:(?=${_K}))#*`, SK = `(?:${fK}*${bK})*`, CK = `(?:${fK}*${xK})*`, wK = `${vK}#*${SK}`, TK = `${yK}#*${CK}`, EK = `\\n+${bK}${SK}`, eq = `\\n+${xK}${CK}`, tq = `${wK}(?:${EK})*`, nq = `${TK}(?:${eq})*`, rq = RegExp(`^(?:${tq})$`, "u"), iq = RegExp(`^(?:${nq})$`, "u"), aq = RegExp(`^(?:${wK})$`, "u"), oq = RegExp(`^(?:${TK})$`, "u"), sq = RegExp(`^(?:${hK})*$`, "u"), cq = RegExp(`^(?:${hK}|\\n)*$`, "u"), lq = RegExp(`^(?:${pK}|\\n)*$`, "u"), uq = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/, dq = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function fq(e) {
	return _q(e.node.value, e.shiftOfContent);
}
function pq(e) {
	return `'${_q(e.node.value, e.shiftOfContent).replace(/'/g, "''")}'`;
}
function mq(e) {
	let t = e.node.value;
	return "|" + yq(t, e.shiftOfParent, e.shiftOfContent) + bq(vq(t, e.shiftOfContent));
}
function hq(e) {
	let t = e.node.value, n = e.presenterOptions.lineWidth, r = 1e400;
	return n !== -1 && (r = Math.max(Math.min(n, 40), n - e.shiftOfContent)), ">" + yq(t, e.shiftOfParent, e.shiftOfContent) + bq(vq(function(e, t) {
		let n = /(\n+)([^\n]*)/g, r = e.indexOf("\n");
		r === -1 && (r = e.length), n.lastIndex = r;
		let i = Sq(e.slice(0, r), t), a = e[0] === "\n" || xq(e[0]), o, s;
		for (; s = n.exec(e);) {
			let e = s[1], n = s[2];
			o = n !== "" && xq(n[0]), i += e + (!a && !o && n !== "" ? "\n" : "") + Sq(n, t), a = o;
		}
		return i;
	}(t, r), e.shiftOfContent));
}
function gq(e) {
	return `"${e.node.value.replace(Cq, wq)}"`;
}
function _q(e, t) {
	let n = e.indexOf("\n");
	if (n === -1) return e;
	let r = " ".repeat(t), i = e.slice(0, n), a = /(\n+)([^\n]*)/g, o;
	for (a.lastIndex = n; o = a.exec(e);) {
		let e = o[1].length, t = o[2];
		i += "\n".repeat(e + 1) + r + t;
	}
	return i;
}
function vq(e, t) {
	let n = " ".repeat(t), r = 0, i = "", a = e.length;
	for (; r < a;) {
		let t, o = e.indexOf("\n", r);
		o === -1 ? (t = e.slice(r), r = a) : (t = e.slice(r, o + 1), r = o + 1), t.length && t !== "\n" && (i += n), i += t;
	}
	return i;
}
function yq(e, t, n) {
	let r = function(e) {
		return /^\n* /.test(e);
	}(e) ? String(n - t) : "", i = e[e.length - 1] === "\n";
	return `${r}${i && (e[e.length - 2] === "\n" || e === "\n") ? "+" : i ? "" : "-"}
`;
}
function bq(e) {
	return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
}
function xq(e) {
	return e === " " || e === "	";
}
function Sq(e, t) {
	if (e === "" || xq(e[0])) return e;
	let n = / [^ \t]/g, r, i = 0, a, o = 0, s = 0, c = "";
	for (; r = n.exec(e);) (s = r.index) - i > t && (a = o > i ? o : s, c += `
${e.slice(i, a)}`, i = a + 1), o = s;
	return c += "\n", e.length - i > t && o > i ? c += `${e.slice(i, o)}
${e.slice(o + 1)}` : c += e.slice(i), c.slice(1);
}
var Cq = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function wq(e) {
	switch (e) {
		case "\0": return "\\0";
		case "\x07": return "\\a";
		case "\b": return "\\b";
		case "	": return "\\t";
		case "\n": return "\\n";
		case "\v": return "\\v";
		case "\f": return "\\f";
		case "\r": return "\\r";
		case "\x1B": return "\\e";
		case "\"": return "\\\"";
		case "\\": return "\\\\";
		case "": return "\\N";
		case "\xA0": return "\\_";
		case "\u2028": return "\\L";
		case "\u2029": return "\\P";
	}
	let t = e.charCodeAt(0), n = t.toString(16).toUpperCase();
	return t <= 255 ? `\\x${"0".repeat(2 - n.length)}${n}` : `\\u${"0".repeat(4 - n.length)}${n}`;
}
var Tq = 10, Eq = {
	indent: 2,
	seqNoIndent: !1,
	seqInlineFirst: !0,
	lineWidth: 80,
	flowBracketPadding: !1,
	flowSkipCommaSpace: !1,
	flowSkipColonSpace: !1,
	quoteFlowKeys: !1,
	quoteStyle: "single",
	forceQuotes: !1,
	scalarStyleRules: Object.keys(lK).map((e) => Reflect.get(lK, e)),
	tagBeforeAnchor: !1
};
function eJ(e, t) {
	return `
${" ".repeat(e.indent * t)}`;
}
function tJ(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = rJ(e, t + 1, n.items[a], n, {
			block: !0,
			compact: e.seqInlineFirst,
			isblockseq: !0
		}).text;
		r && i === "" || (i += eJ(e, t)), o === "" || Tq === o.charCodeAt(0) ? i += "-" : i += "- ", i += o;
	}
	return i;
}
function nJ(e, t, n) {
	return t.kind === "alias" || t.tagged || t.anchor !== void 0 || e.indent < 2 && n > 0;
}
function rJ(e, t, n, r, i) {
	if (n.kind === "alias") return e.openEnded = !1, {
		text: `*${n.anchor}`,
		noBody: !1
	};
	let { block: a = !1, iskey: o = !1, isblockseq: s = !1 } = i, c = i.compact ?? !1, l = n.anchor !== void 0;
	nJ(e, n, t) && (c = !1);
	let u, d = n.tagged, f = a && (n.kind === "mapping" || n.kind === "sequence") && n.style === SH.BLOCK && n.items.length !== 0;
	if (n.kind === "mapping") u = f ? function(e, t, n, r) {
		let i = "";
		for (let a = 0, o = n.items.length; a < o; a += 1) {
			let o = "";
			r && i === "" || (o += eJ(e, t));
			let { key: s, value: c } = n.items[a], l = (s.kind === "mapping" || s.kind === "sequence") && s.style === SH.BLOCK && s.items.length !== 0 || s.kind === "scalar" && (s.style === Z.LITERAL_BLOCK || s.style === Z.FOLDED_BLOCK), u = l ? rJ(e, t + 1, s, n, {
				block: !0,
				compact: !0,
				isblockseq: !nJ(e, s, t + 1)
			}) : rJ(e, t + 1, s, n, {
				block: !0,
				compact: !0,
				iskey: !0
			}), d = u.text, f = s.kind === "scalar" && s.value.indexOf("\n") !== -1, p = d.length > 1024 && /^[\s\S]{1025}/u.test(d), m = l || f || p;
			m && (d && Tq === d.charCodeAt(0) ? o += "?" : o += "? "), o += d, m && (o += eJ(e, t));
			let h = rJ(e, t + 1, c, n, {
				block: !0,
				compact: m,
				isblockseq: m && !nJ(e, c, t + 1)
			}).text, g = s.kind === "scalar" && u.noBody && (s.tagged || s.anchor !== void 0), _ = !m && (s.kind === "alias" || g) ? " " : "";
			h === "" || Tq === h.charCodeAt(0) ? o += `${_}:` : o += `${_}: `, o += h, i += o;
		}
		return i;
	}(e, t, n, c) : function(e, t, n) {
		let r = "";
		for (let { key: i, value: a } of n.items) {
			let o = "";
			r !== "" && (o += `,${e.flowSkipCommaSpace ? "" : " "}`);
			let s = rJ(e, t, i, n, { iskey: !0 }), c = s.text, l = rJ(e, t, a, n, {}).text, u = e.flowSkipColonSpace || l === "" ? "" : " ", d = i.kind === "scalar" && s.noBody && (i.tagged || i.anchor !== void 0), f = i.kind === "alias" || d ? " " : "";
			o += `${c}${f}:${u}${l}`, r += o;
		}
		let i = e.flowBracketPadding && r !== "" ? " " : "";
		return `{${i}${r}${i}}`;
	}(e, t, n);
	else if (n.kind === "sequence") u = f ? e.seqNoIndent && !s && t > 0 ? tJ(e, t - 1, n, c) : tJ(e, t, n, c) : function(e, t, n) {
		let r = "";
		for (let i = 0, a = n.items.length; i < a; i += 1) {
			let a = rJ(e, t, n.items[i], n, {}).text;
			i > 0 && (r += `,${e.flowSkipCommaSpace ? "" : " "}`), r += a;
		}
		let i = e.flowBracketPadding && n.items.length > 0 ? " " : "";
		return `[${i}${r}${i}]`;
	}(e, t, n);
	else {
		let i = function(e, t, n, r, i, a) {
			return {
				node: t,
				parent: n,
				level: r,
				isKey: i,
				flowOnly: a,
				shiftOfParent: r === 0 ? -1 : e.indent * (r - 1),
				shiftOfContent: e.indent * Math.max(1, r),
				shiftOfFirstLine: i && !a ? e.indent * (r - 1) : r === 0 ? 0 : e.indent * r,
				presenterOptions: e,
				allowedStylesMask: 0,
				style: t.style
			};
		}(e, n, r, t, o, !a);
		{
			let e = dK(0, Z.DOUBLE_QUOTED);
			(function(e) {
				let t = e.node.value;
				if (t === "" && !e.node.tagged && e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName) return !1;
				if (t !== "") {
					if (!(e.isKey ? e.flowOnly ? oq : aq : e.flowOnly ? iq : rq).test(t) || e.shiftOfFirstLine === 0 && uq.test(t)) return !1;
					if (e.shiftOfContent === 0) {
						let e = t.indexOf("\n");
						if (e !== -1) {
							let n = t.slice(e + 1);
							if (dq.test(n)) return !1;
						}
					}
				}
				let n = e.presenterOptions.schema.checkImplicitScalarTag(t).tagName;
				return !(!e.node.tagged && n !== e.node.tag || !e.node.tagged && t === "=" && n === e.presenterOptions.schema.defaultScalarTag.tagName);
			})(i) && (e = dK(e, Z.PLAIN)), function(e) {
				let t = e.node.value;
				if (!(e.isKey ? sq : cq).test(t) || /[ \t]\n|\n[ \t]/.test(t)) return !1;
				if (!e.isKey && e.shiftOfContent === 0) {
					let e = t.indexOf("\n");
					if (e !== -1 && dq.test(t.slice(e + 1))) return !1;
				}
				return !0;
			}(i) && (e = dK(e, Z.SINGLE_QUOTED)), function(e) {
				if (e.flowOnly || !lq.test(e.node.value)) return !1;
				let t = e.shiftOfContent - e.shiftOfParent;
				return !(t < 1 || t > 9 && /^\n* /.test(e.node.value) || e.shiftOfContent === 0 && dq.test(e.node.value));
			}(i) && (e = dK(dK(e, Z.LITERAL_BLOCK), Z.FOLDED_BLOCK)), i.allowedStylesMask = e;
		}
		for (let t of e.scalarStyleRules) t(i);
		u = function(e) {
			switch (e.style) {
				case Z.PLAIN: return fq(e);
				case Z.SINGLE_QUOTED: return pq(e);
				case Z.LITERAL_BLOCK: return mq(e);
				case Z.FOLDED_BLOCK: return hq(e);
				case Z.DOUBLE_QUOTED: return gq(e);
			}
		}(i), e.openEnded = (i.style === Z.LITERAL_BLOCK || i.style === Z.FOLDED_BLOCK) && (n.value === "\n" || n.value.endsWith("\n\n")), d = n.tagged || u === "" && i.flowOnly && r?.kind === "sequence" && !l || i.style !== Z.PLAIN && n.tag !== e.defaultScalarTagName;
	}
	n.kind !== "mapping" && n.kind !== "sequence" || f || (e.openEnded = !1), f && c && t > 0 && e.indent > 2 && (u = `${" ".repeat(e.indent - 2)}${u}`);
	let p = u === "", m = u;
	if (d || l) {
		let t = [], r = d ? function(e) {
			return e.tagged ? e.tag : vU(e.tag);
		}(n) : null, i = l ? `&${n.anchor}` : null;
		e.tagBeforeAnchor ? (r !== null && t.push(r), i !== null && t.push(i)) : (i !== null && t.push(i), r !== null && t.push(r));
		let a = u === "" || u.charCodeAt(0) === Tq ? "" : " ";
		m = `${t.join(" ")}${a}${u}`;
	}
	return {
		text: m,
		noBody: p
	};
}
function iJ(e) {
	return (e.kind === "sequence" || e.kind === "mapping") && e.style === SH.BLOCK && e.items.length !== 0 && !e.tagged && e.anchor === void 0;
}
function aJ(e) {
	let t = "";
	for (let n of e.directives) {
		if (n.kind === "yaml") {
			t += `%YAML ${n.version}
`;
			continue;
		}
		let { handle: e, prefix: r } = n;
		t += `%TAG ${e} ${r}
`;
	}
	return t;
}
var oJ = {
	...Eq,
	schema: fH,
	skipInvalid: !1,
	noRefs: !1,
	flowLevel: -1,
	sortKeys: !1,
	transform: () => {}
};
function sJ(e, t) {
	let n = String(e), r = String(t);
	return n < r ? -1 : +(n > r);
}
function cJ(e, t = {}) {
	let n = {
		...oJ,
		...t
	}, r = rK(e, n.schema, {
		noRefs: n.noRefs,
		skipInvalid: n.skipInvalid
	});
	return n.sortKeys && function(e, t) {
		for (let n of e) {
			let e = /* @__PURE__ */ new Map();
			if (sK([n], (n) => {
				n.kind !== "alias" && n.anchor !== void 0 && e.set(n.anchor, n), n.kind === "mapping" && n.items.sort((e, n) => t(e.key.kind === "scalar" ? e.key.value : "", n.key.kind === "scalar" ? n.key.value : ""));
			}), e.size === 0) continue;
			function r(t) {
				if (t.anchor !== void 0) {
					let n = e.get(t.anchor);
					if (!n) return {
						kind: "alias",
						anchor: t.anchor
					};
					e.delete(t.anchor), t = n;
				}
				if (t.kind === "sequence") for (let e = 0; e < t.items.length; e++) t.items[e] = r(t.items[e]);
				else if (t.kind === "mapping") for (let e of t.items) e.key = r(e.key), e.value = r(e.value);
				return t;
			}
			n.contents &&= r(n.contents);
		}
	}(r, n.sortKeys === !0 ? sJ : n.sortKeys), n.flowLevel >= 0 && sK(r, (e, t) => {
		if (!(t.depth < n.flowLevel)) return (e.kind === "sequence" || e.kind === "mapping") && (e.style = SH.FLOW), aK;
	}), n.transform(r), function(e, t) {
		let n = function(e) {
			let t = {
				...Eq,
				...e
			};
			return t.flowSkipColonSpace && (t.quoteFlowKeys = !0), {
				...t,
				defaultScalarTagName: t.schema.defaultScalarTag.tagName,
				openEnded: !1
			};
		}(t), r = "", i = !1;
		for (let t = 0; t < e.length; t += 1) {
			let a = e[t];
			n.openEnded = !1;
			let o = aJ(a), s = o !== "", c = a.explicitStart || s || t > 0 && !i;
			if (r += o, a.contents === null) c && (r += "---\n");
			else if (c) {
				let e = rJ(n, 0, a.contents, null, {
					block: !0,
					compact: !0
				}).text, t = e === "" ? "" : s || iJ(a.contents) ? "\n" : " ";
				r += `---${t}${e}
`;
			} else r += rJ(n, 0, a.contents, null, {
				block: !0,
				compact: !0
			}).text + "\n";
			(i = a.explicitEnd || n.openEnded) && (r += "...\n");
		}
		return r;
	}(r, {
		...iH(n, Object.keys(Eq)),
		schema: n.schema
	});
}
xH.DOCUMENT, xH.SEQUENCE, xH.MAPPING, xH.SCALAR, xH.ALIAS, xH.POP, Z.PLAIN, Z.SINGLE_QUOTED, Z.DOUBLE_QUOTED, Z.LITERAL_BLOCK, Z.FOLDED_BLOCK, SH.BLOCK, SH.FLOW, CH.CLIP, CH.STRIP, CH.KEEP;
// src/fsm-parser.ts
var lJ = "*";
function uJ(e, t) {
	if (t === "json") return JSON.parse(e);
	let n = function(e, t) {
		let n = eK(e, t);
		if (n.length === 0) throw new bH("expected a document, but the input is empty");
		if (n.length === 1) return n[0];
		throw new bH("expected a single document in the stream, but found more");
	}(e);
	if (n === void 0) throw Error("YAML document is empty");
	return n;
}
function dJ(e, t) {
	return t === "json" ? JSON.stringify(e, null, 2) : cJ(e, {
		indent: 2,
		lineWidth: 100,
		noRefs: !0
	});
}
function fJ(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function pJ(e) {
	if (!fJ(e)) return {
		config: null,
		issues: [{
			errorKey: "invalid_schema",
			path: "$",
			message: "Schema must be a JSON/YAML object"
		}]
	};
	let t = [], n = null, r = e.state;
	if (!fJ(r)) t.push({
		errorKey: "no_state_or_status",
		path: "state",
		message: "Schema does not have a valid 'state' mapping"
	});
	else {
		let e = r.status;
		typeof e != "string" || !e.trim() ? t.push({
			errorKey: "no_state_or_status",
			path: "state.status",
			message: "Schema does not specify a non-empty 'state.status'"
		}) : e === lJ ? t.push({
			errorKey: "no_state_or_status",
			path: "state.status",
			message: "Initial 'state.status' cannot be wildcard '*'"
		}) : n = e;
	}
	let i = /* @__PURE__ */ new Set(), a = [], o = {}, s = {}, c = e.transitions;
	if (!fJ(c) || Object.keys(c).length === 0) t.push({
		errorKey: "no_transitions",
		path: "transitions",
		message: "Schema must define a non-empty 'transitions' mapping"
	});
	else {
		n !== null && !(n in c) && i.add(n);
		for (let [e, n] of Object.entries(c)) {
			if (!e.trim()) {
				t.push({
					errorKey: "invalid_transitions",
					path: `transitions.${JSON.stringify(e)}`,
					message: `State name ${JSON.stringify(e)} under 'transitions' must be a non-empty string`
				});
				continue;
			}
			if (!fJ(n)) {
				t.push({
					errorKey: "invalid_transitions",
					path: `transitions.${e}`,
					message: `Transitions for state '${e}' must be a mapping`
				});
				continue;
			}
			let r = e === lJ;
			r || i.add(e);
			for (let [c, l] of Object.entries(n)) if (!c.trim()) t.push({
				errorKey: "invalid_transitions",
				path: `transitions.${e}.${JSON.stringify(c)}`,
				message: `Trigger name ${JSON.stringify(c)} in state '${e}' must be a non-empty string`
			});
			else if (c === "timeout") {
				if (r) {
					t.push({
						errorKey: "invalid_timeout",
						path: "transitions.*.timeout",
						message: "Timeout is not supported on wildcard '*' transitions"
					});
					continue;
				}
				if (!fJ(l)) {
					t.push({
						errorKey: "invalid_timeout",
						path: `transitions.${e}.timeout`,
						message: `Timeout in state '${e}' must be a mapping with 'after' and 'to'`
					});
					continue;
				}
				let n = l.after, a = typeof n == "number" && Number.isFinite(n) && n > 0;
				a || t.push({
					errorKey: "invalid_timeout",
					path: `transitions.${e}.timeout.after`,
					message: `Timeout 'after' in state '${e}' must be a positive number (got ${JSON.stringify(n)})`
				});
				let s = l.to, c = typeof s == "string" && !!s.trim() && s !== lJ;
				c || t.push({
					errorKey: "invalid_timeout",
					path: `transitions.${e}.timeout.to`,
					message: `Timeout 'to' in state '${e}' must be a non-empty, non-wildcard string (got ${JSON.stringify(s)})`
				}), a && c && (o[e] = {
					after: n,
					to: s
				}, i.add(s));
			} else l === null || typeof l == "string" && !l.trim() || (typeof l != "string" || l === lJ ? t.push({
				errorKey: "invalid_transitions",
				path: `transitions.${e}.${c}`,
				message: `Destination for trigger '${c}' in state '${e}' must be a non-wildcard state name, empty string, or null`
			}) : (i.add(l), r ? s[c] = l : a.push({
				source: e,
				trigger: c,
				dest: l
			})));
		}
		let e = Object.keys(o).length > 0, r = Object.keys(s).length > 0, l = t.some((e) => e.path.startsWith("transitions"));
		a.length !== 0 || e || r || l || t.push({
			errorKey: "no_transitions",
			path: "transitions",
			message: "Schema must define at least one transition or timeout"
		});
	}
	return t.length > 0 || n === null ? {
		config: null,
		issues: t
	} : {
		config: {
			initial: n,
			states: Array.from(i),
			transitions: a,
			timeouts: o,
			wildcards: s
		},
		issues: []
	};
}
var mJ = (
// src/editor.ts
function() {
	let e = JSON.parse(JSON.stringify(sB)), t = e.$defs?.timeoutRule?.properties;
	return t?.after && (t.after = {
		type: "number",
		minimum: 0,
		exclusiveMinimum: !0,
		description: t.after.description
	}), e;
})(), hJ = mv.define([
	{
		tag: [
			U.propertyName,
			U.definition(U.propertyName),
			U.attributeName,
			U.labelName
		],
		color: "var(--codemirror-property, #9cdcfe)",
		fontWeight: "600"
	},
	{
		tag: [U.string],
		color: "var(--codemirror-string, #f0c674)"
	},
	{
		tag: [U.number],
		color: "var(--codemirror-number, #ffab70)"
	},
	{
		tag: [
			U.bool,
			U.null,
			U.atom,
			U.keyword
		],
		color: "var(--codemirror-atom, #c5a5ff)",
		fontWeight: "600"
	},
	{
		tag: [U.comment],
		color: "var(--codemirror-comment, var(--secondary-text-color, #9e9e9e))",
		fontStyle: "italic"
	},
	{
		tag: [
			U.punctuation,
			U.separator,
			U.bracket,
			U.brace,
			U.squareBracket
		],
		color: "var(--primary-text-color, #e1e1e1)"
	}
]), gJ = mv.define([
	{
		tag: [
			U.propertyName,
			U.definition(U.propertyName),
			U.attributeName,
			U.labelName
		],
		color: "var(--codemirror-property, #005a9e)",
		fontWeight: "600"
	},
	{
		tag: [U.string],
		color: "var(--codemirror-string, #7a3e00)"
	},
	{
		tag: [U.number],
		color: "var(--codemirror-number, #8f2d56)"
	},
	{
		tag: [
			U.bool,
			U.null,
			U.atom,
			U.keyword
		],
		color: "var(--codemirror-atom, #5e2b97)",
		fontWeight: "600"
	},
	{
		tag: [U.comment],
		color: "var(--codemirror-comment, var(--secondary-text-color, #616161))",
		fontStyle: "italic"
	},
	{
		tag: [
			U.punctuation,
			U.separator,
			U.bracket,
			U.brace,
			U.squareBracket
		],
		color: "var(--primary-text-color, #212121)"
	}
]);
function _J(e) {
	return [B.theme({
		"&": {
			height: "100%",
			minHeight: "360px",
			fontSize: "13px",
			backgroundColor: "var(--code-editor-background-color, var(--card-background-color, " + (e ? "#1c1c1c" : "#ffffff") + "))",
			color: "var(--primary-text-color, " + (e ? "#e1e1e1" : "#212121") + ")"
		},
		".cm-content": { caretColor: "var(--primary-color, #03a9f4)" },
		".cm-scroller": {
			fontFamily: "var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)",
			lineHeight: "1.55"
		},
		".cm-gutters": {
			backgroundColor: "var(--secondary-background-color, " + (e ? "#242424" : "#f5f5f5") + ")",
			color: "var(--secondary-text-color, " + (e ? "#a8a8a8" : "#616161") + ")",
			borderRight: "1px solid var(--divider-color, #444444)"
		},
		".cm-activeLine": { backgroundColor: e ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)" },
		".cm-activeLineGutter": { backgroundColor: e ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.08)" },
		"&.cm-focused .cm-selectionBackground, .cm-selectionBackground": { backgroundColor: e ? "rgba(66, 165, 245, 0.35)" : "rgba(3, 169, 244, 0.25)" },
		"&.cm-focused .cm-cursor": {
			borderLeftColor: "var(--primary-color, #03a9f4)",
			borderLeftWidth: "2px"
		},
		".cm-tooltip": {
			backgroundColor: "var(--card-background-color, " + (e ? "#282828" : "#ffffff") + ")",
			color: "var(--primary-text-color, " + (e ? "#e1e1e1" : "#212121") + ")",
			border: "1px solid var(--divider-color, #555555)"
		},
		".cm-tooltip-autocomplete ul li[aria-selected]": {
			backgroundColor: "var(--primary-color, #03a9f4)",
			color: "var(--text-primary-color, #ffffff)"
		},
		".cm-diagnostic-error": { borderLeft: "3px solid var(--error-color, #ff5252)" }
	}, { dark: e }), function(e, t) {
		let n = [yv], r;
		return e instanceof mv && (e.module && n.push(B.styleModule.of(e.module)), r = e.themeType), r ? n.push(hv.computeN([B.darkTheme], (t) => t.facet(B.darkTheme) == (r == "dark") ? [e] : [])) : n.push(hv.of(e)), n;
	}(e ? hJ : gJ)];
}
var vJ = class {
	constructor(e) {
		this.modeCompartment = new _r(), this.themeCompartment = new _r(), this.suppressUpdate = !1, this.format = e.format, this.dark = !!e.dark, this.onUpdate = e.onUpdate;
		let t = t5((e) => {
			let t = e.state.doc.toString();
			try {
				let { issues: e } = pJ(uJ(t, this.format)), n = e.find((e) => e.errorKey === "no_transitions");
				if (!n) return [];
				let r = t.indexOf("transitions");
				return [{
					from: r >= 0 ? r : 0,
					to: r >= 0 ? r + 11 : Math.min(1, t.length),
					severity: "error",
					message: n.message
				}];
			} catch (e) {
				if (this.format === "yaml") {
					let n = e instanceof Error ? e.message : "Invalid YAML";
					return [{
						from: 0,
						to: Math.min(1, t.length),
						severity: "error",
						message: n
					}];
				}
				return [];
			}
		}), n = gi.create({
			doc: e.initialDoc,
			extensions: [
				t_(),
				i_,
				u3(),
				nh(),
				gi.transactionFilter.of((e) => {
					if (!e.docChanged || !e.isUserEvent("input.type") && !e.isUserEvent("input.complete")) return e;
					let t = e.startState.languageDataAt("indentOnInput", e.startState.selection.main.head);
					if (!t.length) return e;
					let n = e.newDoc, { head: r } = e.newSelection.main, i = n.lineAt(r);
					if (r > i.from + dv) return e;
					let a = n.sliceString(i.from, r);
					if (!t.some((e) => e.test(a))) return e;
					let { state: o } = e, s = -1, c = [];
					for (let { head: e } of o.selection.ranges) {
						let t = o.doc.lineAt(e);
						if (t.from == s) continue;
						s = t.from;
						let n = ev(o, t.from);
						if (n == null) continue;
						let r = /^\s*/.exec(t.text)[0], i = E0(o, n);
						r != i && c.push({
							from: t.from,
							to: t.from + r.length,
							insert: i
						});
					}
					return c.length ? [e, {
						changes: c,
						sequential: !0
					}] : e;
				}),
				ny(),
				b4(),
				uh,
				C5(),
				mm.of([
					...fx,
					...E3,
					...x4,
					px
				]),
				this.themeCompartment.of(_J(this.dark)),
				this.modeCompartment.of(this.buildModeExtension(this.format)),
				t,
				B.updateListener.of((e) => {
					e.docChanged && !this.suppressUpdate && this.emitSnapshot(e.state.doc.toString());
				})
			]
		});
		this.view = new B({
			state: n,
			parent: e.parent,
			root: e.root
		}), this.emitSnapshot(e.initialDoc);
	}
	buildModeExtension(e) {
		return e === "json" ? (
		// node_modules/codemirror-json-schema/dist/json/bundled.js
		function(e) {
			return [
				new S0(ak),
				t5((e) => {
					try {
						JSON.parse(e.state.doc.toString());
					} catch (t) {
						if (!(t instanceof SyntaxError)) throw t;
						let n = ik(t, e.state.doc);
						return [{
							from: n,
							message: t.message,
							severity: "error",
							to: n
						}];
					}
					return [];
				}),
				t5(function(e) {
					let t = new TL(e);
					return (e) => t.doValidation(e);
				}(), { needsRefresh: CL }),
				ak.data.of({ autocomplete: gL() }),
				tg((
				// node_modules/codemirror-json-schema/dist/features/hover.js
				function(e) {
					let t = new tR(e);
					return async function(e, n, r) {
						return t.doHover(e, n, r);
					};
				})()),
				C7(e)
			];
		})(mJ) : (
		// node_modules/codemirror-json-schema/dist/yaml/bundled.js
		function(e) {
			return [
				new S0(oB),
				t5((
				// node_modules/codemirror-json-schema/dist/yaml/validation.js
				function(e) {
					let t = new TL(Object.assign({
						jsonParser: cL,
						mode: G.YAML
					}, e));
					return (e) => t.doValidation(e);
				})(), { needsRefresh: CL }),
				oB.data.of({ autocomplete: nR() }),
				tg((
				// node_modules/codemirror-json-schema/dist/yaml/hover.js
				function(e) {
					let t = new tR(Object.assign(Object.assign({}, e), {
						parser: sL.parse,
						mode: G.YAML
					}));
					return async function(e, n, r) {
						return t.doHover(e, n, r);
					};
				})()),
				C7(e)
			];
		})(mJ);
	}
	emitSnapshot(e) {
		try {
			let { config: t, issues: n } = pJ(uJ(e, this.format));
			this.onUpdate({
				text: e,
				issues: n,
				parsedConfig: t,
				syntaxError: null
			});
		} catch (t) {
			let n = t instanceof Error ? t.message : String(t);
			this.onUpdate({
				text: e,
				issues: [],
				parsedConfig: null,
				syntaxError: n
			});
		}
	}
	getDoc() {
		return this.view.state.doc.toString();
	}
	setDoc(e) {
		this.suppressUpdate = !0;
		try {
			this.view.dispatch({ changes: {
				from: 0,
				to: this.view.state.doc.length,
				insert: e
			} });
		} finally {
			this.suppressUpdate = !1;
		}
		this.emitSnapshot(e);
	}
	setFormat(e, t) {
		this.format = e, this.suppressUpdate = !0;
		try {
			this.view.dispatch({
				effects: this.modeCompartment.reconfigure(this.buildModeExtension(e)),
				...t === void 0 ? {} : { changes: {
					from: 0,
					to: this.view.state.doc.length,
					insert: t
				} }
			});
		} finally {
			this.suppressUpdate = !1;
		}
		this.emitSnapshot(this.view.state.doc.toString());
	}
	setDarkMode(e) {
		e !== this.dark && (this.dark = e, this.view.dispatch({ effects: this.themeCompartment.reconfigure(_J(e)) }));
	}
	destroy() {
		this.view.destroy();
	}
}, 
// src/state-machine-panel.ts
yJ = class extends ht {
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: { type: Boolean },
			route: { attribute: !1 },
			_entries: { state: !0 },
			_selectedEntryId: { state: !0 },
			_format: { state: !0 },
			_issues: { state: !0 },
			_syntaxError: { state: !0 },
			_parsedConfig: { state: !0 },
			_loading: { state: !0 },
			_reloading: { state: !0 },
			_saving: { state: !0 },
			_dirty: { state: !0 },
			_status: { state: !0 }
		};
	}
	constructor() {
		super(), this._loadedOnce = !1, this.narrow = !1, this._entries = [], this._selectedEntryId = "", this._format = "yaml", this._issues = [], this._syntaxError = null, this._parsedConfig = null, this._loading = !0, this._reloading = !1, this._saving = !1, this._dirty = !1, this._status = null;
	}
	static {
		this.styles = g`
    :host {
      display: block;
      min-height: 100%;
      background-color: var(--primary-background-color, #fafafa);
      color: var(--primary-text-color, #212121);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
      box-sizing: border-box;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .page {
      max-width: 1400px;
      margin: 0 auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .header-card,
    .workspace-card {
      background-color: var(--card-background-color, #ffffff);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      overflow: hidden;
    }

    .toolbar {
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }

    .toolbar-left,
    .toolbar-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
    }

    .title {
      font-size: 16px;
      font-weight: 600;
      margin: 0;
    }

    .hint-bar {
      padding: 8px 16px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      background-color: var(--secondary-background-color, #f5f5f5);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    select {
      background-color: var(--card-background-color, #ffffff);
      color: var(--primary-text-color, #212121);
      border: 1px solid var(--divider-color, #cccccc);
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 13px;
    }

    .segmented {
      display: inline-flex;
      border: 1px solid var(--divider-color, #cccccc);
      border-radius: 6px;
      overflow: hidden;
    }

    .segmented button {
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #727272);
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }

    .segmented button.active {
      background-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
    }

    .btn {
      border: 1px solid var(--divider-color, #cccccc);
      background-color: var(--card-background-color, #ffffff);
      color: var(--primary-text-color, #212121);
      border-radius: 6px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }

    .btn.primary {
      background-color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      border: 1px solid currentColor;
    }

    .badge.valid {
      color: var(--success-color, #4caf50);
    }

    .badge.invalid {
      color: var(--error-color, #db4437);
    }

    .status-banner {
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      border: 1px solid;
    }

    .status-banner.success {
      border-color: var(--success-color, #4caf50);
      color: var(--success-color, #4caf50);
      background-color: var(--card-background-color, #ffffff);
    }

    .status-banner.error {
      border-color: var(--error-color, #db4437);
      color: var(--error-color, #db4437);
      background-color: var(--card-background-color, #ffffff);
    }

    .split {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }

    @media (max-width: 960px) {
      .split {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .pane {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .pane + .pane {
      border-left: 1px solid var(--divider-color, #e0e0e0);
    }

    @media (max-width: 960px) {
      .pane + .pane {
        border-left: none;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
    }

    .pane-header {
      padding: 8px 14px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .editor-host {
      flex: 1;
      min-height: 360px;
      max-height: 520px;
      overflow: auto;
    }

    .problems {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background-color: var(--secondary-background-color, #f5f5f5);
      padding: 10px 14px;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-height: 150px;
      overflow: auto;
    }

    .problem-item {
      color: var(--error-color, #db4437);
      font-family: var(
        --code-font-family,
        ui-monospace,
        SFMono-Regular,
        Menlo,
        monospace
      );
    }

    .diagram-wrap {
      flex: 1;
      min-height: 360px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .diagram-wrap svg {
      width: 100%;
      height: auto;
      max-height: 440px;
    }

    .diagram-footer {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background-color: var(--secondary-background-color, #f5f5f5);
      padding: 10px 14px;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .empty-state {
      padding: 36px 20px;
      text-align: center;
      color: var(--secondary-text-color, #727272);
      font-size: 14px;
    }
  `;
	}
	connectedCallback() {
		super.connectedCallback(), this.hass && !this._loadedOnce && this._loadEntries();
	}
	updated(e) {
		if (e.has("hass") && this.hass && !this._loadedOnce && this._loadEntries(), e.has("hass") && this._editor && this._editor.setDarkMode(this._isDarkMode()), e.has("route") && this._entries.length > 0) {
			let e = this._entryIdFromLocation();
			e && e !== this._selectedEntryId && this._entries.some((t) => t.entry_id === e) && (this._selectedEntryId = e, this._status = null, this._syncEditorToSelected());
		}
		this._entries.length > 0 && !this._editor && this._mountEditor();
	}
	_entryIdFromLocation() {
		return new URLSearchParams(window.location.search).get("entry_id");
	}
	_updateLocationEntryId(e) {
		let t = new URL(window.location.href);
		t.searchParams.set("entry_id", e), window.history.replaceState(null, "", t.toString());
	}
	_isDarkMode() {
		return typeof this.hass?.themes?.darkMode == "boolean" ? this.hass.themes.darkMode : !!window.matchMedia?.("(prefers-color-scheme: dark)").matches;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._editor?.destroy(), this._editor = void 0;
	}
	async _loadEntries() {
		if (!this.hass) return;
		let e = !this._loadedOnce;
		this._loadedOnce = !0, e ? this._loading = !0 : this._reloading = !0;
		try {
			let e = await this.hass.callWS({ type: "state_machine/list_entries" });
			this._entries = e.entries ?? [];
			let t = this._entryIdFromLocation();
			t && this._entries.some((e) => e.entry_id === t) ? this._selectedEntryId = t : this._entries.length > 0 && !this._entries.some((e) => e.entry_id === this._selectedEntryId) && (this._selectedEntryId = this._entries[0].entry_id), this._dirty = !1, this._status = null, this._loading = !1, await this.updateComplete, this._mountEditor(), this._syncEditorToSelected();
		} catch (e) {
			this._loading = !1, this._status = {
				kind: "error",
				text: e instanceof Error ? e.message : "Failed to load entries"
			};
		} finally {
			this._reloading = !1;
		}
	}
	_mountEditor() {
		if (this._editor) return;
		let e = this.shadowRoot?.querySelector("#editor-host");
		if (!e || !this.shadowRoot) return;
		let t = this._selectedEntry(), n = t ? dJ(t.schema, this._format) : "";
		this._editor = new vJ({
			parent: e,
			root: this.shadowRoot,
			initialDoc: n,
			format: this._format,
			dark: this._isDarkMode(),
			onUpdate: (e) => {
				this._issues = e.issues, this._syntaxError = e.syntaxError, this._parsedConfig = e.parsedConfig, this._dirty = !0;
			}
		}), this._dirty = !1;
	}
	_selectedEntry() {
		return this._entries.find((e) => e.entry_id === this._selectedEntryId);
	}
	_syncEditorToSelected() {
		let e = this._selectedEntry();
		e && this._editor && (this._editor.setDoc(dJ(e.schema, this._format)), this._dirty = !1);
	}
	_onEntrySelected(e) {
		let t = e.target;
		this._selectedEntryId = t.value, this._status = null, this._updateLocationEntryId(t.value), this._syncEditorToSelected();
	}
	_onFormatChange(e) {
		if (e !== this._format && this._editor) try {
			let t = dJ(uJ(this._editor.getDoc(), this._format), e), n = this._dirty;
			this._format = e, this._editor.setFormat(e, t), this._dirty = n, this._status = null;
		} catch {
			this._status = {
				kind: "error",
				text: "Fix syntax errors before switching between YAML and JSON."
			};
		}
	}
	async _onSave() {
		if (!this.hass || !this._editor || !this._selectedEntryId) return;
		let e = this._selectedEntry(), t;
		if (e) {
			try {
				t = uJ(this._editor.getDoc(), this._format);
			} catch (e) {
				this._status = {
					kind: "error",
					text: e instanceof Error ? e.message : "Invalid configuration syntax"
				};
				return;
			}
			this._saving = !0, this._status = null;
			try {
				let n = await this.hass.callWS({
					type: "state_machine/save_schema",
					entry_id: this._selectedEntryId,
					schema: t
				});
				this._entries = this._entries.map((e) => e.entry_id === n.entry_id ? {
					...e,
					schema: n.schema
				} : e), this._dirty = !1, this._status = {
					kind: "success",
					text: `Saved ${e.title}${e.entity_id ? ` (${e.entity_id})` : ""}.`
				};
			} catch (e) {
				this._status = {
					kind: "error",
					text: e instanceof Error ? e.message : "Failed to save State Machine configuration"
				};
			} finally {
				this._saving = !1;
			}
		}
	}
	render() {
		let e = +!!this._syntaxError + this._issues.length, t = e === 0 && this._parsedConfig !== null, n = this._selectedEntry();
		return D`
      <div class="page">
        ${this._status ? D`<div class="status-banner ${this._status.kind}">
              ${this._status.text}
            </div>` : O}

        <div class="header-card">
          <div class="toolbar">
            <div class="toolbar-left">
              <h1 class="title">State Machine Editor</h1>

              ${this._entries.length > 0 ? D`
                    <select
                      aria-label="Select State Machine helper"
                      .value=${this._selectedEntryId}
                      @change=${this._onEntrySelected}
                    >
                      ${this._entries.map((e) => D`
                          <option value=${e.entry_id}>
                            ${e.title}${e.entity_id ? ` (${e.entity_id})` : ""}
                          </option>
                        `)}
                    </select>

                    <div class="segmented" role="group" aria-label="Editor format">
                      <button
                        class=${this._format === "yaml" ? "active" : ""}
                        @click=${() => this._onFormatChange("yaml")}
                      >
                        YAML
                      </button>
                      <button
                        class=${this._format === "json" ? "active" : ""}
                        @click=${() => this._onFormatChange("json")}
                      >
                        JSON
                      </button>
                    </div>

                    <span class="badge ${t ? "valid" : "invalid"}">
                      ${t ? "Valid schema" : `${e} error${e === 1 ? "" : "s"}`}
                    </span>
                  ` : O}
            </div>

            <div class="toolbar-right">
              <button
                class="btn"
                ?disabled=${this._loading || this._reloading || this._saving}
                @click=${() => void this._loadEntries()}
              >
                Reload
              </button>
              <button
                class="btn primary"
                ?disabled=${!n || !t || !this._dirty || this._saving}
                @click=${() => void this._onSave()}
              >
                ${this._saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>

          <div class="hint-bar">
            <span>
              Create new State Machine helpers under Settings -> Devices &amp;
              Services -> Helpers.
            </span>
            <span>Live validation powered by fsm.schema.json</span>
          </div>
        </div>

        <div class="workspace-card">
          ${this._loading ? D`<div class="empty-state">Loading State Machine helpers...</div>` : this._entries.length === 0 ? D`<div class="empty-state">
                  No State Machine helpers configured yet. Create one in Settings
                  -> Devices &amp; Services -> Helpers first.
                </div>` : D`
                  <div class="split">
                    <div class="pane">
                      <div class="pane-header">
                        <span>Configuration (${this._format.toUpperCase()})</span>
                        <span>${this._dirty ? "Unsaved changes" : "Saved"}</span>
                      </div>
                      <div id="editor-host" class="editor-host"></div>
                      <div class="problems">
                        <strong>Problems (${e})</strong>
                        ${this._syntaxError ? D`<div class="problem-item">
                              Syntax: ${this._syntaxError}
                            </div>` : O}
                        ${this._issues.map((e) => D`
                            <div class="problem-item">
                              ${e.path}: ${e.message}
                            </div>
                          `)}
                        ${e === 0 ? D`<div>No schema issues detected.</div>` : O}
                      </div>
                    </div>

                    <div class="pane">
                      <div class="pane-header">
                        <span>State Diagram (Read-Only Preview)</span>
                        <span>
                          ${n?.entity_id ?? n?.title ?? ""}
                        </span>
                      </div>
                      <div class="diagram-wrap">
                        ${yt(function(e) {
			if (!e || e.states.length === 0) return "<svg viewBox=\"0 0 580 380\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"State machine diagram placeholder\">\n      <text x=\"290\" y=\"190\" text-anchor=\"middle\" fill=\"var(--secondary-text-color, #888)\" font-size=\"13\">\n        Fix schema errors to preview the state diagram\n      </text>\n    </svg>";
			let { states: t, initial: n, transitions: r, timeouts: i, wildcards: a } = e, o = t.length, s = o <= 2 ? 140 : Math.min(210, 120 + o * 16), c = o <= 2 ? 40 : Math.min(125, 72 + o * 10), l = {};
			t.forEach((e, t) => {
				let n = -Math.PI / 2 + 2 * Math.PI * t / o;
				l[e] = {
					x: o === 1 ? 290 : 290 + s * Math.cos(n),
					y: o === 1 ? 202 : 202 + c * Math.sin(n)
				};
			});
			let u = [...r.map((e) => ({
				from: e.source,
				to: e.dest,
				label: e.trigger,
				kind: "trigger"
			})), ...Object.entries(i).map(([e, t]) => ({
				from: e,
				to: t.to,
				label: `${t.after}s`,
				kind: "timeout"
			}))], d = {}, f = u.map((e) => {
				let t = l[e.from], n = l[e.to];
				if (!t || !n) return "";
				let r = e.kind === "timeout" ? "var(--warning-color, #ff9800)" : "var(--primary-color, #03a9f4)", i = e.kind === "timeout" ? "stroke-dasharray=\"5,4\"" : "", a = e.kind === "timeout" ? "url(#sm-arrow-timeout)" : "url(#sm-arrow-trigger)", o = bt(e.label);
				if (e.from === e.to) {
					let n = t.x, s = t.y - 40, c = Math.max(42, e.label.length * 7.5 + 14);
					return `
          <g>
            <path d="M ${t.x - 16} ${t.y - 16} C ${t.x - 32} ${t.y - 56}, ${t.x + 32} ${t.y - 56}, ${t.x + 16} ${t.y - 18}"
                  fill="none" stroke="${r}" stroke-width="1.75" ${i} marker-end="${a}" />
            <rect x="${n - c / 2}" y="${s - 18}" width="${c}" height="17" rx="4"
                  fill="var(--card-background-color, #fff)" stroke="var(--divider-color, #ccc)" />
            <text x="${n}" y="${s - 6}" text-anchor="middle" fill="${r}" font-size="12" font-family="monospace">${o}</text>
          </g>
        `;
				}
				let s = `${e.from}->${e.to}`, c = d[s] = (d[s] ?? 0) + 1, f = u.some((t) => t.from === e.to && t.to === e.from), p = n.x - t.x, m = n.y - t.y, h = Math.hypot(p, m) || 1, g = p / h, _ = m / h, v = -_, y = t.x + g * 28, b = t.y + _ * 28, x = n.x - g * 32, S = n.y - _ * 32, C = (f ? 24 : 0) + (c - 1) * 22, ee = (y + x) / 2 + v * C, te = (b + S) / 2 + g * C, ne = Math.max(38, e.label.length * 7.5 + 14);
				return `
        <g>
          <path d="M ${y} ${b} Q ${ee} ${te} ${x} ${S}"
                fill="none" stroke="${r}" stroke-width="1.75" ${i} marker-end="${a}" />
          <rect x="${ee - ne / 2}" y="${te - 9}" width="${ne}" height="17" rx="4"
                fill="var(--card-background-color, #fff)" stroke="var(--divider-color, #ccc)" />
          <text x="${ee}" y="${te + 4}" text-anchor="middle" fill="${r}" font-size="12" font-family="monospace">${o}</text>
        </g>
      `;
			}).join(""), p = Object.entries(a);
			return `<svg viewBox="0 0 580 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="State machine diagram">
    <defs>
      <marker id="sm-arrow-trigger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary-color, #03a9f4)" />
      </marker>
      <marker id="sm-arrow-timeout" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning-color, #ff9800)" />
      </marker>
    </defs>
  ${p.length > 0 ? (() => {
				let e = `* rules: ${p.map(([e, t]) => `${e} -> ${t}`).join(", ")}`;
				return `
            <g transform="translate(12, 12)">
              <rect width="${Math.min(556, Math.max(160, e.length * 7.2 + 20))}" height="24" rx="6"
                    fill="var(--card-background-color, #fff)" stroke="var(--primary-color, #03a9f4)" />
              <text x="10" y="16" fill="var(--primary-color, #03a9f4)" font-size="12" font-family="monospace">${bt(e)}</text>
            </g>
          `;
			})() : ""}${f}${t.map((e) => {
				let t = l[e], r = e === n, i = Math.max(76, e.length * 8.2 + 22), a = r ? "var(--success-color, #4caf50)" : "var(--divider-color, #888)", o = r ? 2.25 : 1.5, s = bt(e);
				return `
        <g transform="translate(${t.x}, ${t.y})">
          <rect x="${-i / 2}" y="-17" width="${i}" height="34" rx="9"
                fill="var(--card-background-color, #fff)" stroke="${a}" stroke-width="${o}" />
          <text x="0" y="4" text-anchor="middle" fill="var(--primary-text-color, #111)" font-size="12" font-weight="600" font-family="monospace">${s}</text>
          ${r ? "<text x=\"0\" y=\"-22\" text-anchor=\"middle\" fill=\"var(--success-color, #4caf50)\" font-size=\"12\" font-weight=\"600\">INIT</text>" : ""}
        </g>
      `;
			}).join("")}</svg>`;
		}(this._parsedConfig))}
                      </div>
                      <div class="diagram-footer">
                        <span>
                          ${this._parsedConfig ? `${this._parsedConfig.states.length} states • ${this._parsedConfig.transitions.length} transitions • ${Object.keys(this._parsedConfig.timeouts).length} timeouts` : "Diagram paused until schema is valid"}
                        </span>
                        <span>Solid = trigger • Dashed = timeout</span>
                      </div>
                    </div>
                  </div>
                `}
        </div>
      </div>
    `;
	}
};
customElements.get("state-machine-panel") || customElements.define("state-machine-panel", yJ);
export { yJ as StateMachinePanel };
