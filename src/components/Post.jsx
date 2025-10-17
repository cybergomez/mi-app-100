import React from "react";

function Post({ title, author, date, children }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>
        Escrito por {author} en la fecha {date}
      </p>
      <div>{children}</div>
    </div>
  );
}

export default Post;
