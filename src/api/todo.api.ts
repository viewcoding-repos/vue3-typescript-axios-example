import type {TodoType} from "@/types/todo.type.ts";
import {instanceApi} from "@/api/instance.api.ts";

export const todoApi = async(): Promise<TodoType[]> => {
  try {
    const { data } = await instanceApi.get('/todos')
    return data
  }
  catch (error) {
    console.error(error)
    throw error;
  }
}
