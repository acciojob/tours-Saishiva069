

import React, { useState } from "react";

function Tour({ id, name, info, image, price, removeTour }) {
  const [readMore, setReadMore] = useState(false);

  return (
    <article className="single-tour">
      <img src={image} alt={name} />

      <footer>
        <div className="tour-info">
          <h4>{name}</h4>
          <h4 className="tour-price">₹{price}</h4>
        </div>

        <p>
          {readMore ? info : `${info.substring(0, 200)}...`}

          <button
            className="info-btn"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? "See Less" : "Show More"}
          </button>
        </p>

        <button
          className="delete-btn"
          onClick={() => removeTour(id)}
        >
          Remove
        </button>
      </footer>
    </article>
  );
}

export default Tour;
