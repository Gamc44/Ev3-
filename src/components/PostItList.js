import React from 'react';
import PostIt from './PostIt';

const PostItList = ({ posts, onDeletePost }) => {
  if (posts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '30px 0', color: '#FFFFCC', fontFamily: 'Arial, sans-serif' }}>
        <p>No hay notas aún</p>
      </div>
    );
  }

  return (
    <div className="post-it-grid">
      {posts.map((post) => (
        <PostIt key={post.id} post={post} onDelete={() => onDeletePost(post.id)} />
      ))}
    </div>
  );
};

export default PostItList;