import pacsun from "@/assets/customers/pacsun-v3.png";
import westMarine from "@/assets/customers/west-marine-v2.png";

export const account = {
  heroSearches: ["Sparkly shoes", "Gift for dad", "Pink bag", "Back to school shoes"],
  queries: [
    {
      id: "sparkly-shoes",
      modelInsight:
        "Cimulate's commerce-specific Small Language Model, enriched by computer vision and informed by real and simulated shopping journeys, builds a deeper understanding of products and how shoppers describe them. This reduces reliance on manually anticipating and maintaining every possible product descriptor, synonym or tag.",
      query: "sparkly shoes",
      screenshot: "/images/crocs/sparkly-shoes-crocs.png",
      retailer: "Boot Barn",
      comparisonQuery: "sparkly shoes",
      comparisonScreenshot: "/images/crocs/sparkly-shoes-boot-barn.png",
      focus: "Visual Product Understanding Beyond Metadata",
      observation:
        "Seven of the first eight results are charms or accessories, despite the shopper explicitly searching for shoes. The first relevant footwear result, the Kids' Saturday Glitter Sandal, appears in position eight.",
      resultSummary:
        "Cimulate surfaces footwear featuring rhinestones, glitter and embellishments. None of the six visible product titles explicitly uses the word “sparkly.” The results reflect both the visual characteristic the shopper describes and the product type they intend to purchase.",
      takeaway:
        "Your team shouldn't have to tag every glitter, rhinestone or embellished product as “sparkly” for shoppers to discover it.",
    },
    {
      id: "gift-for-dad",
      modelInsight:
        "The shopper names a recipient and a gifting occasion. A commerce-specific SLM can connect that mission to relevant product types and characteristics, reducing the need to tag each product for every gifting occasion.",
      query: "gift for dad",
      screenshot: "/images/crocs/gift-for-dad.png",
      retailer: "ASICS",
      comparisonQuery: "gift for dad",
      comparisonScreenshot: "/images/crocs/asics-gift-for-dad.png",
      focus: "Shopping mission understanding",
      observation:
        "Crocs shows a no-results message and prompts the shopper to try another search.",
      resultSummary:
        "ASICS surfaces shoes and bags for a gifting request that names a recipient without specifying a product type.",
    },
    {
      id: "pink-bag",
      modelInsight:
        "The query asks for a bag in a specific color. The model can combine product purpose and visual attributes to distinguish pink bags from bag charms and related accessories.",
      query: "pink bag",
      screenshot: "/images/crocs/pink-bag.png",
      retailer: "PacSun",
      comparisonQuery: "pink bag",
      comparisonScreenshot: "/images/crocs/pacsun-pink-bag.png",
      focus: "Product type and color understanding",
      observation:
        "A pink bag appears among the results, while bag charms occupy several prominent positions.",
      resultSummary:
        "PacSun leads with bags in various shades of pink, matching both the intended product type and color at the top of the results.",
    },
    {
      id: "back-to-school-shoes",
      modelInsight:
        "The occasion suggests footwear for students, including younger shoppers. A commerce-specific SLM can learn the relationship between the occasion, likely audience and product purpose, even when applicable products lack an explicit back-to-school tag.",
      query: "back to school shoes",
      screenshot: "/images/crocs/back-to-school-shoes.webp",
      retailer: "ASICS",
      comparisonQuery: "back to school shoes",
      comparisonScreenshot: "/images/crocs/asics-back-to-school-shoes.webp",
      focus: "Occasion-Based Intent & Audience Understanding",
      observation:
        "Crocs returns a mixture of general footwear, slippers, backpacks, Jibbitz charms, and shoe care accessories. The first explicitly children's footwear result appears in position eight, despite the strong association between back-to-school shopping and students.",
      resultSummary:
        "Cimulate recognizes the likely shopping intent behind “back to school shoes” without requiring the shopper to explicitly specify an age group. All six of the first visible results are children's footwear, including preschool and grade-school shoes.",
      takeaway:
        "Understanding the shopping occasion — not just the words in the query — helps surface the right products for the right audience.",
    },
  ],
  outcomes: [
    { value: "+10%", label: "Site search conversion rate" },
    { value: "+13%", label: "Average order value" },
    { value: "−96%", label: "Null search results" },
    { value: "−85%", label: "Merchandising rule reduction" },
    { value: "+33%", label: "Clicks per user" },
    { value: "+12%", label: "Revenue per user" },
  ],
  customerExamples: [
    {
      name: "West Marine",
      query: "Cleaning supplies for the head",
      screenshot: westMarine,
      explanation:
        "In boating terminology, ‘head’ means the bathroom aboard a vessel. The results show marine head cleaners and holding-tank treatments rather than generic cleaning products.",
      takeaway: "Understands industry-specific terminology.",
    },
    {
      name: "PacSun",
      query: "Women's comfortable but not too baggy jeans",
      screenshot: pacsun,
      explanation:
        "The shopper describes a balance of comfort and shape rather than a single keyword. The results show relaxed and straight-leg women's denim.",
      takeaway: "Understands nuanced fit preferences.",
    },
    {
      name: "Ann Taylor",
      query: "Statement earrings for dinner party",
      screenshot: "/images/ann-taylor.png",
      explanation:
        "The occasion and personal style connect the shopper to expressive statement earrings.",
      takeaway: "Understands occasions and personal style.",
    },
  ],
};
