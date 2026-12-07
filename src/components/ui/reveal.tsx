/**
 * Antes animaba cada bloque al entrar en pantalla. En el sistema actual solo se
 * mueve el producto del hero, así que esto es un envoltorio estático: el contenido
 * se ve siempre, también sin JavaScript. Se mantiene la API para no tocar las llamadas.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return <Tag className={className}>{children}</Tag>;
}
