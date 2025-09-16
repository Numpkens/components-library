import React from "react";

// This component displays a toast with a message and color.
// It should accept 'message' and 'color' as props.

export default function Toast({ message, color }) {
  // return a div with styles and text
  //
  return (
// Use inline styles for easier maintence of the code.
  <div style = {{backgroundColor: color, padding: '4px 8px', borderRadius: '12px', color: 'white' }}>
    {text}
  </div>
)

}
