export default function SectionHeading({ id, children, action = null }) {
  return (
    <div className="section-heading">
      <h2 id={id} className="row-title">{children}</h2>
      {action}
    </div>
  );
}
