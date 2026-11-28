import { Product } from "@/types/catalog";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import ProductCardHero from "./product-card-hero";
import CarouselButtons from "./carousel-buttons";

interface ProductsSaleCarouselProps {
  titleBlock?: string;
  products?: Product[];
}

const ProductsSaleCarousel: React.FC<ProductsSaleCarouselProps> = ({ titleBlock, products }) => {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full "
    >
      <div className="">
        <CarouselContent>
          {products
            ? products.map((product, index) => {
                const path = product?.images?.length ? product?.images[0]?.url : undefined;
                return (
                  <CarouselItem
                    key={product.slug + index}
                    className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 pl-2"
                  >
                    <div className="p-1 h-full">
                      <ProductCardHero
                        titleBlock={titleBlock}
                        positionProduct={index + 1}
                        brand={product.brand?.name || ""}
                        name={product?.name || ""}
                        slug={product?.slug}
                        imagePrevievUrl={path ? path : null}
                        product={product}
                        reviews={product.reviews}
                      />
                    </div>
                  </CarouselItem>
                );
              })
            : null}
        </CarouselContent>
      </div>
      {products?.length && products?.length > 5 ? <CarouselButtons /> : null}
    </Carousel>
  );
};

export default ProductsSaleCarousel;
