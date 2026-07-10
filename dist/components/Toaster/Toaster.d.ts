import React from "react";
import { ToastAction } from "../../toastsReducer";
import { Toast as ToastType } from "../../types";
type ToasterProps = {
    toasts: ToastType[];
    dispatchToasts: (action: ToastAction) => void;
};
declare const Toaster: ({ toasts, dispatchToasts }: ToasterProps) => React.JSX.Element;
export default Toaster;
