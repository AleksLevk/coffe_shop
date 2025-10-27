import "./Features.css";

export default function Features() {
  return (
    <div className="features-container">
      <div className="feature">
        <img src="images/feature_1.png" alt="" />
        <h3>Tasty</h3>
        <p>We have the most delicious coffee</p>
      </div>
      <div className="feature">
        <img src="images/feature_2.png" alt="" />
        <h3>Fast</h3>
        <p>Our cafe will serve you quickly</p>
      </div>
      <div className="feature">
        <img src="images/feature_3.png" alt="" />
        <h3>Available</h3>
        <p>Cafe will serve at the most pleasant prices</p>
      </div>
    </div>
  );
}
