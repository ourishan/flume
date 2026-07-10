import React from "react";
interface PortalProps {
    children: React.ReactNode;
    node?: HTMLElement | null;
}
export declare const Portal: ({ children, node }: PortalProps) => React.ReactPortal | null;
export default Portal;
