import Link from 'next/link'

export default function SchoolLink({ href, children }) {
    return (
        <Link
            href={href}
            className="group/school inline-flex min-w-0 items-center align-baseline !text-slate-400 no-underline transition-colors duration-150 hover:!bg-transparent hover:!text-sky-700 focus-visible:!bg-transparent focus-visible:!text-sky-700"
        >
            {children}
        </Link>
    )
}
