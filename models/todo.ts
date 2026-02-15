import mongoose , {model,models} from "mongoose";



export interface ITodo{
    title:string;
    description:string;
    createdAt?:Date;
    updatedAt?:Date;
}

const TodoSchema = new mongoose.Schema<ITodo>({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    }

},{
    timestamps:true,
})



const Todo = models.Todo || model("Todo", TodoSchema);

export default Todo;