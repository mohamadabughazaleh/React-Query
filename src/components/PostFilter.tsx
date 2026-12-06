import React from "react";
import Form from "react-bootstrap/esm/Form";

interface PostFilterProps {
  status: string;
  setStatus: (status: string) => void;
}

const PostFilter: React.FC<PostFilterProps> = ({ status, setStatus }) => {
  return (
    <>
      <h5>Filter By Status</h5>
      <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="all">all</option>
        <option value="published">Publish</option>
        <option value="draft">Draft</option>
        <option value="block">Blocked</option>
      </Form.Select>
    </>
  );
};

export default PostFilter;