import React from "react";
import { Img, staticFile } from "remotion";
import type { Product } from "../config/campaign";
import { ProductArt } from "../products/ProductArt";

/** Foto do produto (se houver) ou a ilustração vetorial provisória. */
export const ProductVisual: React.FC<{ product: Product; size: number }> = ({ product, size }) => (
  <div
    style={{
      width: size,
      height: size,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      filter: "drop-shadow(0 30px 30px rgba(0,0,0,0.55))",
    }}
  >
    {product.image ? (
      <Img src={staticFile(product.image)} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
    ) : (
      <ProductArt kind={product.art} />
    )}
  </div>
);
