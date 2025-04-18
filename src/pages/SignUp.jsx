import "bootstrap/dist/css/bootstrap.min.css";

function SignUp() {
  return (
    <>
      <div className="container" id="signup">
        <div className="row justify-content-center">
          <div className="col-md-6 login-form">
            <h1 className="form-title">Register</h1>
            <form method="post" action="">
              <div
                id="signUpMessage"
                className="messageDiv"
                style={{ display: "none" }}
              />
              {/*User Id registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <i className="fa fa-address-card" style={{ fontSize: 13 }} />
                </span>
                <input
                  type="number"
                  className="form-control"
                  id="userId"
                  placeholder="Id"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User email registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <i className="fa fa-envelope" style={{ fontSize: 13 }} />
                </span>
                <input
                  type="email"
                  id="rEmail"
                  className="form-control"
                  placeholder="Email"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*Users full name*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <i className="fa fa-user" style={{ fontSize: 13 }} />
                </span>
                <input
                  type="text"
                  id="rFullName"
                  className="form-control"
                  placeholder="Full Name"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User password registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <i className="fa fa-lock" style={{ fontSize: 13 }} />
                </span>
                <input
                  type="password"
                  id="rPassword"
                  className="form-control"
                  placeholder="Password"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User level registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <i className="fas fa-book-open" style={{ fontSize: 13 }} />
                </span>
                <select className="form-select" id="userLevel" required="">
                  <option selected="" value="untitled">
                    Grade...
                  </option>
                  <option value="9th">9th Grade</option>
                  <option value="10th">10th Grade</option>
                  <option value="11th">11th Grade</option>
                  <option value="12th">12th Grade</option>
                  <option value="Employer">Employer</option>
                </select>
              </div>
              {/*buttons*/}
              <button
                type="button"
                className="btn btn-outline-danger"
                id="submitSignUp"
              >
                Sign Up
              </button>
            </form>
            <div className="links">
              <small className="text-muted">
                Already Have Account? <a id="signInButton">Sign In</a>
              </small>
            </div>
            <div className="links">
              <small className="text-muted">
                What Is This Website?{" "}
                <a id="infoButton" href="../information/webInfo.html">
                  Info
                </a>
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignUp;
