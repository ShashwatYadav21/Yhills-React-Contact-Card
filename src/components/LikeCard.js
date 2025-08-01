import React, { useState } from 'react';

function LikeCard({ title }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>Status: {liked ? "Liked ❤️" : "Not Liked ❌"}</p>
      <button onClick={toggleLike}>
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: '2px solid #444',
    borderRadius: '10px',
    padding: '20px',
    margin: '10px',
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    width: '250px'
  }
};

export default LikeCard;
