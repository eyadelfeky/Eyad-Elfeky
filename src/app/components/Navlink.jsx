import Link from "next/link"

const Navlink = ({href, title}) => {
  return (
    <Link href={href} className="block py-2 pl-3 pr-4 text-gray-500 hover:text-gray-100">
        {title}
    </Link>
  )
}

export default Navlink