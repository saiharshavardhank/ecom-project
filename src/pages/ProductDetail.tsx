// import { useParams, useNavigate } from "react-router-dom";
// import { products } from "@/lib/products";
// import { Button } from "@/components/ui/button";
// import { ShoppingCart, Star, ArrowLeft, Check } from "lucide-react";
// import { addToCart } from "@/lib/cart";
// import { toast } from "sonner";
// import { User } from "firebase/auth";
// import ProductCard from "@/components/ProductCard";

// interface ProductDetailProps {
//   user: User | null;
// }

// const ProductDetail = ({ user }: ProductDetailProps) => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const product = products.find((p) => p.id === id);

//   if (!product) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <div className="text-center space-y-4">
//           <h1 className="text-2xl font-bold">Product not found</h1>
//           <Button onClick={() => navigate("/products")}>Back to Products</Button>
//         </div>
//       </div>
//     );
//   }

//   const relatedProducts = products
//     .filter((p) => p.category === product.category && p.id !== product.id)
//     .slice(0, 4);

//   const handleAddToCart = () => {
//     if (!user) {
//       toast.error("Please sign in to add items to cart");
//       navigate("/auth");
//       return;
//     }

//     addToCart(product);
//     toast.success(`${product.name} added to cart`);
//     window.dispatchEvent(new Event("cart-updated"));
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <Button
//           onClick={() => navigate(-1)}
//           variant="ghost"
//           className="mb-8"
//         >
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back
//         </Button>

//         <div className="grid lg:grid-cols-2 gap-12 mb-20">
//           <div className="animate-fade-in">
//             <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>

//           <div className="space-y-6 animate-fade-in-up">
//             <div>
//               <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
//                 {product.category}
//               </span>
//               <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
//             </div>

//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-1">
//                 {Array.from({ length: 5 }).map((_, i) => (
//                   <Star
//                     key={i}
//                     className={`h-5 w-5 ${
//                       i < Math.floor(product.rating)
//                         ? "fill-accent text-accent"
//                         : "text-muted"
//                     }`}
//                   />
//                 ))}
//               </div>
//               <span className="text-lg font-semibold">{product.rating}</span>
//               <span className="text-muted-foreground">({product.reviews} reviews)</span>
//             </div>

//             <div className="text-4xl font-bold">${product.price}</div>

//             <p className="text-lg text-muted-foreground leading-relaxed">
//               {product.description}
//             </p>

//             <div className="space-y-3 pt-4">
//               <h3 className="font-semibold text-lg">Key Features</h3>
//               <ul className="space-y-2">
//                 {product.features.map((feature, index) => (
//                   <li key={index} className="flex items-center space-x-2">
//                     <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
//                       <Check className="h-3 w-3 text-secondary-foreground" />
//                     </div>
//                     <span>{feature}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="flex space-x-4 pt-6">
//               <Button
//                 onClick={handleAddToCart}
//                 size="lg"
//                 className="flex-1"
//               >
//                 <ShoppingCart className="h-5 w-5 mr-2" />
//                 Add to Cart
//               </Button>
//               <Button size="lg" variant="outline" onClick={() => navigate("/products")}>
//                 Continue Shopping
//               </Button>
//             </div>
//           </div>
//         </div>

//         {relatedProducts.length > 0 && (
//           <div className="space-y-8">
//             <div className="text-center space-y-2">
//               <h2 className="text-3xl font-bold">Related Products</h2>
//               <p className="text-muted-foreground">You might also like these</p>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {relatedProducts.map((relatedProduct) => (
//                 <ProductCard key={relatedProduct.id} product={relatedProduct} user={user} />
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;



// v2  here





import { useParams, useNavigate } from "react-router-dom";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, ArrowLeft, Check } from "lucide-react";
import { addToCart } from "@/lib/cart";
import { toast } from "sonner";
import { User } from "firebase/auth";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

interface ProductDetailProps {
  user: User | null;
}

const ProductDetail = ({ user }: ProductDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Button onClick={() => navigate("/products")}>Back to Products</Button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!user) {
      toast.error("Please sign in to add items to cart");
      navigate("/auth");
      return;
    }

    addToCart(product);
    toast.success(`${product.name} added to cart`);
    window.dispatchEvent(new Event("cart-updated"));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          className="mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="animate-fade-in">
            <div 
              className="aspect-square rounded-2xl overflow-hidden bg-muted cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={{
                  transform: isHovering 
                    ? `scale(2) translate(${(50 - mousePosition.x) / 2}%, ${(50 - mousePosition.y) / 2}%)` 
                    : 'scale(1)',
                  transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
                }}
              />
            </div>
          </div>

          <div className="space-y-6 animate-fade-in-up">
            <div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            <div className="text-4xl font-bold">${product.price}</div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-3 pt-4">
              <h3 className="font-semibold text-lg">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center">
                      <Check className="h-3 w-3 text-secondary-foreground" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex space-x-4 pt-6">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/products")}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Related Products</h2>
              <p className="text-muted-foreground">You might also like these</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} user={user} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
