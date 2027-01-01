/*! Mock UI of @rapidoc/mock (MIT). Includes Lit, Copyright Google LLC, BSD-3-Clause, and TanStack Table, Copyright Tanner Linsley, MIT: see mock-ui.LICENSE.txt */
// ../../node_modules/@lit/reactive-element/css-tag.js
var o = globalThis, h = o.ShadowRoot && (o.ShadyCSS === void 0 || o.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, g = Symbol(), _ = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== g) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (h && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = _.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && _.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, g), e = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, g), s = (e, t) => {
	if (h) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = o.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, c = h ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, 
// ../../node_modules/@lit/reactive-element/reactive-element.js
{ is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, t = globalThis, n = t.trustedTypes, ee = n ? n.emptyScript : "", r = t.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ee : null;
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
}, b = (e, t) => !l(e, t), te = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), t.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var x = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = te) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? te;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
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
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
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
		return s(e, this.constructor.elementStyles), e;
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
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[v("elementProperties")] = /* @__PURE__ */ new Map(), x[v("finalized")] = /* @__PURE__ */ new Map(), r?.({ ReactiveElement: x }), (t.reactiveElementVersions ??= []).push("2.1.2");
// ../../node_modules/lit-html/lit-html.js
var ne = globalThis, re = (e) => e, ie = ne.trustedTypes, ae = ie ? ie.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, oe = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, se = "?" + S, ce = `<${se}>`, C = document, le = () => C.createComment(""), ue = (e) => e === null || typeof e != "object" && typeof e != "function", de = Array.isArray, et = (e) => de(e) || typeof e?.[Symbol.iterator] == "function", tt = "[ 	\n\f\r]", nt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, rt = /-->/g, it = />/g, w = RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), at = /'/g, ot = /"/g, st = /^(?:script|style|textarea|title)$/i, ct = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), T = ct(1), lt = ct(2), E = Symbol.for("lit-noChange"), D = Symbol.for("lit-nothing"), ut = /* @__PURE__ */ new WeakMap(), O = C.createTreeWalker(C, 129);
function dt(e, t) {
	if (!de(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ae === void 0 ? t : ae.createHTML(t);
}
var en = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = nt;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === nt ? c[1] === "!--" ? o = rt : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = w) : (st.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = w) : o = it : o === w ? c[0] === ">" ? (o = i ?? nt, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? w : c[3] === "\"" ? ot : at) : o === ot || o === at ? o = w : o === rt || o === it ? o = nt : (o = w, i = void 0);
		let d = o === w && e[t + 1].startsWith("/>") ? " " : "";
		a += o === nt ? n + ce : l >= 0 ? (r.push(s), n.slice(0, l) + oe + n.slice(l) + S + d) : n + S + (l === -2 ? t : d);
	}
	return [dt(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, tn = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = en(t, n);
		if (this.el = e.createElement(l, r), O.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = O.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(oe)) {
					let t = u[o++], n = i.getAttribute(e).split(S), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? on : r[1] === "?" ? sn : r[1] === "@" ? cn : an
					}), i.removeAttribute(e);
				} else e.startsWith(S) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (st.test(i.tagName)) {
					let e = i.textContent.split(S), t = e.length - 1;
					if (t > 0) {
						i.textContent = ie ? ie.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], le()), O.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], le());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === se) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(S, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += S.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = C.createElement("template");
		return n.innerHTML = e, n;
	}
};
function k(e, t, n = e, r) {
	if (t === E) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ue(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = k(e, i._$AS(e, t.values), i, r)), t;
}
var nn = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? C).importNode(t, !0);
		O.currentNode = r;
		let i = O.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new rn(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ln(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = O.nextNode(), a++);
		}
		return O.currentNode = C, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, rn = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = D, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = k(this, e, t), ue(e) ? e === D || e == null || e === "" ? (this._$AH !== D && this._$AR(), this._$AH = D) : e !== this._$AH && e !== E && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? et(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== D && ue(this._$AH) ? this._$AA.nextSibling.data = e : this.T(C.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = tn.createElement(dt(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new nn(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ut.get(e.strings);
		return t === void 0 && ut.set(e.strings, t = new tn(e)), t;
	}
	k(t) {
		de(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(le()), this.O(le()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = re(e).nextSibling;
			re(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, an = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = D, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = D;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = k(this, e, t, 0), (a = !ue(e) || e !== this._$AH && e !== E) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = k(this, r[n + o], t, o)) === E && (s = this._$AH[o]), a ||= !ue(s) || s !== this._$AH[o], s === D ? e = D : e !== D && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === D ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, on = class extends an {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === D ? void 0 : e;
	}
}, sn = class extends an {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== D);
	}
}, cn = class extends an {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = k(this, e, t, 0) ?? D) === E) return;
		let n = this._$AH, r = e === D && n !== D || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== D && (n === D || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ln = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		k(this, e);
	}
}, un = {
	M: oe,
	P: S,
	A: se,
	C: 1,
	L: en,
	R: nn,
	D: et,
	V: k,
	I: rn,
	H: an,
	N: sn,
	U: cn,
	B: on,
	F: ln
};
(0, ne.litHtmlPolyfillSupport)?.(tn, rn), (ne.litHtmlVersions ??= []).push("3.3.3");
var dn = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new rn(t.insertBefore(le(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// ../../node_modules/lit-element/lit-element.js
er = globalThis, A = class extends x {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = dn(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return E;
	}
};
A._$litElement$ = !0, A.finalized = !0, er.litElementHydrateSupport?.({ LitElement: A }), (0, er.litElementPolyfillSupport)?.({ LitElement: A }), (er.litElementVersions ??= []).push("4.2.2");
// ../../node_modules/lit-html/directive.js
var tr = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, nr = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), rr = class {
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
// ../../node_modules/lit-html/directives/unsafe-html.js
ir = class extends rr {
	constructor(e) {
		if (super(e), this.it = D, e.type !== tr.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === D || e == null) return this._t = void 0, this.it = e;
		if (e === E) return e;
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
ir.directiveName = "unsafeHTML", ir.resultType = 1;
// ../../node_modules/lit-html/directives/unsafe-svg.js
var ar = class extends ir {};
ar.directiveName = "unsafeSVG", ar.resultType = 2;
var or = nr(ar), 
// ui/icons.js
j = (e) => e.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, ""), sr = {
	dashboard: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z\"/></svg>"),
	operations: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z\"/></svg>"),
	resources: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z\"/></svg>"),
	records: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M208,136H48a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,56H48V152H208v40Zm0-144H48A16,16,0,0,0,32,64v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48Zm0,56H48V64H208v40Z\"/></svg>"),
	lint: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z\"/></svg>"),
	settings: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z\"/></svg>"),
	import: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-77.66a8,8,0,0,1-11.32,11.32L136,139.31V184a8,8,0,0,1-16,0V139.31l-10.34,10.35a8,8,0,0,1-11.32-11.32l24-24a8,8,0,0,1,11.32,0Z\"/></svg>"),
	menu: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z\"/></svg>"),
	chevron: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z\"/></svg>"),
	ascending: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z\"/></svg>"),
	descending: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\"/></svg>"),
	close: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z\"/></svg>"),
	expand: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM101.66,53.66,120,35.31V96a8,8,0,0,0,16,0V35.31l18.34,18.35a8,8,0,0,0,11.32-11.32l-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32Zm52.68,148.68L136,220.69V160a8,8,0,0,0-16,0v60.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z\"/></svg>"),
	collapse: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM122.34,101.66a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32L136,76.69V16a8,8,0,0,0-16,0V76.69L101.66,58.34A8,8,0,0,0,90.34,69.66Zm11.32,52.68a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L120,179.31V240a8,8,0,0,0,16,0V179.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z\"/></svg>")
}, cr = {
	dashboard: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M104,42H56A14,14,0,0,0,42,56v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,104,42Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,200,42Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm-98,34H56a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,104,138Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,200,138Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Z\"/></svg>"),
	operations: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M212.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48-8.48L193.51,182H48a6,6,0,0,1,0-12H193.51l-21.75-21.76a6,6,0,0,1,8.48-8.48ZM75.76,116.24a6,6,0,0,0,8.48-8.48L62.49,86H208a6,6,0,0,0,0-12H62.49L84.24,52.24a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48Z\"/></svg>"),
	resources: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M128,26C75.29,26,34,49.72,34,80v96c0,30.28,41.29,54,94,54s94-23.72,94-54V80C222,49.72,180.71,26,128,26Zm0,12c44.45,0,82,19.23,82,42s-37.55,42-82,42S46,102.77,46,80,83.55,38,128,38Zm82,138c0,22.77-37.55,42-82,42s-82-19.23-82-42V154.79C62,171.16,92.37,182,128,182s66-10.84,82-27.21Zm0-48c0,22.77-37.55,42-82,42s-82-19.23-82-42V106.79C62,123.16,92.37,134,128,134s66-10.84,82-27.21Z\"/></svg>"),
	records: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M208,138H48a14,14,0,0,0-14,14v40a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V152A14,14,0,0,0,208,138Zm2,54a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM208,50H48A14,14,0,0,0,34,64v40a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V64A14,14,0,0,0,208,50Zm2,54a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2Z\"/></svg>"),
	lint: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M222,128a6,6,0,0,1-6,6H128a6,6,0,0,1,0-12h88A6,6,0,0,1,222,128ZM128,70h88a6,6,0,0,0,0-12H128a6,6,0,0,0,0,12Zm88,116H128a6,6,0,0,0,0,12h88a6,6,0,0,0,0-12ZM83.76,43.76,56,71.51,44.24,59.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,135.51,44.24,123.76a6,6,0,1,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,199.51,44.24,187.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Z\"/></svg>"),
	settings: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M40,86H74.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12H133.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12Zm64-24A18,18,0,1,1,86,80,18,18,0,0,1,104,62ZM216,170H197.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12h98.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12Zm-48,24a18,18,0,1,1,18-18A18,18,0,0,1,168,194Z\"/></svg>"),
	import: j("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 256\" fill=\"currentColor\"><path d=\"M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-43.76-78.24a6,6,0,1,1-8.48,8.48L134,134.49V184a6,6,0,0,1-12,0V134.49l-13.76,13.75a6,6,0,0,1-8.48-8.48l24-24a6,6,0,0,1,8.48,0Z\"/></svg>")
}, lr = 32, M = (e, t = 16) => T`
  <svg class="icon" viewBox="0 0 256 256" width=${t} height=${t} fill="currentColor" aria-hidden="true">
    ${or(t >= lr && cr[e] || sr[e] || "")}
  </svg>
`, 
// ui/styles.js
ur = [
	e`
  :host {
    ${a("\n    /*\n     * The surfaces: one base, the page, and every other shade mixed from it, so they move together and keep\n     * their steps. Darker is further back (the sidebar, a well of raw content such as code), lighter is raised\n     * (a card, a row under the pointer). Change --surface, not the shades.\n     */\n    --surface: #2a2c34;\n    --bg: var(--surface);\n    --sidebar: color-mix(in oklab, var(--surface), black 15%);\n    /* a link of the sidebar under the pointer is lighter, the page you are on darker, with the amber bar */\n    --sidebar-hover: color-mix(in oklab, var(--surface), white 3%);\n    --sidebar-current: color-mix(in oklab, var(--surface), black 23%);\n    --inset: color-mix(in oklab, var(--surface), black 10%);\n    /* a panel on the page; opaque, so a sticky cell can use it */\n    --card: color-mix(in oklab, var(--surface), white 6%);\n    --hover: color-mix(in oklab, var(--surface), white 12%);\n    /* a table's heading row: a step under the card it is on, so it reads as a band over the rows */\n    --table-head: color-mix(in oklab, var(--surface), white 1%);\n    --line: color-mix(in oklab, var(--surface), white 13%);\n    --border: color-mix(in oklab, var(--surface), white 16%);\n    /* the edge of a pinned column: brighter than any line, so it reads as an edge, not a row's border */\n    --key-edge: color-mix(in oklab, var(--surface), white 35%);\n    --fg: #c0c4c8;\n    --strong: #ffffff;\n    --muted: #949ba2;\n    --primary: #f6a821;\n    --primary-fg: #24262d;\n    --accent-text: #f6a821;\n    /* the three labels: green, a light red (amber is the accent, so it can't mark a warning), grey. --warn\n       (Needs review) is 4.8:1 on a card */\n    --ok: #68cc97;\n    --ok-bg: #24463a;\n    --warn: #ff8080;\n    --plain: #b4b9c4;\n    --error: #f98080;\n    /* a warning: orange, apart from the amber of the accent (the place you are, the main action) */\n    --warning: #ff8a4c;\n    /*\n     * Series colors for a chart that splits a whole: the first three of the dataviz categorical palette's dark\n     * steps, which tell apart in any pair, also with colorblind eyes, on --card. More parts than three fold into\n     * an \"Other\" in --series-other. A chart's key names every part, so color is never the only label.\n     */\n    --series-1: #3987e5;\n    --series-2: #d95926;\n    --series-3: #199e70;\n    --series-other: #6b7079;\n    /* an HTTP method as colored text: RapiDoc's hues, lightened to 4.5:1 or more on a card */\n    --method-get: #8ab4ff;\n    --method-post: #7dd8a8;\n    --method-put: #f7b03c;\n    --method-patch: #c4b5fd;\n    --method-delete: #ff9696;\n    --method-head: #eab308;\n    --method-options: #22d3ee;\n    --method-query: #a5b4fc;\n    /* a control's border (stronger than a panel's), the main action under the pointer, a field's placeholder */\n    --border-strong: #616779;\n    --primary-hover: #ffb93a;\n    --placeholder: #7b828b;\n    /* type: the monospace stack, and the small size of hints, code and counts */\n    --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n    --small: 12.5px;\n    /* spacing: one scale for the room inside and between things; hairlines (1, 2, 3, 6px) are written as is */\n    --space-1: 4px;\n    --space-2: 8px;\n    --space-3: 12px;\n    --space-4: 16px;\n    --space-5: 24px;\n    /* shadows: of a drawer and of a menu over the page, and at an edge content scrolls under */\n    --shadow-drawer: -10px 0 24px rgb(0 0 0 / 45%);\n    --shadow-menu: 0 8px 24px rgb(0 0 0 / 45%);\n    --shade: rgb(0 0 0 / 40%);\n")}
    color-scheme: dark;
    accent-color: var(--primary);
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
    background: var(--bg);
    color: var(--fg);
    font:
      14px/1.5 Roboto,
      system-ui,
      -apple-system,
      "Segoe UI",
      sans-serif;
  }
  * {
    box-sizing: border-box;
  }
  h1,
  h2,
  h3 {
    margin: 0;
    font-weight: 500;
    color: var(--strong);
  }
  h1 {
    font-size: 24px;
  }
  h2 {
    font-size: 16px;
  }
  h3 {
    font-size: 15px;
  }
  /* the heading of a section of a page, as <rapi-doc>'s Request and Response: compact semibold caps. A name
     from the spec inside one (a resource, a rule) keeps its case (.keep-case). */
  main h2,
  main h3,
  main h4 {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  main h2 code,
  main h3 code,
  .keep-case {
    letter-spacing: 0;
    text-transform: none;
  }
  p {
    margin: 0;
  }
  a {
    color: var(--accent-text);
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  code,
  pre,
  td.json,
  td.path {
    font-family: var(--mono);
    font-size: var(--small);
  }
  button,
  input {
    font: inherit;
    color: inherit;
  }
  /* Controls in the manner of <rapi-doc>: buttons and tabs in semibold small caps, joined buttons with an
     amber current one, a select drawn by the app (components/select.js), a checkbox as a switch that turns green */
  button {
    cursor: pointer;
    padding: var(--space-1) var(--space-3);
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    background: transparent;
    white-space: nowrap;
    transition:
      border-color 0.15s,
      color 0.15s,
      background 0.15s;
  }
  button:hover:not(:disabled) {
    border-color: var(--muted);
    color: var(--strong);
  }
  button:disabled {
    cursor: default;
    opacity: 0.55;
  }
  /* the main action keeps a little weight: it is dark text on amber */
  button.primary {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--primary-fg);
    font-weight: 500;
  }
  /* a button that is a column's name, an arrow or a close mark is not a labelled action: its own type */
  th button,
  button.expander,
  button.close,
  button.icon-button {
    font-size: inherit;
    letter-spacing: 0;
    text-transform: none;
  }
  button.primary:hover:not(:disabled) {
    background: var(--primary-hover);
    border-color: var(--primary-hover);
    color: var(--primary-fg);
  }
  /* A select: a button that names the choice, and its list under it, over the page */
  .select {
    position: relative;
    display: inline-block;
    min-width: 0;
  }
  .select-button {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    width: 100%;
    padding: var(--space-1) var(--space-2);
    border-color: var(--border);
    background: var(--inset);
    color: var(--strong);
    font-size: inherit;
    line-height: 18px;
    letter-spacing: 0;
    text-transform: none;
    text-align: left;
  }
  .select-button[aria-expanded="true"] {
    border-color: var(--primary);
  }
  .select-value {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .select-button .icon {
    flex: none;
    color: var(--muted);
  }
  .select-list {
    position: absolute;
    top: calc(100% + var(--space-1));
    left: 0;
    z-index: 30;
    min-width: 100%;
    max-height: min(60vh, 420px);
    margin: 0;
    padding: var(--space-1);
    overflow-y: auto;
    list-style: none;
    border: 1px solid var(--border-strong);
    border-radius: 4px;
    background: var(--card);
    box-shadow: var(--shadow-menu);
  }
  .select-list li {
    display: flex;
    align-items: baseline;
    gap: var(--space-4);
    padding: 6px var(--space-3);
    border-radius: 3px;
    white-space: nowrap;
    cursor: pointer;
  }
  .select-list li.active {
    background: var(--hover);
    color: var(--strong);
  }
  .select-list li[aria-selected="true"] .select-label {
    color: var(--accent-text);
  }
  .select-hint {
    margin-left: auto;
    color: var(--muted);
    font-family: var(--mono);
    font-size: var(--small);
  }
  :focus-visible {
    outline: 2px solid var(--accent-text);
    outline-offset: 2px;
  }
  /* a field is as tall as a button (28px), so the two line up side by side */
  input[type="text"],
  input[type="search"],
  input[type="number"],
  input[type="url"] {
    padding: var(--space-1) var(--space-2);
    border: 1px solid var(--border);
    border-radius: 3px;
    background: var(--inset);
    line-height: 18px;
    min-width: 0;
  }
  /* a checkbox is a switch: off grey, on green, its knob sliding across */
  input[type="checkbox"] {
    appearance: none;
    position: relative;
    flex: none;
    width: 30px;
    height: 16px;
    margin: 0;
    vertical-align: middle;
    background: var(--inset);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    cursor: pointer;
    transition:
      background 0.2s,
      border-color 0.2s;
  }
  input[type="checkbox"]::after {
    content: "";
    position: absolute;
    top: 1px;
    left: 1px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--fg);
    transition: transform 0.2s;
  }
  input[type="checkbox"]:checked {
    background: var(--ok);
    border-color: var(--ok);
  }
  input[type="checkbox"]:checked::after {
    transform: translateX(14px);
    background: var(--primary-fg);
  }
  @media (prefers-reduced-motion: reduce) {
    input[type="checkbox"],
    input[type="checkbox"]::after {
      transition: none;
    }
  }
  input:focus {
    border-color: var(--primary);
    outline: none;
  }
  ::placeholder {
    color: var(--placeholder);
  }
  .grow {
    flex: 1;
  }
  .hint {
    color: var(--muted);
    font-size: var(--small);
  }
  .count {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  /* a resource's count once requests changed it from the seed data */
  .count.changed {
    color: var(--accent-text);
    font-weight: 600;
  }
  .count small {
    font-size: 11.5px;
    font-weight: 400;
  }
  .icon {
    flex: none;
    vertical-align: -3px;
  }
`,
	e`
  /* The shell: a header across the top, a sidebar, and the content beside it */
  header {
    flex: none;
    display: flex;
    /* one row on any screen wider than a phone's: the API picker and the session field give up their room
       first, the brand block and the buttons never (narrow.js lets it wrap on a phone) */
    flex-wrap: nowrap;
    align-items: center;
    gap: var(--space-2) var(--space-3);
    padding-right: var(--space-4);
    min-height: 56px;
    background: var(--sidebar);
    position: relative;
    z-index: 3;
  }
  /* the brand block: as wide as the sidebar under it */
  .brand {
    align-self: stretch;
    display: flex;
    align-items: center;
    flex: none;
    width: 210px;
    padding: 0 var(--space-5);
    margin-right: var(--space-2);
    background: var(--primary);
    color: var(--primary-fg);
    font-size: 17px;
    font-weight: 500;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .brand b {
    font-weight: 300;
    margin-left: 0.45em;
  }
  .brand:hover {
    text-decoration: none;
  }
  .select.api {
    flex: 0 1 280px;
    min-width: 140px;
  }
  header > button {
    flex: none;
  }
  header .session span {
    color: var(--muted);
  }
  .session {
    flex: 0 1 auto;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-width: 0;
  }
  .session input {
    flex: 0 1 140px;
    width: 140px;
    min-width: 96px;
  }
  /* Where the row is short, the word "Session" goes from sight: the field's placeholder and title say what it
     is, and the word stays its name for a screen reader */
  @media (max-width: 1100px) {
    header .session span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  .icon-button {
    padding: 6px var(--space-2);
    line-height: 0;
  }
  .menu {
    display: none;
  }
  .shell {
    position: relative;
    flex: 1;
    display: flex;
    min-height: 0;
  }
  /*
   * The sidebar in three steps of contrast: a group's name bright, its sections muted, the section you are on
   * bright again with the amber bar. Space above each group sets the groups apart.
   */
  .sidebar {
    flex: 0 0 210px;
    display: flex;
    flex-direction: column;
    padding: 6px 0 var(--space-4);
    background: var(--sidebar);
    overflow-y: auto;
  }
  .sidebar h2 {
    margin: 0;
    padding: var(--space-5) var(--space-4) var(--space-2) var(--space-5);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--strong);
  }
  .sidebar a {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-4) var(--space-2) var(--space-5);
    border-left: 3px solid transparent;
    color: var(--muted);
    transition:
      color 0.15s,
      background 0.15s;
  }
  .sidebar a:hover {
    color: var(--fg);
    text-decoration: none;
    background: var(--sidebar-hover);
  }
  .sidebar a.current {
    color: var(--accent-text);
    border-left-color: var(--primary);
    background: var(--sidebar-current);
  }
  .sidebar a.current .icon {
    color: var(--primary);
  }
  main {
    /* what is placed out of the flow inside it (a label only a screen reader reads) scrolls with it, and
       never makes the page itself scroll */
    position: relative;
    flex: 1;
    min-width: 0;
    overflow-y: auto;
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }
  /* the content scrolls as a whole: nothing in it gives up height to fit */
  main > *,
  .pane > *,
  .screen > * {
    flex-shrink: 0;
  }
  /* A section or a part of one (components/screen.js): no box of its own, its content is laid out in its place */
  .screen {
    display: contents;
  }
  /* a page's heading: its name, a line about it, and a rule under both */
  .title {
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--line);
  }
  /* how many there are, beside a page's title: a figure in the muted color, not a badge (a badge asks for a look) */
  .title-count {
    margin-left: var(--space-1);
    color: var(--muted);
    font-size: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
  }
  .title p {
    color: var(--muted);
    margin-top: var(--space-1);
  }
  /* a page's mark: its section's icon, large and in the accent, at the right of the title */
  .title.with-icon {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }
  .title.with-icon > .icon {
    flex: none;
    order: 1;
    margin-left: auto;
    color: var(--accent-text);
  }
  .title.with-icon > div {
    min-width: 0;
  }
  /* a figure with its thing's icon on the right, muted: it fills the card's empty side, not the eye */
  .stat.with-icon {
    position: relative;
    padding-right: 72px;
  }
  .stat.with-icon > .icon {
    position: absolute;
    top: 50%;
    right: 22px;
    transform: translateY(-50%);
    color: var(--accent-text);
  }
  .banner {
    padding: var(--space-2) var(--space-3);
    border-radius: 3px;
    background: var(--ok-bg);
    color: var(--ok);
  }
  .banner.error {
    background: transparent;
    color: var(--error);
    border: 1px solid var(--error);
  }
  .empty {
    color: var(--muted);
    padding: var(--space-5) 0;
  }
`,
	e`
  /* Building blocks of the views */
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2) var(--space-3);
  }
  /* Labelled fields with their button: each field is a name, the field and a note under it, in columns, and the
     button sits on the fields' row whatever is over or under them */
  .field-row {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: auto auto auto;
    justify-content: start;
    align-items: center;
    gap: var(--space-1) var(--space-3);
  }
  .field-row > .stack {
    display: contents;
  }
  .field-row > button {
    grid-row: 2;
  }
  .row input[type="search"] {
    width: 260px;
    max-width: 100%;
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }
  .stack input {
    width: 170px;
  }
  .stack code {
    color: var(--muted);
  }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    padding: var(--space-4) var(--space-5) var(--space-4);
    border-radius: 3px;
    background: var(--card);
  }
  .card h2,
  .card h3 {
    font-size: 16px;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-4);
  }
  .stat {
    gap: 0;
    color: var(--fg);
    transition: background 0.15s;
  }
  .stat:hover {
    background: var(--hover);
    text-decoration: none;
  }
  .stat b {
    font-size: 32px;
    font-weight: 500;
    line-height: 1.2;
    color: var(--strong);
    font-variant-numeric: tabular-nums;
  }
  .stat span {
    color: var(--muted);
  }
  /* a figure that leads nowhere */
  div.stat:hover {
    background: var(--card);
  }
  .badge {
    display: inline-block;
    padding: 0 var(--space-2);
    border: 1px solid currentColor;
    border-radius: 3px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }
  /* a label is its color as text and outline, with no fill (its part of a bar is filled with it: labels.js) */
  .badge.confident {
    color: var(--ok);
  }
  .badge.needsReview {
    color: var(--warn);
  }
  .badge.plainMock {
    color: var(--plain);
  }
  /*
   * A bar split into parts (components/parts.js): each part as wide as its share, 2px apart, square ends. As a
   * meter it is measured against a whole: the rest of the bar is its track.
   */
  .bars {
    display: flex;
    gap: 2px;
    height: var(--bar-height, 8px);
    overflow: hidden;
  }
  .bars > span {
    flex-basis: 0;
    min-width: 3px;
  }
  .bars.meter {
    gap: 0;
    background: var(--inset);
  }
  .bars.meter > span {
    min-width: 0;
  }
  .legend {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--space-3) var(--space-5);
    margin: 0;
  }
  /* a label of the legend: its badge, count and share, and what it means; a link to its operations, which
     lights up under the pointer as a card that leads somewhere does */
  .legend-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    margin: calc(-1 * var(--space-2));
    padding: var(--space-2);
    border-radius: 3px;
    color: var(--fg);
    transition: background 0.15s;
  }
  a.legend-item:hover {
    background: var(--hover);
    text-decoration: none;
  }
  .legend-head {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }
  .legend-head b {
    color: var(--strong);
  }
  .legend-help {
    color: var(--muted);
    font-size: var(--small);
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
  .chips a {
    display: inline-flex;
    gap: var(--space-2);
    padding: 3px var(--space-2);
    border: 1px solid var(--border-strong);
    border-radius: 3px;
    color: var(--fg);
  }
  .chips a:hover {
    border-color: var(--muted);
    color: var(--strong);
    text-decoration: none;
  }
  .tabs {
    display: flex;
    gap: var(--space-1);
    border-bottom: 1px solid var(--line);
  }
  .tabs a {
    padding: 6px var(--space-3);
    color: var(--muted);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
  }
  .tabs a:hover {
    text-decoration: none;
    color: var(--fg);
  }
  .tabs a.current {
    color: var(--accent-text);
    border-bottom-color: var(--accent-text);
  }
  .tag {
    display: inline-block;
    padding: 0 6px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font-size: 11.5px;
    color: var(--muted);
    white-space: nowrap;
  }
  .facts {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  /* a note that names something to type (a header, a command): that part stands out of the sentence, on a
     darker chip */
  .note code,
  code.name {
    padding: 1px 6px;
    border-radius: 3px;
    background: var(--inset);
    color: var(--fg);
    white-space: nowrap;
  }
  /* a name from the spec inside a sentence the mock wrote (format.js, marked): set apart the same way; in the
     Needs review column it keeps that column's color */
  td.to-review code.name {
    color: inherit;
  }
  .wrap {
    overflow-wrap: anywhere;
  }
  h1 code {
    font-size: 0.85em;
  }
  pre.sample {
    max-height: 360px;
    overflow: auto;
    padding: var(--space-3);
    border-radius: 3px;
    background: var(--inset);
  }
  .segmented {
    display: inline-flex;
  }
  .segmented button {
    border-radius: 0;
    margin-left: -1px;
  }
  .segmented button:first-child {
    border-radius: 3px 0 0 3px;
    margin-left: 0;
  }
  .segmented button:last-child {
    border-radius: 0 3px 3px 0;
  }
  .segmented button.current {
    position: relative;
    border-color: var(--primary);
    background: color-mix(in oklab, var(--primary) 14%, transparent);
    color: var(--accent-text);
  }

  .list {
    flex: 0 0 210px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-self: flex-start;
    padding: 6px 0;
    border-radius: 3px;
    background: var(--sidebar);
  }
  .list a {
    display: flex;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-left: 3px solid transparent;
    color: var(--fg);
  }
  .list a:hover {
    color: var(--strong);
    text-decoration: none;
  }
  .list a.current {
    background: var(--card);
    color: var(--accent-text);
    border-left-color: var(--primary);
  }
  /* a resource that needs review: a dot beside its name, the reason on hover */
  /* Import spec: a box to paste a spec in, and one to drop a file on */
  textarea {
    width: 100%;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border);
    border-radius: 3px;
    background: var(--inset);
    color: var(--fg);
    font: var(--small) / 1.5 var(--mono);
    resize: vertical;
  }
  textarea:focus {
    border-color: var(--primary);
    outline: none;
  }
  .drop {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-5);
    border: 1px dashed var(--border-strong);
    border-radius: 3px;
    background: var(--inset);
    color: var(--muted);
  }
  .drop.over {
    border-color: var(--primary);
    color: var(--strong);
  }
  /* a thing the mock assumed: a dot in the Needs review color and the word, in a tag */
  .review-tag {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--warn);
  }
  .review-tag .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--warn);
  }
  /* the dot alone, beside a name in a table, and what was assumed, in that table's Needs review column */
  .review-mark {
    display: inline-block;
    width: 7px;
    height: 7px;
    margin-left: var(--space-1);
    border-radius: 50%;
    background: var(--warn);
    vertical-align: 1px;
  }
  td.to-review {
    color: var(--warn);
  }
  /* an action written as a link: it does something on the page, so it is a button */
  button.link {
    padding: 0;
    border: 0;
    background: none;
    color: var(--accent-text);
    font-size: inherit;
    letter-spacing: 0;
    text-transform: none;
  }
  button.link:hover:not(:disabled) {
    color: var(--primary-hover);
    text-decoration: underline;
  }
  .list .review-dot {
    position: relative;
    flex: none;
    width: 7px;
    height: 7px;
    margin-left: auto;
    border-radius: 50%;
    background: var(--warn);
    align-self: center;
  }
  .list .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .pane {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }
`,
	e`
  /*
   * Resources: one panel below the title, like a small app of its own. The list of resources on the left (the
   * darker side, as the app's sidebar), the tabs and the filter on one row, the records under them; each part
   * scrolls on its own, so the records stay in view. A selected record opens in a drawer over the table.
   */
  .resources-panel {
    display: flex;
    flex: 1 1 0;
    min-height: 360px;
    gap: 0;
    border-radius: 3px;
    overflow: hidden;
    background: var(--card);
  }
  .resources-panel > .list {
    /* positioned, so what is placed inside it (a visually hidden label) scrolls and clips with it, and never
       makes the page taller than the window */
    position: relative;
    align-self: stretch;
    overflow-y: auto;
    border-radius: 0;
    box-shadow: inset -1px 0 0 var(--line);
  }
  .resources-panel > .pane {
    min-height: 0;
    gap: 0;
  }
  .resources-panel .toolbar {
    flex: none;
    gap: var(--space-2) var(--space-4);
    padding: 0 var(--space-4);
    min-height: 52px;
    border-bottom: 1px solid var(--line);
  }
  .toolbar .tabs {
    align-self: stretch;
    border-bottom: 0;
  }
  .toolbar .tabs a {
    display: flex;
    align-items: center;
    margin-bottom: 0;
  }
  .toolbar input[type="search"] {
    width: 240px;
  }
  .resources-panel .pager,
  .resources-panel .pane > .empty {
    padding: 0 var(--space-4) var(--space-3);
  }
  .records-body,
  .pane-body {
    flex: 1 1 0;
    min-height: 0;
  }
  .pane > .records-body,
  .pane > .pane-body {
    flex-shrink: 1;
  }
  /* not positioned: a record's drawer is placed by the app shell, over the page's whole height */
  .records-body {
    display: flex;
  }
  .scroll-frame {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    display: flex;
  }
  .scroll-frame > .scroll.records {
    flex: 1 1 0;
    min-width: 0;
    max-height: none;
    border-radius: 0;
  }
  /* columns scrolled under the pinned key column: a shadow along its edge, the whole height of the table */
  .scroll-frame::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: var(--key-width, 0);
    width: 12px;
    pointer-events: none;
    background: linear-gradient(to right, var(--shade), transparent);
    opacity: 0;
    transition: opacity 0.15s;
    z-index: 4;
  }
  .scroll-frame.scrolled-x::before {
    opacity: 1;
  }
  /* columns hidden on the right: a shadow at that edge says the table goes on */
  .scroll-frame::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 16px;
    pointer-events: none;
    background: linear-gradient(to left, var(--shade), transparent);
    opacity: 0;
    transition: opacity 0.15s;
    z-index: 4;
  }
  .scroll-frame.more-x::after {
    opacity: 1;
  }
  /*
   * A drawer (components/parts.js) over the right of the positioned box it is in: one surface with a shadow. Its
   * content scrolls under a close button that floats in the top-right corner.
   */
  .drawer {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 6;
    width: min(var(--drawer-width, 420px), 92%);
    background: var(--card);
    box-shadow: var(--shadow-drawer);
  }
  /* an operation's response sample: wider, over the right of the page below the header */
  .drawer.response {
    --drawer-width: 520px;
  }
  .drawer h3 {
    margin: var(--space-1) 48px var(--space-2) 0;
  }
  .drawer-body {
    height: 100%;
    overflow: auto;
    padding: var(--space-4) var(--space-5);
  }
  /* what a drawer shows is on its surface: no panel inside the panel */
  .drawer .drawer-body pre {
    margin: 0;
    padding: 0;
    border-radius: 0;
    background: none;
  }
  /* a sample in a drawer is as long as it is: the drawer scrolls, to its bottom */
  .drawer .drawer-body pre.sample {
    max-height: none;
    overflow: visible;
    margin-top: var(--space-3);
  }
  .drawer .close {
    position: absolute;
    top: 10px;
    right: 14px;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    padding: 0;
    border-radius: 50%;
    background: var(--hover);
    border-color: var(--border);
    box-shadow: 0 2px 8px rgb(0 0 0 / 35%);
  }
  .drawer .close .icon {
    width: 14px;
    height: 14px;
  }
  .pane-body {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-4);
    overflow-y: auto;
  }
  .pane-body > * {
    flex-shrink: 0;
  }
  /* what a resource with no fields is instead */
  .empty-shape {
    max-width: 760px;
  }
  .empty-shape p {
    margin: 0 0 var(--space-2);
  }
  /* inside the panel a card is a part of it: a step darker, so it still reads as a group */
  .pane-body .card {
    background: color-mix(in oklab, var(--surface), white 3%);
  }
`,
	e`
  /* Lint: the summary's rows (a category or a rule, the share that passed, what was found) and the findings */
  /* a section's count: a small outlined badge at the end of its line */
  .sidebar a .count {
    margin-left: auto;
    padding: 0 6px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font-size: 12px;
    line-height: 18px;
  }
  .errors,
  .sidebar a .count.errors,
  .severity.error {
    color: var(--error);
  }
  .warnings,
  .severity.warning {
    color: var(--warning);
  }
  .clean {
    color: var(--ok);
  }
  /* The Dashboard's Lint card: the ring and the counts on the left, one aligned table of categories beside them */
  .lint-card-body {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: var(--space-5);
    align-items: start;
  }
  .lint-card-total {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding-top: 6px;
    text-align: center;
  }
  .lint-card-total .hint {
    margin: 0;
  }
  .ring-share {
    fill: var(--strong);
    font-size: 14px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: central;
  }
  .lint-card-counts {
    display: flex;
    gap: var(--space-4);
    margin-top: 6px;
    color: var(--muted);
  }
  .lint-card-counts b {
    font-size: 20px;
    font-weight: 600;
    color: var(--strong);
  }
  .lint-card-counts b.errors {
    color: var(--error);
  }
  .lint-card-counts b.warnings {
    color: var(--warning);
  }
  table.lint-categories td,
  table.lint-categories th {
    padding-top: var(--space-2);
    padding-bottom: var(--space-2);
    vertical-align: middle;
  }
  table.lint-categories th.number,
  table.lint-categories td.number {
    text-align: right;
    white-space: nowrap;
  }
  table.lint-categories .meter-cell {
    width: 30%;
  }
  table.lint-categories a {
    color: var(--strong);
  }
  @media (max-width: 760px) {
    /* no room for a page's mark beside its title */
    .title.with-icon > .icon {
      display: none;
    }
    .lint-card-body {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .lint-rows {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .lint-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 70px 38px minmax(84px, auto);
    align-items: center;
    gap: var(--space-2);
    padding: 6px var(--space-3) 6px var(--space-2);
    border-left: 3px solid transparent;
    color: var(--strong);
  }
  .lint-row:hover {
    background: var(--hover);
    text-decoration: none;
  }
  .lint-row.current {
    background: var(--hover);
    border-left-color: var(--primary);
  }
  /* the row you are on: its name in the accent, as the sidebar's */
  .lint-row.current .label {
    color: var(--accent-text);
  }
  .lint-row.rule {
    font-size: var(--small);
    color: var(--fg);
  }
  /* a rule you are on is told by its name's color alone: a band would read as another category */
  .lint-row.rule.current:not(:hover) {
    background: none;
  }
  .lint-row.rule.current {
    border-left-color: transparent;
  }
  .lint-row.rule .label {
    font-family: var(--mono);
    overflow-wrap: anywhere;
  }
  /* The Lint section's list: one set of columns for every row, so the meters line up, rules included */
  .side.lint-rows {
    display: grid;
    grid-template-columns: 14px minmax(0, 1fr) 70px 38px auto;
    gap: 2px var(--space-2);
  }
  .side.lint-rows .lint-row,
  .lint-rules {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: subgrid;
  }
  .lint-rules {
    row-gap: 2px;
    padding: var(--space-1) 0;
    background: var(--inset);
  }
  .lint-rules .label {
    padding-left: var(--space-2);
  }
  /* a rule's meter, under its category's: a dimmer green on a lighter track */
  .lint-rules {
    --meter: color-mix(in srgb, var(--ok) 60%, var(--inset));
  }
  .lint-rules .bars.meter {
    background: var(--line);
  }
  .arrow {
    display: flex;
    margin-left: -4px;
    color: var(--muted);
  }
  .lint-row:hover .arrow {
    color: var(--strong);
  }
  /* the arrow of something that opens (components/parts.js): it points right, and down while open */
  .twist {
    display: inline-flex;
  }
  .twist .icon {
    width: 14px;
    height: 14px;
    transition: transform 0.12s;
  }
  .twist.open .icon {
    transform: rotate(90deg);
  }
  .share,
  .found {
    text-align: right;
    font-size: var(--small);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .share {
    color: var(--fg);
  }
  /* at least a screen tall: picking a row with few findings must not shorten the page and move the list */
  /*
   * Lint below the cards, on a grid: what is in view and what it checks over the list of categories; what it
   * found and the filters over the findings. Wide, the two parts sit side by side and both lists start on one
   * line; narrow, each part stays with its list: check, list, found and filters, findings.
   */
  .lint-layout {
    display: grid;
    grid-template-columns: 400px minmax(0, 1fr);
    /* the top row keeps one height whatever is picked, so the lists below never move */
    grid-template-rows: 84px auto;
    grid-template-areas:
      "head controls"
      "side pane";
    align-items: stretch;
    gap: var(--space-3) var(--space-5);
    min-height: calc(100vh - 80px);
    align-content: start;
  }
  .lint-layout > .lint-head {
    grid-area: head;
    min-height: 0;
    overflow: hidden;
  }
  /* what is checked: two lines at most, the whole of it on hover */
  .lint-head .checks {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  .lint-layout > .lint-controls {
    grid-area: controls;
  }
  .lint-layout > .side {
    grid-area: side;
    align-self: start;
    padding: var(--space-2) 0;
  }
  .lint-layout > .pane {
    grid-area: pane;
    align-self: start;
  }
  /* what was found, level with the name; the filters at the bottom, level with the top of the lists */
  .lint-controls {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: var(--space-2);
  }
  .lint-controls .row {
    flex-wrap: nowrap;
    gap: var(--space-2);
  }
  .lint-controls input[type="search"] {
    flex: 1 1 140px;
    min-width: 0;
    width: auto;
  }
  .lint-controls .segmented button {
    padding-left: var(--space-2);
    padding-right: var(--space-2);
  }
  .lint-controls .hint {
    flex: none;
    white-space: nowrap;
  }
  /* Lint's figures: the share passed beside a ring; errors and warnings beside where they are */
  .lint-cards {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  }
  .lint-stat {
    flex-direction: row;
    align-items: center;
    gap: var(--space-5);
  }
  /* the figure and its label; what charts it takes the rest of the card */
  .lint-stat > .figure {
    display: flex;
    flex-direction: column;
    flex: none;
  }
  .ring {
    flex: none;
  }
  .ring circle {
    fill: none;
  }
  .ring .fill {
    stroke: var(--ok);
    stroke-linecap: butt;
  }
  /* how errors or warnings split by category: one bar of blocks, 2px apart, over a key */
  .split-by {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .lint-stat .key {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: var(--space-1) var(--space-3);
    font-size: var(--small);
  }
  .lint-stat .key li {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .lint-stat .key .swatch {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 0;
  }
  .lint-stat .key .name {
    color: var(--fg);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .lint-stat .key .value {
    margin-left: auto;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .lint-stat .none {
    margin: 0;
    color: var(--ok);
  }
  .lint-head {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
  }
  .lint-head h2 {
    margin-bottom: 2px;
  }
  .lint-head p {
    margin: 0;
  }
  .found-line {
    font-weight: 500;
  }
  ol.findings {
    margin: 0;
    padding: 0;
    gap: 0;
    list-style: none;
  }
  .findings li {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: var(--space-2) var(--space-5);
    border-bottom: 1px solid var(--line);
  }
  .findings li:last-child {
    border-bottom: 0;
  }
  .findings .meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-2);
    font-size: var(--small);
    color: var(--muted);
  }
  .severity {
    font-weight: 500;
  }
  .findings .where {
    color: var(--muted);
    overflow-wrap: anywhere;
  }
  @media (max-width: 1100px) {
    .lint-layout {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: none;
      grid-template-areas: "head" "side" "controls" "pane";
    }
  }
`,
	e`
  /* Tables */
  .scroll {
    overflow-x: auto;
    border-radius: 3px;
    background: var(--card);
  }
  /* a table inside a panel is part of it */
  .card .scroll {
    margin: 0 -8px;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th,
  td {
    padding: var(--space-2) var(--space-3);
    text-align: left;
    border-bottom: 1px solid var(--line);
    vertical-align: top;
  }
  table > :last-child > tr:last-child > * {
    border-bottom: 0;
  }
  /* a column's heading: quiet, so the rows are what is read. Muted small caps in a regular weight; a heading
     that is a field's name from the spec (the records table's, which sort) keeps its case. */
  thead th {
    background: var(--table-head);
    color: var(--muted);
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
    border-bottom-color: var(--border);
  }
  th button {
    border: 0;
    background: none;
    padding: 0;
    font-size: var(--small);
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
    color: var(--muted);
  }
  th button:hover:not(:disabled) {
    color: var(--strong);
  }
  td {
    max-width: 280px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  td.number {
    font-variant-numeric: tabular-nums;
  }
  /* Records: the header row stays at the top and the key column at the left while the rest scrolls */
  .scroll.records {
    overflow: auto;
  }
  /* A table that fills the rest of the page and scrolls on its own: the page's title, its filters and the
     table's header stay in view */
  .scroll.fill {
    flex: 1 1 0;
    min-height: 260px;
    overflow: auto;
  }
  /* a table that scrolls in its own box keeps its header row at the top */
  .fill thead th,
  .records thead th {
    position: sticky;
    top: 0;
    z-index: 2;
  }
  .records .key {
    position: sticky;
    left: 0;
    z-index: 1;
    background: var(--card);
    box-shadow: inset -1px 0 0 var(--line);
  }
  /* a key is an identifier: in the monospace font at the small size, as a cell of JSON is */
  .records tbody .key {
    font-family: var(--mono);
    font-size: var(--small);
  }
  /* a column's sort mark: a caret after its name */
  th button .icon {
    margin-left: 2px;
    vertical-align: -2px;
  }
  .records thead .key {
    z-index: 3;
    background: var(--table-head);
    color: var(--muted);
  }
  .records tbody tr:hover .key,
  .records tbody tr.current .key {
    background: var(--hover);
  }
  /* the pinned key column: a bright edge down its rows (its heading has none: the key tag marks it), and a
     shadow on the columns under it once they scroll */
  .records tbody .key {
    box-shadow: inset -2px 0 0 var(--key-edge);
  }
  .records thead .key {
    box-shadow: none;
  }
  .records tbody tr.current .key {
    box-shadow:
      inset 3px 0 0 var(--primary),
      inset -2px 0 0 var(--key-edge);
  }
  /* the record in the drawer: its row in the accent color, with a bar at its left edge, key column or not */
  .records tbody tr.current td {
    color: var(--accent-text);
  }
  .records tbody tr.current td:first-child:not(.key) {
    box-shadow: inset 3px 0 0 var(--primary);
  }
  .records thead .tag {
    margin-left: var(--space-1);
    font-weight: 400;
  }
  td.none,
  td.json {
    color: var(--muted);
  }
  /* a row that opens something (components/parts.js) or can be picked: the pointer, and a highlight under it;
     the row that is picked keeps the highlight */
  tbody tr[tabindex],
  tbody tr.opens > td {
    cursor: pointer;
  }
  tbody tr[tabindex]:hover,
  tbody tr.opens:hover > td,
  tbody tr.current {
    background: var(--hover);
  }
  table.operations td,
  table.plain td {
    white-space: normal;
    max-width: none;
  }
  table.plain td.path {
    overflow-wrap: anywhere;
    min-width: 220px;
  }
  table.operations td.path {
    overflow-wrap: break-word;
    min-width: 220px;
  }
`,
	e`
  /* Which labels are listed: each a name with its color as a dot and its count, without a frame, so the bar
     has one framed control (the filter) and one group of buttons. One that is off is dimmed, its dot hollow. */
  .label-filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1);
  }
  .label-filter {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: var(--space-1) var(--space-2);
    border-radius: 3px;
    color: var(--fg);
    font-size: var(--small);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
  }
  /* the checkbox is there for the keyboard and a screen reader; the dot shows its state */
  .label-filter input[type="checkbox"] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  .label-filter:hover {
    background: var(--hover);
    color: var(--strong);
  }
  .label-filter:has(:focus-visible) {
    outline: 2px solid var(--accent-text);
    outline-offset: 1px;
  }
  .label-filter .dot {
    width: 8px;
    height: 8px;
    border: 1px solid var(--dot);
    border-radius: 50%;
    background: var(--dot);
  }
  .label-filter .count {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  /* a label no operation has: still named, with its 0, but nothing to turn on or off */
  .label-filter.none {
    color: var(--muted);
    cursor: default;
  }
  .label-filter.none:hover {
    background: none;
    color: var(--muted);
  }
  .label-filter.none .dot {
    opacity: 0.5;
  }
  .label-filter:has(input:not(:checked)) {
    color: var(--muted);
    text-decoration: line-through;
  }
  .label-filter:has(input:not(:checked)) .dot {
    background: none;
  }
  /* Operations: the path (or resource) once, beside the rows of its methods; a line between groups */
  .nowrap {
    white-space: nowrap;
  }
  /* the path gets the room to stay on one line where it can; why wraps */
  table.operations .col-path {
    width: 34%;
  }
  table.operations .col-why {
    width: 36%;
  }
  /* a row opens its operation's page: anywhere on it, or its method (the link a keyboard reaches) */
  table.operations tr.opens th.group {
    cursor: pointer;
  }
  /* the path stands for all its operations: hovering it lights them all */
  table.operations tbody:has(th.group:hover) td,
  table.operations tbody:has(th.group:hover) th.group {
    background: var(--hover);
  }
  table.operations .path-link {
    color: var(--fg);
  }
  table.operations .path-link:hover {
    color: var(--accent-text);
    text-decoration: none;
  }
  table.operations th.group {
    vertical-align: top;
    min-width: 220px;
    color: var(--fg);
    font-weight: 400;
    text-align: left;
    overflow-wrap: break-word;
    white-space: normal;
    border-right: 1px solid var(--line);
  }
  table.operations tbody + tbody {
    border-top: 1px solid var(--border);
  }
  .op-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
  .op-title .method {
    min-width: 0;
    font-size: inherit;
  }
  /* a method as a tab: as wide as its name, with the padding every tab has (its badge's column width is for
     tables, where methods line up) */
  .tabs.methods a .method {
    min-width: 0;
  }
  .status {
    font-family: var(--mono);
    font-weight: 600;
  }
  .status.s2 {
    color: var(--ok);
  }
  .status.s4,
  .status.s5 {
    color: var(--error);
  }
  .status.s3,
  .status.sd {
    color: var(--plain);
  }
  /* the response whose sample is shown, as the records table marks the record shown */
  table.responses tr.current td:first-child {
    box-shadow: inset 3px 0 0 var(--primary);
  }
  .method-link:hover {
    text-decoration: none;
  }
  .method-link:hover .method {
    text-decoration: underline;
  }
  td.example {
    font-family: var(--mono);
    font-size: var(--small);
    overflow-wrap: anywhere;
    max-width: 220px;
    color: var(--muted);
  }
`,
	e`
  /* The Schema tab's fields: an object field opens to its own fields, indented on a darker band per level */
  table.fields td.field {
    padding-left: calc(8px + var(--depth, 0) * 22px);
    white-space: nowrap;
  }
  .expander,
  .expander-space {
    display: inline-flex;
    width: 20px;
    height: 20px;
    margin-right: var(--space-1);
    vertical-align: middle;
  }
  .expander {
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    background: none;
    color: var(--muted);
  }
  .expander:hover {
    color: var(--strong);
  }
  /* what opens under a row sits on a darker band (the fields of an object here, a category's rules in Lint) */
  table.fields tr.nested td {
    background: var(--inset);
  }
  table.fields tr.depth-2 td,
  table.fields tr.depth-3 td {
    background: color-mix(in oklab, var(--inset), black 12%);
  }
  /* an action beside a heading: an icon and its name, without a button's frame */
  button.quiet {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: var(--space-1) var(--space-2);
    border-color: transparent;
    background: none;
    color: var(--muted);
  }
  button.quiet:hover:not(:disabled) {
    background: var(--hover);
    color: var(--strong);
  }
  td.seeded {
    min-width: 200px;
  }
  td.why {
    color: var(--muted);
    min-width: 180px;
  }
  /* an HTTP method as colored text: RapiDoc's hues, lightened to 4.5:1 or more on a card; the name is always written */
  .method {
    --m: var(--plain);
    display: inline-block;
    min-width: 52px;
    color: var(--m);
    font-family: var(--mono);
    font-size: var(--small);
    font-weight: 700;
    letter-spacing: 0.02em;
  }
  /* beside a path in running text ("GET /pets/{id}") a method takes its own width: the fixed one is for a
     column of methods */
  td.path .method {
    min-width: 0;
  }
  .method.get {
    --m: var(--method-get);
  }
  .method.post {
    --m: var(--method-post);
  }
  .method.put {
    --m: var(--method-put);
  }
  .method.patch {
    --m: var(--method-patch);
  }
  .method.delete {
    --m: var(--method-delete);
  }
  .method.head {
    --m: var(--method-head);
  }
  .method.options {
    --m: var(--method-options);
  }
  .method.query {
    --m: var(--method-query);
  }
  pre {
    margin: 0;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
`,
	e`
  @media (max-width: 760px) {
    /* Lint's filter takes a line of its own over the severity buttons */
    .lint-controls .row {
      flex-wrap: wrap;
    }
    .lint-controls input[type="search"] {
      flex-basis: 100%;
    }
    .menu {
      display: inline-block;
      margin-left: var(--space-3);
    }
    .brand {
      width: auto;
      min-height: 48px;
      padding: 0 var(--space-4);
      order: -1;
    }
    header {
      flex-wrap: wrap;
      padding-bottom: var(--space-2);
    }
    .sidebar {
      display: none;
    }
    .sidebar.open {
      display: flex;
      position: absolute;
      z-index: 2;
      top: 0;
      left: 0;
      bottom: 0;
      box-shadow: 4px 0 16px rgb(0 0 0 / 45%);
    }
    .shell {
      position: relative;
    }
    main {
      padding: var(--space-4);
    }
    .resources-panel {
      flex-direction: column;
    }
    .list {
      flex: none;
      flex-direction: row;
      flex-wrap: wrap;
      align-self: stretch;
    }
    /* one page that scrolls as a whole: the boxes of the wide layout would be too small */
    .resources-panel {
      flex: none;
    }
    .resources-panel > .list {
      overflow: visible;
    }
    .records-body {
      flex-direction: column;
    }
    .scroll-frame {
      flex: none;
    }
    .scroll-frame > .scroll.records {
      flex: none;
      max-height: 70vh;
    }
    .records-body > .drawer {
      position: relative;
      width: auto;
      box-shadow: none;
      border-top: 1px solid var(--line);
    }
    /* a record's drawer is as tall as the record here, under the table; a response's still covers the page
       and scrolls inside */
    .records-body > .drawer .drawer-body {
      height: auto;
    }
    .pane-body {
      overflow: visible;
    }
    .session input {
      flex-basis: 110px;
      width: 110px;
    }
    .select.api {
      flex-basis: 160px;
    }
  }
`
], 
// ui/components/select.js
dr = 0, ei = class extends A {
	static properties = {
		options: { attribute: !1 },
		value: { type: String },
		label: { type: String },
		open: { state: !0 },
		active: { state: !0 }
	};
	constructor() {
		super(), this.options = [], this.value = "", this.label = "", this.open = !1, this.active = 0, this.uid = `select-${++dr}`, this.onOutside = (e) => {
			this.open && !e.composedPath().includes(this) && (this.open = !1);
		};
	}
	createRenderRoot() {
		return this;
	}
	connectedCallback() {
		super.connectedCallback(), this.classList.add("select"), document.addEventListener("pointerdown", this.onOutside);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("pointerdown", this.onOutside);
	}
	updated(e) {
		this.open && (e.has("active") || e.has("open")) && this.querySelector(`#${this.uid}-${this.active}`)?.scrollIntoView({ block: "nearest" });
	}
	get chosen() {
		return Math.max(0, this.options.findIndex((e) => e.value === this.value));
	}
	show() {
		this.active = this.chosen, this.open = !0;
	}
	pick(e) {
		let t = this.options[e];
		this.open = !1, t && t.value !== this.value && this.dispatchEvent(new CustomEvent("change", { detail: t.value }));
	}
	onKey(e) {
		let t = this.options.length - 1, { key: n } = e;
		if (!this.open) {
			[
				"ArrowDown",
				"ArrowUp",
				"Enter",
				" "
			].includes(n) && (e.preventDefault(), this.show());
			return;
		}
		if (n === "Escape" || n === "Tab") {
			this.open = !1, n === "Escape" && e.stopPropagation();
			return;
		}
		let r = {
			ArrowDown: Math.min(t, this.active + 1),
			ArrowUp: Math.max(0, this.active - 1),
			Home: 0,
			End: t
		}[n];
		if (r !== void 0) e.preventDefault(), this.active = r;
		else if (n === "Enter" || n === " ") e.preventDefault(), this.pick(this.active);
		else if (n.length === 1) {
			let e = n.toLowerCase(), t = this.options.map((e, t) => (this.active + 1 + t) % this.options.length).find((t) => this.options[t].label.toLowerCase().startsWith(e));
			t !== void 0 && (this.active = t);
		}
	}
	render() {
		let e = this.options[this.chosen];
		return T`
      <button
        class="select-button"
        role="combobox"
        aria-haspopup="listbox"
        aria-label=${this.label}
        aria-expanded=${String(this.open)}
        aria-controls="${this.uid}-list"
        aria-activedescendant=${this.open ? `${this.uid}-${this.active}` : D}
        @click=${() => this.open ? this.open = !1 : this.show()}
        @keydown=${this.onKey}
      >
        <span class="select-value">${e?.label ?? ""}</span>
        ${M("descending", 14)}
      </button>
      <ul class="select-list" id="${this.uid}-list" role="listbox" aria-label=${this.label} ?hidden=${!this.open}>
        ${this.options.map((e, t) => T`
            <li
              id="${this.uid}-${t}"
              role="option"
              class=${t === this.active ? "active" : ""}
              aria-selected=${String(e.value === this.value)}
              @pointermove=${() => this.active = t}
              @click=${() => this.pick(t)}
            >
              <span class="select-label">${e.label}</span>
              ${e.hint ? T`<span class="select-hint">${e.hint}</span>` : D}
            </li>
          `)}
      </ul>
    `;
	}
};
customElements.define("rapidoc-mock-select", ei);
// ui/format.js
var N = (e) => e.toLocaleString("en"), ti = (e, t, n = `${t}s`) => e === 1 ? t : n, P = (e, t, n) => `${N(e)} ${ti(e, t, n)}`, ni = (e) => e === "createMany" ? "create many" : e, F = (e) => e === null ? "null" : e === void 0 ? "" : typeof e == "object" ? JSON.stringify(e) : String(e), ri = (e) => {
	if (e == null) return "";
	try {
		return JSON.stringify(JSON.parse(e), null, 2);
	} catch {
		return String(e);
	}
}, ii = (e) => e ? e[0].toUpperCase() + e.slice(1) : "", I = (e) => e ? String(e).split("`").map((e, t) => t % 2 ? T`<code class="name">${e}</code>` : e) : "", ai = (e) => String(e ?? "").replaceAll("`", ""), 
// ui/components/parts.js
L = (e, t, n, r) => T`
  <div class="title with-icon">
    ${M(e, 44)}
    <div>
      <h1>
        ${t}${r === void 0 ? D : T` <span class="title-count">${N(r)}</span>`}
      </h1>
      ${n ? T`<p>${n}</p>` : D}
    </div>
  </div>
`, oi = (e, t, n, r) => T`
  <div class="segmented" role="group" aria-label=${e}>
    ${t.map(([e, t]) => T`
        <button
          class=${n === e ? "current" : ""}
          aria-pressed=${n === e ? "true" : "false"}
          @click=${() => r(e)}
        >
          ${t}
        </button>
      `)}
  </div>
`, si = ({ label: e, onClose: t, kind: n = "" }, r) => T`
  <aside class="drawer ${n}" aria-label=${e} @keydown=${(e) => e.key === "Escape" && t()}>
    <button class="close" aria-label="Close" title="Close (Esc)" @click=${t}>
      ${M("close")}
    </button>
    <div class="drawer-body">${r}</div>
  </aside>
`, ci = (e) => T`<span class="twist${e ? " open" : ""}">${M("chevron")}</span>`, li = (e) => ({
	click: (t) => {
		!t.target.closest("a, button") && !getSelection()?.toString() && e();
	},
	key: (t) => {
		t.target !== t.currentTarget || t.key !== "Enter" && t.key !== " " || (t.preventDefault(), e());
	}
}), ui = (e, { label: t, of: n, height: r } = {}) => {
	let i = e.filter((e) => e.value > 0), a = n === void 0 ? 0 : Math.max(0, n - i.reduce((e, t) => e + t.value, 0));
	return T`<span
    class="bars${n === void 0 ? "" : " meter"}"
    style=${r ? `--bar-height: ${r}px` : D}
    role=${t ? "img" : D}
    aria-label=${t || D}
    aria-hidden=${t ? D : "true"}
  >
    ${i.map((e) => T`<span
          style="flex-grow: ${e.value}; background: ${e.color}"
          title=${e.title || D}
        ></span>`)}
    ${a ? T`<span class="rest" style="flex-grow: ${a}"></span>` : D}
  </span>`;
}, 
// ui/components/screen.js
R = class extends A {
	createRenderRoot() {
		return this;
	}
	connectedCallback() {
		super.connectedCallback(), this.classList.add("screen");
	}
	read(e, t, n) {
		this.reads ??= {};
		let r = this.reads[e] = Symbol(t);
		return this.app.run(async () => {
			let i = await this.app.call(t);
			this.reads[e] === r && n(i);
		});
	}
}, 
// ui/labels.js
z = {
	confident: "Stateful",
	needsReview: "Needs review",
	plainMock: "Static"
}, di = {
	confident: "var(--ok)",
	needsReview: "var(--warn)",
	plainMock: "var(--plain)"
}, ea = {
	confident: "Reads and changes stored records; nothing was assumed.",
	needsReview: "Reads and changes stored records, with a best guess where the spec left a gap.",
	plainMock: "Keeps no data; returns the same example or generated answer every time."
}, ta = {
	confident: "Reads and changes stored records. The spec says clearly which resource this operation works on, so what you create shows up in later calls.",
	needsReview: T`Reads and changes stored records too, but the spec left a gap and RapiMock filled it
    with a best guess, such as which field is the key. Check each guess, and correct it in
    <code>mock.config.yaml</code> if it's wrong.`,
	plainMock: "Keeps no data. No resource fits this operation, so it returns the spec's example, or generated data, the same on every call. Nothing you send is stored."
}, na = (e) => `for its resource: ${e}`, ra = (e, t = ea[e]) => T`<span class="badge ${e}" title=${ai(t)}>${z[e]}</span>`, ia = (e) => T`<span class="method ${String(e).toLowerCase()}">${String(e).toUpperCase()}</span>`, 
// ui/lint.js
B = (e) => e?.checked > 0, V = ({ checked: e, passed: t }) => `${t === e ? 100 : Math.min(99, Math.floor(100 * t / e))}%`, aa = (e) => ui([{
	value: e.passed,
	color: "var(--meter, var(--ok))"
}], {
	of: e.checked,
	height: 6
});
function oa(e) {
	let t = e.problems.filter((e) => e.severity === "error").length;
	return {
		errors: t,
		warnings: e.problems.length - t
	};
}
var sa = (e) => e.errors || e.warnings ? T`${e.errors ? T`<span class="errors">${P(e.errors, "error")}</span>` : ""}${e.errors && e.warnings ? ", " : ""}${e.warnings ? T`<span class="warnings">${P(e.warnings, "warning")}</span>` : ""}` : T`<span class="clean">clean</span>`, ca = (e, { label: t, href: n, title: r = "", current: i = !1, rule: a = !1, expanded: o }) => T`
  <a
    class="lint-row${a ? " rule" : ""}${i ? " current" : ""}${o ? " open" : ""}"
    href=${n}
    title=${r}
    aria-current=${i ? "true" : "false"}
    aria-expanded=${typeof o == "boolean" ? String(o) : D}
  >
    ${o === void 0 ? D : T`<span class="arrow">${o === null ? D : ci(o)}</span>`}
    <span class="label">${t}</span>
    ${B(e) ? T`${aa(e)}<span class="share">${V(e)}</span>` : T`<span></span><span></span>`}
    <span class="found">${sa(e)}</span>
  </a>
`;
function la(e = "") {
	let t = e.replace(/\s*Needs @rapidoc\/mock[^.]*\.\s*/g, " ").trim().split(": ")[0].split(", so ")[0].replace(/\.$/, "");
	return /^[A-Z](?![A-Z])/.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
}
var ua = (e, { size: t = 64, inside: n = !1 } = {}) => {
	let r = 2 * Math.PI * 26;
	return T`<svg
    class="ring"
    viewBox="0 0 64 64"
    width=${t}
    height=${t}
    role="img"
    aria-label="${V(e)} of ${N(e.checked)} checks passed"
  >
    <title>${N(e.passed)} of ${N(e.checked)} checks passed</title>
    <circle
      class="fill"
      cx="32"
      cy="32"
      r=${26}
      stroke-width="8"
      stroke-dasharray="${r * e.passed / e.checked} ${r}"
      transform="rotate(-90 32 32)"
    ></circle>
    ${n ? lt`<text class="ring-share" x="32" y="32">${V(e)}</text>` : D}
  </svg>`;
}, 
// ui/views/dashboard.js
da = class extends R {
	static properties = {
		app: { attribute: !1 },
		api: { attribute: !1 },
		lint: { attribute: !1 },
		allAssumptions: { state: !0 }
	};
	constructor() {
		super(), this.allAssumptions = !1;
	}
	lintCard() {
		let { app: e, lint: t } = this;
		if (!t || t.error) return T`<section class="card">
        <h2>Lint</h2>
        <p class="hint">${t ? `Lint failed: ${t.error}` : "Linting the spec…"}</p>
      </section>`;
		let n = t.summary, r = (t) => e.href("lint", "", void 0, t), { errors: i, warnings: a } = oa(t);
		return T`
      <section class="card lint-card">
        <div class="row">
          <h2>${t.linted ? "Lint" : "Not valid OpenAPI"}</h2>
          <span class="grow"></span>
          <a href=${r()}>
            ${t.problems.length ? `See all ${P(t.problems.length, "finding")} →` : "See the rules that ran →"}
          </a>
        </div>
        <div class="lint-card-body">
          <div class="lint-card-total">
            ${B(n) ? ua(n, {
			size: 112,
			inside: !0
		}) : D}
            ${B(n) ? T`<p class="hint">of ${N(n.checked)} checks passed</p>` : D}
            <ul class="lint-card-counts">
              <li><b class=${i ? "errors" : ""}>${N(i)}</b> ${ti(i, "error")}</li>
              <li><b class=${a ? "warnings" : ""}>${N(a)}</b> ${ti(a, "warning")}</li>
            </ul>
          </div>
          ${n?.categories.length ? T`<table class="plain lint-categories">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th><span class="visually-hidden">Share passed</span></th>
                      <th class="number">Passed</th>
                      <th class="number">Found</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${n.categories.map((e) => T`
                        <tr
                          class="opens"
                          title=${e.about}
                          @click=${li(() => location.hash = r({ category: e.id })).click}
                        >
                          <td><a href=${r({ category: e.id })}>${e.title}</a></td>
                          <td class="meter-cell">
                            ${B(e) ? aa(e) : D}
                          </td>
                          <td class="number">
                            ${B(e) ? V(e) : T`<span class="hint">—</span>`}
                          </td>
                          <td class="number">${sa(e)}</td>
                        </tr>
                      `)}
                  </tbody>
                </table>` : D}
        </div>
      </section>
    `;
	}
	render() {
		let { app: e, api: t } = this, n = t.operations.length || 1, r = t.resources.reduce((e, t) => e + t.records, 0), i = t.resources.filter((e) => e.review), a = t.operations.filter((e) => e.label === "needsReview" && e.why), o = [...i.map((t) => ({
			kind: "Resource",
			what: T`<code>${t.name}</code>`,
			why: t.review,
			href: e.href("resources", t.name)
		})), ...a.map((t) => ({
			kind: "Operation",
			what: T`${ia(t.method)} <code>${t.path}</code>`,
			why: t.why,
			href: e.href("operations", t.id)
		}))], s = this.allAssumptions ? o : o.slice(0, 8), c = t.labels.needsReview - a.length;
		return T`
    ${L("dashboard", t.title || t.id, T`Served at <code>/${t.id}</code>. What the mock worked out from this spec.`)}
    <div class="cards">
      <a class="card stat with-icon" href=${e.href("operations")}>
        <b>${t.operations.length}</b><span>Operations</span>${M("operations", 40)}
      </a>
      <a class="card stat with-icon" href=${e.href("resources")}>
        <b>${t.resources.length}</b><span>Resources</span>${M("resources", 40)}
      </a>
      <a class="card stat with-icon" href=${e.href("resources")}>
        <b>${r}</b><span>Records</span>${M("records", 40)}
      </a>
    </div>

    ${this.lint === void 0 ? D : this.lintCard()}

    <section class="card">
      <h2>Operations by label</h2>
      <div class="legend">
        ${Object.keys(z).map((r) => {
			let i = T`
            <span class="legend-head">
              ${ra(r)}
              <b>${t.labels[r]}</b>
              <span class="hint">${Math.round(100 * t.labels[r] / n)}%</span>
            </span>
            <span class="legend-help">${ta[r]}</span>
          `;
			return t.labels[r] ? T`<a
                class="legend-item"
                href=${e.href("operations", "", void 0, { label: r })}
                title="See the ${t.labels[r]} ${z[r]} operations"
                >${i}</a
              >` : T`<div class="legend-item">${i}</div>`;
		})}
      </div>
      ${ui(Object.keys(z).map((e) => ({
			value: t.labels[e],
			color: di[e],
			title: `${t.labels[e]} ${z[e]}`
		})), {
			label: "Share of operations per label",
			height: 10
		})}
    </section>

    <section class="card">
      <h2>Assumptions RapiMock made that need your review (${o.length})</h2>
      ${o.length ? T`
            <p class="hint">
              Where the spec left something open, the mock guessed. These are its guesses: about
              ${P(i.length, "resource")} (a key, a path) and
              ${P(a.length, "operation")}. Check each one, and state the right answer in
              <code>mock.config.yaml</code> where it guessed wrong.
            </p>
            <div class="scroll">
              <table class="plain">
                <thead>
                  <tr>
                    <th>Kind</th>
                    <th>Resource or operation</th>
                    <th>What was assumed</th>
                  </tr>
                </thead>
                <tbody>
                  ${s.map((e) => T`
                      <tr>
                        <td class="hint">${e.kind}</td>
                        <td class="path"><a href=${e.href}>${e.what}</a></td>
                        <td>${I(e.why)}</td>
                      </tr>
                    `)}
                </tbody>
              </table>
            </div>
            <div class="row">
              ${o.length > 8 ? T`<button @click=${() => this.allAssumptions = !this.allAssumptions}>
                      ${this.allAssumptions ? "Show the first 8" : `Show all ${o.length}`}
                    </button>` : D}
              <span class="hint">
                ${P(t.labels.needsReview, "operation")} ${ti(t.labels.needsReview, "is", "are")}
                labelled Needs review:
                ${a.length} for an assumption of ${ti(a.length, "its", "their")}
                own${c > 0 ? `, ${c} for one about ${ti(c, "its", "their")} resource` : ""}.
              </span>
              <a href=${e.href("operations", "", void 0, { label: "needsReview" })}>See them all</a>
            </div>
          ` : T`<p class="hint">The mock made no assumption that needs a look.</p>`}
    </section>

    <section class="card">
      <h2>Resources</h2>
      ${t.resources.length ? T`
            <ul class="chips">
              ${t.resources.map((t) => T`
                  <li>
                    <a href=${e.href("resources", t.name)}>
                      ${t.name} <span class="count">${t.records}</span>
                    </a>
                  </li>
                `)}
            </ul>
          ` : T`<p class="hint">
            The mock found no resource in this spec: every operation is static, answered from examples or generated data.
          </p>`}
    </section>
  `;
	}
};
customElements.define("rapidoc-mock-dashboard", da);
// ui/views/import.js
var eo = class extends R {
	static properties = {
		app: { attribute: !1 },
		server: { attribute: !1 },
		problem: { state: !0 },
		working: { state: !0 },
		over: { state: !0 }
	};
	constructor() {
		super(), this.problem = "", this.working = "", this.over = !1;
	}
	async send(e, t) {
		this.problem = "", this.working = e;
		try {
			let e = await this.app.call("/apis", {
				method: "POST",
				body: t
			});
			await this.app.load();
			let n = new Promise((e) => addEventListener("hashchange", e, { once: !0 }));
			location.hash = this.app.href("dashboard", "", e.id), await n, this.app.notice = `${e.title || e.id} is served under /${e.id}.`;
		} catch (e) {
			this.problem = e.message;
		} finally {
			this.working = "";
		}
	}
	async sendFile(e) {
		e && await this.send("file", {
			text: await e.text(),
			name: e.name
		});
	}
	async removeImported(e) {
		this.problem = "";
		try {
			await this.app.call(`/apis/${encodeURIComponent(e.id)}`, { method: "DELETE" }), await this.app.load(), this.app.notice = `${e.title || e.id} is no longer served.`;
		} catch (e) {
			this.problem = e.message;
		}
	}
	render() {
		let e = (this.server?.apis || []).filter((e) => e.imported), t = !!this.working;
		return T`
      ${L("import", "Import spec", "Add a spec to this mock while it runs. It is served under its own path, with state, until the mock stops.")}

      <section class="card">
        <h2>From an address</h2>
        <form
          class="row"
          @submit=${(e) => {
			e.preventDefault();
			let t = new FormData(e.target).get("url").trim();
			t && this.send("address", { url: t });
		}}
        >
          <input
            class="grow"
            name="url"
            type="url"
            required
            spellcheck="false"
            aria-label="The spec's address"
            placeholder="https://example.com/openapi.yaml or http://localhost:8000/openapi.json"
          />
          <button class="primary" type="submit" ?disabled=${t}>
            ${this.working === "address" ? "Loading…" : "Load"}
          </button>
        </form>
        <p class="hint">
          The mock reads it once. Relative <code>$ref</code>s are read from the same server.
        </p>
      </section>

      <section class="card">
        <h2>From a file</h2>
        <div
          class=${this.over ? "drop over" : "drop"}
          @dragover=${(e) => {
			e.preventDefault(), this.over = !0;
		}}
          @dragleave=${() => this.over = !1}
          @drop=${(e) => {
			e.preventDefault(), this.over = !1, this.sendFile(e.dataTransfer.files[0]);
		}}
        >
          <span>Drop a YAML or JSON file here, or</span>
          <button ?disabled=${t} @click=${() => this.querySelector("#import-file").click()}>
            ${this.working === "file" ? "Importing…" : "Choose a file"}
          </button>
          <input
            id="import-file"
            type="file"
            accept=".yaml,.yml,.json,application/json,text/yaml"
            hidden
            @change=${(e) => {
			this.sendFile(e.target.files[0]), e.target.value = "";
		}}
          />
        </div>
        <p class="hint">One file: a <code>$ref</code> to another file is not followed.</p>
      </section>

      <section class="card">
        <h2>Paste a spec</h2>
        <form
          class="stack"
          @submit=${(e) => {
			e.preventDefault();
			let t = new FormData(e.target).get("text");
			t.trim() && this.send("text", { text: t });
		}}
        >
          <textarea
            name="text"
            rows="8"
            spellcheck="false"
            aria-label="An OpenAPI spec, as YAML or JSON"
            placeholder="An OpenAPI 3.0, 3.1 or 3.2 spec, as YAML or JSON"
          ></textarea>
          <div class="row">
            <button class="primary" type="submit" ?disabled=${t}>
              ${this.working === "text" ? "Importing…" : "Import"}
            </button>
          </div>
        </form>
      </section>

      ${this.problem ? T`<p class="banner error" role="alert">${this.problem}</p>` : D}

      <section class="card">
        <h2>Imported specs (${e.length})</h2>
        ${e.length ? T`<table class="plain">
                <thead>
                  <tr>
                    <th>API</th>
                    <th>Served at</th>
                    <th class="number">Operations</th>
                    <th><span class="visually-hidden">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  ${e.map((e) => T`
                      <tr>
                        <td>
                          <a href=${this.app.href("dashboard", "", e.id)}>${e.title || e.id}</a>
                        </td>
                        <td class="path">/${e.id}</td>
                        <td class="number">${e.operations}</td>
                        <td class="number">
                          <button @click=${() => this.removeImported(e)}>Remove</button>
                        </td>
                      </tr>
                    `)}
                </tbody>
              </table>` : T`<p class="hint">
                None yet. The specs the mock was started with stay, and can't be removed here.
              </p>`}
      </section>
    `;
	}
};
customElements.define("rapidoc-mock-import", eo);
var to = 3;
function no(e, t, n, r) {
	let i = t === "error" ? "errors" : "warnings", a = t === "error" ? "Errors" : "Warnings", o = n.filter((e) => e[i] > 0), s = o.filter((e) => !r.has(e.id)), c = [...o.filter((e) => r.has(e.id)).map((e) => ({
		name: e.title,
		value: e[i],
		color: r.get(e.id)
	})), ...s.length ? [{
		name: s.length === 1 ? s[0].title : "Other",
		about: s.map((e) => `${e.title} ${N(e[i])}`).join(", "),
		value: s.reduce((e, t) => e + t[i], 0),
		color: "var(--series-other)"
	}] : []], l = c.map((e) => `${e.name} ${N(e.value)}`).join(", ");
	return T`<div class="card stat lint-stat">
    <div class="figure">
      <b>${N(e)}</b>
      <span>${a}</span>
    </div>
    ${c.length ? T`<div class="split-by">
            <ul class="key">
              ${c.map((e) => T`<li title=${e.about || D}>
                  <span class="swatch" style="background: ${e.color}"></span>
                  <span class="name">${e.name}</span>
                  <span class="value">${N(e.value)}</span>
                </li>`)}
            </ul>
            ${ui(c.map((n) => ({
		value: n.value,
		color: n.color,
		title: `${n.about || n.name}: ${P(n.value, t)}, ${Math.round(100 * n.value / e)}%`
	})), { label: `${a} by category: ${l}` })}
          </div>` : T`<p class="none">None found.</p>`}
  </div>`;
}
var ro = 100, io = class extends R {
	static properties = {
		app: { attribute: !1 },
		lint: { attribute: !1 },
		category: { type: String },
		rule: { type: String },
		filter: { state: !0 },
		severity: { state: !0 },
		limit: { state: !0 }
	};
	constructor() {
		super(), this.category = "", this.rule = "", this.filter = "", this.severity = "", this.limit = ro;
	}
	willUpdate(e) {
		[
			"lint",
			"category",
			"rule",
			"filter",
			"severity"
		].some((t) => e.has(t)) && (this.limit = ro);
	}
	about(e, t) {
		if (e) {
			let t = `Checks that ${la(e.description)}.`;
			return T`<p class="checks" title=${t}>${t}</p>`;
		}
		if (t) {
			let e = `Checks ${t.about.split(", which ")[0]}.`;
			return T`<p class="checks" title=${e}>${e}</p>`;
		}
		return T`<p class="checks hint">Every finding of every rule. Pick a category or a rule to narrow it.</p>`;
	}
	found(e) {
		return e ? T`<p class="found-line ${e.errors ? "errors" : e.warnings ? "warnings" : "clean"}">
      ${function(e) {
			let t = [e.errors ? P(e.errors, "error") : "", e.warnings ? P(e.warnings, "warning") : ""].filter(Boolean).join(" and ");
			if (!B(e)) return t ? `Found ${t}.` : "Found nothing.";
			let n = P(e.checked, "check");
			return t ? `Found ${t} in ${n}; ${V(e)} passed.` : `Found nothing: all ${n} passed.`;
		}(e)}
    </p>` : D;
	}
	render() {
		let { app: e, lint: t } = this;
		if (!t || t.error) return T`
        ${L("lint", "Lint", "What the spec could say more clearly.")}
        ${t ? T`<p class="banner error" role="alert">Lint failed: ${t.error}</p>` : T`<p class="empty">Linting the spec…</p>`}
      `;
		let n = t.summary, r = n?.categories || [], { errors: i, warnings: a } = oa(t), o = function(e) {
			let t = new Set([...e].filter((e) => e.errors + e.warnings > 0).sort((e, t) => t.errors + t.warnings - (e.errors + e.warnings)).slice(0, to).map((e) => e.id)), n = /* @__PURE__ */ new Map();
			for (let r of e) t.has(r.id) && n.set(r.id, `var(--series-${n.size + 1})`);
			return n;
		}(r), s = r.find((e) => this.rule ? e.rules.some((e) => e.name === this.rule) : e.id === this.category), c = this.rule ? s?.rules.find((e) => e.name === this.rule) : null, l = c ? [c.name] : s ? s.rules.map((e) => e.name) : null, u = l ? t.problems.filter((e) => l.includes(e.rule)) : t.problems, d = this.filter.trim().toLowerCase(), f = u.filter((e) => (!this.severity || e.severity === this.severity) && (!d || `${e.rule} ${e.message} ${e.pointer.join(" ")}`.toLowerCase().includes(d))), p = f.slice(0, this.limit), m = (t) => e.href("lint", "", void 0, t);
		return T`
      ${L("lint", t.linted ? "Lint" : "Not valid OpenAPI", t.linted ? T`What the spec could say more clearly, by the rules of <code>rapidoc lint --stateful</code>.` : "The spec is not valid OpenAPI, so it was not linted. Fix these errors first.")}
      ${t.mockError ? T`<p class="banner error">The mock can't start on this spec: ${t.mockError}</p>` : D}
      <div class="cards lint-cards">
        ${B(n) ? T`<div class="card stat lint-stat">
    ${ua(n)}
    <div class="figure">
      <b>${V(n)}</b>
      <span>of ${N(n.checked)} checks passed</span>
    </div>
  </div>` : D}
        ${no(i, "error", r, o)}
        ${no(a, "warning", r, o)}
      </div>
      <div class="lint-layout">
        <div class="lint-head">
          <div class="row">
            <h2>
              ${c ? T`<code>${c.name}</code>` : s?.title || "All findings"}
            </h2>
            ${l ? T`<a href=${m()}>All findings</a>` : D}
          </div>
          ${this.about(c, s)}
        </div>
        ${r.length ? T`
                <nav class="card side lint-rows" aria-label="Categories and rules">
                  ${r.map((e) => {
			let t = e === s;
			return T`
                      ${ca(e, {
				label: e.title,
				title: e.about,
				href: t && !c ? m() : m({ category: e.id }),
				current: t && !c,
				expanded: t
			})}
                      ${t ? T`<div class="lint-rules">
                              ${e.rules.map((e) => ca(e, {
				label: e.name,
				title: `Checks that ${la(e.description)}.`,
				href: m({ rule: e.name }),
				current: e === c,
				rule: !0,
				expanded: null
			}))}
                            </div>` : D}
                    `;
		})}
                </nav>
              ` : D}
        <div class="lint-controls">
          ${this.found(c || s || n)}
          <div class="row">
          <input
            type="search"
            placeholder="Filter findings"
            aria-label="Filter findings"
            .value=${this.filter}
            @input=${(e) => this.filter = e.target.value}
          />
          ${oi("Severity", [
			["", "All"],
			["error", "Errors"],
			["warning", "Warnings"]
		], this.severity, (e) => this.severity = e)}
          <span class="hint">
            ${f.length === t.problems.length ? P(f.length, "finding") : `${N(f.length)} of ${P(t.problems.length, "finding")}`}
          </span>
        </div>
        </div>
        <div class="pane">
          ${f.length ? T`
                  <ol class="card findings">
                    ${p.map((e) => T`
                        <li>
                          <div class="meta">
                            <span class="severity ${e.severity}">${e.severity}</span>
                            ${r.length ? T`<a href=${m({ rule: e.rule })}><code>${e.rule}</code></a>` : T`<code>${e.rule}</code>`}
                            <span>${e.file ? `${e.file}:${e.line}` : `line ${e.line}`}</span>
                          </div>
                          <div>${e.message}</div>
                          ${e.pointer.length ? T`<code class="where">${e.pointer.join(" › ")}</code>` : D}
                        </li>
                      `)}
                  </ol>
                  ${f.length > p.length ? T`<div class="row">
                          <button @click=${() => this.limit += ro}>
                            Show ${Math.min(ro, f.length - p.length)} more
                          </button>
                          <button @click=${() => this.limit = f.length}>
                            Show all ${N(f.length)}
                          </button>
                          <span class="hint">${N(p.length)} shown</span>
                        </div>` : D}
                ` : T`<p class="empty">
                  ${u.length ? "No finding matches." : "Nothing found here."}
                </p>`}
        </div>
      </div>
    `;
	}
};
customElements.define("rapidoc-mock-lint", io);
// ui/views/operation-detail.js
var ao = (e) => {
	if (!e?.contentTypes) return "no body";
	let t = e.schema ? e.schema : "an unnamed schema";
	return `${e.many ? "a list of " : ""}${t}${e.inside ? `, inside ${e.inside}` : ""}`;
}, oo = (e) => T`<span class="status s${/^[1-5]/.test(e) ? e[0] : "d"}">${e}</span>`, so = class extends R {
	static properties = {
		app: { attribute: !1 },
		api: { type: String },
		operation: { type: String },
		operations: { attribute: !1 },
		resources: { attribute: !1 },
		version: { type: Number },
		detail: { state: !0 },
		picked: { state: !0 },
		samples: { state: !0 },
		open: { state: !0 }
	};
	constructor() {
		super(), this.detail = null, this.picked = "", this.samples = {}, this.open = !1;
	}
	get address() {
		return `/model/${encodeURIComponent(this.api)}/operations/${encodeURIComponent(this.operation)}`;
	}
	updated(e) {
		e.has("open") && this.open && this.querySelector(".drawer.response .close")?.focus(), [
			"api",
			"operation",
			"version"
		].some((t) => e.has(t)) && (this.picked = "", this.samples = {}, this.open = !1, this.reads = {}, this.read("detail", this.address, (e) => this.detail = e));
	}
	pick(e) {
		if (this.open = !0, e.returned) {
			this.picked = "";
			return;
		}
		if (this.picked = e.code, this.samples[e.code]) return;
		let { operation: t } = this;
		this.read(`sample ${e.code}`, `${this.address}?code=${encodeURIComponent(e.code)}`, ({ sample: n }) => {
			t === this.operation && (this.samples = {
				...this.samples,
				[e.code]: n
			});
		});
	}
	render() {
		let { app: e } = this, t = this.detail;
		if (!t) return T`<p class="empty">Loading…</p>`;
		let n = (this.operations || []).filter((e) => e.path === t.path), r = new Set((this.resources || []).map((e) => e.name)), i = (this.resources || []).find((e) => e.name === t.resource)?.review, a = /key|matches no field/.test(i || ""), o = (e) => e.review || (a && t.keyFrom === `${e.in}.${e.name}` ? i : void 0), s = t.parameters.some(o), c = this.picked || t.responses.find((e) => e.returned)?.code || "", l = this.picked ? this.samples[this.picked] : t.sample, u = (e) => e.returned || /^[1-5]\d\d$/.test(e.code), d = (e) => li(() => this.pick(e));
		return T`
    <p><a href=${e.href("operations")}>← Operations</a></p>
    <div class="title">
      <h1 class="wrap op-title">${ia(t.method)} <code>${t.path}</code></h1>
      <p>${t.summary || t.id}</p>
    </div>
    ${n.length > 1 ? T`<nav class="tabs methods" aria-label="Methods of ${t.path}">
            ${n.map((n) => T`
                <a
                  href=${e.href("operations", n.id)}
                  class=${n.id === t.id ? "current" : ""}
                  aria-current=${n.id === t.id ? "page" : "false"}
                  title=${n.summary || n.id}
                  >${ia(n.method)}</a
                >
              `)}
          </nav>` : D}

    <section class="card">
      <h2>What the mock does</h2>
      <p>${I(t.does)}</p>
      <div class="row">
        ${ra(t.label)}
        ${t.review ? T`${t.review.other ? T`<span class="hint">${I(t.review.other)}.</span>` : D}
              <button
                class="link"
                @click=${() => this.querySelector("#parameters")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		})}
              >
                ${P(t.review.parameters, "parameter")} to review
              </button>` : t.why ? T`<span class="hint">${I(t.why)}</span>` : i ? T`<span class="hint">${I(na(i))}</span>` : T`<span class="hint">${ea[t.label]}</span>`}
      </div>
      ${t.resource ? T`
            <ul class="facts">
              <li>
                Resource:
                <a href=${e.href("resources", `${t.resource}/schema`)}>${t.resource}</a>
                (<a href=${e.href("resources", t.resource)}>records</a>)
              </li>
            </ul>
          ` : D}
      <p class="hint note">
        To get a particular documented response instead, send the request header
        <code>Prefer: code=404</code> (any status the spec documents), or
        <code>Prefer: example=&lt;name&gt;</code> for one of the spec's named examples. The mock then
        answers exactly as the spec writes that response, and stores nothing.
      </p>
    </section>

    ${t.parameters.length ? T`
          <section class="card" id="parameters">
            <h2>Parameters</h2>
            <div class="scroll">
              <table class="plain">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>In</th>
                    <th>Type</th>
                    <th>Used by the mock for</th>
                    ${s ? T`<th>Needs review</th>` : D}
                  </tr>
                </thead>
                <tbody>
                  ${t.parameters.map((e) => T`
                      <tr title=${e.description || ""}>
                        <td>
                          <code>${e.name}</code>
                          ${e.required ? T`<span class="tag">required</span>` : D}
                          ${o(e) ? ((e) => T`<span class="review-mark" role="img" aria-label="Needs review" title="Needs review: ${ai(e)}"></span>`)(o(e)) : D}
                        </td>
                        <td>${e.in}</td>
                        <td>${e.type}</td>
                        <td>${I(e.role) || T`<span class="hint">validated only</span>`}</td>
                        ${s ? T`<td class="to-review">${I(o(e))}</td>` : D}
                      </tr>
                    `)}
                </tbody>
              </table>
            </div>
          </section>
        ` : D}

    <section class="card">
      <h2>Request body</h2>
      ${t.request ? T`<p>
            ${t.request.required ? "Required" : "Optional"}: ${ao(t.request)}
            <span class="hint">${(t.request.contentTypes || []).join(", ")}</span>
          </p>` : T`<p class="hint">None.</p>`}
    </section>

    <section class="card">
      <h2>Responses</h2>
      <p class="hint">Select a response to see its sample.</p>
      <div class="scroll">
        <table
          class="plain responses"
          @keydown=${(e) => e.key === "Escape" && this.open && (this.open = !1)}
        >
          <thead>
            <tr>
              <th>Status</th>
              <th>Schema</th>
              <th>Data source</th>
              <th>Returned when</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            ${t.responses.map((t) => T`
                <tr
                  class=${this.open && t.code === c ? "current" : ""}
                  tabindex=${u(t) ? "0" : D}
                  aria-selected=${u(t) ? String(this.open && t.code === c) : D}
                  @click=${u(t) ? d(t).click : D}
                  @keydown=${u(t) ? d(t).key : D}
                >
                  <td>${oo(t.code)}</td>
                  <td>
                    ${t.schema ? T`${t.many ? "list of " : ""}${r.has(t.schema) ? T`<a href=${e.href("resources", `${t.schema}/schema`)}>${t.schema}</a>` : T`<code>${t.schema}</code>`}${t.inside ? T` <span class="hint">in ${t.inside}</span>` : D}` : t.contentTypes ? T`<span class="hint">unnamed schema</span>` : T`<span class="hint">—</span>`}
                    ${t.contentTypes ? T`<div class="hint">${t.contentTypes.join(", ")}</div>` : D}
                  </td>
                  <td>${t.body === "example" ? "Spec example" : t.body === "examples" ? t.examples.length === 1 ? T`Named example <code>${t.examples[0]}</code>` : T`Named example <code>${t.examples[0]}</code>
            <span class="hint">(${t.examples.length - 1} more)</span>` : t.body === "generated" ? "Schema (generated)" : T`<span class="hint">No body</span>`}</td>
                  <td>
                    ${t.returned ? T`<span class="clean">by default</span>` : /^[1-5]\d\d$/.test(t.code) ? T`<span class="hint">header</span> <code>Prefer: code=${t.code}</code>` : T`<span class="hint">for an undocumented code</span>`}
                  </td>
                  <td>${t.description || ""}</td>
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    </section>

    ${this.open ? si({
			label: `Sample response ${c}`,
			onClose: () => this.open = !1,
			kind: "response"
		}, T`
              <h3>Sample response ${c ? oo(c) : D}</h3>
              ${l ? l.error ? T`<p class="hint">The mock could not make one: ${l.error}</p>` : T`
                        <p class="hint">
                          Status ${l.status},
                          ${l.source === "generated" ? "generated from the schema" : l.source === "empty" ? "with no body" : `from the spec's ${l.source}`}.
                          ${this.picked ? T`A request with the header
                                  <code>Prefer: code=${this.picked}</code> gets it; nothing is stored.` : t.action === "none" ? "This is what a call returns." : "It shows the shape: a call returns stored records in its place."}
                        </p>
                        <pre class="sample">${ri(l.body) || "(no body)"}</pre>
                      ` : T`<p class="empty">Loading…</p>`}
            `) : D}
  `;
	}
};
customElements.define("rapidoc-mock-operation-detail", so);
// ui/views/operations.js
var co = (e) => e.split("/").map((e, t) => t ? T`/<wbr /><span class="nowrap">${e}</span>` : T`<span class="nowrap">${e}</span>`), lo = {
	POST: "create",
	PUT: "update",
	PATCH: "patch",
	DELETE: "delete"
}, uo = (e) => e.method === "GET" || lo[e.method] !== e.action ? ni(e.action) : "", es = "path", ts = class extends R {
	static properties = {
		app: { attribute: !1 },
		api: { attribute: !1 },
		operation: { type: String },
		only: { type: String },
		version: { type: Number },
		filter: { state: !0 },
		labels: { state: !0 },
		groupBy: { state: !0 }
	};
	constructor() {
		super(), this.operation = "", this.only = "", this.filter = "", this.labels = new Set(Object.keys(z)), this.groupBy = es;
	}
	willUpdate(e) {
		e.has("only") && z[this.only] && (this.labels = /* @__PURE__ */ new Set([this.only])), e.has("groupBy") && (es = this.groupBy);
	}
	render() {
		let { app: e, api: t } = this;
		if (this.operation) return T`<rapidoc-mock-operation-detail
      .app=${e}
      .api=${t.id}
      .operations=${t.operations}
      .resources=${t.resources}
      .operation=${this.operation}
      .version=${this.version}
    ></rapidoc-mock-operation-detail>`;
		let n = this.filter.trim().toLowerCase(), r = t.operations.filter((e) => this.labels.has(e.label) && (!n || `${e.method} ${e.path} ${e.id} ${e.resource || ""} ${e.why || ""}`.toLowerCase().includes(n))), i = this.groupBy === "resource", a = new Map(t.resources.map((e) => [e.name, e.review])), o = function(e, t) {
			let n = /* @__PURE__ */ new Map();
			for (let r of e) {
				let e = t === "resource" ? r.resource || "" : r.path;
				n.has(e) || n.set(e, []), n.get(e).push(r);
			}
			let r = [...n].map(([e, t]) => ({
				title: e,
				operations: t
			}));
			return t === "resource" && r.sort((e, t) => (e.title === "") - (t.title === "") || e.title.localeCompare(t.title)), r;
		}(r, this.groupBy), s = (e) => {
			let t = new Set(this.labels);
			t.has(e) ? t.delete(e) : t.add(e), this.labels = t;
		};
		return T`
    ${L("operations", "Operations", "Every operation of the spec, with what the mock does for it.", t.operations.length)}
    <div class="row">
      <input
        type="search"
        placeholder="Filter operations"
        aria-label="Filter operations"
        .value=${this.filter}
        @input=${(e) => this.filter = e.target.value}
      />
      ${oi("Group by", [["path", "By path"], ["resource", "By resource"]], this.groupBy, (e) => this.groupBy = e)}
      <div class="label-filters" role="group" aria-label="Labels shown">
        ${Object.keys(z).map((e) => T`
            <label class=${t.labels[e] ? "label-filter" : "label-filter none"} title=${ea[e]}>
              <input
                type="checkbox"
                ?disabled=${!t.labels[e]}
                .checked=${this.labels.has(e)}
                @change=${() => s(e)}
              />
              <span class="dot" style="--dot: ${di[e]}"></span>
              ${z[e]}
              <span class="count">${t.labels[e]}</span>
            </label>
          `)}
      </div>
      <span class="grow"></span>
      <span class="hint">${r.length} of ${t.operations.length} operations</span>
    </div>
    ${r.length ? T`
          <div class="scroll fill">
            <table class="operations">
              <thead>
                <tr>
                  <th class=${i ? "" : "col-path"}>${i ? "Resource" : "Path"}</th>
                  <th>Method</th>
                  ${i ? T`<th class="col-path">Path</th>` : ""}
                  <th>${i ? "Does" : "Resource"}</th>
                  <th>Label</th>
                  <th class="col-why">Why</th>
                </tr>
              </thead>
              ${o.map((t) => T`
                  <tbody>
                    ${t.operations.map((n, r) => T`
                        <tr
                          class="opens"
                          title=${n.summary || n.id}
                          @click=${li(() => location.hash = e.href("operations", n.id)).click}
                        >
                          ${r === 0 ? T`<th
                                  class="group"
                                  scope="rowgroup"
                                  rowspan=${t.operations.length}
                                >
                                  ${i ? t.title ? T`<a href=${e.href("resources", t.title)}
                                            >${t.title}</a
                                          >` : T`<span class="hint">No state</span>` : T`<a
                                          class="path-link"
                                          href=${e.href("operations", n.id)}
                                          title="Open ${t.title}: its methods are tabs there"
                                          ><code>${co(t.title)}</code></a
                                        >`}
                                </th>` : D}
                          <td>
                            <a
                              class="method-link"
                              href=${e.href("operations", n.id)}
                              aria-label="Details of ${n.method} ${n.path}"
                              >${ia(n.method)}</a
                            >
                          </td>
                          ${i ? T`<td class="path"><code>${co(n.path)}</code></td>` : ""}
                          <td>
                            ${n.action === "none" ? T`<span class="hint">no state</span>` : i ? ni(n.action) : T`<a href=${e.href("resources", n.resource)}>${n.resource}</a>
                                    ${uo(n) ? T`<span class="hint">${uo(n)}</span>` : D}`}
                          </td>
                          <td>${ra(n.label)}</td>
                          <td class="why">
                            ${I(n.why || (n.label === "needsReview" && a.get(n.resource) ? na(a.get(n.resource)) : ""))}
                          </td>
                        </tr>
                      `)}
                  </tbody>
                `)}
            </table>
          </div>
        ` : T`<p class="empty">No operation matches.</p>`}
  `;
	}
};
customElements.define("rapidoc-mock-operations", ts);
// ../../node_modules/lit-html/directive-helpers.js
var { I: ns } = un, rs = {}, is = (e, t = rs) => e._$AH = t, 
// ../../node_modules/lit-html/directives/keyed.js
as = nr(class extends rr {
	constructor() {
		super(...arguments), this.key = D;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (is(e), this.key = t), n;
	}
});
// ../../node_modules/@tanstack/table-core/dist/utils.js
function H(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function U(e) {
	if (Array.isArray(e)) return e.map(U);
	if (e && typeof e == "object") {
		let t = Object.getPrototypeOf(e);
		if (t !== Object.prototype && t !== null) return e;
		let n = t === null ? W() : {}, r = Object.keys(e);
		for (let t = 0; t < r.length; t++) {
			let i = r[t];
			Object.defineProperty(n, i, {
				configurable: !0,
				enumerable: !0,
				value: U(e[i]),
				writable: !0
			});
		}
		return n;
	}
	return e;
}
function W() {
	return Object.create(null);
}
function G(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t);
}
function os(e, t) {
	return (n) => {
		(t.options.atoms?.[e] ?? t.baseAtoms[e]).set((e) => H(n, e));
	};
}
function ss(e) {
	if (typeof e != "object" || !e) return !1;
	if (Array.isArray(e)) return !0;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function cs(e) {
	return Reflect.ownKeys(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
var ls = 3;
function us(e, t) {
	return ds(e, t, ls);
}
function ds(e, t, n) {
	if (Object.is(e, t)) return !0;
	if (n <= 0 || !ss(e) || !ss(t) || (Array.isArray(e) || Array.isArray(t)) && (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length)) return !1;
	let r = cs(e), i = cs(t);
	if (r.length !== i.length) return !1;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!Object.prototype.propertyIsEnumerable.call(t, a) || !ds(e[a], t[a], n - 1)) return !1;
	}
	return !0;
}
function ec(e, t, n, r = us) {
	let i = `on${t.charAt(0).toUpperCase()}${t.slice(1)}Change`, a = e.options[i];
	a && a((e) => {
		let t = H(n, e);
		return r(e, t) ? e : t;
	});
}
function tc(e) {
	return e instanceof Function;
}
function nc(e, t) {
	if (!t || t.length !== e?.length) return !0;
	for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !0;
	return !1;
}
var rc = ({ fn: e, memoDeps: t, onAfterCompare: n, onAfterUpdate: r, onBeforeCompare: i, onBeforeUpdate: a }) => {
	let o = [], s;
	return (c) => {
		i?.();
		let l = t?.(c), u = nc(o, l);
		return n?.(u), u && (o = l, a?.(), s = e(...l ?? []), r?.(s)), s;
	};
};
function ic(e) {
	let t = !1;
	return () => {
		t ? e() : t = !0;
	};
}
function ac({ feature: e, fnName: t, objectId: n, onAfterUpdate: r, table: i, ...a }) {
	let o = r ? () => {
		let { schedule: e, untrack: t } = i._reactivity;
		e(() => t(() => r()));
	} : void 0;
	return rc({
		...a,
		onAfterUpdate: o
	});
}
function oc(e, t = "_") {
	let [n, r] = e.replace(t, " ").split(" ");
	return {
		fnKey: r,
		fnName: `${n}.${r}`,
		parentName: n
	};
}
function K(e, t, n) {
	for (let [r, { fn: i, memoDeps: a }] of Object.entries(n)) {
		let { fnKey: n, fnName: o } = oc(r), s = a ? ac({
			memoDeps: a,
			fn: i,
			fnName: o,
			table: t,
			feature: e
		}) : i;
		n in t || Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			value: void 0,
			writable: !0
		}), t[n] = s;
	}
}
function sc(e, t, n) {
	let r = [], i;
	return (a) => {
		let o = n(e, a);
		return nc(r, o) && (r = o, i = t(e, ...o ?? [])), i;
	};
}
function q(e, t, n, r) {
	for (let [e, { fn: n, memoDeps: i }] of Object.entries(r)) {
		let { fnKey: r, fnName: a } = oc(e);
		if (i) {
			let e = `_memo_${r}`;
			t[r] = function(t) {
				if (!this[e]) {
					let t = this;
					this[e] = sc(t, n, i);
				}
				return this[e](t);
			};
		} else t[r] = function(...e) {
			return n(this, ...e);
		};
	}
}
function cc(e, t, n, ...r) {
	return e[t]?.(...r) ?? n(e, ...r);
}
// ../../node_modules/@tanstack/table-core/dist/core/cells/coreCellsFeature.js
var lc = { assignCellPrototype: (e, t) => {
	e.getValue = function() {
		var e = this;
		return e.row.getValue(e.column.id);
	}, e.renderValue = function() {
		var e = this;
		return e.getValue() ?? e.table.options.renderFallbackValue;
	}, e.getContext = function() {
		if (!this._memo_getContext) {
			let e = function(e) {
				return {
					table: e.table,
					column: e.column,
					row: e.row,
					cell: e,
					getValue: () => e.getValue(),
					renderValue: () => e.renderValue()
				};
			}(this);
			this._memo_getContext = () => e;
		}
		return this._memo_getContext();
	};
} };
// ../../node_modules/@tanstack/table-core/dist/core/featureStubs.js
function uc(e) {
	return e.getIsVisible?.() ?? !0;
}
function dc(e, t) {
	return e.getOrderColumnsFn?.()(t) ?? e._orderGroupedColumns?.(t) ?? t;
}
function el(e) {
	return e.getCanGlobalFilter?.() ?? !1;
}
function tl(e, t) {
	return e._expandRows?.(t) ?? t;
}
function nl(e) {
	e.autoResetPageIndex?.();
}
function rl(e, t, n, r) {
	let i = {
		...e.getDefaultColumnDef(),
		...t
	}, a = i.accessorKey, o = a === void 0 ? void 0 : String(a), s = i.id ?? o?.replaceAll(".", "_") ?? (typeof i.header == "string" ? i.header : void 0), c;
	if (i.accessorFn) c = i.accessorFn;
	else if (a !== void 0) {
		if (typeof a == "string" && a.includes(".")) {
			let e = a.split(".");
			c = (t) => {
				let n = t;
				for (let t = 0; t < e.length; t++) {
					let r = e[t];
					n = n?.[r];
				}
				return n;
			};
		} else c = (e) => e[i.accessorKey];
	}
	if (!s) throw Error();
	let l = (
	// ../../node_modules/@tanstack/table-core/dist/core/columns/constructColumn.js
	function(e) {
		if (!e._columnPrototype) {
			e._columnPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignColumnPrototype?.(e._columnPrototype, e);
		}
		return e._columnPrototype;
	})(e), u = Object.create(l);
	u.accessorFn = c, u.columnDef = i, u.columns = [], u.depth = n, u.id = `${String(s)}`, u.parent = r;
	let d = e._columnInstanceInitFns;
	for (let e = 0; e < d.length; e++) d[e](u);
	return u;
}
// ../../node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.utils.js
function il(e) {
	return [e, ...e.columns.flatMap((e) => e.getFlatColumns())];
}
function al(e) {
	if (e.columns.length) {
		let t = e.columns.flatMap((e) => e.getLeafColumns());
		return dc(e.table, t);
	}
	return [e];
}
function ol(e, t, n, r = 0) {
	let i = Array(t.length);
	for (let a = 0; a < t.length; a++) {
		if (!(a in t)) continue;
		let o = t[a], s = rl(e, o, r, n);
		s.columns = o.columns ? ol(e, o.columns, s, r + 1) : [], i[a] = s;
	}
	return i;
}
function sl(e, t) {
	return e.getAllFlatColumnsById()[t];
}
// ../../node_modules/@tanstack/table-core/dist/core/columns/coreColumnsFeature.js
var cl = {
	assignColumnPrototype: (e, t) => {
		q("coreColumnsFeature", e, t, {
			column_getFlatColumns: {
				fn: il,
				memoDeps: (e) => [e.table.options.columns]
			},
			column_getLeafColumns: {
				fn: al,
				memoDeps: (e) => [
					e.table.atoms.columnOrder?.get(),
					e.table.atoms.grouping?.get(),
					e.table.options.columns,
					e.table.options.groupedColumnMode
				]
			}
		});
	},
	constructTableAPIs: (e) => {
		K("coreColumnsFeature", e, {
			table_getDefaultColumnDef: {
				fn: () => {
					var t = e;
					return {
						header: (e) => {
							let t = e.header.column.columnDef;
							return t.accessorKey ? t.accessorKey : t.accessorFn ? t.id : null;
						},
						cell: (e) => e.renderValue()?.toString?.() ?? null,
						...Object.values(t._features).reduce((e, t) => Object.assign(e, t.getDefaultColumnDef?.()), {}),
						...t.options.defaultColumn
					};
				},
				memoDeps: () => [e.options.defaultColumn]
			},
			table_getAllColumns: {
				fn: () => {
					var t = e;
					return ol(t, t.options.columns);
				},
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumns: {
				fn: () => e.getAllColumns().flatMap((e) => e.getFlatColumns()),
				memoDeps: () => [e.options.columns]
			},
			table_getAllFlatColumnsById: {
				fn: () => function(e) {
					let t = W(), n = e.getAllFlatColumns();
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						t[r.id] = r;
					}
					return t;
				}(e),
				memoDeps: () => [e.options.columns]
			},
			table_getAllLeafColumns: {
				fn: () => {
					var t = e;
					return dc(t, t.getAllColumns().flatMap((e) => e.getLeafColumns()));
				},
				memoDeps: () => [
					e.atoms.columnOrder?.get(),
					e.atoms.grouping?.get(),
					e.options.columns,
					e.options.groupedColumnMode
				]
			},
			table_getAllLeafColumnsById: {
				fn: () => function(e) {
					let t = W(), n = e.getAllLeafColumns();
					for (let e = 0; e < n.length; e++) {
						let r = n[e];
						t[r.id] = r;
					}
					return t;
				}(e),
				memoDeps: () => [e.getAllLeafColumns()]
			},
			table_getColumn: { fn: (t) => sl(e, t) }
		});
	}
};
function ll(e, t, n) {
	let r = (
	// ../../node_modules/@tanstack/table-core/dist/core/headers/constructHeader.js
	function(e) {
		if (!e._headerPrototype) {
			e._headerPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignHeaderPrototype?.(e._headerPrototype, e);
		}
		return e._headerPrototype;
	})(e), i = Object.create(r);
	i.colSpan = 0, i.column = t, i.depth = n.depth, i.headerGroup = null, i.id = n.id ?? t.id, i.index = n.index, i.isPlaceholder = !!n.isPlaceholder, i.placeholderId = n.placeholderId, i.rowSpan = 0, i.subHeaders = [];
	let a = e._headerInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
// ../../node_modules/@tanstack/table-core/dist/core/headers/buildHeaderGroups.js
function ul(e, t = 1) {
	let n = t;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		uc(i) && i.columns.length && (n = Math.max(n, ul(i.columns, t + 1)));
	}
	return n;
}
function dl(e, t, n, r) {
	let i = e ?? "";
	return t && (i = i ? `${i}_${t}` : String(t)), n && (i = i ? `${i}_${n}` : n), r && (i = i ? `${i}_${r}` : r), i;
}
function eu(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) e[r].column === t && n++;
	return n;
}
function tu(e, t, n, r, i, a) {
	let o = {
		depth: t,
		id: r ? `${r}_${t}` : String(t),
		headers: []
	}, s = [];
	for (let i = 0; i < e.length; i++) {
		if (!(i in e)) continue;
		let a = e[i], c = s[s.length - 1], l = a.column.depth === o.depth, u, d = !1;
		if (l && a.column.parent ? u = a.column.parent : (u = a.column, d = !0), c && c.column === u) c.subHeaders.push(a);
		else {
			let e = ll(n, u, {
				id: dl(r, t, u.id, a.id),
				isPlaceholder: d,
				placeholderId: d ? String(eu(s, u)) : void 0,
				depth: t,
				index: s.length
			});
			e.subHeaders.push(a), s.push(e);
		}
		o.headers.push(a), a.headerGroup = o;
	}
	for (let e = 0; e < a.length; e++) a[e](o);
	i.push(o), t > 0 && tu(s, t - 1, n, r, i, a);
}
function nu(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (!uc(n.column)) continue;
		let r = 0;
		if (n.subHeaders.length) {
			nu(n.subHeaders);
			for (let e = 0; e < n.subHeaders.length; e++) {
				let t = n.subHeaders[e];
				uc(t.column) && (r += t.colSpan);
			}
		} else r = 1;
		if (n.colSpan = r, n.isPlaceholder && n.subHeaders.length === 1 && n.subHeaders[0].column === n.column) {
			let e = 1, t = n.subHeaders[0];
			for (; t;) t.rowSpan = 0, e++, t = t.subHeaders.length === 1 && t.subHeaders[0].column === n.column ? t.subHeaders[0] : void 0;
			n.rowSpan = e;
		} else n.rowSpan = 1;
	}
}
// ../../node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.utils.js
function ru(e, t) {
	for (let n = 0; n < e.subHeaders.length; n++) ru(e.subHeaders[n], t);
	t.push(e);
}
function iu(e) {
	let t = [];
	return ru(e, t), t;
}
function au(e) {
	return {
		column: e.column,
		header: e,
		table: e.column.table
	};
}
// ../../node_modules/@tanstack/table-core/dist/core/headers/coreHeadersFeature.js
var ou = {
	assignHeaderPrototype: (e, t) => {
		q("coreHeadersFeature", e, t, {
			header_getLeafHeaders: {
				fn: iu,
				memoDeps: (e) => [e.column.table.options.columns]
			},
			header_getContext: {
				fn: au,
				memoDeps: (e) => [e.column.table.options.columns]
			}
		});
	},
	constructTableAPIs: (e) => {
		K("coreHeadersFeature", e, {
			table_getHeaderGroups: {
				fn: () => {
					var t = e, n;
					return function(e, t, n, r) {
						let i = ul(e), a = [], o = n._headerGroupInstanceInitFns, s = Array(t.length);
						for (let e = 0; e < t.length; e++) e in t && (s[e] = ll(n, t[e], {
							depth: i,
							index: e
						}));
						return tu(s, i - 1, n, r, a, o), a.reverse(), nu(a[0]?.headers ?? []), a;
					}(t.getAllColumns(), function(e, t, n, r) {
						return e._orderByColumnPinning?.(t, n, r) ?? t;
					}(t, (n = t).getVisibleLeafColumns?.() ?? n.getAllLeafColumns(), (e) => e.id), t);
				},
				memoDeps: () => [
					e.options.columns,
					e.atoms.columnOrder?.get(),
					e.atoms.grouping?.get(),
					e.atoms.columnPinning?.get(),
					e.atoms.columnVisibility?.get(),
					e.options.groupedColumnMode
				]
			},
			table_getFooterGroups: {
				fn: () => function(e) {
					return [...e.getHeaderGroups()].reverse();
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getFlatHeaders: {
				fn: () => function(e) {
					let t = e.getHeaderGroups(), n = [];
					for (let e = 0; e < t.length; e++) {
						let r = t[e].headers;
						for (let e = 0; e < r.length; e++) n.push(r[e]);
					}
					return n;
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			},
			table_getLeafHeaders: {
				fn: () => function(e) {
					let t = e.getHeaderGroups()[0]?.headers ?? [], n = [];
					for (let e = 0; e < t.length; e++) {
						let r = t[e].getLeafHeaders();
						for (let e = 0; e < r.length; e++) n.push(r[e]);
					}
					return n;
				}(e),
				memoDeps: () => [e.getHeaderGroups()]
			}
		});
	}
}, 
// ../../node_modules/@tanstack/table-core/dist/core/rows/rowValue.js
su = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.create(null));
function cu() {
	return Object.create(su);
}
var lu = /* @__PURE__ */ Symbol();
function uu(e) {
	let { id: t, table: n } = e, r = n._coreGetValue;
	return (n) => {
		let { getValue: i } = n;
		if (i !== r) return i.call(n, t);
		let a = n._valuesCache;
		if (G(a, t)) return a[t];
		if (e.accessorFn) return a[t] = e.accessorFn(n.original, n.index), a[t];
	};
}
var du = (e, t, n, r, i, a, o) => {
	let s = new ((
	// ../../node_modules/@tanstack/table-core/dist/core/rows/constructRow.js
	function(e) {
		if (!e._rowPrototype) {
			e._rowPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignRowPrototype?.(e._rowPrototype, e);
		}
		if (e._rowConstructor?.prototype !== e._rowPrototype) {
			let t = function(e, t, n, r, i, a) {
				this._displayIndexCache = -1, this._valuesCache = cu(), this.depth = r, this.id = e, this.index = n, this.original = t, this.parentId = a, this.subRows = i;
			};
			t.prototype = e._rowPrototype, e._rowConstructor = t;
		}
		return e._rowConstructor;
	})(e))(t, n, r, i, a ?? [], o), c = e._rowInstanceInitFns;
	for (let e = 0; e < c.length; e++) c[e](s);
	return s;
};
function ed(e, t, n, r = 0, i) {
	let a = [], { options: o } = e;
	for (let s = 0; s < n.length; s++) {
		let c = n[s], l = du(e, e.getRowId(c, s, i), c, s, r, void 0, i?.id);
		t.rowsById[l.id] = l, a.push(l), o.getSubRows && (t.flatRows.push(l), l.originalSubRows = o.getSubRows(c, s), l.originalSubRows?.length && (l.subRows = ed(e, t, l.originalSubRows, r + 1, l)));
	}
	return a;
}
// ../../node_modules/@tanstack/table-core/dist/core/row-models/coreRowModelsFeature.utils.js
function td(e, t, n, r) {
	let { _rowModels: i } = e;
	return i[t] ??= e.options.features[t]?.(e), e.options[n] || !i[t] ? e[r]() : i[t]();
}
function nd(e, t, n) {
	let r = (
	// ../../node_modules/@tanstack/table-core/dist/core/cells/constructCell.js
	function(e) {
		if (!e._cellPrototype) {
			e._cellPrototype = { table: e };
			let t = Object.values(e._features);
			for (let n = 0; n < t.length; n++) t[n].assignCellPrototype?.(e._cellPrototype, e);
		}
		return e._cellPrototype;
	})(n), i = Object.create(r);
	i._memo_getContext = void 0, i.column = e, i.id = `${t.id}_${e.id}`, i.row = t;
	let a = n._cellInstanceInitFns;
	for (let e = 0; e < a.length; e++) a[e](i);
	return i;
}
// ../../node_modules/@tanstack/table-core/dist/core/rows/coreRowsFeature.utils.js
function rd(e) {
	let t = e.table.getRowsInDisplayOrder(), n = e._displayIndexCache;
	return t[n] === e ? n : -1;
}
function id(e, t) {
	let n = e._valuesCache;
	if (G(n, t)) return n[t];
	let r = e.table.getColumn(t);
	if (r?.accessorFn) return n[t] = r.accessorFn(e.original, e.index), n[t];
}
function ad(e, t) {
	let n = e._uniqueValuesCache;
	if (G(n, t)) return n[t];
	let r = e.table.getColumn(t);
	if (r?.accessorFn) return n[t] = r.columnDef.getUniqueValues ? r.columnDef.getUniqueValues(e.original, e.index) : [e.getValue(t)], n[t];
}
function od(e, t) {
	return e.getValue(t) ?? e.table.options.renderFallbackValue;
}
function sd(e) {
	return function(e, t) {
		let n = [], r = (e) => {
			e.forEach((e) => {
				n.push(e);
				let i = t(e);
				i.length && r(i);
			});
		};
		return r(e), n;
	}(e.subRows, (e) => e.subRows);
}
function cd(e) {
	if (e.parentId) return e.table.getCoreRowModel().rowsById[e.parentId] ?? e.table.getRow(e.parentId, !0);
}
function ld(e) {
	let t = [], n = e;
	for (;;) {
		let e = n.getParentRow();
		if (!e) break;
		t.push(e), n = e;
	}
	return t.reverse();
}
function ud(e) {
	let t = e.table.getAllLeafColumns(), n = e._cellsCache;
	n ||= e._cellsCache = /* @__PURE__ */ new WeakMap();
	let r = Array(t.length);
	for (let i = 0; i < t.length; i++) {
		let a = t[i], o = n.get(a);
		o || (o = nd(a, e, e.table), n.set(a, o)), r[i] = o;
	}
	return r;
}
function dd(e) {
	let t = W(), n = e.getAllCells();
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		t[r.column.id] = r;
	}
	return t;
}
// ../../node_modules/@tanstack/table-core/dist/core/table/coreTablesFeature.utils.js
function ef(e, t, n = (e, t) => e === t) {
	let r = t === void 0 ? e.options.state : t;
	e._reactivity.batch(() => {
		if (r) for (let t in r) {
			let i = e.baseAtoms[t];
			if (!i) continue;
			let a = r[t], o = a === void 0 ? e.initialState[t] : a;
			n(e._reactivity.untrack(() => i.get()), o) || i.set(() => o);
		}
	});
}
function tf(e, t, n = (e, t) => e === t) {
	e._reactivity.batch(() => {
		ef(e, t, n), e._reactivity.commit?.();
	});
}
// ../../node_modules/@tanstack/table-core/dist/core/coreFeatures.js
var nf = {
	coreCellsFeature: lc,
	coreColumnsFeature: cl,
	coreHeadersFeature: ou,
	coreRowModelsFeature: { constructTableAPIs: (e) => {
		K("coreRowModelsFeature", e, {
			table_getCoreRowModel: { fn: () => {
				var t = e;
				return t._rowModels.coreRowModel || (t._rowModels.coreRowModel = t.options.features.coreRowModel?.(t) ?? ((e) => ac({
					feature: "coreRowModelsFeature",
					table: e,
					fnName: "table.getCoreRowModel",
					memoDeps: () => [e.options.data],
					fn: () => function(e, t) {
						let n = {
							rows: [],
							flatRows: [],
							rowsById: W()
						};
						return n.rows = ed(e, n, t), n.flatRows.length || (n.flatRows = n.rows.slice()), n;
					}(e, e.options.data),
					onAfterUpdate: ic(() => {
						(function(e) {
							e.autoResetExpanded?.();
						})(e), nl(e), function(e) {
							e.autoResetSorting?.();
						}(e), function(e) {
							e.autoResetCellSelection?.();
						}(e);
					})
				}))(t)), t._rowModels.coreRowModel();
			} },
			table_getPreFilteredRowModel: { fn: () => e.getCoreRowModel() },
			table_getFilteredRowModel: { fn: () => function(e) {
				return td(e, "filteredRowModel", "manualFiltering", "getPreFilteredRowModel");
			}(e) },
			table_getPreGroupedRowModel: { fn: () => e.getFilteredRowModel() },
			table_getGroupedRowModel: { fn: () => function(e) {
				return td(e, "groupedRowModel", "manualGrouping", "getPreGroupedRowModel");
			}(e) },
			table_getPreSortedRowModel: { fn: () => e.getGroupedRowModel() },
			table_getSortedRowModel: { fn: () => function(e) {
				return td(e, "sortedRowModel", "manualSorting", "getPreSortedRowModel");
			}(e) },
			table_getPreExpandedRowModel: { fn: () => e.getSortedRowModel() },
			table_getExpandedRowModel: { fn: () => function(e) {
				return td(e, "expandedRowModel", "manualExpanding", "getPreExpandedRowModel");
			}(e) },
			table_getPrePaginatedRowModel: { fn: () => e.getExpandedRowModel() },
			table_getPaginatedRowModel: { fn: () => function(e) {
				return td(e, "paginatedRowModel", "manualPagination", "getPrePaginatedRowModel");
			}(e) },
			table_getRowModel: { fn: () => e.getPaginatedRowModel() }
		});
	} },
	coreRowsFeature: {
		assignRowPrototype: (e, t) => {
			(function(e, t, n) {
				Object.defineProperty(e, t, {
					configurable: !0,
					get() {
						let e = this._valuesCache;
						return e && (e[n] ??= cu()), e?.[n];
					},
					set(e) {
						this._valuesCache[n] = e;
					}
				});
			})(e, "_uniqueValuesCache", lu), q("coreRowsFeature", e, t, {
				row_getDisplayIndex: { fn: rd },
				row_getAllCellsByColumnId: {
					fn: dd,
					memoDeps: (e) => [e.getAllCells()]
				},
				row_getAllCells: {
					fn: ud,
					memoDeps: (e) => [e.table.getAllLeafColumns()]
				},
				row_getLeafRows: {
					fn: sd,
					memoDeps: (e) => [e.subRows]
				},
				row_getParentRow: { fn: cd },
				row_getParentRows: { fn: ld },
				row_getUniqueValues: { fn: ad },
				row_getValue: { fn: id },
				row_renderValue: { fn: od }
			}), t._coreGetValue = e.getValue, t._coreGetUniqueValues = e.getUniqueValues;
		},
		constructTableAPIs: (e) => {
			K("coreRowsFeature", e, {
				table_getRowsInDisplayOrder: {
					fn: () => function(e) {
						let t = e.getPrePaginatedRowModel(), n = e.options.paginateExpandedRows === !1 ? tl(e, t).rows : t.rows;
						for (let e = 0; e < n.length; e++) n[e]._displayIndexCache = e;
						return n;
					}(e),
					memoDeps: () => [
						e.getPrePaginatedRowModel().rows,
						e.options.paginateExpandedRows,
						e.options.paginateExpandedRows === !1 ? e.atoms.expanded?.get() : void 0
					]
				},
				table_getRowId: { fn: (t, n, r) => function(e, t, n, r) {
					return t.options.getRowId?.(e, n, r) ?? (r ? `${r.id}.${n}` : String(n));
				}(t, e, n, r) },
				table_getRow: { fn: (t, n) => function(e, t, n) {
					let r = (n ? e.getPrePaginatedRowModel() : e.getRowModel()).rowsById[t];
					if (!r && !(r = e.getCoreRowModel().rowsById[t])) throw Error();
					return r;
				}(e, t, n) },
				table_getMaxSubRowDepth: {
					fn: () => function(e) {
						let t = e.getCoreRowModel().flatRows, n = 0;
						for (let e = 0; e < t.length; e++) n = Math.max(n, t[e].depth);
						return n;
					}(e),
					memoDeps: () => [e.getCoreRowModel()]
				}
			}), e._coreGetRow = e.getRow;
		}
	},
	coreTablesFeature: { constructTableAPIs: (e) => {
		K("coreTablesFeature", e, {
			table_reset: { fn: () => function(e) {
				let t = U(e.initialState);
				e._reactivity.batch(() => {
					let n = Object.keys(t);
					for (let r = 0; r < n.length; r++) {
						let i = n[r];
						e.baseAtoms[i].set(t[i]);
					}
				});
				let n = Object.values(e._features);
				for (let t = 0; t < n.length; t++) n[t].resetTableInstanceData?.(e);
			}(e) },
			table_setOptions: { fn: (t) => function(e, t, n) {
				let r = function(e, t) {
					let { features: n, atoms: r, initialState: i } = e.options;
					if (!e.options.mergeOptions) return {
						...e.options,
						...t,
						features: n,
						atoms: r,
						initialState: i
					};
					let a = e.options.mergeOptions(e.options, t), o = { ...Object.getOwnPropertyDescriptors(a) };
					return Object.defineProperties(Object.create(Object.getPrototypeOf(a)), {
						...o,
						features: {
							value: n,
							enumerable: !0,
							configurable: !0,
							writable: !0
						},
						atoms: {
							value: r,
							enumerable: !0,
							configurable: !0,
							writable: !0
						},
						initialState: {
							value: i,
							enumerable: !0,
							configurable: !0,
							writable: !0
						}
					});
				}(e, H(t, e.options));
				e.optionsStore ? e.optionsStore.set(() => r) : e.options = r, tf(e, r.state ?? null);
			}(e, t) }
		});
	} }
}, rf = [], af = 0, { link: of, unlink: sf, propagate: cf, checkDirty: lf, shallowPropagate: uf } = /* @__PURE__ */ (
// ../../node_modules/@tanstack/store/dist/alien.js
function({ update: e, notify: t, unwatched: n }) {
	return {
		link: function(e, t, n) {
			let r = t.depsTail;
			if (r !== void 0 && r.dep === e) return;
			let i = r === void 0 ? t.deps : r.nextDep;
			if (i !== void 0 && i.dep === e) {
				i.version = n, t.depsTail = i;
				return;
			}
			let a = e.subsTail;
			if (a !== void 0 && a.version === n && a.sub === t) return;
			let o = t.depsTail = e.subsTail = {
				version: n,
				dep: e,
				sub: t,
				prevDep: r,
				nextDep: i,
				prevSub: a,
				nextSub: void 0
			};
			i !== void 0 && (i.prevDep = o), r === void 0 ? t.deps = o : r.nextDep = o, a === void 0 ? e.subs = o : a.nextSub = o;
		},
		unlink: function(e, t = e.sub) {
			let r = e.dep, i = e.prevDep, a = e.nextDep, o = e.nextSub, s = e.prevSub;
			return a === void 0 ? t.depsTail = i : a.prevDep = i, i === void 0 ? t.deps = a : i.nextDep = a, o === void 0 ? r.subsTail = s : o.prevSub = s, s === void 0 ? (r.subs = o) === void 0 && n(r) : s.nextSub = o, a;
		},
		propagate: function(e) {
			let n = e.nextSub, r;
			e: do {
				let a = e.sub, o = a.flags;
				if (o & 60 ? o & 12 ? o & 4 ? !(o & 48) && i(e, a) ? (a.flags = o | 40, o &= 1) : o = 0 : a.flags = o & -9 | 32 : o = 0 : a.flags = o | 32, o & 2 && t(a), o & 1) {
					let t = a.subs;
					if (t !== void 0) {
						let i = (e = t).nextSub;
						i !== void 0 && (r = {
							value: n,
							prev: r
						}, n = i);
						continue;
					}
				}
				if ((e = n) !== void 0) n = e.nextSub;
				else {
					for (; r !== void 0;) if (e = r.value, r = r.prev, e !== void 0) {
						n = e.nextSub;
						continue e;
					}
					break;
				}
			} while (1);
		},
		checkDirty: function(t, n) {
			let i, a = 0, o = !1;
			e: do {
				let s = t.dep, c = s.flags;
				if (n.flags & 16) o = !0;
				else if ((c & 17) == 17) {
					if (e(s)) {
						let e = s.subs;
						e.nextSub !== void 0 && r(e), o = !0;
					}
				} else if ((c & 33) == 33) {
					(t.nextSub !== void 0 || t.prevSub !== void 0) && (i = {
						value: t,
						prev: i
					}), t = s.deps, n = s, ++a;
					continue;
				}
				if (!o) {
					let e = t.nextDep;
					if (e !== void 0) {
						t = e;
						continue;
					}
				}
				for (; a--;) {
					let a = n.subs, s = a.nextSub !== void 0;
					if (s ? (t = i.value, i = i.prev) : t = a, o) {
						if (e(n)) {
							s && r(a), n = t.sub;
							continue;
						}
						o = !1;
					} else n.flags &= -33;
					n = t.sub;
					let c = t.nextDep;
					if (c !== void 0) {
						t = c;
						continue e;
					}
				}
				return o;
			} while (1);
		},
		shallowPropagate: r
	};
	function r(e) {
		do {
			let n = e.sub, r = n.flags;
			(r & 48) == 32 && (n.flags = r | 16, (r & 6) == 2 && t(n));
		} while ((e = e.nextSub) !== void 0);
	}
	function i(e, t) {
		let n = t.depsTail;
		for (; n !== void 0;) {
			if (n === e) return !0;
			n = n.prevDep;
		}
		return !1;
	}
})({
	update(e) {
		return e._update();
	},
	notify(e) {
		rf[ep++] = e, e.flags &= -3;
	},
	unwatched(e) {
		e.depsTail !== void 0 && (e.depsTail = void 0, e.flags = 17, np(e));
	}
}), df = 0, ep = 0, J, tp = 0;
function np(e) {
	let t = e.depsTail, n = t === void 0 ? e.deps : t.nextDep;
	for (; n !== void 0;) n = sf(n, e);
}
function rp() {
	if (!(tp > 0)) {
		for (; df < ep;) {
			let e = rf[df];
			rf[df++] = void 0, e.notify();
		}
		ep = df = 0;
	}
}
function ip(e, t) {
	let n = typeof e == "function", r = e, i = {
		_snapshot: n ? void 0 : e,
		subs: void 0,
		subsTail: void 0,
		deps: void 0,
		depsTail: void 0,
		flags: +!n,
		get() {
			return J !== void 0 && of(i, J, af), i._snapshot;
		},
		subscribe(e) {
			let t = (
			// ../../node_modules/@tanstack/store/dist/atom.js
			function(e, t, n) {
				let r = typeof e == "object", i = r ? e : void 0;
				return {
					next: (r ? e.next : e)?.bind(i),
					error: (r ? e.error : t)?.bind(i),
					complete: (r ? e.complete : n)?.bind(i)
				};
			})(e), n = { current: !1 }, r = function(e) {
				let t = () => {
					let t = J;
					J = n, ++af, n.depsTail = void 0, n.flags = 6;
					try {
						return e();
					} finally {
						J = t, n.flags &= -5, np(n);
					}
				}, n = {
					deps: void 0,
					depsTail: void 0,
					subs: void 0,
					subsTail: void 0,
					flags: 6,
					notify() {
						let e = this.flags;
						e & 16 || e & 32 && lf(this.deps, this) ? t() : this.flags = 2;
					},
					stop() {
						this.flags = 0, this.depsTail = void 0, np(this);
					}
				};
				return t(), n;
			}(() => {
				i.get(), n.current ? (J = void 0, t.next?.(i._snapshot)) : n.current = !0;
			});
			return { unsubscribe: () => {
				r.stop();
			} };
		},
		_update(e) {
			let a = J, o = t?.compare ?? Object.is;
			if (n) J = i, ++af, i.depsTail = void 0;
			else if (e === void 0) return !1;
			n && (i.flags = 5);
			try {
				let t = i._snapshot, a = typeof e == "function" ? e(t) : e === void 0 && n ? r(t) : e;
				return t === void 0 || !o(t, a) ? (i._snapshot = a, !0) : !1;
			} finally {
				J = a, n && (i.flags &= -5), np(i);
			}
		}
	};
	return n ? (i.flags = 17, i.get = function() {
		let e = i.flags;
		if (e & 16 || e & 32 && lf(i.deps, i)) {
			if (i._update()) {
				let e = i.subs;
				e !== void 0 && uf(e);
			}
		} else e & 32 && (i.flags = e & -33);
		return J !== void 0 && of(i, J, af), i._snapshot;
	}) : i.set = function(e) {
		if (i._update(e)) {
			let e = i.subs;
			e !== void 0 && (cf(e), uf(e), rp());
		}
	}, i;
}
// ../../node_modules/@tanstack/store/dist/shallow.js
function ap(e, t) {
	if (Object.is(e, t)) return !0;
	if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
	if (e instanceof Map && t instanceof Map) {
		if (e.size !== t.size) return !1;
		for (let [n, r] of e) if (!t.has(n) || !Object.is(r, t.get(n))) return !1;
		return !0;
	}
	if (e instanceof Set && t instanceof Set) {
		if (e.size !== t.size) return !1;
		for (let n of e) if (!t.has(n)) return !1;
		return !0;
	}
	if (e instanceof Date && t instanceof Date) return e.getTime() === t.getTime();
	let n = op(e);
	if (n.length !== op(t).length) return !1;
	for (let r = 0; r < n.length; r++) if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !Object.is(e[n[r]], t[n[r]])) return !1;
	return !0;
}
function op(e) {
	return Object.keys(e).concat(Object.getOwnPropertySymbols(e));
}
// ../../node_modules/@tanstack/table-core/dist/core/table/constructTable.js
var sp = {
	configurable: !0,
	enumerable: !0,
	get() {
		return this._getOptionsStore().get();
	},
	set(e) {
		this._getOptionsStore().set(() => e);
	}
};
function cp(e, t = {}) {
	return Object.values(e).forEach((e) => {
		t = e.getInitialState?.(t) ?? t;
	}), U(t);
}
function lp(e) {
	let t = e.table._rowModelFns.filterFns, n = e.table.getCoreRowModel().flatRows, r, i;
	for (let t = 0; t < n.length; t++) {
		let i = n[t].getValue(e.id);
		if (i != null) {
			r = i;
			break;
		}
	}
	return i = typeof r == "string" ? "includesString" : typeof r == "number" ? "inNumberRange" : typeof r == "boolean" ? "equals" : Array.isArray(r) ? "arrIncludes" : Object.prototype.toString.call(r) === "[object Date]" ? "inDateRange" : typeof r == "object" && r ? "equals" : "weakEquals", t?.[i];
}
function up(e) {
	let t = e.table._rowModelFns.filterFns;
	return (tc(e.columnDef.filterFn) ? e.columnDef.filterFn : e.columnDef.filterFn === "auto" ? lp(e) : t?.[e.columnDef.filterFn]) ?? void 0;
}
function dp(e) {
	return (e.columnDef.enableColumnFilter ?? !0) && (e.table.options.enableColumnFilters ?? !0) && (e.table.options.enableFilters ?? !0) && !!e.accessorFn;
}
function em(e) {
	return nm(e) > -1;
}
function tm(e) {
	return e.table.atoms.columnFilters?.get()?.find((t) => t.id === e.id)?.value;
}
function nm(e) {
	return e.table.atoms.columnFilters?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function rm(e, t) {
	im(e.table, (n) => {
		let r = up(e), i = n.find((t) => t.id === e.id), a = H(t, i ? i.value : void 0);
		if (am(r, a, e)) return n.filter((t) => t.id !== e.id);
		let o = {
			id: e.id,
			value: a
		};
		return i ? n.map((t) => t.id === e.id ? o : t) : n.length ? [...n, o] : [o];
	});
}
function im(e, t) {
	let n = e.getAllLeafColumnsById();
	ec(e, "columnFilters", (e) => H(t, e).filter((e) => {
		let t = n[e.id];
		return !(t && am(up(t), e.value, t));
	}));
}
function am(e, t, n) {
	return t === void 0 ? !0 : e?.autoRemove ? !!e.autoRemove(t, n) : typeof t == "string" && !t;
}
// ../../node_modules/@tanstack/table-core/dist/features/column-filtering/rowFilterResults.js
var Y;
function om(e) {
	if (e) e.parent = Y, Y = e;
	else if (Y) {
		let e = Y.parent;
		Y.parent = void 0, Y = e;
	}
}
function sm(e) {
	for (let t = Y; t; t = t.parent) if (t.row === e) return t;
}
function cm(e) {
	e && (e.dirty = !0);
	for (let e = Y; e; e = e.parent) e.token.dirty = !0;
}
function lm(e, t, n, r) {
	let i = {
		flags: t,
		meta: n,
		state: r
	}, a = sm(e);
	return a && (a.rowMaps = i), e._filterResults = i;
}
function um(e) {
	let t = sm(e), n = t ? t.rowMaps ?? t : e._filterResults;
	return n && n.bits === void 0 ? n : lm(e, 0, 0, n);
}
function dm(e) {
	Object.defineProperties(e, {
		_hasFilterAccessors: { value: !0 },
		columnFilters: {
			configurable: !0,
			enumerable: !0,
			get() {
				let e = um(this);
				return e.flags === 0 ? e.flags = function(e) {
					let t = W(), { state: n } = e;
					if (n) {
						let { bits: e, ids: r } = n;
						for (let n = 0; e >> n > 1; n++) t[r[n]] = (e >> n & 1) == 1;
					}
					return cm(n?.token), t;
				}(e) : e.flags;
			},
			set(e) {
				let t = sm(this);
				t && (t.replaced ??= this.columnFilters);
				let n = um(this);
				cm(n.state?.token), lm(this, e, this.columnFiltersMeta, n.state);
			}
		},
		columnFiltersMeta: {
			configurable: !0,
			enumerable: !0,
			get() {
				var e, t;
				let n = um(this);
				return n.meta === 0 ? n.meta = (e = n, t = W(), e.mId !== void 0 && (t[e.mId] = e.mVal, e.mId = e.mVal = void 0), t) : n.meta;
			},
			set(e) {
				lm(this, this.columnFilters, e, um(this).state);
			}
		}
	});
}
function eh(e, t) {
	t._hasFilterAccessors ? e._filterResults = um(t) : (e.columnFilters = t.columnFilters, e.columnFiltersMeta = t.columnFiltersMeta);
}
function th(e, t) {
	let n = 0;
	for (let r = 0; r < t.length; r++) {
		let i = e.lastIndexOf(t[r]);
		i >= 0 && (n |= 1 << i);
	}
	return n;
}
function nh(e, t) {
	if (!e) return !0;
	for (let n = 0; n < t.length; n++) if (e[t[n]] === !1) return !1;
	return !0;
}
// ../../node_modules/@tanstack/table-core/dist/features/column-filtering/columnFilteringFeature.js
var rh = {
	getInitialState: (e) => ({
		columnFilters: [],
		...e
	}),
	getDefaultColumnDef: () => ({ filterFn: "auto" }),
	getDefaultTableOptions: (e) => ({
		onColumnFiltersChange: os("columnFilters", e),
		filterFromLeafRows: !1,
		maxLeafRowFilterDepth: 100
	}),
	assignColumnPrototype: (e, t) => {
		q("columnFilteringFeature", e, t, {
			column_getAutoFilterFn: { fn: lp },
			column_getFilterFn: { fn: up },
			column_getCanFilter: { fn: dp },
			column_getIsFiltered: { fn: em },
			column_getFilterValue: { fn: tm },
			column_getFilterIndex: { fn: nm },
			column_setFilterValue: { fn: rm }
		});
	},
	assignRowPrototype: dm,
	initRowInstanceData: function(e) {
		e._filterResults = void 0;
	},
	constructTableAPIs: (e) => {
		K("columnFilteringFeature", e, {
			table_setColumnFilters: { fn: (t) => im(e, t) },
			table_resetColumnFilters: { fn: (t) => function(e, t) {
				im(e, t ? [] : U(e.initialState.columnFilters ?? []));
			}(e, t) }
		});
	}
}, 
// ../../node_modules/@tanstack/table-core/dist/features/column-filtering/builtInFilterFns.js
ih = /* @__PURE__ */ new WeakMap(), ah = /* @__PURE__ */ (
// ../../node_modules/@tanstack/table-core/dist/features/column-filtering/filterFns.js
function(e, t) {
	let n = Object.assign((e, t, r, i) => {
		let a = e.getValue(t), o = n.resolveDataValue ? n.resolveDataValue(a) : a;
		return n.filter(o, r, e, t, i);
	}, e);
	return ih.set(n, [t, e]), n;
})({
	filter: (e, t) => !!e?.includes(t),
	autoRemove: (e) => e == null || e === "",
	resolveFilterValue: (e) => String(e).toLowerCase(),
	resolveDataValue: (e) => e == null ? void 0 : String(e).toLowerCase()
}, 4);
// ../../node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.utils.js
function oh(e) {
	return (e.columnDef.enableGlobalFilter ?? !0) && (e.table.options.enableGlobalFilter ?? !0) && (e.table.options.enableFilters ?? !0) && (e.table.options.getColumnCanGlobalFilter?.(e) ?? !0) && !!e.accessorFn;
}
function sh() {
	return ah;
}
function ch(e, t) {
	e.options.onGlobalFilterChange?.(t);
}
// ../../node_modules/@tanstack/table-core/dist/features/global-filtering/globalFilteringFeature.js
var lh = {
	getInitialState: (e) => ({
		globalFilter: void 0,
		...e
	}),
	getDefaultTableOptions: (e) => ({
		onGlobalFilterChange: os("globalFilter", e),
		globalFilterFn: "auto",
		getColumnCanGlobalFilter: (t) => {
			if ("enableGlobalFilter" in t.columnDef && t.columnDef.enableGlobalFilter === !0) return !0;
			let n = e.getCoreRowModel().flatRows.find((e) => e.getAllCellsByColumnId()[t.id]?.getValue() != null)?.getAllCellsByColumnId()[t.id]?.getValue();
			return typeof n == "string" || typeof n == "number";
		}
	}),
	assignColumnPrototype: (e, t) => {
		q("globalFilteringFeature", e, t, { column_getCanGlobalFilter: { fn: oh } });
	},
	constructTableAPIs: (e) => {
		K("globalFilteringFeature", e, {
			table_getGlobalAutoFilterFn: { fn: () => sh() },
			table_getGlobalFilterFn: { fn: () => function(e) {
				let { globalFilterFn: t } = e.options, n = e._rowModelFns.filterFns;
				return tc(t) ? t : t === "auto" ? sh() : n?.[t];
			}(e) },
			table_setGlobalFilter: { fn: (t) => ch(e, t) },
			table_resetGlobalFilter: { fn: (t) => function(e, t) {
				ch(e, t ? void 0 : U(e.initialState.globalFilter));
			}(e, t) }
		});
	}
}, 
// ../../node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.utils.js
X = 0, uh = 10;
function dh() {
	return {
		pageIndex: X,
		pageSize: uh
	};
}
function eg(e, t) {
	ec(e, "pagination", t);
}
function Z(e, t) {
	eg(e, (n) => {
		let r = H(t, n.pageIndex), i = e.options.pageCount === void 0 || e.options.pageCount === -1 ? 2 ** 53 - 1 : e.options.pageCount - 1;
		return r = Math.max(0, Math.min(r, i)), {
			...n,
			pageIndex: r
		};
	});
}
function tg(e, t) {
	Z(e, t ? X : e.initialState.pagination?.pageIndex ?? X);
}
function ng(e, t) {
	eg(e, (e) => {
		let n = Math.max(1, H(t, e.pageSize)), r = e.pageSize === 1e400 ? 0 : e.pageSize * e.pageIndex, i = n === 1e400 ? 0 : Math.floor(r / n);
		return {
			...e,
			pageIndex: i,
			pageSize: n
		};
	});
}
function rg(e) {
	let t = e.options.pageCount;
	if (t != null) return t;
	let n = ig(e), r = e.atoms.pagination?.get()?.pageSize ?? uh;
	return r === 1e400 && Number.isFinite(n) && n > 0 ? 1 : Math.ceil(n / r);
}
function ig(e) {
	return e.options.rowCount ?? e.getPrePaginatedRowModel().rows.length;
}
// ../../node_modules/@tanstack/table-core/dist/features/row-pagination/rowPaginationFeature.js
var ag = {
	getInitialState: (e) => ({
		...e,
		pagination: {
			...dh(),
			...e.pagination
		}
	}),
	getDefaultTableOptions: (e) => ({ onPaginationChange: os("pagination", e) }),
	constructTableAPIs: (e) => {
		K("rowPaginationFeature", e, {
			table_autoResetPageIndex: { fn: () => function(e) {
				if (e.options.autoResetAll ?? e.options.autoResetPageIndex ?? !e.options.manualPagination) {
					if ((e.atoms.pagination?.get()?.pageIndex ?? X) === X) return;
					tg(e, !0);
				}
			}(e) },
			table_setPagination: { fn: (t) => eg(e, t) },
			table_resetPagination: { fn: (t) => function(e, t) {
				eg(e, t ? dh() : U(e.initialState.pagination ?? dh()));
			}(e, t) },
			table_setPageIndex: { fn: (t) => Z(e, t) },
			table_resetPageIndex: { fn: (t) => tg(e, t) },
			table_setPageSize: { fn: (t) => ng(e, t) },
			table_getPageCount: { fn: () => rg(e) },
			table_resetPageSize: { fn: (t) => function(e, t) {
				ng(e, t ? uh : e.initialState.pagination?.pageSize ?? uh);
			}(e, t) },
			table_getPageOptions: { fn: () => function(e) {
				let t = rg(e), n = [];
				return t && t > 0 && (n = [...Array(t)].fill(null).map((e, t) => t)), n;
			}(e) },
			table_getCanPreviousPage: { fn: () => function(e) {
				return (e.atoms.pagination?.get()?.pageIndex ?? 0) > 0;
			}(e) },
			table_getCanNextPage: { fn: () => function(e) {
				let t = e.atoms.pagination?.get()?.pageIndex ?? X, n = rg(e);
				return n === -1 || n !== 0 && t < n - 1;
			}(e) },
			table_getCanLastPage: { fn: () => function(e) {
				let t = e.atoms.pagination?.get()?.pageIndex ?? X, n = rg(e);
				return Number.isFinite(n) && n > 0 && t < n - 1;
			}(e) },
			table_previousPage: { fn: () => function(e) {
				return Z(e, (e) => e - 1);
			}(e) },
			table_nextPage: { fn: () => function(e) {
				return Z(e, (e) => e + 1);
			}(e) },
			table_firstPage: { fn: () => function(e) {
				return Z(e, 0);
			}(e) },
			table_lastPage: { fn: () => function(e) {
				let t = rg(e);
				if (!(!Number.isFinite(t) || t <= 0)) return Z(e, t - 1);
			}(e) },
			table_getRowCount: { fn: () => ig(e) }
		});
	}
}, 
// ../../node_modules/@tanstack/table-core/dist/features/row-selection/rowSelectionChecks.js
og = /* @__PURE__ */ new WeakMap();
function sg(e, t, n) {
	let r = og.get(e);
	if (typeof r == "string" && Object.prototype.propertyIsEnumerable.call(t, r)) return !0;
	let i = n ? n() : Object.keys(t);
	return og.set(e, i[Math.floor(i.length / 2)] ?? t), i.length > 0;
}
function cg(e, t) {
	return !t || og.get(e) === t && !Object.getOwnPropertyNames(t).length;
}
function Q(e, t) {
	return typeof t.enableRowSelection == "function" ? t.enableRowSelection(e) : t.enableRowSelection ?? !0;
}
function lg(e, t, n) {
	return (n || G(t, e.id)) && !!t[e.id];
}
function ug(e, t) {
	let { subRows: n, table: r } = e, { options: i } = r, a = r.atoms.rowSelection?.get() ?? {}, o = Object.getPrototypeOf(a) === null, s = !1, c = !0;
	for (let e = 0; e < n.length; e++) {
		let l = n[e];
		if (Q(l, l.table === r ? i : l.table.options) && (lg(l, a, o) ? s = !0 : c = !1), l.subRows.length) {
			let e = t && l.table === r ? t(l) : ug(l);
			e && (s = !0), e !== "all" && (c = !1);
		}
		if (s && !c) return "some";
	}
	return s && c ? "all" : !1;
}
var dg = /* @__PURE__ */ new WeakMap();
function e_(e, t = !1) {
	let { subRows: n, table: r } = e;
	if (!n.length) return !1;
	let i = r.atoms.rowSelection.get(), a = r.options.enableRowSelection, o = dg.get(r);
	o && o.selection === i && o.enabled === a || (o = {
		id: (o?.id ?? 0) + 1,
		selection: i,
		enabled: a
	}, dg.set(r, o)), (e._memo_scan !== o.id || e._memo_subRows !== n) && (e._memo_scan = o.id, e._memo_subRows = n, e._memo_some = e._memo_all = void 0);
	let s = t ? e._memo_all : e._memo_some;
	if (s !== void 0) return s;
	let c = typeof a == "function", l = !cg(r, i) && ug(e, c ? void 0 : e_);
	return (t || !c) && (e._memo_all = l), t && c || (e._memo_some = l), l;
}
// ../../node_modules/@tanstack/table-core/dist/core/rows/cloneRow.js
function t_(e, t) {
	let n = Object.create(Object.getPrototypeOf(e));
	return function(e, t) {
		let n = Object.keys(t), r = e;
		for (let e = 0; e < n.length; e++) {
			let i = n[e];
			!i.startsWith("_memo_") && i !== "_cellsCache" && (r[i] = t[i]);
		}
		return e;
	}(n, e), n.subRows = t, n;
}
function $(e, t) {
	e.options.onRowSelectionChange?.(t);
}
function n_(e, t, n) {
	e._lastSelectedRowId = null, $(e, (r) => {
		if (t = t === void 0 ? !cc(e, "getIsAllRowsSelected", s_) : t, n?.deselectAll && !t) return W();
		let i = new l1(r), a = e.getPreGroupedRowModel(), { flatRows: o, rowsById: s } = a, { options: c } = e;
		if (!t && o[0]?.table.options.enableRowSelection === !0 && a === e.getCoreRowModel()) {
			let e = W();
			for (let t of Object.keys(i.old)) G(s, t) || (e[t] = r[t]);
			return e;
		}
		if (t) {
			let t = d1(e), n = i.get();
			for (let e = 0; e < o.length; e++) {
				let r = o[e];
				t(r) && (n[r.id] = !0);
			}
		} else for (let t = 0; t < o.length; t++) {
			let n = o[t];
			Q(n, n.table === e ? c : n.table.options) && i.remove(n.id);
		}
		return i.get();
	});
}
function r_(e, t, n) {
	e._lastSelectedRowId = null, $(e, (r) => {
		let i = t === void 0 ? !cc(e, "getIsAllPageRowsSelected", c_) : t;
		if (n?.deselectAll && !i) return W();
		let a = new l1(r), { rows: o } = e.getRowModel(), s = u1(e, a, i, !0, !0);
		for (let e = 0; e < o.length; e++) s(o[e].id);
		return a.get();
	});
}
var i_ = /* @__PURE__ */ new WeakMap();
function a_(e, t) {
	if (!cc(t, "getIsSomeRowsSelected", u_)) return {
		rows: [],
		flatRows: [],
		rowsById: W()
	};
	let { rows: n, flatRows: r, rowsById: i } = e, a = n.length / Math.log2(n.length + 2), o = i_.get(e);
	if (o && o === n.length && n.length === r.length) {
		let o = t.atoms.rowSelection?.get() ?? {}, s = Object.getOwnPropertyNames(o);
		if (s.length < a) {
			let a = [];
			for (let r of s) {
				let o = i[r];
				if (o) {
					if (n[o.index] !== o || o.subRows.length) return i_.set(e, 0), n0(e, t);
					a.push(o);
				}
			}
			return a.sort((e, t) => e.index - t.index), n0({
				rows: a,
				flatRows: r,
				rowsById: i
			}, t);
		}
		s.length > n.length ? i_.set(e, 0) : i_.delete(e);
	}
	let s = n0(e, t);
	return o === void 0 && n.length === r.length && n.length >= 256 && s.rows.length < a && i_.set(e, n.every((e, t) => !e.subRows.length && e.index === t && i[e.id] === e) ? n.length : 0), s;
}
function o_(e) {
	return Object.keys(e.atoms.rowSelection?.get() ?? {});
}
function s_(e) {
	let { flatRows: t } = e.getFilteredRowModel(), n = e.atoms.rowSelection?.get() ?? {};
	return !t.length || !sg(e, n) ? !1 : l_(e, t, n, !1);
}
function c_(e) {
	return l_(e, e.getPaginatedRowModel().flatRows, e.atoms.rowSelection?.get() ?? {}, !0);
}
function l_(e, t, n, r) {
	let i = Object.getPrototypeOf(n) === null, a = d1(e), o = !r;
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (lg(r, n, i)) o ||= a(r);
		else if (a(r)) return !1;
	}
	return o;
}
function u_(e) {
	return sg(e, e.atoms.rowSelection?.get() ?? {}, () => cc(e, "getSelectedRowIds", o_));
}
function d_(e, t, n) {
	let r = t === void 0 ? !e1(e) : t;
	$(e.table, (t) => {
		let i = new l1(t);
		return u1(e.table, i, r, (n?.selectChildren ?? !0) && a1(e))(e.id), !r && n?.deselectParents && e0(i, e), i.get();
	});
}
function e1(e) {
	return function(e, t) {
		return lg(e, t, !1);
	}(e, e.table.atoms.rowSelection?.get() ?? {});
}
function t1(e) {
	return function(e) {
		return ug(e);
	}(e) === "some";
}
function n1(e) {
	return Q(e, e.table.options);
}
function r1(e) {
	return i1(e, e.table.options);
}
function i1(e, t) {
	return typeof t.enableSubRowSelection == "function" ? t.enableSubRowSelection(e) : t.enableSubRowSelection ?? !0;
}
function a1(e) {
	return o1(e, e.table.options);
}
function o1(e, t) {
	return typeof t.enableMultiRowSelection == "function" ? t.enableMultiRowSelection(e) : t.enableMultiRowSelection ?? !0;
}
function s1(e, t) {
	let n = n1(e);
	return (r) => {
		if (!n) return;
		let i = e.table, a = r.target.checked, o = i._lastSelectedRowId;
		i.options.enableRowRangeSelection !== !1 && o !== null && a1(e) && (i.options.isRowRangeSelectionEvent?.(r) ?? !1) && c1(e, o, a, t) || d_(e, a, t), i._lastSelectedRowId = e.id;
	};
}
function c1(e, t, n, r) {
	let i = r?.selectChildren ?? !0, a = e.table, o = a.getRowsInDisplayOrder(), s = a.getPrePaginatedRowModel().rowsById[t] ?? a.getCoreRowModel().rowsById[t];
	if (!s) return !1;
	let c = s.getDisplayIndex(), l = e.getDisplayIndex();
	if (o[c]?.id !== s.id || o[l]?.id !== e.id || !a1(s) || !a1(e)) return !1;
	let u = Math.min(c, l), d = Math.max(c, l);
	return $(a, (e) => {
		let t = new l1(e), s = u1(a, t, n, i), { options: c } = a;
		for (let e = u; e <= d; e++) {
			let i = o[e], l = i.table === a ? c : i.table.options;
			Q(i, l) && o1(i, l) && (s(i.id), !n && r?.deselectParents && e0(t, i));
		}
		return t.get();
	}), !0;
}
var l1 = class {
	old;
	ids;
	start = 0;
	selection;
	constructor(e) {
		this.old = e ?? {};
	}
	remove(e) {
		if (!this.selection) {
			let t = this.ids ??= Object.keys(this.old);
			if (this.start === t.length) return;
			if (t[this.start] === e) {
				this.start++;
				return;
			}
			if (t[t.length - 1] === e) {
				t.pop();
				return;
			}
			if (!G(this.old, e)) return;
		}
		delete this.get()[e];
	}
	get() {
		if (this.selection) return this.selection;
		let e = this.ids ?? Object.keys(this.old), t = W();
		for (let n = this.start; n < e.length; n++) {
			let r = e[n];
			t[r] = this.old[r];
		}
		return this.selection = t, t;
	}
};
function u1(e, t, n, r, i) {
	let a = e.getRow === e._coreGetRow ? e.getPrePaginatedRowModel().rowsById : void 0, { options: o } = e, s = (c) => {
		let l = a?.[c] ?? e.getRow(c, !0), u = l.table === e ? o : l.table.options;
		if (n ? (o1(l, u) || (t.selection = W()), Q(l, u) && (t.get()[c] = !0)) : (!i || Q(l, u)) && t.remove(c), r && l.subRows.length && i1(l, u)) for (let e = 0; e < l.subRows.length; e++) s(l.subRows[e].id);
	};
	return s;
}
function d1(e) {
	let { options: t } = e, n, r = (i) => {
		let { parentId: a, table: o } = i;
		if (a === void 0 || (o === e ? t : o.options).enableSubRowSelection === !0) return !0;
		n ??= /* @__PURE__ */ new Map();
		let s = n.get(a);
		if (s === void 0) {
			let e = o.getCoreRowModel().rowsById[a] ?? o.getRow(a, !0);
			s = r1(e) && r(e), n.set(a, s);
		}
		return s;
	};
	return (n) => Q(n, n.table === e ? t : n.table.options) && r(n);
}
function e0(e, t) {
	let n = t.table.getCoreRowModel().rowsById, r = t.parentId;
	for (; r !== void 0;) e.remove(r), r = (n[r] ?? t.table.getRow(r, !0)).parentId;
}
function t0(e, t, n, r) {
	let i = [], a = Object.getPrototypeOf(t) === null;
	for (let o = 0; o < e.length; o++) {
		let s = e[o], c = lg(s, t, a);
		if (c && (n.push(s), r[s.id] = s), s.subRows.length) {
			let e = t0(s.subRows, t, n, r);
			c && i.push(t_(s, e));
		} else c && i.push(s);
	}
	return i;
}
function n0(e, t) {
	let n = [], r = W(), i = t.atoms.rowSelection?.get() ?? {};
	return {
		rows: t0(e.rows, i, n, r),
		flatRows: n,
		rowsById: r
	};
}
// ../../node_modules/@tanstack/table-core/dist/features/row-selection/rowSelectionFeature.js
var r0 = {
	initTableInstanceData: (e) => {
		e._lastSelectedRowId = null;
	},
	resetTableInstanceData: (e) => {
		e._lastSelectedRowId = null;
	},
	getInitialState: (e) => ({
		rowSelection: W(),
		...e
	}),
	getDefaultTableOptions: (e) => ({
		onRowSelectionChange: os("rowSelection", e),
		enableRowSelection: !0,
		enableMultiRowSelection: !0,
		enableRowRangeSelection: !0,
		enableSubRowSelection: !0,
		isRowRangeSelectionEvent: (e) => !!(e.shiftKey || e.nativeEvent?.shiftKey)
	}),
	assignRowPrototype: (e, t) => {
		q("rowSelectionFeature", e, t, {
			row_toggleSelected: { fn: d_ },
			row_getIsSelected: { fn: e1 },
			row_getIsSomeSelected: {
				memoDeps: void 0,
				fn: (e) => e_(e) === "some"
			},
			row_getIsAllSubRowsSelected: {
				memoDeps: void 0,
				fn: (e) => e_(e, !0) === "all"
			},
			row_getCanSelect: { fn: n1 },
			row_getCanSelectSubRows: { fn: r1 },
			row_getCanMultiSelect: { fn: a1 },
			row_getToggleSelectedHandler: { fn: s1 }
		});
	},
	constructTableAPIs: (e) => {
		K("rowSelectionFeature", e, {
			table_setRowSelection: { fn: (t) => $(e, t) },
			table_resetRowSelection: { fn: (t) => function(e, t) {
				e._lastSelectedRowId = null, $(e, t ? W() : new l1(e.initialState.rowSelection).get());
			}(e, t) },
			table_toggleAllRowsSelected: { fn: (t, n) => n_(e, t, n) },
			table_toggleAllPageRowsSelected: { fn: (t, n) => r_(e, t, n) },
			table_getPreSelectedRowModel: { fn: () => e.getCoreRowModel() },
			table_getSelectedRowModel: {
				fn: () => {
					var t = e;
					return a_(t.getCoreRowModel(), t);
				},
				memoDeps: () => [e.atoms.rowSelection?.get(), e.getCoreRowModel()]
			},
			table_getFilteredSelectedRowModel: {
				fn: () => {
					var t = e;
					return a_(t.getFilteredRowModel(), t);
				},
				memoDeps: () => [e.atoms.rowSelection?.get(), e.getFilteredRowModel()]
			},
			table_getGroupedSelectedRowModel: {
				fn: () => {
					var t = e;
					return a_(t.getSortedRowModel(), t);
				},
				memoDeps: () => [e.atoms.rowSelection?.get(), e.getSortedRowModel()]
			},
			table_getSelectedRowIds: {
				fn: () => o_(e),
				memoDeps: () => [e.atoms.rowSelection?.get()]
			},
			table_getIsAllRowsSelected: {
				fn: () => s_(e),
				memoDeps: () => [
					e.atoms.rowSelection?.get(),
					e.getFilteredRowModel(),
					e.options.enableRowSelection,
					e.options.enableSubRowSelection
				]
			},
			table_getIsAllPageRowsSelected: {
				fn: () => c_(e),
				memoDeps: () => [
					e.atoms.rowSelection?.get(),
					e.getPaginatedRowModel(),
					e.options.enableRowSelection,
					e.options.enableSubRowSelection
				]
			},
			table_getIsSomeRowsSelected: {
				fn: () => u_(e),
				memoDeps: () => [e.atoms.rowSelection?.get()]
			},
			table_getIsSomePageRowsSelected: {
				fn: (t) => !cg(e, t) && function(e) {
					let { flatRows: t } = e.getPaginatedRowModel(), { options: n } = e, r = e.atoms.rowSelection?.get() ?? {}, i = Object.getPrototypeOf(r) === null, a = n.enableRowSelection === !0;
					for (let o = 0; o < t.length; o++) {
						let s = t[o], c = s.table === e, l = c && a;
						if ((l || Q(s, c ? n : s.table.options)) && ((c ? lg(s, r, i) : e1(s)) || !l && cc(s, "getIsSomeSelected", t1))) return !0;
					}
					return !1;
				}(e),
				memoDeps: () => [
					e.atoms.rowSelection?.get(),
					e.getPaginatedRowModel(),
					e.options.enableRowSelection
				]
			},
			table_getToggleAllRowsSelectedHandler: { fn: () => function(e) {
				return (t) => {
					n_(e, t.target.checked);
				};
			}(e) },
			table_getToggleAllPageRowsSelectedHandler: { fn: () => function(e) {
				return (t) => {
					r_(e, t.target.checked);
				};
			}(e) }
		});
	}
}, 
// ../../node_modules/@tanstack/table-core/dist/features/row-sorting/constructedSortFns.js
i0 = /* @__PURE__ */ new WeakSet();
function a0(e) {
	return i0.has(e);
}
// ../../node_modules/@tanstack/table-core/dist/features/row-sorting/sortFns.js
var o0 = /([0-9]+)/gm, s0 = /* @__PURE__ */ function(e) {
	let t = Object.assign((e, n, r) => {
		let i = e.getValue(r), a = n.getValue(r), o = t.resolveDataValue;
		return o && (i = o(i), a = o(a)), t.sort(i, a, e, n, r);
	}, e);
	return /* @__PURE__ */ function(e) {
		return i0.add(e), e;
	}(t);
}({ sort: (e, t) => e === t ? 0 : e > t ? 1 : Number.isNaN(e) ? +!Number.isNaN(t) : -1 });
function c0(e, t) {
	ec(e, "sorting", t);
}
function l0(e, t) {
	c0(e, t ? [] : U(e.initialState.sorting ?? []));
}
function u0(e) {
	let t = e.table._rowModelFns.sortFns, n = e.table.getFilteredRowModel().flatRows.slice(0, 10), r, i = !1;
	for (let t = 0; t < n.length; t++) {
		let a = n[t].getValue(e.id);
		if (Object.prototype.toString.call(a) === "[object Date]") {
			r = "datetime";
			break;
		}
		if (typeof a == "string" && (i = !0, a.split(o0).length > 1)) {
			r = "alphanumeric";
			break;
		}
	}
	if (!r && i && (r = "text"), r) {
		let e = t?.[r];
		if (e || r === "alphanumeric" && (e = t?.text), e) return e;
	}
	return s0;
}
function d0(e) {
	let t = e.table.getFilteredRowModel().flatRows.slice(0, 10);
	for (let n = 0; n < t.length; n++) {
		let r = t[n].getValue(e.id);
		if (r != null) return typeof r == "string" ? "asc" : "desc";
	}
	return "desc";
}
function ev(e) {
	let t = e.table._rowModelFns.sortFns;
	return tc(e.columnDef.sortFn) ? e.columnDef.sortFn : e.columnDef.sortFn === "auto" ? u0(e) : t?.[e.columnDef.sortFn] ?? s0;
}
function tv(e, t, n) {
	let r = rv(e, n && av(e)), i = t !== void 0;
	c0(e.table, (a) => {
		let o = a.findIndex((t) => t.id === e.id), s = o === -1 ? void 0 : a[o], c = [], l, u = i ? t : r === "desc", d = !!(a.length && av(e) && n);
		return (l = d ? s ? "toggle" : "add" : s ? "toggle" : "replace") == "toggle" && (i || r || (l = "remove")), l === "add" ? (c = [...a, {
			id: e.id,
			desc: u
		}]).splice(0, c.length - (e.table.options.maxMultiSortColCount ?? 2 ** 53 - 1)) : c = l === "toggle" ? d ? a.map((t) => t.id === e.id ? {
			...t,
			desc: u
		} : t) : [{
			id: e.id,
			desc: u
		}] : l === "remove" ? d ? a.filter((t) => t.id !== e.id) : [] : [{
			id: e.id,
			desc: u
		}], c;
	});
}
function nv(e) {
	return e.columnDef.sortDescFirst ?? e.table.options.sortDescFirst ?? d0(e) === "desc" ? "desc" : "asc";
}
function rv(e, t) {
	let n = nv(e), r = ov(e);
	return r ? r !== n && (e.table.options.enableSortingRemoval ?? !0) && (!t || (e.table.options.enableMultiRemove ?? !0)) ? !1 : r === "desc" ? "asc" : "desc" : n;
}
function iv(e) {
	return (e.columnDef.enableSorting ?? !0) && (e.table.options.enableSorting ?? !0) && !!e.accessorFn;
}
function av(e) {
	return e.columnDef.enableMultiSort ?? e.table.options.enableMultiSort ?? !!e.accessorFn;
}
function ov(e) {
	let t = e.table.atoms.sorting?.get()?.find((t) => t.id === e.id);
	return t ? t.desc ? "desc" : "asc" : !1;
}
function sv(e) {
	return e.table.atoms.sorting?.get()?.findIndex((t) => t.id === e.id) ?? -1;
}
function cv(e) {
	c0(e.table, (t) => t.length ? t.filter((t) => t.id !== e.id) : []);
}
function lv(e) {
	let t = iv(e);
	return (n) => {
		t && tv(e, void 0, av(e) ? e.table.options.isMultiSortEvent?.(n) : !1);
	};
}
// ../../node_modules/@tanstack/table-core/dist/features/row-sorting/rowSortingFeature.js
var uv = {
	getInitialState(e) {
		return {
			sorting: [],
			...e
		};
	},
	getDefaultColumnDef() {
		return {
			sortFn: "auto",
			sortUndefined: 1
		};
	},
	getDefaultTableOptions(e) {
		return {
			autoResetSorting: !1,
			onSortingChange: os("sorting", e),
			isMultiSortEvent: (e) => e.shiftKey
		};
	},
	assignColumnPrototype(e, t) {
		q("rowSortingFeature", e, t, {
			column_getAutoSortFn: { fn: u0 },
			column_getAutoSortDir: { fn: d0 },
			column_getSortFn: { fn: ev },
			column_toggleSorting: { fn: tv },
			column_getFirstSortDir: { fn: nv },
			column_getNextSortingOrder: { fn: rv },
			column_getCanSort: { fn: iv },
			column_getCanMultiSort: { fn: av },
			column_getIsSorted: { fn: ov },
			column_getSortIndex: { fn: sv },
			column_clearSorting: { fn: cv },
			column_getToggleSortingHandler: { fn: lv }
		});
	},
	constructTableAPIs(e) {
		K("rowSortingFeature", e, {
			table_autoResetSorting: { fn: () => function(e) {
				e.atoms.sorting && (e.options.autoResetAll ?? e.options.autoResetSorting ?? !1) && l0(e);
			}(e) },
			table_setSorting: { fn: (t) => c0(e, t) },
			table_resetSorting: { fn: (t) => l0(e, t) }
		});
	}
};
function dv(e, t) {
	return e.filter === t.filter && e.resolveDataValue === t.resolveDataValue;
}
function ey(e, t) {
	return t !== void 0 && t[0] !== 0 && dv(e, t[1]);
}
function ty(e, t) {
	return {
		fn: e,
		matcher: null,
		meta: ih.get(e),
		val: e.resolveFilterValue?.(t) ?? t
	};
}
function ny(e, t) {
	return (n) => {
		let r = sm(e);
		if (r && !r.rowMaps) {
			r.rowMaps = e._filterResults = {
				flags: 0,
				meta: 0,
				state: r,
				mId: t,
				mVal: n
			};
			return;
		}
		let i = e.columnFiltersMeta ??= W();
		i[t] = n;
	};
}
function ry(e, t, n, r) {
	let { fn: i, matcher: a, meta: o, val: s } = e, c = t.id;
	if (!o) return i(n, c, s, ny(n, c));
	let l = r(n);
	if (a) {
		if (dv(i, o[1])) return a(l);
		e.matcher = null;
	}
	let u = i.resolveDataValue ? i.resolveDataValue(l) : l;
	return i.filter(u, s, n, c, ny(n, c));
}
function iy(e, t) {
	let n = function(e, t) {
		return e.states[t] ??= {
			bits: t,
			ids: e.ids,
			token: e.token
		};
	}(e, e.bits);
	e.rowMaps ? e.rowMaps.state = n : t._filterResults = n;
}
var ay = /^[\x00-\x40\x5b-\x7f]{1,256}$/, oy = /^[0-9.+\-e]*$/;
function sy(e, t) {
	let { fn: n, meta: r, val: i } = e;
	if (!ey(n, r)) return null;
	let [a, { filter: o, resolveDataValue: s }] = r, c = o, l = s ? (e) => c(s(e), i) : (e) => c(e, i);
	if (a === void 0) return l;
	if (a >= 4) {
		if (typeof i != "string" || !ay.test(i)) return l;
		let e = oy.test(i), t = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/k/g, "[k\\u212a]");
		a & 2 || (t = t.replace(/i$/, "[i\\u0130]")), a & 1 && (t = `^${t}`), a & 2 && (t = `${t}$`);
		let n = new RegExp(t, "i");
		return (t) => typeof t == "string" ? n.test(t) : t != null && (e || !Number.isFinite(t)) && n.test(String(t));
	}
	if (a === 1) {
		let e = Number(i), t;
		return (n) => {
			if (e === e) {
				let t = n == null ? 0 : Number(n);
				if (t === t) return t > e;
			}
			return String(n ?? "").toLowerCase().trim() > (t ??= String(i).toLowerCase().trim());
		};
	}
	if (a === 2 && t && Array.isArray(i) && i.length >= 4) {
		let e = /* @__PURE__ */ new Set();
		for (let t = 0; t < i.length; t++) {
			let n = i[t];
			n === n && e.add(n);
		}
		return (t) => e.has(t);
	}
	return l;
}
var cy = (e) => typeof e != "object" && typeof e != "function", ly = {
	coreReactivityFeature: {
		createOptionsStore: !0,
		wrapExternalAtoms: !1,
		addSubscription: () => {
			throw Error("Feature not supported in current reactivity implementation");
		},
		unmount: () => {
			throw Error("Feature not supported in current reactivity implementation");
		},
		batch: function(e) {
			try {
				++tp, e();
			} finally {
				--tp || rp();
			}
		},
		schedule: (e) => queueMicrotask(e),
		untrack: (e) => e(),
		createReadonlyAtom: (e, t) => ip(() => e(), { compare: t?.compare }),
		createWritableAtom: (e, t) => ip(e, { compare: t?.compare })
	},
	rowSortingFeature: uv,
	sortedRowModel: (e) => {
		let t = e;
		return ac({
			feature: "rowSortingFeature",
			table: t,
			fnName: "table.getSortedRowModel",
			memoDeps: () => [t.atoms.sorting?.get(), t.getPreSortedRowModel()],
			fn: () => function(e) {
				let t = e.getPreSortedRowModel(), n = e.atoms.sorting?.get();
				if (!t.rows.length || !n?.length) return t;
				let r = [];
				for (let { id: t, desc: i } of n) {
					let n = e.getColumn(t);
					if (n && iv(n)) {
						let { sortUndefined: e, invertSorting: a } = n.columnDef, o = ev(n);
						r.push({
							id: t,
							desc: i,
							sortUndefined: e,
							invertSorting: a,
							sortFn: o,
							isConstructed: a0(o),
							values: [],
							resolvedValues: []
						});
					}
				}
				if (!r.length) return t;
				let i = [], a = (e) => {
					if (e.length < 2) return e.slice();
					for (let t = 0; t < r.length; t++) {
						let n = r[t];
						n.values = Array(e.length), n.resolvedValues = Array(e.length);
					}
					return e.map((e, t) => t).sort((t, n) => {
						let i = e[t], a = e[n];
						for (let e = 0; e < r.length; e++) {
							let o = r[e], { id: s, isConstructed: c, resolvedValues: l, sortFn: u, sortUndefined: d, values: f } = o, p = 0, m, h;
							if ((d || c) && (m = f[t] ??= i.getValue(s), h = f[n] ??= a.getValue(s)), d && (m === void 0 || h === void 0)) {
								if (m === h) continue;
								if (p = m === void 0 ? 1 : -1, d === "last") return p;
								if (d === "first") return -p;
								p *= d;
							}
							if (p === 0) {
								if (c) {
									let { resolveDataValue: e } = u;
									e && (m = l[t] ?? e(m), h = l[n] ?? e(h), cy(m) && (l[t] = m), cy(h) && (l[n] = h)), p = u.sort(m, h, i, a, s);
								} else p = o.sortFn(i, a, s);
							}
							if (p !== 0) return !o.desc == !o.invertSorting ? p : -p;
						}
						return i.index - a.index;
					}).map((t) => e[t]);
				}, o = (e) => {
					let t = a(e), n = !1;
					for (let r = 0; r < t.length; r++) {
						let a = t[r];
						a !== e[r] && (n = !0);
						let s = i.length;
						if (i.push(a), a.subRows.length) {
							let e = o(a.subRows);
							e !== a.subRows && (t[r] = i[s] = t_(a, e), n = !0);
						}
					}
					return n ? t : e;
				};
				return {
					rows: o(t.rows.slice()),
					flatRows: i,
					rowsById: t.rowsById
				};
			}(t),
			onAfterUpdate: ic(() => nl(t))
		});
	},
	columnFilteringFeature: rh,
	globalFilteringFeature: lh,
	filteredRowModel: (e) => {
		let t = e;
		return ac({
			feature: "columnFilteringFeature",
			table: t,
			fnName: "table.getFilteredRowModel",
			memoDeps: () => [
				t.getPreFilteredRowModel(),
				t.atoms.columnFilters?.get(),
				t.atoms.globalFilter?.get()
			],
			fn: () => function(e) {
				let t = e.getPreFilteredRowModel(), n = e.atoms.columnFilters?.get(), r = e.atoms.globalFilter?.get(), i = r != null && r !== "", a = e;
				a._filteredClean = void 0;
				let o = t.flatRows, s = e._rowPrototype;
				if (s && !s._hasFilterAccessors && dm(s), !t.rows.length || !n?.length && !i) {
					for (let e = 0; e < o.length; e++) {
						let t = o[e];
						t._hasFilterAccessors ? t._filterResults !== void 0 && (t._filterResults = void 0) : (t.columnFilters = W(), t.columnFiltersMeta = W());
					}
					return t;
				}
				let c = [], l = [], u = n?.map((e) => e.id) ?? [], d = !0, f = !1;
				if (n) for (let t = 0; t < n.length; t++) {
					let r = n[t], i = sl(e, r.id), a = i && up(i);
					if (!a) continue;
					r.id === "__global__" && (f = !0);
					let o = ty(a, r.value);
					o.col = i, ey(a, o.meta) || (d = !1), c.push(o), l.push(r.id);
				}
				let p, m = [];
				if (i) {
					let t = function(e) {
						return e.getGlobalFilterFn?.();
					}(e);
					t && (m = e.getAllLeafColumns().filter(el)).length && (p = ty(t, r), ey(t, p.meta) || (d = !1), u.push("__global__"), l.push("__global__"));
				}
				for (let e = 0; e < c.length; e++) c[e].matcher = sy(c[e], d);
				p && (p.matcher = sy(p, d));
				let h = l.length <= 29 && (!p || !f), g = { dirty: !h }, ee = {
					bits: 1,
					ids: l,
					parent: void 0,
					row: void 0,
					rowMaps: void 0,
					replaced: void 0,
					states: [],
					token: g
				}, _ = h && !e.options.filterFromLeafRows && t.rows.length === o.length, v = function(e, t, n, r, i, a, o, s, c) {
					let { token: l } = e, u = t.length, d = r.length, f = a ? i.length : 0, p = th(e.ids, c), m = [], h = W(), g = r.map((e) => uu(e.col)), ee = i.map(uu);
					om(e);
					try {
						for (let c = 0; c < u; c++) {
							let u = t[c];
							s && n[c] !== u && (l.dirty = !0);
							let _ = !!u._hasFilterAccessors;
							_ ? (e.row = u, e.bits = 1, e.rowMaps = void 0, o || (e.rowMaps = u._filterResults = {
								flags: W(),
								meta: 0,
								state: e
							})) : (e.row = void 0, l.dirty = !0, u.columnFilters = W(), u.columnFiltersMeta = W());
							for (let t = 0; t < d; t++) {
								let n = r[t], i = _ ? void 0 : u.columnFilters, a = ry(n, n.col, u, g[t]), o = i ?? e.replaced ?? (e.rowMaps ? e.rowMaps.flags : 0);
								o === 0 ? a !== !0 && a !== !1 ? u.columnFilters[n.col.id] = a : e.bits += a ? 2 << t : 1 << t : (o[n.col.id] = a, e.replaced = void 0);
							}
							if (f) {
								let t = !1;
								for (let e = 0; e < f; e++) if (ry(a, i[e], u, ee[e])) {
									t = !0;
									break;
								}
								let n = _ ? e.rowMaps ? e.rowMaps.flags : 0 : u.columnFilters;
								n === 0 ? e.bits += t ? 2 << d : 1 << d : (t || n.__global__ !== !0) && (n.__global__ = t);
							}
							_ && (e.replaced = void 0, iy(e, u), s && (e.bits & p) === p && (m.push(u), h[u.id] = u));
						}
						e.row = void 0;
					} finally {
						e.row && (e.row.columnFilters, iy(e, e.row)), e.row = e.rowMaps = void 0, om(void 0);
					}
					return s && !l.dirty ? {
						rows: m,
						flatRows: m.slice(),
						rowsById: h
					} : null;
				}(ee, o, t.rows, c, m, p, h, _, u), y = v && !g.dirty ? v : function(e, t, n) {
					return (
					// ../../node_modules/@tanstack/table-core/dist/features/column-filtering/filterRowsUtils.js
					function(e, t, n) {
						let r = [], i = W(), a = n.options.maxLeafRowFilterDepth ?? 100, o = n.options.filterFromLeafRows, s = (e) => {
							for (let t = 0; t < e.length; t++) {
								let n = e[t];
								r.push(n), i[n.id] = n, n.subRows.length && s(n.subRows);
							}
						}, c = (e, l = 0) => {
							let u = [];
							for (let d = 0; d < e.length; d++) {
								let f = e[d], p = f.subRows.length > 0 && l < a, m;
								if (!o && !t(f) || o && (p && (m = c(f.subRows, l + 1)), !m?.length && !t(f))) continue;
								let h = f;
								(o || p) && (h = du(n, f.id, f.original, f.index, f.depth, void 0, f.parentId), eh(h, f)), o ? h.subRows = m ?? f.subRows : (r.push(h), i[h.id] = h, p ? h.subRows = c(f.subRows, l + 1) : f.subRows.length && s(f.subRows)), u.push(h);
							}
							return u;
						}, l = c(e);
						return o && s(l), {
							rows: l,
							flatRows: r,
							rowsById: i
						};
					})(e, function(e) {
						let t, n = 0;
						return (r) => {
							let i = r._filterResults;
							if (i && i.bits === void 0) {
								if (i.flags !== 0) return nh(i.flags, e);
								i = i.state;
							}
							return i ? (i.ids !== t && (n = th(t = i.ids, e)), (i.bits & n) === n) : nh(r.columnFilters, e);
						};
					}(t), n);
				}(t.rows, u, e);
				return g.dirty || (a._filteredClean = [g, y]), y;
			}(t),
			onAfterUpdate: ic(() => nl(t))
		});
	},
	rowPaginationFeature: ag,
	paginatedRowModel: (e) => {
		let t = e;
		return ac({
			feature: "rowPaginationFeature",
			table: t,
			fnName: "table.getPaginatedRowModel",
			memoDeps: () => [
				t.getPrePaginatedRowModel(),
				t.atoms.pagination?.get(),
				t.options.paginateExpandedRows ? void 0 : t.atoms.expanded?.get()
			],
			fn: () => function(e) {
				let t = e.getPrePaginatedRowModel(), n = e.atoms.pagination?.get();
				if (!t.rows.length) return t;
				let { pageSize: r, pageIndex: i } = n ?? dh(), { rows: a, flatRows: o, rowsById: s } = t, c = a;
				if (r !== 1e400 || i !== 0) {
					let e = r * i, t = e + r;
					c = a.slice(e, t);
				}
				let l = {
					rows: c,
					flatRows: o,
					rowsById: s
				}, u = e.options.paginateExpandedRows ? l : tl(e, l), d = u.rows;
				if (d.every((e) => !e.subRows.length && s[e.id] === e) && (d.every((e, t) => !t || e.index > d[t - 1].index) || new Set(d).size === d.length)) return u.flatRows = d.slice(), u;
				u.flatRows = [];
				let f = /* @__PURE__ */ new Set(), p = (e) => {
					f.has(e.id) || (f.add(e.id), u.flatRows.push(e), e.subRows.length && e.subRows.forEach(p));
				};
				return d.forEach(p), u;
			}(t)
		});
	},
	rowSelectionFeature: r0
}, uy = (e) => e.map((e) => ({
	id: e.id,
	accessorFn: (t) => t[e.id],
	meta: e,
	sortFn: (e, t, n) => ((e, t) => e === t ? 0 : e == null ? 1 : t == null ? -1 : typeof e == "number" && typeof t == "number" ? e - t : F(e).localeCompare(F(t), void 0, { numeric: !0 }))(e.getValue(n), t.getValue(n)),
	sortDescFirst: !1
})), dy = class extends R {
	static properties = {
		rows: { attribute: !1 },
		columns: { attribute: !1 },
		noun: { type: String },
		pageSize: {
			type: Number,
			attribute: "page-size"
		},
		detail: { attribute: !1 },
		lead: { attribute: !1 }
	};
	constructor() {
		super(), this.rows = [], this.columns = [], this.noun = "records", this.pageSize = 25, this.detail = null, this.lead = D;
	}
	updated() {
		let e = this.querySelector(".scroll.records");
		e && this.markEdges(e);
		let t = this.table?.getSelectedRowModel().rows[0]?.id;
		t !== void 0 && t !== this.shownRow && this.querySelector(".records-body > .drawer")?.scrollIntoView({ block: "nearest" }), this.shownRow = t;
	}
	markEdges(e) {
		let t = e.parentElement, n = e.querySelector("thead th.key");
		t.style.setProperty("--key-width", `${n ? n.offsetWidth : 0}px`), t.classList.toggle("scrolled-x", !!n && e.scrollLeft > 0), t.classList.toggle("more-x", e.scrollLeft + e.clientWidth < e.scrollWidth - 1);
	}
	onScroll(e) {
		this.markEdges(e.currentTarget);
	}
	connectedCallback() {
		super.connectedCallback(), this.onResize ??= () => {
			let e = this.querySelector(".scroll.records");
			e && this.markEdges(e);
		}, window.addEventListener("resize", this.onResize);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("resize", this.onResize), this.subscription?.unsubscribe(), this.subscription = null;
	}
	willUpdate(e) {
		this.table ? (e.has("rows") || e.has("columns")) && (this.table.setOptions((t) => ({
			...t,
			data: this.rows,
			columns: e.has("columns") ? uy(this.columns) : t.columns
		})), this.table.resetRowSelection(!0)) : this.table = function(e) {
			let t = e.features.coreReactivityFeature, { aggregationFns: n, columnMeta: r, coreRowModel: i, expandedRowModel: a, facetedMinMaxValues: o, facetedRowModel: s, facetedUniqueValues: c, filterFns: l, filterMeta: u, filteredRowModel: d, groupedRowModel: f, paginatedRowModel: p, sortFns: m, sortedRowModel: h, tableMeta: g, ...ee } = e.features, _ = {
				_getOptionsStore: () => _.optionsStore,
				_cellInstanceInitFns: [],
				_columnInstanceInitFns: [],
				_features: {
					...nf,
					...ee
				},
				_headerGroupInstanceInitFns: [],
				_headerInstanceInitFns: [],
				_reactivity: t,
				_rowInstanceInitFns: [],
				_rowModelFns: {
					aggregationFns: n,
					filterFns: l,
					sortFns: m
				},
				_rowModels: {},
				atoms: {},
				baseAtoms: {}
			}, v = Object.values(_._features), y = {
				...v.reduce((e, t) => Object.assign(e, t.getDefaultTableOptions?.(_)), {}),
				...e
			};
			if (t.wrapExternalAtoms && y.atoms) for (let [e, n] of Object.entries(y.atoms)) {
				let r = n, i = t.createWritableAtom(r.get(), { debugName: `externalAtom/${e}` });
				y.atoms[e] = i;
				let a = !1, o = r.subscribe((e) => {
					a || i.set(e);
				}), s = i.subscribe((e) => {
					a = !0, r.set(e), a = !1;
				});
				t.addSubscription(o), t.addSubscription(s);
			}
			t.createOptionsStore ? (_.optionsStore = t.createWritableAtom(y, { debugName: "table/optionsStore" }), Object.defineProperty(_, "options", sp)) : _.options = y, _.initialState = cp(_._features, _.options.initialState);
			let b = Object.keys(_.initialState);
			for (let e = 0; e < b.length; e++) {
				let n = b[e];
				_.baseAtoms[n] = t.createWritableAtom(_.initialState[n], { debugName: `table/baseAtoms/${n}` }), _.atoms[n] = t.createReadonlyAtom(() => {
					let e = _.options, t = e.atoms?.[n], r = t ? t.get() : _.baseAtoms[n].get();
					if (t) return r;
					let i = e.state;
					if (i && G(i, n)) {
						let e = i[n];
						return e === void 0 ? _.initialState[n] : e;
					}
					return r;
				}, { debugName: `table/atoms/${n}` });
			}
			ef(_), _.store = (
			// ../../node_modules/@tanstack/table-core/dist/core/reactivity/coreReactivityFeature.utils.js
			function(e) {
				return Object.defineProperty(e, "state", { get() {
					return e.get();
				} }), "set" in e && (e.setState = e.set.bind(e)), e;
			})(t.createReadonlyAtom(() => {
				let e = {};
				for (let t = 0; t < b.length; t++) {
					let n = b[t];
					e[n] = _.atoms[n].get();
				}
				return e;
			}, {
				compare: ap,
				debugName: "table/store"
			}));
			for (let e = 0; e < v.length; e++) {
				let t = v[e];
				t.initTableInstanceData?.(_), t.initCellInstanceData && _._cellInstanceInitFns.push(t.initCellInstanceData.bind(t)), t.initColumnInstanceData && _._columnInstanceInitFns.push(t.initColumnInstanceData.bind(t)), t.initHeaderGroupInstanceData && _._headerGroupInstanceInitFns.push(t.initHeaderGroupInstanceData.bind(t)), t.initHeaderInstanceData && _._headerInstanceInitFns.push(t.initHeaderInstanceData.bind(t)), t.initRowInstanceData && _._rowInstanceInitFns.push(t.initRowInstanceData.bind(t)), t.constructTableAPIs?.(_);
			}
			return _;
		}({
			features: ly,
			data: this.rows,
			columns: uy(this.columns),
			getRowId: (e, t) => String(t),
			enableMultiRowSelection: !1,
			getColumnCanGlobalFilter: () => !0,
			globalFilterFn: (e, t, n) => {
				let r = String(n).trim().toLowerCase();
				return !r || F(e.getValue(t)).toLowerCase().includes(r);
			},
			initialState: { pagination: {
				pageIndex: 0,
				pageSize: this.pageSize
			} }
		}), this.subscription ??= this.table.store.subscribe(() => this.requestUpdate());
	}
	render() {
		let e = this.table, t = e.getPrePaginatedRowModel().rows.length, n = Math.max(1, e.getPageCount()), r = Math.min(e.store.state.pagination.pageIndex, n - 1), i = e.getHeaderGroups()[0]?.headers || [], a = e.getSelectedRowModel().rows[0], o = (e) => e.toggleSelected(!0);
		return T`
      <div class="row toolbar">
        ${this.lead}
        <span class="grow"></span>
        <input
          type="search"
          placeholder="Filter ${this.noun}"
          aria-label="Filter ${this.noun}"
          .value=${e.store.state.globalFilter || ""}
          @input=${(t) => e.setGlobalFilter(t.target.value)}
        />
        <span class="hint">${t} of ${this.rows.length} ${this.noun}</span>
      </div>
      ${t ? T`
            <div
              class="records-body"
              @keydown=${(t) => t.key === "Escape" && a && e.resetRowSelection(!0)}
            >
            <div class="scroll-frame">
            <div class="scroll records" @scroll=${this.onScroll}>
              <table>
                <thead>
                  <tr>
                    ${i.map(({ column: e }) => {
			let t = e.getIsSorted(), { header: n, key: r } = e.columnDef.meta;
			return T`
                        <th
                          class=${r ? "key" : ""}
                          aria-sort=${t ? `${t}ending` : "none"}
                        >
                          <button @click=${() => e.toggleSorting()}>
                            ${n ?? e.id}${r ? T` <span class="tag" title="The key: a record is found by it">key</span>` : D}
                            ${t ? M(t === "desc" ? "descending" : "ascending", 12) : D}
                          </button>
                        </th>
                      `;
		})}
                  </tr>
                </thead>
                <tbody>
                  ${e.getRowModel().rows.map((e) => T`
                      <tr
                        tabindex="0"
                        class=${e.getIsSelected() ? "current" : ""}
                        @click=${() => o(e)}
                        @keydown=${(t) => {
			(t.key === "Enter" || t.key === " ") && (t.preventDefault(), o(e));
		}}
                      >
                        ${e.getAllCells().map((e) => {
			let t = e.getValue();
			return T`<td class=${(t == null ? "none" : typeof t == "object" ? "json" : typeof t) + (e.column.columnDef.meta.key ? " key" : "")}>${F(t)}</td>`;
		})}
                      </tr>
                    `)}
                </tbody>
              </table>
            </div>
            </div>
            ${a && this.detail ? this.detail(a.original, () => e.resetRowSelection(!0)) : D}
            </div>
            ${n > 1 ? T`
                  <div class="row pager">
                    <button
                      ?disabled=${!e.getCanPreviousPage()}
                      @click=${() => e.previousPage()}
                    >
                      Previous
                    </button>
                    <span>Page ${r + 1} of ${n}</span>
                    <button ?disabled=${!e.getCanNextPage()} @click=${() => e.nextPage()}>
                      Next
                    </button>
                  </div>
                ` : D}
          ` : T`<p class="empty">
            ${this.rows.length ? `No ${this.noun} match the filter.` : `No ${this.noun}.`}
          </p>`}
    `;
	}
};
customElements.define("rapidoc-mock-table", dy);
// ui/views/resource-schema.js
var e2 = (e) => {
	let t = e.shape;
	return T`<code>${e.schema}</code> is ${t.kind === "oneOf" ? "a" : "an"}
    <code>${t.kind}</code>: a record has one of ${t.options.length}
    shapes${t.by ? T`, chosen by its <code>${t.by}</code> field` : ""}:
    ${t.options.map((e, t) => T`${t ? ", " : ""}<code>${e}</code>`)}.`;
}, t2 = (e, t = "") => e.flatMap((e) => {
	let n = t ? `${t}.${e.name}` : e.name;
	return e.fields ? [n, ...t2(e.fields, n)] : [];
}), n2 = class extends R {
	static properties = {
		app: { attribute: !1 },
		api: { type: String },
		name: { type: String },
		version: { type: Number },
		detail: { state: !0 },
		open: { state: !0 }
	};
	constructor() {
		super(), this.detail = null, this.open = /* @__PURE__ */ new Set();
	}
	toggle(e) {
		let t = new Set(this.open);
		t.has(e) ? t.delete(e) : t.add(e), this.open = t;
	}
	get address() {
		return `/model/${encodeURIComponent(this.api)}/resources/${encodeURIComponent(this.name)}`;
	}
	updated(e) {
		[
			"api",
			"name",
			"version"
		].some((t) => e.has(t)) && this.read("detail", this.address, (e) => this.detail = e);
	}
	render() {
		let { app: e } = this, t = this.detail;
		if (!t) return T`<p class="empty">Loading…</p>`;
		let n = t2(t.fields), r = [...t.fields.filter((e) => e.key), ...t.fields.filter((e) => !e.key)], i = (e, n = "", r = 0) => e.flatMap((e) => {
			let a = n ? `${n}.${e.name}` : e.name, o = this.open.has(a), s = T`
          <tr class=${r ? `nested depth-${Math.min(r, 3)}` : ""}>
            <td class="field" style="--depth: ${r}">
              ${e.fields ? T`<button
                      class="expander"
                      aria-expanded=${String(o)}
                      aria-label="${o ? "Hide" : "Show"} the fields of ${a}"
                      @click=${() => this.toggle(a)}
                    >
                      ${ci(o)}
                    </button>` : T`<span class="expander-space"></span>`}<code>${e.name}</code>
            </td>
            <td>
              ${e.type}${e.format ? T` <span class="hint">${e.format}</span>` : D}
              ${e.enum ? T`<div class="hint">${e.enum.map(F).join(", ")}</div>` : D}
            </td>
            <td>
              ${[
				e.key && "key",
				e.required && "required",
				e.readOnly && "read only"
			].filter(Boolean).map((e) => T`<span class="tag">${e}</span> `)}
              ${e.onlyIn ? T`<div class="hint" title=${e.onlyIn.join(", ")}>
                      only in ${e.onlyIn.length} of ${t.shape.options.length} shapes
                    </div>` : D}
            </td>
            <td class="example">${e.example === void 0 ? "" : F(e.example)}</td>
            <td class="seeded">${e.seededAs ?? ""}</td>
          </tr>
        `;
			return o && e.fields ? [s, ...i(e.fields, a, r + 1)] : [s];
		});
		return T`
    <section class="card">
      <div class="row">
        <h3>Fields</h3>
        <span class="grow"></span>
        ${n.length ? T`<button
                class="quiet"
                title="An object field lists its own fields under it"
                @click=${() => this.open = new Set(this.open.size ? [] : n)}
              >
                ${M(this.open.size ? "collapse" : "expand")}
                ${this.open.size ? "Collapse all" : "Expand all"}
              </button>` : D}
      </div>
      ${t.schema === t.name ? D : T`<p class="hint">From the schema <code>${t.schema}</code>.</p>`}
      ${t.fields.length ? D : T`<div class="empty-shape">
              <p>${t.shape?.options ? T`${e2(t)} None of them describes fields of its own, so there is nothing to list here.` : T`<code>${t.schema}</code> describes no fields of its own, so there is nothing to list here.`}</p>
              <p class="hint">
                Its records are stored and counted, but they are empty, and no field could be its key.
                Requests to its operations are still answered from the spec's examples.
              </p>
            </div>`}
      ${t.fields.length && t.shape?.options ? T`<p class="hint">
              ${e2(t)} The table lists the fields of all ${t.shape.options.length}; a field
              that not every shape has says "only in" under its flags. The seeded records take the shapes in turn.
            </p>` : D}
      ${t.fields.length ? T`
      <div class="scroll">
        <table class="plain fields">
          <thead>
            <tr>
              <th>Field</th>
              <th>Type</th>
              <th>Flags</th>
              <th>Example</th>
              <th>Seeded as</th>
            </tr>
          </thead>
          <tbody>
            ${i(r)}
          </tbody>
        </table>
      </div>
      <p class="hint">
        The first seeded record shows the spec's examples; the others are made as SEEDED AS says. A field
        that copies another resource's records takes their values, so its nested fields say nothing here.
      </p>
      ` : D}
    </section>

    <section class="card">
      <h3>Operations on <span class="keep-case">${t.name}</span> (${t.operations.length})</h3>
      <div class="scroll">
        <table class="plain">
          <thead>
            <tr>
              <th>Method</th>
              <th>Path</th>
              <th>Does</th>
              <th>Label</th>
            </tr>
          </thead>
          <tbody>
            ${t.operations.map((t) => T`
                <tr>
                  <td>${ia(t.method)}</td>
                  <td class="path"><a href=${e.href("operations", t.id)}>${t.path}</a></td>
                  <td>${t.action}</td>
                  <td>${ra(t.label)}</td>
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    </section>

    <section class="card">
      <h3>Links to other resources</h3>
      ${t.relations.length ? T`<div class="scroll">
              <table class="plain">
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Points at</th>
                    <th>How it was matched</th>
                  </tr>
                </thead>
                <tbody>
                  ${t.relations.map((t) => {
			let n = t.to?.split(".")[0];
			return T`
                      <tr>
                        <td><code>${t.field}</code></td>
                        <td>
                          ${n ? T`<a href=${e.href("resources", `${n}/schema`)}>${t.to}</a>` : T`<span class="hint">nothing</span>`}
                        </td>
                        <td>
                          ${n ? I(ii(t.why)) || "by the field's name" : T`${I(ii(t.why)) || "No resource fits its name"}. The mock fills it
                                with generated values.`}
                        </td>
                      </tr>
                    `;
		})}
                </tbody>
              </table>
            </div>` : T`<p class="hint">No field of ${t.name} points at another resource.</p>`}
      ${t.referencedBy.length ? T`<h4>Fields of other resources that point here</h4>
              <div class="scroll">
                <table class="plain">
                  <thead>
                    <tr>
                      <th>Resource</th>
                      <th>Field</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${t.referencedBy.map((t) => {
			let n = t.split(".")[0];
			return T`
                        <tr>
                          <td><a href=${e.href("resources", `${n}/schema`)}>${n}</a></td>
                          <td><code>${t.slice(n.length + 1)}</code></td>
                        </tr>
                      `;
		})}
                  </tbody>
                </table>
              </div>` : D}
    </section>
  `;
	}
};
customElements.define("rapidoc-mock-resource-schema", n2);
var r2 = [];
function i2({ records: e, seeded: t }) {
	let n = t !== void 0 && e !== t, r = e - t;
	return T`<span
    class="count${n ? " changed" : ""}"
    title=${n ? `${e} now, ${t} in the seed data` : `${P(e, "record")}, as seeded`}
    >${e}${n ? T` <small>(${r > 0 ? "+" : ""}${r})</small>` : D}</span
  >`;
}
var a2 = class extends R {
	static properties = {
		app: { attribute: !1 },
		api: { attribute: !1 },
		name: { type: String },
		tab: { type: String },
		version: { type: Number },
		records: { state: !0 },
		columns: { state: !0 }
	};
	constructor() {
		super(), this.records = [], this.columns = [];
	}
	get resource() {
		return this.api?.resources.find((e) => e.name === this.name);
	}
	updated(e) {
		[
			"api",
			"name",
			"tab",
			"version"
		].some((t) => e.has(t)) && this.tab !== "schema" && this.loadRecords();
	}
	loadRecords() {
		let { api: e, name: t } = this;
		if (!e || !t) return;
		let n = `${e.id}/${t}`;
		this.read("records", `/state/${encodeURIComponent(e.id)}/${encodeURIComponent(t)}`, (e) => {
			this.records = e, this.columns = (
			// ui/views/resources.js
			function(e, t) {
				let n = /* @__PURE__ */ new Set();
				for (let t of e) for (let e of Object.keys(t)) n.add(e);
				let r = [...n];
				return (t && n.has(t) ? [t, ...r.filter((e) => e !== t)] : r).map((e) => ({
					id: e,
					header: e === "$parents" ? "under" : e,
					key: e === t
				}));
			})(e, this.resource?.key), this.loaded = n;
		});
	}
	render() {
		let { api: e, app: t, resource: n } = this, r = this.loaded === `${e.id}/${this.name}`;
		if (!e.resources.length) return T`
        ${L("resources", "Resources")}
        <p class="empty">
          The mock found no resource in this spec: every operation is static, answered from examples or generated data.
        </p>
      `;
		let i = T`
      <nav class="tabs" role="tablist" aria-label=${n?.name || "Resource"}>
        ${[[
			"records",
			"Records",
			n?.name
		], [
			"schema",
			"Schema",
			`${n?.name}/schema`
		]].map(([e, n, r]) => T`
            <a
              role="tab"
              href=${t.href("resources", r)}
              class=${this.tab === e ? "current" : ""}
              aria-selected=${this.tab === e ? "true" : "false"}
              >${n}</a
            >
          `)}
      </nav>
      ${n?.review ? ra("needsReview", n.review) : D}
    `;
		return T`
      ${L("resources", "Resources", "The records this mock stores, worked out from the spec's schemas and paths.", e.resources.length)}
      <div class="resources-panel">
        <nav class="list" aria-label="Resources">
          ${e.resources.map((e) => T`
              <a
                href=${t.href("resources", e.name)}
                class=${e.name === n?.name ? "current" : ""}
                aria-current=${e.name === n?.name ? "true" : "false"}
              >
                <span class="name">${e.name}</span>
                ${e.review ? T`<span class="review-dot" title="Needs review: ${ai(e.review)}"
                        ><span class="visually-hidden">needs review</span></span
                      >` : D}
                ${i2(e)}
              </a>
            `)}
        </nav>
        <div class="pane">
          ${as(`${e.id}/${this.name}/${this.tab}`, this.tab === "schema" ? T`<div class="row toolbar">${i}</div>
                    <div class="pane-body">
                      <rapidoc-mock-resource-schema
                        .app=${t}
                        .api=${e.id}
                        .name=${this.name}
                        .version=${this.version}
                      ></rapidoc-mock-resource-schema>
                    </div>` : r && this.records.length && !this.columns.length ? T`<div class="row toolbar">${i}</div>
                      <div class="pane-body">
                        <div class="empty-shape">
                          <p>
                            The mock holds ${this.records.length} ${n?.name} records, and every one is
                            empty: it found no fields in the resource's schema.
                          </p>
                          <p class="hint">
                            The <a href=${t.href("resources", `${n?.name}/schema`)}>Schema</a> tab says
                            what the schema is instead.
                          </p>
                        </div>
                      </div>` : T`<rapidoc-mock-table
                    .lead=${i}
                    .rows=${r ? this.records : r2}
                    .columns=${r ? this.columns : r2}
                    .detail=${(e, t) => si({
			label: `${n?.name} ${n?.key ? F(e[n.key]) : "record"}`,
			onClose: t,
			kind: "record"
		}, T`<pre>${JSON.stringify(e, null, 2)}</pre>`)}
                  ></rapidoc-mock-table>`)}
        </div>
      </div>
    `;
	}
};
customElements.define("rapidoc-mock-resources", a2);
// ui/views/settings.js
var o2 = (e, t, n) => {
	let r = Number(new FormData(e).get(t));
	return Number.isInteger(r) && r >= 0 && r <= n ? r : void 0;
}, s2 = class extends R {
	static properties = {
		app: { attribute: !1 },
		server: { attribute: !1 },
		busy: { type: Boolean }
	};
	render() {
		let { app: e, server: t } = this, n = [
			[
				"State",
				t.stateful ? "kept (--stateful)" : "not kept",
				"--stateful"
			],
			[
				"Seed",
				t.seed,
				`--seed ${t.seed}`
			],
			[
				"Records per resource",
				t.rows,
				`--rows ${t.rows}`
			],
			[
				"Response delay",
				`${t.delay} ms`,
				`--delay ${t.delay}`
			],
			[
				"Gap between stream items",
				`${t.streamInterval} ms`,
				"--stream-interval"
			],
			[
				"Tokens",
				t.issuer ? `verified against ${t.issuer}${t.audience ? ` for ${t.audience}` : ""}` : "accepted unchecked",
				"--issuer, --audience"
			]
		];
		return T`
    ${L("settings", "Settings", "What you change here lasts until the mock stops. To keep a setting, start the mock with the option shown beside it.")}

    <section class="card">
      <h2>Seed data</h2>
      <p class="hint">
        The records every resource starts with. New seed data replaces all stored records, in every
        session and every API.
      </p>
      <form
        class="field-row"
        @submit=${(t) => {
			t.preventDefault();
			let n = o2(t.target, "rows", 1e3), r = o2(t.target, "seed", 2 ** 31);
			n === void 0 || r === void 0 ? e.error = "Rows is a whole number from 0 to 1000, and seed a whole number from 0." : e.reseed(n, r);
		}}
      >
        <label class="stack">
          <span>Records per resource</span>
          <input name="rows" type="number" min="0" max="1000" step="1" .value=${String(t.rows)} />
          <code>--rows</code>
        </label>
        <label class="stack">
          <span>Seed</span>
          <input name="seed" type="number" min="0" step="1" .value=${String(t.seed)} />
          <code>--seed</code>
        </label>
        <button class="primary" ?disabled=${this.busy || !t.stateful}>Reseed</button>
      </form>
      ${t.stateful ? D : T`<p class="hint">The mock keeps no state: start it with <code>--stateful</code>.</p>`}
    </section>

    <section class="card">
      <h2>Response delay</h2>
      <p class="hint">
        Every API response waits this long before it is sent, to see loading states in a client. The
        mock's own endpoints are not delayed.
      </p>
      <form
        class="field-row"
        @submit=${(t) => {
			t.preventDefault();
			let n = o2(t.target, "delay", 6e4);
			n === void 0 ? e.error = "Delay is a whole number of milliseconds, 0 to 60000." : e.setDelay(n);
		}}
      >
        <label class="stack">
          <span>Delay (ms)</span>
          <input
            name="delay"
            type="number"
            min="0"
            max="60000"
            step="1"
            .value=${String(t.delay)}
          />
          <code>--delay</code>
        </label>
        <button class="primary" ?disabled=${this.busy}>Apply</button>
      </form>
    </section>

    <section class="card">
      <h2>This server</h2>
      <div class="scroll">
        <table class="plain">
          <thead>
            <tr>
              <th>Setting</th>
              <th>Now</th>
              <th>Option</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(([e, t, n]) => T`
                <tr>
                  <td>${e}</td>
                  <td>${t}</td>
                  <td><code>${n}</code></td>
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    </section>

    <section class="card">
      <h2>APIs</h2>
      <div class="scroll">
        <table class="plain">
          <thead>
            <tr>
              <th>Served at</th>
              <th>Title</th>
              <th>Operations</th>
              <th>State</th>
              <th>Spec</th>
            </tr>
          </thead>
          <tbody>
            ${t.apis.map((e) => T`
                <tr>
                  <td><code>/${e.id}</code></td>
                  <td>${e.title || ""}</td>
                  <td>${e.operations}</td>
                  <td>${e.stateful ? "kept" : "not kept"}</td>
                  <td class="path">${e.file || ""}</td>
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    </section>
  `;
	}
};
customElements.define("rapidoc-mock-settings", s2);
// ui/mock-ui.js
var c2 = [
	{
		group: "Overview",
		items: [{
			id: "dashboard",
			title: "Dashboard",
			view: (e) => T`<rapidoc-mock-dashboard
            .app=${e}
            .api=${e.api}
            .lint=${e.hasLint ? e.lint ?? null : void 0}
          ></rapidoc-mock-dashboard>`
		}]
	},
	{
		group: "API",
		items: [
			{
				id: "operations",
				title: "Operations",
				view: (e) => T`<rapidoc-mock-operations
            .app=${e}
            .api=${e.api}
            .operation=${e.route.item}
            .only=${e.route.query.get("label") || ""}
            .version=${e.version}
          ></rapidoc-mock-operations>`
			},
			{
				id: "resources",
				title: "Resources",
				view: (e) => T`<rapidoc-mock-resources
            .app=${e}
            .api=${e.api}
            .name=${e.route.item}
            .tab=${e.route.tab}
            .version=${e.version}
          ></rapidoc-mock-resources>`
			},
			{
				id: "lint",
				title: "Lint",
				when: (e) => e.hasLint,
				ready: (e) => e.hasLint,
				view: (e) => T`<rapidoc-mock-lint
            .app=${e}
            .lint=${e.lint ?? null}
            .category=${e.route.query.get("category") || ""}
            .rule=${e.route.query.get("rule") || ""}
          ></rapidoc-mock-lint>`
			}
		]
	},
	{
		group: "Server",
		items: [{
			id: "settings",
			title: "Settings",
			ready: (e) => !!e.server?.apis,
			view: (e) => T`<rapidoc-mock-settings
            .app=${e}
            .server=${e.server}
            .busy=${e.busy}
          ></rapidoc-mock-settings>`
		}, {
			id: "import",
			title: "Import spec",
			when: (e) => !!e.server?.import,
			ready: (e) => !!e.server?.apis,
			view: (e) => T`<rapidoc-mock-import
            .app=${e}
            .server=${e.server}
          ></rapidoc-mock-import>`
		}]
	}
], l2 = Object.fromEntries(c2.flatMap((e) => e.items.map((e) => [e.id, e]))), u2 = "rapidoc-mock-session", d2 = class extends A {
	static styles = ur;
	static properties = {
		base: { type: String },
		source: { attribute: !1 },
		lints: { state: !0 },
		apis: { state: !0 },
		server: { state: !0 },
		route: { state: !0 },
		version: { state: !0 },
		session: { state: !0 },
		error: { state: !0 },
		notice: { state: !0 },
		busy: { state: !0 },
		menuOpen: { state: !0 }
	};
	constructor() {
		super(), this.base = "", this.source = null, this.lints = {}, this.apis = null, this.server = null, this.route = {
			api: "",
			view: "dashboard",
			item: "",
			query: new URLSearchParams()
		}, this.version = 0, this.session = "", this.error = "", this.notice = "", this.busy = !1, this.menuOpen = !1, this.onHashChange = () => this.readAddress();
	}
	connectedCallback() {
		super.connectedCallback(), this.base ||= location.pathname.replace(/\/ui\/?$/, "");
		try {
			this.session = sessionStorage.getItem(u2) || "";
		} catch {}
		window.addEventListener("hashchange", this.onHashChange), this.load();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener("hashchange", this.onHashChange);
	}
	async call(e, { method: t = "GET", body: n } = {}) {
		let { status: r, data: i } = await (this.source || ((e) => async ({ method: t, path: n, body: r, session: i }) => {
			let a = {};
			i && (a["X-Mock-Session"] = i), r !== void 0 && (a["Content-Type"] = "application/json");
			let o = await fetch(`${e}${n}`, {
				method: t,
				headers: a,
				body: r === void 0 ? void 0 : JSON.stringify(r)
			}), s = o.status === 204 ? null : await o.json().catch(() => null);
			return !o.ok && !s?.detail ? {
				status: o.status,
				data: { detail: `${o.status} ${o.statusText}` }
			} : {
				status: o.status,
				data: s
			};
		})(this.base))({
			method: t,
			path: e,
			body: n,
			session: this.session
		});
		if (r >= 400) throw Error(i?.detail || `The mock answered ${r}.`);
		return i ?? null;
	}
	updated() {
		this.source !== this.loadedFrom && this.load();
	}
	get hasLint() {
		return !!this.server?.lint;
	}
	get lint() {
		return this.lints[this.route.api];
	}
	loadLint() {
		let e = this.route.api;
		!this.hasLint || e in this.lints || (this.lints = {
			...this.lints,
			[e]: null
		}, this.call(e ? `/lint/${encodeURIComponent(e)}` : "/lint").catch((e) => ({ error: e.message })).then((t) => {
			this.lints[e] === null && (this.lints = {
				...this.lints,
				[e]: t
			});
		}));
	}
	async run(e) {
		this.running = (this.running || 0) + 1, this.busy = !0;
		try {
			await e(), this.error = "";
		} catch (e) {
			this.error = e.message;
		}
		--this.running, this.busy = this.running > 0;
	}
	load() {
		return this.loadedFrom = this.source, this.run(async () => {
			try {
				this.server = await this.call("/settings"), this.lints = {};
				let { apis: e } = await this.call("/model");
				this.apis = e;
			} catch (e) {
				throw this.apis = this.apis || [], this.readAddress(), e;
			}
			this.readAddress(), this.version += 1;
		});
	}
	readAddress() {
		let [e, t = ""] = location.hash.replace(/^#\/?/, "").split("?"), n = e.split("/").filter(Boolean).map(decodeURIComponent);
		this.apis && !this.apis.length && n.unshift("");
		let [r, i, ...a] = n, o = this.apis?.find((e) => e.id === r) || this.apis?.[0], s = {
			api: o?.id || "",
			view: ((e) => e && (!e.when || e.when(this)))(l2[i]) ? i : !o && this.hasLint ? "lint" : "dashboard",
			item: a.join("/"),
			query: new URLSearchParams(t)
		};
		if (this.menuOpen = !1, s.view !== this.route.view && (this.notice = ""), s.view === "resources") {
			s.tab = /\/(schema|about)$/.test(s.item) ? "schema" : "records";
			let e = s.item.replace(/\/(schema|about)$/, ""), t = o?.resources || [];
			s.item = (t.find((t) => t.name === e) || t[0])?.name || "";
		}
		this.route = s, this.loadLint();
	}
	href(e, t = "", n = this.route.api, r) {
		return `#/${[
			n,
			e,
			t
		].filter(Boolean).map(encodeURIComponent).join("/")}${r ? `?${new URLSearchParams(r)}` : ""}`;
	}
	get api() {
		return this.apis?.find((e) => e.id === this.route.api);
	}
	reset() {
		return this.run(async () => {
			await this.call(`/reset?api=${encodeURIComponent(this.route.api)}`, { method: "POST" }), await this.load(), this.notice = `${this.route.api} is back to its seed data${this.session ? ` for session ${this.session}` : ""}.`;
		});
	}
	reseed(e, t) {
		return this.run(async () => {
			await this.call("/reset", {
				method: "POST",
				body: {
					rows: e,
					seed: t
				}
			}), await this.load(), this.notice = `New seed data: ${e} records per resource, seed ${t}.`;
		});
	}
	setDelay(e) {
		return this.run(async () => {
			this.server = await this.call("/settings", {
				method: "PATCH",
				body: { delay: e }
			}), this.notice = e ? `Every API response now waits ${e} ms.` : "API responses are sent without delay.";
		});
	}
	setSession(e) {
		this.session = e.trim();
		try {
			sessionStorage.setItem(u2, this.session);
		} catch {}
		this.notice = "", this.load();
	}
	lintCount() {
		let e = this.lint?.problems;
		return e?.length ? T`<span class="count${e.some((e) => e.severity === "error") ? " errors" : ""}" title="Findings"
      >${e.length.toLocaleString("en")}</span
    >` : D;
	}
	render() {
		if (this.apis === null) return T`<p class="empty">Loading…</p>`;
		let e = this.api, t = l2[this.route.view];
		return T`
      <header>
        <button
          class="menu icon-button"
          aria-label="Sections"
          aria-expanded=${this.menuOpen ? "true" : "false"}
          @click=${() => this.menuOpen = !this.menuOpen}
        >
          ${M("menu")}
        </button>
        <a class="brand" href=${this.href("dashboard")}>Rapi<b>Mock</b></a>
        ${this.apis.length ? T`
              <rapidoc-mock-select
                class="api"
                label="API"
                .options=${this.apis.map((e) => ({
			value: e.id,
			label: e.title || e.id,
			hint: `/${e.id}`
		}))}
                .value=${e?.id ?? ""}
                @change=${(e) => location.hash = this.href(this.route.view, "", e.detail)}
              ></rapidoc-mock-select>
            ` : D}
        <span class="grow"></span>
        <label class="session">
          <span>Session</span>
          <input
            type="text"
            placeholder="default data"
            title="The X-Mock-Session value whose data is shown"
            .value=${this.session}
            @change=${(e) => this.setSession(e.target.value)}
          />
        </label>
        <button
          title="Reads the mock's data again, as it is now: after a client changed records, or another tab did"
          @click=${() => this.load()}
          ?disabled=${this.busy}
        >
          Reload data
        </button>
        <button class="primary" @click=${() => this.reset()} ?disabled=${this.busy || !e}>
          Reset data
        </button>
      </header>
      <div class="shell">
        <nav class=${this.menuOpen ? "sidebar open" : "sidebar"} aria-label="Sections">
          ${c2.map((e) => T`
              <h2>${e.group}</h2>
              ${e.items.filter((e) => !e.when || e.when(this)).map((e) => T`
                    <a
                      href=${this.href(e.id)}
                      class=${e.id === this.route.view ? "current" : ""}
                      aria-current=${e.id === this.route.view ? "page" : "false"}
                    >
                      ${M(e.id)} ${e.title}
                      ${e.id === "lint" ? this.lintCount() : D}
                    </a>
                  `)}
            `)}
        </nav>
        <main>
          ${this.error ? T`<p class="banner error" role="alert">${this.error}</p>` : D}
          ${this.notice ? T`<p class="banner" role="status">${this.notice}</p>` : D}
          ${(t.ready ? t.ready(this) : e) ? t.view(this) : this.error ? D : this.lint?.mockError ? T`<p class="empty">
                    The mock can't start on this spec: ${this.lint.mockError}
                    <a href=${this.href("lint")}>See what the check found</a>.
                  </p>` : T`<p class="empty">
                    No API keeps state. Start the mock with <code>--stateful</code>.
                  </p>`}
        </main>
      </div>
    `;
	}
};
customElements.define("rapidoc-mock-ui", d2);
export { d2 as RapidocMockUi };
