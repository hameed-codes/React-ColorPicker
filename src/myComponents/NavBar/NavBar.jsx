import React from 'react'
import styles from "./NavBar.module.css"

export default function NavBar() {



  return (
    <nav className={`${styles.NavBar}`}>
      <div>
        <h3 className={`${styles.NavBarHeading}`}>ColorPicker</h3>
      </div>
    </nav>
  );
}
