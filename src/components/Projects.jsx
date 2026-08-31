function Projects() {
  return (
    <section className="projects section" id="projects">

      <h2>My Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <h3>Movie Explorer</h3>

          <p>
            A React application that allows users to explore and search movies
            using the TMDB API.
          </p>

          <p className="tech">
            React • JavaScript • TMDB API
          </p>

          <a href="https://movie-explorer-ananya.vercel.app/">View Project</a>
        </div>


        <div className="project-card">
          <h3>Task Manager</h3>

          <p>
            A full-stack MERN application for managing tasks with CRUD
            operations.
          </p>

          <p className="tech">
            MongoDB • Express • React • Node.js
          </p>

          <a href="https://task-manager-lime-xi-14.vercel.app/">View Project</a>
        </div>


        


        <div className="project-card">
          <h3>Password Generator</h3>

          <p>
            A React application that generates secure and customizable
            passwords.
          </p>

          <p className="tech">
            React • JavaScript
          </p>

          <a href="https://github.com/ananyasharma402/PasswordGenerator">View Project</a>
        </div>

      </div>

    </section>
  );
}

export default Projects;