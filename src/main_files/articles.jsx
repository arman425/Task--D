import React from "react";
import Card from "./Card";

const articles = [
    { title: "React", 
        description: "React is a JavaScript library designed for building dynamic and interactive UI", 
        Link: "https://react.dev/learn", 
        image: "https://tse1.explicit.bing.net/th/id/OIP.K-4RqDC6zFrpAG31ayDDOgHaHa?r=0&cb=thfvnext&pid=ImgDet&w=139&h=139&c=7&dpr=1.3&o=7&rm=3", 
        author: "Jordan Walke", rating: 5 },
    { title: "NodeJs", 
        description: "NodeJs is a back-end JavaScript runtime environment that allows developers to execute JavaScript on the server side.", 
        Link: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs",
        image: "https://tse1.mm.bing.net/th/id/OIP.ODJmMLjqm_2USNW5R90oiAHaHa?r=0&cb=thfvnext&pid=ImgDet&w=159&h=159&c=7&dpr=1.3&o=7&rm=3", 
        author: "Ryan Dahl", rating: 5 },
    { title: "React Hooks", 
        description: "React Hooks let you use different React features from your components.", 
        Link:"https://react.dev/reference/react/hooks",
        image: "https://tse1.explicit.bing.net/th/id/OIP.pD_a4MRxL5KqQi-DC_R0IQHaHa?r=0&cb=thfvnext&pid=ImgDet&w=139&h=139&c=7&dpr=1.3&o=7&rm=3", 
        author: "React Team", rating: 5 }
];

function Articles() {
    return (
        <section style={{ textAlign: "center" }} >
            <h2>Featured Articles</h2>
            <div style={{ display: "flex", justifyContent: "center" }}>
                {articles.map((article) => (
                    <Card
                        title={article.title}
                        description={article.description}
                        Link={article.Link}
                        image={article.image}
                        author={article.author}
                        rating = {article.rating}
                    />
                ))}
            </div>
            <button style={{cursor: "pointer"}}>See all articles</button>
        </section>
    );
}

export default Articles;