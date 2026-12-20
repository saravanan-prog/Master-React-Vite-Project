const reducerFn = (state,action) => {
    
    switch(action.type){
        case "Add":
            return state += 1
        case "Sub":
            return state -= 1
        default:
            return state = 0 
    }
   
}

export default reducerFn