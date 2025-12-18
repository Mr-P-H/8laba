import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// RTK Query API для работы с сервером
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://jsonplaceholder.typicode.com/', // Пример API
  }),
  tagTypes: ['Posts', 'Users', 'Feedbacks'], // Теги для инвалидации кэша
  endpoints: (builder) => ({
    // Запросы для постов
    getPosts: builder.query({
      query: () => '/posts',
      providesTags: ['Posts'],
    }),
    
    getPostById: builder.query({
      query: (id) => `/posts/${id}`,
      providesTags: (result, error, id) => [{ type: 'Posts', id }],
    }),
    
    createPost: builder.mutation({
      query: (newPost) => ({
        url: '/posts',
        method: 'POST',
        body: newPost,
      }),
      invalidatesTags: ['Posts'],
    }),
    
    updatePost: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/posts/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: ['Posts'],
    }),
    
    deletePost: builder.mutation({
      query: (id) => ({
        url: `/posts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Posts'],
    }),
    
    // Запросы для пользователей (пример с моковым API)
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['Users'],
    }),
    
    // Ленивый запрос (для демонстрации)
    getPaginatedPosts: builder.query({
      query: ({ page = 1, limit = 10 }) => 
        `/posts?_page=${page}&_limit=${limit}`,
      // Пример transformResponse для преобразования данных
      transformResponse: (response, meta) => {
        const totalCount = meta.response.headers.get('X-Total-Count');
        return {
          posts: response,
          total: parseInt(totalCount, 10),
        };
      },
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      merge: (currentCache, newItems) => {
        currentCache.posts.push(...newItems.posts);
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg !== previousArg;
      },
    }),
  }),
});

// Экспортируем хуки для использования в компонентах
export const { 
  useGetPostsQuery,
  useGetPostByIdQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
  useGetUsersQuery,
  useGetPaginatedPostsQuery,
} = api;