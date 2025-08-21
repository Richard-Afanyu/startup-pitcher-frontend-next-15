import React from "react";

const SingleStartupPage = ({ params }: { params: { id: string } }) => {
  return <div>single startup page {params.id}</div>;
};

export default SingleStartupPage;
