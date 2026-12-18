import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "clamp(5rem, 14vw, 12rem)" }}>
      <p className="label">
        <span className="mark" />
        404
      </p>
      <h1 style={{ fontSize: "clamp(3rem, 9vw, 8rem)", margin: "1.5rem 0 2.5rem", letterSpacing: "-0.04em" }}>
        This wall is <em>empty.</em>
      </h1>
      <Link href="/works" className="btn">
        See the works <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
