import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faUser, faBook, faTrophy, faGraduationCap, faGem, faCode } from '@fortawesome/free-solid-svg-icons';
import '../styles/Home.css';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState('free');

  return (
    <div className="home">
      <div className="instructor-section">
        <Link to="/signup" className="instructor-link">
          Become an Instructor
          <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>

      <section className="empower-section">
        <div className="empower-content">
          <div className="typing-container">
            <div className="typing-text">
              Empowering Minds Through <span className="highlight">Education</span>
            </div>
          </div>
          <p>Join our community of learners and educators. Access high-quality courses, interactive learning materials, and expert guidance to achieve your educational goals.</p>
          <div className="empower-buttons">
            <button className="learn-more-btn" onClick={() => {/* Add modal logic */}}>Learn More</button>
            <Link to="/signup" className="book-demo-btn">Book Demo</Link>
          </div>
        </div>
      </section>

      <div className="feature-image-container">
        <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc" alt="Student learning online" className="feature-image" />
      </div>

      <div className="code-section-container">
        <div className="unlock-section">
          <h2>Unlock your <span className="highlight">coding potential</span></h2>
          <p>Explore our comprehensive collection of programming courses, from beginner to advanced levels. Master the latest technologies and build your career in tech.</p>
          <div className="unlock-buttons">
            <Link to="/signup" className="try-btn">
              Try it Yourself
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
            <button className="learn-btn" onClick={() => {/* Add modal logic */}}>Learn More</button>
          </div>
        </div>
        <div className="code-preview">
          <div className="code-header">
            <span className="file-name">App.jsx</span>
            <div className="actions">
              <span className="circle red"></span>
              <span className="circle yellow"></span>
              <span className="circle green"></span>
            </div>
          </div>
          <div className="code-content">
            <pre className="code-block">
              <code>
                {`import React, { useState } from 'react';

const CodeDemo = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="demo-component">
      <h1>Welcome to React</h1>
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? 'Active' : 'Inactive'}
      </button>
    </div>
  );
};`}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="course-cards-section">
        <div className="course-cards-grid">
          <div className="course-card">
            <div className="course-card-content">
              <h3>Learn HTML</h3>
              <p>This course covers the basic concepts of HTML including creating and structuring web pages, adding text, links, images, and more.</p>
              <div className="course-info">
                <div className="course-level">
                  <FontAwesomeIcon icon={faUser} />
                  Beginner
                </div>
                <div className="course-lessons">
                  <FontAwesomeIcon icon={faBook} />
                  6 Lesson
                </div>
              </div>
            </div>
          </div>

          <div className="course-card">
            <div className="course-card-content">
              <h3>Learn CSS</h3>
              <p>This course explores advanced topics in HTML5 and CSS3, including animations, transitions, and layout techniques</p>
              <div className="course-info">
                <div className="course-level">
                  <FontAwesomeIcon icon={faUser} />
                  Beginner
                </div>
                <div className="course-lessons">
                  <FontAwesomeIcon icon={faBook} />
                  6 Lesson
                </div>
              </div>
            </div>
          </div>

          <div className="course-card">
            <div className="course-card-content">
              <h3>Responsive Web design</h3>
              <p>This course teaches responsive web design techniques, allowing web pages to adapt to different devices and screen sizes</p>
              <div className="course-info">
                <div className="course-level">
                  <FontAwesomeIcon icon={faUser} />
                  Beginner
                </div>
                <div className="course-lessons">
                  <FontAwesomeIcon icon={faBook} />
                  6 Lesson
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-stats-container">
        <div className="features-list">
          <div className="feature-item">
            <div className="feature-icon blue">
              <FontAwesomeIcon icon={faTrophy} />
            </div>
            <div className="feature-content">
              <h3>Leadership</h3>
              <p>Fully committed to the success company</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon pink">
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>
            <div className="feature-content">
              <h3>Responsibility</h3>
              <p>Students will always be our top priority</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon green">
              <FontAwesomeIcon icon={faGem} />
            </div>
            <div className="feature-content">
              <h3>Flexibility</h3>
              <p>The ability to switch is an important skills</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon yellow">
              <FontAwesomeIcon icon={faCode} />
            </div>
            <div className="feature-content">
              <h3>Solve the problem</h3>
              <p>Code your way to a solution</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 