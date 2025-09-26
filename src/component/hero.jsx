import React from "react";
import "../component/css/hero.css";

function Hero() {
  const quotes = [
    "Good food = Good mood ",
    "Taste the magic, love every bite ",
    "Eat today, live tomorrow ",
    "Life is short, eat dessert first ",
   
  ];

  return (
    <section className="hero" id="hero">
      <h2>Welcome to Foodie’s Paradise!</h2>
      <p>Where every bite tells a story</p>

      <div className="quotes">
        {quotes.map((quote, index) => (
          <p key={index} className="quote">
            {quote}
          </p>
        ))}
      </div>
    </section>
  );
}

export default Hero;
