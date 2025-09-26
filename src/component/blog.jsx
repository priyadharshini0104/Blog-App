import React from "react";
import "../component/css/blog.css";

function Blogs() {
  const blogData = [
    {
      title: "Cheesy Pizza",
      description: "Hot, cheesy pizza with melting cheese.",
      img: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg",
    },
    {
      title: "Crispy Burger",
      description: "Delicious burger stacked with crispy layers.",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/RedDot_Burger.jpg",
    },
     {
      title: "Sweet Dessert",
      description: "Heavenly dessert to end your meal.",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="blogs">
      <h2>Our Specials Should be...</h2>
      <div className="blog-container">
        {blogData.map((item, index) => (
          <div className="blog-card" key={index}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
