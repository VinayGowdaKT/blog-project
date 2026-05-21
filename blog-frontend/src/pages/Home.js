import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import PostForm from "../components/PostForm";
import CommentForm from "../components/CommentForm";

function Home() {
    const [posts, setPosts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [openComments, setOpenComments] = useState({});

    // Simple client-side auth check to show/hide dynamic elements if needed
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
    try {
        const res = await API.get("/posts");
        setPosts(res.data.posts);
        // Automatically hide the form layout once data refreshes successfully
        setShowForm(false); 
    } catch (err) {
        console.log("Error fetching feed data:", err);
    }
};

    const toggleComments = (postId) => {
        setOpenComments({
            ...openComments,
            [postId]: !openComments[postId]
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-indigo-500 selection:text-white">
            
            {/* BRAND HEADER & NAVBAR */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-6 py-4 transition-all">
                <div className="max-w-5xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Insight<span className="font-light text-slate-400">Hub</span>
                    </h1>

                    <div className="flex items-center gap-3">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium text-slate-600 hidden sm:inline">
                                    Welcome, <strong className="text-slate-900">{user.username}</strong>
                                </span>
                                <button 
                                    onClick={() => { localStorage.clear(); window.location.reload(); }}
                                    className="text-sm font-medium text-slate-500 hover:text-red-600 transition"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm hover:shadow transition-all"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* MAIN CONTENT AREA */}
            <main className="max-w-3xl mx-auto px-4 py-10">
                
                {/* WELCOME / CONTROLS BANNER */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Community Feed</h2>
                        <p className="text-sm text-slate-500 mt-1">Discover latest stories and join the conversation.</p>
                    </div>
                    
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all duration-200 ${
                            showForm
                                ? "bg-slate-200 text-slate-700 hover:bg-slate-300"
                                : "bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-100"
                        }`}
                    >
                        {showForm ? (
                            <span>Cancel</span>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                <span>Write a Post</span>
                            </>
                        )}
                    </button>
                </div>

                {/* EXPANDABLE POST FORM */}
                {showForm && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8 transition-all animate-in fade-in slide-in-from-top-4 duration-200">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Draft Your Story</h3>
                        <PostForm fetchPosts={() => { fetchPosts(); setShowForm(false); }} />
                    </div>
                )}

                {/* POSTS STREAM */}
                <div className="space-y-6">
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <article
                                key={post._id}
                                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
                            >
                                {/* Meta Header */}
                                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 mb-3 bg-indigo-50/60 px-3 py-1 rounded-full w-max">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                    </svg>
                                    {post.author?.username || "Anonymous"}
                                </div>

                                {/* Body */}
                                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2 hover:text-indigo-600 transition cursor-pointer">
                                    {post.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed font-normal mb-6 break-words whitespace-pre-line">
                                    {post.content}
                                </p>

                                <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    {/* Interaction Action Toggles */}
                                    <button
                                        onClick={() => toggleComments(post._id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                                            openComments[post._id]
                                                ? "bg-amber-50 text-amber-700"
                                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                        }`}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.087-.06.19-.09.295-.09a10.29 10.29 0 0 0 2.26.225Z" />
                                        </svg>
                                        <span>
                                            {openComments[post._id] ? "Hide Thread" : `View Comments (${post.comments?.length || 0})`}
                                        </span>
                                    </button>
                                </div>

                                {/* THREAD COMMENTS DRAWER */}
                                {openComments[post._id] && (
                                    <div className="mt-6 pt-6 border-t border-slate-100 space-y-4 bg-slate-50/50 -mx-6 -mb-6 p-6 rounded-b-2xl">
                                        
                                        {/* Inline Contextual Add-Comment Input Form */}
                                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-2">
                                            <CommentForm postId={post._id} fetchPosts={fetchPosts} />
                                        </div>

                                        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                            {post.comments?.length > 0 ? (
                                                post.comments.map((comment) => (
                                                    <div
                                                        key={comment._id}
                                                        className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs"
                                                    >
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span className="text-xs font-bold text-slate-800">
                                                                {comment.author?.username || "Guest"}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-slate-600 leading-normal">
                                                            {comment.content}
                                                        </p>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="text-xs text-center text-slate-400 py-4 font-medium italic">
                                                    No comments written yet. Be the first to start the conversation!
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </article>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-3xl">
                            <p className="text-slate-400 font-medium">Your feed is completely empty right now.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Home;