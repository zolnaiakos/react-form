import {useState} from 'react'

export default function Urlap() {
    const [formData, setFormData] = useState({
        name: '',
        sex: 'female',
        eye_color: 'green',
        tall: false,
        weight: false,
        ability: ''
    })

    const handleChange = (e) =>{
        const{name, value, type, checked} = e.target // az a eseményt
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) =>{
        e.preventDefault() //megakadályozza az oldal ujratöltését
        console.log(formData)
    }
    return (
        <form>
            <table>
                <tbody>
                    <tr>
                        <th>Name</th>
                        <th>Value</th>
                    </tr>

                    <tr>
                        <td>Name</td>
                        <td>
                            <input type="text" name="name" value={formData.name} onChange={handle} />
                        </td>
                    </tr>

                    <tr>
                        <td>Sex</td>
                        <td>
                            <div className="radio-group">
                                <label>
                                    <input
                                        type="radio"
                                        name="sex"
                                        value="male"
                                    />
                                    Male
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="sex"
                                        value="female"
                                        defaultChecked
                                    />
                                    Female
                                </label>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td>Eye color</td>
                        <td>
                            <select name="eye_color" defaultValue="green" onChange={handleChange}>
                                <option value="blue">Blue</option>
                                <option value="green">Green</option>
                                <option value="brown">Brown</option>
                                <option value="hazel">Hazel</option>
                            </select>
                        </td>
                    </tr>

                    <tr>
                        <td>Check all that apply</td>
                        <td>
                            <div className="checkbox-group">
                                <label>
                                    <input
                                        type="checkbox"
                                        name="tall"
                                        value="over_6_feet"
                                    />
                                    Over 6 feet tall
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="weight"
                                        value="over_200_pounds"
                                    />
                                    Over 200 pounds
                                </label>
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan="2" cla>
                            Describe your athletic ability:
                            <br />
                            <textarea name="ability"></textarea>
                        </td>
                    </tr>

                    <tr>
                        <td colSpan="2" className="button-row">
                            <input
                                type="submit"
                                value="Enter my information"
                            />
                        </td>
                    </tr>
                </tbody>
            </table>
        </form>
    );
}