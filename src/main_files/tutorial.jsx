import React from "react";
import Card from "./Card";

const tutorials = [
    { title: "React Tutorial", 
      description: "Best starting point because it is from the Mosh.", 
      image: "https://i.ytimg.com/vi/SqcY0GlETPk/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBvF7R7tYEZqgAYn6fM5A_QgI1e-A", 
      Link: "https://youtu.be/SqcY0GlETPk", 
      author: "Programming with Mosh", rating: 5 },
    { title: "FreeCodeCamp React Tutorial for Beginners", 
      description: "12 hours, project-based", 
      image: "https://img.youtube.com/vi/DLX62G4lc44/maxresdefault.jpg", 
      Link:"https://www.youtube.com/watch?v=bMknfKXIFA8", 
      author: "FreeCodeCamp", rating: 5 },
    { title: "React Js Tutorials", 
      description: "Interactive coding in the browser.", 
      image: "https://i.ytimg.com/vi/-mJFZp84TIY/hqdefault.jpg?sqp=-oaymwEcCNACELwBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLCozGgvj6TRsUi50SmoSE7jJ6wjqA", 
      Link: "https://youtu.be/-mJFZp84TIY?si=A0hyktDSyejGJbIi", 
      author: "CodeWithHarry", rating: 4.9 }
];

function Tutorials() {
  return (
    <section style={{ textAlign: "center" }}>
      <h2>Featured Tutorials</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        {tutorials.map((tutorial, index) => (
          <Card
            key={index}
            title={tutorial.title}
            description={tutorial.description}
            image={tutorial.image}
            Link={tutorial.Link}
            author={tutorial.author}
            rating={tutorial.rating}
          />
        ))}
      </div>
      <button style={{cursor: "pointer"}}>See all tutorials</button>
    </section>
  );
}

export default Tutorials;