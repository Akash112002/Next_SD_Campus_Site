"use client";
import React, { useEffect, useState } from 'react';
import useFetch from '@/hooks/use-fetch';
import { getAllPosts, getPostById } from "@/actions/home";

const Feed = () => {
    const { data: postData, fn: fnGetAllPosts } = useFetch(getAllPosts);
    const { data: selectedPost, fn: fnGetPostById } = useFetch(getPostById);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                await fnGetAllPosts({});
            } catch (err) {
                console.error('Error fetching posts:', err);
            }
        };
        fetchPosts();
    }, []);

    const handleImageClick = async (postId: string) => {
        try {
            await fnGetPostById({ postId });
        } catch (err) {
            console.error('Error fetching post details:', err);
        }
    };

    console.log("posts", postData);
    console.log("data", selectedPost);
    if (!postData) return <div className="text-center py-10">Loading...</div>;

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {postData?.map((item: any, index: number) => (
                    <div key={index} className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition-shadow">
                        <p className="text-sm text-gray-600 mt-1">{item?.createdAt}</p>
                        <h1 className="text-xl font-bold text-gray-800">{item?.title}</h1>
                        <img
                            src={item?.featuredImage}
                            loading="lazy"
                            className="w-full h--full object-cover rounded-md mb-4 cursor-pointer"
                            onClick={() => handleImageClick(item?.id)}
                            alt={item?.title}
                        />
                        <div className="mt-6 flex justify-center space-x-6 text-sm text-gray-700">
                            <span>👁️ {item?.viewsCount} views</span>
                            <span>❤️ {item?.likeCounts} likes</span>
                            <span>💬 {item?.comments?.count} comments</span>
                        </div>
                    </div>
                ))}
            </div>
            {selectedPost && (
                <div className="mt-10 p-6 bg-gray-100 rounded-lg border border-gray-300">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedPost.title}</h2>
                    <p className="text-sm text-gray-600 mb-4">{selectedPost.createdAt}</p>
                    <img src={selectedPost.featuredImage} className="w-full rounded-md mb-4" alt="Detailed view" />
                    <p className="text-gray-700">{selectedPost.description}</p>
                </div>
            )}
        </div>
    );
};

export default Feed;