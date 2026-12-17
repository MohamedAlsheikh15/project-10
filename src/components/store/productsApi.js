
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com/",
  }),

  endpoints: (builder) => ({
    // Products
    getProductsByCategory: builder.query({
      query: (category) => `products/category/${category}`,

      transformResponse: (response) => response.products ?? [],
    }),

    // Blog: Get all posts
    getPosts: builder.query({
      query: ({ limit = 12, skip = 0 } = {}) =>
        `posts?limit=${limit}&skip=${skip}`,
    }),

    // Blog: Get post details
    getPostById: builder.query({
      query: (id) => `posts/${id}`,
    }),

    // Blog: Search posts
    searchPosts: builder.query({
      query: (searchTerm) =>
        `posts/search?q=${encodeURIComponent(searchTerm)}`,
    }),
  }),
});

export const {
  useGetProductsByCategoryQuery,
  useGetPostsQuery,
  useGetPostByIdQuery,
  useSearchPostsQuery,
} = productsApi;
