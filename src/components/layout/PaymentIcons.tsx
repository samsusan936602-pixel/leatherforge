'use client';

export default function PaymentIcons() {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {/* Visa */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Visa">
        <rect width="48" height="32" rx="4" fill="#1A1F71"/>
        <path d="M20.5 22L22.5 10H25L23 22H20.5Z" fill="white"/>
        <path d="M32 10.5C31.5 10.3 30.7 10 29.7 10C27.2 10 25.5 11.3 25.5 13.2C25.5 14.6 26.8 15.4 27.8 15.8C28.8 16.3 29.2 16.6 29.2 17.1C29.2 17.8 28.3 18.1 27.6 18.1C26.6 18.1 26 17.9 25.2 17.6L24.9 17.4L24.6 19.3C25.1 19.5 26.2 19.8 27.4 19.8C30 19.8 31.7 18.5 31.7 16.5C31.7 15.4 31 14.5 29.5 13.8C28.6 13.3 28 13.1 28 12.6C28 12.1 28.5 11.7 29.5 11.7C30.3 11.7 30.9 11.8 31.4 12L31.7 12.1L32 10.5Z" fill="white"/>
        <path d="M36 10H34C33.5 10 33.1 10.2 32.9 10.7L29.5 22H32L32.6 20H35.5L35.8 22H38L36 10ZM33.2 18L34.5 13.5L35 18H33.2Z" fill="white"/>
        <path d="M17.8 10L15.3 18.8L15 17.3C14.5 15.6 13 13.7 11.3 12.8L13.6 22H16.1L20.3 10H17.8Z" fill="white"/>
        <path d="M13.8 10H10L10 10.2C12.9 10.9 14.8 12.6 15.5 14.7L14.7 10.7C14.6 10.2 14.2 10 13.8 10Z" fill="#F7B600"/>
      </svg>

      {/* Mastercard */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard">
        <rect width="48" height="32" rx="4" fill="#16171A"/>
        <circle cx="20" cy="16" r="9" fill="#EB001B"/>
        <circle cx="28" cy="16" r="9" fill="#F79E1B" fillOpacity="0.85"/>
      </svg>

      {/* Amex */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="American Express">
        <rect width="48" height="32" rx="4" fill="#1F72CD"/>
        <text x="24" y="20" textAnchor="middle" fill="white" fontSize="7" fontFamily="Arial" fontWeight="bold">AMEX</text>
      </svg>

      {/* Discover */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Discover">
        <rect width="48" height="32" rx="4" fill="#F8F8F8"/>
        <circle cx="34" cy="16" r="8" fill="#FF6000"/>
        <text x="20" y="20" textAnchor="middle" fill="#16171A" fontSize="5.5" fontFamily="Arial" fontWeight="bold">DISCOVER</text>
      </svg>

      {/* PayPal */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="PayPal">
        <rect width="48" height="32" rx="4" fill="#003087"/>
        <text x="24" y="20" textAnchor="middle" fill="white" fontSize="8" fontFamily="Arial" fontWeight="bold" fontStyle="italic">Pay</text>
        <text x="33" y="20" textAnchor="middle" fill="#009CDE" fontSize="8" fontFamily="Arial" fontWeight="bold" fontStyle="italic">Pal</text>
      </svg>

      {/* Apple Pay */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Apple Pay">
        <rect width="48" height="32" rx="4" fill="#16171A"/>
        <path d="M16 12.5C16.3 12.1 16.5 11.5 16.4 10.9C15.9 10.9 15.3 11.2 15 11.6C14.7 12 14.5 12.6 14.6 13.2C15.1 13.2 15.7 12.9 16 12.5Z" fill="white"/>
        <path d="M17.5 18.5C17.5 16.8 18.8 16 18.8 16C18.1 15 17 14.9 16.6 14.9C15.7 14.8 14.8 15.4 14.4 15.4C14 15.4 13.2 14.9 12.5 14.9C11.5 14.9 10.6 15.5 10.1 16.4C9.1 18.2 9.8 20.9 10.9 22.4C11.4 23.1 12 23.9 12.7 23.9C13.4 23.9 13.7 23.4 14.5 23.4C15.3 23.4 15.6 23.9 16.3 23.9C17 23.9 17.5 23.1 18 22.4C18.5 21.6 18.7 20.9 18.7 20.8C18.7 20.8 17.5 20.3 17.5 18.5Z" fill="white"/>
        <text x="31" y="21" textAnchor="middle" fill="white" fontSize="10" fontFamily="Arial" fontWeight="bold">Pay</text>
      </svg>

      {/* Google Pay */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Google Pay">
        <rect width="48" height="32" rx="4" fill="#F8F8F8"/>
        <text x="24" y="20" textAnchor="middle" fill="#5F6368" fontSize="9" fontFamily="Arial" fontWeight="bold">G Pay</text>
      </svg>

      {/* Shop Pay */}
      <svg className="h-6 w-auto" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Shop Pay">
        <rect width="48" height="32" rx="4" fill="#5A31F4"/>
        <text x="24" y="20" textAnchor="middle" fill="white" fontSize="7" fontFamily="Arial" fontWeight="bold">Shop Pay</text>
      </svg>
    </div>
  );
}
