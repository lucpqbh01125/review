/**
 * Generates a smooth horizontal cubic Bezier SVG path between two points.
 * Matches the organic, sleek curves of the reference architecture diagram.
 */
export const createHorizontalBezier = (x1, y1, x2, y2, tension = 0.52) => {
  const dx = Math.abs(x2 - x1)
  const offset = dx * tension
  const cx1 = x1 + (x2 >= x1 ? offset : -offset)
  const cx2 = x2 - (x2 >= x1 ? offset : -offset)
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`
}

/**
 * Generates a smooth orthogonal-feeling rounded curve with custom control points.
 */
export const createCurvedPath = (points = []) => {
  if (points.length < 2) {
    return ''
  }
  const [first, ...rest] = points
  let d = `M ${first.x} ${first.y}`
  rest.forEach((pt) => {
    if (pt.c1 && pt.c2) {
      d += ` C ${pt.c1.x} ${pt.c1.y}, ${pt.c2.x} ${pt.c2.y}, ${pt.x} ${pt.y}`
    } else if (pt.q) {
      d += ` Q ${pt.q.x} ${pt.q.y}, ${pt.x} ${pt.y}`
    } else {
      d += ` L ${pt.x} ${pt.y}`
    }
  })
  return d
}
