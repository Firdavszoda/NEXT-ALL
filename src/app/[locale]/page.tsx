"use client"
import { Button, Input, Modal } from "antd"
import { useAddTodosMutation, useDeleteTodosMutation, useEditToDoMutation, useEditTodosMutation, useGetTodosQuery } from "../../api/todo"
import { Controller, useForm } from "react-hook-form"
import { useState } from "react"
const urlImage = "http://37.27.29.18:8001/images"
const Page = () => {
  const { data, refetch, isLoading } = useGetTodosQuery(null)
  const [deleteTodos] = useDeleteTodosMutation()
  const [addTodos] = useAddTodosMutation()
  const [editTodos] = useEditTodosMutation()
  const [idx, setIdx] = useState(null)

  const { control,register, handleSubmit, setValue, reset } = useForm(
    {
      defaultValues:
      {
        name: "",
        description: "",
        images: null,
        id: Date.now()
      }
    })
  const Submit = async (value) => {
    if (idx == null) {
      const formData = new FormData()
      formData.append("Name", value.name),
        formData.append("Description", value.description)
      for (let i = 0; i < value.images.length; i++) {
        formData.append("Images", value.images[i])
      }
     await addTodos(formData),
        handleCancel(),
        reset(),
        refetch()
    }
    else
      {
        await editTodos(
          {
            name:value.name,
           description:value.description,
           id:idx 
          })
          handleCancelE(),
        refetch(),
          reset()
      }
  }

  const handleUser = (user) =>
    {
      setValue("name",user.name),
      setValue("description",user.description),
      setIdx(user.id)
    }


  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };


  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const [isModalOpenE, setIsModalOpenE] = useState(false);
  const showModalE = () => {
    setIsModalOpenE(true);
  };


  const handleCancelE = () => {
    setIsModalOpenE(false);
  };
  return (
    <div className="flex grid grid-cols-3 m-auto gap-[30px]">
      <Button type="primary" onClick={showModal}>Add New User</Button>
      {
        data?.data.map((user) => {
          return <div className="w-[200px] h-[200px] mt-[30px] shadow-2xl  rounded-2xl text-center pt-[30px] bg-amber-50 text-[black]">
            {
              user?.images?.map((img) => {
                return <div>
                  <img className="w-[100px] h-[100px] rounded-[5px] m-auto" src={`${urlImage}/${img.imageName}`} alt="" />
                </div>
              })
            }
            <h2>{user.name}</h2>
            <p>{user.description}</p>
            <Button danger onClick={async () => {
              await deleteTodos(user.id), refetch()
            }}>Delete</Button>
            <Button type="dashed" onClick={() => {handleUser(user),showModalE()}}>Edit</Button>
          </div>
        })
      }

      <Modal
        title="Add Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onCancel={handleCancel}
      >
        <form onSubmit={handleSubmit(Submit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <input
            type="file"
            multiple
            {...register("images")} 
          />      
          <button type="submit" >Save</button>
        </form>
      </Modal>
       <Modal
        title="Edit  Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpenE}
        onCancel={handleCancelE}
      >
        <form onSubmit={handleSubmit(Submit)}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => <Input {...field} />}
          />     
          <button type="submit" >Save</button>
        </form>
      </Modal>
    </div>
  )
}

export default Page