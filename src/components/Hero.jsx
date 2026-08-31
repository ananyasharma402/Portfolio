function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-text">
        <p className="hello">Hello, I'm</p>

        <h1>Ananya Sharma</h1>

        <h2>Engineering Student & Full Stack Developer</h2>

        <p>
          I am passionate about software development, web development,
          databases, and building modern full-stack applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View My Work
          </a>

          <a
            href="https://github.com/ananyasharma402"
            target="_blank"
            className="btn outline"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/github.jpeg" alt="Ananya Sharma" />
      </div>

    </section>
  );
}

export default Hero;