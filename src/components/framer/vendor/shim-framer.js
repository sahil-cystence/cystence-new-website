// Minimal stand-ins for the Framer runtime APIs the vendored code components touch.
const noop = () => {};
export const N = (component, controls) => { if (component) component.propertyControls = controls; }; // addPropertyControls
export const c = new Proxy({}, { get: (_, k) => String(k) }); // ControlType
export const et = noop; // module init
export const Et = () => false; // useIsStaticRenderer
export const Zt = { canvas: "CANVAS", export: "EXPORT", thumbnail: "THUMBNAIL", preview: "PREVIEW", current: () => "PREVIEW", hasRestrictions: () => false }; // RenderTarget
