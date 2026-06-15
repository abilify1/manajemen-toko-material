import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} fill="none" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M6 11.5C6 8.46243 8.46243 6 11.5 6H28.5C31.5376 6 34 8.46243 34 11.5V28.5C34 31.5376 31.5376 34 28.5 34H11.5C8.46243 34 6 31.5376 6 28.5V11.5Z"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinejoin="round"
            />
            <path
                d="M12 16.5L20 11.5L28 16.5V18.5H12V16.5Z"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinejoin="round"
            />
            <path
                d="M12 18.5H28V27.5H12V18.5Z"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinejoin="round"
            />
            <path
                d="M16 22H24"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
            />
            <path
                d="M16 25H24"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
            />
        </svg>
    );
}
