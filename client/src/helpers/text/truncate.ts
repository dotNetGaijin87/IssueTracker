/** Shortens `value` to `maxLength` characters, marking the cut with an ellipsis. */
function truncate(value: string, maxLength: number): string {
  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
}

export default truncate;
