import React from "react";
import "../component/css/footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <p>© {new Date().getFullYear()} My Foods. All Rights Reserved,contact me(9940969045)!</p>
    </footer>
  );
}

export default Footer;
