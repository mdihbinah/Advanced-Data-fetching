import React from 'react';

// const getPosts = async() =>{
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts')
//     return res.json()
// }

// const getPosts = async() =>{
//     try{
//         const res = await fetch('https://jsonplaceholder.typicode.com/posts')
//         return res.json()
//     }
//     catch(err){
//         throw new Error('Failed to fetch posts.')
//     }
// }

const getPosts = async() =>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    if(!res.ok){
        throw new Error('Failed to fetch posts.')
    }
    return res.json()
}

const PostPage = async() => {
    // const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    // const posts = await res.json()

    const posts = await getPosts()
    return (
        <div>
            Post are ...{posts.length}
            {
                posts.map((post, index) => <h1 key={index}> {post.title}</h1>)
            }
        </div>
    );
};

export default PostPage;