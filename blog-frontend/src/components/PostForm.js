import { useState } from "react";
import API from "../services/api";

function PostForm({ fetchPosts }) {

    const [formData, setFormData] = useState({
        title:"",
        content:""
    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await API.post(

                "/posts",

                formData,

                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            );

            setFormData({
                title:"",
                content:""
            });

            fetchPosts();

        } catch (err) {

            console.log(
                err.response?.data || err.message
            );
        }
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >

            <input
                type="text"
                name="title"
                placeholder="Enter title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
                name="content"
                placeholder="Write your post..."
                value={formData.content}
                onChange={handleChange}
                rows="5"
                className="w-full p-3 rounded bg-gray-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
                type="submit"
                className="bg-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
            >
                Create Post
            </button>

        </form>
    );
}

export default PostForm;