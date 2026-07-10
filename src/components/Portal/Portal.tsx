import React from "react";
import { createPortal } from "react-dom";

interface PortalProps {
    children: React.ReactNode;
    node?: HTMLElement | null;
}

export const Portal = ({ children, node }: PortalProps) => {
    const [container] = React.useState(() => {
        const el = document.createElement("div");
        el.setAttribute("data-flume-portal", "true");
        return el;
    });

    React.useEffect(() => {
        if (node) {
            return;
        }
        document.body.appendChild(container);
        return () => {
            document.body.removeChild(container);
        };
    }, [container, node]);

    const target = node || container;
    return target ? createPortal(children, target) : null;
};

export default Portal;
