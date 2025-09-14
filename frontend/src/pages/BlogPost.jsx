import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const BlogPost = () => {
  // 1. useParams hook gets the 'slug' from the URL (e.g., "understanding-cosmetic-dentistry")
  const { slug } = useParams();

  // 2. State to hold the single post's data
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. useEffect to fetch the specific post based on the slug
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const API_URL = `http://localhost:5000/api/blog/${slug}`;
        const response = await axios.get(API_URL);
        setPost(response.data);
      } catch (err) {
        setError('Blog post not found.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]); // This effect re-runs if the slug changes

  // 4. Handle loading and error states
  if (loading) {
    return <div className="text-center py-20">Loading post...</div>;
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  // 5. Display the blog post content
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Post Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{post.title}</h1>

        {/* Post Meta Data (Date) */}
        <p className="text-gray-500 mb-8">
          Published on {new Date(post.createdAt).toLocaleDateString()}
        </p>

        {/* Post Image */}
        <img src={post.imageUrl} alt={post.title} className="w-full h-auto max-h-96 object-cover rounded-lg shadow-lg mb-8" />

        {/* Post Body Content */}
        {/* We use 'prose' classes from Tailwind for nice typography */}
        <div className="prose lg:prose-xl max-w-none mb-12">
          {post.body}
        </div>

        {/* Back to Blog Link */}
        <Link to="/blog" className="text-blue-600 hover:text-blue-800 font-semibold">
          ← Back to All Posts
        </Link>
      </div>
    </div>
  );
};

export default BlogPost;