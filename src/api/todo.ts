import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ToDoApi = createApi({
    reducerPath:"todoApi",
    baseQuery:fetchBaseQuery({baseUrl:"http://37.27.29.18:8001"}),
    endpoints:(build) =>({
        getTodos:build.query({
            query:() => '/api/to-dos'
        }),
        deleteTodos:build.mutation({
            query:(id) => ({
                url:`/api/to-dos?id=${id}`,
                method:'DELETE'
            })
        }),
        addTodos:build.mutation(
            {
                query:(newUser) => (
                    {
                        url:`/api/to-dos`,
                        body:newUser,
                        method:'POST'
                    })
            }),
        editTodos:build.mutation(
            {
                query:(updateUser) =>
                   ( {
                        url:`api/to-dos`,
                        body:updateUser,
                        method:"PUT"
                    })
            })
    })
})

export const { useGetTodosQuery, useDeleteTodosMutation,useAddTodosMutation, useEditTodosMutation } = ToDoApi