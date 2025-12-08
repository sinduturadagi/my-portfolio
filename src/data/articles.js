import React from "react";

function article_1() {
	return {
		title: "Building Responsive React.js Applications",
		description:
			"Learn how to create responsive and scalable web applications using React.js. This article covers component architecture, reusable UI systems, and best practices for modern frontend development.",
		link: "/article/1",
		keywords: [
			"React.js",
			"Frontend Development",
			"Responsive UI",
			"Component Architecture",
			"Sindhu Turadagi",
		],
		style: `
      .article-content {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .randImage {
        align-self: center;
        outline: 2px solid #00aaff;
      }
    `,
		body: (
			<React.Fragment>
				<div className="article-content">
					<div className="paragraph">
						In this article, I share techniques for building highly
						responsive React.js applications. Topics include
						reusable components, performance optimization, and
						structuring your project for scalability.
					</div>
					<img
						src="https://picsum.photos/400/250?random=1"
						alt="react-app"
						className="randImage"
					/>
				</div>
			</React.Fragment>
		),
	};
}

function article_2() {
	return {
		title: "Creating Mobile Apps with React Native",
		description:
			"Explore how to build cross-platform mobile applications using React Native. Learn about UI design, navigation, and integrating APIs for real-world mobile apps.",
		link: "/article/2",
		keywords: [
			"React Native",
			"Mobile App Development",
			"UI/UX",
			"Node.js",
			"Sindhu Turadagi",
		],
		style: `
      .article-content {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .randImage {
        align-self: center;
        outline: 2px solid #ff6600;
      }
    `,
		body: (
			<React.Fragment>
				<div className="article-content">
					<div className="paragraph">
						This article covers creating efficient, reusable, and
						responsive mobile applications using React Native. I
						discuss handling state, integrating APIs, and
						implementing intuitive navigation for mobile users.
					</div>
					<img
						src="https://picsum.photos/400/250?random=2"
						alt="react-native-app"
						className="randImage"
					/>
				</div>
			</React.Fragment>
		),
	};
}

const myArticles = [article_1, article_2];

export default myArticles;
