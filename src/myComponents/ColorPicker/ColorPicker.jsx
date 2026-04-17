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
        <div className={`${style.mainContainer} container-lg border border-black border-1 rounded-4 shadow-lg`} >

            <div className={`colorPanel container rounded-4 p-3 w-100`} >
                <HexColorPicker className='w-100' color={color} onChange={setColor} />
                <button className='btn btn-primary mt-3' onClick={pickScreenColor}> <i className="fa-solid fa-eye-dropper"></i> Pick from Screen</button>
            </div>

            <div className="colorDetails container p-3">
                <div className={`${style.preview} w-100 rounded-3 shadow d-flex justify-content-center align-items-center fs-1 text-light`} style={{ backgroundColor: color, width: 100, height: 100 }} ><p>Preview</p></div>
                <div className={` ${style.colorResult} m-3 ms-0`} ><span className='pe-2' >hex</span><span className='bg-secondary rounded px-2 py-1 w-100'>{color}</span></div>
                <div className={` ${style.colorResult} m-3 ms-0`} >RGB: <span className='bg-secondary px-2 py-1 rounded' >{hexToRgb(color)}</span></div>
            </div>

        </div>
    )
}
