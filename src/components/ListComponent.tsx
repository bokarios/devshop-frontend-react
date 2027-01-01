import { Link } from "react-router-dom"

interface PropsType {
  title: string
  items: ItemType[]
}

interface ItemType {
  slug: string
  name: string
  productsCount?: number
}

const ListComponent = ({ title, items }: PropsType) => {
  return (
    <>
      <h4 className="mb-6 text-xl font-normal text-black">{title}</h4>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <Link
            to={`/${item.slug}`}
            className="flex items-center justify-between"
            key={item.slug}
          >
            <h6 className="text-sm font-normal text-black">{item.name}</h6>
            <h6 className="text-sm font-normal text-black">
              ({item.productsCount})
            </h6>
          </Link>
        ))}
      </div>
    </>
  )
}

export default ListComponent
