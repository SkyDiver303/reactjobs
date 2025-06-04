import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Info() {
  const navigate = useNavigate();
  const judge = () => {
    navigate("/judge");
  };
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mt-3" id="info">
          <h1 style={{ textAlign: "center" }}>Welcome To Creekside Jobs</h1>
          <br></br>
          <h2 style={{ textAlign: "center" }}>Website Information</h2>
          <div className="card mb-4">
            <div className="card-body">
              <h3>What Is This Website?</h3>
              <p>
                Creekside Jobs is a website that allows students to easily apply
                for job postings and getting hired. It also allows employers to
                easily create job opportunities for students.
              </p>
              <h3>To Apply For A Job Posting</h3>
              <p>
                First, sign up and sign in to Creekside Jobs. Afterwards, go to
                "Jobs To Apply" and find a job post that interests you. After
                doing so, click on "More Info" button to view more details
                relating to the job. Next, click on "Apply", write any
                additional notes to the employer and press submit. This will
                submit your application for that job. You can see the results of
                your job application in the "My Application" section of the
                website. This will tell you if your application has been
                approved.
              </p>
              <h3>To Create A Job Posting</h3>
              <p>
                After signing in, go to "Create Jobs" and fill in all of your
                job details, then click submit. After the admin of the website
                approves of your new job posting, your job posting will be shown
                in "Jobs To Apply" to students. Click on "Application Review" to
                see the different applications that applied for your job. You
                may approve each of them.
              </p>
              <h3>What Do Admins Do?</h3>
              <p>
                The admin of this website can see all the different job postings
                made by each employer. The admin must approve each and every job
                posting in order for them to be shown in "Apply To Jobs".
              </p>
            </div>
          </div>

          <h2 style={{ textAlign: "center" }}>Common Questions</h2>
          <div className="card mb-4">
            <div className="card-body">
              <h3>Frequently Asked Questions:</h3>

              <div class="accordion accordion-flush" id="accordionFlushExample">
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseOne"
                      aria-expanded="false"
                      aria-controls="flush-collapseOne"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I create an account?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseOne"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      In the Navbar, look for "Account" and click it. Select
                      "Sign Up" and fill in all the required information. Then
                      sign in and you are good to go.
                    </div>
                  </div>
                </div>
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseTwo"
                      aria-expanded="false"
                      aria-controls="flush-collapseTwo"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I apply for a job?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseTwo"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      In the Navbar, click on "Jobs To Apply" and click on it.
                      Afterwards, find a job that fits your interests and click
                      on apply. Then fill in any additional notes and press
                      submit. Your application has been sent.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseThree"
                      aria-expanded="false"
                      aria-controls="flush-collapseThree"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I see my applications?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseThree"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      After creating an application, click on "My Application"
                      in the navbar. There you will see a list of job
                      applications that you have sent. You can see all the
                      information relating to your job applications, like your
                      application status, when you click "more info".
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFour"
                      aria-expanded="false"
                      aria-controls="flush-collapseFour"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I post a job?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFour"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      In the Navbar, click on "Create Jobs". After filling in
                      all the required information, you can click "Finish".
                      After the admin approves of your job posting, your job
                      posting will be available for students to apply. You can
                      see the applications for your job posting in "Application
                      Review" and approve each new job application.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFive"
                      aria-expanded="false"
                      aria-controls="flush-collapseFive"
                      style={{ fontWeight: "bold" }}
                    >
                      How do I see if my job posting has been approved by the
                      admin?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFive"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      After signing in, click on "User" in the navbar and click
                      on "User Info". There you can see all the job postings
                      that you have created and the status of each one.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 style={{ textAlign: "center" }}>Website Citations</h2>
          <div className="card mb-4">
            <div className="card-body">
              <p>The libraries I have used to make my website possible.</p>
              <h3>Citations:</h3>
              <ul>
                <li>
                  <a href="https://firebase.google.com/">Firebase</a>: Provided
                  the backend and database hosting for the website.
                </li>
                <li>
                  <a href="https://motion.dev/">Framer Motion</a>: Provided
                  smooth animations throughout my website, adding improvements to
                  the user experience.
                </li>
                <li>
                  <a href="https://react.dev/">React</a>: Provides the frontend
                  of my website, making the website more interactive and better
                  usability.
                </li>
                <li>
                  <a href="https://getbootstrap.com/">Bootstrap</a>: Provides
                  responsive designs and reactive websites.
                </li>
                <li>
                  <a href="https://react-icons.github.io/react-icons/">
                    React Icons
                  </a>
                  : Provides incons in my website to enhance visual appeal.
                </li>
                <li>
                  <a href="https://vite.dev/">Vite</a>: Provides optimization
                  of websites and improved performance of the frontend.
                </li>
              </ul>
              <div>
                Written by Zichen Xu from Creekside Highschool for the "Website
                Coding &amp; Development"{" "}
                <a href="https://connect.fbla.org/headquarters/files/High%20School%20Competitive%20Events%20Resources/Individual%20Guidelines/Presentation%20Events/Website-Coding-and-Development.pdf">
                  FBLA project.
                </a>
              </div>
              <br></br>
              <div>
                <h3>Judge Page For My Website</h3>
                <p>Source code, website info, and judge info.</p>
                <button className="btn btn-primary" onClick={judge}>
                  Judge
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export default Info;
