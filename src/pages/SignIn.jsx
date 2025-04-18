function SignIn() {
  return (
    <>
      {/*sign in*/}
      <div className="container" id="signIn">
        <div className="row justify-content-center">
          <div className="col-md-6 login-form">
            <div
              id="signInMessage"
              className="messageDiv"
              style={{ display: "none" }}
            />
            <h1 className="form-title">Sign In</h1>
            <form method="post" action="">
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
                  id="email"
                  className="form-control"
                  placeholder="Email"
                  aria-label="Email"
                  aria-describedby="basic-addon1"
                />
              </div>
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
                  id="password"
                  className="form-control"
                  placeholder="Password"
                  aria-label="Password"
                  aria-describedby="basic-addon1"
                />
              </div>
              <button
                type="button"
                className="btn btn-outline-danger"
                id="submitSignIn"
              >
                Sign In
              </button>
            </form>
            <div className="links">
              <small className="text-muted">
                Don't Have An Account? <a id="signUpButton">Sign Up</a>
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
      <style
        dangerouslySetInnerHTML={{
          __html:
            "\n      body{\n    background-color: #c9d6ff;\n    background:linear-gradient(to right,#e2e2e2,#ff9797);\n}\n",
        }}
      />
    </>
  );
}
export default SignIn;
