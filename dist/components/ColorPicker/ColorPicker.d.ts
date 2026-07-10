import React from "react";
import { Colors as ColorsType } from "../../types";
interface ColorPickerProps {
    x: number;
    y: number;
    onColorPicked: (color: ColorsType) => void;
    onRequestClose: () => void;
}
declare const ColorPicker: ({ x, y, onColorPicked, onRequestClose }: ColorPickerProps) => React.JSX.Element;
export default ColorPicker;
