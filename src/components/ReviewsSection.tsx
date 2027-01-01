import { FormEvent, useEffect, useState } from "react"
import { StarIcon } from "@heroicons/react/24/solid"
import { ProductType } from "../types"
import StarRating from "./StarRating"

interface PropsType {
  product: ProductType
  onReviewAdded?: () => void
}

type Review = ProductType["reviews"][number]

const ReviewsSection = ({ product, onReviewAdded }: PropsType) => {
  const [reviews, setReviews] = useState<Review[]>(product.reviews ?? [])
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [comment, setComment] = useState("")
  const [ratingError, setRatingError] = useState(false)

  useEffect(() => {
    setReviews(product.reviews ?? [])
  }, [product])

  const submitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (rating === 0) {
      setRatingError(true)
      return
    }

    setReviews((currentReviews) => [
      ...currentReviews,
      {
        reviewerName: name.trim(),
        reviewerEmail: email.trim(),
        date: new Date().toISOString(),
        comment: comment.trim(),
        rating,
      },
    ])
    setName("")
    setEmail("")
    setComment("")
    setRating(0)
    setHoveredRating(0)
    setRatingError(false)
    onReviewAdded?.()
  }

  const formatDate = (date: string) => {
    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return date
    }

    return parsedDate.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <>
      {reviews.length === 0 ? (
        <h5 className="mb-5 font-normal text-gray-600">
          There are no reviews yet.
        </h5>
      ) : (
        <div className="mb-8">
          {reviews.map((review, index) => (
            <article
              key={`${review.reviewerEmail}-${review.date}-${index}`}
              className="mb-5 border-b border-gray-200 pb-5"
            >
              <div className="mb-2 flex items-center gap-3">
                <StarRating rate={Math.floor(review.rating)} />
                <span className="text-sm text-gray-400">
                  {formatDate(review.date)}
                </span>
              </div>
              <p className="mb-2 font-normal text-gray-700">
                {review.comment}
              </p>
              <h6 className="text-sm font-bold text-gray-800">
                {review.reviewerName}
              </h6>
            </article>
          ))}
        </div>
      )}
      <div className="w-full rounded-sm border border-gray-200 p-6">
        <h3 className="mb-1 text-lg font-normal text-gray-800">
          {reviews.length === 0
            ? `Be the first to review "${product.title}"`
            : `Add a review for "${product.title}"`}
        </h3>
        <p className="mb-5 text-sm text-gray-600">
          Your email address will not be published. Required fields are marked *
        </p>
        <form onSubmit={submitReview}>
          <div className="mb-4 flex items-center gap-3">
            <h6 className="text-lg text-gray-800">Your rating *</h6>
            <div
              className="flex"
              onMouseLeave={() => setHoveredRating(0)}
              aria-label="Choose a rating"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className="p-0.5"
                  aria-label={`${star} star${star === 1 ? "" : "s"}`}
                  onMouseEnter={() => setHoveredRating(star)}
                  onClick={() => {
                    setRating(star)
                    setRatingError(false)
                  }}
                >
                  <StarIcon
                    className={`h-[20px] w-[20px] ${
                      star <= (hoveredRating || rating)
                        ? "text-yellow-500/75"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          {ratingError && (
            <p className="mb-4 text-sm text-red-600">
              Please select a rating.
            </p>
          )}
          <div className="mb-4">
            <h6 className="mb-1 text-lg text-gray-800">Your review *</h6>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              className="w-full resize-none rounded-sm border border-gray-200 bg-white p-4 focus:outline-none"
            />
          </div>
          <div className="mb-4 flex flex-col gap-5 md:flex-row">
            <div className="w-full md:w-1/2">
              <h6 className="mb-1 text-lg text-gray-800">Name *</h6>
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-10 w-full rounded-sm border border-gray-200 bg-white px-4 focus:outline-none"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h6 className="mb-1 text-lg text-gray-800">Email *</h6>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-10 w-full rounded-sm border border-gray-200 bg-white px-4 focus:outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="ease h-10 bg-brand-blue px-6 text-sm font-bold uppercase text-white transition-colors duration-300 hover:bg-brand-dark-blue"
          >
            post
          </button>
        </form>
      </div>
    </>
  )
}

export default ReviewsSection
