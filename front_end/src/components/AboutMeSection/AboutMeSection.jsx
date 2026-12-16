// Image
import christianPhoto from '../../assets/christianPeraza_photo.png';
// Components
import BluePillButton from '../BluePillButton/BluePillButton';
import ArrowButton from '../ArrowButton/ArrowButton';
// Styles
import './AboutMeSection.css';
// Utils
import { downloadCV } from '../../utils/downloadCV';

const AboutMeSection = () => {
  return (
    <section className='aboutMe-section' id='aboutMe'>
      <section className='aboutMe-infoSection'>
        <img
          className='aboutMe-img'
          src={christianPhoto}
          alt='Profile photo of Christian Peraza smiling, wearing a white shirt and dark green tie, with a blurred nature background.'
          width={120}
        />
        <div className='aboutMe-infoSection-container'>
          <div className='aboutMe-infoSection-titlesContainer'>
            <div>
              <h3>Full-stack JavaScript Software Developer</h3>
            </div>
          </div>
          <p className='aboutMe-infoSection-text'>
            Currently, I am a student at BYU-Pathway Worldwide pursuing a
            Bachelor Degree in Software Development. I am passionate about
            technology and design, which is why I want to become a web
            developer. <br /> <br /> My goal is to design and develop web
            applications that provide exceptional user experiences and
            facilitate or support specific tasks.
          </p>
          <div className='aboutMe-infoSection-buttons'>
            <BluePillButton
              text={
                <>
                  <span>Download my </span>Resume
                </>
              }
              title='Download my Resume'
              clickFunction={downloadCV}
            />
            <a
              className='linkedin-link'
              href='https://www.linkedin.com/in/chrisperaza'
              target='_blank'
              rel='noopener noreferrer'
            >
              <ArrowButton
                text={
                  <>
                    Professional <span>network & </span>experience
                  </>
                }
                title='Check out my LinkedIn'
              />
            </a>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AboutMeSection;
