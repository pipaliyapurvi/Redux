import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decre, incre } from './CounterSlice'

const ButtonUI = () => {

    // const data = useSelector(state => state.demo)
    // console.log(data.no);
    const data = useSelector(state => state.demo.no)
    // console.log(data);

    const actionCall = useDispatch()

    return (
        <div>
            <h1>-:Redux:-</h1>
            <h1>{data}</h1>
            <button onClick={() => actionCall(incre())}>+++++</button>
            <button onClick={() => actionCall(decre())}>----</button>
           
        </div>
    )
}

export default ButtonUI