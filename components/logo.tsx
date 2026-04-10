export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="48" height="48" rx="12" fill="#134e4a" />
      <path 
        d="M24 12C20.13 12 17 15.13 17 19C17 21.38 18.19 23.47 20 24.74V28C20 28.55 20.45 29 21 29H27C27.55 29 28 28.55 28 28V24.74C29.81 23.47 31 21.38 31 19C31 15.13 27.87 12 24 12Z" 
        fill="#f59e0b"
      />
      <rect x="20" y="31" width="8" height="2" rx="1" fill="#99f6e4" />
      <rect x="21" y="35" width="6" height="2" rx="1" fill="#99f6e4" />
    </svg>
  )
}

export function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="32" height="32" rx="8" fill="#134e4a" />
      <path 
        d="M16 8C13.24 8 11 10.24 11 13C11 14.59 11.79 15.99 13 16.83V19C13 19.37 13.3 19.67 13.67 19.67H18.33C18.7 19.67 19 19.37 19 19V16.83C20.21 15.99 21 14.59 21 13C21 10.24 18.76 8 16 8Z" 
        fill="#f59e0b"
      />
      <rect x="13" y="21" width="6" height="1.5" rx="0.75" fill="#5eead4" />
      <rect x="14" y="24" width="4" height="1.5" rx="0.75" fill="#5eead4" />
    </svg>
  )
}
