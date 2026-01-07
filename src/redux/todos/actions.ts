import {ADDED, TOGGLED, COLORSELECTED, DELETED, ALLCOMPLETED, CLEARCOMPLETED} from "./actionTypes"

export const added = (todoText: any) => {
    return {
        type: ADDED,
        payload: todoText
    }
}

export const toggled = (todoId : string) => {
    return {
        type: TOGGLED,
        payload: todoId
    }
}

export const colorselected = (todoId : string, color: string) => {
    return {
        type: COLORSELECTED,
        payload: {
            todoId,
            color
        }
    }
}

export const deleted = (todoId : string) => {
    return {
        type: DELETED,
        payload: todoId
    }
}

export const allcompleted = ( ) => {
    return {
        type: ALLCOMPLETED
    }
}

export const clearcompleted = ( ) => {
    return {
        type: CLEARCOMPLETED
    }
}