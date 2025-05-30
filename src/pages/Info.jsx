function Info() {
  return (
    <>
      <div>
        <h1>Hello, React!</h1>
        <p>INFO</p>
      </div>
      <div className="container mt-3" id="citations">
        <h1 style={{ textAlign: "center" }}>Website Citations</h1>
        <div className="card mb-4">
          <div className="card-body">
            <p>temp</p>
            <br />
            <h3>Citations:</h3>
            <ul>
              <li>
                Firebase: <a href="https://firebase.google.com/">Firebase</a>
              </li>
              <li>
                Framer Motion: <a href="https://motion.dev/">Framer Motion</a>
              </li>
              <li>
                React <a href="https://react.dev/">React</a>
              </li>
              <li>
                Bootstrap: <a href="https://getbootstrap.com/">Bootstrap</a>
              </li>
              <li>
                React Icons{" "}
                <a href="https://react-icons.github.io/react-icons/">
                  React Icons
                </a>
              </li>
              <li>
                Creekside Highschool:{" "}
                <a href="https://www-chs.stjohns.k12.fl.us/">Creekside</a>
              </li>
            </ul>
            <div>
              Written by Zichen Xu from Creekside Highschool for the "Website
              Coding &amp; Development"{" "}
              <a href="https://connect.fbla.org/headquarters/files/High%20School%20Competitive%20Events%20Resources/Individual%20Guidelines/Presentation%20Events/Website-Coding-and-Development.pdf">
                FBLA project.
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Info;
