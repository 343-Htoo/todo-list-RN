import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
    name : 'tasks',
    initialState : {tasks: []},
    reducers : {
        addNewTask : (state , action) => {
            state.tasks.push(action.payload)
        },
        editTask : (state , action) => {
          const editIdx =   state.tasks.findIndex(item => item.id == action.payload.id)
          if(editIdx != null){
            state.tasks[editIdx] = {...state.tasks[editIdx] , ...action.payload}
          }
        },
        deleteTask : (state , action) => {
            state.tasks = state.tasks.filter(item => item.id !== action.payload)
        },
        resetTask : (state , action) => {
            state.tasks = [];
        },
        toggleCheck: (state, action) => {
        const task = state.tasks.find(item => item.id === action.payload);
        if (task) {
           task.isChecked = !task.isChecked; 
        }
       },
    }
})

// export reducer 
export const taskReducer = taskSlice.reducer
// action reducers
export const  {addNewTask , editTask , deleteTask , resetTask , toggleCheck} = taskSlice.actions ;
// get all tasks
export const getAllTask = (state) => state.tasks
