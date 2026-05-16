// Shared icon helper using Lucide via the global window object
const Icon = ({ name, size = 16, stroke = 1.75, className = "", style = {} }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = "";
      const i = document.createElement("i");
      i.setAttribute("data-lucide", name);
      i.style.width = size + "px";
      i.style.height = size + "px";
      ref.current.appendChild(i);
      window.lucide.createIcons({
        attrs: { width: size, height: size, "stroke-width": stroke }
      });
    }
  }, [name, size, stroke]);
  return <span ref={ref} className={"ef-icon " + className} style={{ display: "inline-flex", lineHeight: 0, ...style }} />;
};

window.Icon = Icon;
