import React, { useState } from 'react'
import { HexColorPicker, RgbStringColorPicker } from 'react-colorful'
import style from "./ColorPicker.module.css"

export default function ColorPicker() {

    const [color, setColor] = useState("#ff0000")

    async function pickScreenColor() {
        let eyeDropper = new EyeDropper();  //Browser Built-In eyeDropper
        let result = await eyeDropper.open();
        setColor(result.sRGBHex);
    }

    //changing hex color to rgb
    const hexToRgb = (hex) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgb(${r}, ${g}, ${b})`;
    };

    return (
        <div className={`${style.mainContainer} container-lg border border-black border-1 rounded-4 shadow-lg d-flex`} >

            <div className={`colorPanel container border-end border-1 border-black rounded-4 p-3`} >
                <HexColorPicker className='w-100' color={color} onChange={setColor} />
                <button className='btn btn-primary mt-3' onClick={pickScreenColor}> <i className="fa-solid fa-eye-dropper"></i> Pick from Screen</button>
            </div>

        </div>
    )
}
