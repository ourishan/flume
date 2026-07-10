import React from "react";
interface CheckboxProps {
    label: string;
    data: boolean;
    onChange: (data: boolean) => void;
}
declare const Checkbox: ({ label, data, onChange }: CheckboxProps) => React.JSX.Element;
export default Checkbox;
