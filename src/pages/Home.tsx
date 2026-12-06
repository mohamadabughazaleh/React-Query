import {  Row, Col } from "react-bootstrap";
import { useState } from "react";
import PostList from "../components/PostList";
import PostFilter from "../components/PostFilter";
import SearchQuery from "../components/SearchQuery";

const Home = () => {
  const [status, setStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <>
      <Row className="mb-4 align-items-end g-3">
        <Col xs={12} md={8}>
          <SearchQuery query={searchQuery} setQuery={setSearchQuery} />
        </Col>
        <Col xs={12} md={4}>
          <PostFilter status={status} setStatus={setStatus} />
        </Col>
      </Row>
      <Row>
        <Col xs={12}>
          <PostList status={status} query={searchQuery} />
        </Col>
      </Row>
    </>
  );
};

export default Home;
