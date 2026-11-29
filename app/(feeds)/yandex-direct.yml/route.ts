import { getAllProducts } from "@/data/product-api";

export const dynamic = "force-dynamic";

function escapeXml(value: string | number) {
  return String(value)
    .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function imageUrl(path: string, base: string) {
  try {
    const url = new URL(path, base);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const siteUrl = new URL(process.env.NEXT_PUBLIC_URL ?? "https://kondish.su/");
    const apiUrl = new URL(process.env.NEXT_PUBLIC_API_BASE_URL ?? "").href;
    const categories = new Map<number, string>();
    const offers = new Map<string, string>();

    let pageCount = 1;
    for (let page = 1; page <= pageCount; page++) {
      const params = new URLSearchParams({
        "filters[available][$eq]": "true",
        "pagination[page]": String(page),
        "pagination[pageSize]": "100",
        sort: "id:asc",
        populate: "*",
      });
      const products = await getAllProducts(params.toString());
      const totalPages = products?.meta?.pagination?.pageCount;
      if (!products || !Array.isArray(products.data) ||
          totalPages === undefined || !Number.isInteger(totalPages) || totalPages < 0) {
        throw new Error(`Не удалось получить страницу каталога ${page}`);
      }
      pageCount = totalPages;

      for (const product of products.data) {
        const { category, documentId } = product;
        const price = Number(product.price);
        const name = [product.brand?.name, product.name].filter(Boolean).join(" ");
        if (
          !product.available || !category?.name || category.available === false ||
          !documentId || !product.slug || !product.name?.trim() ||
          !Number.isFinite(price) || price <= 0
        ) {
          continue;
        }

        const pictures = [...new Set((product.images ?? [])
          .filter((image) => image.url)
          .map((image) => imageUrl(image.url, apiUrl))
          .filter((picture) => picture !== null))].slice(0, 5);
        if (!pictures.length) continue;

        const url = new URL(`/product/${encodeURIComponent(product.slug)}`, siteUrl);
        categories.set(category.id, category.name);
        offers.set(documentId, `      <offer id="${escapeXml(documentId)}" available="true">
        <url>${escapeXml(url.href)}</url>
        <price>${price}</price>
        <currencyId>RUB</currencyId>
        <categoryId>${category.id}</categoryId>
${pictures.map((picture) => `        <picture>${escapeXml(picture)}</picture>`).join("\n")}
        <name>${escapeXml(name)}</name>
${product.brand?.name ? `        <vendor>${escapeXml(product.brand.name)}</vendor>\n` : ""}${product.description?.trim() ? `        <description>${escapeXml(product.description.trim())}</description>\n` : ""}      </offer>`);
      }
    }

    const date = new Date().toISOString().slice(0, 16).replace("T", " ");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<yml_catalog date="${date}">
  <shop>
    <name>KONDISH</name>
    <company>Kondish</company>
    <url>${escapeXml(siteUrl.href)}</url>
    <currencies>
      <currency id="RUB" rate="1"/>
    </currencies>
    <categories>
${Array.from(categories, ([id, name]) => `      <category id="${id}">${escapeXml(name)}</category>`).join("\n")}
    </categories>
    <offers>
${Array.from(offers.values()).join("\n")}
    </offers>
  </shop>
</yml_catalog>
`;

    return new Response(xml, {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  } catch (error) {
    console.error("Ошибка формирования фида Яндекс Директа:", error);
    return new Response("Фид временно недоступен", { status: 503 });
  }
}
