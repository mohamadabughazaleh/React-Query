import { useNavigate, useSearchParams } from "react-router-dom";
import { Alert, Badge, Button, Card, Spinner } from "react-bootstrap";
import useGetPost from "../hooks/useGetPost";
import StatusBadge from "../components/StatusBadge";

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

const Info = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id") ?? "";
  const type = searchParams.get("type") ?? "";
  const key = searchParams.get("key") ?? "";
  const { data: post, isLoading, error } = useGetPost(id, type, key);

  if (isLoading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center py-5 text-muted">
        <Spinner animation="border" variant="primary" className="mb-3" />
        <span>Loading post...</span>
      </div>
    );
  }

  if (error || !post) {
    return (
      <Alert variant="danger" className="mt-4 shadow-sm">
        <Alert.Heading>Post not found</Alert.Heading>
        <p className="mb-3">The post you are looking for does not exist or could not be loaded.</p>
        <Button variant="outline-danger" size="sm" onClick={() => navigate(-1)}>
          ← Go back
        </Button>
      </Alert>
    );
  }

  return (
    <div className="mx-auto mt-4" style={{ maxWidth: 760 }}>
      <Button variant="link" className="px-0 mb-3 text-decoration-none" onClick={() => navigate(-1)}>
        ← Back to posts
      </Button>

      <Card className="border-0 shadow-sm overflow-hidden">
        <div style={{ height: 6, background: "linear-gradient(90deg, #0d6efd, #6f42c1)" }} />
        <Card.Body className="p-4 p-md-5">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <StatusBadge status={post.status} className="px-3 py-2" />
            {post.topRate && (
              <Badge bg="warning" text="dark" className="px-3 py-2">
                ★ Top Rated
              </Badge>
            )}
            <span className="ms-auto text-muted small">#{post.id}</span>
          </div>

          <Card.Title as="h2" className="fw-bold mb-4">
            {post.title}
          </Card.Title>

          <Card.Text className="fs-5 lh-lg text-body-secondary" style={{ whiteSpace: "pre-line" }}>
            {post.body || "No content for this post."}
          </Card.Text>
        </Card.Body>

        <Card.Footer className="bg-light border-0 px-4 px-md-5 py-3 d-flex flex-wrap gap-4 small text-muted">
          <span>
            <strong>Created:</strong> {formatDate(post.createdAt)}
          </span>
          <span>
            <strong>Updated:</strong> {formatDate(post.updatedAt)}
          </span>
        </Card.Footer>
      </Card>
    </div>
  );
};

export default Info;
