import React from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";

function Receptions() {
    return(
        <div className="body--container" >

            <div className="navbar--container">
                 <Navbar />
            </div>

            <div className="content--container">
                 <SearchBar />
            </div>
        </div>
    )
}

export default Receptions