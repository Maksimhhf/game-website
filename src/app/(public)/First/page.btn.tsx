import React, { forwardRef, ButtonHTMLAttributes } from 'react';

interface BtnFirstProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

const Btn_first = forwardRef<HTMLButtonElement, BtnFirstProps>((props, ref) => {
  return (
    <button className='btn_first' ref={ref} {...props}>
      <p>Download</p>
    </button>
  );
});

export default Btn_first;