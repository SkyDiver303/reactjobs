import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button} from "react-bootstrap";

const Home = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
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
          <p className="lead mb-4">TEMP</p>
          <Button variant="light" size="lg" href="">
            TEMP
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
                desc: "TEMP.",
                img: "../images/apply.png",
              },
              {
                title: "CREATE JOBS",
                desc: "TEMP",
                img: "../images/create.png",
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
                    <a href={box.link} className="learn-more-link">
                      Learn More
                    </a>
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
          >
            WHY CHOOSE CREEKSIDE JOBS?
          </motion.h2>
          <Row>
            {[
              {
                title: "temp",
                desc: "temp",
              },
              {
                title: "temp",
                desc: "temp",
              },
              {
                title: "temp",
                desc: "temp",
              },
              {
                title: "temp",
                desc: "temp",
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
                  <h5>{feature.title}</h5>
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
          >
            HOW IT WORKS
          </motion.h2>
          <Row>
            {[
              {
                step: "1. TEMP",
                desc: "TEMP",
              },
              {
                step: "2. TEMP",
                desc: "TEMP",
              },
              {
                step: "3. TEMP",
                desc: "TEMP",
              },
              {
                step: "4. TEMP",
                desc: "TEMP",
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
                  <h6>{step.step}</h6>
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
          >
            Success Stories
          </motion.h2>
          <Row>
            {[
              {
                name: "Kimi Antonelli",
                role: "High School Student",
                quote: "TEMP",
                img: "../images/kimi.png"
              },
              {
                name: "Oscar Piastri",
                role: "High School Student",
                quote: "TEMP",
                img: "../images/oscar.png"
              },
              {
                name: "Sergio Perez",
                role: "Employer",
                quote: "TEMP",
                img: "../images/sergio.png"
              }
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
                  <img src={story.img} alt={story.name} className="story-img mb-3" />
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
              <h4>99%</h4>
              <p>Satisfaction Rate</p>
            </Col>
          </Row>
        </Container>
      </motion.section>

            {/* Footer Section */}
            <footer className="footer-section bg-dark text-white py-4">
        <Container>
          <Row>
            <Col md={6}>
              <h5 className="mb-3">TEMP</h5>
              <ul className="list-unstyled">
                {[
                  { title: "TEMP", link: "TEMP" },
                  { title: "TEMP", link: "TEMP" },
                  { title: "TEMP", link: "TEMP" },
                  { title: "TEMP", link: "TEMP" },
                  { title: "TEMP", link: "TEMP" },
                  { title: "TEMP", link: "TEMP" }
                ].map((job, index) => (
                  <li key={index} className="mb-2">
                    <a href={job.link} className="text-white text-decoration-none">{job.title}</a>
                  </li>
                ))}
              </ul>
            </Col>
            <Col md={6} className="text-md-end">
              <h5 className="mb-3">CONTACT US</h5>
              <p>
                <a href="mailto:thomas.xu28@icloud.com" className="text-white text-decoration-none">
                  Email: thomas.xu28@icloud.com
                </a>
              </p>
              <p className="mt-3">&copy; {new Date().getFullYear()} Creekside Jobs. All rights reserved.</p>
            </Col>
          </Row>
        </Container>
      </footer>

    </div>

    
  );
};

export default Home;
