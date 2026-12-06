import { Table, Form, Button, Card, Spinner, Alert } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useGetPosts, { fetchPosts } from "../hooks/useGetPosts";
import useSearch from "../hooks/useSearch";
import StatusBadge from "./StatusBadge";

interface PostRow {
  id: number | string;
  title: string;
  status: string;
  topRate: boolean;
}

const PostList = ({ status, query }: { status: string; query: string }) => {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();
  const { data: posts, isLoading, error, isStale, refetch } = useGetPosts(status, page);
  const { data: searchResults, isLoading: isSearchLoading, error: searchError } = useSearch(query);

  useEffect(() => {
    const nextPage = page + 1;
    queryClient.prefetchQuery({
      queryKey: ["posts", status, nextPage],
      queryFn: () => fetchPosts(status, nextPage),
    });
  }, [queryClient, page]);

  if (isLoading || isSearchLoading) {
    return (
      <div className="d-flex flex-column align-items-center py-5 text-muted">
        <Spinner animation="border" variant="primary" className="mb-3" />
        <span>Loading posts...</span>
      </div>
    );
  }

  if (error || searchError) {
    return (
      <Alert variant="danger" className="shadow-sm">
        {searchError ? "Error loading search results" : "Error loading posts"}
      </Alert>
    );
  }

  const isSearching = Boolean(searchResults && searchResults.length > 0);
  const rows: PostRow[] = isSearching
    ? (searchResults as PostRow[]).filter((post) =>
        post.title.toLowerCase().startsWith(query.toLowerCase())
      )
    : posts ?? [];

  const linkFor = (post: PostRow) =>
    isSearching
      ? `/info?id=${post.id}&type=search&key=${query}`
      : `/info?id=${post.id}&type=paginate&key=${page}`;

  return (
    <Card className="border-0 shadow-sm overflow-hidden">
      <div style={{ height: 4, background: "linear-gradient(90deg, #0d6efd, #6f42c1)" }} />

      {isStale && (
        <Alert variant="warning" className="m-3 mb-0 py-2 d-flex align-items-center justify-content-between">
          <span className="small">Data is stale, refetching...</span>
          <Button size="sm" variant="outline-dark" onClick={() => refetch()}>
            ↻ Refetch
          </Button>
        </Alert>
      )}

      <Table hover responsive className="mb-0 align-middle">
        <thead className="table-light">
          <tr className="text-uppercase small text-muted">
            <th className="ps-4" style={{ width: "6%" }}>#</th>
            <th>Title</th>
            <th style={{ width: "14%" }}>Status</th>
            <th className="text-center" style={{ width: "12%" }}>Top Rate</th>
            <th className="text-end pe-4" style={{ width: "12%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center text-muted py-5">
                No posts found
              </td>
            </tr>
          ) : (
            rows.map((post, index) => (
              <tr key={post.id}>
                <td className="ps-4 text-muted">{index + 1}</td>
                <td>
                  <Link to={linkFor(post)} className="fw-semibold text-decoration-none">
                    {post.title}
                  </Link>
                </td>
                <td>
                  <StatusBadge status={post.status} className="px-2 py-1" />
                </td>
                <td className="text-center">
                  <Form.Check type="switch" checked={post.topRate} readOnly className="d-inline-block" />
                </td>
                <td className="text-end pe-4">
                  <Button variant="outline-danger" size="sm">
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {!isSearching && (
        <Card.Footer className="bg-light border-0 d-flex align-items-center justify-content-between px-4 py-3">
          <Button
            variant="outline-primary"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          >
            ← Previous
          </Button>
          <span className="small text-muted">
            Page <strong className="text-body">{page}</strong>
          </span>
          <Button variant="outline-primary" size="sm" onClick={() => setPage((prev) => prev + 1)}>
            Next →
          </Button>
        </Card.Footer>
      )}
    </Card>
  );
};

export default PostList;
