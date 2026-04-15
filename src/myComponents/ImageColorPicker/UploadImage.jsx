import React, { useState } from 'react'
import demoImage from "../../assets/demoImage.png"
import style from "./UploadImage.module.css"

export default function UploadImage() {

  const [color, setColor] = useState(null);

  const pickColor = async () => {
    const eyeDropper = new EyeDropper();
    const result = await eyeDropper.open();
    setColor(result.sRGBHex);
  };

  return (

    <div className={style.container}>
      <div>
        <div>
          <img src={demoImage} alt="" width={500} />
        </div>
        <input type="file" />
      </div>

      <div>

      </div>


      <div>
        <button onClick={pickColor}>Pick Color</button>
        {color && (
          <div style={{ background: color, width: 50, height: 50 }} />
        )}
        <p>{color}</p>
      </div>

    </div>
  )
}
