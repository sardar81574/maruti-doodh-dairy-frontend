
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ShoppingCart,
  Plus,
  Minus,
  ArrowLeft,
  Check,
  Star,
  Send
} from "lucide-react";

import API from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  // Review states
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  const customerToken = localStorage.getItem("customerToken");

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/products/${id}`);
        const productData = response.data.product || response.data;

        setProduct(productData);
      } catch (err) {
        setError(
          err.response?.data?.message || "Product could not be found."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      const response = await API.get(`/reviews/${id}`);

      setReviews(response.data.reviews || []);
      setAverageRating(response.data.averageRating || 0);
      setTotalReviews(response.data.totalReviews || 0);
    } catch (err) {
      console.error("Reviews fetch error:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [id]);

  const stock = Number(product?.stock || 0);

  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, stock));
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleAddToCart = () => {
    if (!product || !product.isAvailable || stock < 1) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  // Submit review
  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    setReviewError("");
    setReviewSuccess("");

    if (!customerToken) {
      setReviewError("Please login to submit a review.");
      return;
    }

    if (comment.trim().length < 3) {
      setReviewError("Review must contain at least 3 characters.");
      return;
    }

    try {
      setReviewLoading(true);

      const response = await API.post(
        `/reviews/${id}`,
        {
          rating,
          comment: comment.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${customerToken}`
          }
        }
      );

      setReviewSuccess(response.data.message || "Review submitted successfully!");
      setComment("");
      setRating(5);

      await fetchReviews();
    } catch (err) {
      setReviewError(
        err.response?.data?.message || "Could not submit your review."
      );
    } finally {
      setReviewLoading(false);
    }
  };

  const available = product?.isAvailable && stock > 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-green-950 font-bold">
        Loading product...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-2xl font-bold text-green-950">
          {error || "Product not found"}
        </h2>

        <Link
          to="/products"
          className="bg-green-950 text-white px-6 py-3 rounded-full"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f5] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-green-950 font-semibold mb-8 hover:text-yellow-700"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 bg-white rounded-3xl p-5 sm:p-8 shadow-sm">

          <div className="bg-[#f5f1e5] rounded-2xl overflow-hidden">
            <img
              src={
                product.image ||
                "https://placehold.co/600x450?text=Maruti+Dairy"
              }
              alt={product.name}
              className="w-full h-80 sm:h-[450px] object-cover"
            />
          </div>

          <div className="flex flex-col justify-center py-3">

            <span className="bg-green-100 text-green-950 text-xs font-bold px-4 py-2 rounded-full w-fit">
              {product.category}
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-green-950 mt-5">
              {product.name}
            </h1>

            {/* Rating Summary */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={19}
                    fill={star <= Math.round(averageRating) ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <span className="font-bold text-green-950">
                {averageRating.toFixed(1)}
              </span>

              <span className="text-sm text-gray-500">
                ({totalReviews} reviews)
              </span>
            </div>

            <p className="text-gray-500 leading-7 mt-5">
              {product.description ||
                "Fresh and quality dairy product from Maruti Doodh Dairy."}
            </p>

            <div className="mt-7">
              <p className="text-3xl font-extrabold text-yellow-700">
                ₹{product.price}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                Per {product.unit}
              </p>
            </div>

            <div className="mt-6">
              {available ? (
                <p className="text-green-700 font-semibold">
                  In Stock: {stock} {product.unit}
                </p>
              ) : (
                <p className="text-red-600 font-semibold">
                  Currently Unavailable
                </p>
              )}
            </div>

            {available && (
              <>
                <div className="flex items-center gap-5 mt-7">
                  <span className="font-bold text-green-950">
                    Quantity
                  </span>

                  <div className="flex items-center border border-gray-200 rounded-full">
                    <button
                      onClick={decreaseQuantity}
                      disabled={quantity <= 1}
                      className="p-3 disabled:opacity-30"
                    >
                      <Minus size={17} />
                    </button>

                    <span className="w-10 text-center font-bold">
                      {quantity}
                    </span>

                    <button
                      onClick={increaseQuantity}
                      disabled={quantity >= stock}
                      className="p-3 disabled:opacity-30"
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="mt-8 w-full sm:w-fit flex items-center justify-center gap-3 bg-green-950 text-white px-8 py-4 rounded-full font-bold hover:bg-yellow-600 transition"
                >
                  {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                  {added ? "Added to Cart" : "Add to Cart"}
                </button>
              </>
            )}

          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-12 bg-white rounded-3xl p-5 sm:p-8 shadow-sm">

          <h2 className="text-2xl sm:text-3xl font-extrabold text-green-950">
            Customer Reviews
          </h2>

          <p className="text-gray-500 mt-2">
            See what customers think about this product.
          </p>

          {/* Average Rating */}
          <div className="flex items-center gap-4 mt-6 p-5 bg-[#faf9f5] rounded-2xl">
            <div>
              <p className="text-4xl font-extrabold text-green-950">
                {averageRating.toFixed(1)}
                <span className="text-lg text-gray-400">/5</span>
              </p>

              <div className="flex text-yellow-500 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={star <= Math.round(averageRating) ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-500 mt-1">
                {totalReviews} total reviews
              </p>
            </div>
          </div>

          {/* Review Form */}
          <div className="mt-9 border-b border-gray-100 pb-9">

            <h3 className="text-xl font-bold text-green-950">
              Write a Review
            </h3>

            {customerToken ? (
              <form onSubmit={handleReviewSubmit} className="mt-5">

                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Your Rating
                </label>

                <div className="flex gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-yellow-500 hover:scale-110 transition"
                    >
                      <Star
                        size={30}
                        fill={star <= rating ? "currentColor" : "none"}
                      />
                    </button>
                  ))}
                </div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Review
                </label>

                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this product..."
                  rows={4}
                  maxLength={1000}
                  className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:border-green-800 resize-none"
                  required
                  minLength={3}
                />

                <p className="text-xs text-gray-400 text-right mt-1">
                  {comment.length}/1000 characters
                </p>

                {reviewError && (
                  <p className="text-red-600 text-sm mt-3">
                    {reviewError}
                  </p>
                )}

                {reviewSuccess && (
                  <p className="text-green-700 text-sm mt-3">
                    {reviewSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={reviewLoading}
                  className="mt-5 flex items-center gap-2 bg-green-950 text-white px-7 py-3 rounded-full font-bold hover:bg-yellow-600 transition disabled:opacity-50"
                >
                  <Send size={17} />
                  {reviewLoading ? "Submitting..." : "Submit Review"}
                </button>

              </form>
            ) : (
              <div className="mt-5 bg-[#faf9f5] p-5 rounded-2xl">
                <p className="text-gray-600">
                  Please login to write a review.
                </p>

                <Link
                  to="/customer/login"
                  className="inline-block mt-4 bg-green-950 text-white px-6 py-3 rounded-full font-bold"
                >
                  Login Now
                </Link>
              </div>
            )}

          </div>

          {/* Review List */}
          <div className="mt-8">

            <h3 className="text-xl font-bold text-green-950 mb-6">
              All Reviews ({totalReviews})
            </h3>

            {reviews.length === 0 ? (
              <div className="text-center py-10 bg-[#faf9f5] rounded-2xl">
                <Star size={35} className="mx-auto text-yellow-500" />

                <p className="text-gray-600 font-semibold mt-3">
                  No reviews yet.
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  Be the first to review this product!
                </p>
              </div>
            ) : (
              <div className="space-y-5">

                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="border border-gray-100 rounded-2xl p-5"
                  >

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                      <div>
                        <p className="font-bold text-green-950">
                          Customer
                        </p>

                        <div className="flex text-yellow-500 mt-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={16}
                              fill={star <= review.rating ? "currentColor" : "none"}
                            />
                          ))}
                        </div>
                      </div>

                      <span className="text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString("en-IN")}
                      </span>

                    </div>

                    <p className="text-gray-600 leading-7 mt-4">
                      {review.comment}
                    </p>

                  </div>
                ))}

              </div>
            )}

          </div>
        </section>

      </div>
    </div>
  );
}

export default ProductDetails;
