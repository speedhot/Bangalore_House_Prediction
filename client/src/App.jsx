import { useState } from "react";

function App() {

  const [area, setArea] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  const predictPrice = async () => {

    try {

      const response = await fetch("https://bangalore-house-api.onrender.com/predict", {

        method: "POST",

        headers: {

          "Content-Type": "application/json"

        },

        body: JSON.stringify({

          area: Number(area),

          bedrooms: Number(bedrooms),

          bathrooms: Number(bathrooms),

          location

        })

      });

      const data = await response.json();

      setPrice(data.price);

    }

    catch (err) {

      console.log(err);

      alert("Unable to connect to backend.");

    }

  }

  return (

    <div style={{

      padding: "40px",

      fontFamily: "Arial"

    }}>

      <h1>Bangalore House Price Estimation  V.0.1</h1>

      <hr />

      <br />

      <input

        placeholder="Area (sq.ft)"

        value={area}

        onChange={(e) => setArea(e.target.value)}

      />

      <br /><br />

      <input

        placeholder="Bedrooms"

        value={bedrooms}

        onChange={(e) => setBedrooms(e.target.value)}

      />

      <br /><br />

      <input

        placeholder="Bathrooms"

        value={bathrooms}

        onChange={(e) => setBathrooms(e.target.value)}

      />

      <br /><br />

      <input

        placeholder="Location"

        value={location}

        onChange={(e) => setLocation(e.target.value)}

      />

      <br /><br />

      <button

        onClick={predictPrice}

      >

        Predict Price

      </button>

      <br /><br />

      <h2>

        Predicted Price :

      </h2>

      <h1>

        {price}

      </h1>

    </div>

  );

}

export default App;