import type { ReactNode } from "react";

type AsyncStateProps = {
  loading: boolean;
  error?: string | null;
  isEmpty?: boolean;
  emptyText?: string;
  children: ReactNode;
};

export default function AsyncState({
  loading,
  error,
  isEmpty,
  emptyText = "Nothing here yet.",
  children,
}: AsyncStateProps) {
  if (loading) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">Something went wrong: {error}</p>;
  if (isEmpty) return <p>{emptyText}</p>;
  return <>{children}</>;
}
