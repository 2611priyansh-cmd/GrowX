export function scrollToSelector(selector: string): void {
  const target = document.querySelector(selector)
  if (target) {
    target.scrollIntoView({ behavior: "smooth" })
  }
}
