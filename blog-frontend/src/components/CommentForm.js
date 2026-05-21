import { useState } from "react";

import API from "../services/api";

function CommentForm({ postId, fetchPosts }) {

    const [content, setContent] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await API.post(
                "/comments",
                {
                    content,
                    post: postId
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setContent("");

            fetchPosts();

        } catch (err) {

            console.log(
                "COMMENT ERROR:",
                err.response?.data || err.message
            );

        }
    };

    return (

        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Write comment"
                value={content}
                onChange={(e) =>
                    setContent(e.target.value)
                }
            />

            <button type="submit">
                Add Comment
            </button>

        </form>
    );
}

export default CommentForm;