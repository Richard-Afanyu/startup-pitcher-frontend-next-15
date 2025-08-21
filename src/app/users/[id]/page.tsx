import React from "react";

const SingleUserPage = ({ params }: { params: { id: string } }) => {
  return <div>user {params.id}</div>;
};

export default SingleUserPage;
