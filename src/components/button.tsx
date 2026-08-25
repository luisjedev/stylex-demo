import * as stylex from "@stylexjs/stylex"
import type { ReactNode } from "react"

type Props = {
  children: ReactNode
}

export default function Button({ children }: Props) {

  const styles = stylex.create({
    buttonColor: {
      color: "black",
      backgroundColor: {
        default: "orange",
        ":hover": "blue"
      },
      padding: 20,
      fontSize: 18,
      fontStyle: "italic",
      fontWeight: "bold",
      "cursor": "pointer"
    }
  })

  return (
    <button {...stylex.props(styles.buttonColor)}>
      {children}
    </button>
  )
}
