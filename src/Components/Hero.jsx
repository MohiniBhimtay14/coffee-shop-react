function Hero() {
  return (
    <section className="hero">

      <h1>Fresh Coffee Everyday ☕</h1>
      <p>Start your day with the perfect cup of coffee</p>

      <button onClick={() => alert("Order placed!")}>
        Order Now
      </button>

    </section>
  );
}

export default Hero;