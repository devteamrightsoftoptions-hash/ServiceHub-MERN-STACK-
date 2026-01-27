import React, { useState } from "react";

export default function JobFeed() {
  const [location, setLocation] = useState("");
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([]);

  const handlePost = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      user: "Customer",
      time: new Date().toLocaleString(),
      status: "Open",
      text: postText,
      category: "Plumber",
      location: location,
      replies: [],
    };

    setPosts([newPost, ...posts]);
    setPostText("");
    setLocation("");
  };

  const handleReply = (id) => {
    const name = prompt("Enter your name");

    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, replies: [...post.replies, name] }
        : post
    );

    setPosts(updatedPosts);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-xl mx-auto bg-white p-4 rounded-xl shadow">

        {/* POST FORM */}
        <form onSubmit={handlePost} className="space-y-3">
          <textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="Describe the work you need"
            className="w-full p-3 rounded border"
          />

          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="flex-1 p-3 rounded border w-full"
          />

          <button className="w-full py-3 bg-blue-600 text-white rounded-lg text-lg">
            Post Job
          </button>
        </form>
      </div>

      {/* FEED */}
      <div className="space-y-4 max-w-xl mx-auto mt-6">
        {posts.length === 0 && (
          <div className="text-center text-gray-500 mt-6">
            No job posts yet. Be the first to post!
          </div>
        )}

        {posts.map((post) => (
          <div key={post.id} className="bg-white p-4 rounded-xl shadow">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold">{post.user}</div>
                <div className="text-xs text-gray-500">{post.time}</div>
              </div>

              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                {post.status}
              </span>
            </div>

            <div className="mt-3 text-gray-800">{post.text}</div>

            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
                {post.category}
              </span>
              <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded">
                📍 {post.location}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-gray-500">
                {post.replies.length} worker responses
              </div>

              <button
                onClick={() => handleReply(post.id)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                I'm Interested
              </button>
            </div>

            {/* WORKER REPLIES */}
            {post.replies.length > 0 && (
              <div className="mt-3 border-t pt-2">
                <div className="text-sm font-semibold mb-1">Responses:</div>

                <div className="space-y-1">
                  {post.replies.map((r, i) => (
                    <div
                      key={i}
                      className="text-sm bg-gray-100 p-2 rounded"
                    >
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
