import { featuredProducts } from "../data/siteData";
import Icon from "./ui/Icon";
import SectionHeading from "./ui/SectionHeading";

export default function FeaturedProducts({ onAddToCart }) {
  return (
    <section
      className="section products"
      id="products"
      aria-labelledby="products-title"
    >
      <div className="container">
        <div className="products__head">
          <SectionHeading
            eyebrow="Curated catalogue"
            id="products-title"
            title="Featured products"
            description="High-demand materials and equipment from verified suppliers — ready to add to your next request."
            align="left"
          />

          <a className="products__all" href="#products">
            View full catalogue
            <Icon name="arrowRight" size={18} />
          </a>
        </div>

        <div className="products__grid">
          {featuredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div
                className={`product-card__thumb product-card__thumb--${product.tone}`}
              >
                <span className="product-card__badge">{product.category}</span>
                <Icon name={product.icon} size={64} />
              </div>

              <div className="product-card__body">
                <p className="product-card__supplier">{product.supplier}</p>
                <h3>{product.name}</h3>

                <p className="product-card__rating">
                  <Icon name="star" size={15} />
                  <strong>{product.rating}</strong>
                  <span>· {product.reviews} reviews</span>
                </p>

                <div className="product-card__footer">
                  <p className="product-card__price">
                    <strong>{product.price}</strong>
                    <span>{product.unit}</span>
                  </p>
                  <button
                    type="button"
                    className="product-card__add"
                    aria-label={`Add ${product.name} to request`}
                    onClick={() => onAddToCart(product)}
                  >
                    <Icon name="plus" size={16} />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
