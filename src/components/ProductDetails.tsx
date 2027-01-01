import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ProductType } from "../types"
import RelatedProducts from "./RelatedProducts"
import ButtonComponent from "./ButtonComponent"
import ReviewsSection from "./ReviewsSection"

interface PropsType {
  product: ProductType
}

function ProductDetails({ product }: PropsType) {
  const [activeTab, setActiveTab] = useState<number>(0)
  const [reviewCount, setReviewCount] = useState(product.reviews?.length ?? 0)

  useEffect(() => {
    setReviewCount(product.reviews?.length ?? 0)
  }, [product])

  const switchTab = (n: number) => setActiveTab(n)

  return (
    <>
      <div className="mx-auto w-full max-w-[1440px] px-8 pb-20 pt-16 md:px-28">
        <div className="mb-6 flex gap-2 text-gray-400 md:text-lg">
          <h5>
            <Link to="/" className="hover:text-gray-700">
              Home
            </Link>
          </h5>
          <h5>/</h5>
          <h5>{product?.category}</h5>
        </div>
        <div className="flex flex-col gap-16 md:flex-row">
          <div className="w-full md:w-1/2">
            <div className="mb-5 flex aspect-square w-full items-start justify-center overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.title}
                className="ease w-[60%] object-contain brightness-[98%] transition-transform duration-300 hover:scale-[1.2]"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2 md:p-2">
            <h1 className="mb-6 text-3xl text-gray-700 md:text-4xl">
              {product?.title}
            </h1>
            <p className="mb-5 font-normal text-gray-500">
              {product.description.slice(0, 40)}
            </p>
            <h2 className="mb-6 text-xl font-bold text-gray-900 md:text-2xl">
              ${product.price.toFixed(2)}
            </h2>
            <hr className="mb-4 mt-8 bg-gray-400" />
            <div className="flex gap-5">
              <input
                type="number"
                min={1}
                max={10}
                defaultValue={1}
                className="h-12 w-16 pl-6 focus:outline-none"
              />
              <ButtonComponent
                text="add to cart"
                textClass="text-sm font-bold text-white"
                colorClass="bg-brand-blue hover:bg-brand-dark-blue"
                size="h-12 w-full md:w-fit"
                action={() => alert("Added to cart")}
              />
            </div>
            <hr className="my-8 bg-gray-400" />
          </div>
        </div>
        <div>
          <hr className="mt-16" />
          <div className="flex gap-4">
            <h6
              className={`cursor-pointer border-t-[3px] pt-2 font-semibold text-gray-500  ${
                activeTab === 0 ? "border-t-gray-700" : "border-t-transparent"
              }`}
              onClick={() => switchTab(0)}
            >
              Description
            </h6>
            <h6
              className={`cursor-pointer border-t-[3px] pt-2 font-semibold text-gray-500  ${
                activeTab === 1 ? "border-t-gray-700" : "border-t-transparent"
              }`}
              onClick={() => switchTab(1)}
            >
              Reviews ({reviewCount})
            </h6>
          </div>
          <div className="mt-8">
            <div className={`${activeTab === 0 ? "block" : "hidden"}`}>
              <h4 className="mb-4 text-xl font-bold text-gray-800">
                Product description
              </h4>
              <p className="font-normal text-gray-600">{product.description}</p>
            </div>
            <div className={`${activeTab === 1 ? "block" : "hidden"}`}>
              <ReviewsSection
                product={product}
                onReviewAdded={() => setReviewCount((count) => count + 1)}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-8 pb-20 pt-8 md:px-28">
          <RelatedProducts />
        </div>
      </div>
    </>
  )
}

export default ProductDetails
