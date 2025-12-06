/* eslint-disable react/prop-types */
function OlxCard(props) {
  const { title, price, image, location, featured } = props;

  return (
    <div className="card">
      <div className="card-image">
        <img src={image} alt={title} />
        {featured && <span className="featured-badge">FEATURED</span>}
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <p className="price">RS {price}</p>
        <p className="location">{location}</p>
      </div>
    </div>
  );
}

export default OlxCard;