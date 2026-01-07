import {COLORCHANGED, STATUSCHANGED} from "./actionTypes"

export const colorchanged = (color: string, changeType: any) => {
    return {
        type: COLORCHANGED,
        payload: {
            color, 
            changeType
        }
    }
}

export const statusChanged = (status: any) => {
    return {
        type: STATUSCHANGED,
        payload: status,
    }
}