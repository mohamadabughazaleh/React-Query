import { Badge } from "react-bootstrap";

const statusVariant: Record<string, string> = {
  published: "success",
  draft: "secondary",
  block: "danger",
};

const StatusBadge = ({ status, className = "" }: { status: string; className?: string }) => (
  <Badge bg={statusVariant[status] ?? "info"} className={`text-uppercase ${className}`}>
    {status}
  </Badge>
);

export default StatusBadge;
