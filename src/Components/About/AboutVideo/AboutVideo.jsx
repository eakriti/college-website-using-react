import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from '@fortawesome/free-solid-svg-icons';
import './AboutVideo.css';

function AboutVideo({ video, setVideo }) {


  return (
    <div className={`AboutVideo ${video ? '' : 'hide'}`}>

      {/* Close Button */}
      <div
        className="textWhite"
        style={{ cursor: 'pointer' }}
        onClick={() => setVideo(false)}
      >
        <FontAwesomeIcon icon={faX} />
      </div>

      {/* Video */}
      <video
        src="img/college-video.mp4"
        autoPlay
        controls
        loop
      />
    </div>
  );
}

export default AboutVideo;
