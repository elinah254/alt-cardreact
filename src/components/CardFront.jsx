import './Card.css';

function CardFront() {
  return (
    <div className="card front">
      <div className="circle" />
      <div className="card-number">0000 0000 0000 0000</div>
      <div className="card-details">
        <span>JANE APPLESEED</span>
        <span>00/00</span>
      </div>
    </div>
  );
}

export default CardFront;
