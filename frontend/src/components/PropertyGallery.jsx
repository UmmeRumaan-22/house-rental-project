function PropertyGallery({ property }) {
  return (
    <div className="gallery">
      <img
        src={`http://localhost:3001/uploads/${property.image}`}
        alt=""
      />
    </div>
  );
}

export default PropertyGallery;