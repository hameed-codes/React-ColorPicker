import NavBar from "./myComponents/NavBar/NavBar";
import UploadImage from "./myComponents/ImageColorPicker/UploadImage";
import ColorPicker from "./myComponents/ColorPicker/ColorPicker";
import { useState } from "react";

function App() {

    const [active, setActive] = useState("imageUploader");

    function handleActiveComponent(component) {
        setActive(component);
    }

    return (
        <>
            <NavBar/>
            
            <div className="componentSelector-div" >
                <h3 className={`componentSelector ${active === "UploadImage" ? "activeComponent" : ""}`} onClick={()=> setActive("UploadImage")}>Pick Color from Image</h3>
                <h3 className={`componentSelector ${active === "ColorPicker"? "activeComponent" : ""}`} onClick={()=> setActive("ColorPicker")} >Simple Color Generater</h3>
            </div>

            {active === "UploadImage" && <UploadImage/>}
            {active === "ColorPicker" && <ColorPicker/>}

        </>
    );
}

export default App
