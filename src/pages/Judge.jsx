import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import { motion } from "framer-motion";

function Judge() {
  const navigate = useNavigate();

  const info = () => {
    navigate("/info");
  };

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div class="container mt-3">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
            Judge Portal
          </h1>

          <div class="card mb-4">
            <div class="card-body">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                  Project Overview
                </h3>
                <p className="text-gray-600 mb-4">
                  Creekside Jobs is a dynamic, user-friendly platform designed
                  to connect students with employment opportunities. Accessible
                  on any device—computers, laptops, smartphones, tablets, and
                  more—it empowers students to efficiently apply for jobs posted
                  by employers. Schools can leverage this platform to engage
                  students in community-focused roles, fostering local impact.
                </p>
                <p className="text-gray-600 mb-4">
                  Students can easily create an account, browse job listings,
                  and apply with a few clicks. They can also track their
                  applications via the "My Application" tab. Employers benefit
                  from streamlined tools to post jobs and review applications,
                  ensuring a seamless hiring process.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                  Administrator Information
                </h3>
                <div>
                  The Admin portal allows authorized administrators to review
                  and approve all job postings.
                </div>
                <div>The Admin login details are as follows:</div>

                <ul className="list-disc list-inside text-gray-600 mb-4">
                  <li>
                    Email:{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      admin@gmail.com
                    </code>
                  </li>
                  <li>
                    Password:{" "}
                    <code className="bg-gray-200 px-1 rounded">admin12345</code>
                  </li>
                </ul>
              </div>
              <div>
                <h3>My Website Coding and Development Code </h3>
                <div>
                  Access The Complete Source Code And Project File:{" "}
                  <a href="https://drive.google.com/drive/folders/1LAxlpffyN-JXfJ5WEghZ7jOyuZXZWVJS">
                    View Source Code
                  </a>
                </div>
                <br></br>
              </div>
              <div>
                <h3>Learn More About My Website:</h3>
                <p>
                  Information relating to how my website works, how to navigate
                  it, its impacts, questions and citations
                </p>
                <Button variant="primary" onClick={info}>
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export default Judge;
