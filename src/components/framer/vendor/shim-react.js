// Maps the letter exports of Framer's bundled React chunk onto the app's React.
import * as React from "react";
import * as ReactDOM from "react-dom";
import { jsx as rawJsx, jsxs as rawJsxs, Fragment } from "react/jsx-runtime";
import { tr, trProps, artRtl } from "./art-i18n.js";
/* SVG text in the animations is placed for left-to-right pages: its x is the left end of the text. On Arabic and Urdu
   pages the text runs right to left, so the default anchor ("start") put x at its right end and the text spilled out
   of its box to the left. Anchoring at "end" (the left end of right-to-left text) keeps it where it was drawn. */
const artProps = (type, props) => {
  const p = trProps(props);
  return type === "text" && p && p.textAnchor == null && artRtl() ? { ...p, textAnchor: "end" } : p;
};
const jsx = (type, props, key) => rawJsx(type, artProps(type, props), key);
const jsxs = (type, props, key) => rawJsxs(type, artProps(type, props), key);
const createElement = (type, props, ...children) => React.createElement(type, artProps(type, props), ...children.map(tr));
const noop = () => {};
const hasDoc = typeof document !== "undefined";
export const A = React.useLayoutEffect, B = React.cloneElement, C = React, D = React.useId, E = React.useTransition,
  F = React.useMemo, H = noop, I = React.useInsertionEffect, L = React.startTransition, M = React.useCallback, N = React,
  O = noop, P = React.useContext, R = Fragment, S = React.useRef, T = React.useImperativeHandle, _ = React.createRef,
  a = ReactDOM.createPortal, b = React.useDeferredValue, c = noop, d = React.createContext, f = createElement,
  g = React.Suspense, h = React.isValidElement, i = ReactDOM, j = React.useSyncExternalStore, k = React.Children,
  l = Fragment, m = React.forwardRef, n = noop, o = noop, p = React.Component, s = jsx, u = jsxs, v = React.lazy,
  w = React.memo, x = React.useEffect, y = React.useState, z = React.useReducer;
export const U = hasDoc ? globalThis.navigator : undefined;
export const W = hasDoc ? globalThis.window : undefined;
export const V = hasDoc ? undefined : {};
