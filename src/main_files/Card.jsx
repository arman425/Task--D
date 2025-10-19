import React from "react";

function Card ({ title, description, Link, image, author, rating})
{
    return (
        <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", width: "250px"}}>
            <a href={Link} target="blank" rel="noreferrer"><img src={image} alt={title} style={{  width: "100%"}} /></a>
            <h3>{title}</h3>
            <p>{description}</p>
            <p>{rating} | {author} </p>
        </div>
    );
}
export default Card;