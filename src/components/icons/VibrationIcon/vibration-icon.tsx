import type { ComponentProps } from 'react'

export const VibrationIcon = (props: ComponentProps<'svg'>) => {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <g clipPath="url(#clip_vibration)">
        <path d="M19.5413 9.2H17.958L15.5663 14.775H14.7747V5.225H13.9747L10.7997 18.75H9.99967V1.25H9.19967L6.02467 14.775H5.22467V5.225H4.43301L2.04967 9.2H0.458008" stroke="currentColor" strokeMiterlimit="10" strokeWidth="0.75" />
      </g>
      <defs>
        <clipPath id="clip_vibration">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}
