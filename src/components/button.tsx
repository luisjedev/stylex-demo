import * as stylex from "@stylexjs/stylex"
import type { ReactNode } from "react"

type Props = {
  children: ReactNode
}

export default function Button({ children }: Props) {

  const styles = stylex.create({
    buttonColor: {
      color: "red",
      backgroundColor: "orange"
    }
  })

  return (
    <button {...stylex.props(styles.buttonColor)}>
      {children}
    </button>
  )
}
