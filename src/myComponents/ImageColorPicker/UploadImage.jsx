import React, { useState, useRef, useEffect } from 'react'
import demoImage from "../../assets/demoImage.png"
import styles from "./UploadImage.module.css"

export default function UploadImage() {

  const [imageUrl, setImageURL] = useState(demoImage)
  const [color, setColor] = useState("#ff0000")
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const magnifierRef = useRef(null);

  //handle Mouse Movement
  const handleMouseMove = (event) => {
    setMousePos({ x: event.clientX, y: event.clientY });

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (event.clientX - rect.left) * scaleX;
    const y = (event.clientY - rect.top) * scaleY;

    const pixel = canvas.getContext('2d').getImageData(x, y, 1, 1).data;
    const hex = `#${pixel[0].toString(16).padStart(2, '0')}${pixel[1].toString(16).padStart(2, '0')}${pixel[2].toString(16).padStart(2, '0')}`;
    // setColor(hex);

    const magnifier = magnifierRef.current;
    const mCtx = magnifier.getContext('2d');

    mCtx.clearRect(0, 0, 100, 100);

    // draw a zoomed portion of the main canvas onto the magnifier
    mCtx.drawImage(
      canvas,       // source
      x - 10, y - 10, 20, 20,   // grab 20x20 pixels around cursor from main canvas
      0, 0, 60, 60             // stretch it to fill the 100x100 magnifier
    );

    // draw crosshair
    mCtx.strokeStyle = 'white';
    mCtx.lineWidth = 1;

    // horizontal line
    mCtx.beginPath();
    mCtx.moveTo(0, 30);
    mCtx.lineTo(60, 30);
    mCtx.stroke();

    // vertical line
    mCtx.beginPath();
    mCtx.moveTo(30, 0);
    mCtx.lineTo(30, 60);
    mCtx.stroke();

  }

  //pickColor from Image
  function pickColor(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    const pixel = canvas.getContext('2d').getImageData(x, y, 1, 1).data;
    const hex = `#${pixel[0].toString(16).padStart(2, '0')}${pixel[1].toString(16).padStart(2, '0')}${pixel[2].toString(16).padStart(2, '0')}`;
    setColor(hex);

  };

  //changing hex color to rgb
  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  //Image PlaceHolder
  useEffect(() => {
    const img = new Image();
    img.src = demoImage;

    img.onload = () => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      const ctx = canvas.getContext('2d');
      const ratio = rect.width / img.width;
      const y = (rect.height - img.height * ratio) / 2;
      ctx.drawImage(img, 0, y, img.width * ratio, img.height * ratio);
    }
  }, []);

  //upload Image
  const updateImageSrc = (event) => {
    // setImageURL(URL.createObjectURL(event.target.files[0]));
    const file = event.target.files[0];
    if (!file) {
      return
    }

    const url = URL.createObjectURL(file);

    const img = new Image();
    img.src = url;

    img.onload = () => {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect(); // get CSS display size
      canvas.width = rect.width;
      canvas.height = rect.height;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ratio = Math.min(rect.width / img.width, rect.height / img.height);
      const x = (rect.width - img.width * ratio) / 2;   // center horizontally
      const y = (rect.height - img.height * ratio) / 2; // center vertically
      ctx.drawImage(img, x, y, img.width * ratio, img.height * ratio); // stretch image to fit
    };

  }

  return (

    <div className={`${styles.mainContainer} container-lg border border-1 rounded-4 shadow-lg`}>
      <div className={`container w-100 d-flex flex-column jutify-content-center `}>
        <h3>Image</h3>
        <div className={styles.imageDiv} >
          <canvas ref={canvasRef} onClick={pickColor} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onMouseMove={handleMouseMove} ></canvas>
          {isHovered && <canvas
            ref={magnifierRef}
            width={60}
            height={60}
            style={{
              position: 'fixed',
              left: mousePos.x + 15,
              top: mousePos.y + 15,
              pointerEvents: 'none',
              borderRadius: '50%',
              border: '2px solid white',
              width: '80px',
              height: '80px'
            }}
          />}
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
