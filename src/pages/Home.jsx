import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };
  const navigate = useNavigate();
  const info = () => {
    navigate("/info");
  };
  const jobsToApply = () => {
    navigate("/jobs-to-apply");
  };
  const createJobs = () => {
    navigate("/create-jobs");
  };
  const buttonActions = {
    jobsToApply: jobsToApply,
    createJobs: createJobs,
  };
  return (
    <div className="main-content">
      {/* Hero Section */}
      <motion.section
        className="hero-section text-white text-center py-5"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <Container>
          <h1 className="display-4 mb-4">CREEKSIDE JOBS</h1>
          <p className="lead mb-4">The Next Step For Your Future</p>
          <Button variant="light" size="lg" onClick={info}>
            Learn More➔
          </Button>
        </Container>
      </motion.section>

      {/* Apply and Post Box */}
      <section className="apply-post-box py-5">
        <Container>
          <Row className="justify-content-center">
            {[
              {
                title: "APPLY TO JOBS",
                desc: "Apply For Your Next Job",
                img: "../images/apply.png",
                button: "jobsToApply",
              },
              {
                title: "CREATE JOBS",
                desc: "Create Your Next Idea",
                img: "../images/create.png",
                button: "createJobs",
              },
            ].map((box, index) => (
              <Col md={5} key={index} className="mb-4">
                <motion.div
                  className="apply-post-box"
                  style={{
                    backgroundImage: `url(${box.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "300px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="box-overlay">
                    <h4 className="text-white">{box.title}</h4>
                    <p className="text-white mb-3">{box.desc}</p>
                    <button
                      className="btn btn-outline-light"
                      onClick={() => buttonActions[box.button]()}
                    >
                      Learn More
                    </button>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="features-section py-4">
        <Container>
          <motion.h2
            className="text-center mb-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ fontWeight: "bold" }}
          >
            WHY CHOOSE CREEKSIDE JOBS?
          </motion.h2>
          <Row>
            {[
              {
                title: "EASY",
                desc: "Just make an account, find a job postings and click apply. It's that simple. ",
              },
              {
                title: "DIRECT",
                desc: "Directly sends your application straight to the employers with no buffer.",
              },
              {
                title: "GROWTH",
                desc: "Allows students to easily find a job and grow in there career and endeavours.",
              },
              {
                title: "COMMUNITY",
                desc: "Allows students to find jobs in the community to make the community better.",
              },
            ].map((feature, index) => (
              <Col md={3} key={index} className="mb-4">
                <motion.div
                  className="feature-card text-center p-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.2 }}
                >
                  <h5 style={{ color: "#D40000" }}>{feature.title}</h5>
                  <p>{feature.desc}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section bg-light py-5">
        <Container>
          <motion.h2
            className="text-center mb-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ fontWeight: "bold" }}
          >
            HOW IT WORKS
          </motion.h2>
          <Row>
            {[
              {
                step: "1. Make An Account",
                desc: "Sign up and sign in to Creekside Jobs.",
              },
              {
                step: "2. Browse Jobs",
                desc: "Go to 'Apply For Jobs' and browse through our many options.",
              },
              {
                step: "3. Apply",
                desc: "Click on apply and click submit. Your application has sent.",
              },
              {
                step: "4. See Results",
                desc: "Go to 'My Application' and see your application results. ",
              },
            ].map((step, index) => (
              <Col md={3} key={index} className="mb-4 text-center">
                <motion.div
                  className="step-card p-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.2 }}
                >
                  <h5 style={{ color: "#D40000" }}>{step.step}</h5>
                  <p>{step.desc}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Success Stories Section */}
      <section className="success-stories-section bg-light py-5">
        <Container>
          <motion.h2
            className="text-center mb-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ fontWeight: "bold" }}
          >
            Success Stories
          </motion.h2>
          <Row>
            {[
              {
                name: "Kimi Antonelli",
                role: "High School Student",
                quote:
                  "This website gave me my first ever job. Every school in the world should use it for applying to jobs and such.",
                img: "../images/kimi.png",
              },
              {
                name: "Oscar Piastri",
                role: "High School Student",
                quote:
                  "This website is like peak efficiency mixed with functionality. Thanks to it I could finally find a job that I enjoy very much.",
                img: "../images/oscar.png",
              },
              {
                name: "Sergio Perez",
                role: "Creekside Employer",
                quote:
                  "This website allowed me to get lots of students for my job, it helped them out and the local community too.",
                img: "../images/sergio.png",
              },
            ].map((story, index) => (
              <Col md={4} key={index} className="mb-4">
                <motion.div
                  className="story-card text-center p-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                  transition={{ delay: index * 0.2 }}
                >
                  <img
                    src={story.img}
                    alt={story.name}
                    className="story-img mb-3"
                  />
                  <h6>{story.name}</h6>
                  <p className="text-muted">{story.role}</p>
                  <p>"{story.quote}"</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Impact Section */}
      <motion.section
        className="impact-section text-white text-center py-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <Container>
          <h2 className="mb-5">Our Impact</h2>
          <Row>
            <Col md={4}>
              <h4>5000+</h4>
              <p>Students Placed</p>
            </Col>
            <Col md={4}>
              <h4>200+</h4>
              <p>Partner Businesses</p>
            </Col>
            <Col md={4}>
              <h4>100%</h4>
              <p>Satisfaction Rate</p>
            </Col>
          </Row>
        </Container>
      </motion.section>
    </div>
  );
};

export default Home;
