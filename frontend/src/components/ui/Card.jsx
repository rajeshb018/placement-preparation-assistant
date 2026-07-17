export default function Card({ children, className = "", as: Tag = "div", ...props }) {
  return (
    <Tag className={`panel p-5 ${className}`} {...props}>
      {children}
    </Tag>
  );
}
