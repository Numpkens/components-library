import React from "react";
import './Badge.css'

// This component displays a small badge with text and a background color.
// It should accept 'text' and 'color' as props.
// The component should render a <div> with the text inside.
// The background color of the div should be set by the 'color' prop.
export default function Badge({ text, color }) {
  const badgeClassName = 'badge badge-${type}'

  // return a div with styles and text
return (
// Use inline styles for easier maintence of the code.
  <div className = {badgeClassName}>
    {text}
  </div>
  )
}

