import { useState } from "react"

export default function Search() {
    const [val, searchForVal] = useState('')

    function search(data) {
        data.preventDefault()
        const val = data.value
        console.log(val)
    }
    return (
        <form onSubmit = {search}>
            <input name="query" />
            <button type="submit">Scan</button>
        </form> 
    )
}