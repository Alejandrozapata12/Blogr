import '../css/Complement.css';
import { Link } from 'react-router-dom';

function Complement() {
  return (
    <div>
        <h1 className='title-complement'>A modern publishing platform</h1>
        <p className='par-complement'>Grow your audience and build your online brand</p>

        <div className="btn-container-comp">
            <Link className='btn-start' to="/signup">Start for free</Link>
            <Link className='btn-learn-more' to="/#features">Learn more</Link>
        </div>
    </div>
  )
}

export default Complement;
