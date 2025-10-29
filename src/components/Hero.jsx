
const HeroSection = () => {

  const heroBtn = {
    textDecoration: 'none'
  }

  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
          SHOES.
        </p>

        <div style={heroBtn}>
          <a href="https://www.nike.com">
            <button>Shop Now </button>
          </a>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icons">
            <a href="https://www.amazon.in"> 
              <img src="/images/amazon.png" alt="amazon-logo" /> 
            </a>
            <a href="https://www.flipkart.com">
              <img src="/images/flipkart.png" alt="flipkart-logo" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-image">
        <img src="/images/hero-image.png" alt="hero-image" />
      </div>
    </main>
  );
};

export default HeroSection;
