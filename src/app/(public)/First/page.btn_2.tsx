import React, { forwardRef, ButtonHTMLAttributes } from 'react';

interface BtnFirstProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

const Btn_second = forwardRef<HTMLButtonElement, BtnFirstProps>((props, ref) => {
  return (
    <button className='btn_second' ref={ref} {...props}>
      <p>Read More</p>
    </button>
  );
});

export default Btn_second;