import React from 'react'

interface ChangeProps {
    text: string;
    lineColor?: string;
    className?: string;
}

const Change = React.forwardRef<HTMLDivElement, ChangeProps>(
  ({  text, lineColor = "red", className}, ref) => {
    return (
      <div className={className} ref={ref}>
        {text.split("|").map((part, i, arr) => (
          <React.Fragment key={i}>
            {part.trim()}
            {i < arr.length - 1 && <span style={{ color: lineColor }}> | </span>}
          </React.Fragment>
        ))}
      </div>
    );
  }
);

export default Change
