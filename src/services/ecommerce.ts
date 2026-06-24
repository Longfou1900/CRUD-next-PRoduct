import {
  CreateProductType,
  ProductResponse,
  ProductType,
  UpdateProductType,
} from "@/lib/products";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ecommerceApi = createApi({
  reducerPath: "ecommerceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_ISHOP_BASE_URL}`,
  }),
  endpoints: (builder) => ({
    // getAllProducts
    getAllProduct: builder.query<
      ProductResponse,
      { page: number; size: number }
    >({
      query: ({ page, size }) => `/products?page=${page}&size=${size}`,
    }),
    //  getProductByUUid
    getProductByUuid: builder.query<ProductType, string>({
      query: (uuid: string) => ({
        url: `/products/${uuid}`,
      }),
    }),
    // create Product
    createProduct: builder.mutation<CreateProductType, unknown>({
      query: ({ newProduct, accessToken }) => ({
        url: `/products`,
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `bearer ${accessToken}`,
        },
        body: newProduct,
      }),
    }),

    // update Product
    // updateProduct : builder.mutation<UpdateProductType,unknown>({
    //   query: ({updateProduct,uuid, accessToken})=> ({
    //      url: `/products/${uuid}`,
    //      method: 'PUT',
    //      headers: {
    //       'content-type': 'application/json',
    //       'authorization': `bearer ${accessToken}`
    //      },
    //      body: updateProduct
    //   })
    // }),
    updateProduct: builder.mutation<
      UpdateProductType,
      { updateProduct: UpdateProductType; uuid: string; accessToken: string }
    >({
      query: ({ updateProduct, uuid, accessToken }) => ({
        url: `/products/${uuid}`,
        method: "PUT",
        headers: {
          "content-type": "application/json",
          authorization: `bearer ${accessToken}`,
        },
        body: updateProduct,
      }),
    }),

    // delete Product
    deleteProductByUUID: builder.mutation<
      string,
      {
        uuid: string;
        accessToken: string;
      }
    >({
      query: ({ uuid, accessToken }) => ({
        url: `/products/${uuid}`,
        method: "DELETE",
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
      }),
    }),

    // create Product
    // createProduct : builder.mutation<CreateProductType,unknown,unknown>({
    //   query: (newProduct:CreateProductType)=> ({
    //      url: `/products`,
    //      method: 'POST',
    //      headers: {
    //       'content-type': 'application/json',
    //       'authorization': `bearer ${process.env.NEXT_PUBLIC_ACCESS_TOKEN}`
    //      },
    //      body: newProduct
    //   })
    // })

    // // update Product (Added this for your update functionality)
    // updateProduct: builder.mutation<ProductType, { uuid: string; updatedProduct: Partial<CreateProductType> }>({
    //   query: ({ uuid, updatedProduct }) => ({
    //     url: `/products/${uuid}`,
    //     method: 'PATCH', // Or 'PUT' depending on your backend API design
    //     headers: {
    //       'content-type': 'application/json',
    //       'authentication': `bearer ${process.env.NEXT_PUBLIC_ACCESS_TOKEN || process.env.ACCESS_TOKEN}`,
    //     },
    //     body: updatedProduct,
    //   }),
    // }),
  }),
});

export const {
  useGetAllProductQuery,
  useGetProductByUuidQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductByUUIDMutation,
} = ecommerceApi;
