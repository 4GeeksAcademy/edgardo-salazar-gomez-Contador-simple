import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import SecondsCounter from "./SecondsCounter.jsx";
import "../../styles/index.css";


//create your first component
const Home = () => {
	return (
		<>
        <h1 className="text-center mt-5">Contador simple!</h1>
		 <SecondsCounter/>
		<div className="text-center">
			
			
		</div>
		</>	
	);
};

export default Home;