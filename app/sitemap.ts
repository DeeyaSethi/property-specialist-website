import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.propertyspecialist.in";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/buyers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/finance`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/plots-in-delhi-ncr`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/plots-in-sonipat`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/plots-in-gurgaon`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/farmland-near-vrindavan`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/plots-in-ayodhya`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/plots-in-khatu-shyam`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/listings`, changeFrequency: "daily", priority: 0.9 },
  ];
}


