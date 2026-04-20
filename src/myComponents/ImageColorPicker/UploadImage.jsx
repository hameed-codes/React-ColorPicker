import React, { useState, useRef } from 'react'
import demoImage from "../../assets/demoImage.png"
import styles from "./UploadImage.module.css"

export default function UploadImage() {

  const [imageUrl, setImageURL] = useState(demoImage)
  const [color, setColor] = useState("#ff0000")
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({x: 0, y: 0});
  const  canvasRef = useRef(null);

  //handle Mouse Movement
  const handleMouseMove = (event) => {
    setMousePos(prePos => ({x: event.clientX, y: event.clientY}));
  }

  //changing hex color to rgb
  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  //upload Image
  const updateImageSrc = (event) => {
    // setImageURL(URL.createObjectURL(event.target.files[0]));
    const file = event.target.files[0];
    if(!file) {
      return
    }

    const url = URL.createObjectURL(file);
    
    const img = new Image();
    img.src = url;

    img.onload = () => {
      const canvas = canvasRef.current;
      canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
      canvas.getContext('2d').drawImage(img, 0, 0);
    }

  }

  return (

    <div className={`${styles.mainContainer} container-lg border border-black border-1 rounded-4 shadow-lg`}>
      <div className={`container w-100 d-flex flex-column jutify-content-center `}>
        <h3>Image</h3>
        <div className={styles.imageDiv} onMouseEnter={()=> setIsHovered(true)} onMouseLeave={()=> setIsHovered(false)} onMouseMove={handleMouseMove}>
          {/* <img src={imageUrl} alt="" /> */}
          <canvas ref={canvasRef} ></canvas>
          {isHovered && <p style={{position:'fixed', left:mousePos.x+15, top:mousePos.y+15, backgroundColor:'white', pointerEvents:'none' }}>Color Picker activated</p>}
        </div>
        <input className={`btn btn-warning my-2`} type="file" onChange={updateImageSrc} />
      </div>

      <div className="colorDetails container">
        <h3>Color</h3>
        <div className={`${styles.preview} w-100 rounded-3 shadow d-flex justify-content-center align-items-center fs-1 text-light`} style={{ backgroundColor: color, width: 100, height: 100 }} ><p>Preview</p></div>
        <div className={` ${styles.colorResult} m-3 ms-0`} ><span className='pe-2' >hex</span><span className='bg-secondary rounded px-2 py-1 w-100'>{color}</span></div>
        <div className={` ${styles.colorResult} m-3 ms-0`} >RGB: <span className='bg-secondary px-2 py-1 rounded' >{hexToRgb(color)}</span></div>
      </div>

    </div>
  )
}
