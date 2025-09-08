"use client";

import React, { useEffect, useRef } from "react";

// call jsonplaceholder.typicode.com API and display the results
export default function DemoApiPage() {
	const a = useRef(0); // keep value between renders
	const [post, setPost] = React.useState<any>(null);

	console.log("Render DemoApiPage", a.current);

	useEffect(() => {
		// chỉ chạy 1 lần sau khi component mount (render lần đầu)
		setTimeout(() => {
			fetch("https://jsonplaceholder.typicode.com/posts/1")
				.then((response) => response.json())
				.then((data) => setPost(data))
				.finally(() => a.current++);
		}, 2000);
	}, []);

	useEffect(() => {
		// chạy mỗi khi post thay đổi [dependency array]
	}, [post]);

	useEffect(() => {
		// chạy mỗi khi component re-render
	});

	console.log("a", a.current);

	return (
		<div className="max-w-6xl mx-auto px-4 py-16">
			<h1 className="text-4xl font-bold text-gray-900 mb-6">Demo API Page</h1>
			{post ? (
				<div className="bg-white p-6 rounded-lg shadow-md">
					<h2 className="text-2xl font-semibold text-gray-900 mb-3">{post.title}</h2>
					<p className="text-gray-600">{post.body}</p>
				</div>
			) : (
				<p>Loading...</p>
			)}
		</div>
	);
}
