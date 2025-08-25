import logo from '../assets/images/logo.png'

export default function Destination(props) {
    // const location = props.location;

    const location = props;
    console.log("ddd",location);

    return (
        <div className="travel-card">
            <div className="travel-card-image">
                <img
                    src={location.image ? location.image.src : logo}
                    alt={location.image ? location.image.alt:"Shit"}
                />

            </div>

            <div className="travel-card-inside-section">
                {location.location && <span>{location.location}</span>}
                <a
                    href={location.googleMapsUrl}
                    className="map"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View on Google Maps
                </a>
                <h2>{location.title}</h2>
                <span className="date">
                    {location.startDate} - {location.endDate}
                </span>
                <p>{location.description}</p>
            </div>
        </div>
    );
}
