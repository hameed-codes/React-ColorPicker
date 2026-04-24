import NavBar from "./myComponents/NavBar/NavBar";
import UploadImage from "./myComponents/ImageColorPicker/UploadImage";
import ColorPicker from "./myComponents/ColorPicker/ColorPicker";
import { useState } from "react";

function App() {

    const [active, setActive] = useState("imageUploader");

    return (
        <>
            <NavBar/>
            {/* <div>
                <a className="anchorTag" onClick={() => setActive("imageUploader")}>Pick Color form Image</a>
                <a className="anchorTag" onClick={() => setActive("colorPicker")}>Pick a Color</a>
            </div>

            {active === "imageUploader" && <UploadImage />}
            {active === "colorPicker" && <ColorPicker />} */}
            {/* <UploadImage/>
            <UploadImage/>
            <UploadImage/>
            <UploadImage/>
            <UploadImage/>
            <UploadImage/> */}



        </>
    );
}

export default App
