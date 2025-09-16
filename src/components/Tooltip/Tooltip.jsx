import React from "react";

// This component displays a tooltip with text and color.
// It should accept 'text' and 'color' as props.

export default function Tooltip({ text, color }) {
  // return a div with styles and text
  return (
  // Use inline styles for easier maintence of the code.
    <div style = {{backgroundColor: color, padding: '4px 8px', borderRadius: '12px', color: 'white' }}>
      {text}
    </div>
  )
}
