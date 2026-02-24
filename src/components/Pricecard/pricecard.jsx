import "./pricecard.css";

export default function PriceCard({ property }) {
  const nights = 5;
  const cleaning = 85;
  const service = 62;
  const total = property.price * nights + cleaning + service;

  return (
    <div className="price-card">
      <div className="price-card-header">
        <span className="amount">${property.price}</span>
        <span className="per">/ night</span>
      </div>
      <div className="price-card-rating">
        ★ {property.rating} · {property.reviews} reviews
      </div>

      <div className="date-inputs">
        <div className="date-box">
          <label>CHECK-IN</label>
          <span>Add date</span>
        </div>
        <div className="date-box">
          <label>CHECKOUT</label>
          <span>Add date</span>
        </div>
        <div className="guests-box">
          <label>GUESTS</label>
          <span>1 guest</span>
        </div>
      </div>

      <button className="reserve-btn">Reserve</button>
      <p className="no-charge">You won't be charged yet</p>

      <div className="price-breakdown">
        <div className="row">
          <span>${property.price} × {nights} nights</span>
          <span>${property.price * nights}</span>
        </div>
        <div className="row">
          <span>Cleaning fee</span><span>${cleaning}</span>
        </div>
        <div className="row">
          <span>Service fee</span><span>${service}</span>
        </div>
        <hr />
        <div className="row total">
          <span>Total before taxes</span>
          <span>${total}</span>
        </div>
      </div>
    </div>
  );
}